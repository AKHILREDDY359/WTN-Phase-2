# 02 — Database Design

MedCore uses **MySQL 8**. Each backend service has its **own separate database** so one service cannot directly break another service's tables.

All SQL files are in [`Capstone_Project/Hospital-Management-System/database/`](../database/).

---

## Databases & Tables

| Script | Database | Table(s) | Sample Rows Included |
| --- | --- | --- | --- |
| `01_create_databases.sql` | All 6 databases | — | Creates empty databases |
| `02_hms_auth_db.sql` | `hms_auth_db` | `users` | 3 demo users added when `auth-service` starts |
| `03_hms_patient_db.sql` | `hms_patient_db` | `patients` | 4 patients (`PAT-201`–`PAT-204`) |
| `04_hms_doctor_db.sql` | `hms_doctor_db` | `departments`, `doctors` | 6 departments, 6 doctors (`DOC-101`–`DOC-106`) |
| `05_hms_appointment_db.sql` | `hms_appointment_db` | `appointments` | 5 appointments (`APT-401`–`APT-405`) |
| `06_hms_record_db.sql` | `hms_record_db` | `medical_records`, `prescribed_medications` | 2 records (`EMR-301`, `EMR-302`), 5 medicines |
| `07_hms_billing_db.sql` | `hms_billing_db` | `invoices`, `invoice_items` | 3 invoices (`INV-801`–`INV-803`), 6 items |
| `08_verify_all.sql` | Check script | All main tables | Prints row count for every table |

`notification-service` does not use a database — it keeps recent events in memory.

---

## What Each Table Stores

- **`users`** (`hms_auth_db`): `id`, `name`, `email` (unique), `password` (BCrypt hash), `role` (`PATIENT`/`DOCTOR`/`ADMIN`), `department`, `created_at`
- **`patients`** (`hms_patient_db`): `id`, `name`, `email` (unique), `phone`, `age`, `gender`, `blood_group`, `allergies`, `registered_date`, `last_visit`, `address`
- **`departments`** (`hms_doctor_db`): `id`, `name` (unique), `wing`, `head_doctor`, `doctors_count`, `active_beds`, `description`, `status`
- **`doctors`** (`hms_doctor_db`): `id`, `name`, `email` (unique), `department`, `specialization`, `qualification`, `experience_years`, `consultation_fee`, `rating`, `room`, `days_csv`, `slots_csv`, `available`
- **`appointments`** (`hms_appointment_db`): `id`, `patient_id`, `patient_name`, `doctor_id`, `doctor_name`, `department`, `appointment_date`, `slot`, `reason`, `status`, `fee`, `created_at`
- **`medical_records`** (`hms_record_db`): `id`, `rx_id`, `appointment_id`, `patient_id`, `patient_name`, `doctor_id`, `doctor_name`, `department`, `record_date`, `diagnosis`, `vital_bp`, `vital_temp`, `vital_pulse`, `vital_spo2`, `notes`, `follow_up_date`
- **`prescribed_medications`** (`hms_record_db`): `id`, `record_id` (linked to `medical_records.id`), `name`, `dosage`, `frequency`, `duration`
- **`invoices`** (`hms_billing_db`): `id`, `appointment_id`, `patient_id`, `patient_name`, `doctor_name`, `department`, `invoice_date`, `total`, `status`, `payment_method`, `paid_at`
- **`invoice_items`** (`hms_billing_db`): `id`, `invoice_id` (linked to `invoices.id`), `label`, `amount`

---

## How Tables Connect

- **Real Foreign Keys (same database):**
  - `prescribed_medications.record_id` → `medical_records.id` (delete cascades)
  - `invoice_items.invoice_id` → `invoices.id` (delete cascades)
- **Logical IDs (across different services):**
  - `appointments` keeps `patient_id` and `doctor_id`
  - `medical_records` and `invoices` keep `appointment_id` and `patient_id`

---

## How to Run the SQL Scripts

### Using MySQL CLI

```bash
cd Capstone_Project/Hospital-Management-System/database
for f in 01_create_databases.sql 02_hms_auth_db.sql 03_hms_patient_db.sql 04_hms_doctor_db.sql 05_hms_appointment_db.sql 06_hms_record_db.sql 07_hms_billing_db.sql 08_verify_all.sql; do
  mysql -u root -p < "$f"
done
```

### Using Docker

```bash
cd Capstone_Project/Hospital-Management-System/documentation
MYSQL_PASSWORD="<your-mysql-password>" docker compose up -d mysql
```

No database password is saved inside the code — services read `MYSQL_USER` and `MYSQL_PASSWORD` from environment variables.

---

Previous: [01 — Overview & Architecture](./01-PROJECT-OVERVIEW-AND-ARCHITECTURE.md) · Next: [03 — Backend APIs](./03-API-AND-MICROSERVICES.md)
