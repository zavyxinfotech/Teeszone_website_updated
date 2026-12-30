<?php

declare(strict_types=1);

function logAdminAction(
    PDO $pdo,
    ?array $admin,
    string $action,
    string $entityType,
    ?string $entityId = null,
    array $details = []
): void {
    try {
        $stmt = $pdo->prepare(
            'INSERT INTO admin_audit_logs (admin_id, admin_email, action, entity_type, entity_id, details_json, ip_address)
             VALUES (:admin_id, :admin_email, :action, :entity_type, :entity_id, :details_json, :ip_address)'
        );
        $stmt->execute([
            ':admin_id' => $admin['id'] ?? null,
            ':admin_email' => $admin['email'] ?? null,
            ':action' => mb_substr($action, 0, 80, 'UTF-8'),
            ':entity_type' => mb_substr($entityType, 0, 60, 'UTF-8'),
            ':entity_id' => $entityId !== null ? mb_substr($entityId, 0, 64, 'UTF-8') : null,
            ':details_json' => count($details) > 0 ? json_encode($details, JSON_UNESCAPED_UNICODE) : null,
            ':ip_address' => (string) ($_SERVER['REMOTE_ADDR'] ?? ''),
        ]);
    } catch (Throwable $e) {
        error_log('[TeesZone Audit Log Error] ' . $e->getMessage());
    }
}
