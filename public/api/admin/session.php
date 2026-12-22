<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/auth.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['GET']);

try {
    $pdo = getDbConnection();
    $setupRequired = !hasAnyAdmin($pdo);
    $admin = getAuthenticatedAdmin();
    $csrfToken = $admin !== null ? getCsrfToken() : '';

    sendJson(200, [
        'success' => true,
        'authenticated' => $admin !== null,
        'setupRequired' => $setupRequired,
        'user' => $admin,
        'csrfToken' => $csrfToken,
    ]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Admin Session Error', 'Failed to check admin session.');
}
