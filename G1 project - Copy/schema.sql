-- G1 INTERNS WORKFORCE MANAGEMENT PLATFORM DATABASE SCHEMA
CREATE DATABASE IF NOT EXISTS `g1_workforce_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `g1_workforce_db`;

-- 1. USERS & ACCOUNTS TABLE
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` VARCHAR(50) UNIQUE NOT NULL,
  `full_name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(150) UNIQUE NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `role` VARCHAR(100) DEFAULT 'System Administrator',
  `department` VARCHAR(100) DEFAULT 'Executive Operations',
  `company_name` VARCHAR(150) DEFAULT 'G1 INTERNS',
  `phone` VARCHAR(50) DEFAULT '+91 98765 43210',
  `profile_photo` LONGTEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert default admin user credentials
INSERT INTO `users` (`user_id`, `full_name`, `email`, `password`, `role`, `department`, `company_name`)
VALUES 
('USR-001', 'Pradip Wavre', 'pradipwavre2008@gamil.com', 'ZCOER@6969', 'System Administrator', 'Executive Operations', 'G1 INTERNS'),
('USR-002', 'Pradip Wavre', 'pradipwavre2008@gmail.com', 'ZCOER@6969', 'System Administrator', 'Executive Operations', 'G1 INTERNS')
ON DUPLICATE KEY UPDATE `password`='ZCOER@6969';

-- 2. EMPLOYEES TABLE
CREATE TABLE IF NOT EXISTS `employees` (
  `id` VARCHAR(50) PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(50) DEFAULT '+91 98765 43210',
  `role` VARCHAR(100) NOT NULL,
  `department` VARCHAR(100) NOT NULL,
  `status` VARCHAR(50) DEFAULT 'Active',
  `hourly_rate` DECIMAL(10,2) DEFAULT 500.00,
  `joining_date` DATE DEFAULT NULL,
  `assigned_project` VARCHAR(150) DEFAULT 'Unassigned',
  `avatar_bg` VARCHAR(50) DEFAULT '#06b6d4',
  `avatar_url` LONGTEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. PROJECTS TABLE
CREATE TABLE IF NOT EXISTS `projects` (
  `id` VARCHAR(50) PRIMARY KEY,
  `name` VARCHAR(200) NOT NULL,
  `site_location` VARCHAR(255) NOT NULL,
  `category` VARCHAR(100) DEFAULT 'Infrastructure',
  `status` VARCHAR(50) DEFAULT 'In Progress',
  `progress` INT DEFAULT 0,
  `total_budget` DECIMAL(15,2) DEFAULT 50000000.00,
  `budget_spent` DECIMAL(15,2) DEFAULT 0.00,
  `lead_engineer` VARCHAR(150) DEFAULT 'Site Supervisor',
  `department` VARCHAR(100) DEFAULT 'Engineering',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. ATTENDANCE LOGS TABLE
CREATE TABLE IF NOT EXISTS `attendance_logs` (
  `id` VARCHAR(50) PRIMARY KEY,
  `emp_id` VARCHAR(50) NOT NULL,
  `emp_name` VARCHAR(150) NOT NULL,
  `date` DATE NOT NULL,
  `check_in` VARCHAR(20) NOT NULL,
  `check_out` VARCHAR(20) NOT NULL,
  `total_hours` DECIMAL(5,2) DEFAULT 8.00,
  `status` VARCHAR(50) DEFAULT 'Unpaid',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. SYSTEM AUDIT LOGS TABLE
CREATE TABLE IF NOT EXISTS `system_logs` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `log_id` VARCHAR(50) UNIQUE NOT NULL,
  `timestamp` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `category` VARCHAR(100) NOT NULL,
  `action` VARCHAR(100) NOT NULL,
  `description` TEXT NOT NULL,
  `user_name` VARCHAR(150) DEFAULT 'Pradip Wavre'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `system_logs` (`log_id`, `category`, `action`, `description`, `user_name`)
VALUES ('LOG-101', 'System', 'Database Initialization', 'MySQL Database g1_workforce_db initialized with default credentials for Pradip Wavre.', 'Pradip Wavre')
ON DUPLICATE KEY UPDATE `log_id`=`log_id`;

-- 6. SETTINGS TABLE
CREATE TABLE IF NOT EXISTS `settings` (
  `setting_key` VARCHAR(100) PRIMARY KEY,
  `setting_value` TEXT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `settings` (`setting_key`, `setting_value`) VALUES
('company_name', 'G1 INTERNS'),
('currency', 'INR ₹'),
('currency_symbol', '₹'),
('theme', 'dark'),
('clock_format', '24')
ON DUPLICATE KEY UPDATE `setting_value`=VALUES(`setting_value`);
