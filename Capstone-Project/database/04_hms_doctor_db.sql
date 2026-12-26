USE hms_doctor_db;

CREATE TABLE IF NOT EXISTS departments (
    id VARCHAR(32) PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    wing VARCHAR(100),
    head_doctor VARCHAR(120),
    doctors_count INT DEFAULT 1,
    active_beds INT DEFAULT 10,
    description TEXT,
    status VARCHAR(24) NOT NULL DEFAULT 'ACTIVE'
);

CREATE TABLE IF NOT EXISTS doctors (
    id VARCHAR(32) PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    department VARCHAR(100) NOT NULL,
    specialization VARCHAR(140) NOT NULL,
    qualification VARCHAR(140),
    experience_years INT DEFAULT 1,
    consultation_fee INT NOT NULL DEFAULT 500,
    rating DOUBLE DEFAULT 4.5,
    room VARCHAR(40),
    days_csv VARCHAR(120),
    slots_csv VARCHAR(255),
    available BOOLEAN NOT NULL DEFAULT TRUE
);

INSERT INTO departments (id, name, wing, head_doctor, doctors_count, active_beds, description, status) VALUES
('DEPT-01', 'Cardiology', 'Block A · Floor 3', 'Dr. Kavya Menon', 6, 24, 'Non-invasive diagnostics, echocardiography, and preventive cardiac care.', 'ACTIVE'),
('DEPT-02', 'Neurology', 'Block B · Floor 2', 'Dr. Arjun Deshmukh', 5, 18, 'Stroke unit, headache clinics, EEG monitoring, and neuro-rehabilitation.', 'ACTIVE'),
('DEPT-03', 'Orthopedics', 'Block A · Floor 1', 'Dr. Vikram Kulkarni', 4, 20, 'Joint replacement, sports injury rehabilitation, and trauma care.', 'ACTIVE'),
('DEPT-04', 'Pediatrics', 'Block C · Floor 2', 'Dr. Meera Krishnan', 5, 16, 'Neonatal wellness, immunizations, and comprehensive child healthcare.', 'ACTIVE'),
('DEPT-05', 'Dermatology', 'Block C · Floor 1', 'Dr. Neha Kapoor', 3, 8, 'Clinical dermatology, allergy screening, and outpatient procedures.', 'ACTIVE'),
('DEPT-06', 'General Medicine', 'Block B · Floor 1', 'Dr. Rohan Iyer', 7, 30, 'Primary consultations, chronic disease management, and health checkups.', 'ACTIVE')
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO doctors (id, name, email, department, specialization, qualification, experience_years, consultation_fee, rating, room, days_csv, slots_csv, available) VALUES
('DOC-101', 'Dr. Kavya Menon', 'kavya.menon@medcore.health', 'Cardiology', 'Interventional Cardiologist', 'MD, DM (Cardiology)', 12, 850, 4.9, 'A-304', 'Mon,Tue,Wed,Fri', '09:30,10:30,11:30,14:30,16:00', TRUE),
('DOC-102', 'Dr. Arjun Deshmukh', 'arjun.d@medcore.health', 'Neurology', 'Clinical Neurologist', 'MD, DM (Neurology)', 10, 900, 4.8, 'B-208', 'Mon,Wed,Thu,Sat', '10:00,11:00,15:00,16:30', TRUE),
('DOC-103', 'Dr. Vikram Kulkarni', 'vikram.k@medcore.health', 'Orthopedics', 'Sports & Joint Specialist', 'MS (Orthopedics)', 9, 700, 4.7, 'A-112', 'Tue,Thu,Fri', '09:00,10:30,14:00,15:30', TRUE),
('DOC-104', 'Dr. Meera Krishnan', 'meera.k@medcore.health', 'Pediatrics', 'Senior Pediatrician', 'MD (Pediatrics)', 14, 650, 4.9, 'C-201', 'Mon,Tue,Wed,Thu,Fri', '09:00,10:00,11:30,16:00,17:00', TRUE),
('DOC-105', 'Dr. Neha Kapoor', 'neha.kapoor@medcore.health', 'Dermatology', 'Clinical Dermatologist', 'MD (DVL)', 7, 600, 4.6, 'C-105', 'Wed,Thu,Fri,Sat', '11:00,12:00,15:00,16:30', FALSE),
('DOC-106', 'Dr. Rohan Iyer', 'rohan.iyer@medcore.health', 'General Medicine', 'Internal Medicine Physician', 'MD (General Medicine)', 11, 500, 4.8, 'B-104', 'Mon,Tue,Wed,Thu,Fri,Sat', '09:00,10:00,11:00,14:00,15:00,17:00', TRUE)
ON DUPLICATE KEY UPDATE name = VALUES(name);
