<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/auth.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['POST']);

if (getAuthenticatedAdmin() !== null) {
    verifyCsrfToken();
}

destroyAdminSession();

sendJson(200, [
    'success' => true,
    'message' => 'Logged out successfully.',
]);
