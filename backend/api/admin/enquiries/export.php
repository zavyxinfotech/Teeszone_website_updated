<?php

declare(strict_types=1);

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../lib/http.php';
require_once __DIR__ . '/../../lib/rbac.php';
require_once __DIR__ . '/../../lib/XlsxWriter.php';
require_once __DIR__ . '/../../lib/productEnquiryDb.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['GET']);

try {
    requirePermission('enquiries.export');
    $mainPdo = getDbConnection();
    $adminMap = $mainPdo->query('SELECT id, name FROM admin_users')->fetchAll(PDO::FETCH_KEY_PAIR) ?: [];

    $pdo = $mainPdo;
    ensureProductEnquirySchema($pdo);

    $format = strtolower(cleanText($_GET['format'] ?? 'csv', 10));
    $category = cleanText($_GET['category'] ?? '', 40);
    $status = cleanText($_GET['status'] ?? '', 40);

    $where = [];
    $params = [];
    if ($category !== '' && $category !== 'all') {
        $where[] = 'e.category = :category';
        $params[':category'] = $category;
    }
    if ($status !== '') {
        $where[] = 'e.status = :status';
        $params[':status'] = $status;
    }
    $whereSql = count($where) > 0 ? ('WHERE ' . implode(' AND ', $where)) : '';

    $stmt = $pdo->prepare(
        "SELECT e.reference_no, e.category, e.product_name, e.enquiry_type, e.customer_name, e.organization_name, e.email, e.phone,
                e.city_district, e.requirement_type, e.quantity, e.preferred_contact, e.status,
                e.assigned_to, e.follow_up_date, e.source_page, e.created_at
         FROM enquiries e
         $whereSql
         ORDER BY e.created_at DESC"
    );
    $stmt->execute($params);
    $rows = $stmt->fetchAll();

    $headers = [
        'Reference No', 'Category', 'Product Name', 'Enquiry Type', 'Customer Name', 'Organization / Company', 'Email', 'Phone',
        'City / District', 'Requirement Type', 'Quantity', 'Preferred Contact', 'Status',
        'Assigned To', 'Follow-up Date', 'Source Page', 'Submitted At',
    ];

    $dataRows = [];
    foreach ($rows as $r) {
        $aid = $r['assigned_to'] !== null ? (int) $r['assigned_to'] : null;
        $dataRows[] = [
            $r['reference_no'],
            $r['category'],
            $r['product_name'] ?? '',
            $r['enquiry_type'] ?? '',
            $r['customer_name'],
            $r['organization_name'] ?? '',
            $r['email'] ?? '',
            $r['phone'],
            $r['city_district'] ?? '',
            $r['requirement_type'] ?? '',
            $r['quantity'] ?? '',
            $r['preferred_contact'] ?? '',
            $r['status'],
            $aid !== null ? ($adminMap[$aid] ?? 'Unassigned') : 'Unassigned',
            $r['follow_up_date'] ?? '',
            $r['source_page'] ?? '',
            $r['created_at'],
        ];
    }

    $filename = 'teeszone-enquiries-' . date('Ymd-His');
    if ($format === 'xlsx') {
        $xlsxBinary = XlsxWriter::build(array_merge([$headers], $dataRows), 'Enquiries');
        header('Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        header('Content-Disposition: attachment; filename="' . $filename . '.xlsx"');
        header('Content-Length: ' . strlen($xlsxBinary));
        echo $xlsxBinary;
        exit;
    }

    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="' . $filename . '.csv"');
    $out = fopen('php://output', 'wb');
    fwrite($out, "\xEF\xBB\xBF");
    fputcsv($out, $headers);
    foreach ($dataRows as $dr) {
        fputcsv($out, $dr);
    }
    fclose($out);
    exit;
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Export Error', 'Failed to export enquiries.');
}
