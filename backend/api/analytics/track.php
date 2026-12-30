<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/bootstrapV2.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['POST']);

$input = readJsonInput();
$eventType = strtolower(cleanText($input['eventType'] ?? 'pageview', 20));
$sessionToken = preg_replace('/[^a-zA-Z0-9_-]/', '', cleanText($input['sessionToken'] ?? '', 64)) ?: '';
$pagePath = cleanText($input['pagePath'] ?? '/', 255);
$device = strtolower(cleanText($input['deviceCategory'] ?? 'desktop', 20));
$duration = max(0, min(86400, (int) ($input['durationSeconds'] ?? 0)));

if ($sessionToken === '' || !str_starts_with($pagePath, '/')) {
    sendJson(400, ['success' => false, 'message' => 'Invalid analytics payload.']);
}
if (!in_array($device, ['desktop', 'tablet', 'mobile'], true)) {
    $device = 'desktop';
}

// Privacy-conscious anonymous visitor hash (no raw IP stored)
$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
$ua = (string) ($_SERVER['HTTP_USER_AGENT'] ?? '');
$visitorHash = hash('sha256', $ip . '|' . $ua . '|' . date('Y-m-d'));

try {
    $pdo = getDbConnection();
    ensureV2Schema($pdo);

    if ($eventType === 'heartbeat') {
        $stmt = $pdo->prepare(
            'UPDATE analytics_sessions
             SET duration_seconds = GREATEST(duration_seconds, :dur),
                 last_page = :lp,
                 last_seen_at = NOW()
             WHERE session_token = :tok'
        );
        $stmt->execute([
            ':dur' => $duration,
            ':lp' => $pagePath,
            ':tok' => $sessionToken,
        ]);
        sendJson(200, ['success' => true]);
    }

    // Upsert session
    $sessStmt = $pdo->prepare('SELECT id FROM analytics_sessions WHERE session_token = :tok LIMIT 1');
    $sessStmt->execute([':tok' => $sessionToken]);
    if ($sessStmt->fetch()) {
        $pdo->prepare(
            'UPDATE analytics_sessions
             SET page_views = page_views + 1,
                 last_page = :lp,
                 duration_seconds = GREATEST(duration_seconds, :dur),
                 last_seen_at = NOW()
             WHERE session_token = :tok'
        )->execute([
            ':lp' => $pagePath,
            ':dur' => $duration,
            ':tok' => $sessionToken,
        ]);
    } else {
        $pdo->prepare(
            'INSERT INTO analytics_sessions (session_token, visitor_hash, device_category, entry_page, last_page, page_views, duration_seconds)
             VALUES (:tok, :vh, :dev, :ep, :lp, 1, :dur)'
        )->execute([
            ':tok' => $sessionToken,
            ':vh' => $visitorHash,
            ':dev' => $device,
            ':ep' => $pagePath,
            ':lp' => $pagePath,
            ':dur' => $duration,
        ]);
    }

    // Record page view
    $pdo->prepare(
        'INSERT INTO analytics_page_views (session_token, visitor_hash, page_path, device_category, duration_seconds)
         VALUES (:tok, :vh, :pp, :dev, :dur)'
    )->execute([
        ':tok' => $sessionToken,
        ':vh' => $visitorHash,
        ':pp' => $pagePath,
        ':dev' => $device,
        ':dur' => $duration,
    ]);

    sendJson(200, ['success' => true]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Analytics Track Error', 'Unable to record analytics.');
}
