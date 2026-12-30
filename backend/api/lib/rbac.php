<?php

declare(strict_types=1);

require_once __DIR__ . '/auth.php';
require_once __DIR__ . '/http.php';

function getRolePermissionsMap(): array
{
    return [
        'super_admin' => ['*'],
        'content_manager' => [
            'dashboard.view',
            'content.view',
            'content.edit',
            'content.publish',
            'media.view',
            'media.manage',
            'gallery.view',
            'gallery.manage',
            'seo.manage',
        ],
        'enquiry_manager' => [
            'dashboard.view',
            'enquiries.view',
            'enquiries.update',
            'enquiries.assign',
            'enquiries.delete',
            'enquiries.export',
            'reports.view',
            'notifications.view',
        ],
        'sales_team' => [
            'dashboard.view',
            'enquiries.view',
            'enquiries.update',
            'enquiries.export',
        ],
        'product_manager' => [
            'dashboard.view',
            'products.view',
            'products.manage',
            'media.view',
            'media.manage',
        ],
    ];
}

function getEffectivePermissions(array $admin): array
{
    $role = (string) ($admin['role'] ?? 'super_admin');
    $map = getRolePermissionsMap();
    $base = $map[$role] ?? $map['sales_team'];
    if (!empty($admin['permissions']) && is_array($admin['permissions'])) {
        return array_values(array_unique(array_merge($base, $admin['permissions'])));
    }
    return $base;
}

function hasPermission(array $admin, string $permission): bool
{
    $perms = getEffectivePermissions($admin);
    if (in_array('*', $perms, true)) {
        return true;
    }
    return in_array($permission, $perms, true);
}

function requirePermission(string $permission): array
{
    $admin = requireAdmin();
    if (!hasPermission($admin, $permission)) {
        sendJson(403, [
            'success' => false,
            'message' => 'You do not have permission to perform this action (' . $permission . ').',
        ]);
    }
    return $admin;
}
