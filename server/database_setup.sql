-- Database Setup SQL Script

-- Create Database
CREATE DATABASE IF NOT EXISTS workflow_metrics;
USE workflow_metrics;

-- ============================================
-- Table: users
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('manager', 'user') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for users table
-- Note: Indexes are usually created with CREATE TABLE or ALTER TABLE in MySQL to avoid errors if they exist, 
-- but here we use simple CREATE INDEX. If running multiple times, this might fail if index exists.
-- Adding rudimentary checks or just ignoring errors for indexes in the script logic would be better.
-- For simplicity, keeping as is, but users should be aware.

-- CREATE INDEX idx_email ON users(email); -- Already unique
-- CREATE INDEX idx_role ON users(role); 

-- ============================================
-- Table: tasks
-- ============================================
CREATE TABLE IF NOT EXISTS tasks (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  assigned_to INT,
  status ENUM('pending', 'in_progress', 'completed', 'delayed') NOT NULL DEFAULT 'pending',
  priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
  start_time TIMESTAMP NULL,
  end_time TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL
);

-- ============================================
-- Table: workflow_metrics
-- ============================================
CREATE TABLE IF NOT EXISTS workflow_metrics (
  id INT PRIMARY KEY AUTO_INCREMENT,
  task_id INT UNIQUE,
  completion_rate DECIMAL(5,2),
  efficiency_score DECIMAL(5,2),
  delay_time INT DEFAULT 0,
  calculated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE
);

-- ============================================
-- Table: activity_logs
-- ============================================
CREATE TABLE IF NOT EXISTS activity_logs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  action VARCHAR(255) NOT NULL,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- ============================================
-- Sample Data (Only insert if empty? Or just insert)
-- To safe-guard against duplicates, we can use INSERT IGNORE or replace
-- ============================================

INSERT IGNORE INTO users (id, name, email, password, role) VALUES
(1, 'John Manager', 'manager@example.com', '$2b$10$YourHashedPasswordHere', 'manager'),
(2, 'Alice Smith', 'alice@example.com', '$2b$10$YourHashedPasswordHere', 'user'),
(3, 'Bob Johnson', 'bob@example.com', '$2b$10$YourHashedPasswordHere', 'user');

INSERT IGNORE INTO tasks (id, title, description, assigned_to, status, priority, start_time) VALUES
(1, 'Design Homepage', 'Create mockups for landing page redesign', 2, 'in_progress', 'high', NOW()),
(2, 'Setup Database', 'Configure MySQL and create all tables', 3, 'completed', 'high', '2026-02-10 10:00:00'),
(3, 'Write API Documentation', 'Document all REST endpoints with examples', 2, 'pending', 'medium', NULL),
(4, 'Implement User Authentication', 'Add JWT-based auth to all protected routes', 3, 'in_progress', 'high', '2026-02-11 09:00:00'),
(5, 'Create Unit Tests', 'Write tests for all controller functions', 2, 'pending', 'low', NULL);

INSERT IGNORE INTO workflow_metrics (task_id, completion_rate, efficiency_score, delay_time) VALUES
(2, 100.00, 95.50, 0),
(1, 60.00, 88.00, 2),
(4, 40.00, 75.00, 4);

INSERT IGNORE INTO activity_logs (id, user_id, action) VALUES
(1, 1, 'user_login'),
(2, 2, 'created_task'),
(3, 3, 'completed_task'),
(4, 2, 'updated_task_status');
