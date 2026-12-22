<?php

declare(strict_types=1);

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../lib/http.php';
require_once __DIR__ . '/../../lib/rbac.php';
require_once __DIR__ . '/../../lib/bootstrapV2.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['GET']);

try {
    requirePermission('enquiries.view');
    $id = (int) ($_GET['id'] ?? 0);
    if ($id <= 0) {
        sendJson(422, ['success' => false, 'message' => 'Valid enquiry ID is required.']);
    }

    $pdo = getDbConnection();
    ensureV2Schema($pdo);

    $stmt = $pdo->prepare(
        'SELECT e.*, u.name AS assigned_name
         FROM enquiries e
         LEFT JOIN admin_users u ON u.id = e.assigned_to
         WHERE e.id = :id LIMIT 1'
    );
    $stmt->execute([':id' => $id]);
    $enquiry = $stmt->fetch();

    if (!$enquiry) {
        sendJson(404, ['success' => false, 'message' => 'Enquiry not found.']);
    }

    $enquiry['id'] = (int) $enquiry['id'];
    $enquiry['assigned_to'] = $enquiry['assigned_to'] !== null ? (int) $enquiry['assigned_to'] : null;
    $enquiry['details'] = json_decode((string) ($enquiry['details_json'] ?? 'null'), true);
    unset($enquiry['details_json']);

    $notesStmt = $pdo->prepare(
        'SELECT id, admin_user_id, admin_name, note, status_from, status_to, created_at
         FROM enquiry_notes WHERE enquiry_id = :id ORDER BY created_at DESC, id DESC'
    );
    $notesStmt->execute([':id' => $id]);
    $notes = $notesStmt->fetchAll();

    $logsStmt = $pdo->prepare(
        'SELECT id, recipient_email, recipient_type, subject, status, error_message, created_at
         FROM unified_email_logs WHERE enquiry_id = :id ORDER BY created_at DESC'
    );
    $logsStmt->execute([':id' => $id]);
    $emailLogs = $logsStmt->fetchAll();

    if (!empty($enquiry['legacy_school_enquiry_id'])) {
        $legacyLogsStmt = $pdo->prepare(
            "SELECT id, recipient_email, 'admin' AS recipient_type, subject, status, error_message, created_at
             FROM enquiry_email_logs WHERE enquiry_id = :lid ORDER BY created_at DESC"
        );
        $legacyLogsStmt->execute([':lid' => (int) $enquiry['legacy_school_enquiry_id']]);
        $emailLogs = array_merge($emailLogs, $legacyLogsStmt->fetchAll());
    }

    sendJson(200, [
        'success' => true,
        'enquiry' => $enquiry,
        'notes' => $notes,
        'emailLogs' => $emailLogs,
    ]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Enquiry View Error', 'Failed to load enquiry details.');
}
