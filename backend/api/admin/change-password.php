<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/auth.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['POST']);

$admin = requireAdmin();
verifyCsrfToken();

$input = readJsonInput();
$currentPassword = (string) ($input['currentPassword'] ?? '');
$newPassword = (string) ($input['newPassword'] ?? '');

if ($currentPassword === '' || strlen($newPassword) < 8) {
    sendJson(422, [
        'success' => false,
        'message' => 'Current password is required and the new password must be at least 8 characters.',
    ]);
}

if ($currentPassword === $newPassword) {
    sendJson(422, [
        'success' => false,
        'message' => 'New password must be different from your current password.',
    ]);
}

try {
    $pdo = getDbConnection();
    $stmt = $pdo->prepare('SELECT password_hash FROM admin_users WHERE id = :id LIMIT 1');
    $stmt->execute([':id' => $admin['id']]);
    $hash = (string) $stmt->fetchColumn();

    if ($hash === '' || !password_verify($currentPassword, $hash)) {
        sendJson(401, [
            'success' => false,
            'message' => 'Current password is incorrect.',
        ]);
    }

    $newHash = password_hash($newPassword, PASSWORD_DEFAULT);
    $update = $pdo->prepare('UPDATE admin_users SET password_hash = :hash WHERE id = :id');
    $update->execute([
        ':hash' => $newHash,
        ':id' => $admin['id'],
    ]);

    session_regenerate_id(true);
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));

    sendJson(200, [
        'success' => true,
        'message' => 'Password updated successfully.',
        'csrfToken' => $_SESSION['csrf_token'],
    ]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Change Password Error', 'Failed to update password.');
}
