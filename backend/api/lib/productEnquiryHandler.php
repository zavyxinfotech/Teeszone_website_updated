<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/mail.php';
require_once __DIR__ . '/http.php';
require_once __DIR__ . '/rateLimit.php';
require_once __DIR__ . '/productEnquiryDb.php';

/**
 * Handles product-wise enquiry creation across Corporate Polo, Corporate Uniforms,
 * Black Apparel Wholesale, Promotional & Event T-Shirts, and Sportswear.
 */
function handleProductEnquiryCreate(string $category): void
{
    $config = getAppConfig();
    applyCorsHeaders($config['security']['allowed_origins']);
    requireMethod(['POST']);

    $input = readJsonInput();

    if (!empty($input['website'])) {
        sendJson(400, [
            'success' => false,
            'message' => 'Submission rejected by spam protection.',
        ]);
    }

    $metaMap = [
        'corporate_polo' => ['prefix' => 'POLO', 'label' => 'Corporate Polo T-Shirts', 'source' => '/corporate-polo-enquiry'],
        'corporate_uniform' => ['prefix' => 'UNIF', 'label' => 'Custom Corporate Uniforms', 'source' => '/corporate-uniform-enquiry'],
        'black_apparel' => ['prefix' => 'BLK', 'label' => 'Black Apparel Wholesale', 'source' => '/black-apparel-enquiry'],
        'promotional_event' => ['prefix' => 'PROMO', 'label' => 'Promotional & Event T-Shirts', 'source' => '/promotional-tshirt-enquiry'],
        'sportswear' => ['prefix' => 'SPRT', 'label' => 'Sportswear', 'source' => '/sportswear-enquiry'],
    ];

    if (!isset($metaMap[$category])) {
        sendJson(400, ['success' => false, 'message' => 'Unsupported enquiry category.']);
    }
    $meta = $metaMap[$category];

    $organizationName = cleanText($input['organizationName'] ?? '', 255);
    $contactPerson = cleanText($input['contactPerson'] ?? '', 200);
    $mobileRaw = cleanText($input['mobileNumber'] ?? '', 30);
    $email = strtolower(cleanText($input['email'] ?? '', 190));
    $quantity = cleanText((string) ($input['quantity'] ?? ''), 80);
    $cityDistrict = cleanText($input['deliveryLocation'] ?? $input['cityDistrict'] ?? '', 150);
    $sizeBreakdown = cleanText($input['sizeBreakdown'] ?? '', 500);
    $additionalNotes = cleanText($input['additionalRequirements'] ?? '', 3000);
    $submissionToken = cleanText($input['submissionToken'] ?? '', 64);

    $cleanArray = static function (mixed $val, int $maxItems = 20): array {
        if (!is_array($val)) {
            return [];
        }
        $out = [];
        foreach (array_slice($val, 0, $maxItems) as $item) {
            $txt = cleanText((string) $item, 150);
            if ($txt !== '' && !in_array($txt, $out, true)) {
                $out[] = $txt;
            }
        }
        return $out;
    };

    $errors = [];

    if (mb_strlen($organizationName, 'UTF-8') < 2) {
        $errors['organizationName'] = 'Please enter a valid company, organisation, or team name.';
    }
    if (mb_strlen($contactPerson, 'UTF-8') < 2) {
        $errors['contactPerson'] = 'Please enter the contact person name.';
    }

    $mobileDigits = preg_replace('/\D+/', '', $mobileRaw) ?? '';
    $isValidMobile =
        (strlen($mobileDigits) === 10 && preg_match('/^[6-9]/', $mobileDigits)) ||
        (strlen($mobileDigits) === 12 && str_starts_with($mobileDigits, '91') && preg_match('/^[6-9]/', substr($mobileDigits, 2)));
    if (!$isValidMobile) {
        $errors['mobileNumber'] = 'Please enter a valid 10-digit Indian mobile number.';
    }
    $normalizedMobile = strlen($mobileDigits) === 12 ? '+91 ' . substr($mobileDigits, 2) : $mobileDigits;

    if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors['email'] = 'Please enter a valid email address.';
    }

    $details = [];

    if ($category === 'corporate_polo') {
        $companyLocation = cleanText($input['companyLocation'] ?? '', 150);
        $rawColors = $cleanArray($input['poloColors'] ?? []);
        $recommendedColor = in_array('Recommended Best Option', $rawColors, true);
        $colors = array_values(array_filter($rawColors, static fn(string $c) => $c !== 'Recommended Best Option'));
        $fabric = cleanText($input['fabricPreference'] ?? '', 120);
        $logoReq = cleanText($input['logoCustomisation'] ?? '', 250);
        $printingReq = cleanText($input['printingRequirements'] ?? '', 250);
        $deliveryDate = cleanText($input['deliveryRequirement'] ?? $input['expectedDeliveryDate'] ?? '', 80);
        if ($cityDistrict === '' && $companyLocation !== '') {
            $cityDistrict = $companyLocation;
        }

        if ($quantity === '') {
            $errors['quantity'] = 'Please select or enter the required quantity.';
        }
        if (count($colors) === 0 && !$recommendedColor) {
            $errors['poloColors'] = 'Please select at least one polo colour or Recommended Best Option.';
        }
        if ($fabric === '') {
            $errors['fabricPreference'] = 'Please select a fabric preference.';
        }
        if ($logoReq === '') {
            $errors['logoCustomisation'] = 'Please specify your logo/customisation requirement.';
        }
        if ($deliveryDate === '') {
            $errors['deliveryRequirement'] = 'Please select a delivery requirement.';
        }

        $details = [
            'companyLocation' => $companyLocation,
            'poloColors' => $colors,
            'recommendedBestColourOption' => $recommendedColor ? 'Requested TeesZone colour recommendation' : 'No',
            'fabricPreference' => $fabric,
            'sizeBreakdown' => $sizeBreakdown,
            'logoCustomisation' => $logoReq,
            'printingRequirements' => $printingReq,
            'deliveryRequirement' => $deliveryDate,
            'additionalRequirements' => $additionalNotes,
        ];
    } elseif ($category === 'corporate_uniform') {
        $industry = cleanText($input['industryType'] ?? '', 120);
        $employeeCount = cleanText($input['employeeCount'] ?? '', 80);
        $uniformTypes = $cleanArray($input['uniformTypes'] ?? []);
        $fabric = cleanText($input['fabricPreference'] ?? '', 120);
        $logoReq = cleanText($input['logoRequirements'] ?? '', 250);
        $customDetails = cleanText($input['customisationDetails'] ?? '', 500);
        $timeline = cleanText($input['deliveryTimeline'] ?? $input['deliveryRequirement'] ?? '', 100);
        $quantity = $quantity !== '' ? $quantity : $employeeCount;

        if ($industry === '') {
            $errors['industryType'] = 'Please select your industry or business type.';
        }
        if ($employeeCount === '') {
            $errors['employeeCount'] = 'Please select the number of employees.';
        }
        if (count($uniformTypes) === 0) {
            $errors['uniformTypes'] = 'Please select at least one uniform type.';
        }
        if ($fabric === '') {
            $errors['fabricPreference'] = 'Please select a fabric preference.';
        }
        if ($logoReq === '') {
            $errors['logoRequirements'] = 'Please specify logo requirements.';
        }
        if ($timeline === '') {
            $errors['deliveryTimeline'] = 'Please select a delivery timeline.';
        }

        $rawUniformColors = $cleanArray($input['uniformColors'] ?? []);
        $recommendedUniformColor = in_array('Recommended Best Option', $rawUniformColors, true);
        $uniformColors = array_values(array_filter($rawUniformColors, static fn(string $c) => $c !== 'Recommended Best Option'));

        $details = [
            'industryType' => $industry,
            'employeeCount' => $employeeCount,
            'uniformTypes' => $uniformTypes,
            'uniformColors' => $uniformColors,
            'recommendedBestColourOption' => $recommendedUniformColor ? 'Requested TeesZone colour recommendation' : 'No',
            'fabricPreference' => $fabric,
            'sizeBreakdown' => $sizeBreakdown,
            'logoRequirements' => $logoReq,
            'customisationDetails' => $customDetails,
            'deliveryTimeline' => $timeline,
        ];
    } elseif ($category === 'black_apparel') {
        $productTypes = $cleanArray($input['productTypes'] ?? []);
        $fabric = cleanText($input['fabricPreference'] ?? '', 120);

        if ($quantity === '') {
            $errors['quantity'] = 'Please select or enter the wholesale quantity.';
        }
        if (count($productTypes) === 0) {
            $errors['productTypes'] = 'Please select at least one product type.';
        }
        if ($fabric === '') {
            $errors['fabricPreference'] = 'Please select a fabric preference.';
        }
        if ($cityDistrict === '') {
            $errors['deliveryLocation'] = 'Please enter the business/delivery location.';
        }

        $details = [
            'businessLocation' => $cityDistrict,
            'wholesaleQuantity' => $quantity,
            'productTypes' => $productTypes,
            'sizeBreakdown' => $sizeBreakdown,
            'fabricPreference' => $fabric,
            'additionalRequirements' => $additionalNotes,
        ];
    } elseif ($category === 'promotional_event') {
        $eventDate = cleanText($input['eventDate'] ?? '', 40);
        $tshirtTypes = $cleanArray($input['tshirtTypes'] ?? []);
        $colorPref = cleanText($input['colorPreference'] ?? '', 150);
        $printingReq = cleanText($input['printingRequirements'] ?? '', 200);

        if ($eventDate === '') {
            $errors['eventDate'] = 'Please select the event date.';
        }
        if ($quantity === '') {
            $errors['quantity'] = 'Please select or enter the required quantity.';
        }
        if (count($tshirtTypes) === 0) {
            $errors['tshirtTypes'] = 'Please select at least one T-shirt type.';
        }
        if ($printingReq === '') {
            $errors['printingRequirements'] = 'Please select a printing requirement.';
        }
        if ($cityDistrict === '') {
            $errors['deliveryLocation'] = 'Please enter the delivery location.';
        }

        $details = [
            'eventDate' => $eventDate,
            'requiredQuantity' => $quantity,
            'tshirtTypes' => $tshirtTypes,
            'colorPreference' => $colorPref,
            'printingRequirements' => $printingReq,
            'sizeBreakdown' => $sizeBreakdown,
            'deliveryLocation' => $cityDistrict,
        ];
    } elseif ($category === 'sportswear') {
        $sportsCategory = cleanText($input['sportsCategory'] ?? '', 120);
        $productType = cleanText($input['productType'] ?? '', 120);
        $garmentTypes = $cleanArray($input['garmentTypes'] ?? []);
        $fabric = cleanText($input['fabricPreference'] ?? '', 120);
        $customisationReq = cleanText($input['customisationRequirements'] ?? '', 250);
        $deliveryDate = cleanText($input['deliveryDate'] ?? '', 40);

        if ($sportsCategory === '') {
            $errors['sportsCategory'] = 'Please select a sports category.';
        }
        if ($quantity === '') {
            $errors['quantity'] = 'Please select or enter the required quantity.';
        }
        if (count($garmentTypes) === 0) {
            $errors['garmentTypes'] = 'Please select at least one jersey or track suit requirement.';
        }
        if ($fabric === '') {
            $errors['fabricPreference'] = 'Please select a fabric preference.';
        }
        if ($customisationReq === '') {
            $errors['customisationRequirements'] = 'Please specify logo customisation requirements.';
        }
        if ($deliveryDate === '') {
            $errors['deliveryDate'] = 'Please select a delivery date.';
        }

        $details = [
            'sportsCategory' => $sportsCategory,
            'productType' => $productType,
            'requiredQuantity' => $quantity,
            'garmentTypes' => $garmentTypes,
            'fabricPreference' => $fabric,
            'customisationRequirements' => $customisationReq,
            'sizeBreakdown' => $sizeBreakdown,
            'deliveryDate' => $deliveryDate,
        ];
    }

    // Merge any dynamic custom fields added via Form Management
    if (is_array($input['dynamicFields'] ?? null)) {
        foreach ($input['dynamicFields'] as $dk => $dv) {
            $cleanKey = preg_replace('/[^a-zA-Z0-9_-]/', '', (string) $dk);
            if ($cleanKey === '') {
                continue;
            }
            if (is_array($dv)) {
                $details[$cleanKey] = $cleanArray($dv);
            } else {
                $details[$cleanKey] = cleanText((string) $dv, 1000);
            }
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
        ensureProductEnquirySchema($pdo);
        enforceRateLimit($pdo, 'product_enquiry_' . $category, 15, 600);

        if ($submissionToken !== '') {
            $tokStmt = $pdo->prepare('SELECT id, reference_no FROM enquiries WHERE submission_token = :token LIMIT 1');
            $tokStmt->execute([':token' => $submissionToken]);
            $existing = $tokStmt->fetch();
            if ($existing) {
                sendJson(409, [
                    'success' => false,
                    'message' => 'This quotation request has already been submitted (Ref: ' . $existing['reference_no'] . ').',
                ]);
            }
        }

        $dupStmt = $pdo->prepare(
            'SELECT id, reference_no FROM enquiries
             WHERE category = :cat AND organization_name = :org AND phone = :phone
               AND created_at >= DATE_SUB(NOW(), INTERVAL 120 SECOND)
             LIMIT 1'
        );
        $dupStmt->execute([
            ':cat' => $category,
            ':org' => $organizationName,
            ':phone' => $normalizedMobile,
        ]);
        $recent = $dupStmt->fetch();
        if ($recent) {
            sendJson(409, [
                'success' => false,
                'message' => 'A matching enquiry was just submitted moments ago (Ref: ' . $recent['reference_no'] . ').',
            ]);
        }

        $tempRef = 'TZ-' . $meta['prefix'] . '-' . strtoupper(substr(bin2hex(random_bytes(4)), 0, 8));
        $productNameVal = !empty($details['productType']) ? (string) $details['productType'] : $meta['label'];

        $stmt = $pdo->prepare(
            'INSERT INTO enquiries (
                reference_no, category, product_name, enquiry_type, customer_name, organization_name, email, phone,
                city_district, requirement_type, quantity, preferred_contact, message,
                details_json, status, submission_token, source_page
            ) VALUES (
                :reference_no, :category, :product_name, :enquiry_type, :customer_name, :organization_name, :email, :phone,
                :city_district, :requirement_type, :quantity, :preferred_contact, :message,
                :details_json, :status, :submission_token, :source_page
            )'
        );

        $stmt->execute([
            ':reference_no' => $tempRef,
            ':category' => $category,
            ':product_name' => $productNameVal,
            ':enquiry_type' => 'product_enquiry',
            ':customer_name' => $contactPerson,
            ':organization_name' => $organizationName,
            ':email' => $email,
            ':phone' => $normalizedMobile,
            ':city_district' => $cityDistrict !== '' ? $cityDistrict : null,
            ':requirement_type' => $meta['label'],
            ':quantity' => $quantity !== '' ? $quantity : null,
            ':preferred_contact' => 'Phone',
            ':message' => $additionalNotes !== '' ? $additionalNotes : null,
            ':details_json' => json_encode($details, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
            ':status' => 'New',
            ':submission_token' => $submissionToken !== '' ? $submissionToken : null,
            ':source_page' => $meta['source'],
        ]);

        $enquiryId = (int) $pdo->lastInsertId();
        $finalRef = sprintf('TZ-%s-%05d', $meta['prefix'], $enquiryId);
        $pdo->prepare('UPDATE enquiries SET reference_no = :ref WHERE id = :id')->execute([
            ':ref' => $finalRef,
            ':id' => $enquiryId,
        ]);

        // Send Admin & Customer SMTP notifications (non-blocking)
        $emailStatus = 'skipped';
        try {
            $smtp = $config['smtp'];
            if (!empty($smtp['host']) && !empty($smtp['username'])) {
                $mailer = new SmtpMailer($smtp);
                $notifyTo = $smtp['notify_to'] ?: 'teeszoneoffice@gmail.com';
                $esc = static fn(string $v): string => htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

                $detailRows = '';
                foreach ($details as $k => $v) {
                    $label = ucwords(preg_replace('/(?<!^)([A-Z])/', ' $1', (string) $k) ?? (string) $k);
                    $valText = is_array($v) ? implode(', ', $v) : (string) $v;
                    if ($valText === '') {
                        continue;
                    }
                    $detailRows .= sprintf(
                        '<tr><td style="padding:7px 0;font-weight:bold;color:#59061A;width:190px;">%s</td><td style="padding:7px 0;">%s</td></tr>',
                        $esc($label),
                        $esc($valText)
                    );
                }

                $adminSubject = sprintf('[%s] New %s Enquiry – %s', $finalRef, $meta['label'], $organizationName);
                $adminHtml = sprintf(
                    '<div style="font-family:Arial,sans-serif;background:#FCF7F1;padding:24px;"><div style="max-width:640px;margin:0 auto;background:#fff;border:1px solid #E8DCD0;border-radius:12px;overflow:hidden;"><div style="background:#800020;color:#fff;padding:18px 24px;"><h2 style="margin:0;font-size:18px;">New %s Enquiry</h2><p style="margin:4px 0 0;font-size:13px;color:#F8E2B0;">Reference: %s</p></div><div style="padding:20px 24px;font-size:14px;color:#0F172A;"><table style="width:100%%;border-collapse:collapse;"><tr><td style="padding:7px 0;font-weight:bold;color:#59061A;width:190px;">Organisation</td><td style="padding:7px 0;">%s</td></tr><tr><td style="padding:7px 0;font-weight:bold;color:#59061A;">Contact Person</td><td style="padding:7px 0;">%s</td></tr><tr><td style="padding:7px 0;font-weight:bold;color:#59061A;">Mobile</td><td style="padding:7px 0;">%s</td></tr><tr><td style="padding:7px 0;font-weight:bold;color:#59061A;">Email</td><td style="padding:7px 0;">%s</td></tr><tr><td style="padding:7px 0;font-weight:bold;color:#59061A;">Quantity</td><td style="padding:7px 0;">%s</td></tr>%s</table></div></div></div>',
                    $esc($meta['label']),
                    $esc($finalRef),
                    $esc($organizationName),
                    $esc($contactPerson),
                    $esc($normalizedMobile),
                    $esc($email),
                    $esc($quantity ?: 'N/A'),
                    $detailRows
                );
                $mailer->send($notifyTo, $adminSubject, $adminHtml, strip_tags($adminHtml));
                $emailStatus = 'sent';

                $pdo->prepare(
                    'INSERT INTO unified_email_logs (enquiry_id, recipient_email, recipient_type, subject, status) VALUES (:id, :to, :type, :subj, :st)'
                )->execute([':id' => $enquiryId, ':to' => $notifyTo, ':type' => 'admin', ':subj' => $adminSubject, ':st' => 'sent']);

                if ($email !== '') {
                    $custSubject = sprintf('We Received Your %s Enquiry (%s) – TeesZone', $meta['label'], $finalRef);
                    $custHtml = sprintf(
                        '<div style="font-family:Arial,sans-serif;background:#FCF7F1;padding:24px;"><div style="max-width:600px;margin:0 auto;background:#fff;border:1px solid #E8DCD0;border-radius:12px;overflow:hidden;"><div style="background:#800020;color:#fff;padding:18px 24px;"><h2 style="margin:0;font-size:18px;">Thank You for Your Enquiry</h2><p style="margin:4px 0 0;font-size:13px;color:#F8E2B0;">Reference: %s</p></div><div style="padding:20px 24px;font-size:14px;color:#0F172A;"><p>Hi %s,</p><p>We have received your <strong>%s</strong> quotation request for <strong>%s</strong>. Our team will review your requirements and contact you shortly.</p><p style="margin-top:16px;">Warm regards,<br/><strong>TeesZone Clothing Private Limited</strong><br/>+91 75500 67704 | info@teeszone.in</p></div></div></div>',
                        $esc($finalRef),
                        $esc($contactPerson),
                        $esc($meta['label']),
                        $esc($organizationName)
                    );
                    $mailer->send($email, $custSubject, $custHtml, strip_tags($custHtml));
                    $pdo->prepare(
                        'INSERT INTO unified_email_logs (enquiry_id, recipient_email, recipient_type, subject, status) VALUES (:id, :to, :type, :subj, :st)'
                    )->execute([':id' => $enquiryId, ':to' => $email, ':type' => 'customer', ':subj' => $custSubject, ':st' => 'sent']);
                }
            }
        } catch (Throwable $mailErr) {
            $emailStatus = 'failed';
            error_log('[TeesZone Product Enquiry Email Error] ' . $mailErr->getMessage());
        }

        sendJson(201, [
            'success' => true,
            'enquiryId' => $enquiryId,
            'referenceNo' => $finalRef,
            'emailStatus' => $emailStatus,
            'message' => 'Thank you! Your ' . $meta['label'] . ' quotation request has been saved (Ref: ' . $finalRef . ').',
        ]);
    } catch (Throwable $e) {
        handleEndpointException(
            $e,
            'TeesZone Product Enquiry Create Error',
            'A server error occurred while saving your enquiry. Please try again or call +91 75500 67704.'
        );
    }
}
