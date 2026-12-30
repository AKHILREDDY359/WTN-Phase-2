# Database Scripts

MySQL schema and seed scripts for the six stateful Hospital Management System microservices.

## Scripts

1. `01_create_databases.sql` — Creates all six isolated schemas (`hms_auth_db`, `hms_patient_db`, `hms_doctor_db`, `hms_appointment_db`, `hms_record_db`, `hms_billing_db`).
2. `02_hms_auth_db.sql` — `users` table (demo accounts with BCrypt hashes are seeded automatically by `AuthService` on first startup).
3. `03_hms_patient_db.sql` — `patients` table and seed records.
4. `04_hms_doctor_db.sql` — `departments` and `doctors` tables with seed records.
5. `05_hms_appointment_db.sql` — `appointments` table and seed records.
6. `06_hms_record_db.sql` — `medical_records` and `prescribed_medications` tables with seed records.
7. `07_hms_billing_db.sql` — `invoices` and `invoice_items` tables with seed records.
8. `08_verify_all.sql` — Row-count verification query across all schemas.

## Apply All Scripts

```bash
for f in 01_create_databases.sql 02_hms_auth_db.sql 03_hms_patient_db.sql 04_hms_doctor_db.sql 05_hms_appointment_db.sql 06_hms_record_db.sql 07_hms_billing_db.sql 08_verify_all.sql; do
  mysql -u root -p < "$f"
done
```
