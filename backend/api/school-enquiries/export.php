<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/auth.php';
require_once __DIR__ . '/../lib/enquiriesQuery.php';
require_once __DIR__ . '/../lib/XlsxWriter.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['GET']);
requireAdmin();

$format = strtolower(cleanText($_GET['format'] ?? 'csv', 10));
if (!in_array($format, ['csv', 'xlsx'], true)) {
    sendJson(400, ['success' => false, 'message' => 'Supported export formats are csv and xlsx.']);
}

$scope = strtolower(cleanText($_GET['scope'] ?? 'filtered', 15));

function csvSafeCell(string $value): string
{
    if ($value !== '' && preg_match('/^[=+\-@\t\r]/', $value)) {
        return "'" . $value;
    }
    return $value;
}

try {
    $pdo = getDbConnection();

    if ($scope === 'all') {
        $sortParam = strtolower(cleanText($_GET['sort'] ?? 'newest', 20));
        $orderBy = $sortParam === 'oldest' ? 'created_at ASC, id ASC' : 'created_at DESC, id DESC';
        $stmt = $pdo->query("SELECT * FROM school_uniform_enquiries ORDER BY {$orderBy}");
        $rows = $stmt->fetchAll();
    } else {
        $parts = buildEnquiriesQueryParts($_GET);
        $sql = "SELECT * FROM school_uniform_enquiries {$parts['whereSql']} ORDER BY {$parts['orderBy']}";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($parts['params']);
        $rows = $stmt->fetchAll();
    }

    $headers = [
        'Enquiry ID',
        'School Name',
        'Contact Person',
        'Mobile Number',
        'City / District',
        'Uniform Requirements',
        'Student Strength',
        'Current Challenges',
        'Other Challenge',
        'Delivery Requirement',
        'Specific Delivery Date',
        'Enquiry Status',
        'Submission Date',
    ];

    $exportRows = [];
    foreach ($rows as $row) {
        $item = hydrateEnquiryRow($row);
        $formattedDate = $item['createdAt'];
        $ts = strtotime($item['createdAt']);
        if ($ts !== false) {
            $formattedDate = date('Y-m-d H:i:s', $ts);
        }

        $exportRows[] = [
            (string) $item['id'],
            mb_strtoupper($item['schoolName'], 'UTF-8'),
            mb_strtoupper($item['contactPerson'], 'UTF-8'),
            $item['mobileNumber'],
            mb_strtoupper($item['cityDistrict'], 'UTF-8'),
            implode('; ', $item['uniformRequirements']),
            $item['studentStrength'],
            implode('; ', $item['currentChallenges']),
            $item['otherChallenge'] !== '' ? mb_strtoupper($item['otherChallenge'], 'UTF-8') : '',
            $item['deliveryRequirement'],
            $item['specificDeliveryDate'],
            $item['enquiryStatus'],
            $formattedDate,
        ];
    }

    $timestamp = date('Ymd_His');
    $prefix = $scope === 'all' ? 'teeszone_school_enquiries_all_' : 'teeszone_school_enquiries_filtered_';

    if ($format === 'xlsx') {
        XlsxWriter::outputDownload($prefix . $timestamp . '.xlsx', $headers, $exportRows);
    }

    $filename = $prefix . $timestamp . '.csv';
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="' . $filename . '"');
    header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

    $out = fopen('php://output', 'wb');
    if ($out === false) {
        throw new RuntimeException('Unable to open output stream.');
    }

    // UTF-8 BOM for Microsoft Excel compatibility
    fwrite($out, "\xEF\xBB\xBF");
    fputcsv($out, $headers);
    foreach ($exportRows as $r) {
        fputcsv($out, array_map('csvSafeCell', $r));
    }
    fclose($out);
    exit;
} catch (Throwable $e) {
    handleEndpointException($e, 'TeesZone Export Enquiries Error', 'Failed to export enquiries.');
}
