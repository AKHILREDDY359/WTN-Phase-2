USE hms_appointment_db;

CREATE TABLE IF NOT EXISTS appointments (
    id VARCHAR(32) PRIMARY KEY,
    patient_id VARCHAR(32) NOT NULL,
    patient_name VARCHAR(120) NOT NULL,
    doctor_id VARCHAR(32) NOT NULL,
    doctor_name VARCHAR(120) NOT NULL,
    department VARCHAR(100) NOT NULL,
    appointment_date VARCHAR(20) NOT NULL,
    slot VARCHAR(20) NOT NULL,
    reason VARCHAR(500) NOT NULL,
    status VARCHAR(24) NOT NULL,
    fee INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO appointments (id, patient_id, patient_name, doctor_id, doctor_name, department, appointment_date, slot, reason, status, fee) VALUES
('APT-401', 'PAT-201', 'Ananya Rao', 'DOC-101', 'Dr. Kavya Menon', 'Cardiology', '2026-12-26', '10:30', 'Follow-up ECG & blood pressure review', 'CONFIRMED', 850),
('APT-402', 'PAT-202', 'Karthik Reddy', 'DOC-102', 'Dr. Arjun Deshmukh', 'Neurology', '2026-12-20', '15:00', 'Recurring migraine evaluation', 'COMPLETED', 900),
('APT-403', 'PAT-201', 'Ananya Rao', 'DOC-106', 'Dr. Rohan Iyer', 'General Medicine', '2026-12-18', '11:00', 'Seasonal fever and fatigue', 'COMPLETED', 500),
('APT-404', 'PAT-203', 'Priya Sharma', 'DOC-103', 'Dr. Vikram Kulkarni', 'Orthopedics', '2026-12-27', '14:00', 'Right knee stiffness post-jogging', 'PENDING', 700),
('APT-405', 'PAT-204', 'Siddharth Nair', 'DOC-104', 'Dr. Meera Krishnan', 'Pediatrics', '2026-12-21', '16:00', 'Annual wellness certificate', 'CANCELLED', 650)
ON DUPLICATE KEY UPDATE status = VALUES(status);
