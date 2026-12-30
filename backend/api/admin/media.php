<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/rbac.php';
require_once __DIR__ . '/../lib/audit.php';
require_once __DIR__ . '/../lib/bootstrapV2.php';
require_once __DIR__ . '/../lib/imageWebp.php';
require_once __DIR__ . '/../lib/s3Client.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['GET', 'POST']);

function deleteStoredMediaObject(string $url, array $awsConfig): void
{
    if ($url === '') {
        return;
    }

    if (str_starts_with($url, '/uploads/media/')) {
        $full = dirname(__DIR__, 2) . $url;
        if (is_file($full)) {
            @unlink($full);
        }
        return;
    }

    $cloudfrontDomain = (string) ($awsConfig['cloudfront_domain'] ?? '');
    $s3Key = s3KeyFromCloudFrontUrl($url, $cloudfrontDomain);
    if ($s3Key !== null && !empty($awsConfig['key']) && !empty($awsConfig['secret'])) {
        $del = s3DeleteObject($awsConfig, $s3Key);
        if (!$del['success']) {
            error_log('[TeesZone S3 Delete Warning] ' . ($del['error'] ?? 'Unknown error'));
        }
    }
}

try {
    $pdo = getDbConnection();
    ensureV2Schema($pdo);
    $awsConfig = $config['aws'] ?? [];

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

        // Collect reference map for usage visibility in Media Library
        $cmsRows = $pdo->query('SELECT page_key, section_key, content_json, draft_json FROM cms_sections')->fetchAll();
        $prodRows = $pdo->query('SELECT name, image, images_json FROM products')->fetchAll();
        $galRows = $pdo->query('SELECT title, image_url FROM gallery_items')->fetchAll();
        $revRows = $pdo->query('SELECT client_name, avatar_url FROM client_reviews')->fetchAll();
        $setRows = $pdo->query('SELECT setting_key, setting_value FROM site_settings')->fetchAll();

        $cloudfrontDomain = (string) ($awsConfig['cloudfront_domain'] ?? '');
        foreach ($assets as &$a) {
            $url = (string) ($a['file_path'] ?? '');
            $mobUrl = (string) ($a['mobile_file_path'] ?? '');
            $a['s3_key'] = s3KeyFromCloudFrontUrl($url, $cloudfrontDomain);
            $usedIn = [];
            foreach (array_filter([$url, $mobUrl]) as $u) {
                foreach ($cmsRows as $r) {
                    if (str_contains((string) $r['content_json'], $u) || str_contains((string) ($r['draft_json'] ?? ''), $u)) {
                        $usedIn[] = 'CMS: ' . $r['page_key'] . '/' . $r['section_key'];
                    }
                }
                foreach ($prodRows as $r) {
                    if ((string) $r['image'] === $u || str_contains((string) ($r['images_json'] ?? ''), $u)) {
                        $usedIn[] = 'Product: ' . $r['name'];
                    }
                }
                foreach ($galRows as $r) {
                    if ((string) $r['image_url'] === $u) {
                        $usedIn[] = 'Gallery: ' . $r['title'];
                    }
                }
                foreach ($revRows as $r) {
                    if ((string) ($r['avatar_url'] ?? '') === $u) {
                        $usedIn[] = 'Review: ' . $r['client_name'];
                    }
                }
                foreach ($setRows as $r) {
                    if (str_contains((string) ($r['setting_value'] ?? ''), $u)) {
                        $usedIn[] = 'Setting: ' . $r['setting_key'];
                    }
                }
            }
            $a['used_in'] = array_values(array_unique($usedIn));
        }
        unset($a);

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
        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime = $finfo->file($file['tmp_name']) ?: '';
        $allowedImageMimes = [
            'image/jpeg',
            'image/png',
            'image/webp',
            'image/gif',
            'image/svg+xml',
            'image/x-icon',
        ];
        $allowedVideoMimes = [
            'video/mp4',
            'video/webm',
        ];
        $isVideo = in_array($mime, $allowedVideoMimes, true);
        if (!in_array($mime, $allowedImageMimes, true) && !$isVideo) {
            sendJson(422, ['success' => false, 'message' => 'Unsupported file type. Allowed: JPG, PNG, WebP, GIF, SVG, ICO, MP4, WebM.']);
        }
        $maxBytes = $isVideo ? 25 * 1024 * 1024 : 6 * 1024 * 1024;
        if (($file['size'] ?? 0) > $maxBytes) {
            sendJson(422, ['success' => false, 'message' => $isVideo ? 'Video size must be 25 MB or less.' : 'Image size must be 6 MB or less.']);
        }

        $folder = preg_replace('/[^a-z0-9_-]/i', '-', cleanText($_POST['folder'] ?? 'general', 60)) ?: 'general';
        $title = cleanText($_POST['title'] ?? pathinfo((string) $file['name'], PATHINFO_FILENAME), 200);
        $altText = cleanText($_POST['altText'] ?? $title, 255);
        $variant = cleanText($_POST['variant'] ?? 'desktop', 20);
        $replaceId = (int) ($_POST['replaceId'] ?? 0);

        $col = $variant === 'mobile' ? 'mobile_file_path' : 'file_path';
        $oldPath = '';
        if ($replaceId > 0) {
            $oldStmt = $pdo->prepare("SELECT id, $col FROM media_assets WHERE id = :id LIMIT 1");
            $oldStmt->execute([':id' => $replaceId]);
            $existingRow = $oldStmt->fetch();
            if (!$existingRow) {
                sendJson(404, ['success' => false, 'message' => 'Target media asset not found for replacement.']);
            }
            $oldPath = (string) ($existingRow[$col] ?? '');
        }

        if ($isVideo) {
            $rawData = file_get_contents($file['tmp_name']);
            if ($rawData === false) {
                sendJson(500, ['success' => false, 'message' => 'Failed to read uploaded video.']);
            }
            $processed = [
                'data' => $rawData,
                'mime' => $mime,
                'ext' => $mime === 'video/webm' ? 'webm' : 'mp4',
                'width' => null,
                'height' => null,
                'size' => strlen($rawData),
            ];
        } else {
            try {
                $processed = processUploadedImageForStorage($file['tmp_name'], $mime, 86);
            } catch (InvalidArgumentException $imgErr) {
                sendJson(422, ['success' => false, 'message' => $imgErr->getMessage()]);
            }
        }

        $filename = date('Ymd-His') . '-' . bin2hex(random_bytes(4)) . '.' . $processed['ext'];

        $useS3 = !empty($awsConfig['use_s3'])
            && trim((string) ($awsConfig['key'] ?? '')) !== ''
            && trim((string) ($awsConfig['secret'] ?? '')) !== '';

        $uploadedS3Key = null;
        $localDestPath = null;

        if ($useS3) {
            $uploadedS3Key = 'uploads/' . $folder . '/' . $filename;
            $uploadRes = s3PutObject($awsConfig, $uploadedS3Key, $processed['data'], $processed['mime']);
            if (!$uploadRes['success']) {
                error_log('[TeesZone S3 Upload Error] ' . ($uploadRes['error'] ?? 'Unknown S3 error'));
                sendJson(502, [
                    'success' => false,
                    'message' => 'Failed to upload image to cloud storage. Please try again.',
                ]);
            }
            $cloudfrontDomain = rtrim((string) ($awsConfig['cloudfront_domain'] ?? ''), '/');
            $publicUrl = $cloudfrontDomain . '/' . $uploadedS3Key;
        } else {
            $uploadDir = dirname(__DIR__, 2) . '/uploads/media/' . $folder;
            if (!is_dir($uploadDir) && !mkdir($uploadDir, 0755, true) && !is_dir($uploadDir)) {
                sendJson(500, ['success' => false, 'message' => 'Unable to create upload directory.']);
            }
            $localDestPath = $uploadDir . '/' . $filename;
            if (file_put_contents($localDestPath, $processed['data']) === false) {
                sendJson(500, ['success' => false, 'message' => 'Failed to save uploaded image.']);
            }
            $publicUrl = '/uploads/media/' . $folder . '/' . $filename;
        }

        $width = $processed['width'];
        $height = $processed['height'];
        $storedSize = $processed['size'];
        $storedMime = $processed['mime'];

        try {
            if ($replaceId > 0) {
                $pdo->prepare("UPDATE media_assets SET $col = :url, alt_text = :alt, width = COALESCE(:w, width), height = COALESCE(:h, height), file_size = :sz, mime_type = :mt WHERE id = :id")
                    ->execute([
                        ':url' => $publicUrl,
                        ':alt' => $altText,
                        ':w' => $width,
                        ':h' => $height,
                        ':sz' => $storedSize,
                        ':mt' => $storedMime,
                        ':id' => $replaceId,
                    ]);

                // Delete old replaced asset only after new upload and DB update both succeeded
                if ($oldPath !== '' && $oldPath !== $publicUrl) {
                    deleteStoredMediaObject($oldPath, $awsConfig);
                }

                logAdminAction($pdo, $admin, 'media_replace', 'media_asset', (string) $replaceId, ['variant' => $variant, 'storage' => $useS3 ? 's3' : 'local']);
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
                ':sz' => $storedSize,
                ':mt' => $storedMime,
                ':uid' => $admin['id'],
            ]);
            $newId = (int) $pdo->lastInsertId();
            logAdminAction($pdo, $admin, 'media_upload', 'media_asset', (string) $newId, ['path' => $publicUrl, 'storage' => $useS3 ? 's3' : 'local']);
            sendJson(201, ['success' => true, 'message' => 'Image uploaded.', 'id' => $newId, 'url' => $publicUrl]);
        } catch (Throwable $dbErr) {
            // Roll back newly uploaded object if DB persistence failed
            if ($uploadedS3Key !== null) {
                $rollback = s3DeleteObject($awsConfig, $uploadedS3Key);
                if (!$rollback['success']) {
                    error_log('[TeesZone S3 Rollback Warning] Failed to delete orphaned key ' . $uploadedS3Key . ': ' . ($rollback['error'] ?? 'Unknown error'));
                }
            } elseif ($localDestPath !== null && is_file($localDestPath)) {
                @unlink($localDestPath);
            }
            throw $dbErr;
        }
    }

    // JSON POST actions (update metadata, delete)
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
        $force = !empty($input['force']);
        $stmt = $pdo->prepare('SELECT file_path, mobile_file_path FROM media_assets WHERE id = :id LIMIT 1');
        $stmt->execute([':id' => $id]);
        $asset = $stmt->fetch();
        if (!$asset) {
            sendJson(404, ['success' => false, 'message' => 'Media asset not found.']);
        }

        if (!$force) {
            $references = [];
            foreach (array_filter([$asset['file_path'] ?? '', $asset['mobile_file_path'] ?? '']) as $targetUrl) {
                $like = '%' . addcslashes((string) $targetUrl, '%_\\') . '%';

                $cmsRef = $pdo->prepare('SELECT page_key, section_key FROM cms_sections WHERE content_json LIKE :u1 OR draft_json LIKE :u2 LIMIT 5');
                $cmsRef->execute([':u1' => $like, ':u2' => $like]);
                foreach ($cmsRef->fetchAll() as $r) {
                    $references[] = 'CMS: ' . $r['page_key'] . ' / ' . $r['section_key'];
                }

                $prodRef = $pdo->prepare('SELECT name FROM products WHERE image LIKE :u1 OR images_json LIKE :u2 LIMIT 5');
                $prodRef->execute([':u1' => $like, ':u2' => $like]);
                foreach ($prodRef->fetchAll() as $r) {
                    $references[] = 'Product: ' . $r['name'];
                }

                $galRef = $pdo->prepare('SELECT title FROM gallery_items WHERE image_url LIKE :u1 LIMIT 5');
                $galRef->execute([':u1' => $like]);
                foreach ($galRef->fetchAll() as $r) {
                    $references[] = 'Gallery: ' . $r['title'];
                }

                $revRef = $pdo->prepare('SELECT client_name FROM client_reviews WHERE avatar_url LIKE :u1 LIMIT 5');
                $revRef->execute([':u1' => $like]);
                foreach ($revRef->fetchAll() as $r) {
                    $references[] = 'Review: ' . $r['client_name'];
                }

                $setRef = $pdo->prepare('SELECT setting_key FROM site_settings WHERE setting_value LIKE :u1 LIMIT 5');
                $setRef->execute([':u1' => $like]);
                foreach ($setRef->fetchAll() as $r) {
                    $references[] = 'Setting: ' . $r['setting_key'];
                }
            }
            $references = array_values(array_unique($references));
            if (count($references) > 0) {
                sendJson(409, [
                    'success' => false,
                    'message' => 'This image is currently used in: ' . implode(', ', $references) . '. Replace those references before deleting.',
                    'references' => $references,
                ]);
            }
        }

        $pdo->prepare('DELETE FROM media_assets WHERE id = :id')->execute([':id' => $id]);
        foreach ([$asset['file_path'], $asset['mobile_file_path']] as $relPath) {
            if ($relPath) {
                deleteStoredMediaObject((string) $relPath, $awsConfig);
            }
        }
        logAdminAction($pdo, $admin, 'media_delete', 'media_asset', (string) $id);
        sendJson(200, ['success' => true, 'message' => 'Media asset deleted.']);
    }

    if ($action === 'delete_by_url') {
        $admin = requirePermission('media.manage');
        $targetUrl = cleanText((string) ($input['url'] ?? ''), 500);
        if ($targetUrl === '') {
            sendJson(422, ['success' => false, 'message' => 'Image URL is required.']);
        }

        $like = '%' . addcslashes($targetUrl, '%_\\') . '%';
        $references = [];

        $cmsRef = $pdo->prepare('SELECT page_key, section_key FROM cms_sections WHERE content_json LIKE :u1 OR draft_json LIKE :u2 LIMIT 5');
        $cmsRef->execute([':u1' => $like, ':u2' => $like]);
        foreach ($cmsRef->fetchAll() as $r) {
            $references[] = 'CMS: ' . $r['page_key'] . ' / ' . $r['section_key'];
        }

        $prodRef = $pdo->prepare('SELECT name FROM products WHERE image LIKE :u1 OR images_json LIKE :u2 LIMIT 5');
        $prodRef->execute([':u1' => $like, ':u2' => $like]);
        foreach ($prodRef->fetchAll() as $r) {
            $references[] = 'Product: ' . $r['name'];
        }

        $galRef = $pdo->prepare('SELECT title FROM gallery_items WHERE image_url LIKE :u1 LIMIT 5');
        $galRef->execute([':u1' => $like]);
        foreach ($galRef->fetchAll() as $r) {
            $references[] = 'Gallery: ' . $r['title'];
        }

        $revRef = $pdo->prepare('SELECT client_name FROM client_reviews WHERE avatar_url LIKE :u1 LIMIT 5');
        $revRef->execute([':u1' => $like]);
        foreach ($revRef->fetchAll() as $r) {
            $references[] = 'Review: ' . $r['client_name'];
        }

        $setRef = $pdo->prepare('SELECT setting_key FROM site_settings WHERE setting_value LIKE :u1 LIMIT 5');
        $setRef->execute([':u1' => $like]);
        foreach ($setRef->fetchAll() as $r) {
            $references[] = 'Setting: ' . $r['setting_key'];
        }

        $references = array_values(array_unique($references));
        if (count($references) > 0) {
            sendJson(200, [
                'success' => true,
                'deletedS3' => false,
                'shared' => true,
                'references' => $references,
                'message' => 'Reference removed. Shared S3 object retained because it is still used in: ' . implode(', ', $references),
            ]);
        }

        $pdo->prepare('DELETE FROM media_assets WHERE file_path = :u1 OR mobile_file_path = :u2')
            ->execute([':u1' => $targetUrl, ':u2' => $targetUrl]);
        deleteStoredMediaObject($targetUrl, $awsConfig);
        logAdminAction($pdo, $admin, 'media_delete_by_url', 'media_asset', $targetUrl);
        sendJson(200, [
            'success' => true,
            'deletedS3' => true,
            'shared' => false,
            'message' => 'Image removed from MySQL and AWS S3.',
        ]);
    }

    sendJson(422, ['success' => false, 'message' => 'Invalid media action.']);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Media Error', 'Failed to process media request.');
}
