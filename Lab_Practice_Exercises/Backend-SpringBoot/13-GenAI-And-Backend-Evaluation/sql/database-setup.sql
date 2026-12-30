-- Backend Mini Project: Database Setup Script

CREATE DATABASE IF NOT EXISTS mini_student_db;
CREATE DATABASE IF NOT EXISTS mini_course_db;
CREATE DATABASE IF NOT EXISTS mini_marks_db;

-- Student Service DB
USE mini_student_db;
CREATE TABLE IF NOT EXISTS students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL,
    department VARCHAR(50),
    email VARCHAR(120) NOT NULL
);

-- Course Service DB
USE mini_course_db;
CREATE TABLE IF NOT EXISTS courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL,
    credits INT NOT NULL
);

-- Marks Service DB
USE mini_marks_db;
CREATE TABLE IF NOT EXISTS marks (
    marks_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    score DOUBLE NOT NULL
);
