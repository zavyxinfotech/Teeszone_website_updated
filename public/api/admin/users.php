<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/rbac.php';
require_once __DIR__ . '/../lib/audit.php';
require_once __DIR__ . '/../lib/bootstrapV2.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['GET', 'POST']);

try {
    $pdo = getDbConnection();
    ensureV2Schema($pdo);

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        requirePermission('*');
        $users = $pdo->query(
            'SELECT id, name, email, role, permissions, is_active, last_login_at, created_at FROM admin_users ORDER BY id ASC'
        )->fetchAll();
        foreach ($users as &$u) {
            $u['id'] = (int) $u['id'];
            $u['is_active'] = (bool) $u['is_active'];
            $u['permissions'] = json_decode((string) ($u['permissions'] ?? '[]'), true) ?: [];
        }
        $auditLogs = $pdo->query(
            'SELECT id, admin_email, action, entity_type, entity_id, details_json, ip_address, created_at
             FROM admin_audit_logs ORDER BY created_at DESC LIMIT 60'
        )->fetchAll();

        sendJson(200, [
            'success' => true,
            'users' => $users,
            'auditLogs' => $auditLogs,
        ]);
    }

    verifyCsrfToken();
    $admin = requirePermission('*');
    $input = readJsonInput();
    $action = cleanText($input['action'] ?? '', 40);

    $allowedRoles = ['super_admin', 'content_manager', 'enquiry_manager', 'sales_team', 'product_manager'];

    if ($action === 'create_user') {
        $name = cleanText($input['name'] ?? '', 120);
        $email = strtolower(cleanText($input['email'] ?? '', 190));
        $password = (string) ($input['password'] ?? '');
        $role = in_array($input['role'] ?? '', $allowedRoles, true) ? $input['role'] : 'sales_team';

        if (mb_strlen($name) < 2 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 8) {
            sendJson(422, ['success' => false, 'message' => 'Valid name, email, and 8+ character password are required.']);
        }

        $dup = $pdo->prepare('SELECT id FROM admin_users WHERE email = :e LIMIT 1');
        $dup->execute([':e' => $email]);
        if ($dup->fetch()) {
            sendJson(409, ['success' => false, 'message' => 'An admin user with this email already exists.']);
        }

        $hash = password_hash($password, PASSWORD_DEFAULT);
        $pdo->prepare('INSERT INTO admin_users (name, email, role, password_hash, is_active) VALUES (:n, :e, :r, :h, 1)')
            ->execute([':n' => $name, ':e' => $email, ':r' => $role, ':h' => $hash]);
        $newId = (int) $pdo->lastInsertId();
        logAdminAction($pdo, $admin, 'user_create', 'admin_user', (string) $newId, ['email' => $email, 'role' => $role]);
        sendJson(201, ['success' => true, 'message' => 'Admin user created.']);
    }

    if ($action === 'update_user') {
        $id = (int) ($input['id'] ?? 0);
        $role = in_array($input['role'] ?? '', $allowedRoles, true) ? $input['role'] : 'sales_team';
        $isActive = isset($input['isActive']) ? ($input['isActive'] ? 1 : 0) : 1;
        $name = cleanText($input['name'] ?? '', 120);

        if ($id === $admin['id'] && $isActive === 0) {
            sendJson(422, ['success' => false, 'message' => 'You cannot deactivate your own account.']);
        }

        $pdo->prepare('UPDATE admin_users SET name = COALESCE(NULLIF(:n, ""), name), role = :r, is_active = :act WHERE id = :id')
            ->execute([':n' => $name, ':r' => $role, ':act' => $isActive, ':id' => $id]);

        if (!empty($input['newPassword']) && strlen((string) $input['newPassword']) >= 8) {
            $hash = password_hash((string) $input['newPassword'], PASSWORD_DEFAULT);
            $pdo->prepare('UPDATE admin_users SET password_hash = :h WHERE id = :id')->execute([':h' => $hash, ':id' => $id]);
        }

        logAdminAction($pdo, $admin, 'user_update', 'admin_user', (string) $id, ['role' => $role, 'isActive' => (bool) $isActive]);
        sendJson(200, ['success' => true, 'message' => 'User updated.']);
    }

    sendJson(422, ['success' => false, 'message' => 'Invalid user action.']);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Users Error', 'Failed to process user request.');
}
