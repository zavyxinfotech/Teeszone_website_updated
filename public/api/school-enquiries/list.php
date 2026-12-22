<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/auth.php';
require_once __DIR__ . '/../lib/enquiriesQuery.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['GET']);
requireAdmin();

try {
    $pdo = getDbConnection();

    // Dynamic summary stats from entire table
    $statsSql = "SELECT
        COUNT(*) AS total,
        SUM(CASE WHEN enquiry_status = 'New' THEN 1 ELSE 0 END) AS new_count,
        SUM(CASE WHEN enquiry_status = 'Contacted' THEN 1 ELSE 0 END) AS contacted_count,
        SUM(CASE WHEN enquiry_status = 'Quotation Sent' THEN 1 ELSE 0 END) AS quotation_sent_count,
        SUM(CASE WHEN enquiry_status = 'Completed' THEN 1 ELSE 0 END) AS completed_count
      FROM school_uniform_enquiries";
    $statsRow = $pdo->query($statsSql)->fetch() ?: [];

    $queryParts = buildEnquiriesQueryParts($_GET);
    $whereSql = $queryParts['whereSql'];
    $params = $queryParts['params'];
    $orderBy = $queryParts['orderBy'];

    $countStmt = $pdo->prepare("SELECT COUNT(*) FROM school_uniform_enquiries {$whereSql}");
    $countStmt->execute($params);
    $filteredTotal = (int) $countStmt->fetchColumn();

    $page = max(1, (int) ($_GET['page'] ?? 1));
    $perPage = min(100, max(5, (int) ($_GET['perPage'] ?? 15)));
    $totalPages = max(1, (int) ceil($filteredTotal / $perPage));
    if ($page > $totalPages) {
        $page = $totalPages;
    }
    $offset = ($page - 1) * $perPage;

    $listSql = "SELECT * FROM school_uniform_enquiries {$whereSql} ORDER BY {$orderBy} LIMIT :limit OFFSET :offset";
    $listStmt = $pdo->prepare($listSql);
    foreach ($params as $key => $val) {
        $listStmt->bindValue($key, $val);
    }
    $listStmt->bindValue(':limit', $perPage, PDO::PARAM_INT);
    $listStmt->bindValue(':offset', $offset, PDO::PARAM_INT);
    $listStmt->execute();

    $rows = $listStmt->fetchAll();
    $enquiries = array_map('hydrateEnquiryRow', $rows);

    sendJson(200, [
        'success' => true,
        'stats' => [
            'total' => (int) ($statsRow['total'] ?? 0),
            'new' => (int) ($statsRow['new_count'] ?? 0),
            'contacted' => (int) ($statsRow['contacted_count'] ?? 0),
            'quotationSent' => (int) ($statsRow['quotation_sent_count'] ?? 0),
            'completed' => (int) ($statsRow['completed_count'] ?? 0),
        ],
        'pagination' => [
            'page' => $page,
            'perPage' => $perPage,
            'totalFiltered' => $filteredTotal,
            'totalPages' => $totalPages,
        ],
        'enquiries' => $enquiries,
    ]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone List Enquiries Error', 'Failed to load enquiries from database.');
}
