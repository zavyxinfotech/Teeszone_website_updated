<?php

declare(strict_types=1);

class DatabaseConnectionException extends RuntimeException
{
}

function registerJsonErrorHandlers(): void
{
    static $registered = false;
    if ($registered || PHP_SAPI === 'cli') {
        return;
    }
    $registered = true;

    ini_set('display_errors', '0');
    ini_set('html_errors', '0');
    ini_set('log_errors', '1');

    set_error_handler(static function (int $severity, string $message, string $file, int $line): bool {
        if (!(error_reporting() & $severity)) {
            return false;
        }
        throw new ErrorException($message, 0, $severity, $file, $line);
    });

    set_exception_handler(static function (Throwable $e): void {
        error_log('[TeesZone API Unhandled Exception] ' . $e->getMessage() . ' in ' . $e->getFile() . ':' . $e->getLine());

        $isDbError = $e instanceof DatabaseConnectionException;
        $statusCode = $isDbError ? 503 : 500;
        $errorCode = $isDbError ? 'DB_CONNECTION_ERROR' : 'SERVER_ERROR';
        $safeMessage = $isDbError
            ? $e->getMessage()
            : 'An unexpected server error occurred while processing your request.';

        if (!headers_sent()) {
            http_response_code($statusCode);
            header('Content-Type: application/json; charset=utf-8');
            header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
        }

        echo json_encode([
            'success' => false,
            'code' => $errorCode,
            'message' => $safeMessage,
        ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        exit;
    });

    register_shutdown_function(static function (): void {
        $error = error_get_last();
        if ($error !== null && in_array($error['type'], [E_ERROR, E_PARSE, E_CORE_ERROR, E_COMPILE_ERROR], true)) {
            error_log('[TeesZone API Fatal Error] ' . $error['message'] . ' in ' . $error['file'] . ':' . $error['line']);
            if (!headers_sent()) {
                http_response_code(500);
                header('Content-Type: application/json; charset=utf-8');
                header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
            }
            echo json_encode([
                'success' => false,
                'code' => 'PHP_FATAL_ERROR',
                'message' => 'A server configuration or PHP execution error occurred.',
            ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        }
    });
}

registerJsonErrorHandlers();

function applyCorsHeaders(array $allowedOrigins): void
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin !== '' && in_array($origin, $allowedOrigins, true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Access-Control-Allow-Credentials: true');
        header('Vary: Origin');
    }

    header('Access-Control-Allow-Methods: GET, POST, PATCH, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, X-CSRF-Token');
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');

    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

function sendJson(int $statusCode, array $payload): void
{
    http_response_code($statusCode);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function requireMethod(array $allowedMethods): string
{
    $method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
    if (!in_array($method, $allowedMethods, true)) {
        sendJson(405, [
            'success' => false,
            'code' => 'METHOD_NOT_ALLOWED',
            'message' => 'Method not allowed.',
        ]);
    }
    return $method;
}

function readJsonInput(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return [];
    }

    $decoded = json_decode($raw, true);
    if (!is_array($decoded)) {
        sendJson(400, [
            'success' => false,
            'code' => 'INVALID_JSON_PAYLOAD',
            'message' => 'Invalid JSON request payload.',
        ]);
    }

    return $decoded;
}

function cleanText(mixed $value, int $maxLength = 500): string
{
    $str = trim((string) $value);
    $str = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $str) ?? '';
    if (mb_strlen($str, 'UTF-8') > $maxLength) {
        $str = mb_substr($str, 0, $maxLength, 'UTF-8');
    }
    return $str;
}

function getClientIp(): string
{
    $remote = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    return filter_var($remote, FILTER_VALIDATE_IP) ? $remote : '0.0.0.0';
}

function handleEndpointException(Throwable $e, string $logPrefix, string $fallbackMessage): never
{
    error_log('[' . $logPrefix . '] ' . $e->getMessage());

    if ($e instanceof DatabaseConnectionException) {
        sendJson(503, [
            'success' => false,
            'code' => 'DB_CONNECTION_ERROR',
            'message' => $e->getMessage(),
        ]);
    }

    sendJson(500, [
        'success' => false,
        'code' => 'SERVER_ERROR',
        'message' => $fallbackMessage,
    ]);
}
