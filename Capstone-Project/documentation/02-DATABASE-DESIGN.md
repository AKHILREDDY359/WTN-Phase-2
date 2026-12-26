# 02 — Database Design (Database-per-Service)

MedCore HMS follows the **database-per-service** microservices pattern on **MySQL 8.x** (`utf8mb4` / `utf8mb4_unicode_ci`). Each stateful microservice owns an isolated schema so services cannot couple via cross-schema SQL joins — cross-service lookups happen via REST/OpenFeign or asynchronous Kafka events.

All SQL scripts live in [`Capstone-Project/database/`](../database/).

---

## 1. Schema Inventory

| Script | Schema | Tables | Initial Data |
| --- | --- | --- | --- |
| `01_create_databases.sql` | All 6 schemas | — | Creates all databases idempotently |
| `02_hms_auth_db.sql` | `hms_auth_db` | `users` | 3 demo users seeded by `AuthService` `DataInitializer` (BCrypt) |
| `03_hms_patient_db.sql` | `hms_patient_db` | `patients` | 4 rows (`PAT-201`–`PAT-204`) |
| `04_hms_doctor_db.sql` | `hms_doctor_db` | `departments`, `doctors` | 6 departments (`DEPT-01`–`DEPT-06`), 6 doctors (`DOC-101`–`DOC-106`) |
| `05_hms_appointment_db.sql` | `hms_appointment_db` | `appointments` | 5 rows (`APT-401`–`APT-405`) |
| `06_hms_record_db.sql` | `hms_record_db` | `medical_records`, `prescribed_medications` | 2 EMRs (`EMR-301`–`EMR-302`), 5 medication rows |
| `07_hms_billing_db.sql` | `hms_billing_db` | `invoices`, `invoice_items` | 3 invoices (`INV-801`–`INV-803`), 6 line items |
| `08_verify_all.sql` | Verification | All primary tables | `UNION ALL` row-count check across all schemas |

`notification-service` (`8087`) is intentionally stateless (in-memory event store fed by Kafka/REST).

---

## 2. Entity-Relationship Diagram

Logical IDs such as `patient_id`, `doctor_id`, and `appointment_id` act as soft references across service boundaries; true relational foreign keys exist strictly inside a service's own schema (`prescribed_medications.record_id` and `invoice_items.invoice_id`).

```mermaid
erDiagram
    USERS {
        varchar id PK
        varchar name
        varchar email UK
        varchar password
        varchar role
        varchar department
        timestamp created_at
    }

    PATIENTS {
        varchar id PK
        varchar name
        varchar email UK
        varchar phone
        int age
        varchar gender
        varchar blood_group
        varchar allergies
        varchar registered_date
        varchar last_visit
        varchar address
    }

    DEPARTMENTS {
        varchar id PK
        varchar name UK
        varchar wing
        varchar head_doctor
        int doctors_count
        int active_beds
        text description
        varchar status
    }

    DOCTORS {
        varchar id PK
        varchar name
        varchar email UK
        varchar department
        varchar specialization
        varchar qualification
        int experience_years
        int consultation_fee
        double rating
        varchar room
        varchar days_csv
        varchar slots_csv
        boolean available
    }

    APPOINTMENTS {
        varchar id PK
        varchar patient_id
        varchar patient_name
        varchar doctor_id
        varchar doctor_name
        varchar department
        varchar appointment_date
        varchar slot
        varchar reason
        varchar status
        int fee
        timestamp created_at
    }

    MEDICAL_RECORDS {
        varchar id PK
        varchar rx_id
        varchar appointment_id
        varchar patient_id
        varchar patient_name
        varchar doctor_id
        varchar doctor_name
        varchar department
        varchar record_date
        varchar diagnosis
        varchar vital_bp
        varchar vital_temp
        varchar vital_pulse
        varchar vital_spo2
        text notes
        varchar follow_up_date
    }

    PRESCRIBED_MEDICATIONS {
        bigint id PK
        varchar record_id FK
        varchar name
        varchar dosage
        varchar frequency
        varchar duration
    }

    INVOICES {
        varchar id PK
        varchar appointment_id
        varchar patient_id
        varchar patient_name
        varchar doctor_name
        varchar department
        varchar invoice_date
        int total
        varchar status
        varchar payment_method
        varchar paid_at
    }

    INVOICE_ITEMS {
        bigint id PK
        varchar invoice_id FK
        varchar label
        int amount
    }

    MEDICAL_RECORDS ||--o{ PRESCRIBED_MEDICATIONS : "has (CASCADE)"
    INVOICES ||--o{ INVOICE_ITEMS : "contains (CASCADE)"
    PATIENTS ||..o{ APPOINTMENTS : "patient_id (logical)"
    DOCTORS ||..o{ APPOINTMENTS : "doctor_id (logical)"
    APPOINTMENTS ||..o| MEDICAL_RECORDS : "appointment_id (logical)"
    APPOINTMENTS ||..o| INVOICES : "appointment_id (logical)"
```

---

## 3. Detailed Table Specifications

### 3.1 `hms_auth_db.users`

| Column | Type | Constraints | Notes |
| --- | --- | --- | --- |
| `id` | `VARCHAR(32)` | `PRIMARY KEY` | e.g., `PAT-201`, `DOC-101`, `ADM-001` |
| `name` | `VARCHAR(120)` | `NOT NULL` | Display name |
| `email` | `VARCHAR(160)` | `NOT NULL UNIQUE` | Login identifier |
| `password` | `VARCHAR(255)` | `NOT NULL` | BCrypt hash (`PasswordEncoder`) |
| `role` | `VARCHAR(24)` | `NOT NULL` | `PATIENT`, `DOCTOR`, or `ADMIN` |
| `department` | `VARCHAR(100)` | Nullable | Populated for doctors/admins |
| `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Audit timestamp |

> **Demo Account Seeding:** `02_hms_auth_db.sql` creates the schema only so no raw hashes or passwords are checked into SQL. On first boot (`repository.count() == 0`), `AuthService`'s `DataInitializer` encodes and seeds `patient@medcore.health`, `doctor@medcore.health`, and `admin@medcore.health` with BCrypt.

### 3.2 `hms_patient_db.patients`

Columns: `id` (PK), `name` (NOT NULL), `email` (NOT NULL UNIQUE), `phone`, `age`, `gender`, `blood_group`, `allergies`, `registered_date`, `last_visit`, `address`.

Seeded sample records:
- `PAT-201` — Ananya Rao (`O+`, Allergy: `Penicillin`)
- `PAT-202` — Karthik Reddy (`B+`, Allergy: `None`)
- `PAT-203` — Priya Sharma (`A+`, Allergy: `Sulfa drugs`)
- `PAT-204` — Siddharth Nair (`AB+`, Allergy: `Dust mites`)

### 3.3 `hms_doctor_db.departments` & `hms_doctor_db.doctors`

- **`departments`:** `id` (PK), `name` (NOT NULL UNIQUE), `wing`, `head_doctor`, `doctors_count`, `active_beds`, `description` (`TEXT`), `status` (`DEFAULT 'ACTIVE'`).
  - Seeded: `Cardiology`, `Neurology`, `Orthopedics`, `Pediatrics`, `Dermatology`, `General Medicine`.
- **`doctors`:** `id` (PK), `name`, `email` (UNIQUE), `department`, `specialization`, `qualification`, `experience_years`, `consultation_fee`, `rating`, `room`, `days_csv`, `slots_csv`, `available` (`BOOLEAN`).
  - Seeded: `DOC-101` through `DOC-106` (`DOC-105` Dr. Neha Kapoor is seeded as `available = FALSE` to demonstrate unavailable-doctor filtering in the UI).

### 3.4 `hms_appointment_db.appointments`

Columns: `id` (PK), `patient_id`, `patient_name`, `doctor_id`, `doctor_name`, `department`, `appointment_date`, `slot`, `reason` (`VARCHAR(500)`), `status` (`PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`), `fee`, `created_at`.

Seeded records: `APT-401` (`CONFIRMED`), `APT-402` (`COMPLETED`), `APT-403` (`COMPLETED`), `APT-404` (`PENDING`), `APT-405` (`CANCELLED`).

### 3.5 `hms_record_db.medical_records` & `hms_record_db.prescribed_medications`

- **`medical_records`:** `id` (PK), `rx_id`, `appointment_id`, `patient_id`, `patient_name`, `doctor_id`, `doctor_name`, `department`, `record_date`, `diagnosis`, `vital_bp`, `vital_temp`, `vital_pulse`, `vital_spo2`, `notes` (`TEXT`), `follow_up_date`.
- **`prescribed_medications`:** `id` (`BIGINT AUTO_INCREMENT PK`), `record_id` (`FK → medical_records.id ON DELETE CASCADE`), `name`, `dosage`, `frequency`, `duration`.

### 3.6 `hms_billing_db.invoices` & `hms_billing_db.invoice_items`

- **`invoices`:** `id` (PK), `appointment_id`, `patient_id`, `patient_name`, `doctor_name`, `department`, `invoice_date`, `total`, `status` (`PAID`, `PENDING`), `payment_method` (`UPI`, `Card`, `NetBanking`), `paid_at`.
- **`invoice_items`:** `id` (`BIGINT AUTO_INCREMENT PK`), `invoice_id` (`FK → invoices.id ON DELETE CASCADE`), `label`, `amount`.

Seeded: `INV-801` (`₹740`, `PAID` via `UPI`), `INV-802` (`₹1350`, `PENDING`), `INV-803` (`₹1450`, `PENDING`).

---

## 4. Applying & Verifying Scripts

### Option A — Local MySQL CLI

```bash
cd Capstone-Project/database
for f in 01_create_databases.sql 02_hms_auth_db.sql 03_hms_patient_db.sql 04_hms_doctor_db.sql 05_hms_appointment_db.sql 06_hms_record_db.sql 07_hms_billing_db.sql 08_verify_all.sql; do
  mysql -u root -p < "$f"
done
```

### Option B — Docker Compose

[`docker-compose.yml`](./docker-compose.yml) mounts `../database` directly into `/docker-entrypoint-initdb.d:ro` on `mysql:8.4`, executing every numbered SQL script automatically on first container boot:

```bash
cd Capstone-Project/documentation
MYSQL_PASSWORD="<your-mysql-password>" docker compose up -d mysql
```

### Spring Data JPA Connection Settings

Each service reads database credentials purely from environment variables (`application.yml`):

```yaml
spring:
  datasource:
    url: jdbc:mysql://${MYSQL_HOST:localhost}:${MYSQL_PORT:3306}/<schema>?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata
    username: ${MYSQL_USER:root}
    password: ${MYSQL_PASSWORD:}
  jpa:
    hibernate:
      ddl-auto: update
    open-in-view: false
```

---

## Navigation

- Previous: [01 — Project Overview & Architecture](./01-PROJECT-OVERVIEW-AND-ARCHITECTURE.md)
- Next: [03 — API & Microservices Catalog](./03-API-AND-MICROSERVICES.md)
