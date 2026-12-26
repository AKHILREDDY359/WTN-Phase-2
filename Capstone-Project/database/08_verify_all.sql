-- Quick verification query across all MedCore HMS databases

SELECT 'hms_auth_db.users' AS table_name, COUNT(*) AS row_count FROM hms_auth_db.users
UNION ALL
SELECT 'hms_patient_db.patients', COUNT(*) FROM hms_patient_db.patients
UNION ALL
SELECT 'hms_doctor_db.departments', COUNT(*) FROM hms_doctor_db.departments
UNION ALL
SELECT 'hms_doctor_db.doctors', COUNT(*) FROM hms_doctor_db.doctors
UNION ALL
SELECT 'hms_appointment_db.appointments', COUNT(*) FROM hms_appointment_db.appointments
UNION ALL
SELECT 'hms_record_db.medical_records', COUNT(*) FROM hms_record_db.medical_records
UNION ALL
SELECT 'hms_billing_db.invoices', COUNT(*) FROM hms_billing_db.invoices;
