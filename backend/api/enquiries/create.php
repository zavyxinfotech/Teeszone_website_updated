<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/mail.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/rateLimit.php';
require_once __DIR__ . '/../lib/productEnquiryDb.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['POST']);

$input = readJsonInput();

// Honeypot anti-spam trap
if (!empty($input['website'])) {
    sendJson(400, [
        'success' => false,
        'message' => 'Submission rejected by spam protection.',
    ]);
}

$category = strtolower(cleanText($input['category'] ?? 'general', 30));
$allowedCategories = [
    'school',
    'corporate',
    'corporate_polo',
    'corporate_uniform',
    'black_apparel',
    'promotional_event',
    'sportswear',
    'custom_tshirt',
    'bulk',
    'quick_quote',
    'general',
];
if (!in_array($category, $allowedCategories, true)) {
    $category = 'general';
}

$customerName = cleanText($input['name'] ?? $input['customerName'] ?? '', 200);
$organizationName = cleanText($input['company'] ?? $input['organizationName'] ?? '', 255);
$email = strtolower(cleanText($input['email'] ?? '', 190));
$phone = cleanText($input['phone'] ?? '', 30);
$cityDistrict = cleanText($input['cityDistrict'] ?? '', 150);
$requirementType = cleanText($input['requirementType'] ?? '', 150);
$quantity = cleanText((string) ($input['quantity'] ?? ''), 80);
$preferredContact = cleanText($input['preferredContact'] ?? 'WhatsApp', 40);
$message = cleanText($input['message'] ?? $input['notes'] ?? '', 3000);
$sourcePage = cleanText($input['sourcePage'] ?? '/', 255);
$submissionToken = cleanText($input['submissionToken'] ?? '', 64);
$details = is_array($input['details'] ?? null) ? $input['details'] : [];

$errors = [];
if (mb_strlen($customerName, 'UTF-8') < 2) {
    $errors['name'] = 'Please enter your name.';
}
$phoneDigits = preg_replace('/\D+/', '', $phone) ?? '';
if (strlen($phoneDigits) < 10 || strlen($phoneDigits) > 15) {
    $errors['phone'] = 'Please enter a valid 10–15 digit phone or WhatsApp number.';
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Please enter a valid email address.';
}

if (count($errors) > 0) {
    sendJson(422, [
        'success' => false,
        'message' => 'Please check the highlighted fields and try again.',
        'errors' => $errors,
    ]);
}

// Auto-categorize corporate/bulk/custom_tshirt based on requirementType if general
if ($category === 'general' && $requirementType !== '') {
    $reqLower = strtolower($requirementType);
    if (str_contains($reqLower, 'blank')) {
        $category = 'bulk';
    } elseif (str_contains($reqLower, 'corporate') || str_contains($reqLower, 'uniform')) {
        $category = 'corporate';
    } elseif (str_contains($reqLower, 'promo') || str_contains($reqLower, 'event') || str_contains($reqLower, 'sport')) {
        $category = 'custom_tshirt';
    } elseif (str_contains($reqLower, 'school') || str_contains($reqLower, 'institut')) {
        $category = 'school';
    }
}

try {
    $pdo = getDbConnection();
    ensureProductEnquirySchema($pdo);
    enforceRateLimit($pdo, 'unified_enquiry_create', 15, 3600);

    if ($submissionToken !== '') {
        $dupStmt = $pdo->prepare('SELECT id, reference_no FROM enquiries WHERE submission_token = :token LIMIT 1');
        $dupStmt->execute([':token' => $submissionToken]);
        $existing = $dupStmt->fetch();
        if ($existing) {
            sendJson(200, [
                'success' => true,
                'message' => 'Your enquiry has already been recorded.',
                'enquiryId' => (int) $existing['id'],
                'referenceNo' => $existing['reference_no'],
            ]);
        }
    }

    $prefixMap = [
        'school' => 'SCH',
        'corporate' => 'CORP',
        'corporate_polo' => 'POLO',
        'corporate_uniform' => 'UNIF',
        'black_apparel' => 'BLK',
        'promotional_event' => 'PROMO',
        'sportswear' => 'SPRT',
        'custom_tshirt' => 'TEE',
        'bulk' => 'BLK',
        'quick_quote' => 'QT',
        'general' => 'GEN',
    ];
    $prefix = $prefixMap[$category] ?? 'GEN';
    $tempRef = 'TZ-' . $prefix . '-' . strtoupper(substr(bin2hex(random_bytes(4)), 0, 8));
    $productName = cleanText($input['productName'] ?? $requirementType, 200);
    $enquiryType = $category === 'quick_quote' ? 'quick_quote' : 'contact_enquiry';

    $stmt = $pdo->prepare(
        'INSERT INTO enquiries (
            reference_no, category, product_name, enquiry_type, customer_name, organization_name, email, phone,
            city_district, requirement_type, quantity, preferred_contact, message,
            details_json, status, submission_token, source_page
        ) VALUES (
            :reference_no, :category, :product_name, :enquiry_type, :customer_name, :organization_name, :email, :phone,
            :city_district, :requirement_type, :quantity, :preferred_contact, :message,
            :details_json, :status, :submission_token, :source_page
        )'
    );

    $stmt->execute([
        ':reference_no' => $tempRef,
        ':category' => $category,
        ':product_name' => $productName !== '' ? $productName : null,
        ':enquiry_type' => $enquiryType,
        ':customer_name' => $customerName,
        ':organization_name' => $organizationName !== '' ? $organizationName : null,
        ':email' => $email !== '' ? $email : null,
        ':phone' => $phone,
        ':city_district' => $cityDistrict !== '' ? $cityDistrict : null,
        ':requirement_type' => $requirementType !== '' ? $requirementType : null,
        ':quantity' => $quantity !== '' ? $quantity : null,
        ':preferred_contact' => $preferredContact !== '' ? $preferredContact : 'WhatsApp',
        ':message' => $message !== '' ? $message : null,
        ':details_json' => count($details) > 0 ? json_encode($details, JSON_UNESCAPED_UNICODE) : null,
        ':status' => 'New',
        ':submission_token' => $submissionToken !== '' ? $submissionToken : null,
        ':source_page' => $sourcePage,
    ]);

    $enquiryId = (int) $pdo->lastInsertId();
    $finalRef = sprintf('TZ-%s-%05d', $prefix, $enquiryId);
    $pdo->prepare('UPDATE enquiries SET reference_no = :ref WHERE id = :id')->execute([
        ':ref' => $finalRef,
        ':id' => $enquiryId,
    ]);

    // Send Admin Notification & Customer Confirmation Emails (non-blocking on failure)
    $emailStatus = 'skipped';
    try {
        $smtp = getAppConfig()['smtp'];
        if (!empty($smtp['host']) && !empty($smtp['username'])) {
            $mailer = new SmtpMailer($smtp);
            $notifyTo = $smtp['notify_to'] ?: 'teeszoneoffice@gmail.com';
            $esc = static fn(string $v): string => htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

            $adminSubject = sprintf('[%s] New %s Enquiry – %s', $finalRef, ucfirst(str_replace('_', ' ', $category)), $customerName);
            $adminHtml = sprintf(
                '<div style="font-family:Arial,sans-serif;background:#FCF7F1;padding:24px;"><div style="max-width:600px;margin:0 auto;background:#fff;border:1px solid #E8DCD0;border-radius:12px;overflow:hidden;"><div style="background:#800020;color:#fff;padding:18px 24px;"><h2 style="margin:0;font-size:18px;">New Website Enquiry (%s)</h2><p style="margin:4px 0 0;font-size:13px;color:#F8E2B0;">Reference: %s</p></div><div style="padding:20px 24px;font-size:14px;color:#0F172A;"><p><strong>Name:</strong> %s</p><p><strong>Company / Org:</strong> %s</p><p><strong>Phone:</strong> %s</p><p><strong>Email:</strong> %s</p><p><strong>Requirement:</strong> %s</p><p><strong>Quantity:</strong> %s</p><p><strong>Preferred Contact:</strong> %s</p><p><strong>Message:</strong><br/>%s</p><p style="font-size:12px;color:#64748B;margin-top:16px;">Source Page: %s</p></div></div></div>',
                $esc($category),
                $esc($finalRef),
                $esc($customerName),
                $esc($organizationName ?: 'N/A'),
                $esc($phone),
                $esc($email ?: 'N/A'),
                $esc($requirementType ?: 'General'),
                $esc($quantity ?: 'N/A'),
                $esc($preferredContact),
                nl2br($esc($message ?: '—')),
                $esc($sourcePage)
            );
            $mailer->send($notifyTo, $adminSubject, $adminHtml, strip_tags($adminHtml));
            $emailStatus = 'sent';

            $pdo->prepare(
                'INSERT INTO unified_email_logs (enquiry_id, recipient_email, recipient_type, subject, status) VALUES (:id, :to, :type, :subj, :st)'
            )->execute([':id' => $enquiryId, ':to' => $notifyTo, ':type' => 'admin', ':subj' => $adminSubject, ':st' => 'sent']);

            if ($email !== '') {
                $custSubject = sprintf('We Received Your Enquiry (%s) – TeesZone', $finalRef);
                $custHtml = sprintf(
                    '<div style="font-family:Arial,sans-serif;background:#FCF7F1;padding:24px;"><div style="max-width:600px;margin:0 auto;background:#fff;border:1px solid #E8DCD0;border-radius:12px;overflow:hidden;"><div style="background:#800020;color:#fff;padding:18px 24px;"><h2 style="margin:0;font-size:18px;">Thank You for Contacting TeesZone</h2><p style="margin:4px 0 0;font-size:13px;color:#F8E2B0;">Reference: %s</p></div><div style="padding:20px 24px;font-size:14px;color:#0F172A;"><p>Hi %s,</p><p>We have received your enquiry for <strong>%s</strong>%s. Our apparel team will review your requirements and reach out shortly.</p><p style="margin-top:16px;">Warm regards,<br/><strong>TeesZone Clothing Private Limited</strong><br/>+91 75500 67704 | info@teeszone.in</p></div></div></div>',
                    $esc($finalRef),
                    $esc($customerName),
                    $esc($requirementType ?: 'Custom Apparel'),
                    $quantity !== '' ? ' (' . $esc($quantity) . ')' : ''
                );
                $mailer->send($email, $custSubject, $custHtml, strip_tags($custHtml));
                $pdo->prepare(
                    'INSERT INTO unified_email_logs (enquiry_id, recipient_email, recipient_type, subject, status) VALUES (:id, :to, :type, :subj, :st)'
                )->execute([':id' => $enquiryId, ':to' => $email, ':type' => 'customer', ':subj' => $custSubject, ':st' => 'sent']);
            }
        }
    } catch (Throwable $mailErr) {
        $emailStatus = 'failed';
        error_log('[TeesZone Unified Enquiry Email Error] ' . $mailErr->getMessage());
    }

    sendJson(201, [
        'success' => true,
        'message' => 'Thank you! Your enquiry has been received. Reference: ' . $finalRef,
        'enquiryId' => $enquiryId,
        'referenceNo' => $finalRef,
        'emailStatus' => $emailStatus,
    ]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Enquiry Create Error', 'Unable to submit your enquiry right now.');
}
