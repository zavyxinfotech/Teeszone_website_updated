-- TeesZone School Uniform Enquiries & Admin Schema
-- Compatible with MySQL 5.7+ / 8.0+ and MariaDB 10.2+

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

CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `last_login_at` TIMESTAMP NULL DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_admin_email` (`email`)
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

CREATE TABLE IF NOT EXISTS `api_rate_limits` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `scope` VARCHAR(40) NOT NULL,
  `ip_hash` CHAR(64) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_rate_scope_ip_time` (`scope`, `ip_hash`, `created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
