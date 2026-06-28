-- Migration 003: Learning tables — Module C

CREATE TABLE IF NOT EXISTS `resources` (
    `id` CHAR(36) PRIMARY KEY,
    `owner_id` CHAR(36) NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `description` TEXT DEFAULT NULL,
    `file_url` VARCHAR(500) NOT NULL,
    `thumbnail_url` VARCHAR(500) DEFAULT NULL,
    `type` ENUM('ppt','pdf','worksheet','video','doc') NOT NULL,
    `subject` VARCHAR(100) DEFAULT NULL,
    `grade_level` VARCHAR(50) DEFAULT NULL,
    `tags` JSON DEFAULT NULL,
    `downloads_count` INT DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_resources_owner` (`owner_id`),
    INDEX `idx_resources_subject` (`subject`),
    INDEX `idx_resources_type` (`type`),
    FULLTEXT INDEX `ft_resources_search` (`title`, `description`),
    FOREIGN KEY (`owner_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `lesson_plans` (
    `id` CHAR(36) PRIMARY KEY,
    `owner_id` CHAR(36) NOT NULL,
    `title` VARCHAR(255) NOT NULL,
    `subject` VARCHAR(100) DEFAULT NULL,
    `grade_level` VARCHAR(50) DEFAULT NULL,
    `curriculum_mappings` JSON DEFAULT NULL,
    `body` TEXT NOT NULL,
    `status` ENUM('draft','published') NOT NULL DEFAULT 'draft',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_lesson_plans_owner` (`owner_id`),
    INDEX `idx_lesson_plans_subject` (`subject`),
    FOREIGN KEY (`owner_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `events` (
    `id` CHAR(36) PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `type` ENUM('webinar','workshop','conference') NOT NULL,
    `description` TEXT DEFAULT NULL,
    `starts_at` DATETIME NOT NULL,
    `ends_at` DATETIME NOT NULL,
    `recording_url` VARCHAR(500) DEFAULT NULL,
    `host_id` CHAR(36) NOT NULL,
    `capacity` INT DEFAULT 0,
    `registered_count` INT DEFAULT 0,
    `certificate_template_id` CHAR(36) DEFAULT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX `idx_events_host` (`host_id`),
    INDEX `idx_events_starts_at` (`starts_at`),
    FOREIGN KEY (`host_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `event_registrations` (
    `event_id` CHAR(36) NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `registered_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `attended` TINYINT(1) DEFAULT 0,
    `certificate_issued_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`event_id`, `user_id`),
    FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `certificate_templates` (
    `id` CHAR(36) PRIMARY KEY,
    `name` VARCHAR(255) NOT NULL,
    `body_html` TEXT NOT NULL,
    `orientation` ENUM('landscape','portrait') NOT NULL DEFAULT 'landscape',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pd_courses` (
    `id` CHAR(36) PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `description` TEXT DEFAULT NULL,
    `provider` VARCHAR(255) DEFAULT NULL,
    `duration_hours` INT DEFAULT 0,
    `tags` JSON DEFAULT NULL,
    `enrolled_count` INT DEFAULT 0,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `pd_enrollments` (
    `course_id` CHAR(36) NOT NULL,
    `user_id` CHAR(36) NOT NULL,
    `status` ENUM('enrolled','in_progress','completed') NOT NULL DEFAULT 'enrolled',
    `completed_at` TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (`course_id`, `user_id`),
    FOREIGN KEY (`course_id`) REFERENCES `pd_courses`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `kb_articles` (
    `id` CHAR(36) PRIMARY KEY,
    `title` VARCHAR(255) NOT NULL,
    `body` TEXT NOT NULL,
    `category` VARCHAR(100) NOT NULL,
    `tags` JSON DEFAULT NULL,
    `published_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FULLTEXT INDEX `ft_kb_search` (`title`, `body`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
