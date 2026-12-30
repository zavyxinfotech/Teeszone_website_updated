-- TeesZone Centralized Website Admin Dashboard Schema (v2)
-- Compatible with MySQL 5.7+ / 8.0+ and MariaDB 10.2+
-- Safe to run on existing databases (uses IF NOT EXISTS).

-- 1. Unified Enquiries Table (all website forms)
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
  KEY `idx_enq_status` (`status`),
  KEY `idx_enq_assigned` (`assigned_to`),
  KEY `idx_enq_followup` (`follow_up_date`),
  KEY `idx_enq_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Enquiry Internal Notes & Status History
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

-- 3. Unified Email Delivery Logs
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

-- 4. CMS Sections (Page Content, Draft/Publish, Ordering, Enable/Disable)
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

-- 5. CMS Version History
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

-- 6. Media Library Assets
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

-- 7. Product Categories & Products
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

-- 8. Gallery Categories, Items & Client Reviews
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

-- 9. Form Management Configurations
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

-- 10. Email Notification Templates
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

-- 11. Website Settings & Per-Page SEO
CREATE TABLE IF NOT EXISTS `site_settings` (
  `setting_key` VARCHAR(100) NOT NULL,
  `setting_group` VARCHAR(60) NOT NULL DEFAULT 'general',
  `setting_value` MEDIUMTEXT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`setting_key`),
  KEY `idx_setting_group` (`setting_group`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. Admin Activity & Audit Logs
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

-- 13. First-Party Privacy-Conscious Website Analytics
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
