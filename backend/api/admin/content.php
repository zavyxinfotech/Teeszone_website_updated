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
        requirePermission('content.view');
        $pageKey = cleanText($_GET['pageKey'] ?? '', 60);
        $sectionId = (int) ($_GET['revisionsFor'] ?? 0);

        if ($sectionId > 0) {
            $revStmt = $pdo->prepare(
                'SELECT id, section_id, page_key, section_key, content_json, action, created_by_name, created_at
                 FROM cms_revisions WHERE section_id = :sid ORDER BY created_at DESC LIMIT 25'
            );
            $revStmt->execute([':sid' => $sectionId]);
            $revs = [];
            foreach ($revStmt->fetchAll() as $r) {
                $r['content'] = json_decode((string) $r['content_json'], true) ?: [];
                unset($r['content_json']);
                $revs[] = $r;
            }
            sendJson(200, ['success' => true, 'revisions' => $revs]);
        }

        if ($pageKey !== '') {
            $stmt = $pdo->prepare('SELECT * FROM cms_sections WHERE page_key = :pk ORDER BY sort_order ASC, id ASC');
            $stmt->execute([':pk' => $pageKey]);
        } else {
            $stmt = $pdo->query('SELECT * FROM cms_sections ORDER BY page_key ASC, sort_order ASC, id ASC');
        }

        $sections = [];
        foreach ($stmt->fetchAll() as $row) {
            $row['id'] = (int) $row['id'];
            $row['is_enabled'] = (bool) $row['is_enabled'];
            $row['sort_order'] = (int) $row['sort_order'];
            $row['content'] = json_decode((string) $row['content_json'], true) ?: [];
            $row['draft'] = $row['draft_json'] ? (json_decode((string) $row['draft_json'], true) ?: null) : null;
            unset($row['content_json'], $row['draft_json']);
            $sections[] = $row;
        }

        sendJson(200, ['success' => true, 'sections' => $sections]);
    }

    // POST actions
    $input = readJsonInput();
    $action = cleanText($input['action'] ?? '', 40);
    verifyCsrfToken();

    if ($action === 'save_draft' || $action === 'publish') {
        $admin = requirePermission($action === 'publish' ? 'content.publish' : 'content.edit');
        $pageKey = cleanText($input['pageKey'] ?? '', 60);
        $sectionKey = cleanText($input['sectionKey'] ?? '', 80);
        $title = cleanText($input['title'] ?? $sectionKey, 160);
        $content = is_array($input['content'] ?? null) ? $input['content'] : [];
        $isEnabled = isset($input['isEnabled']) ? ($input['isEnabled'] ? 1 : 0) : 1;
        $sortOrder = (int) ($input['sortOrder'] ?? 0);

        if ($pageKey === '' || $sectionKey === '') {
            sendJson(422, ['success' => false, 'message' => 'pageKey and sectionKey are required.']);
        }

        $json = json_encode($content, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

        $existingStmt = $pdo->prepare('SELECT id, content_json FROM cms_sections WHERE page_key = :pk AND section_key = :sk LIMIT 1');
        $existingStmt->execute([':pk' => $pageKey, ':sk' => $sectionKey]);
        $existing = $existingStmt->fetch();

        if ($existing) {
            $sectionId = (int) $existing['id'];
            if ($action === 'publish') {
                $pdo->prepare(
                    'UPDATE cms_sections SET title = :t, content_json = :cj, draft_json = NULL, is_enabled = :en, published_at = NOW(), updated_by = :uid WHERE id = :id'
                )->execute([':t' => $title, ':cj' => $json, ':en' => $isEnabled, ':uid' => $admin['id'], ':id' => $sectionId]);
            } else {
                $pdo->prepare(
                    'UPDATE cms_sections SET title = :t, draft_json = :dj, is_enabled = :en, updated_by = :uid WHERE id = :id'
                )->execute([':t' => $title, ':dj' => $json, ':en' => $isEnabled, ':uid' => $admin['id'], ':id' => $sectionId]);
            }
        } else {
            $pdo->prepare(
                'INSERT INTO cms_sections (page_key, section_key, title, content_json, draft_json, is_enabled, sort_order, published_at, updated_by)
                 VALUES (:pk, :sk, :t, :cj, :dj, :en, :so, :pub, :uid)'
            )->execute([
                ':pk' => $pageKey,
                ':sk' => $sectionKey,
                ':t' => $title,
                ':cj' => $action === 'publish' ? $json : '{}',
                ':dj' => $action === 'save_draft' ? $json : null,
                ':en' => $isEnabled,
                ':so' => $sortOrder,
                ':pub' => $action === 'publish' ? date('Y-m-d H:i:s') : null,
                ':uid' => $admin['id'],
            ]);
            $sectionId = (int) $pdo->lastInsertId();
        }

        $pdo->prepare(
            'INSERT INTO cms_revisions (section_id, page_key, section_key, content_json, action, created_by, created_by_name)
             VALUES (:sid, :pk, :sk, :cj, :act, :uid, :uname)'
        )->execute([
            ':sid' => $sectionId,
            ':pk' => $pageKey,
            ':sk' => $sectionKey,
            ':cj' => $json,
            ':act' => $action === 'publish' ? 'publish' : 'draft',
            ':uid' => $admin['id'],
            ':uname' => $admin['name'],
        ]);

        logAdminAction($pdo, $admin, 'cms_' . $action, 'cms_section', "$pageKey:$sectionKey");
        sendJson(200, ['success' => true, 'message' => $action === 'publish' ? 'Section published.' : 'Draft saved.']);
    }

    if ($action === 'toggle') {
        $admin = requirePermission('content.edit');
        $id = (int) ($input['id'] ?? 0);
        $isEnabled = !empty($input['isEnabled']) ? 1 : 0;
        $pdo->prepare('UPDATE cms_sections SET is_enabled = :en, updated_by = :uid WHERE id = :id')
            ->execute([':en' => $isEnabled, ':uid' => $admin['id'], ':id' => $id]);
        logAdminAction($pdo, $admin, 'cms_toggle', 'cms_section', (string) $id, ['isEnabled' => (bool) $isEnabled]);
        sendJson(200, ['success' => true, 'message' => 'Section visibility updated.']);
    }

    if ($action === 'reorder') {
        $admin = requirePermission('content.edit');
        $orderedIds = array_map('intval', (array) ($input['orderedIds'] ?? []));
        $stmt = $pdo->prepare('UPDATE cms_sections SET sort_order = :so WHERE id = :id');
        foreach ($orderedIds as $idx => $sid) {
            if ($sid > 0) {
                $stmt->execute([':so' => $idx + 1, ':id' => $sid]);
            }
        }
        logAdminAction($pdo, $admin, 'cms_reorder', 'cms_section', null, ['count' => count($orderedIds)]);
        sendJson(200, ['success' => true, 'message' => 'Section order updated.']);
    }

    if ($action === 'restore_revision') {
        $admin = requirePermission('content.publish');
        $revisionId = (int) ($input['revisionId'] ?? 0);
        $revStmt = $pdo->prepare('SELECT * FROM cms_revisions WHERE id = :id LIMIT 1');
        $revStmt->execute([':id' => $revisionId]);
        $rev = $revStmt->fetch();
        if (!$rev) {
            sendJson(404, ['success' => false, 'message' => 'Revision not found.']);
        }
        $pdo->prepare('UPDATE cms_sections SET content_json = :cj, draft_json = NULL, published_at = NOW(), updated_by = :uid WHERE id = :sid')
            ->execute([':cj' => $rev['content_json'], ':uid' => $admin['id'], ':sid' => (int) $rev['section_id']]);
        logAdminAction($pdo, $admin, 'cms_restore', 'cms_section', (string) $rev['section_id'], ['revisionId' => $revisionId]);
        sendJson(200, ['success' => true, 'message' => 'Revision restored and published.']);
    }

    sendJson(422, ['success' => false, 'message' => 'Unknown action.']);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone CMS Error', 'Failed to process content request.');
}
