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
    $admin = $setupRequired ? null : getAuthenticatedAdmin();

    // Verify the session's admin user still exists and is active in MySQL
    if ($admin !== null) {
        $stmt = $pdo->prepare('SELECT id, name, email, role, permissions, is_active FROM admin_users WHERE id = :id LIMIT 1');
        $stmt->execute([':id' => (int) $admin['id']]);
        $dbAdmin = $stmt->fetch();
        if (!$dbAdmin || (int) $dbAdmin['is_active'] !== 1) {
            destroyAdminSession();
            $admin = null;
        } else {
            $perms = json_decode((string) ($dbAdmin['permissions'] ?? '[]'), true);
            $admin = [
                'id' => (int) $dbAdmin['id'],
                'name' => (string) $dbAdmin['name'],
                'email' => (string) $dbAdmin['email'],
                'role' => (string) ($dbAdmin['role'] ?? 'super_admin'),
                'permissions' => is_array($perms) ? $perms : [],
            ];
            $_SESSION['admin_name'] = $admin['name'];
            $_SESSION['admin_email'] = $admin['email'];
            $_SESSION['admin_role'] = $admin['role'];
            $_SESSION['admin_permissions'] = $admin['permissions'];
        }
    } elseif ($setupRequired && session_status() === PHP_SESSION_ACTIVE && !empty($_SESSION['admin_id'])) {
        destroyAdminSession();
    }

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
