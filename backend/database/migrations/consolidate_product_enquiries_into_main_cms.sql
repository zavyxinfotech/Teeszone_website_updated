-- TeesZone Safe, Repeatable Database Consolidation Script
-- Source DB: teeszone_product_enquiries (READ-ONLY; untouched)
-- Target DB: teeszone_teeszone_website_cms (Single Main Database)
--
-- IMPORTANT:
-- 1. Take a full mysqldump / phpMyAdmin export of BOTH databases before running.
-- 2. Ensure target schema tables exist first (import backend/api/sql/schema.sql,
--    schema_v2.sql, and schema_product_enquiries.sql into teeszone_teeszone_website_cms).
-- 3. Ensure the executing MySQL user has SELECT on `teeszone_product_enquiries`
--    and INSERT/SELECT/UPDATE on `teeszone_teeszone_website_cms`.
-- 4. This script NEVER drops, truncates, deletes, or overwrites existing records.

USE `teeszone_teeszone_website_cms`;

-- 1. Migrate enquiries (skip duplicates by unique reference_no / submission_token)
INSERT IGNORE INTO `teeszone_teeszone_website_cms`.`enquiries` (
  `reference_no`,
  `category`,
  `product_name`,
  `enquiry_type`,
  `customer_name`,
  `organization_name`,
  `email`,
  `phone`,
  `city_district`,
  `requirement_type`,
  `quantity`,
  `preferred_contact`,
  `message`,
  `details_json`,
  `status`,
  `assigned_to`,
  `follow_up_date`,
  `source_page`,
  `submission_token`,
  `legacy_school_enquiry_id`,
  `created_at`,
  `updated_at`
)
SELECT
  s.`reference_no`,
  s.`category`,
  s.`product_name`,
  s.`enquiry_type`,
  s.`customer_name`,
  s.`organization_name`,
  s.`email`,
  s.`phone`,
  s.`city_district`,
  s.`requirement_type`,
  s.`quantity`,
  s.`preferred_contact`,
  s.`message`,
  s.`details_json`,
  s.`status`,
  s.`assigned_to`,
  s.`follow_up_date`,
  s.`source_page`,
  s.`submission_token`,
  s.`legacy_school_enquiry_id`,
  s.`created_at`,
  s.`updated_at`
FROM `teeszone_product_enquiries`.`enquiries` s
WHERE NOT EXISTS (
  SELECT 1
  FROM `teeszone_teeszone_website_cms`.`enquiries` t
  WHERE t.`reference_no` = s.`reference_no`
);

-- 2. Migrate enquiry_notes (remap enquiry_id via reference_no so FK integrity holds)
INSERT INTO `teeszone_teeszone_website_cms`.`enquiry_notes` (
  `enquiry_id`,
  `admin_user_id`,
  `admin_name`,
  `note`,
  `status_from`,
  `status_to`,
  `created_at`
)
SELECT
  t_enq.`id`,
  s_note.`admin_user_id`,
  s_note.`admin_name`,
  s_note.`note`,
  s_note.`status_from`,
  s_note.`status_to`,
  s_note.`created_at`
FROM `teeszone_product_enquiries`.`enquiry_notes` s_note
INNER JOIN `teeszone_product_enquiries`.`enquiries` s_enq
  ON s_enq.`id` = s_note.`enquiry_id`
INNER JOIN `teeszone_teeszone_website_cms`.`enquiries` t_enq
  ON t_enq.`reference_no` = s_enq.`reference_no`
WHERE NOT EXISTS (
  SELECT 1
  FROM `teeszone_teeszone_website_cms`.`enquiry_notes` t_note
  WHERE t_note.`enquiry_id` = t_enq.`id`
    AND t_note.`admin_name` = s_note.`admin_name`
    AND t_note.`note` = s_note.`note`
    AND t_note.`created_at` = s_note.`created_at`
);

-- 3. Migrate unified_email_logs (remap enquiry_id via reference_no when present)
INSERT INTO `teeszone_teeszone_website_cms`.`unified_email_logs` (
  `enquiry_id`,
  `recipient_email`,
  `recipient_type`,
  `subject`,
  `status`,
  `error_message`,
  `created_at`
)
SELECT
  t_enq.`id`,
  s_log.`recipient_email`,
  s_log.`recipient_type`,
  s_log.`subject`,
  s_log.`status`,
  s_log.`error_message`,
  s_log.`created_at`
FROM `teeszone_product_enquiries`.`unified_email_logs` s_log
LEFT JOIN `teeszone_product_enquiries`.`enquiries` s_enq
  ON s_enq.`id` = s_log.`enquiry_id`
LEFT JOIN `teeszone_teeszone_website_cms`.`enquiries` t_enq
  ON t_enq.`reference_no` = s_enq.`reference_no`
WHERE NOT EXISTS (
  SELECT 1
  FROM `teeszone_teeszone_website_cms`.`unified_email_logs` t_log
  WHERE t_log.`recipient_email` = s_log.`recipient_email`
    AND t_log.`subject` = s_log.`subject`
    AND t_log.`created_at` = s_log.`created_at`
);

-- 4. Migrate api_rate_limits (non-destructive)
INSERT INTO `teeszone_teeszone_website_cms`.`api_rate_limits` (
  `scope`,
  `ip_hash`,
  `created_at`
)
SELECT
  s_rl.`scope`,
  s_rl.`ip_hash`,
  s_rl.`created_at`
FROM `teeszone_product_enquiries`.`api_rate_limits` s_rl
WHERE NOT EXISTS (
  SELECT 1
  FROM `teeszone_teeszone_website_cms`.`api_rate_limits` t_rl
  WHERE t_rl.`scope` = s_rl.`scope`
    AND t_rl.`ip_hash` = s_rl.`ip_hash`
    AND t_rl.`created_at` = s_rl.`created_at`
);

-- 5. Post-migration verification counts
SELECT 'enquiries' AS table_name,
  (SELECT COUNT(*) FROM `teeszone_product_enquiries`.`enquiries`) AS source_count,
  (SELECT COUNT(*) FROM `teeszone_teeszone_website_cms`.`enquiries`) AS target_count
UNION ALL
SELECT 'enquiry_notes',
  (SELECT COUNT(*) FROM `teeszone_product_enquiries`.`enquiry_notes`),
  (SELECT COUNT(*) FROM `teeszone_teeszone_website_cms`.`enquiry_notes`)
UNION ALL
SELECT 'unified_email_logs',
  (SELECT COUNT(*) FROM `teeszone_product_enquiries`.`unified_email_logs`),
  (SELECT COUNT(*) FROM `teeszone_teeszone_website_cms`.`unified_email_logs`)
UNION ALL
SELECT 'api_rate_limits',
  (SELECT COUNT(*) FROM `teeszone_product_enquiries`.`api_rate_limits`),
  (SELECT COUNT(*) FROM `teeszone_teeszone_website_cms`.`api_rate_limits`);
