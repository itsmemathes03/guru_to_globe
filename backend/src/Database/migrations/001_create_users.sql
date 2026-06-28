-- Migration 001: Core users & identity tables
-- Module A — Identity & Professional Profile

CREATE TABLE IF NOT EXISTS `roles` (
    `id` CHAR(36) PRIMARY KEY,
    `name` VARCHAR(50) NOT NULL UNIQUE,
    `permissions` JSON,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `users` (
    `id` CHAR(36) PRIMARY KEY,
    `username` VARCHAR(100) NOT NULL UNIQUE,
    `email` VARCHAR(255) NOT NULL UNIQUE,
    `password_hash` VARCHAR(255) NOT NULL,
    `full_name` VARCHAR(255) NOT NULL,
    `profile_photo_url` VARCHAR(500) DEFAULT NULL,
    `gender` ENUM('male','female','other','prefer_not_to_say') DEFAULT NULL,
    `date_of_birth` DATE DEFAULT NULL,
    `country` VARCHAR(100) DEFAULT NULL,
    `state` VARCHAR(100) DEFAULT NULL,
    `city` VARCHAR(100) DEFAULT NULL,
    `nationality` VARCHAR(100) DEFAULT NULL,
    `languages` JSON DEFAULT NULL,
    `mobile` VARCHAR(50) DEFAULT NULL,
    `linkedin_url` VARCHAR(500) DEFAULT NULL,
    `personal_website` VARCHAR(500) DEFAULT NULL,
    `social_links` JSON DEFAULT NULL,
    `bio` TEXT DEFAULT NULL,
    `visibility` ENUM('private','published') NOT NULL DEFAULT 'private',
    `status` ENUM('active','suspended','pending') NOT NULL DEFAULT 'pending',
    `joined_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `last_login_at` TIMESTAMP NULL DEFAULT NULL,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_users_email` (`email`),
    INDEX `idx_users_username` (`username`),
    INDEX `idx_users_country_state` (`country`, `state`),
    INDEX `idx_users_visibility` (`visibility`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `user_roles` (
    `user_id` CHAR(36) NOT NULL,
    `role_id` CHAR(36) NOT NULL,
    `assigned_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (`user_id`, `role_id`),
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`role_id`) REFERENCES `roles`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `refresh_tokens` (
    `id` CHAR(36) PRIMARY KEY,
    `user_id` CHAR(36) NOT NULL,
    `token_jti` VARCHAR(255) NOT NULL UNIQUE,
    `expires_at` TIMESTAMP NOT NULL,
    `revoked` TINYINT(1) DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_refresh_tokens_user` (`user_id`),
    INDEX `idx_refresh_tokens_jti` (`token_jti`),
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `professional_info` (
    `id` CHAR(36) PRIMARY KEY,
    `user_id` CHAR(36) NOT NULL UNIQUE,
    `designation` VARCHAR(255) NOT NULL,
    `institution` VARCHAR(255) NOT NULL,
    `department` VARCHAR(255) DEFAULT NULL,
    `total_teaching_experience` INT DEFAULT 0,
    `industry_experience` INT DEFAULT 0,
    `areas_of_expertise` JSON DEFAULT NULL,
    `subjects_taught` JSON DEFAULT NULL,
    `grades_levels` JSON DEFAULT NULL,
    `employment_status` ENUM('full_time','part_time','contract','retired') DEFAULT 'full_time',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `educational_qualifications` (
    `id` CHAR(36) PRIMARY KEY,
    `user_id` CHAR(36) NOT NULL,
    `degree` VARCHAR(255) NOT NULL,
    `specialization` VARCHAR(255) NOT NULL,
    `institution` VARCHAR(255) NOT NULL,
    `university` VARCHAR(255) NOT NULL,
    `year_of_completion` INT NOT NULL,
    `grade` VARCHAR(50) DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
    INDEX `idx_qualifications_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `teaching_methodologies` (
    `id` CHAR(36) PRIMARY KEY,
    `user_id` CHAR(36) NOT NULL UNIQUE,
    `teaching_philosophy` TEXT DEFAULT NULL,
    `methodologies_used` JSON DEFAULT NULL,
    `digital_tools` JSON DEFAULT NULL,
    `ai_tools` JSON DEFAULT NULL,
    `lms_platforms` JSON DEFAULT NULL,
    `online_teaching_experience` TEXT DEFAULT NULL,
    `classroom_management_techniques` JSON DEFAULT NULL,
    `assessment_methods` JSON DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `research_publications` (
    `id` CHAR(36) PRIMARY KEY,
    `user_id` CHAR(36) NOT NULL,
    `title` VARCHAR(500) NOT NULL,
    `journal` VARCHAR(255) NOT NULL,
    `year` INT NOT NULL,
    `doi` VARCHAR(255) DEFAULT NULL,
    `research_area` VARCHAR(255) NOT NULL,
    `publication_url` VARCHAR(500) DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
    INDEX `idx_publications_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sponsored_projects` (
    `id` CHAR(36) PRIMARY KEY,
    `user_id` CHAR(36) NOT NULL,
    `title` VARCHAR(500) NOT NULL,
    `funding_agency` VARCHAR(255) NOT NULL,
    `amount` DECIMAL(15,2) DEFAULT NULL,
    `duration` VARCHAR(100) DEFAULT NULL,
    `role` VARCHAR(255) DEFAULT NULL,
    `description` TEXT DEFAULT NULL,
    `status` ENUM('ongoing','completed','applied') DEFAULT 'ongoing',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `certifications` (
    `id` CHAR(36) PRIMARY KEY,
    `user_id` CHAR(36) NOT NULL,
    `name` VARCHAR(255) NOT NULL,
    `issuer` VARCHAR(255) NOT NULL,
    `issue_date` DATE NOT NULL,
    `expiry_date` DATE DEFAULT NULL,
    `certificate_file_url` VARCHAR(500) DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
    INDEX `idx_certifications_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `awards` (
    `id` CHAR(36) PRIMARY KEY,
    `user_id` CHAR(36) NOT NULL,
    `name` VARCHAR(255) NOT NULL,
    `organization` VARCHAR(255) NOT NULL,
    `year` INT NOT NULL,
    `description` TEXT DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `professional_memberships` (
    `id` CHAR(36) PRIMARY KEY,
    `user_id` CHAR(36) NOT NULL,
    `org_name` VARCHAR(255) NOT NULL,
    `membership_no` VARCHAR(100) DEFAULT NULL,
    `type` VARCHAR(100) DEFAULT NULL,
    `validity` VARCHAR(100) DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `intro_videos` (
    `id` CHAR(36) PRIMARY KEY,
    `user_id` CHAR(36) NOT NULL UNIQUE,
    `youtube_url` VARCHAR(500) DEFAULT NULL,
    `vimeo_url` VARCHAR(500) DEFAULT NULL,
    `direct_upload_url` VARCHAR(500) DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
