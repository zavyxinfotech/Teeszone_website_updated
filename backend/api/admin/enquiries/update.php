<?php

declare(strict_types=1);

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../lib/http.php';
require_once __DIR__ . '/../../lib/rbac.php';
require_once __DIR__ . '/../../lib/audit.php';
require_once __DIR__ . '/../../lib/productEnquiryDb.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['POST']);

try {
    $admin = requirePermission('enquiries.update');
    verifyCsrfToken();

    $input = readJsonInput();
    $id = (int) ($input['id'] ?? 0);
    if ($id <= 0) {
        sendJson(422, ['success' => false, 'message' => 'Valid enquiry ID is required.']);
    }

    $allowedStatuses = [
        'New',
        'Contacted',
        'Requirement Collected',
        'Quotation Sent',
        'Negotiation',
        'Order Confirmed',
        'Production',
        'Completed',
        'Follow-up Required',
        'Cancelled',
        'Not Interested',
    ];

    $mainPdo = getDbConnection();
    $pdo = $mainPdo;
    ensureProductEnquirySchema($pdo);

    $curStmt = $pdo->prepare('SELECT * FROM enquiries WHERE id = :id LIMIT 1');
    $curStmt->execute([':id' => $id]);
    $current = $curStmt->fetch();
    if (!$current) {
        sendJson(404, ['success' => false, 'message' => 'Enquiry not found.']);
    }

    $updates = [];
    $params = [':id' => $id];
    $newStatus = null;

    if (isset($input['status'])) {
        $st = cleanText($input['status'], 40);
        if (!in_array($st, $allowedStatuses, true)) {
            sendJson(422, ['success' => false, 'message' => 'Invalid enquiry status.']);
        }
        $updates[] = 'status = :status';
        $params[':status'] = $st;
        $newStatus = $st;
    }

    if (array_key_exists('assignedTo', $input)) {
        if (!hasPermission($admin, 'enquiries.assign') && $admin['role'] !== 'super_admin') {
            // allow self-assignment or require assign permission
        }
        $assignedTo = $input['assignedTo'];
        if ($assignedTo === null || $assignedTo === '' || (int) $assignedTo === 0) {
            $updates[] = 'assigned_to = NULL';
        } else {
            $updates[] = 'assigned_to = :assigned_to';
            $params[':assigned_to'] = (int) $assignedTo;
        }
    }

    if (array_key_exists('followUpDate', $input)) {
        $fDate = cleanText((string) ($input['followUpDate'] ?? ''), 20);
        if ($fDate === '') {
            $updates[] = 'follow_up_date = NULL';
        } elseif (preg_match('/^\d{4}-\d{2}-\d{2}$/', $fDate)) {
            $updates[] = 'follow_up_date = :follow_up_date';
            $params[':follow_up_date'] = $fDate;
        } else {
            sendJson(422, ['success' => false, 'message' => 'Invalid follow-up date format (YYYY-MM-DD).']);
        }
    }

    if (count($updates) > 0) {
        $sql = 'UPDATE enquiries SET ' . implode(', ', $updates) . ' WHERE id = :id';
        $pdo->prepare($sql)->execute($params);
    }

    $noteText = cleanText($input['note'] ?? '', 2000);
    if ($noteText !== '' || ($newStatus !== null && $newStatus !== $current['status'])) {
        $finalNote = $noteText !== ''
            ? $noteText
            : sprintf('Status updated from %s to %s', $current['status'], $newStatus);
        $pdo->prepare(
            'INSERT INTO enquiry_notes (enquiry_id, admin_user_id, admin_name, note, status_from, status_to)
             VALUES (:eid, :aid, :aname, :note, :sfrom, :sto)'
        )->execute([
            ':eid' => $id,
            ':aid' => $admin['id'],
            ':aname' => $admin['name'],
            ':note' => $finalNote,
            ':sfrom' => $current['status'],
            ':sto' => $newStatus ?? $current['status'],
        ]);
    }

    logAdminAction($mainPdo, $admin, 'enquiry_update', 'enquiry', (string) $id, [
        'status' => $newStatus,
        'hasNote' => $noteText !== '',
    ]);

    $adminMap = $mainPdo->query('SELECT id, name FROM admin_users')->fetchAll(PDO::FETCH_KEY_PAIR) ?: [];
    $fresh = $pdo->prepare('SELECT e.* FROM enquiries e WHERE e.id = :id LIMIT 1');
    $fresh->execute([':id' => $id]);
    $row = $fresh->fetch();
    if ($row) {
        $row['id'] = (int) $row['id'];
        $row['assigned_to'] = $row['assigned_to'] !== null ? (int) $row['assigned_to'] : null;
        $row['assigned_name'] = $row['assigned_to'] !== null ? ($adminMap[$row['assigned_to']] ?? null) : null;
        $row['details'] = json_decode((string) ($row['details_json'] ?? 'null'), true);
        unset($row['details_json']);
    }

    sendJson(200, [
        'success' => true,
        'message' => 'Enquiry updated successfully.',
        'enquiry' => $row,
    ]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Enquiry Update Error', 'Failed to update enquiry.');
}
