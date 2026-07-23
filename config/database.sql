-- SiteForge Workforce Manager Database Schema

CREATE DATABASE IF NOT EXISTS `siteforge_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `siteforge_db`;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `full_name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(120) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` VARCHAR(50) NOT NULL DEFAULT 'Construction Manager',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Projects Table
CREATE TABLE IF NOT EXISTS `projects` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `location` VARCHAR(200) NOT NULL,
  `progress` INT NOT NULL DEFAULT 0,
  `color` VARCHAR(20) DEFAULT '#207f5c',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Workers Table
CREATE TABLE IF NOT EXISTS `workers` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(30) NOT NULL,
  `project_name` VARCHAR(150) NOT NULL,
  `joined` DATE NOT NULL,
  `wage` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `leaves` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Attendance Table
CREATE TABLE IF NOT EXISTS `attendance` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `worker_id` INT NOT NULL,
  `date_str` VARCHAR(20) NOT NULL, -- Format: YYYY-MM-DD
  `status` ENUM('present', 'leave', 'absent') NOT NULL DEFAULT 'present',
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY `unique_worker_date` (`worker_id`, `date_str`),
  FOREIGN KEY (`worker_id`) REFERENCES `workers`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed Projects
INSERT IGNORE INTO `projects` (`id`, `name`, `location`, `progress`, `color`) VALUES
(1, 'Skyline Residences', 'Sector 62, Noida', 72, '#207f5c'),
(2, 'Metro Station East', 'Phase 2, Gurugram', 48, '#d58b22'),
(3, 'Riverfront Plaza', 'Sabarmati, Ahmedabad', 86, '#4278a9');

-- Seed Workers
INSERT IGNORE INTO `workers` (`id`, `name`, `phone`, `project_name`, `joined`, `wage`, `leaves`) VALUES
(1, 'Ramesh Kumar', '98765 43210', 'Skyline Residences', '2025-10-14', 950.00, 1),
(2, 'Sanjay Patel', '98111 56782', 'Metro Station East', '2025-12-03', 1050.00, 2),
(3, 'Mahesh Yadav', '99220 61487', 'Skyline Residences', '2026-01-18', 900.00, 0),
(4, 'Imran Shaikh', '97654 30965', 'Riverfront Plaza', '2026-02-08', 1100.00, 1);
