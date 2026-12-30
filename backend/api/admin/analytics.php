<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/rbac.php';
require_once __DIR__ . '/../lib/bootstrapV2.php';
require_once __DIR__ . '/../lib/productEnquiryDb.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['GET']);

try {
    requirePermission('reports.view');
    $pdo = getDbConnection();
    ensureV2Schema($pdo);
    ensureProductEnquirySchema($pdo);
    $enqPdo = $pdo;

    $range = strtolower(cleanText($_GET['range'] ?? '30d', 20));
    $customFrom = cleanText($_GET['dateFrom'] ?? '', 20);
    $customTo = cleanText($_GET['dateTo'] ?? '', 20);

    $today = date('Y-m-d');
    switch ($range) {
        case 'today':
            $from = $today;
            $to = $today;
            break;
        case '7d':
            $from = date('Y-m-d', strtotime('-6 days'));
            $to = $today;
            break;
        case 'this_month':
            $from = date('Y-m-01');
            $to = $today;
            break;
        case 'last_month':
            $from = date('Y-m-01', strtotime('first day of last month'));
            $to = date('Y-m-t', strtotime('last month'));
            break;
        case 'this_year':
            $from = date('Y-01-01');
            $to = $today;
            break;
        case 'custom':
            $from = preg_match('/^\d{4}-\d{2}-\d{2}$/', $customFrom) ? $customFrom : date('Y-m-d', strtotime('-29 days'));
            $to = preg_match('/^\d{4}-\d{2}-\d{2}$/', $customTo) ? $customTo : $today;
            break;
        case '30d':
        default:
            $from = date('Y-m-d', strtotime('-29 days'));
            $to = $today;
            break;
    }

    $enqStmt = $enqPdo->prepare(
        "SELECT
            COUNT(*) AS total,
            SUM(CASE WHEN status = 'New' THEN 1 ELSE 0 END) AS new_count,
            SUM(CASE WHEN status = 'Contacted' THEN 1 ELSE 0 END) AS contacted_count,
            SUM(CASE WHEN status = 'Quotation Sent' THEN 1 ELSE 0 END) AS quotation_sent_count,
            SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) AS completed_count
         FROM enquiries
         WHERE DATE(created_at) BETWEEN :from AND :to"
    );
    $enqStmt->execute([':from' => $from, ':to' => $to]);
    $enqOverview = $enqStmt->fetch() ?: [];

    $visStmt = $pdo->prepare(
        'SELECT
            COUNT(*) AS total_sessions,
            COUNT(DISTINCT visitor_hash) AS unique_visitors,
            COALESCE(AVG(duration_seconds), 0) AS avg_duration
         FROM analytics_sessions
         WHERE DATE(started_at) BETWEEN :from AND :to'
    );
    $visStmt->execute([':from' => $from, ':to' => $to]);
    $visOverview = $visStmt->fetch() ?: [];

    $pvStmt = $pdo->prepare(
        'SELECT COUNT(*) FROM analytics_page_views WHERE DATE(viewed_at) BETWEEN :from AND :to'
    );
    $pvStmt->execute([':from' => $from, ':to' => $to]);
    $totalPageViews = (int) $pvStmt->fetchColumn();

    // Year-wise, Month-wise, Day-wise enquiries
    $enquiriesByYear = $enqPdo->query(
        "SELECT DATE_FORMAT(created_at, '%Y') AS label, COUNT(*) AS count
         FROM enquiries GROUP BY label ORDER BY label ASC"
    )->fetchAll();

    $enquiriesByMonthStmt = $enqPdo->prepare(
        "SELECT DATE_FORMAT(created_at, '%Y-%m') AS label, COUNT(*) AS count
         FROM enquiries WHERE DATE(created_at) BETWEEN :from AND :to
         GROUP BY label ORDER BY label ASC"
    );
    $enquiriesByMonthStmt->execute([':from' => $from, ':to' => $to]);
    $enquiriesByMonth = $enquiriesByMonthStmt->fetchAll();

    $enquiriesByDayStmt = $enqPdo->prepare(
        "SELECT DATE_FORMAT(created_at, '%Y-%m-%d') AS label, COUNT(*) AS count
         FROM enquiries WHERE DATE(created_at) BETWEEN :from AND :to
         GROUP BY label ORDER BY label ASC"
    );
    $enquiriesByDayStmt->execute([':from' => $from, ':to' => $to]);
    $enquiriesByDay = $enquiriesByDayStmt->fetchAll();

    $catStmt = $enqPdo->prepare(
        'SELECT category, COUNT(*) AS count FROM enquiries
         WHERE DATE(created_at) BETWEEN :from AND :to
         GROUP BY category ORDER BY count DESC'
    );
    $catStmt->execute([':from' => $from, ':to' => $to]);
    $enquiriesByCategory = $catStmt->fetchAll();

    $statusStmt = $enqPdo->prepare(
        'SELECT status, COUNT(*) AS count FROM enquiries
         WHERE DATE(created_at) BETWEEN :from AND :to
         GROUP BY status ORDER BY count DESC'
    );
    $statusStmt->execute([':from' => $from, ':to' => $to]);
    $enquiriesByStatus = $statusStmt->fetchAll();

    // Visitor trends, top pages, devices
    $trafficStmt = $pdo->prepare(
        "SELECT DATE_FORMAT(viewed_at, '%Y-%m-%d') AS label,
                COUNT(*) AS page_views,
                COUNT(DISTINCT visitor_hash) AS visitors
         FROM analytics_page_views
         WHERE DATE(viewed_at) BETWEEN :from AND :to
         GROUP BY label ORDER BY label ASC"
    );
    $trafficStmt->execute([':from' => $from, ':to' => $to]);
    $trafficByDay = $trafficStmt->fetchAll();

    $topPagesStmt = $pdo->prepare(
        'SELECT page_path, COUNT(*) AS views, COUNT(DISTINCT visitor_hash) AS unique_visitors
         FROM analytics_page_views
         WHERE DATE(viewed_at) BETWEEN :from AND :to
         GROUP BY page_path ORDER BY views DESC LIMIT 10'
    );
    $topPagesStmt->execute([':from' => $from, ':to' => $to]);
    $topPages = $topPagesStmt->fetchAll();

    $devStmt = $pdo->prepare(
        'SELECT device_category, COUNT(*) AS sessions
         FROM analytics_sessions
         WHERE DATE(started_at) BETWEEN :from AND :to
         GROUP BY device_category ORDER BY sessions DESC'
    );
    $devStmt->execute([':from' => $from, ':to' => $to]);
    $deviceBreakdown = $devStmt->fetchAll();

    sendJson(200, [
        'success' => true,
        'range' => ['from' => $from, 'to' => $to, 'key' => $range],
        'overview' => [
            'totalEnquiries' => (int) ($enqOverview['total'] ?? 0),
            'newEnquiries' => (int) ($enqOverview['new_count'] ?? 0),
            'contactedEnquiries' => (int) ($enqOverview['contacted_count'] ?? 0),
            'quotationsSent' => (int) ($enqOverview['quotation_sent_count'] ?? 0),
            'completedEnquiries' => (int) ($enqOverview['completed_count'] ?? 0),
            'totalVisitors' => (int) ($visOverview['total_sessions'] ?? 0),
            'uniqueVisitors' => (int) ($visOverview['unique_visitors'] ?? 0),
            'avgSessionDuration' => (int) round((float) ($visOverview['avg_duration'] ?? 0)),
            'totalPageViews' => $totalPageViews,
        ],
        'enquiriesByYear' => $enquiriesByYear,
        'enquiriesByMonth' => $enquiriesByMonth,
        'enquiriesByDay' => $enquiriesByDay,
        'enquiriesByCategory' => $enquiriesByCategory,
        'enquiriesByStatus' => $enquiriesByStatus,
        'trafficByDay' => $trafficByDay,
        'topPages' => $topPages,
        'deviceBreakdown' => $deviceBreakdown,
    ]);
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Analytics Error', 'Failed to load analytics.');
}
