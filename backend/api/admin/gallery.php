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
        requirePermission('gallery.view');
        $categories = $pdo->query('SELECT * FROM gallery_categories ORDER BY sort_order ASC, id ASC')->fetchAll();
        $items = $pdo->query('SELECT * FROM gallery_items ORDER BY sort_order ASC, id DESC')->fetchAll();
        $reviews = $pdo->query('SELECT * FROM client_reviews ORDER BY sort_order ASC, id DESC')->fetchAll();
        sendJson(200, [
            'success' => true,
            'categories' => $categories,
            'items' => $items,
            'reviews' => $reviews,
        ]);
    }

    verifyCsrfToken();
    $admin = requirePermission('gallery.manage');
    $input = readJsonInput();
    $action = cleanText($input['action'] ?? '', 40);

    if ($action === 'save_item') {
        $id = (int) ($input['id'] ?? 0);
        $title = cleanText($input['title'] ?? '', 200);
        $desc = cleanText($input['description'] ?? '', 1000);
        $catSlug = cleanText($input['categorySlug'] ?? 'manufacturing', 80);
        $imageUrl = cleanText($input['imageUrl'] ?? '', 500);
        $isEnabled = isset($input['isEnabled']) ? ($input['isEnabled'] ? 1 : 0) : 1;
        $sortOrder = (int) ($input['sortOrder'] ?? 0);

        if ($title === '' || $imageUrl === '') {
            sendJson(422, ['success' => false, 'message' => 'Title and image URL are required.']);
        }

        if ($id > 0) {
            $pdo->prepare('UPDATE gallery_items SET category_slug=:cs, title=:t, description=:d, image_url=:iu, is_enabled=:en, sort_order=:so WHERE id=:id')
                ->execute([':cs' => $catSlug, ':t' => $title, ':d' => $desc, ':iu' => $imageUrl, ':en' => $isEnabled, ':so' => $sortOrder, ':id' => $id]);
        } else {
            $pdo->prepare('INSERT INTO gallery_items (category_slug, title, description, image_url, is_enabled, sort_order) VALUES (:cs, :t, :d, :iu, :en, :so)')
                ->execute([':cs' => $catSlug, ':t' => $title, ':d' => $desc, ':iu' => $imageUrl, ':en' => $isEnabled, ':so' => $sortOrder]);
        }
        logAdminAction($pdo, $admin, 'gallery_save_item', 'gallery_item', (string) $id);
        sendJson(200, ['success' => true, 'message' => 'Gallery item saved.']);
    }

    if ($action === 'delete_item') {
        $id = (int) ($input['id'] ?? 0);
        $pdo->prepare('DELETE FROM gallery_items WHERE id = :id')->execute([':id' => $id]);
        logAdminAction($pdo, $admin, 'gallery_delete_item', 'gallery_item', (string) $id);
        sendJson(200, ['success' => true, 'message' => 'Gallery item deleted.']);
    }

    if ($action === 'save_category') {
        $id = (int) ($input['id'] ?? 0);
        $name = cleanText($input['name'] ?? '', 120);
        $slug = cleanText($input['slug'] ?? '', 80) ?: strtolower(trim(preg_replace('/[^a-z0-9]+/i', '-', $name) ?? '', '-'));
        $sortOrder = (int) ($input['sortOrder'] ?? 0);
        $isVisible = isset($input['isVisible']) ? ($input['isVisible'] ? 1 : 0) : 1;
        if ($name === '' || $slug === '') {
            sendJson(422, ['success' => false, 'message' => 'Category name and slug are required.']);
        }
        if ($id > 0) {
            $pdo->prepare('UPDATE gallery_categories SET slug=:s, name=:n, sort_order=:so, is_visible=:v WHERE id=:id')
                ->execute([':s' => $slug, ':n' => $name, ':so' => $sortOrder, ':v' => $isVisible, ':id' => $id]);
        } else {
            $pdo->prepare('INSERT INTO gallery_categories (slug, name, sort_order, is_visible) VALUES (:s, :n, :so, :v)')
                ->execute([':s' => $slug, ':n' => $name, ':so' => $sortOrder, ':v' => $isVisible]);
        }
        logAdminAction($pdo, $admin, 'gallery_save_category', 'gallery_category', (string) $id, ['slug' => $slug]);
        sendJson(200, ['success' => true, 'message' => 'Gallery category saved.']);
    }

    if ($action === 'delete_category') {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) {
            sendJson(422, ['success' => false, 'message' => 'Valid category ID is required.']);
        }
        $pdo->prepare('DELETE FROM gallery_categories WHERE id = :id')->execute([':id' => $id]);
        logAdminAction($pdo, $admin, 'gallery_delete_category', 'gallery_category', (string) $id);
        sendJson(200, ['success' => true, 'message' => 'Gallery category deleted.']);
    }

    if ($action === 'reorder_items') {
        $orderedIds = array_values(array_filter(array_map('intval', (array) ($input['orderedIds'] ?? [])), static fn($v) => $v > 0));
        $stmt = $pdo->prepare('UPDATE gallery_items SET sort_order = :so WHERE id = :id');
        foreach ($orderedIds as $idx => $itemId) {
            $stmt->execute([':so' => $idx + 1, ':id' => $itemId]);
        }
        logAdminAction($pdo, $admin, 'gallery_reorder_items', 'gallery_item', implode(',', $orderedIds));
        sendJson(200, ['success' => true, 'message' => 'Gallery order updated.']);
    }

    if ($action === 'save_review') {
        $id = (int) ($input['id'] ?? 0);
        $clientName = cleanText($input['clientName'] ?? '', 160);
        $org = cleanText($input['organization'] ?? '', 200);
        $rating = min(5, max(1, (int) ($input['rating'] ?? 5)));
        $reviewText = cleanText($input['reviewText'] ?? '', 2000);
        $avatarUrl = cleanText($input['avatarUrl'] ?? '', 500);
        $sortOrder = (int) ($input['sortOrder'] ?? 0);
        $isEnabled = isset($input['isEnabled']) ? ($input['isEnabled'] ? 1 : 0) : 1;
        if ($id > 0) {
            $pdo->prepare('UPDATE client_reviews SET client_name=:cn, organization=:org, rating=:rt, review_text=:rt2, avatar_url=:av, sort_order=:so, is_enabled=:en WHERE id=:id')
                ->execute([':cn' => $clientName, ':org' => $org, ':rt' => $rating, ':rt2' => $reviewText, ':av' => $avatarUrl, ':so' => $sortOrder, ':en' => $isEnabled, ':id' => $id]);
        } else {
            $pdo->prepare('INSERT INTO client_reviews (client_name, organization, rating, review_text, avatar_url, sort_order, is_enabled) VALUES (:cn, :org, :rt, :rt2, :av, :so, :en)')
                ->execute([':cn' => $clientName, ':org' => $org, ':rt' => $rating, ':rt2' => $reviewText, ':av' => $avatarUrl, ':so' => $sortOrder, ':en' => $isEnabled]);
        }
        sendJson(200, ['success' => true, 'message' => 'Client review saved.']);
    }

    if ($action === 'delete_review') {
        $id = (int) ($input['id'] ?? 0);
        $pdo->prepare('DELETE FROM client_reviews WHERE id = :id')->execute([':id' => $id]);
        sendJson(200, ['success' => true, 'message' => 'Client review deleted.']);
    }

    sendJson(422, ['success' => false, 'message' => 'Invalid gallery action.']);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Gallery Error', 'Failed to process gallery request.');
}
