-- TeesZone Consolidated Main Database Schema (Non-Destructive)
-- Target Database: teeszone_teeszone_website_cms
-- Compatible with MySQL 5.7+ / 8.0+ and MariaDB 10.2+
--
-- Consolidates:
--   1. backend/api/sql/schema.sql (admin_users, school_uniform_enquiries, enquiry_email_logs, api_rate_limits)
--   2. backend/api/sql/schema_v2.sql (CMS, products, gallery, reviews, forms, email templates, settings, audit, analytics, unified enquiries)
--   3. backend/api/sql/schema_product_enquiries.sql (product_name & enquiry_type columns on enquiries, VARCHAR(60) scope on api_rate_limits)
--   4. backend/api/lib/bootstrapV2.php (role & permissions columns on admin_users)
--
-- Safe to run on existing databases: uses CREATE TABLE IF NOT EXISTS only.
-- Contains NO DROP, TRUNCATE, DELETE, or overwriting statements.

SET NAMES utf8mb4;

-- ============================================================================
-- 1. Admin Users & Authentication (Required by all Admin & RBAC endpoints)
-- ============================================================================

CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `role` VARCHAR(40) NOT NULL DEFAULT 'super_admin',
  `permissions` JSON NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `last_login_at` TIMESTAMP NULL DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_admin_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 2. Legacy School Uniform Enquiries & Email Logs (Parent before Child FK)
-- ============================================================================

CREATE TABLE IF NOT EXISTS `school_uniform_enquiries` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `school_name` VARCHAR(255) NOT NULL,
  `contact_person` VARCHAR(255) NOT NULL,
  `mobile_number` VARCHAR(20) NOT NULL,
  `city_district` VARCHAR(150) NOT NULL,
  `uniform_requirements` JSON NOT NULL,
  `student_strength` VARCHAR(50) NOT NULL,
  `current_challenges` JSON NOT NULL,
  `other_challenge` TEXT NULL,
  `delivery_requirement` VARCHAR(100) NOT NULL,
  `specific_delivery_date` DATE NULL,
  `enquiry_status` ENUM(
    'New',
    'Contacted',
    'Quotation Sent',
    'Follow-up Required',
    'Completed',
    'Cancelled'
  ) NOT NULL DEFAULT 'New',
  `submission_token` VARCHAR(64) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_submission_token` (`submission_token`),
  KEY `idx_enquiry_status` (`enquiry_status`),
  KEY `idx_created_at` (`created_at`),
  KEY `idx_student_strength` (`student_strength`),
  KEY `idx_delivery_requirement` (`delivery_requirement`),
  KEY `idx_city_district` (`city_district`),
  KEY `idx_mobile_number` (`mobile_number`),
  KEY `idx_school_name` (`school_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `enquiry_email_logs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `enquiry_id` BIGINT UNSIGNED NOT NULL,
  `recipient_email` VARCHAR(190) NOT NULL,
  `subject` VARCHAR(255) NOT NULL,
  `status` ENUM('sent', 'failed') NOT NULL,
  `error_message` TEXT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_email_enquiry_id` (`enquiry_id`),
  CONSTRAINT `fk_email_logs_enquiry`
    FOREIGN KEY (`enquiry_id`) REFERENCES `school_uniform_enquiries` (`id`)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 3. API Rate Limiting (Consolidated scope VARCHAR(60))
-- ============================================================================

CREATE TABLE IF NOT EXISTS `api_rate_limits` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `scope` VARCHAR(60) NOT NULL,
  `ip_hash` CHAR(64) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_rate_scope_ip_time` (`scope`, `ip_hash`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 4. Unified Enquiries, Notes & Email Logs (Parent before Child FK)
-- ============================================================================

CREATE TABLE IF NOT EXISTS `enquiries` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `reference_no` VARCHAR(32) NOT NULL,
  `category` ENUM(
    'school',
    'corporate',
    'corporate_polo',
    'corporate_uniform',
    'black_apparel',
    'promotional_event',
    'sportswear',
    'custom_tshirt',
    'bulk',
    'quick_quote',
    'general'
  ) NOT NULL DEFAULT 'general',
  `product_name` VARCHAR(200) NULL,
  `enquiry_type` VARCHAR(100) NULL DEFAULT 'product_enquiry',
  `customer_name` VARCHAR(200) NOT NULL,
  `organization_name` VARCHAR(255) NULL,
  `email` VARCHAR(190) NULL,
  `phone` VARCHAR(30) NOT NULL,
  `city_district` VARCHAR(150) NULL,
  `requirement_type` VARCHAR(150) NULL,
  `quantity` VARCHAR(80) NULL,
  `preferred_contact` VARCHAR(40) NULL DEFAULT 'WhatsApp',
  `message` TEXT NULL,
  `details_json` JSON NULL,
  `status` ENUM(
    'New',
    'Contacted',
    'Requirement Collected',
    'Quotation Sent',
    'Negotiation',
    'Order Confirmed',
    'Production',
    'Completed',
    'Follow-up Required',
    'Cancelled',
    'Not Interested'
  ) NOT NULL DEFAULT 'New',
  `assigned_to` INT UNSIGNED NULL,
  `follow_up_date` DATE NULL,
  `source_page` VARCHAR(255) NULL,
  `submission_token` VARCHAR(64) NULL,
  `legacy_school_enquiry_id` BIGINT UNSIGNED NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_enq_reference` (`reference_no`),
  UNIQUE KEY `uniq_enq_submission_token` (`submission_token`),
  UNIQUE KEY `uniq_legacy_school_id` (`legacy_school_enquiry_id`),
  KEY `idx_enq_category` (`category`),
  KEY `idx_enq_product_name` (`product_name`),
  KEY `idx_enq_enquiry_type` (`enquiry_type`),
  KEY `idx_enq_status` (`status`),
  KEY `idx_enq_assigned` (`assigned_to`),
  KEY `idx_enq_followup` (`follow_up_date`),
  KEY `idx_enq_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `enquiry_notes` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `enquiry_id` BIGINT UNSIGNED NOT NULL,
  `admin_user_id` INT UNSIGNED NULL,
  `admin_name` VARCHAR(120) NOT NULL,
  `note` TEXT NOT NULL,
  `status_from` VARCHAR(50) NULL,
  `status_to` VARCHAR(50) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_note_enquiry` (`enquiry_id`),
  CONSTRAINT `fk_note_enquiry`
    FOREIGN KEY (`enquiry_id`) REFERENCES `enquiries` (`id`)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `unified_email_logs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `enquiry_id` BIGINT UNSIGNED NULL,
  `recipient_email` VARCHAR(190) NOT NULL,
  `recipient_type` ENUM('admin', 'customer', 'test') NOT NULL DEFAULT 'admin',
  `subject` VARCHAR(255) NOT NULL,
  `status` ENUM('sent', 'failed') NOT NULL,
  `error_message` TEXT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_uemail_enquiry` (`enquiry_id`),
  KEY `idx_uemail_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 5. CMS Sections, Version History & Media Library
-- ============================================================================

CREATE TABLE IF NOT EXISTS `cms_sections` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `page_key` VARCHAR(60) NOT NULL,
  `section_key` VARCHAR(80) NOT NULL,
  `title` VARCHAR(160) NOT NULL,
  `content_json` JSON NOT NULL,
  `draft_json` JSON NULL,
  `is_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `sort_order` INT NOT NULL DEFAULT 0,
  `published_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_by` INT UNSIGNED NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_page_section` (`page_key`, `section_key`),
  KEY `idx_cms_page_order` (`page_key`, `sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `cms_revisions` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `section_id` INT UNSIGNED NOT NULL,
  `page_key` VARCHAR(60) NOT NULL,
  `section_key` VARCHAR(80) NOT NULL,
  `content_json` JSON NOT NULL,
  `action` ENUM('draft', 'publish', 'restore') NOT NULL DEFAULT 'publish',
  `created_by` INT UNSIGNED NULL,
  `created_by_name` VARCHAR(120) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_rev_section` (`section_id`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `media_assets` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `folder` VARCHAR(80) NOT NULL DEFAULT 'general',
  `title` VARCHAR(200) NOT NULL,
  `file_path` VARCHAR(500) NOT NULL,
  `mobile_file_path` VARCHAR(500) NULL,
  `alt_text` VARCHAR(255) NULL,
  `width` INT UNSIGNED NULL,
  `height` INT UNSIGNED NULL,
  `file_size` INT UNSIGNED NULL,
  `mime_type` VARCHAR(80) NULL,
  `uploaded_by` INT UNSIGNED NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_media_folder` (`folder`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 6. Product Categories & Products
-- ============================================================================

CREATE TABLE IF NOT EXISTS `product_categories` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(80) NOT NULL,
  `name` VARCHAR(160) NOT NULL,
  `description` TEXT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_visible` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_prod_cat_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `products` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(120) NOT NULL,
  `name` VARCHAR(200) NOT NULL,
  `category_slug` VARCHAR(80) NOT NULL,
  `category_label` VARCHAR(160) NOT NULL,
  `tagline` VARCHAR(255) NULL,
  `description` TEXT NULL,
  `image` VARCHAR(500) NULL,
  `images_json` JSON NULL,
  `fabrics_json` JSON NULL,
  `gsm_range` VARCHAR(120) NULL,
  `moq` VARCHAR(120) NULL,
  `branding_techniques_json` JSON NULL,
  `features_json` JSON NULL,
  `best_for` TEXT NULL,
  `is_visible` TINYINT(1) NOT NULL DEFAULT 1,
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_product_slug` (`slug`),
  KEY `idx_product_cat` (`category_slug`, `sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 7. Gallery Categories, Items & Client Reviews
-- ============================================================================

CREATE TABLE IF NOT EXISTS `gallery_categories` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(80) NOT NULL,
  `name` VARCHAR(120) NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_visible` TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_gal_cat_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `gallery_items` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `category_slug` VARCHAR(80) NOT NULL DEFAULT 'manufacturing',
  `title` VARCHAR(200) NOT NULL,
  `description` TEXT NULL,
  `image_url` VARCHAR(500) NOT NULL,
  `is_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_gal_order` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `client_reviews` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `client_name` VARCHAR(160) NOT NULL,
  `organization` VARCHAR(200) NULL,
  `rating` TINYINT UNSIGNED NOT NULL DEFAULT 5,
  `review_text` TEXT NOT NULL,
  `avatar_url` VARCHAR(500) NULL,
  `is_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 8. Form Configurations, Email Templates, Site Settings & Audit Logs
-- ============================================================================

CREATE TABLE IF NOT EXISTS `form_configs` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `form_key` VARCHAR(60) NOT NULL,
  `form_name` VARCHAR(160) NOT NULL,
  `page_path` VARCHAR(120) NOT NULL,
  `description` TEXT NULL,
  `confirmation_message` TEXT NOT NULL,
  `notify_emails` VARCHAR(500) NULL,
  `fields_json` JSON NOT NULL,
  `draft_fields_json` JSON NULL,
  `version` INT UNSIGNED NOT NULL DEFAULT 1,
  `published_at` TIMESTAMP NULL DEFAULT NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_form_key` (`form_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `form_config_revisions` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `form_key` VARCHAR(60) NOT NULL,
  `version` INT UNSIGNED NOT NULL,
  `fields_json` JSON NOT NULL,
  `action` ENUM('draft', 'publish', 'restore') NOT NULL DEFAULT 'publish',
  `created_by` INT UNSIGNED NULL,
  `created_by_name` VARCHAR(120) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_form_rev_key` (`form_key`, `version`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `email_templates` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `template_key` VARCHAR(80) NOT NULL,
  `category` VARCHAR(60) NOT NULL,
  `recipient_type` ENUM('admin', 'customer') NOT NULL,
  `subject` VARCHAR(255) NOT NULL,
  `body_html` MEDIUMTEXT NOT NULL,
  `is_enabled` TINYINT(1) NOT NULL DEFAULT 1,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_template_key` (`template_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `site_settings` (
  `setting_key` VARCHAR(100) NOT NULL,
  `setting_group` VARCHAR(60) NOT NULL DEFAULT 'general',
  `setting_value` MEDIUMTEXT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`setting_key`),
  KEY `idx_setting_group` (`setting_group`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `admin_audit_logs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `admin_id` INT UNSIGNED NULL,
  `admin_email` VARCHAR(190) NULL,
  `action` VARCHAR(80) NOT NULL,
  `entity_type` VARCHAR(60) NOT NULL,
  `entity_id` VARCHAR(64) NULL,
  `details_json` JSON NULL,
  `ip_address` VARCHAR(64) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_audit_created` (`created_at`),
  KEY `idx_audit_entity` (`entity_type`, `entity_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- 9. First-Party Privacy-Conscious Website Analytics
-- ============================================================================

CREATE TABLE IF NOT EXISTS `analytics_sessions` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `session_token` VARCHAR(64) NOT NULL,
  `visitor_hash` VARCHAR(64) NOT NULL,
  `device_category` ENUM('desktop', 'tablet', 'mobile') NOT NULL DEFAULT 'desktop',
  `entry_page` VARCHAR(255) NOT NULL DEFAULT '/',
  `last_page` VARCHAR(255) NOT NULL DEFAULT '/',
  `page_views` INT UNSIGNED NOT NULL DEFAULT 1,
  `duration_seconds` INT UNSIGNED NOT NULL DEFAULT 0,
  `started_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `last_seen_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_analytics_sess_token` (`session_token`),
  KEY `idx_analytics_sess_started` (`started_at`),
  KEY `idx_analytics_sess_visitor` (`visitor_hash`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `analytics_page_views` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `session_token` VARCHAR(64) NOT NULL,
  `visitor_hash` VARCHAR(64) NOT NULL,
  `page_path` VARCHAR(255) NOT NULL,
  `device_category` ENUM('desktop', 'tablet', 'mobile') NOT NULL DEFAULT 'desktop',
  `duration_seconds` INT UNSIGNED NOT NULL DEFAULT 0,
  `viewed_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_pv_viewed_at` (`viewed_at`),
  KEY `idx_pv_page_path` (`page_path`),
  KEY `idx_pv_session` (`session_token`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
