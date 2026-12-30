<?php
/**
 * CLI-only script to index unique WebP-preferred TeesZone website images into `media_assets`,
 * migrate them to AWS S3 (`--migrate-s3`), update local MySQL & CMS references,
 * and verify every CloudFront URL (`--verify-cf`).
 */

declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    fwrite(STDERR, "CLI only.\n");
    exit(1);
}

$root = dirname(__DIR__, 2);
require_once $root . '/backend/api/config/database.php';
require_once $root . '/backend/api/lib/bootstrapV2.php';
require_once $root . '/backend/api/lib/imageWebp.php';
require_once $root . '/backend/api/lib/s3Client.php';

$migrateS3 = in_array('--migrate-s3', $argv, true);
$verifyCf = in_array('--verify-cf', $argv, true);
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

function buildUniqueS3Key(string $folder, string $webPath, string $ext, array &$usedKeys): string
{
    $s3Folder = str_starts_with($folder, 'products-')
        ? 'products/' . substr($folder, strlen('products-'))
        : $folder;
    $rawName = pathinfo($webPath, PATHINFO_FILENAME);

    $subPrefix = '';
    if (str_contains($webPath, '/client-reviews/')) {
        $subPrefix = 'client-reviews/';
    } elseif (str_contains($webPath, '/reviews/')) {
        $subPrefix = 'reviews/';
    } elseif (str_contains($webPath, '/images/clients/')) {
        $subPrefix = 'clients/';
    }

    $candidate = 'uploads/' . $s3Folder . '/' . $subPrefix . $rawName . '.' . $ext;
    if (isset($usedKeys[$candidate])) {
        $candidate = 'uploads/' . $s3Folder . '/' . $subPrefix . $rawName . '-' . substr(md5($webPath), 0, 6) . '.' . $ext;
    }
    $usedKeys[$candidate] = $webPath;
    return $candidate;
}

function syncDatabaseReferences(PDO $pdo, string $oldUrl, string $newUrl): int
{
    if ($oldUrl === '' || $newUrl === '' || $oldUrl === $newUrl) {
        return 0;
    }
    $updated = 0;

    // 1. cms_sections (content_json & draft_json)
    $like = '%' . addcslashes($oldUrl, '%_\\') . '%';
    $cmsStmt = $pdo->prepare('SELECT id, content_json, draft_json FROM cms_sections WHERE content_json LIKE :l1 OR draft_json LIKE :l2');
    $cmsStmt->execute([':l1' => $like, ':l2' => $like]);
    foreach ($cmsStmt->fetchAll() as $row) {
        $cj = str_replace($oldUrl, $newUrl, (string) $row['content_json']);
        $dj = $row['draft_json'] !== null ? str_replace($oldUrl, $newUrl, (string) $row['draft_json']) : null;
        $pdo->prepare('UPDATE cms_sections SET content_json = :cj, draft_json = :dj WHERE id = :id')
            ->execute([':cj' => $cj, ':dj' => $dj, ':id' => (int) $row['id']]);
        $updated++;
    }

    // 2. products
    $prodStmt = $pdo->prepare('SELECT id, image, images_json FROM products WHERE image = :u1 OR images_json LIKE :l1');
    $prodStmt->execute([':u1' => $oldUrl, ':l1' => $like]);
    foreach ($prodStmt->fetchAll() as $row) {
        $img = (string) $row['image'] === $oldUrl ? $newUrl : (string) $row['image'];
        $imgs = $row['images_json'] !== null ? str_replace($oldUrl, $newUrl, (string) $row['images_json']) : null;
        $pdo->prepare('UPDATE products SET image = :i, images_json = :ij WHERE id = :id')
            ->execute([':i' => $img, ':ij' => $imgs, ':id' => (int) $row['id']]);
        $updated++;
    }

    // 3. gallery_items
    $gStmt = $pdo->prepare('UPDATE gallery_items SET image_url = :new WHERE image_url = :old');
    $gStmt->execute([':new' => $newUrl, ':old' => $oldUrl]);
    $updated += $gStmt->rowCount();

    // 4. client_reviews
    $rStmt = $pdo->prepare('UPDATE client_reviews SET avatar_url = :new WHERE avatar_url = :old');
    $rStmt->execute([':new' => $newUrl, ':old' => $oldUrl]);
    $updated += $rStmt->rowCount();

    // 5. site_settings
    $sStmt = $pdo->prepare('UPDATE site_settings SET setting_value = :new WHERE setting_value = :old');
    $sStmt->execute([':new' => $newUrl, ':old' => $oldUrl]);
    $updated += $sStmt->rowCount();

    return $updated;
}

if ($verifyCf) {
    $ca = 'C:\\wamp64\\apps\\phpmyadmin5.2.3\\vendor\\composer\\ca-bundle\\res\\cacert.pem';
    $cfDomain = rtrim((string) ($awsConfig['cloudfront_domain'] ?? ''), '/');
    $rows = $pdo->query("SELECT id, file_path, mime_type FROM media_assets WHERE file_path LIKE 'https://%' ORDER BY id ASC")->fetchAll();
    $ok = 0;
    $fail = 0;
    $mh = curl_multi_init();
    $batchSize = 20;
    $chunks = array_chunk($rows, $batchSize);
    foreach ($chunks as $chunk) {
        $handles = [];
        foreach ($chunk as $r) {
            $ch = curl_init((string) $r['file_path']);
            curl_setopt_array($ch, [
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_NOBODY => true,
                CURLOPT_TIMEOUT => 20,
                CURLOPT_CAINFO => is_file($ca) ? $ca : null,
            ]);
            curl_multi_add_handle($mh, $ch);
            $handles[] = ['ch' => $ch, 'row' => $r];
        }
        $running = null;
        do {
            curl_multi_exec($mh, $running);
            curl_multi_select($mh);
        } while ($running > 0);
        foreach ($handles as $h) {
            $code = (int) curl_getinfo($h['ch'], CURLINFO_HTTP_CODE);
            $ctype = (string) curl_getinfo($h['ch'], CURLINFO_CONTENT_TYPE);
            curl_multi_remove_handle($mh, $h['ch']);
            curl_close($h['ch']);
            if ($code === 200 && str_contains($ctype, 'image/webp')) {
                $ok++;
            } else {
                $fail++;
                fwrite(STDERR, "CF_FAIL id={$h['row']['id']} code={$code} type={$ctype} url={$h['row']['file_path']}\n");
            }
        }
    }
    curl_multi_close($mh);
    echo "CF_VERIFY_COMPLETE|total=" . count($rows) . "|http_200_webp={$ok}|failed={$fail}\n";
    exit($fail > 0 ? 1 : 0);
}

if (!$migrateS3) {
    echo "Use --migrate-s3 to upload pending local assets to S3 or --verify-cf to verify CloudFront URLs.\n";
    exit(0);
}

if (empty($awsConfig['key']) || empty($awsConfig['secret']) || empty($awsConfig['bucket']) || empty($awsConfig['cloudfront_domain'])) {
    fwrite(STDERR, "Incomplete AWS configuration.\n");
    exit(1);
}

$cfDomain = rtrim((string) $awsConfig['cloudfront_domain'], '/');
$rows = $pdo->query('SELECT * FROM media_assets ORDER BY id ASC')->fetchAll();
$usedKeys = [];
$manifest = [];
$migrated = 0;
$alreadyCloudFront = 0;
$dbRefsUpdated = 0;
$failed = 0;

$batchCount = 0;
foreach ($rows as $row) {
    $id = (int) $row['id'];
    $currentPath = (string) $row['file_path'];
    $folder = (string) $row['folder'];

    if (str_starts_with($currentPath, $cfDomain . '/')) {
        $alreadyCloudFront++;
        $manifest[] = [
            'id' => $id,
            'source' => $currentPath,
            's3_key' => ltrim(substr($currentPath, strlen($cfDomain)), '/'),
            'cloudfront_url' => $currentPath,
            'status' => 'already_migrated',
        ];
        continue;
    }

    $localFile = $root . '/frontend/public' . $currentPath;
    if (!is_file($localFile)) {
        fwrite(STDERR, "MISSING_LOCAL_FILE id={$id} path={$currentPath}\n");
        $failed++;
        continue;
    }

    $mime = (string) ($row['mime_type'] ?: 'image/webp');
    try {
        $processed = processUploadedImageForStorage($localFile, $mime, 86);
    } catch (Throwable $e) {
        fwrite(STDERR, "WEBP_CONVERT_FAIL id={$id} path={$currentPath}: {$e->getMessage()}\n");
        $failed++;
        break;
    }

    $s3Key = buildUniqueS3Key($folder, $currentPath, $processed['ext'], $usedKeys);
    $put = s3PutObject($awsConfig, $s3Key, $processed['data'], $processed['mime']);
    if (!$put['success']) {
        fwrite(STDERR, "S3_PUT_FAIL id={$id} key={$s3Key}: " . ($put['error'] ?? 'Unknown') . "\n");
        $failed++;
        break;
    }

    $cfUrl = $cfDomain . '/' . $s3Key;
    $pdo->prepare('UPDATE media_assets SET file_path = :u, mime_type = :m, file_size = :s, width = COALESCE(:w, width), height = COALESCE(:h, height) WHERE id = :id')
        ->execute([
            ':u' => $cfUrl,
            ':m' => $processed['mime'],
            ':s' => $processed['size'],
            ':w' => $processed['width'],
            ':h' => $processed['height'],
            ':id' => $id,
        ]);

    $refs = syncDatabaseReferences($pdo, $currentPath, $cfUrl);
    $dbRefsUpdated += $refs;
    $migrated++;
    $batchCount++;

    $manifest[] = [
        'id' => $id,
        'folder' => $folder,
        'original_local_path' => $currentPath,
        's3_key' => $s3Key,
        'cloudfront_url' => $cfUrl,
        'mime_type' => $processed['mime'],
        'bytes' => $processed['size'],
        'width' => $processed['width'],
        'height' => $processed['height'],
        'db_refs_updated' => $refs,
        'status' => 'migrated',
    ];

    if ($batchCount % 50 === 0) {
        echo "BATCH_PROGRESS|migrated={$migrated}/" . count($rows) . "\n";
    }
}

file_put_contents(
    $root . '/backend/scripts/s3-migration-manifest.json',
    json_encode($manifest, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)
);

echo "MIGRATION_COMPLETE|total=" . count($rows) . "|migrated={$migrated}|already_cloudfront={$alreadyCloudFront}|db_refs_updated={$dbRefsUpdated}|failed={$failed}\n";
exit($failed > 0 ? 1 : 0);
