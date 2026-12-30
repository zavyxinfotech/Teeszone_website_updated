<?php

declare(strict_types=1);

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../lib/http.php';
require_once __DIR__ . '/../../lib/rbac.php';
require_once __DIR__ . '/../../lib/audit.php';
require_once __DIR__ . '/../../lib/productEnquiryDb.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['POST']);

try {
    $admin = requirePermission('enquiries.update');
    verifyCsrfToken();

    $input = readJsonInput();
    $ids = array_values(array_unique(array_filter(array_map('intval', (array) ($input['ids'] ?? [])), static fn($v) => $v > 0)));
    $status = cleanText($input['status'] ?? '', 40);

    $allowedStatuses = [
        'New', 'Contacted', 'Requirement Collected', 'Quotation Sent', 'Negotiation',
        'Order Confirmed', 'Production', 'Completed', 'Follow-up Required', 'Cancelled', 'Not Interested',
    ];

    if (count($ids) === 0 || !in_array($status, $allowedStatuses, true)) {
        sendJson(422, ['success' => false, 'message' => 'Valid enquiry IDs and status are required.']);
    }

    $mainPdo = getDbConnection();
    $pdo = $mainPdo;
    ensureProductEnquirySchema($pdo);

    $placeholders = implode(',', array_fill(0, count($ids), '?'));
    $stmt = $pdo->prepare("UPDATE enquiries SET status = ? WHERE id IN ($placeholders)");
    $stmt->execute(array_merge([$status], $ids));

    logAdminAction($mainPdo, $admin, 'enquiry_bulk_update', 'enquiry', implode(',', $ids), ['status' => $status, 'count' => count($ids)]);

    sendJson(200, [
        'success' => true,
        'message' => sprintf('Updated %d enquiries to %s.', count($ids), $status),
    ]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Bulk Update Error', 'Failed to bulk update enquiries.');
}
