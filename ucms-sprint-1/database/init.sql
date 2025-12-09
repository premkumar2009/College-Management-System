-- UCMS Database Initialization Script
-- Creates initial database structure and sample data

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS ucmsdb;
USE ucmsdb;

-- Create tables
CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    role ENUM('ADMIN', 'DIRECTOR', 'PRINCIPAL', 'VP', 'HOD', 'FACULTY', 'STUDENT') NOT NULL,
    department VARCHAR(100),
    employee_id VARCHAR(20),
    student_id VARCHAR(20),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS kpis (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    academic_year VARCHAR(10) NOT NULL,
    semester VARCHAR(10) NOT NULL,
    teaching_hours INT NOT NULL DEFAULT 0,
    research_publications INT NOT NULL DEFAULT 0,
    mentoring_activities INT NOT NULL DEFAULT 0,
    admin_duties INT NOT NULL DEFAULT 0,
    lab_work_hours INT NOT NULL DEFAULT 0,
    fdp_workshops INT NOT NULL DEFAULT 0,
    total_score DOUBLE NOT NULL DEFAULT 0,
    status ENUM('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'PENDING',
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_at TIMESTAMP NULL,
    review_comments TEXT,
    reviewed_by VARCHAR(100),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS training_materials (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    file_url VARCHAR(500) NOT NULL,
    file_name VARCHAR(200) NOT NULL,
    file_size BIGINT NOT NULL,
    category ENUM('AI', 'CODING', 'FDP', 'SPTL', 'NPTEL') NOT NULL,
    uploaded_by VARCHAR(100) NOT NULL,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    download_count INT DEFAULT 0
);

-- Create indexes
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_department ON users(department);
CREATE INDEX idx_kpis_user_id ON kpis(user_id);
CREATE INDEX idx_kpis_status ON kpis(status);
CREATE INDEX idx_kpis_academic_year ON kpis(academic_year);
CREATE INDEX idx_materials_category ON training_materials(category);
CREATE INDEX idx_materials_active ON training_materials(is_active);

-- Insert sample users
INSERT INTO users (username, email, password, first_name, last_name, role, department, employee_id, student_id) VALUES
('admin', 'admin@ucms.edu', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iOEcalwu', 'System', 'Administrator', 'ADMIN', 'IT', 'EMP001', NULL),
('director', 'director@ucms.edu', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iOEcalwu', 'John', 'Director', 'DIRECTOR', 'Management', 'EMP002', NULL),
('principal', 'principal@ucms.edu', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iOEcalwu', 'Sarah', 'Principal', 'PRINCIPAL', 'Admin', 'EMP003', NULL),
('hod_cse', 'hod.cse@ucms.edu', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iOEcalwu', 'Michael', 'HOD', 'HOD', 'Computer Science', 'EMP004', NULL),
('faculty1', 'faculty1@ucms.edu', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iOEcalwu', 'Robert', 'Smith', 'FACULTY', 'Computer Science', 'EMP005', NULL),
('faculty2', 'faculty2@ucms.edu', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iOEcalwu', 'Emily', 'Johnson', 'FACULTY', 'Electronics', 'EMP006', NULL),
('student1', 'student1@ucms.edu', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iOEcalwu', 'Alice', 'Brown', 'STUDENT', 'Computer Science', NULL, 'STU001'),
('student2', 'student2@ucms.edu', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iOEcalwu', 'Bob', 'Davis', 'STUDENT', 'Electronics', NULL, 'STU002');

-- Insert sample KPIs
INSERT INTO kpis (user_id, academic_year, semester, teaching_hours, research_publications, mentoring_activities, admin_duties, lab_work_hours, fdp_workshops, total_score, status) VALUES
(5, '2024-25', '1', 120, 3, 8, 5, 40, 2, 234.0, 'APPROVED'),
(6, '2024-25', '1', 100, 2, 6, 3, 30, 1, 189.0, 'PENDING'),
(5, '2023-24', '2', 110, 2, 7, 4, 35, 1, 204.5, 'APPROVED');

-- Insert sample training materials
INSERT INTO training_materials (title, description, file_url, file_name, file_size, category, uploaded_by) VALUES
('Introduction to Machine Learning', 'Comprehensive guide to ML fundamentals', 'https://storage.example.com/ml-intro.pdf', 'ml-intro.pdf', 5242880, 'AI', 'admin'),
('Java Programming Best Practices', 'Advanced Java programming techniques', 'https://storage.example.com/java-best-practices.pdf', 'java-best-practices.pdf', 3145728, 'CODING', 'faculty1'),
('Faculty Development Workshop', 'Materials from the recent FDP workshop', 'https://storage.example.com/fdp-workshop.pdf', 'fdp-workshop.pdf', 20971520, 'FDP', 'hod_cse'),
('NPTEL Database Systems', 'NPTEL course materials on database systems', 'https://storage.example.com/nptel-db.pdf', 'nptel-db.pdf', 10485760, 'NPTEL', 'admin');

-- Grant permissions
GRANT ALL PRIVILEGES ON ucmsdb.* TO 'ucmsuser'@'%';
FLUSH PRIVILEGES;

-- Display success message
SELECT 'UCMS Database initialized successfully!' AS Status;