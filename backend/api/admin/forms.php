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
        requireAdmin();
        $revFor = cleanText($_GET['revisionsFor'] ?? '', 60);
        if ($revFor !== '') {
            $revStmt = $pdo->prepare(
                'SELECT id, form_key, version, fields_json, action, created_by_name, created_at
                 FROM form_config_revisions WHERE form_key = :fk ORDER BY version DESC, id DESC LIMIT 25'
            );
            $revStmt->execute([':fk' => $revFor]);
            $revs = [];
            foreach ($revStmt->fetchAll() as $rv) {
                $rv['id'] = (int) $rv['id'];
                $rv['version'] = (int) $rv['version'];
                $rv['fields'] = json_decode((string) ($rv['fields_json'] ?? '[]'), true) ?: [];
                unset($rv['fields_json']);
                $revs[] = $rv;
            }
            sendJson(200, ['success' => true, 'revisions' => $revs]);
        }

        $rows = $pdo->query('SELECT * FROM form_configs ORDER BY id ASC')->fetchAll();
        foreach ($rows as &$r) {
            $r['id'] = (int) $r['id'];
            $r['version'] = (int) ($r['version'] ?? 1);
            $r['is_active'] = (bool) $r['is_active'];
            $r['fields'] = json_decode((string) ($r['fields_json'] ?? '[]'), true) ?: [];
            $r['draft_fields'] = !empty($r['draft_fields_json'])
                ? (json_decode((string) $r['draft_fields_json'], true) ?: null)
                : null;
            unset($r['fields_json'], $r['draft_fields_json']);
        }
        sendJson(200, ['success' => true, 'forms' => $rows]);
    }

    verifyCsrfToken();
    $admin = requirePermission('*');
    $input = readJsonInput();

    $action = strtolower(cleanText($input['action'] ?? 'publish', 20));
    $formKey = cleanText($input['formKey'] ?? '', 60);
    $formName = cleanText($input['formName'] ?? '', 160);
    $pagePath = cleanText($input['pagePath'] ?? '/', 120);
    $description = cleanText($input['description'] ?? '', 1000);
    $confirmationMessage = cleanText($input['confirmationMessage'] ?? '', 1000);
    $notifyEmails = cleanText($input['notifyEmails'] ?? '', 500);
    $isActive = isset($input['isActive']) ? ($input['isActive'] ? 1 : 0) : 1;
    $fieldsJson = json_encode(array_values((array) ($input['fields'] ?? [])), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

    if ($formKey === '' || $formName === '') {
        sendJson(422, ['success' => false, 'message' => 'formKey and formName are required.']);
    }

    $stmt = $pdo->prepare('SELECT id, version FROM form_configs WHERE form_key = :fk LIMIT 1');
    $stmt->execute([':fk' => $formKey]);
    $existing = $stmt->fetch();

    $newVersion = $existing ? ((int) ($existing['version'] ?? 1) + ($action === 'publish' ? 1 : 0)) : 1;

    if ($existing) {
        if ($action === 'save_draft') {
            $pdo->prepare(
                'UPDATE form_configs SET form_name=:fn, page_path=:pp, description=:d, confirmation_message=:cm, notify_emails=:ne, draft_fields_json=:dfj, is_active=:act WHERE form_key=:fk'
            )->execute([
                ':fn' => $formName, ':pp' => $pagePath, ':d' => $description,
                ':cm' => $confirmationMessage, ':ne' => $notifyEmails, ':dfj' => $fieldsJson,
                ':act' => $isActive, ':fk' => $formKey,
            ]);
        } else {
            $pdo->prepare(
                'UPDATE form_configs SET form_name=:fn, page_path=:pp, description=:d, confirmation_message=:cm, notify_emails=:ne, fields_json=:fj, draft_fields_json=NULL, version=:ver, published_at=NOW(), is_active=:act WHERE form_key=:fk'
            )->execute([
                ':fn' => $formName, ':pp' => $pagePath, ':d' => $description,
                ':cm' => $confirmationMessage, ':ne' => $notifyEmails, ':fj' => $fieldsJson,
                ':ver' => $newVersion, ':act' => $isActive, ':fk' => $formKey,
            ]);
        }
    } else {
        $pdo->prepare(
            'INSERT INTO form_configs (form_key, form_name, page_path, description, confirmation_message, notify_emails, fields_json, draft_fields_json, version, published_at, is_active)
             VALUES (:fk, :fn, :pp, :d, :cm, :ne, :fj, :dfj, :ver, :pub, :act)'
        )->execute([
            ':fk' => $formKey, ':fn' => $formName, ':pp' => $pagePath, ':d' => $description,
            ':cm' => $confirmationMessage, ':ne' => $notifyEmails,
            ':fj' => $fieldsJson,
            ':dfj' => $action === 'save_draft' ? $fieldsJson : null,
            ':ver' => $newVersion,
            ':pub' => $action === 'publish' ? date('Y-m-d H:i:s') : null,
            ':act' => $isActive,
        ]);
    }

    $pdo->prepare(
        'INSERT INTO form_config_revisions (form_key, version, fields_json, action, created_by, created_by_name)
         VALUES (:fk, :ver, :fj, :act, :uid, :uname)'
    )->execute([
        ':fk' => $formKey,
        ':ver' => $newVersion,
        ':fj' => $fieldsJson,
        ':act' => $action === 'save_draft' ? 'draft' : 'publish',
        ':uid' => $admin['id'],
        ':uname' => $admin['name'],
    ]);

    logAdminAction($pdo, $admin, 'form_config_' . $action, 'form_config', $formKey, ['version' => $newVersion]);
    sendJson(200, [
        'success' => true,
        'version' => $newVersion,
        'message' => $action === 'save_draft'
            ? 'Form draft saved.'
            : 'Form configuration published (v' . $newVersion . ').',
    ]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Forms Error', 'Failed to process form configuration.');
}
