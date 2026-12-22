<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/rbac.php';
require_once __DIR__ . '/../lib/audit.php';
require_once __DIR__ . '/../lib/SmtpMailer.php';
require_once __DIR__ . '/../lib/bootstrapV2.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['GET', 'POST']);

try {
    $pdo = getDbConnection();
    ensureV2Schema($pdo);

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        requirePermission('notifications.view');
        $smtp = getAppConfig()['smtp'];
        // NEVER expose SMTP password
        $smtpStatus = [
            'configured' => !empty($smtp['host']) && !empty($smtp['username']) && !empty($smtp['password']),
            'host' => $smtp['host'] ?: 'Not configured',
            'port' => $smtp['port'],
            'encryption' => $smtp['encryption'],
            'fromEmail' => $smtp['from_email'],
            'fromName' => $smtp['from_name'],
            'notifyTo' => $smtp['notify_to'],
        ];

        $templates = $pdo->query('SELECT * FROM email_templates ORDER BY category ASC, recipient_type ASC')->fetchAll();
        $logs = $pdo->query('SELECT * FROM unified_email_logs ORDER BY created_at DESC LIMIT 50')->fetchAll();

        sendJson(200, [
            'success' => true,
            'smtpStatus' => $smtpStatus,
            'templates' => $templates,
            'logs' => $logs,
        ]);
    }

    verifyCsrfToken();
    $admin = requirePermission('*');
    $input = readJsonInput();
    $action = cleanText($input['action'] ?? '', 40);

    if ($action === 'save_template') {
        $key = cleanText($input['templateKey'] ?? '', 80);
        $category = cleanText($input['category'] ?? 'general', 60);
        $recipientType = $input['recipientType'] === 'customer' ? 'customer' : 'admin';
        $subject = cleanText($input['subject'] ?? '', 255);
        $bodyHtml = (string) ($input['bodyHtml'] ?? '');
        $isEnabled = isset($input['isEnabled']) ? ($input['isEnabled'] ? 1 : 0) : 1;

        if ($key === '' || $subject === '') {
            sendJson(422, ['success' => false, 'message' => 'Template key and subject are required.']);
        }

        $exists = $pdo->prepare('SELECT id FROM email_templates WHERE template_key = :tk LIMIT 1');
        $exists->execute([':tk' => $key]);
        if ($exists->fetch()) {
            $pdo->prepare('UPDATE email_templates SET category=:c, recipient_type=:rt, subject=:s, body_html=:bh, is_enabled=:en WHERE template_key=:tk')
                ->execute([':c' => $category, ':rt' => $recipientType, ':s' => $subject, ':bh' => $bodyHtml, ':en' => $isEnabled, ':tk' => $key]);
        } else {
            $pdo->prepare('INSERT INTO email_templates (template_key, category, recipient_type, subject, body_html, is_enabled) VALUES (:tk, :c, :rt, :s, :bh, :en)')
                ->execute([':tk' => $key, ':c' => $category, ':rt' => $recipientType, ':s' => $subject, ':bh' => $bodyHtml, ':en' => $isEnabled]);
        }

        logAdminAction($pdo, $admin, 'email_template_save', 'email_template', $key);
        sendJson(200, ['success' => true, 'message' => 'Email template saved.']);
    }

    if ($action === 'send_test') {
        $to = cleanText($input['to'] ?? '', 190);
        if (!filter_var($to, FILTER_VALIDATE_EMAIL)) {
            sendJson(422, ['success' => false, 'message' => 'Valid recipient email is required.']);
        }
        $smtp = getAppConfig()['smtp'];
        $mailer = new SmtpMailer($smtp);
        $mailer->send($to, 'TeesZone Admin – Test Email', '<p>This is a test email from your TeesZone Admin Dashboard.</p>', 'This is a test email from your TeesZone Admin Dashboard.');
        $pdo->prepare("INSERT INTO unified_email_logs (enquiry_id, recipient_email, recipient_type, subject, status) VALUES (NULL, :to, 'test', 'TeesZone Admin – Test Email', 'sent')")
            ->execute([':to' => $to]);
        sendJson(200, ['success' => true, 'message' => 'Test email sent to ' . $to]);
    }

    sendJson(422, ['success' => false, 'message' => 'Invalid notification action.']);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Notifications Error', 'Failed to process notification request.');
}
