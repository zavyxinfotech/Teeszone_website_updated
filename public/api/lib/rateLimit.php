<?php

declare(strict_types=1);

require_once __DIR__ . '/http.php';

function enforceRateLimit(PDO $pdo, string $scope, int $maxAttempts, int $windowSeconds): void
{
    $ipHash = hash('sha256', $scope . '|' . getClientIp());

    // Periodically clean old rows
    if (random_int(1, 20) === 1) {
        $cleanup = $pdo->prepare(
            'DELETE FROM api_rate_limits WHERE created_at < DATE_SUB(NOW(), INTERVAL :secs SECOND)'
        );
        $cleanup->execute([':secs' => max($windowSeconds, 3600)]);
    }

    $stmt = $pdo->prepare(
        'SELECT COUNT(*) FROM api_rate_limits
         WHERE scope = :scope AND ip_hash = :ip_hash
           AND created_at >= DATE_SUB(NOW(), INTERVAL :secs SECOND)'
    );
    $stmt->execute([
        ':scope' => $scope,
        ':ip_hash' => $ipHash,
        ':secs' => $windowSeconds,
    ]);

    $attempts = (int) $stmt->fetchColumn();
    if ($attempts >= $maxAttempts) {
        sendJson(429, [
            'success' => false,
            'message' => 'Too many requests. Please wait a few minutes before trying again.',
        ]);
    }

    $insert = $pdo->prepare(
        'INSERT INTO api_rate_limits (scope, ip_hash) VALUES (:scope, :ip_hash)'
    );
    $insert->execute([
        ':scope' => $scope,
        ':ip_hash' => $ipHash,
    ]);
}
