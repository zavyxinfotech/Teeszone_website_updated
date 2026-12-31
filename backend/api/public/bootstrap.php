<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/rbac.php';
require_once __DIR__ . '/../lib/bootstrapV2.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['GET']);

try {
    $pdo = getDbConnection();
    ensureV2Schema($pdo);

    $page = cleanText($_GET['page'] ?? '', 60);
    $wantsPreview = ($_GET['preview'] ?? '') === '1';
    $isPreview = false;
    if ($wantsPreview) {
        $admin = getAuthenticatedAdmin();
        if ($admin !== null && (hasPermission($admin, '*') || hasPermission($admin, 'content.view'))) {
            $isPreview = true;
        }
    }

    if ($page !== '') {
        $secStmt = $pdo->prepare(
            'SELECT page_key, section_key, title, content_json, draft_json, is_enabled, sort_order
             FROM cms_sections
             WHERE page_key = :page
             ORDER BY sort_order ASC, id ASC'
        );
        $secStmt->execute([':page' => $page]);
    } else {
        $secStmt = $pdo->query(
            'SELECT page_key, section_key, title, content_json, draft_json, is_enabled, sort_order
             FROM cms_sections
             ORDER BY page_key ASC, sort_order ASC, id ASC'
        );
    }

    $sections = [];
    foreach ($secStmt->fetchAll() as $row) {
        $enabled = (bool) $row['is_enabled'];
        if (!$enabled) {
            $content = [];
        } elseif ($isPreview && !empty($row['draft_json'])) {
            $content = json_decode((string) $row['draft_json'], true) ?: [];
        } else {
            $content = json_decode((string) $row['content_json'], true) ?: [];
        }
        $sections[] = [
            'page_key' => $row['page_key'],
            'section_key' => $row['section_key'],
            'title' => $row['title'],
            'content' => $content,
            'is_enabled' => $enabled,
            'sort_order' => (int) $row['sort_order'],
        ];
    }

    $products = $pdo->query(
        'SELECT id, slug, name, category_slug, category_label, tagline, description, image, images_json, fabrics_json, gsm_range, moq, branding_techniques_json, features_json, best_for, sort_order
         FROM products WHERE is_visible = 1 ORDER BY sort_order ASC, id ASC'
    )->fetchAll();

    foreach ($products as &$p) {
        $p['images'] = json_decode((string) ($p['images_json'] ?? '[]'), true) ?: [];
        $p['fabrics'] = json_decode((string) ($p['fabrics_json'] ?? '[]'), true) ?: [];
        $p['brandingTechniques'] = json_decode((string) ($p['branding_techniques_json'] ?? '[]'), true) ?: [];
        $p['features'] = json_decode((string) ($p['features_json'] ?? '[]'), true) ?: [];
        unset($p['images_json'], $p['fabrics_json'], $p['branding_techniques_json'], $p['features_json']);
    }

    $categories = $pdo->query(
        'SELECT id, slug, name, description, sort_order FROM product_categories WHERE is_visible = 1 ORDER BY sort_order ASC, id ASC'
    )->fetchAll();

    $galleryCategories = $pdo->query(
        'SELECT id, slug, name, sort_order FROM gallery_categories WHERE is_visible = 1 ORDER BY sort_order ASC, id ASC'
    )->fetchAll();

    $gallery = $pdo->query(
        'SELECT id, category_slug, title, description, image_url, sort_order FROM gallery_items WHERE is_enabled = 1 ORDER BY sort_order ASC, id ASC'
    )->fetchAll();

    $reviews = $pdo->query(
        'SELECT id, client_name, organization, rating, review_text, avatar_url FROM client_reviews WHERE is_enabled = 1 ORDER BY sort_order ASC, id ASC'
    )->fetchAll();

    $settingsRows = $pdo->query('SELECT setting_key, setting_group, setting_value FROM site_settings')->fetchAll();
    $settings = [];
    foreach ($settingsRows as $sr) {
        $settings[$sr['setting_key']] = $sr['setting_value'];
    }

    $formsRows = $pdo->query('SELECT form_key, form_name, page_path, description, confirmation_message, fields_json, draft_fields_json, version, is_active FROM form_configs')->fetchAll();
    $forms = [];
    foreach ($formsRows as $fr) {
        $fr['version'] = (int) ($fr['version'] ?? 1);
        $fr['is_active'] = (bool) $fr['is_active'];
        if ($isPreview && !empty($fr['draft_fields_json'])) {
            $fr['fields'] = json_decode((string) $fr['draft_fields_json'], true) ?: [];
        } else {
            $fr['fields'] = json_decode((string) $fr['fields_json'], true) ?: [];
        }
        unset($fr['fields_json'], $fr['draft_fields_json']);
        $forms[$fr['form_key']] = $fr;
    }

    header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
    header('Pragma: no-cache');
    sendJson(200, [
        'success' => true,
        'isPreview' => $isPreview,
        'sections' => $sections,
        'products' => $products,
        'productCategories' => $categories,
        'galleryCategories' => $galleryCategories,
        'gallery' => $gallery,
        'reviews' => $reviews,
        'settings' => $settings,
        'forms' => $forms,
    ]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Public Bootstrap Error', 'Failed to load site data.');
}
