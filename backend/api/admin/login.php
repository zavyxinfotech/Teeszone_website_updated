<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/auth.php';
require_once __DIR__ . '/../lib/rateLimit.php';
require_once __DIR__ . '/../lib/bootstrapV2.php';
require_once __DIR__ . '/../lib/audit.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['POST']);

$input = readJsonInput();
$email = strtolower(cleanText($input['email'] ?? '', 190));
$password = (string) ($input['password'] ?? '');

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $password === '') {
    sendJson(422, [
        'success' => false,
        'message' => 'Please enter a valid email and password.',
    ]);
}

try {
    $pdo = getDbConnection();
    ensureV2Schema($pdo);
    enforceRateLimit($pdo, 'admin_login', 10, 900);

    $stmt = $pdo->prepare(
        'SELECT id, name, email, role, permissions, password_hash, is_active
         FROM admin_users
         WHERE email = :email
         LIMIT 1'
    );
    $stmt->execute([':email' => $email]);
    $user = $stmt->fetch();

    if (!$user || (int) $user['is_active'] !== 1 || !password_verify($password, (string) $user['password_hash'])) {
        sendJson(401, [
            'success' => false,
            'message' => 'Invalid email address or password.',
        ]);
    }

    if (password_needs_rehash((string) $user['password_hash'], PASSWORD_DEFAULT)) {
        $newHash = password_hash($password, PASSWORD_DEFAULT);
        $rehashStmt = $pdo->prepare('UPDATE admin_users SET password_hash = :hash WHERE id = :id');
        $rehashStmt->execute([':hash' => $newHash, ':id' => (int) $user['id']]);
    }

    $loginUpdate = $pdo->prepare('UPDATE admin_users SET last_login_at = NOW() WHERE id = :id');
    $loginUpdate->execute([':id' => (int) $user['id']]);

    startSecureSession();
    session_regenerate_id(true);

    $now = time();
    $maxLifetime = max(60, (int) ($config['security']['session_max_lifetime'] ?? ADMIN_SESSION_TTL_SECONDS));
    $role = (string) ($user['role'] ?? 'super_admin');
    $permissions = json_decode((string) ($user['permissions'] ?? '[]'), true);
    if (!is_array($permissions)) {
        $permissions = [];
    }

    $_SESSION['admin_id'] = (int) $user['id'];
    $_SESSION['admin_name'] = (string) $user['name'];
    $_SESSION['admin_email'] = (string) $user['email'];
    $_SESSION['admin_role'] = $role;
    $_SESSION['admin_permissions'] = $permissions;
    $_SESSION['last_activity'] = $now;
    $_SESSION['session_created_at'] = $now;
    $_SESSION['session_expires_at'] = $now + $maxLifetime;
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));

    $adminSummary = [
        'id' => (int) $user['id'],
        'name' => (string) $user['name'],
        'email' => (string) $user['email'],
        'role' => $role,
        'permissions' => $permissions,
    ];
    logAdminAction($pdo, $adminSummary, 'login', 'admin_user', (string) $user['id']);

    sendJson(200, [
        'success' => true,
        'user' => $adminSummary,
        'csrfToken' => $_SESSION['csrf_token'],
    ]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Admin Login Error', 'Unable to process login right now.');
}
