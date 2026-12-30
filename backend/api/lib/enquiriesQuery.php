<?php

declare(strict_types=1);

require_once __DIR__ . '/http.php';

function buildEnquiriesQueryParts(array $query): array
{
    $where = [];
    $params = [];

    $search = cleanText($query['search'] ?? '', 120);
    if ($search !== '') {
        $where[] = '(school_name LIKE :search_school OR contact_person LIKE :search_contact)';
        $like = '%' . addcslashes($search, '%_\\') . '%';
        $params[':search_school'] = $like;
        $params[':search_contact'] = $like;
    }

    $schoolName = cleanText($query['schoolName'] ?? '', 120);
    if ($schoolName !== '') {
        $where[] = 'school_name LIKE :school_name';
        $params[':school_name'] = '%' . addcslashes($schoolName, '%_\\') . '%';
    }

    $contactPerson = cleanText($query['contactPerson'] ?? '', 120);
    if ($contactPerson !== '') {
        $where[] = 'contact_person LIKE :contact_person';
        $params[':contact_person'] = '%' . addcslashes($contactPerson, '%_\\') . '%';
    }

    $mobileNumber = cleanText($query['mobileNumber'] ?? '', 30);
    if ($mobileNumber !== '') {
        $digitsOnly = preg_replace('/\D+/', '', $mobileNumber) ?? '';
        $target = $digitsOnly !== '' ? $digitsOnly : $mobileNumber;
        $where[] = "REPLACE(REPLACE(REPLACE(mobile_number, '+', ''), ' ', ''), '-', '') LIKE :mobile_number";
        $params[':mobile_number'] = '%' . addcslashes($target, '%_\\') . '%';
    }

    $cityDistrict = cleanText($query['cityDistrict'] ?? '', 120);
    if ($cityDistrict !== '') {
        $where[] = 'city_district LIKE :city_district';
        $params[':city_district'] = '%' . addcslashes($cityDistrict, '%_\\') . '%';
    }

    $uniformReq = cleanText($query['uniformRequirement'] ?? '', 150);
    if ($uniformReq !== '') {
        $where[] = 'JSON_CONTAINS(uniform_requirements, :uniform_req)';
        $params[':uniform_req'] = json_encode($uniformReq, JSON_UNESCAPED_UNICODE);
    }

    $studentStrength = cleanText($query['studentStrength'] ?? '', 50);
    if ($studentStrength !== '') {
        $where[] = 'student_strength = :student_strength';
        $params[':student_strength'] = $studentStrength;
    }

    $currentChallenge = cleanText($query['currentChallenge'] ?? '', 100);
    if ($currentChallenge !== '') {
        $where[] = 'JSON_CONTAINS(current_challenges, :current_challenge)';
        $params[':current_challenge'] = json_encode($currentChallenge, JSON_UNESCAPED_UNICODE);
    }

    $deliveryReq = cleanText($query['deliveryRequirement'] ?? '', 100);
    if ($deliveryReq !== '') {
        $where[] = 'delivery_requirement = :delivery_requirement';
        $params[':delivery_requirement'] = $deliveryReq;
    }

    $status = cleanText($query['enquiryStatus'] ?? '', 40);
    if ($status !== '') {
        $where[] = 'enquiry_status = :enquiry_status';
        $params[':enquiry_status'] = $status;
    }

    $submissionDate = cleanText($query['submissionDate'] ?? '', 20);
    if ($submissionDate !== '' && preg_match('/^\d{4}-\d{2}-\d{2}$/', $submissionDate)) {
        $where[] = 'DATE(created_at) = :submission_date';
        $params[':submission_date'] = $submissionDate;
    }

    $dateFrom = cleanText($query['dateFrom'] ?? '', 20);
    if ($dateFrom !== '' && preg_match('/^\d{4}-\d{2}-\d{2}$/', $dateFrom)) {
        $where[] = 'DATE(created_at) >= :date_from';
        $params[':date_from'] = $dateFrom;
    }

    $dateTo = cleanText($query['dateTo'] ?? '', 20);
    if ($dateTo !== '' && preg_match('/^\d{4}-\d{2}-\d{2}$/', $dateTo)) {
        $where[] = 'DATE(created_at) <= :date_to';
        $params[':date_to'] = $dateTo;
    }

    $sortParam = strtolower(cleanText($query['sort'] ?? 'newest', 20));
    $orderBy = $sortParam === 'oldest' ? 'created_at ASC, id ASC' : 'created_at DESC, id DESC';

    $whereSql = count($where) > 0 ? ('WHERE ' . implode(' AND ', $where)) : '';

    return [
        'whereSql' => $whereSql,
        'params' => $params,
        'orderBy' => $orderBy,
    ];
}

function hydrateEnquiryRow(array $row): array
{
    $uniforms = json_decode((string) ($row['uniform_requirements'] ?? '[]'), true);
    $challenges = json_decode((string) ($row['current_challenges'] ?? '[]'), true);

    return [
        'id' => (int) $row['id'],
        'schoolName' => (string) $row['school_name'],
        'contactPerson' => (string) $row['contact_person'],
        'mobileNumber' => (string) $row['mobile_number'],
        'cityDistrict' => (string) $row['city_district'],
        'uniformRequirements' => is_array($uniforms) ? $uniforms : [],
        'studentStrength' => (string) $row['student_strength'],
        'currentChallenges' => is_array($challenges) ? $challenges : [],
        'otherChallenge' => $row['other_challenge'] !== null ? (string) $row['other_challenge'] : '',
        'deliveryRequirement' => (string) $row['delivery_requirement'],
        'specificDeliveryDate' => $row['specific_delivery_date'] !== null ? (string) $row['specific_delivery_date'] : '',
        'enquiryStatus' => (string) $row['enquiry_status'],
        'createdAt' => (string) $row['created_at'],
        'updatedAt' => (string) $row['updated_at'],
    ];
}
