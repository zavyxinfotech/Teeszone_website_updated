-- TeesZone Safe, Repeatable Database Consolidation Script
-- Source DB: teeszone_product_enquiries (READ-ONLY, untouched)
-- Target DB: teeszone_teeszone_website_cms (Single Main Database)
--
-- Migrates the 4 actual source tables in FK dependency order:
--   1. admin_users
--   2. school_uniform_enquiries
--   3. enquiry_email_logs (FK -> school_uniform_enquiries.id)
--   4. api_rate_limits
--
-- Safety guarantees:
--   - Never drops, truncates, deletes, or overwrites existing records.
--   - Preserves original IDs, password hashes, and FK relationships.
--   - Safe to re-run (uses NOT EXISTS guards).

USE `teeszone_teeszone_website_cms`;

-- 1. Migrate admin_users (preserve password_hash & account info; keep destination RBAC defaults)
INSERT INTO `teeszone_teeszone_website_cms`.`admin_users` (
  `id`,
  `name`,
  `email`,
  `role`,
  `permissions`,
  `password_hash`,
  `is_active`,
  `last_login_at`,
  `created_at`,
  `updated_at`
)
SELECT
  s.`id`,
  s.`name`,
  s.`email`,
  'super_admin',
  NULL,
  s.`password_hash`,
  s.`is_active`,
  s.`last_login_at`,
  s.`created_at`,
  s.`updated_at`
FROM `teeszone_product_enquiries`.`admin_users` s
WHERE NOT EXISTS (
  SELECT 1
  FROM `teeszone_teeszone_website_cms`.`admin_users` t
  WHERE t.`email` = s.`email` OR t.`id` = s.`id`
);

-- 2. Migrate school_uniform_enquiries (preserve original IDs & all fields)
INSERT INTO `teeszone_teeszone_website_cms`.`school_uniform_enquiries` (
  `id`,
  `school_name`,
  `contact_person`,
  `mobile_number`,
  `city_district`,
  `uniform_requirements`,
  `student_strength`,
  `current_challenges`,
  `other_challenge`,
  `delivery_requirement`,
  `specific_delivery_date`,
  `enquiry_status`,
  `submission_token`,
  `created_at`,
  `updated_at`
)
SELECT
  s.`id`,
  s.`school_name`,
  s.`contact_person`,
  s.`mobile_number`,
  s.`city_district`,
  s.`uniform_requirements`,
  s.`student_strength`,
  s.`current_challenges`,
  s.`other_challenge`,
  s.`delivery_requirement`,
  s.`specific_delivery_date`,
  s.`enquiry_status`,
  s.`submission_token`,
  s.`created_at`,
  s.`updated_at`
FROM `teeszone_product_enquiries`.`school_uniform_enquiries` s
WHERE NOT EXISTS (
  SELECT 1
  FROM `teeszone_teeszone_website_cms`.`school_uniform_enquiries` t
  WHERE t.`id` = s.`id`
     OR (s.`submission_token` IS NOT NULL AND t.`submission_token` = s.`submission_token`)
);

-- 3. Migrate enquiry_email_logs (preserve enquiry_id FK -> school_uniform_enquiries.id)
INSERT INTO `teeszone_teeszone_website_cms`.`enquiry_email_logs` (
  `id`,
  `enquiry_id`,
  `recipient_email`,
  `subject`,
  `status`,
  `error_message`,
  `created_at`
)
SELECT
  s.`id`,
  s.`enquiry_id`,
  s.`recipient_email`,
  s.`subject`,
  s.`status`,
  s.`error_message`,
  s.`created_at`
FROM `teeszone_product_enquiries`.`enquiry_email_logs` s
INNER JOIN `teeszone_teeszone_website_cms`.`school_uniform_enquiries` t_enq
  ON t_enq.`id` = s.`enquiry_id`
WHERE NOT EXISTS (
  SELECT 1
  FROM `teeszone_teeszone_website_cms`.`enquiry_email_logs` t
  WHERE t.`id` = s.`id`
     OR (
       t.`enquiry_id` = s.`enquiry_id`
       AND t.`recipient_email` = s.`recipient_email`
       AND t.`subject` = s.`subject`
       AND t.`created_at` = s.`created_at`
     )
);

-- 4. Merge api_rate_limits (preserve existing destination rows; avoid duplicates)
INSERT INTO `teeszone_teeszone_website_cms`.`api_rate_limits` (
  `scope`,
  `ip_hash`,
  `created_at`
)
SELECT
  s.`scope`,
  s.`ip_hash`,
  s.`created_at`
FROM `teeszone_product_enquiries`.`api_rate_limits` s
WHERE NOT EXISTS (
  SELECT 1
  FROM `teeszone_teeszone_website_cms`.`api_rate_limits` t
  WHERE t.`scope` = s.`scope`
    AND t.`ip_hash` = s.`ip_hash`
    AND t.`created_at` = s.`created_at`
);

-- 5. Post-migration verification counts
SELECT 'admin_users' AS table_name,
  (SELECT COUNT(*) FROM `teeszone_product_enquiries`.`admin_users`) AS source_count,
  (SELECT COUNT(*) FROM `teeszone_teeszone_website_cms`.`admin_users`) AS target_count
UNION ALL
SELECT 'school_uniform_enquiries',
  (SELECT COUNT(*) FROM `teeszone_product_enquiries`.`school_uniform_enquiries`),
  (SELECT COUNT(*) FROM `teeszone_teeszone_website_cms`.`school_uniform_enquiries`)
UNION ALL
SELECT 'enquiry_email_logs',
  (SELECT COUNT(*) FROM `teeszone_product_enquiries`.`enquiry_email_logs`),
  (SELECT COUNT(*) FROM `teeszone_teeszone_website_cms`.`enquiry_email_logs`)
UNION ALL
SELECT 'api_rate_limits',
  (SELECT COUNT(*) FROM `teeszone_product_enquiries`.`api_rate_limits`),
  (SELECT COUNT(*) FROM `teeszone_teeszone_website_cms`.`api_rate_limits`);
