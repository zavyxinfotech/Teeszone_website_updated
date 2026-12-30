<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/mail.php';
require_once __DIR__ . '/../lib/http.php';
require_once __DIR__ . '/../lib/rateLimit.php';

$config = getAppConfig();
applyCorsHeaders($config['security']['allowed_origins']);
requireMethod(['POST']);

$input = readJsonInput();

// Honeypot anti-spam trap
if (!empty($input['website'])) {
    sendJson(400, [
        'success' => false,
        'message' => 'Submission rejected by spam protection.',
    ]);
}

$schoolName = cleanText($input['schoolName'] ?? '', 255);
$contactPerson = cleanText($input['contactPerson'] ?? '', 255);
$mobileRaw = cleanText($input['mobileNumber'] ?? '', 30);
$cityDistrict = cleanText($input['cityDistrict'] ?? '', 150);
$uniformRequirements = is_array($input['uniformRequirements'] ?? null) ? $input['uniformRequirements'] : [];
$studentStrength = cleanText($input['studentStrength'] ?? '', 50);
$currentChallenges = is_array($input['currentChallenges'] ?? null) ? $input['currentChallenges'] : [];
$otherChallenge = cleanText($input['otherChallenge'] ?? '', 300);
$deliveryRequirement = cleanText($input['deliveryRequirement'] ?? '', 100);
$specificDeliveryDate = cleanText($input['specificDeliveryDate'] ?? '', 20);
$submissionToken = cleanText($input['submissionToken'] ?? '', 64);

$allowedUniforms = [
    'Regular School Uniforms (Shirts, Trousers, Skirts, etc.)',
    'Sports & House Uniforms (T-shirts, Track Suits, etc.)',
    'School Event T-Shirts (Annual Day, Events, Trips, etc.)',
    'Complete Uniform Solution (Regular + Sports + Events)',
];

$allowedStrengths = ['Below 500', '500–1,000', '1,000–2,000', '2,000+'];

$allowedChallenges = [
    'Quality Issues',
    'Delivery Delays',
    'Size & Fitting Issues',
    'Pricing Concerns',
    'Fabric Quality',
    'Supplier Confirmation',
    'Parent / Student Complaints',
    'Other',
];

$allowedDeliveries = [
    'Before June 2027 Reopening',
    'Other Specific Date',
    'Not Yet Decided',
];

$errors = [];

if (mb_strlen($schoolName, 'UTF-8') < 2) {
    $errors['schoolName'] = 'Please enter a valid school name.';
}
if (mb_strlen($contactPerson, 'UTF-8') < 2) {
    $errors['contactPerson'] = 'Please enter the contact person and designation.';
}

$mobileDigits = preg_replace('/\D+/', '', $mobileRaw) ?? '';
$isValidMobile =
    (strlen($mobileDigits) === 10 && preg_match('/^[6-9]/', $mobileDigits)) ||
    (strlen($mobileDigits) === 12 && str_starts_with($mobileDigits, '91') && preg_match('/^[6-9]/', substr($mobileDigits, 2)));
if (!$isValidMobile) {
    $errors['mobileNumber'] = 'Please enter a valid 10-digit Indian mobile number.';
}
$normalizedMobile = strlen($mobileDigits) === 12 ? '+91 ' . substr($mobileDigits, 2) : $mobileDigits;

if (mb_strlen($cityDistrict, 'UTF-8') < 2) {
    $errors['cityDistrict'] = 'Please enter your city or district.';
}

$cleanUniforms = [];
foreach ($uniformRequirements as $item) {
    $val = cleanText($item, 150);
    if (in_array($val, $allowedUniforms, true) && !in_array($val, $cleanUniforms, true)) {
        $cleanUniforms[] = $val;
    }
}
if (count($cleanUniforms) === 0) {
    $errors['uniformRequirements'] = 'Please select at least one uniform requirement.';
}

if (!in_array($studentStrength, $allowedStrengths, true)) {
    $errors['studentStrength'] = 'Please select a valid student strength range.';
}

$cleanChallenges = [];
foreach ($currentChallenges as $item) {
    $val = cleanText($item, 100);
    if (in_array($val, $allowedChallenges, true) && !in_array($val, $cleanChallenges, true)) {
        $cleanChallenges[] = $val;
    }
}
if (in_array('Other', $cleanChallenges, true)) {
    if (mb_strlen($otherChallenge, 'UTF-8') < 2) {
        $errors['otherChallenge'] = 'Please specify your specific challenge.';
    }
} else {
    $otherChallenge = '';
}

if (!in_array($deliveryRequirement, $allowedDeliveries, true)) {
    $errors['deliveryRequirement'] = 'Please select a delivery requirement.';
}

$dbSpecificDate = null;
if ($deliveryRequirement === 'Other Specific Date') {
    $dt = DateTime::createFromFormat('Y-m-d', $specificDeliveryDate);
    if (!$dt || $dt->format('Y-m-d') !== $specificDeliveryDate) {
        $errors['specificDeliveryDate'] = 'Please select a valid delivery date.';
    } else {
        $dbSpecificDate = $specificDeliveryDate;
    }
}

if (count($errors) > 0) {
    sendJson(422, [
        'success' => false,
        'message' => reset($errors),
        'errors' => $errors,
    ]);
}

try {
    $pdo = getDbConnection();
    enforceRateLimit($pdo, 'enquiry_create', 15, 600);

    // Duplicate token check
    if ($submissionToken !== '') {
        $tokStmt = $pdo->prepare('SELECT id FROM school_uniform_enquiries WHERE submission_token = :token LIMIT 1');
        $tokStmt->execute([':token' => $submissionToken]);
        $existingId = $tokStmt->fetchColumn();
        if ($existingId !== false) {
            sendJson(409, [
                'success' => false,
                'message' => 'This proposal request has already been submitted (Enquiry #' . (int) $existingId . ').',
            ]);
        }
    }

    // Recent duplicate guard (same school + mobile within 2 minutes)
    $dupStmt = $pdo->prepare(
        'SELECT id FROM school_uniform_enquiries
         WHERE school_name = :school_name AND mobile_number = :mobile_number
           AND created_at >= DATE_SUB(NOW(), INTERVAL 120 SECOND)
         LIMIT 1'
    );
    $dupStmt->execute([
        ':school_name' => $schoolName,
        ':mobile_number' => $normalizedMobile,
    ]);
    $recentId = $dupStmt->fetchColumn();
    if ($recentId !== false) {
        sendJson(409, [
            'success' => false,
            'message' => 'A matching enquiry was just submitted moments ago (Enquiry #' . (int) $recentId . ').',
        ]);
    }

    $pdo->beginTransaction();

    $insertStmt = $pdo->prepare(
        'INSERT INTO school_uniform_enquiries (
            school_name,
            contact_person,
            mobile_number,
            city_district,
            uniform_requirements,
            student_strength,
            current_challenges,
            other_challenge,
            delivery_requirement,
            specific_delivery_date,
            enquiry_status,
            submission_token
        ) VALUES (
            :school_name,
            :contact_person,
            :mobile_number,
            :city_district,
            :uniform_requirements,
            :student_strength,
            :current_challenges,
            :other_challenge,
            :delivery_requirement,
            :specific_delivery_date,
            :enquiry_status,
            :submission_token
        )'
    );

    $insertStmt->execute([
        ':school_name' => $schoolName,
        ':contact_person' => $contactPerson,
        ':mobile_number' => $normalizedMobile,
        ':city_district' => $cityDistrict,
        ':uniform_requirements' => json_encode($cleanUniforms, JSON_UNESCAPED_UNICODE),
        ':student_strength' => $studentStrength,
        ':current_challenges' => json_encode($cleanChallenges, JSON_UNESCAPED_UNICODE),
        ':other_challenge' => $otherChallenge !== '' ? $otherChallenge : null,
        ':delivery_requirement' => $deliveryRequirement,
        ':specific_delivery_date' => $dbSpecificDate,
        ':enquiry_status' => 'New',
        ':submission_token' => $submissionToken !== '' ? $submissionToken : null,
    ]);

    $enquiryId = (int) $pdo->lastInsertId();
    $pdo->commit();

    $fetchStmt = $pdo->prepare('SELECT * FROM school_uniform_enquiries WHERE id = :id LIMIT 1');
    $fetchStmt->execute([':id' => $enquiryId]);
    $savedRow = $fetchStmt->fetch() ?: [
        'id' => $enquiryId,
        'school_name' => $schoolName,
        'contact_person' => $contactPerson,
        'mobile_number' => $normalizedMobile,
        'city_district' => $cityDistrict,
        'uniform_requirements' => $cleanUniforms,
        'student_strength' => $studentStrength,
        'current_challenges' => $cleanChallenges,
        'other_challenge' => $otherChallenge,
        'delivery_requirement' => $deliveryRequirement,
        'specific_delivery_date' => $dbSpecificDate,
        'created_at' => date('Y-m-d H:i:s'),
    ];

    // Send email notification AFTER successful MySQL commit
    $emailStatus = sendEnquiryNotification($pdo, $savedRow);

    sendJson(201, [
        'success' => true,
        'enquiryId' => $enquiryId,
        'emailStatus' => $emailStatus,
        'message' => 'Thank you! Your school uniform proposal request has been saved. Our team will contact you shortly.',
    ]);
} catch (Throwable $e) {
    if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    handleEndpointException(
        $e,
        'TeesZone Create Enquiry Error',
        'A server error occurred while saving your enquiry. Please try again or call +91 75500 67704.'
    );
}
