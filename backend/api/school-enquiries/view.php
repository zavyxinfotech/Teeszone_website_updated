<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/auth.php';
require_once __DIR__ . '/../lib/enquiriesQuery.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['GET']);
requireAdmin();

$id = (int) ($_GET['id'] ?? 0);
if ($id <= 0) {
    sendJson(400, [
        'success' => false,
        'message' => 'Valid enquiry ID is required.',
    ]);
}

try {
    $pdo = getDbConnection();
    $stmt = $pdo->prepare('SELECT * FROM school_uniform_enquiries WHERE id = :id LIMIT 1');
    $stmt->execute([':id' => $id]);
    $row = $stmt->fetch();

    if (!$row) {
        sendJson(404, [
            'success' => false,
            'message' => 'Enquiry not found.',
        ]);
    }

    $logStmt = $pdo->prepare(
        'SELECT id, recipient_email, subject, status, error_message, created_at
         FROM enquiry_email_logs
         WHERE enquiry_id = :id
         ORDER BY created_at DESC'
    );
    $logStmt->execute([':id' => $id]);
    $emailLogs = $logStmt->fetchAll();

    sendJson(200, [
        'success' => true,
        'enquiry' => hydrateEnquiryRow($row),
        'emailLogs' => $emailLogs,
    ]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone View Enquiry Error', 'Failed to load enquiry details.');
}
