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
        requirePermission('products.view');
        $categories = $pdo->query('SELECT * FROM product_categories ORDER BY sort_order ASC, id ASC')->fetchAll();
        $products = $pdo->query('SELECT * FROM products ORDER BY sort_order ASC, id ASC')->fetchAll();
        foreach ($products as &$p) {
            $p['id'] = (int) $p['id'];
            $p['is_visible'] = (bool) $p['is_visible'];
            $p['sort_order'] = (int) $p['sort_order'];
            $p['images'] = json_decode((string) ($p['images_json'] ?? '[]'), true) ?: [];
            $p['fabrics'] = json_decode((string) ($p['fabrics_json'] ?? '[]'), true) ?: [];
            $p['brandingTechniques'] = json_decode((string) ($p['branding_techniques_json'] ?? '[]'), true) ?: [];
            $p['features'] = json_decode((string) ($p['features_json'] ?? '[]'), true) ?: [];
            unset($p['images_json'], $p['fabrics_json'], $p['branding_techniques_json'], $p['features_json']);
        }
        sendJson(200, ['success' => true, 'categories' => $categories, 'products' => $products]);
    }

    verifyCsrfToken();
    $input = readJsonInput();
    $action = cleanText($input['action'] ?? '', 40);

    if ($action === 'save_product') {
        $admin = requirePermission('products.manage');
        $id = (int) ($input['id'] ?? 0);
        $name = cleanText($input['name'] ?? '', 200);
        $slug = cleanText($input['slug'] ?? '', 120);
        if ($slug === '') {
            $slug = strtolower(trim(preg_replace('/[^a-z0-9]+/i', '-', $name) ?? '', '-'));
        }
        $catSlug = cleanText($input['categorySlug'] ?? 'corporate', 80);
        $catLabel = cleanText($input['categoryLabel'] ?? $catSlug, 160);
        $tagline = cleanText($input['tagline'] ?? '', 255);
        $description = cleanText($input['description'] ?? '', 3000);
        $image = cleanText($input['image'] ?? '', 500);
        $images = json_encode(array_values((array) ($input['images'] ?? [])), JSON_UNESCAPED_UNICODE);
        $fabrics = json_encode(array_values((array) ($input['fabrics'] ?? [])), JSON_UNESCAPED_UNICODE);
        $gsmRange = cleanText($input['gsmRange'] ?? '', 120);
        $moq = cleanText($input['moq'] ?? '', 120);
        $branding = json_encode(array_values((array) ($input['brandingTechniques'] ?? [])), JSON_UNESCAPED_UNICODE);
        $features = json_encode(array_values((array) ($input['features'] ?? [])), JSON_UNESCAPED_UNICODE);
        $bestFor = cleanText($input['bestFor'] ?? '', 500);
        $isVisible = isset($input['isVisible']) ? ($input['isVisible'] ? 1 : 0) : 1;
        $sortOrder = (int) ($input['sortOrder'] ?? 0);

        if ($name === '') {
            sendJson(422, ['success' => false, 'message' => 'Product name is required.']);
        }

        if ($id > 0) {
            $pdo->prepare(
                'UPDATE products SET slug=:slug, name=:name, category_slug=:cs, category_label=:cl, tagline=:tag,
                 description=:desc, image=:img, images_json=:imgs, fabrics_json=:fab, gsm_range=:gsm, moq=:moq,
                 branding_techniques_json=:br, features_json=:feat, best_for=:bf, is_visible=:vis, sort_order=:so WHERE id=:id'
            )->execute([
                ':slug' => $slug, ':name' => $name, ':cs' => $catSlug, ':cl' => $catLabel, ':tag' => $tagline,
                ':desc' => $description, ':img' => $image, ':imgs' => $images, ':fab' => $fabrics, ':gsm' => $gsmRange,
                ':moq' => $moq, ':br' => $branding, ':feat' => $features, ':bf' => $bestFor, ':vis' => $isVisible,
                ':so' => $sortOrder, ':id' => $id,
            ]);
            logAdminAction($pdo, $admin, 'product_update', 'product', (string) $id, ['name' => $name]);
            sendJson(200, ['success' => true, 'message' => 'Product updated.', 'id' => $id]);
        }

        $pdo->prepare(
            'INSERT INTO products (slug, name, category_slug, category_label, tagline, description, image, images_json, fabrics_json, gsm_range, moq, branding_techniques_json, features_json, best_for, is_visible, sort_order)
             VALUES (:slug, :name, :cs, :cl, :tag, :desc, :img, :imgs, :fab, :gsm, :moq, :br, :feat, :bf, :vis, :so)'
        )->execute([
            ':slug' => $slug, ':name' => $name, ':cs' => $catSlug, ':cl' => $catLabel, ':tag' => $tagline,
            ':desc' => $description, ':img' => $image, ':imgs' => $images, ':fab' => $fabrics, ':gsm' => $gsmRange,
            ':moq' => $moq, ':br' => $branding, ':feat' => $features, ':bf' => $bestFor, ':vis' => $isVisible,
            ':so' => $sortOrder,
        ]);
        $newId = (int) $pdo->lastInsertId();
        logAdminAction($pdo, $admin, 'product_create', 'product', (string) $newId, ['name' => $name]);
        sendJson(201, ['success' => true, 'message' => 'Product created.', 'id' => $newId]);
    }

    if ($action === 'delete_product') {
        $admin = requirePermission('products.manage');
        $id = (int) ($input['id'] ?? 0);
        $pdo->prepare('DELETE FROM products WHERE id = :id')->execute([':id' => $id]);
        logAdminAction($pdo, $admin, 'product_delete', 'product', (string) $id);
        sendJson(200, ['success' => true, 'message' => 'Product deleted.']);
    }

    if ($action === 'save_category') {
        $admin = requirePermission('products.manage');
        $id = (int) ($input['id'] ?? 0);
        $name = cleanText($input['name'] ?? '', 160);
        $slug = cleanText($input['slug'] ?? '', 80) ?: strtolower(trim(preg_replace('/[^a-z0-9]+/i', '-', $name) ?? '', '-'));
        $desc = cleanText($input['description'] ?? '', 500);
        $sortOrder = (int) ($input['sortOrder'] ?? 0);
        $isVisible = isset($input['isVisible']) ? ($input['isVisible'] ? 1 : 0) : 1;

        if ($id > 0) {
            $pdo->prepare('UPDATE product_categories SET slug=:s, name=:n, description=:d, sort_order=:so, is_visible=:v WHERE id=:id')
                ->execute([':s' => $slug, ':n' => $name, ':d' => $desc, ':so' => $sortOrder, ':v' => $isVisible, ':id' => $id]);
        } else {
            $pdo->prepare('INSERT INTO product_categories (slug, name, description, sort_order, is_visible) VALUES (:s, :n, :d, :so, :v)')
                ->execute([':s' => $slug, ':n' => $name, ':d' => $desc, ':so' => $sortOrder, ':v' => $isVisible]);
        }
        logAdminAction($pdo, $admin, 'product_category_save', 'product_category', $slug);
        sendJson(200, ['success' => true, 'message' => 'Category saved.']);
    }

    if ($action === 'delete_category') {
        $admin = requirePermission('products.manage');
        $id = (int) ($input['id'] ?? 0);
        $pdo->prepare('DELETE FROM product_categories WHERE id = :id')->execute([':id' => $id]);
        logAdminAction($pdo, $admin, 'product_category_delete', 'product_category', (string) $id);
        sendJson(200, ['success' => true, 'message' => 'Category deleted.']);
    }

    sendJson(422, ['success' => false, 'message' => 'Invalid product action.']);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Products Error', 'Failed to process product request.');
}
