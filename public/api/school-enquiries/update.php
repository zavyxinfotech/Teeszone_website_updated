<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/auth.php';
require_once __DIR__ . '/../lib/enquiriesQuery.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['POST', 'PATCH']);
requireAdmin();
verifyCsrfToken();

$input = readJsonInput();
$id = (int) ($input['id'] ?? 0);
$newStatus = cleanText($input['enquiryStatus'] ?? '', 40);

$allowedStatuses = [
    'New',
    'Contacted',
    'Quotation Sent',
    'Follow-up Required',
    'Completed',
    'Cancelled',
];

if ($id <= 0) {
    sendJson(400, ['success' => false, 'message' => 'Valid enquiry ID is required.']);
}
if (!in_array($newStatus, $allowedStatuses, true)) {
    sendJson(422, ['success' => false, 'message' => 'Invalid enquiry status selected.']);
}

try {
    $pdo = getDbConnection();
    $stmt = $pdo->prepare(
        'UPDATE school_uniform_enquiries
         SET enquiry_status = :status
         WHERE id = :id'
    );
    $stmt->execute([
        ':status' => $newStatus,
        ':id' => $id,
    ]);

    $fetch = $pdo->prepare('SELECT * FROM school_uniform_enquiries WHERE id = :id LIMIT 1');
    $fetch->execute([':id' => $id]);
    $row = $fetch->fetch();

    if (!$row) {
        sendJson(404, ['success' => false, 'message' => 'Enquiry not found.']);
    }

    sendJson(200, [
        'success' => true,
        'message' => 'Enquiry status updated.',
        'enquiry' => hydrateEnquiryRow($row),
    ]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Update Enquiry Error', 'Failed to update enquiry status.');
}
