<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/http.php';

function startSecureSession(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }

    $isHttps =
        (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ||
        (($_SERVER['SERVER_PORT'] ?? '') === '443') ||
        (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');

    session_name('TEESZONE_ADMIN_SESS');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'domain' => '',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);

    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');

    session_start();
}

function destroyAdminSession(): void
{
    startSecureSession();
    $_SESSION = [];

    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(
            session_name(),
            '',
            time() - 42000,
            $params['path'],
            $params['domain'],
            (bool) $params['secure'],
            (bool) $params['httponly']
        );
    }

    session_destroy();
}

function getCsrfToken(): string
{
    startSecureSession();
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return (string) $_SESSION['csrf_token'];
}

function verifyCsrfToken(): void
{
    startSecureSession();
    $sessionToken = (string) ($_SESSION['csrf_token'] ?? '');
    $headerToken = (string) ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');

    if ($sessionToken === '' || $headerToken === '' || !hash_equals($sessionToken, $headerToken)) {
        sendJson(403, [
            'success' => false,
            'message' => 'Invalid or missing CSRF security token. Please refresh and try again.',
        ]);
    }
}

function getAuthenticatedAdmin(): ?array
{
    startSecureSession();

    if (empty($_SESSION['admin_id'])) {
        return null;
    }

    $security = getAppConfig()['security'];
    $now = time();
    $lastActivity = (int) ($_SESSION['last_activity'] ?? 0);
    $createdAt = (int) ($_SESSION['session_created_at'] ?? 0);

    if (
        ($lastActivity > 0 && ($now - $lastActivity) > $security['session_idle_timeout']) ||
        ($createdAt > 0 && ($now - $createdAt) > $security['session_max_lifetime'])
    ) {
        destroyAdminSession();
        return null;
    }

    $_SESSION['last_activity'] = $now;

    return [
        'id' => (int) $_SESSION['admin_id'],
        'name' => (string) ($_SESSION['admin_name'] ?? 'TeesZone Admin'),
        'email' => (string) ($_SESSION['admin_email'] ?? ''),
        'role' => (string) ($_SESSION['admin_role'] ?? 'super_admin'),
        'permissions' => is_array($_SESSION['admin_permissions'] ?? null) ? $_SESSION['admin_permissions'] : [],
    ];
}

function requireAdmin(): array
{
    $admin = getAuthenticatedAdmin();
    if ($admin === null) {
        sendJson(401, [
            'success' => false,
            'message' => 'Authentication required. Please log in.',
        ]);
    }
    return $admin;
}

function hasAnyAdmin(PDO $pdo): bool
{
    $count = (int) $pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
    return $count > 0;
}
