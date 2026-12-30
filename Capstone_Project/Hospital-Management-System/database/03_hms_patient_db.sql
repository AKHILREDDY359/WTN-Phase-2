USE hms_patient_db;

CREATE TABLE IF NOT EXISTS patients (
    id VARCHAR(32) PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    phone VARCHAR(40),
    age INT,
    gender VARCHAR(32),
    blood_group VARCHAR(12),
    allergies VARCHAR(255),
    registered_date VARCHAR(20),
    last_visit VARCHAR(20),
    address VARCHAR(255)
);

INSERT INTO patients (id, name, email, phone, age, gender, blood_group, allergies, registered_date, last_visit, address) VALUES
('PAT-201', 'Ananya Rao', 'ananya.rao@mail.com', '+91 98480 11223', 29, 'Female', 'O+', 'Penicillin', '2026-10-14', '2026-12-18', 'Madhapur, Hyderabad'),
('PAT-202', 'Karthik Reddy', 'karthik.r@mail.com', '+91 99123 44556', 36, 'Male', 'B+', 'None', '2026-11-02', '2026-12-20', 'Indiranagar, Bengaluru'),
('PAT-203', 'Priya Sharma', 'priya.sharma@mail.com', '+91 97001 88990', 42, 'Female', 'A+', 'Sulfa drugs', '2026-11-22', '2026-12-12', 'Baner, Pune'),
('PAT-204', 'Siddharth Nair', 'sid.nair@mail.com', '+91 94440 77881', 24, 'Male', 'AB+', 'Dust mites', '2026-12-01', '2026-12-21', 'Adyar, Chennai')
ON DUPLICATE KEY UPDATE name = VALUES(name);
