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
        requireAdmin();
        $rows = $pdo->query('SELECT setting_key, setting_group, setting_value FROM site_settings')->fetchAll();
        $settings = [];
        foreach ($rows as $r) {
            $settings[$r['setting_key']] = $r['setting_value'];
        }
        sendJson(200, ['success' => true, 'settings' => $settings]);
    }

    verifyCsrfToken();
    $admin = requirePermission('*');
    $input = readJsonInput();
    $settings = is_array($input['settings'] ?? null) ? $input['settings'] : [];
    $group = cleanText($input['group'] ?? 'general', 60);

    $stmt = $pdo->prepare(
        'INSERT INTO site_settings (setting_key, setting_group, setting_value)
         VALUES (:k, :g, :v)
         ON DUPLICATE KEY UPDATE setting_group = VALUES(setting_group), setting_value = VALUES(setting_value)'
    );

    foreach ($settings as $key => $value) {
        $cleanKey = cleanText((string) $key, 100);
        if ($cleanKey === '') continue;
        $stmt->execute([
            ':k' => $cleanKey,
            ':g' => $group,
            ':v' => is_string($value) ? $value : json_encode($value, JSON_UNESCAPED_UNICODE),
        ]);
    }

    logAdminAction($pdo, $admin, 'settings_update', 'site_settings', $group, ['keys' => array_keys($settings)]);
    sendJson(200, ['success' => true, 'message' => 'Settings saved successfully.']);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Settings Error', 'Failed to save settings.');
}
