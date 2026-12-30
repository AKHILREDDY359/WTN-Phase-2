USE hms_record_db;

CREATE TABLE IF NOT EXISTS medical_records (
    id VARCHAR(32) PRIMARY KEY,
    rx_id VARCHAR(32) NOT NULL,
    appointment_id VARCHAR(32),
    patient_id VARCHAR(32) NOT NULL,
    patient_name VARCHAR(120) NOT NULL,
    doctor_id VARCHAR(32) NOT NULL,
    doctor_name VARCHAR(120) NOT NULL,
    department VARCHAR(100) NOT NULL,
    record_date VARCHAR(20) NOT NULL,
    diagnosis VARCHAR(255) NOT NULL,
    vital_bp VARCHAR(40),
    vital_temp VARCHAR(40),
    vital_pulse VARCHAR(40),
    vital_spo2 VARCHAR(40),
    notes TEXT,
    follow_up_date VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS prescribed_medications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    record_id VARCHAR(32) NOT NULL,
    name VARCHAR(140) NOT NULL,
    dosage VARCHAR(80),
    frequency VARCHAR(80),
    duration VARCHAR(80),
    CONSTRAINT fk_med_record FOREIGN KEY (record_id) REFERENCES medical_records(id) ON DELETE CASCADE
);

INSERT INTO medical_records (id, rx_id, appointment_id, patient_id, patient_name, doctor_id, doctor_name, department, record_date, diagnosis, vital_bp, vital_temp, vital_pulse, vital_spo2, notes, follow_up_date) VALUES
('EMR-301', 'RX-201', 'APT-403', 'PAT-201', 'Ananya Rao', 'DOC-106', 'Dr. Rohan Iyer', 'General Medicine', '2026-12-18', 'Acute Viral Pharyngitis', '118/76 mmHg', '99.8 °F', '78 bpm', '99%', 'Adequate hydration, warm saline gargles twice daily. Rest for 3 days. Review if fever persists past 72 hours.', '2026-12-28'),
('EMR-302', 'RX-202', 'APT-402', 'PAT-202', 'Karthik Reddy', 'DOC-102', 'Dr. Arjun Deshmukh', 'Neurology', '2026-12-20', 'Episodic Migraine without Aura', '124/82 mmHg', '98.4 °F', '72 bpm', '98%', 'Maintain a sleep & trigger diary. Limit screen glare late evenings. Brain MRI not indicated at this stage.', '2027-01-10')
ON DUPLICATE KEY UPDATE diagnosis = VALUES(diagnosis);

INSERT INTO prescribed_medications (record_id, name, dosage, frequency, duration) VALUES
('EMR-301', 'Paracetamol 500mg', '1 tablet', 'TID (After food)', '3 days'),
('EMR-301', 'Cetirizine 10mg', '1 tablet', 'OD (Night)', '5 days'),
('EMR-301', 'Vitamin C 500mg', '1 chewable', 'OD (Morning)', '7 days'),
('EMR-302', 'Sumatriptan 50mg', '1 tablet', 'SOS (At onset)', 'Max 2/week'),
('EMR-302', 'Propranolol 20mg', '1 tablet', 'BD', '14 days');
