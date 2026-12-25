<?php
/**
 * CLI-only script to index unique WebP-preferred TeesZone website images into `media_assets`
 * (eliminating redundant JPG/PNG/AVIF sibling duplicates when a WebP version exists)
 * and optionally migrate them to AWS S3 (`--migrate-s3`) once credentials are verified.
 */

declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    fwrite(STDERR, "CLI only.\n");
    exit(1);
}

$root = dirname(__DIR__);
require_once $root . '/public/api/config/database.php';
require_once $root . '/public/api/lib/bootstrapV2.php';
require_once $root . '/public/api/lib/imageWebp.php';
require_once $root . '/public/api/lib/s3Client.php';

$migrateS3 = in_array('--migrate-s3', $argv, true);
$config = getAppConfig();
$awsConfig = $config['aws'] ?? [];
$pdo = getDbConnection();
ensureV2Schema($pdo);

function classifyFolder(string $webPath): string
{
    $p = strtolower($webPath);
    if (str_contains($p, '/assets/images/home/') || str_contains($p, 'hero-models') || str_contains($p, 'hero-factory') || str_contains($p, 'hero-icons') || str_contains($p, 'why-choose') || str_contains($p, 'sector-') || str_contains($p, 'about-office-framed')) {
        return 'home';
    }
    if (str_contains($p, '/assets/images/about/')) {
        return 'about';
    }
    if (str_contains($p, '/assets/images/products/')) {
        if (str_contains($p, 'corporate-polo') || str_contains($p, 'aerosoft') || str_contains($p, 'polo-')) {
            return 'products-corporate-polo';
        }
        if (str_contains($p, 'corporate-uniform')) {
            return 'products-corporate-uniforms';
        }
        if (str_contains($p, 'blank')) {
            return 'products-blank-tshirts';
        }
        if (str_contains($p, 'school')) {
            return 'products-school-uniforms';
        }
        if (str_contains($p, 'promotional') || str_contains($p, 'event')) {
            return 'products-promotional';
        }
        if (str_contains($p, 'sport')) {
            return 'products-sportswear';
        }
        return 'products';
    }
    if (str_contains($p, '/assets/images/gallery/') || str_contains($p, '/assets/images/client-reviews/') || str_contains($p, '/assets/images/reviews/') || str_contains($p, '/images/clients/')) {
        return 'gallery';
    }
    if (str_contains($p, 'school') || str_contains($p, 'why-teeszone') || str_contains($p, 'solution-')) {
        return 'school-uniforms';
    }
    if (str_contains($p, 'corporate')) {
        return 'corporate-uniforms';
    }
    if (str_contains($p, 'hero-')) {
        return 'banners';
    }
    return 'general';
}

$scanRoots = [
    $root . '/public/assets',
    $root . '/public/images',
];

$allowedExts = ['webp', 'png', 'jpg', 'jpeg', 'avif', 'gif', 'svg'];
$discoveredByBase = [];

foreach ($scanRoots as $dir) {
    if (!is_dir($dir)) {
        continue;
    }
    $it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($dir, FilesystemIterator::SKIP_DOTS));
    foreach ($it as $file) {
        if (!$file->isFile()) {
            continue;
        }
        $ext = strtolower($file->getExtension());
        if (!in_array($ext, $allowedExts, true)) {
            continue;
        }

        $fullPath = str_replace('\\', '/', $file->getPathname());
        $publicPrefix = str_replace('\\', '/', $root . '/public');
        $webPath = substr($fullPath, strlen($publicPrefix));
        if ($webPath === false || $webPath === '') {
            continue;
        }
        // Skip duplicated showcase mirror directory
        if (str_contains($webPath, '/assets/images/products/showcase/')) {
            continue;
        }

        $baseKey = preg_replace('/\.[^.]+$/', '', $webPath);
        // Priority: webp > png > jpg/jpeg > gif > svg > avif
        $priority = ['webp' => 6, 'png' => 5, 'jpg' => 4, 'jpeg' => 4, 'gif' => 3, 'svg' => 2, 'avif' => 1][$ext] ?? 0;

        if (!isset($discoveredByBase[$baseKey]) || $priority > $discoveredByBase[$baseKey]['priority']) {
            $discoveredByBase[$baseKey] = [
                'priority' => $priority,
                'fullPath' => $fullPath,
                'webPath' => $webPath,
                'ext' => $ext,
                'filename' => $file->getFilename(),
                'size' => (int) $file->getSize(),
            ];
        }
    }
}

// Clean up any non-WebP or showcase-duplicate rows from media_assets when a canonical WebP exists
$keepPaths = array_column($discoveredByBase, 'webPath');
$keepLookup = array_flip($keepPaths);
$removedDuplicates = 0;
foreach ($pdo->query('SELECT id, file_path FROM media_assets')->fetchAll() as $row) {
    $fp = (string) $row['file_path'];
    if (str_starts_with($fp, '/assets/') || str_starts_with($fp, '/images/')) {
        if (!isset($keepLookup[$fp])) {
            $pdo->prepare('DELETE FROM media_assets WHERE id = :id')->execute([':id' => (int) $row['id']]);
            $removedDuplicates++;
        }
    }
}

$existingByPath = [];
foreach ($pdo->query('SELECT id, file_path, folder FROM media_assets')->fetchAll() as $row) {
    $existingByPath[(string) $row['file_path']] = (int) $row['id'];
}

$insertStmt = $pdo->prepare(
    'INSERT INTO media_assets (folder, title, file_path, alt_text, width, height, file_size, mime_type)
     VALUES (:folder, :title, :path, :alt, :w, :h, :sz, :mt)'
);
$updateFolderStmt = $pdo->prepare('UPDATE media_assets SET folder = :folder WHERE id = :id');

$indexed = 0;
$skipped = 0;
$migrated = 0;
$finfo = new finfo(FILEINFO_MIME_TYPE);

foreach ($discoveredByBase as $entry) {
    $fullPath = $entry['fullPath'];
    $webPath = $entry['webPath'];
    $ext = $entry['ext'];
    $folder = classifyFolder($webPath);
    $rawName = pathinfo($entry['filename'], PATHINFO_FILENAME);
    $title = ucwords(str_replace(['-', '_'], ' ', $rawName));
    $alt = 'TeesZone ' . $title;
    $size = $entry['size'];
    $mime = $finfo->file($fullPath) ?: 'image/' . $ext;

    $width = null;
    $height = null;
    if ($ext !== 'svg' && $ext !== 'avif') {
        $info = @getimagesize($fullPath);
        if (is_array($info)) {
            $width = (int) $info[0];
            $height = (int) $info[1];
        }
    }

    if (!isset($existingByPath[$webPath])) {
        $insertStmt->execute([
            ':folder' => $folder,
            ':title' => $title,
            ':path' => $webPath,
            ':alt' => $alt,
            ':w' => $width,
            ':h' => $height,
            ':sz' => $size,
            ':mt' => $mime,
        ]);
        $existingByPath[$webPath] = (int) $pdo->lastInsertId();
        $indexed++;
    } else {
        $updateFolderStmt->execute([':folder' => $folder, ':id' => $existingByPath[$webPath]]);
        $skipped++;
    }

    if ($migrateS3 && !empty($awsConfig['use_s3']) && in_array($mime, ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'], true)) {
        $processed = processUploadedImageForStorage($fullPath, $mime, 86);
        $s3Folder = str_starts_with($folder, 'products-')
            ? 'products/' . substr($folder, strlen('products-'))
            : $folder;
        $s3Key = 'uploads/' . $s3Folder . '/' . $rawName . '.' . $processed['ext'];
        $put = s3PutObject($awsConfig, $s3Key, $processed['data'], $processed['mime']);
        if ($put['success']) {
            $cfUrl = rtrim((string) $awsConfig['cloudfront_domain'], '/') . '/' . $s3Key;
            $pdo->prepare('UPDATE media_assets SET file_path = :u, mime_type = :m, file_size = :s WHERE id = :id')
                ->execute([':u' => $cfUrl, ':m' => $processed['mime'], ':s' => $processed['size'], ':id' => $existingByPath[$webPath]]);
            $migrated++;
        } else {
            fwrite(STDERR, "S3 upload failed for {$webPath}: " . ($put['error'] ?? 'Unknown error') . "\n");
            break;
        }
    }
}

echo "INDEX_COMPLETE|unique_assets=" . count($discoveredByBase) . "|indexed={$indexed}|updated={$skipped}|removed_duplicates={$removedDuplicates}|migrated_s3={$migrated}\n";
