USE hms_billing_db;

CREATE TABLE IF NOT EXISTS invoices (
    id VARCHAR(32) PRIMARY KEY,
    appointment_id VARCHAR(32),
    patient_id VARCHAR(32) NOT NULL,
    patient_name VARCHAR(120) NOT NULL,
    doctor_name VARCHAR(120) NOT NULL,
    department VARCHAR(100) NOT NULL,
    invoice_date VARCHAR(20) NOT NULL,
    total INT NOT NULL DEFAULT 0,
    status VARCHAR(24) NOT NULL,
    payment_method VARCHAR(32),
    paid_at VARCHAR(32)
);

CREATE TABLE IF NOT EXISTS invoice_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    invoice_id VARCHAR(32) NOT NULL,
    label VARCHAR(160) NOT NULL,
    amount INT NOT NULL,
    CONSTRAINT fk_item_invoice FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE CASCADE
);

INSERT INTO invoices (id, appointment_id, patient_id, patient_name, doctor_name, department, invoice_date, total, status, payment_method, paid_at) VALUES
('INV-801', 'APT-403', 'PAT-201', 'Ananya Rao', 'Dr. Rohan Iyer', 'General Medicine', '2026-12-18', 740, 'PAID', 'UPI', '2026-12-18 11:42'),
('INV-802', 'APT-402', 'PAT-202', 'Karthik Reddy', 'Dr. Arjun Deshmukh', 'Neurology', '2026-12-20', 1350, 'PENDING', NULL, NULL),
('INV-803', 'APT-401', 'PAT-201', 'Ananya Rao', 'Dr. Kavya Menon', 'Cardiology', '2026-12-26', 1450, 'PENDING', NULL, NULL)
ON DUPLICATE KEY UPDATE status = VALUES(status);

INSERT INTO invoice_items (invoice_id, label, amount) VALUES
('INV-801', 'OPD Consultation Fee', 500),
('INV-801', 'Pharmacy (RX-201)', 240),
('INV-802', 'Specialist Consultation', 900),
('INV-802', 'Neurological Screening', 450),
('INV-803', 'Cardiology Consultation', 850),
('INV-803', '12-Lead ECG', 600);
