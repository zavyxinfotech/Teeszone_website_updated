<?php

declare(strict_types=1);

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../lib/http.php';
require_once __DIR__ . '/../../lib/rbac.php';
require_once __DIR__ . '/../../lib/productEnquiryDb.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['GET']);

try {
    requirePermission('enquiries.view');
    $mainPdo = getDbConnection();
    $adminMap = $mainPdo->query('SELECT id, name FROM admin_users')->fetchAll(PDO::FETCH_KEY_PAIR) ?: [];

    $pdo = $mainPdo;
    ensureProductEnquirySchema($pdo);

    $where = [];
    $params = [];

    $category = cleanText($_GET['category'] ?? '', 40);
    if ($category !== '' && $category !== 'all') {
        $where[] = 'e.category = :category';
        $params[':category'] = $category;
    }

    $status = cleanText($_GET['status'] ?? '', 40);
    if ($status !== '') {
        $where[] = 'e.status = :status';
        $params[':status'] = $status;
    }

    $assignedTo = cleanText($_GET['assignedTo'] ?? '', 20);
    if ($assignedTo !== '' && ctype_digit($assignedTo)) {
        $where[] = 'e.assigned_to = :assigned_to';
        $params[':assigned_to'] = (int) $assignedTo;
    }

    $search = cleanText($_GET['search'] ?? '', 120);
    if ($search !== '') {
        $like = '%' . addcslashes($search, '%_\\') . '%';
        $where[] = '(e.reference_no LIKE :s_ref OR e.customer_name LIKE :s_name OR e.organization_name LIKE :s_org OR e.phone LIKE :s_phone OR e.email LIKE :s_email OR e.city_district LIKE :s_city)';
        $params[':s_ref'] = $like;
        $params[':s_name'] = $like;
        $params[':s_org'] = $like;
        $params[':s_phone'] = $like;
        $params[':s_email'] = $like;
        $params[':s_city'] = $like;
    }

    $dateFrom = cleanText($_GET['dateFrom'] ?? '', 20);
    if ($dateFrom !== '' && preg_match('/^\d{4}-\d{2}-\d{2}$/', $dateFrom)) {
        $where[] = 'DATE(e.created_at) >= :date_from';
        $params[':date_from'] = $dateFrom;
    }

    $dateTo = cleanText($_GET['dateTo'] ?? '', 20);
    if ($dateTo !== '' && preg_match('/^\d{4}-\d{2}-\d{2}$/', $dateTo)) {
        $where[] = 'DATE(e.created_at) <= :date_to';
        $params[':date_to'] = $dateTo;
    }

    $followUpFilter = cleanText($_GET['followUp'] ?? '', 20);
    if ($followUpFilter === 'pending') {
        $where[] = "e.follow_up_date IS NOT NULL AND e.status NOT IN ('Completed', 'Cancelled', 'Not Interested')";
    } elseif ($followUpFilter === 'overdue') {
        $where[] = "e.follow_up_date < CURDATE() AND e.status NOT IN ('Completed', 'Cancelled', 'Not Interested')";
    } elseif ($followUpFilter === 'today') {
        $where[] = 'e.follow_up_date = CURDATE()';
    }

    $whereSql = count($where) > 0 ? ('WHERE ' . implode(' AND ', $where)) : '';
    $sort = strtolower(cleanText($_GET['sort'] ?? 'newest', 20));
    $orderBy = $sort === 'oldest' ? 'e.created_at ASC, e.id ASC' : 'e.created_at DESC, e.id DESC';

    $page = max(1, (int) ($_GET['page'] ?? 1));
    $perPage = min(100, max(5, (int) ($_GET['perPage'] ?? 15)));
    $offset = ($page - 1) * $perPage;

    // Global & filtered stats
    $statsRow = $pdo->query(
        "SELECT
            COUNT(*) AS total,
            SUM(CASE WHEN status = 'New' THEN 1 ELSE 0 END) AS new_count,
            SUM(CASE WHEN status IN ('New', 'Requirement Collected', 'Follow-up Required', 'Negotiation') THEN 1 ELSE 0 END) AS pending_count,
            SUM(CASE WHEN status = 'Contacted' THEN 1 ELSE 0 END) AS contacted_count,
            SUM(CASE WHEN status = 'Quotation Sent' THEN 1 ELSE 0 END) AS quotation_sent_count,
            SUM(CASE WHEN status IN ('Order Confirmed', 'Production') THEN 1 ELSE 0 END) AS confirmed_count,
            SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) AS completed_count,
            SUM(CASE WHEN status IN ('Cancelled', 'Not Interested') THEN 1 ELSE 0 END) AS cancelled_count
        FROM enquiries"
    )->fetch() ?: [];

    $catBreakdown = $pdo->query(
        'SELECT category, COUNT(*) AS count FROM enquiries GROUP BY category'
    )->fetchAll();

    $monthlyTrend = $pdo->query(
        "SELECT DATE_FORMAT(created_at, '%Y-%m') AS month, COUNT(*) AS count
         FROM enquiries
         WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 11 MONTH)
         GROUP BY DATE_FORMAT(created_at, '%Y-%m')
         ORDER BY month ASC"
    )->fetchAll();

    $pendingFollowUps = $pdo->query(
        "SELECT e.id, e.reference_no, e.category, e.customer_name, e.organization_name, e.phone, e.status, e.follow_up_date, e.assigned_to
         FROM enquiries e
         WHERE e.follow_up_date IS NOT NULL
           AND e.status NOT IN ('Completed', 'Cancelled', 'Not Interested')
         ORDER BY e.follow_up_date ASC
         LIMIT 10"
    )->fetchAll();
    foreach ($pendingFollowUps as &$pfu) {
        $aid = $pfu['assigned_to'] !== null ? (int) $pfu['assigned_to'] : null;
        $pfu['assigned_name'] = $aid !== null ? ($adminMap[$aid] ?? null) : null;
        unset($pfu['assigned_to']);
    }
    unset($pfu);

    $countStmt = $pdo->prepare("SELECT COUNT(*) FROM enquiries e $whereSql");
    $countStmt->execute($params);
    $totalFiltered = (int) $countStmt->fetchColumn();
    $totalPages = max(1, (int) ceil($totalFiltered / $perPage));
    if ($page > $totalPages) {
        $page = $totalPages;
        $offset = ($page - 1) * $perPage;
    }

    $listStmt = $pdo->prepare(
        "SELECT e.*
         FROM enquiries e
         $whereSql
         ORDER BY $orderBy
         LIMIT :limit OFFSET :offset"
    );
    foreach ($params as $k => $v) {
        $listStmt->bindValue($k, $v);
    }
    $listStmt->bindValue(':limit', $perPage, PDO::PARAM_INT);
    $listStmt->bindValue(':offset', $offset, PDO::PARAM_INT);
    $listStmt->execute();

    $rows = [];
    foreach ($listStmt->fetchAll() as $row) {
        $row['id'] = (int) $row['id'];
        $row['assigned_to'] = $row['assigned_to'] !== null ? (int) $row['assigned_to'] : null;
        $row['assigned_name'] = $row['assigned_to'] !== null ? ($adminMap[$row['assigned_to']] ?? null) : null;
        $row['details'] = json_decode((string) ($row['details_json'] ?? 'null'), true);
        unset($row['details_json']);
        $rows[] = $row;
    }

    $teamMembers = $pdo->query(
        'SELECT id, name, email, role FROM admin_users WHERE is_active = 1 ORDER BY name ASC'
    )->fetchAll();

    sendJson(200, [
        'success' => true,
        'stats' => [
            'total' => (int) ($statsRow['total'] ?? 0),
            'new' => (int) ($statsRow['new_count'] ?? 0),
            'pending' => (int) ($statsRow['pending_count'] ?? 0),
            'contacted' => (int) ($statsRow['contacted_count'] ?? 0),
            'quotationSent' => (int) ($statsRow['quotation_sent_count'] ?? 0),
            'confirmed' => (int) ($statsRow['confirmed_count'] ?? 0),
            'completed' => (int) ($statsRow['completed_count'] ?? 0),
            'cancelled' => (int) ($statsRow['cancelled_count'] ?? 0),
        ],
        'categoryBreakdown' => $catBreakdown,
        'monthlyTrend' => $monthlyTrend,
        'pendingFollowUps' => $pendingFollowUps,
        'teamMembers' => $teamMembers,
        'pagination' => [
            'page' => $page,
            'perPage' => $perPage,
            'totalFiltered' => $totalFiltered,
            'totalPages' => $totalPages,
        ],
        'enquiries' => $rows,
    ]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Unified Enquiries List Error', 'Failed to load enquiries.');
}
