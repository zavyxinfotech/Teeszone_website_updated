<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/auth.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['POST', 'DELETE']);
requireAdmin();
verifyCsrfToken();

$input = readJsonInput();
$id = (int) ($input['id'] ?? ($_GET['id'] ?? 0));

if ($id <= 0) {
    sendJson(400, ['success' => false, 'message' => 'Valid enquiry ID is required.']);
}

try {
    $pdo = getDbConnection();
    $stmt = $pdo->prepare('DELETE FROM school_uniform_enquiries WHERE id = :id');
    $stmt->execute([':id' => $id]);

    if ($stmt->rowCount() === 0) {
        sendJson(404, ['success' => false, 'message' => 'Enquiry not found.']);
    }

    sendJson(200, [
        'success' => true,
        'message' => 'Enquiry #' . $id . ' deleted.',
    ]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Delete Enquiry Error', 'Failed to delete enquiry.');
}
