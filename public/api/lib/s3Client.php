<?php

declare(strict_types=1);

/**
 * Lightweight AWS S3 Signature Version 4 client using PHP cURL + OpenSSL/HMAC.
 * Requires no external Composer dependencies (cPanel friendly).
 */

function s3UriEncodePath(string $key): string
{
    $segments = explode('/', ltrim($key, '/'));
    return '/' . implode('/', array_map('rawurlencode', $segments));
}

function s3SignedRequest(
    array $awsConfig,
    string $method,
    string $key,
    string $body = '',
    array $extraHeaders = []
): array {
    $region = trim((string) ($awsConfig['region'] ?? ''));
    $bucket = trim((string) ($awsConfig['bucket'] ?? ''));
    $accessKey = trim((string) ($awsConfig['key'] ?? ''));
    $secretKey = trim((string) ($awsConfig['secret'] ?? ''));

    if ($region === '' || $bucket === '' || $accessKey === '' || $secretKey === '') {
        return ['success' => false, 'status' => 0, 'error' => 'Incomplete AWS S3 configuration.'];
    }
    if (!extension_loaded('curl')) {
        return ['success' => false, 'status' => 0, 'error' => 'PHP cURL extension is required for S3 uploads.'];
    }

    $host = "{$bucket}.s3.{$region}.amazonaws.com";
    $uriPath = s3UriEncodePath($key);
    $endpoint = "https://{$host}{$uriPath}";

    $amzDate = gmdate('Ymd\THis\Z');
    $dateStamp = gmdate('Ymd');
    $payloadHash = hash('sha256', $body);

    $headers = [
        'host' => $host,
        'x-amz-content-sha256' => $payloadHash,
        'x-amz-date' => $amzDate,
    ];
    foreach ($extraHeaders as $k => $v) {
        $headers[strtolower($k)] = trim((string) $v);
    }
    ksort($headers);

    $canonicalHeaders = '';
    $signedHeaderNames = [];
    foreach ($headers as $k => $v) {
        $canonicalHeaders .= "{$k}:{$v}\n";
        $signedHeaderNames[] = $k;
    }
    $signedHeaders = implode(';', $signedHeaderNames);

    $canonicalRequest = implode("\n", [
        strtoupper($method),
        $uriPath,
        '',
        $canonicalHeaders,
        $signedHeaders,
        $payloadHash,
    ]);

    $credentialScope = "{$dateStamp}/{$region}/s3/aws4_request";
    $stringToSign = implode("\n", [
        'AWS4-HMAC-SHA256',
        $amzDate,
        $credentialScope,
        hash('sha256', $canonicalRequest),
    ]);

    $kDate = hash_hmac('sha256', $dateStamp, 'AWS4' . $secretKey, true);
    $kRegion = hash_hmac('sha256', $region, $kDate, true);
    $kService = hash_hmac('sha256', 's3', $kRegion, true);
    $kSigning = hash_hmac('sha256', 'aws4_request', $kService, true);
    $signature = hash_hmac('sha256', $stringToSign, $kSigning);

    $authHeader = sprintf(
        'AWS4-HMAC-SHA256 Credential=%s/%s, SignedHeaders=%s, Signature=%s',
        $accessKey,
        $credentialScope,
        $signedHeaders,
        $signature
    );

    $curlHeaders = ["Authorization: {$authHeader}"];
    foreach ($headers as $k => $v) {
        if ($k === 'host') {
            continue;
        }
        $curlHeaders[] = "{$k}: {$v}";
    }

    $curlOpts = [
        CURLOPT_CUSTOMREQUEST => strtoupper($method),
        CURLOPT_HTTPHEADER => $curlHeaders,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_CONNECTTIMEOUT => 10,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
    ];
    if (ini_get('curl.cainfo') === '' || ini_get('curl.cainfo') === false) {
        $caCandidates = [
            'C:\\wamp64\\apps\\phpmyadmin5.2.3\\vendor\\composer\\ca-bundle\\res\\cacert.pem',
            'C:\\xampp\\php\\extras\\ssl\\cacert.pem',
        ];
        foreach ($caCandidates as $caFile) {
            if (is_file($caFile)) {
                $curlOpts[CURLOPT_CAINFO] = $caFile;
                break;
            }
        }
    }
    if ($method === 'PUT') {
        $curlOpts[CURLOPT_POSTFIELDS] = $body;
    }

    $ch = curl_init($endpoint);
    curl_setopt_array($ch, $curlOpts);

    $responseBody = curl_exec($ch);
    $curlErr = curl_error($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($curlErr !== '') {
        return ['success' => false, 'status' => $status, 'error' => 'S3 network error: ' . $curlErr];
    }
    if ($status < 200 || $status >= 300) {
        return [
            'success' => false,
            'status' => $status,
            'error' => "S3 HTTP {$status}: " . substr((string) $responseBody, 0, 300),
        ];
    }

    return ['success' => true, 'status' => $status, 'error' => null];
}

function s3PutObject(
    array $awsConfig,
    string $key,
    string $body,
    string $contentType,
    string $cacheControl = 'public, max-age=31536000, immutable'
): array {
    return s3SignedRequest($awsConfig, 'PUT', $key, $body, [
        'content-type' => $contentType,
        'cache-control' => $cacheControl,
    ]);
}

function s3DeleteObject(array $awsConfig, string $key): array
{
    return s3SignedRequest($awsConfig, 'DELETE', $key);
}

function s3KeyFromCloudFrontUrl(string $url, string $cloudfrontDomain): ?string
{
    $base = rtrim(trim($cloudfrontDomain), '/');
    if ($base === '' || !str_starts_with($url, $base . '/')) {
        return null;
    }
    return ltrim(substr($url, strlen($base)), '/');
}
