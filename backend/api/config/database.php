<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/http.php';

function loadProjectEnv(): void
{
    static $loaded = false;
    if ($loaded) {
        return;
    }
    $loaded = true;

    $candidates = [
        dirname(__DIR__, 3) . '/.env',
        dirname(__DIR__, 2) . '/.env',
    ];
    $envPath = null;
    foreach ($candidates as $candidate) {
        if (is_file($candidate) && is_readable($candidate)) {
            $envPath = $candidate;
            break;
        }
    }
    if ($envPath === null) {
        return;
    }

    $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return;
    }

    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || str_starts_with($trimmed, '#')) {
            continue;
        }
        $eqPos = strpos($trimmed, '=');
        if ($eqPos === false) {
            continue;
        }
        $key = trim(substr($trimmed, 0, $eqPos));
        $val = trim(substr($trimmed, $eqPos + 1));
        if ($key === '') {
            continue;
        }
        if (
            (str_starts_with($val, '"') && str_ends_with($val, '"')) ||
            (str_starts_with($val, "'") && str_ends_with($val, "'"))
        ) {
            $val = substr($val, 1, -1);
        }
        if (getenv($key) === false) {
            putenv($key . '=' . $val);
            $_ENV[$key] = $val;
            $_SERVER[$key] = $val;
        }
    }
}

function getAppConfig(): array
{
    static $config = null;
    if ($config !== null) {
        return $config;
    }

    loadProjectEnv();

    $localPath = __DIR__ . '/config.local.php';
    $fileConfig = [];
    if (is_file($localPath)) {
        $loaded = require $localPath;
        if (is_array($loaded)) {
            $fileConfig = $loaded;
        }
    }

    $config = [
        'db' => [
            'host' => getenv('TEESZONE_DB_HOST') ?: ($fileConfig['db']['host'] ?? 'localhost'),
            'port' => getenv('TEESZONE_DB_PORT') ?: ($fileConfig['db']['port'] ?? '3306'),
            'name' => getenv('TEESZONE_DB_NAME') ?: ($fileConfig['db']['name'] ?? ''),
            'user' => getenv('TEESZONE_DB_USER') ?: ($fileConfig['db']['user'] ?? ''),
            'pass' => getenv('TEESZONE_DB_PASS') ?: ($fileConfig['db']['pass'] ?? ''),
            'charset' => $fileConfig['db']['charset'] ?? 'utf8mb4',
        ],
        'smtp' => [
            'host' => getenv('TEESZONE_SMTP_HOST') ?: ($fileConfig['smtp']['host'] ?? ''),
            'port' => (int) (getenv('TEESZONE_SMTP_PORT') ?: ($fileConfig['smtp']['port'] ?? 465)),
            'encryption' => getenv('TEESZONE_SMTP_ENCRYPTION') ?: ($fileConfig['smtp']['encryption'] ?? 'ssl'),
            'username' => getenv('TEESZONE_SMTP_USER') ?: ($fileConfig['smtp']['username'] ?? ''),
            'password' => getenv('TEESZONE_SMTP_PASS') ?: ($fileConfig['smtp']['password'] ?? ''),
            'from_email' => getenv('TEESZONE_SMTP_FROM_EMAIL') ?: ($fileConfig['smtp']['from_email'] ?? 'noreply@teeszone.in'),
            'from_name' => getenv('TEESZONE_SMTP_FROM_NAME') ?: ($fileConfig['smtp']['from_name'] ?? 'TeesZone School Uniforms'),
            'notify_to' => getenv('TEESZONE_NOTIFY_EMAIL') ?: ($fileConfig['smtp']['notify_to'] ?? 'teeszoneoffice@gmail.com'),
        ],
        'security' => [
            'allowed_origins' => $fileConfig['security']['allowed_origins'] ?? [
                'https://teeszone.in',
                'https://www.teeszone.in',
            ],
            'admin_setup_secret' => getenv('TEESZONE_ADMIN_SETUP_SECRET') ?: ($fileConfig['security']['admin_setup_secret'] ?? ''),
            'session_idle_timeout' => (int) (getenv('TEESZONE_SESSION_IDLE_TIMEOUT') ?: ($fileConfig['security']['session_idle_timeout'] ?? 604800)),
            'session_max_lifetime' => (int) (getenv('TEESZONE_SESSION_MAX_LIFETIME') ?: ($fileConfig['security']['session_max_lifetime'] ?? 604800)),
        ],
        'aws' => [
            'use_s3' => filter_var(
                getenv('TEESZONE_AWS_USE_S3') !== false
                    ? getenv('TEESZONE_AWS_USE_S3')
                    : ($fileConfig['aws']['use_s3'] ?? false),
                FILTER_VALIDATE_BOOLEAN
            ),
            'region' => getenv('TEESZONE_AWS_REGION') ?: ($fileConfig['aws']['region'] ?? 'ap-southeast-2'),
            'bucket' => getenv('TEESZONE_AWS_BUCKET') ?: ($fileConfig['aws']['bucket'] ?? 'teeszone-website-images-2026'),
            'cloudfront_domain' => rtrim(
                (string) (getenv('TEESZONE_CLOUDFRONT_DOMAIN') ?: ($fileConfig['aws']['cloudfront_domain'] ?? 'https://d1lymt5blgmc4h.cloudfront.net')),
                '/'
            ),
            'key' => getenv('TEESZONE_AWS_KEY') ?: ($fileConfig['aws']['key'] ?? ''),
            'secret' => getenv('TEESZONE_AWS_SECRET') ?: ($fileConfig['aws']['secret'] ?? ''),
        ],
    ];

    return $config;
}

function getDbConnection(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $config = getAppConfig()['db'];
    if (
        $config['name'] === '' ||
        $config['user'] === '' ||
        $config['name'] === 'your_cpanel_db_name' ||
        $config['user'] === 'your_cpanel_db_user'
    ) {
        throw new DatabaseConnectionException(
            'Database configuration is incomplete on the server. Please enter your real cPanel MySQL credentials in public_html/api/config/config.local.php.'
        );
    }

    $dsn = sprintf(
        'mysql:host=%s;port=%s;dbname=%s;charset=%s',
        $config['host'],
        $config['port'],
        $config['name'],
        $config['charset']
    );

    try {
        $pdo = new PDO($dsn, $config['user'], $config['pass'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);

        $pdo->exec("SET time_zone = '+05:30'");
    } catch (PDOException $e) {
        error_log('[TeesZone DB Connection Error] ' . $e->getMessage());
        throw new DatabaseConnectionException(
            'Database connection failed. Please verify your cPanel MySQL database credentials and privileges.'
        );
    }

    return $pdo;
}
