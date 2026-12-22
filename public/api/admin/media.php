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
        requirePermission('media.view');
        $folder = cleanText($_GET['folder'] ?? '', 80);
        $search = cleanText($_GET['search'] ?? '', 120);

        $where = [];
        $params = [];
        if ($folder !== '' && $folder !== 'all') {
            $where[] = 'folder = :folder';
            $params[':folder'] = $folder;
        }
        if ($search !== '') {
            $like = '%' . addcslashes($search, '%_\\') . '%';
            $where[] = '(title LIKE :s1 OR alt_text LIKE :s2 OR file_path LIKE :s3)';
            $params[':s1'] = $like;
            $params[':s2'] = $like;
            $params[':s3'] = $like;
        }
        $whereSql = count($where) > 0 ? ('WHERE ' . implode(' AND ', $where)) : '';

        $stmt = $pdo->prepare("SELECT * FROM media_assets $whereSql ORDER BY created_at DESC, id DESC");
        $stmt->execute($params);
        $assets = $stmt->fetchAll();

        $folders = $pdo->query('SELECT DISTINCT folder FROM media_assets ORDER BY folder ASC')->fetchAll(PDO::FETCH_COLUMN);

        sendJson(200, [
            'success' => true,
            'assets' => $assets,
            'folders' => $folders,
        ]);
    }

    verifyCsrfToken();

    // Handle multipart file upload
    if (!empty($_FILES['file'])) {
        $admin = requirePermission('media.manage');
        $file = $_FILES['file'];
        if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
            sendJson(422, ['success' => false, 'message' => 'File upload failed.']);
        }
        if (($file['size'] ?? 0) > 6 * 1024 * 1024) {
            sendJson(422, ['success' => false, 'message' => 'Image size must be 6 MB or less.']);
        }

        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime = $finfo->file($file['tmp_name']) ?: '';
        $extMap = [
            'image/jpeg' => 'jpg',
            'image/png' => 'png',
            'image/webp' => 'webp',
            'image/gif' => 'gif',
            'image/svg+xml' => 'svg',
            'image/x-icon' => 'ico',
        ];
        if (!isset($extMap[$mime])) {
            sendJson(422, ['success' => false, 'message' => 'Unsupported image type. Allowed: JPG, PNG, WebP, GIF, SVG, ICO.']);
        }

        $folder = preg_replace('/[^a-z0-9_-]/i', '-', cleanText($_POST['folder'] ?? 'general', 60)) ?: 'general';
        $title = cleanText($_POST['title'] ?? pathinfo((string) $file['name'], PATHINFO_FILENAME), 200);
        $altText = cleanText($_POST['altText'] ?? $title, 255);
        $variant = cleanText($_POST['variant'] ?? 'desktop', 20);
        $replaceId = (int) ($_POST['replaceId'] ?? 0);

        $uploadDir = dirname(__DIR__, 2) . '/uploads/media/' . $folder;
        if (!is_dir($uploadDir) && !mkdir($uploadDir, 0755, true) && !is_dir($uploadDir)) {
            sendJson(500, ['success' => false, 'message' => 'Unable to create upload directory.']);
        }

        $filename = date('Ymd-His') . '-' . bin2hex(random_bytes(4)) . '.' . $extMap[$mime];
        $destPath = $uploadDir . '/' . $filename;
        if (!move_uploaded_file($file['tmp_name'], $destPath)) {
            sendJson(500, ['success' => false, 'message' => 'Failed to save uploaded image.']);
        }

        $publicUrl = '/uploads/media/' . $folder . '/' . $filename;
        $dims = @getimagesize($destPath);
        $width = is_array($dims) ? (int) $dims[0] : null;
        $height = is_array($dims) ? (int) $dims[1] : null;

        if ($replaceId > 0) {
            $col = $variant === 'mobile' ? 'mobile_file_path' : 'file_path';
            $pdo->prepare("UPDATE media_assets SET $col = :url, alt_text = :alt, width = COALESCE(:w, width), height = COALESCE(:h, height), file_size = :sz, mime_type = :mt WHERE id = :id")
                ->execute([
                    ':url' => $publicUrl,
                    ':alt' => $altText,
                    ':w' => $width,
                    ':h' => $height,
                    ':sz' => (int) $file['size'],
                    ':mt' => $mime,
                    ':id' => $replaceId,
                ]);
            logAdminAction($pdo, $admin, 'media_replace', 'media_asset', (string) $replaceId, ['variant' => $variant]);
            sendJson(200, ['success' => true, 'message' => 'Image replaced.', 'url' => $publicUrl]);
        }

        $stmt = $pdo->prepare(
            'INSERT INTO media_assets (folder, title, file_path, alt_text, width, height, file_size, mime_type, uploaded_by)
             VALUES (:folder, :title, :path, :alt, :w, :h, :sz, :mt, :uid)'
        );
        $stmt->execute([
            ':folder' => $folder,
            ':title' => $title,
            ':path' => $publicUrl,
            ':alt' => $altText,
            ':w' => $width,
            ':h' => $height,
            ':sz' => (int) $file['size'],
            ':mt' => $mime,
            ':uid' => $admin['id'],
        ]);
        $newId = (int) $pdo->lastInsertId();
        logAdminAction($pdo, $admin, 'media_upload', 'media_asset', (string) $newId, ['path' => $publicUrl]);
        sendJson(201, ['success' => true, 'message' => 'Image uploaded.', 'id' => $newId, 'url' => $publicUrl]);
    }

    // JSON POST actions (update metadata, register existing asset, delete)
    $input = readJsonInput();
    $action = cleanText($input['action'] ?? '', 30);

    if ($action === 'update') {
        $admin = requirePermission('media.manage');
        $id = (int) ($input['id'] ?? 0);
        $title = cleanText($input['title'] ?? '', 200);
        $altText = cleanText($input['altText'] ?? '', 255);
        $folder = cleanText($input['folder'] ?? 'general', 80);
        $pdo->prepare('UPDATE media_assets SET title = :t, alt_text = :a, folder = :f WHERE id = :id')
            ->execute([':t' => $title, ':a' => $altText, ':f' => $folder, ':id' => $id]);
        logAdminAction($pdo, $admin, 'media_update', 'media_asset', (string) $id);
        sendJson(200, ['success' => true, 'message' => 'Media details updated.']);
    }

    if ($action === 'delete') {
        $admin = requirePermission('media.manage');
        $id = (int) ($input['id'] ?? 0);
        $stmt = $pdo->prepare('SELECT file_path, mobile_file_path FROM media_assets WHERE id = :id LIMIT 1');
        $stmt->execute([':id' => $id]);
        $asset = $stmt->fetch();
        if (!$asset) {
            sendJson(404, ['success' => false, 'message' => 'Media asset not found.']);
        }
        $pdo->prepare('DELETE FROM media_assets WHERE id = :id')->execute([':id' => $id]);
        foreach ([$asset['file_path'], $asset['mobile_file_path']] as $relPath) {
            if ($relPath && str_starts_with($relPath, '/uploads/media/')) {
                $full = dirname(__DIR__, 2) . $relPath;
                if (is_file($full)) {
                    @unlink($full);
                }
            }
        }
        logAdminAction($pdo, $admin, 'media_delete', 'media_asset', (string) $id);
        sendJson(200, ['success' => true, 'message' => 'Media asset deleted.']);
    }

    sendJson(422, ['success' => false, 'message' => 'Invalid media action.']);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Media Error', 'Failed to process media request.');
}
