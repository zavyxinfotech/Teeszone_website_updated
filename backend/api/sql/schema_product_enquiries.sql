-- TeesZone Dedicated Product Enquiries Database Schema
-- Target database: teeszone_product_enquiries
-- Compatible with MySQL 5.7+ / 8.0+ and MariaDB 10.2+
-- Safe to run on existing databases (uses IF NOT EXISTS).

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
  CONSTRAINT `fk_pe_note_enquiry`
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

CREATE TABLE IF NOT EXISTS `api_rate_limits` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `scope` VARCHAR(60) NOT NULL,
  `ip_hash` CHAR(64) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_rate_scope_ip_time` (`scope`, `ip_hash`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
