<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/auth.php';
require_once __DIR__ . '/../lib/rateLimit.php';

$isCli = PHP_SAPI === 'cli';
$allowFlagFile = __DIR__ . '/../config/.allow_initial_setup';

if (!$isCli) {
    $config = getAppConfig();
    applyCorsHeaders($config['security']['allowed_origins']);
    requireMethod(['POST']);
}

try {
    $pdo = getDbConnection();

    if (!$isCli) {
        enforceRateLimit($pdo, 'admin_initial_setup', 10, 900);
    }

    if (hasAnyAdmin($pdo)) {
        if (is_file($allowFlagFile)) {
            @unlink($allowFlagFile);
        }
        $msg = 'Initial administrator account already exists. Registration is permanently locked.';
        if ($isCli) {
            fwrite(STDERR, $msg . PHP_EOL);
            exit(1);
        }
        sendJson(403, [
            'success' => false,
            'message' => $msg,
        ]);
    }

    if ($isCli) {
        global $argv;
        $name = cleanText($argv[1] ?? (getenv('TEESZONE_ADMIN_NAME') ?: 'TeesZone Admin'), 120);
        $email = strtolower(cleanText($argv[2] ?? (getenv('TEESZONE_ADMIN_EMAIL') ?: 'teeszoneoffice@gmail.com'), 190));
        $password = (string) ($argv[3] ?? getenv('TEESZONE_ADMIN_PASSWORD'));

        if ($password === '') {
            fwrite(STDOUT, 'Enter initial admin password (min 8 chars): ');
            $line = fgets(STDIN);
            $password = $line !== false ? rtrim($line, "\r\n") : '';
        }
    } else {
        // Public web registration is disabled by default unless the server owner explicitly
        // places the one-time server-side flag file: api/config/.allow_initial_setup
        if (!is_file($allowFlagFile)) {
            sendJson(403, [
                'success' => false,
                'message' => 'Initial administrator setup must be authorized on the server (run php api/admin/initial-setup.php via cPanel Terminal, or enable one-time server setup).',
            ]);
        }

        $input = readJsonInput();
        $name = cleanText($input['name'] ?? '', 120);
        $email = strtolower(cleanText($input['email'] ?? '', 190));
        $password = (string) ($input['password'] ?? '');
    }

    if (mb_strlen($name, 'UTF-8') < 2) {
        $err = 'Admin name must be at least 2 characters.';
        if ($isCli) {
            fwrite(STDERR, $err . PHP_EOL);
            exit(1);
        }
        sendJson(422, ['success' => false, 'message' => $err]);
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $err = 'Please provide a valid admin email address.';
        if ($isCli) {
            fwrite(STDERR, $err . PHP_EOL);
            exit(1);
        }
        sendJson(422, ['success' => false, 'message' => $err]);
    }

    if (strlen($password) < 8) {
        $err = 'Password must be at least 8 characters long.';
        if ($isCli) {
            fwrite(STDERR, $err . PHP_EOL);
            exit(1);
        }
        sendJson(422, ['success' => false, 'message' => $err]);
    }

    $pdo->beginTransaction();

    // Atomic single-admin lock inside transaction
    $existingCount = (int) $pdo->query('SELECT COUNT(*) FROM admin_users FOR UPDATE')->fetchColumn();
    if ($existingCount > 0) {
        $pdo->rollBack();
        if (is_file($allowFlagFile)) {
            @unlink($allowFlagFile);
        }
        $msg = 'Initial administrator account already exists. Registration is permanently locked.';
        if ($isCli) {
            fwrite(STDERR, $msg . PHP_EOL);
            exit(1);
        }
        sendJson(403, ['success' => false, 'message' => $msg]);
    }

    $hash = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $pdo->prepare(
        'INSERT INTO admin_users (name, email, password_hash, is_active)
         VALUES (:name, :email, :password_hash, 1)'
    );
    $stmt->execute([
        ':name' => $name,
        ':email' => $email,
        ':password_hash' => $hash,
    ]);

    $pdo->commit();

    // Remove one-time web enablement flag immediately after first admin creation
    if (is_file($allowFlagFile)) {
        @unlink($allowFlagFile);
    }

    if ($isCli) {
        fwrite(STDOUT, "Initial admin created for {$email}. Initial setup is now locked." . PHP_EOL);
        exit(0);
    }

    sendJson(201, [
        'success' => true,
        'message' => 'Initial administrator account created successfully. Registration is now permanently locked.',
    ]);
} catch (Throwable $e) {
    if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    if ($isCli) {
        error_log('[TeesZone Initial Setup Error] ' . $e->getMessage());
        fwrite(STDERR, 'Setup failed: ' . $e->getMessage() . PHP_EOL);
        exit(1);
    }
    handleEndpointException($e, 'TeesZone Initial Setup Error', 'Failed to complete initial administrator setup.');
}
