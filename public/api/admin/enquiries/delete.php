<?php

declare(strict_types=1);

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../lib/http.php';
require_once __DIR__ . '/../../lib/rbac.php';
require_once __DIR__ . '/../../lib/audit.php';
require_once __DIR__ . '/../../lib/bootstrapV2.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['POST']);

try {
    $admin = requirePermission('enquiries.delete');
    verifyCsrfToken();

    $input = readJsonInput();
    $id = (int) ($input['id'] ?? 0);
    if ($id <= 0) {
        sendJson(422, ['success' => false, 'message' => 'Valid enquiry ID is required.']);
    }

    $pdo = getDbConnection();
    ensureV2Schema($pdo);

    $stmt = $pdo->prepare('SELECT reference_no, legacy_school_enquiry_id FROM enquiries WHERE id = :id LIMIT 1');
    $stmt->execute([':id' => $id]);
    $row = $stmt->fetch();
    if (!$row) {
        sendJson(404, ['success' => false, 'message' => 'Enquiry not found.']);
    }

    $pdo->prepare('DELETE FROM enquiries WHERE id = :id')->execute([':id' => $id]);
    if (!empty($row['legacy_school_enquiry_id'])) {
        $pdo->prepare('DELETE FROM school_uniform_enquiries WHERE id = :lid')->execute([':lid' => (int) $row['legacy_school_enquiry_id']]);
    }

    logAdminAction($pdo, $admin, 'enquiry_delete', 'enquiry', (string) $id, ['reference_no' => $row['reference_no']]);

    sendJson(200, ['success' => true, 'message' => 'Enquiry deleted successfully.']);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Enquiry Delete Error', 'Failed to delete enquiry.');
}
