<?php

declare(strict_types=1);

require_once __DIR__ . '/database.php';
require_once __DIR__ . '/../lib/SmtpMailer.php';

/**
 * Sends email notification for a newly stored school uniform enquiry and logs delivery status.
 * Never throws: any delivery error is logged without removing the stored MySQL enquiry.
 */
function sendEnquiryNotification(PDO $pdo, array $enquiry): string
{
    $smtp = getAppConfig()['smtp'];
    $to = $smtp['notify_to'] ?: 'teeszoneoffice@gmail.com';
    $subject = 'New School Uniform Enquiry – TeesZone';

    $uniformsList = is_array($enquiry['uniform_requirements'])
        ? $enquiry['uniform_requirements']
        : (json_decode((string) $enquiry['uniform_requirements'], true) ?: []);

    $challengesList = is_array($enquiry['current_challenges'])
        ? $enquiry['current_challenges']
        : (json_decode((string) $enquiry['current_challenges'], true) ?: []);

    $challengesDisplay = $challengesList;
    if (!empty($enquiry['other_challenge'])) {
        $challengesDisplay[] = 'Other: ' . $enquiry['other_challenge'];
    }

    $deliveryDisplay = (string) ($enquiry['delivery_requirement'] ?? '');
    if (!empty($enquiry['specific_delivery_date'])) {
        $deliveryDisplay .= ' (' . $enquiry['specific_delivery_date'] . ')';
    }

    $submissionDate = (string) ($enquiry['created_at'] ?? date('Y-m-d H:i:s'));
    $uniformsText = count($uniformsList) > 0 ? implode(', ', $uniformsList) : 'N/A';
    $challengesText = count($challengesDisplay) > 0 ? implode(', ', $challengesDisplay) : 'None specified';

    $esc = static fn(string $value): string => htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

    $htmlBody = sprintf(
        '<!doctype html><html><body style="font-family:Arial,sans-serif;background:#FCF7F1;padding:24px;color:#0F172A;">
        <div style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #E8DCD0;border-radius:12px;overflow:hidden;">
          <div style="background:#800020;color:#FFFFFF;padding:20px 24px;">
            <h2 style="margin:0;font-size:20px;">New School Uniform Enquiry – TeesZone</h2>
            <p style="margin:6px 0 0;font-size:13px;color:#F8D0D6;">Enquiry ID: #%d</p>
          </div>
          <div style="padding:20px 24px;">
            <table style="width:100%%;border-collapse:collapse;font-size:14px;">
              <tr><td style="padding:8px 0;font-weight:bold;width:190px;color:#59061A;">School Name</td><td style="padding:8px 0;">%s</td></tr>
              <tr><td style="padding:8px 0;font-weight:bold;color:#59061A;">Contact Person</td><td style="padding:8px 0;">%s</td></tr>
              <tr><td style="padding:8px 0;font-weight:bold;color:#59061A;">Mobile Number</td><td style="padding:8px 0;">%s</td></tr>
              <tr><td style="padding:8px 0;font-weight:bold;color:#59061A;">City / District</td><td style="padding:8px 0;">%s</td></tr>
              <tr><td style="padding:8px 0;font-weight:bold;color:#59061A;">Uniform Requirements</td><td style="padding:8px 0;">%s</td></tr>
              <tr><td style="padding:8px 0;font-weight:bold;color:#59061A;">Student Strength</td><td style="padding:8px 0;">%s</td></tr>
              <tr><td style="padding:8px 0;font-weight:bold;color:#59061A;">Current Challenges</td><td style="padding:8px 0;">%s</td></tr>
              <tr><td style="padding:8px 0;font-weight:bold;color:#59061A;">Delivery Requirement</td><td style="padding:8px 0;">%s</td></tr>
              <tr><td style="padding:8px 0;font-weight:bold;color:#59061A;">Submission Date</td><td style="padding:8px 0;">%s</td></tr>
            </table>
          </div>
        </div>
        </body></html>',
        (int) $enquiry['id'],
        $esc((string) $enquiry['school_name']),
        $esc((string) $enquiry['contact_person']),
        $esc((string) $enquiry['mobile_number']),
        $esc((string) $enquiry['city_district']),
        $esc($uniformsText),
        $esc((string) $enquiry['student_strength']),
        $esc($challengesText),
        $esc($deliveryDisplay),
        $esc($submissionDate)
    );

    $textBody = implode("\n", [
        'New School Uniform Enquiry – TeesZone',
        'Enquiry ID: #' . (int) $enquiry['id'],
        'School Name: ' . $enquiry['school_name'],
        'Contact Person: ' . $enquiry['contact_person'],
        'Mobile Number: ' . $enquiry['mobile_number'],
        'City / District: ' . $enquiry['city_district'],
        'Uniform Requirements: ' . $uniformsText,
        'Student Strength: ' . $enquiry['student_strength'],
        'Current Challenges: ' . $challengesText,
        'Delivery Requirement: ' . $deliveryDisplay,
        'Submission Date: ' . $submissionDate,
    ]);

    $status = 'failed';
    $errorMessage = null;

    try {
        $mailer = new SmtpMailer($smtp);
        $mailer->send($to, $subject, $htmlBody, $textBody);
        $status = 'sent';
    } catch (Throwable $e) {
        $status = 'failed';
        $errorMessage = $e->getMessage();
        error_log('[TeesZone Enquiry Email Error] Enquiry #' . (int) $enquiry['id'] . ': ' . $errorMessage);
    }

    try {
        $stmt = $pdo->prepare(
            'INSERT INTO enquiry_email_logs (enquiry_id, recipient_email, subject, status, error_message)
             VALUES (:enquiry_id, :recipient_email, :subject, :status, :error_message)'
        );
        $stmt->execute([
            ':enquiry_id' => (int) $enquiry['id'],
            ':recipient_email' => $to,
            ':subject' => $subject,
            ':status' => $status,
            ':error_message' => $errorMessage,
        ]);
    } catch (Throwable $logErr) {
        error_log('[TeesZone Email Log Error] ' . $logErr->getMessage());
    }

    return $status;
}
