# MedCore — Hospital Management System (WTN Phase 2 Capstone Project)

> **End-to-End Full-Stack Microservices Application** built for the **Wipro TalentNext (WTN) Phase 2 Capstone**.
> **GitHub Repository:** `https://github.com/AKHILREDDY359/WTN-Phase-2` · **Directory:** `Capstone-Project/`

![MedCore HMS Microservices Architecture](./documentation/architecture-diagram.svg)

---

## Table of Contents

1. [Project Overview, Problem Statement & Case Study](#1-project-overview-problem-statement--case-study)
2. [Syllabus Mapping (Reference Architecture → MedCore HMS)](#2-syllabus-mapping-reference-architecture--medcore-hms)
3. [Project Structure & Technology Stack](#3-project-structure--technology-stack)
4. [System Architecture & Inter-Service Communication](#4-system-architecture--inter-service-communication)
5. [Database Design (Database-per-Service — MySQL 8)](#5-database-design-database-per-service--mysql-8)
6. [Backend Microservices & Complete REST API Catalog](#6-backend-microservices--complete-rest-api-catalog)
7. [API Gateway, Eureka Discovery, JWT Security & RBAC](#7-api-gateway-eureka-discovery-jwt-security--rbac)
8. [Frontend Application (React 18 + Vite + Tailwind CSS)](#8-frontend-application-react-18--vite--tailwind-css)
9. [Event-Driven Architecture (Apache Kafka) & Resilience4J](#9-event-driven-architecture-apache-kafka--resilience4j)
10. [Testing, Debugging & GenAI Usage](#10-testing-debugging--genai-usage)
11. [Quick Start — Running the Full Stack Locally](#11-quick-start--running-the-full-stack-locally)
12. [Final Demonstration Walkthrough & Submission Checklist](#12-final-demonstration-walkthrough--submission-checklist)
13. [Individual Documentation Modules (`documentation/`)](#13-individual-documentation-modules-documentation)

---

## 1. Project Overview, Problem Statement & Case Study

### Problem Statement (Capstone #6 — Hospital Management System)

Develop a hospital management application to manage **patient registration and login**, **doctor availability**, **department management**, **appointments**, **electronic medical records (EMR)**, **prescriptions**, **billing and payments**, and **patient history** using a distributed **microservices architecture** with a modern web frontend, centralized API Gateway, JWT security, event-driven messaging, and fault tolerance.

### Case Study Scenario

> A patient registers an account, logs in securely using JWT authentication, searches for an available doctor across hospital departments, books an appointment, receives an electronic medical record and digital prescription after consultation, views their chronological care history, and settles the auto-generated invoice.

### Functional Modules (9 Modules)

| # | Functional Module | Primary Role(s) | Frontend Route | Owning Microservice |
| --- | --- | --- | --- | --- |
| 1 | **Patient Registration & Login** | `PATIENT`, `DOCTOR`, `ADMIN` | `/register`, `/login` | `auth-service` (`8081`) |
| 2 | **Doctor Profile Management** | `PATIENT`, `DOCTOR`, `ADMIN` | `/dashboard/doctors` | `doctor-service` (`8083`) |
| 3 | **Department Management** | `ADMIN` (create), All (view) | `/dashboard/departments` | `doctor-service` (`8083`) |
| 4 | **Appointment Booking** | `PATIENT`, `DOCTOR`, `ADMIN` | `/dashboard/appointments` | `appointment-service` (`8084`) |
| 5 | **Doctor Availability Scheduling** | `DOCTOR`, `ADMIN` | `/dashboard/doctors` | `doctor-service` (`8083`) |
| 6 | **Electronic Medical Records (EMR)** | `DOCTOR`, `ADMIN`, `PATIENT` (read) | `/dashboard/records` | `medical-record-service` (`8085`) |
| 7 | **Prescription Management** | `DOCTOR`, `ADMIN` (issue), `PATIENT` (read) | `/dashboard/records` | `medical-record-service` (`8085`) |
| 8 | **Billing & Payment Management** | `PATIENT`, `ADMIN` | `/dashboard/billing` | `billing-service` (`8086`) |
| 9 | **Patient History & Directory** | All (history), `DOCTOR`/`ADMIN` (directory) | `/dashboard/history`, `/dashboard/patients` | `patient-service` (`8082`) + aggregated timeline |

---

## 2. Syllabus Mapping (Reference Architecture → MedCore HMS)

The WTN Phase 2 Capstone syllabus illustrates the common microservices pattern using a generic Student Management example. Below is the exact mapping implemented in **MedCore HMS**:

| WTN Syllabus Concept | MedCore HMS Implementation |
| --- | --- |
| `student-service` | `auth-service` (`8081`) + `patient-service` (`8082`) |
| `course-service` | `doctor-service` (`8083`) — Departments, Doctors & OPD Schedules |
| `marks-service` | `appointment-service` (`8084`) + `medical-record-service` (`8085`) |
| Payment / Business Service | `billing-service` (`8086`) — Itemized Invoices & Payments |
| `notification-service` | `notification-service` (`8087`) — Stateless Kafka Event Consumer |
| `eureka-server` | `eureka-server` (`8761`) — Netflix Eureka Registry |
| `api-gateway` | `api-gateway` (`8080`) — Spring Cloud Gateway + JWT + CORS |
| Role: `Admin` | `ADMIN` — Hospital administration, create departments, delete patients |
| Role: `Faculty` | `DOCTOR` — Manage OPD availability/slots, issue EMR & prescriptions |
| Role: `Student` | `PATIENT` — Register, browse doctors, book appointments, pay bills |
| Registration Event | `user.registered`, `patient.registered` (+ 7 additional domain topics) |

---

## 3. Project Structure & Technology Stack

### Directory Structure

```text
WTN-Phase-2/
└── Capstone-Project/
    ├── backend/                              (Spring Boot 3.3.0 + Spring Cloud 2023.0.3 + Java 21)
    │   ├── pom.xml                           (Multi-module Maven parent POM)
    │   ├── eureka-server/                    (Port 8761 — Service Discovery)
    │   ├── api-gateway/                      (Port 8080 — Routing, CORS, HS256 JWT Filter)
    │   ├── auth-service/                     (Port 8081 — hms_auth_db)
    │   ├── patient-service/                  (Port 8082 — hms_patient_db)
    │   ├── doctor-service/                   (Port 8083 — hms_doctor_db)
    │   ├── appointment-service/              (Port 8084 — hms_appointment_db + Resilience4J)
    │   ├── medical-record-service/           (Port 8085 — hms_record_db)
    │   ├── billing-service/                  (Port 8086 — hms_billing_db)
    │   ├── notification-service/             (Port 8087 — Stateless Kafka Consumer)
    │   └── README.md
    ├── database/                             (MySQL 8.x schema, seed, and verification scripts)
    │   ├── 01_create_databases.sql
    │   ├── 02_hms_auth_db.sql
    │   ├── 03_hms_patient_db.sql
    │   ├── 04_hms_doctor_db.sql
    │   ├── 05_hms_appointment_db.sql
    │   ├── 06_hms_record_db.sql
    │   ├── 07_hms_billing_db.sql
    │   ├── 08_verify_all.sql
    │   └── README.md
    ├── documentation/                        (Detailed guides, SVG, Postman, Docker, screenshots)
    │   ├── 01-PROJECT-OVERVIEW-AND-ARCHITECTURE.md
    │   ├── 02-DATABASE-DESIGN.md
    │   ├── 03-API-AND-MICROSERVICES.md
    │   ├── 04-SECURITY-AND-GATEWAY.md
    │   ├── 05-FRONTEND-DOCUMENTATION.md
    │   ├── 06-KAFKA-AND-RESILIENCE4J.md
    │   ├── 07-TESTING-DEBUGGING-AND-GENAI.md
    │   ├── 08-DEMO-GUIDE-AND-SUBMISSION.md
    │   ├── architecture-diagram.svg
    │   ├── docker-compose.yml
    │   ├── MedCore-HMS.postman_collection.json
    │   ├── screenshots/
    │   │   ├── landing-hero.png
    │   │   └── dashboard-overview.png
    │   └── README.md
    ├── frontend/                             (React 18 + Vite 6 + Tailwind CSS 3)
    │   ├── index.html
    │   ├── package.json
    │   ├── tailwind.config.js
    │   ├── vite.config.js
    │   ├── src/
    │   └── README.md
    └── README.md                             (This complete project documentation)
```

### Technology Stack

| Layer | Technologies & Versions (Verified from `pom.xml` & `package.json`) |
| --- | --- |
| **Frontend** | React `^18.3.1`, React Router DOM `^6.28.0`, Tailwind CSS `^3.4.16`, Vite `^6.0.3`, `lucide-react` `^0.460.0` |
| **Backend Core** | Java `21`, Spring Boot `3.3.0`, Spring Cloud `2023.0.3`, Maven Multi-Module |
| **Service Discovery & Edge** | Netflix Eureka Server/Client, Spring Cloud Gateway (Reactive), Spring Cloud LoadBalancer |
| **Inter-Service & Resilience** | Spring Cloud OpenFeign, Resilience4J `2.2.0` (`resilience4j-spring-boot3`) |
| **Security** | Spring Security, BCrypt Password Hashing, JJWT `0.12.6` (HS256) |
| **Data & Persistence** | Spring Data JPA (Hibernate `6.5.x`), MySQL `8.4` (`utf8mb4_unicode_ci`) |
| **Messaging** | Apache Kafka `3.8.0` (KRaft mode, Spring Kafka) |
| **API Documentation** | Springdoc OpenAPI `2.6.0` (`springdoc-openapi-starter-webmvc-ui`) |
| **Testing** | JUnit 5 (Jupiter), Mockito, Spring Boot Starter Test (`17/17` passing) |

---

## 4. System Architecture & Inter-Service Communication

### Logical Request & Event Flow

```mermaid
flowchart TB
    FE["MedCore React Frontend<br/>Vite + Tailwind · Port 5174"]
    GW["Spring Cloud API Gateway<br/>JWT Filter + CORS · Port 8080"]
    EUR["Netflix Eureka Server<br/>Service Discovery · Port 8761"]

    AUTH["auth-service :8081"]
    PAT["patient-service :8082"]
    DOC["doctor-service :8083"]
    APT["appointment-service :8084<br/>Resilience4J CB"]
    REC["medical-record-service :8085"]
    BIL["billing-service :8086"]
    NOTIF["notification-service :8087<br/>Kafka Consumer"]

    DB1[("hms_auth_db")]
    DB2[("hms_patient_db")]
    DB3[("hms_doctor_db")]
    DB4[("hms_appointment_db")]
    DB5[("hms_record_db")]
    DB6[("hms_billing_db")]

    KAFKA["Apache Kafka 3.8 (KRaft)<br/>9 Event Topics · Port 9092"]

    FE -->|"REST /api/** + Bearer JWT"| GW
    GW -.->|"Discovery & lb://"| EUR
    GW --> AUTH & PAT & DOC & APT & REC & BIL & NOTIF

    AUTH -->|"OpenFeign POST /api/patients"| PAT
    APT -->|"OpenFeign + CB GET /api/doctors/{id}"| DOC
    APT -->|"OpenFeign + CB POST /api/billing/invoices"| BIL
    REC -->|"OpenFeign PATCH /api/appointments/{id}/status"| APT

    AUTH --- DB1
    PAT --- DB2
    DOC --- DB3
    APT --- DB4
    REC --- DB5
    BIL --- DB6

    KAFKA -->|"@KafkaListener (medcore-notification-group)"| NOTIF
```

### Synchronous OpenFeign Clients

| Caller Microservice | Feign Interface | Target Eureka ID | Target Endpoint | Purpose / Resilience |
| --- | --- | --- | --- | --- |
| `auth-service` | `PatientServiceClient` | `PATIENT-SERVICE` | `POST /api/patients` | Syncs new patient profile on registration (fault-tolerant try/catch) |
| `appointment-service` | `DoctorServiceClient` | `DOCTOR-SERVICE` | `GET /api/doctors/{id}` | Protected by Resilience4J `doctorService` circuit breaker (`doctorFallback`) |
| `appointment-service` | `BillingServiceClient` | `BILLING-SERVICE` | `POST /api/billing/invoices` | Protected by Resilience4J `billingService` circuit breaker (`billingFallback`) |
| `medical-record-service` | `AppointmentServiceClient` | `APPOINTMENT-SERVICE` | `PATCH /api/appointments/{id}/status` | Transitions linked appointment status to `COMPLETED` |

---

## 5. Database Design (Database-per-Service — MySQL 8)

Each stateful microservice owns an isolated MySQL schema (`utf8mb4` / `utf8mb4_unicode_ci`). Cross-service IDs (`patient_id`, `doctor_id`, `appointment_id`) are logical references only — foreign keys exist strictly inside a single service's schema (`prescribed_medications.record_id` and `invoice_items.invoice_id` with `ON DELETE CASCADE`).

### Entity-Relationship Diagram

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

### Schema & Seed Inventory (`database/`)

| SQL Script | Schema | Tables | Seed Data |
| --- | --- | --- | --- |
| `01_create_databases.sql` | All 6 schemas | — | Creates `hms_auth_db`, `hms_patient_db`, `hms_doctor_db`, `hms_appointment_db`, `hms_record_db`, `hms_billing_db` |
| `02_hms_auth_db.sql` | `hms_auth_db` | `users` | `3` demo accounts seeded by `AuthService` `DataInitializer` with BCrypt on first startup |
| `03_hms_patient_db.sql` | `hms_patient_db` | `patients` | `4` rows (`PAT-201` Ananya Rao, `PAT-202` Karthik Reddy, `PAT-203` Priya Sharma, `PAT-204` Siddharth Nair) |
| `04_hms_doctor_db.sql` | `hms_doctor_db` | `departments`, `doctors` | `6` departments (`DEPT-01`–`DEPT-06`), `6` doctors (`DOC-101`–`DOC-106`; `DOC-105` seeded `available = FALSE`) |
| `05_hms_appointment_db.sql` | `hms_appointment_db` | `appointments` | `5` rows (`APT-401` `CONFIRMED`, `APT-402` `COMPLETED`, `APT-403` `COMPLETED`, `APT-404` `PENDING`, `APT-405` `CANCELLED`) |
| `06_hms_record_db.sql` | `hms_record_db` | `medical_records`, `prescribed_medications` | `2` EMR records (`EMR-301`, `EMR-302`), `5` prescribed medication rows |
| `07_hms_billing_db.sql` | `hms_billing_db` | `invoices`, `invoice_items` | `3` invoices (`INV-801` `₹740` `PAID` via `UPI`, `INV-802` `₹1350` `PENDING`, `INV-803` `₹1450` `PENDING`), `6` line items |
| `08_verify_all.sql` | Verification | All primary tables | `UNION ALL` row-count verification across all 6 schemas |

### Applying Database Scripts

```bash
cd Capstone-Project/database
for f in 01_create_databases.sql 02_hms_auth_db.sql 03_hms_patient_db.sql 04_hms_doctor_db.sql 05_hms_appointment_db.sql 06_hms_record_db.sql 07_hms_billing_db.sql 08_verify_all.sql; do
  mysql -u root -p < "$f"
done
```

Or via Docker Compose (`mysql:8.4` auto-initializes from `../database`):

```bash
cd Capstone-Project/documentation
MYSQL_PASSWORD="<your-mysql-password>" docker compose up -d mysql
```

---

## 6. Backend Microservices & Complete REST API Catalog

### Service Registry & Ports

| Module | Port | Database | Swagger UI |
| --- | :---: | --- | --- |
| `eureka-server` | `8761` | — | Dashboard: `http://localhost:8761` |
| `api-gateway` | `8080` | — | Reactive Gateway (Actuator: `/actuator/gateway`) |
| `auth-service` | `8081` | `hms_auth_db` | `http://localhost:8081/swagger-ui.html` |
| `patient-service` | `8082` | `hms_patient_db` | `http://localhost:8082/swagger-ui.html` |
| `doctor-service` | `8083` | `hms_doctor_db` | `http://localhost:8083/swagger-ui.html` |
| `appointment-service` | `8084` | `hms_appointment_db` | `http://localhost:8084/swagger-ui.html` |
| `medical-record-service` | `8085` | `hms_record_db` | `http://localhost:8085/swagger-ui.html` |
| `billing-service` | `8086` | `hms_billing_db` | `http://localhost:8086/swagger-ui.html` |
| `notification-service` | `8087` | Stateless | `http://localhost:8087/swagger-ui.html` |

### Complete Endpoint Table (Via API Gateway `http://localhost:8080`)

| Service | Method | Endpoint | Auth / Role | Description |
| --- | --- | --- | --- | --- |
| `auth-service` | `POST` | `/api/auth/login` | Public | Authenticates BCrypt credentials; returns `{ token, user }` |
| `auth-service` | `POST` | `/api/auth/register` | Public | Creates `PATIENT` user, syncs to `patient-service`, publishes `user.registered`, returns JWT |
| `auth-service` | `GET` | `/api/auth/me` | JWT | Returns authenticated user summary from `X-User-*` headers |
| `patient-service` | `GET` | `/api/patients` | JWT | Lists all patients |
| `patient-service` | `GET` | `/api/patients/{id}` | JWT | Fetch patient by ID |
| `patient-service` | `POST` | `/api/patients` | JWT / Feign | Create patient record |
| `patient-service` | `PUT` | `/api/patients/{id}` | JWT | Update patient record |
| `patient-service` | `DELETE` | `/api/patients/{id}` | **`ADMIN` only** | Delete patient record (`403` otherwise) |
| `doctor-service` | `GET` | `/api/doctors/departments` | Public | Lists departments & bed counts |
| `doctor-service` | `POST` | `/api/doctors/departments` | **`ADMIN` only** | Creates department (`403` otherwise) |
| `doctor-service` | `GET` | `/api/doctors` | Public | Lists doctors, specialties, fees, slots |
| `doctor-service` | `GET` | `/api/doctors/{id}` | Public | Fetch doctor profile |
| `doctor-service` | `PUT` | `/api/doctors/{id}/availability` | **`DOCTOR` / `ADMIN`** | Updates availability flag, days & consultation slots |
| `appointment-service` | `GET` | `/api/appointments` | JWT | Lists appointments (scoped by `X-User-Role` / `X-User-Id`) |
| `appointment-service` | `GET` | `/api/appointments/{id}` | JWT | Fetch appointment by ID |
| `appointment-service` | `POST` | `/api/appointments` | JWT | Books appointment, calls Doctor & Billing via OpenFeign + Resilience4J |
| `appointment-service` | `PATCH` | `/api/appointments/{id}/status` | JWT | Updates status (`PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`) |
| `appointment-service` | `GET` | `/api/appointments/circuit-breaker-status` | JWT | Live states for `doctorService` & `billingService` circuit breakers |
| `medical-record-service` | `GET` | `/api/records` | JWT | Lists EMR records & prescriptions |
| `medical-record-service` | `GET` | `/api/records/{id}` | JWT | Fetch EMR entry with prescribed medications |
| `medical-record-service` | `POST` | `/api/records` | **`DOCTOR` / `ADMIN`** | Creates EMR + Rx & marks appointment `COMPLETED` via OpenFeign |
| `billing-service` | `GET` | `/api/billing/invoices` | JWT | Lists itemized invoices |
| `billing-service` | `GET` | `/api/billing/invoices/{id}` | JWT | Fetch single invoice |
| `billing-service` | `POST` | `/api/billing/invoices` | JWT / Feign | Creates itemized invoice |
| `billing-service` | `POST` | `/api/billing/invoices/{id}/pay` | JWT | Settles invoice (`UPI`, `Card`, `NetBanking`) |
| `notification-service` | `GET` | `/api/notifications` | JWT | Lists recent events from `NotificationStore` |
| `notification-service` | `POST` | `/api/notifications/events` | JWT | Direct event ingestion for local testing without Kafka |

### Sample Request Payloads

```json
// POST /api/auth/login
{
  "email": "patient@medcore.health",
  "password": "password123"
}

// POST /api/auth/register
{
  "name": "Riya Sen",
  "email": "riya.sen@mail.com",
  "password": "password123",
  "phone": "+91 98480 99887",
  "age": 27,
  "gender": "Female",
  "bloodGroup": "A+",
  "allergies": "None"
}

// POST /api/appointments
{
  "patientId": "PAT-201",
  "patientName": "Ananya Rao",
  "doctorId": "DOC-101",
  "date": "2026-12-28",
  "slot": "10:30",
  "reason": "Routine cardiac follow-up"
}

// POST /api/billing/invoices/INV-802/pay
{
  "method": "UPI"
}
```

### Postman Collection

Import [`documentation/MedCore-HMS.postman_collection.json`](./documentation/MedCore-HMS.postman_collection.json) into Postman (`baseUrl = http://localhost:8080`). Login scripts automatically save the returned JWT into the collection variable `{{token}}`.

---

## 7. API Gateway, Eureka Discovery, JWT Security & RBAC

### Spring Cloud Gateway Routes (`api-gateway/src/main/resources/application.yml`)

- `/api/auth/**` → `lb://AUTH-SERVICE`
- `/api/patients/**` → `lb://PATIENT-SERVICE`
- `/api/doctors/**` → `lb://DOCTOR-SERVICE`
- `/api/appointments/**` → `lb://APPOINTMENT-SERVICE`
- `/api/records/**` → `lb://MEDICAL-RECORD-SERVICE`
- `/api/billing/**` → `lb://BILLING-SERVICE`
- `/api/notifications/**` → `lb://NOTIFICATION-SERVICE`
- **Global CORS:** Allows `http://localhost:5174` and `http://localhost:5173` (`GET, POST, PUT, PATCH, DELETE, OPTIONS`, `allowCredentials: true`).
- **Actuator Exposure:** `health, info, gateway`.

### JWT Authentication Sequence

```mermaid
sequenceDiagram
    participant U as React Frontend / Postman
    participant GW as API Gateway (8080)
    participant AUTH as auth-service (8081)
    participant SVC as Downstream Service

    U->>GW: POST /api/auth/login (email, password)
    GW->>AUTH: Forward (public path)
    AUTH->>AUTH: Verify BCrypt & sign HS256 JWT
    AUTH-->>U: 200 OK { token, user }

    U->>GW: GET /api/appointments (Authorization: Bearer <jwt>)
    GW->>GW: JwtAuthGlobalFilter (order -100) verifies token
    alt Missing / Invalid / Expired Token
        GW-->>U: 401 Unauthorized (JSON error body)
    else Valid Token
        GW->>SVC: Forward + X-User-Id, X-User-Email, X-User-Name, X-User-Role
        SVC-->>U: 200 OK / 403 Forbidden (RBAC check)
    end
```

### Public Paths vs Protected Paths

- **Public:** `OPTIONS`, `/api/auth/login`, `/api/auth/register`, `/actuator/**`, `GET /api/doctors`, `GET /api/doctors/departments**`
- **Protected:** Everything else requires `Authorization: Bearer <token>` signed with HS256 (`${JWT_SECRET}`).

### Role-Based Access Control (RBAC) Matrix

| Action / Endpoint | `PATIENT` (Student) | `DOCTOR` (Faculty) | `ADMIN` (Admin) |
| --- | :---: | :---: | :---: |
| Browse departments & doctors (`GET /api/doctors/**`) | Public | Public | Public |
| Create department (`POST /api/doctors/departments`) | `403` | `403` | Allowed |
| Update doctor availability (`PUT /api/doctors/{id}/availability`) | `403` | Allowed | Allowed |
| Issue EMR & prescription (`POST /api/records`) | `403` | Allowed | Allowed |
| Delete patient record (`DELETE /api/patients/{id}`) | `403` | `403` | Allowed |
| Book & view own appointments | Allowed | Allowed | Allowed |
| View EMRs & pay own invoices | Allowed | Allowed | Allowed |
| Frontend `/dashboard/patients` route | Redirected | Allowed | Allowed |

### Unauthorized vs Authorized `curl` Verification

```bash
# 1. Expect 401 Unauthorized
curl -i http://localhost:8080/api/appointments

# 2. Obtain JWT Token
curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"patient@medcore.health","password":"password123"}'

# 3. Expect 200 OK with valid Bearer token
curl -i http://localhost:8080/api/appointments \
  -H "Authorization: Bearer <jwt-token>"

# 4. Expect 403 Forbidden (Patient attempting Admin action)
curl -i -X POST http://localhost:8080/api/doctors/departments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <patient-jwt-token>" \
  -d '{"name":"Oncology","wing":"Block D","headDoctor":"Dr. S. Rao","doctorsCount":4,"activeBeds":14}'
```

---

## 8. Frontend Application (React 18 + Vite + Tailwind CSS)

Built in [`frontend/`](./frontend/) with a clean, hospital-authentic interface (**zero backend implementation jargon exposed in the UI**).

### Design System — Clinical Blue & Teal

| Purpose | Hex | Tailwind Token |
| --- | --- | --- |
| Primary / Sidebar | `#123B5D` | `navy` (`DEFAULT`) |
| Deep Gradient | `#0C2942` | `navy.deep` |
| Secondary Blue | `#176B87` | `brand` (`DEFAULT`) |
| Accent Teal (Active Pill / CTAs) | `#20B8A5` | `brand.accent` |
| Page Background | `#EAF4F7` | `brand.tint` |
| Cards / Surfaces | `#FFFFFF` | `bg-white` |
| Font Family | `Mulish` | `font-sans` |

### Application Screenshots (`1440 × 900`)

#### Public Hospital Homepage (`/`)
![MedCore HMS Landing Page Hero](./documentation/screenshots/landing-hero.png)

#### Authenticated Console Dashboard (`/dashboard`)
![MedCore HMS Clinical Dashboard](./documentation/screenshots/dashboard-overview.png)

### Application Routes (`frontend/src/App.jsx`)

| Route | Component | Auth / Role | Key Capabilities |
| --- | --- | --- | --- |
| `/` | `LandingPage.jsx` | Public | Full-screen hospital hero, Quick Role Access, workflows, modules, FAQ |
| `/login` | `LoginPage.jsx` | Public | Login form validation, JWT auth, quick role demo access |
| `/register` | `RegisterPage.jsx` | Public | Patient signup with age, gender, blood group, allergies |
| `/dashboard` | `DashboardHome.jsx` | Protected | Role-aware KPIs, upcoming appointments, activity feed |
| `/dashboard/departments` | `DepartmentsPage.jsx` | Protected | Wing/bed overview, Admin creation modal |
| `/dashboard/doctors` | `DoctorsPage.jsx` | Protected | Search, department filter, availability toggle, slot editor |
| `/dashboard/appointments` | `AppointmentsPage.jsx` | Protected | Doctor/date/slot booking, status filters, confirm/cancel |
| `/dashboard/records` | `RecordsPage.jsx` | Protected | Vitals, diagnosis, digital Rx, printable view, Doctor entry modal |
| `/dashboard/billing` | `BillingPage.jsx` | Protected | Itemized invoices, payment modal (`UPI`, `Card`, `NetBanking`) |
| `/dashboard/history` | `HistoryPage.jsx` | Protected | Chronological patient care timeline |
| `/dashboard/patients` | `PatientsPage.jsx` | `ADMIN` / `DOCTOR` | Searchable patient directory (`ProtectedRoute`) |

### API Client & Token Handling (`src/api/client.js` & `src/context/AuthContext.jsx`)

- Vite proxies `/api` → `http://localhost:8080` (`vite.config.js`).
- `apiRequest()` attaches `Authorization: Bearer <token>` from `localStorage.getItem('medcore_jwt')` on every call.
- **Live Mode vs Demo Mode:** Connects automatically to `api-gateway:8080` when online; falls back smoothly to interactive standalone demo mode (`DEMO` badge in sidebar) when the backend is offline.
- *Production security recommendation:* Migrate JWT storage from `localStorage` to `HttpOnly`, `Secure`, `SameSite=Strict` cookies to mitigate XSS exposure.

---

## 9. Event-Driven Architecture (Apache Kafka) & Resilience4J

### Apache Kafka Event Streaming (9 Topics)

All 9 topics are consumed by `HmsEventKafkaListener` in `notification-service` (`groupId: medcore-notification-group`, `autoStartup = "${hms.kafka.enabled:false}"`):

| # | Topic Name | Producer Service | Trigger |
| --- | --- | --- | --- |
| 1 | `user.registered` | `auth-service` | New user registers |
| 2 | `patient.registered` | `patient-service` | Patient profile created |
| 3 | `doctor.department.created` | `doctor-service` | Admin creates department |
| 4 | `doctor.schedule.updated` | `doctor-service` | Doctor availability/slots updated |
| 5 | `appointment.booked` | `appointment-service` | Appointment booked |
| 6 | `appointment.updated` | `appointment-service` | Status updated |
| 7 | `prescription.issued` | `medical-record-service` | EMR & prescription issued |
| 8 | `billing.invoice.generated` | `billing-service` | Invoice created |
| 9 | `billing.payment.completed` | `billing-service` | Invoice settled |

- **Local toggle:** `HMS_KAFKA_ENABLED=false` by default so microservices boot cleanly without Docker/Kafka; producer timeouts are capped at `max.block.ms: 1000` / `request.timeout.ms: 1000`.
- **Enable live Kafka:**
  ```bash
  cd Capstone-Project/documentation
  docker compose up -d kafka
  export HMS_KAFKA_ENABLED=true
  ```

### Resilience4J Circuit Breakers (`appointment-service`)

Configured in `appointment-service/src/main/resources/application.yml` and applied in `ExternalServiceGateway.java`:

| Parameter | `doctorService` | `billingService` |
| --- | :---: | :---: |
| `slidingWindowSize` | `6` | `6` |
| `minimumNumberOfCalls` | `3` | `3` |
| `failureRateThreshold` | `50%` | `50%` |
| `waitDurationInOpenState` | `15s` | `15s` |
| `permittedNumberOfCallsInHalfOpenState` | `2` | `2` |
| Fallback Method | `doctorFallback` (default doctor metadata + `"fallback": true`) | `billingFallback` (logs warning; booking still succeeds) |

```mermaid
stateDiagram-v2
    [*] --> CLOSED
    CLOSED --> OPEN : Failure rate >= 50% (min 3 of 6 calls)
    OPEN --> HALF_OPEN : After 15s waitDurationInOpenState
    HALF_OPEN --> CLOSED : 2 probe calls succeed
    HALF_OPEN --> OPEN : Probe calls fail
```

Verify live states at `GET http://localhost:8080/api/appointments/circuit-breaker-status` (Bearer JWT) or `GET http://localhost:8084/actuator/circuitbreakers`.

---

## 10. Testing, Debugging & GenAI Usage

### Verified JUnit 5 & Mockito Results (`17/17` Passing)

Verified directly from `backend/*/target/surefire-reports/*.xml` (**0 errors, 0 failures, 0 skipped**):

| Module | Test Class | Count | Time | Verified Test Methods |
| --- | --- | :---: | :---: | --- |
| `api-gateway` | `JwtAuthGlobalFilterTest` | `3` | `0.726s` | `allowsPublicLoginEndpointWithoutToken`, `rejectsProtectedEndpointWithoutToken`, `acceptsValidJwtAndForwardsRoleHeaders` |
| `auth-service` | `AuthServiceTest` | `4` | `0.619s` | `loginReturnsJwtForValidCredentials`, `loginRejectsWrongPassword`, `registerRejectsDuplicateEmail`, `registerSavesPatientAndPublishesEvent` |
| `patient-service` | `PatientServiceTest` | `2` | `0.557s` | `createPersistsNewPatientAndPublishesKafkaEvent`, `findByIdThrowsNotFoundWhenMissing` |
| `doctor-service` | `DoctorServiceTest` | `2` | `0.584s` | `createDepartmentGeneratesIdAndPublishesEvent`, `updateAvailabilityUpdatesSlotsAndStatus` |
| `appointment-service` | `AppointmentServiceTest` | `2` | `0.571s` | `bookCreatesAppointmentTriggersBillingAndPublishesEvent`, `updateStatusTransitionsToCompleted` |
| `medical-record-service` | `MedicalRecordServiceTest` | `1` | `0.570s` | `createSavesRecordCompletesAppointmentAndPublishesRxEvent` |
| `billing-service` | `BillingServiceTest` | `2` | `0.519s` | `createComputesTotalAndPublishesInvoiceEvent`, `payMarksInvoicePaidAndSetsTimestamp` |
| `notification-service` | `NotificationStoreTest` | `1` | `0.015s` | `recordPrependsNewEventToFeed` |
| **Total** | **8 suites** | **`17`** | **`4.161s`** | **All passing** |

### Common Integration Issues & Debugging

| Symptom | Cause | Fix |
| --- | --- | --- |
| CORS error in browser | Calling direct service port instead of Gateway `8080` | Route all frontend requests through `/api` proxy or Gateway `8080` |
| Gateway `503 Service Unavailable` | Eureka registry cache hasn't refreshed yet | Confirm service is `UP` on `http://localhost:8761`, wait ~30s |
| MySQL `Access denied` | `MYSQL_PASSWORD` not exported | Run `export MYSQL_PASSWORD="<your-mysql-password>"` |
| Broker timeout warnings | `HMS_KAFKA_ENABLED=true` while Kafka is stopped | Keep `HMS_KAFKA_ENABLED=false` locally or start `docker compose up -d kafka` |
| Stale `DEMO` badge after backend starts | Cached demo session in `localStorage` | Log out and sign back in while `api-gateway:8080` is up |

### GenAI Engineering Usage (Capstone Exercise 6)

| Area | Application in MedCore HMS | Verification |
| --- | --- | --- |
| **Code Explanation** | Reviewing reactive `GlobalFilter` ordering (`-100`) and header mutation in `JwtAuthGlobalFilter` | Confirmed via `JwtAuthGlobalFilterTest` |
| **Debugging Suggestions** | Resolving Eureka propagation `503`s, demo fallback caching, and Tailwind hot-reload issues | Verified locally in browser & logs |
| **Test Case Generation** | Drafting JUnit 5 + Mockito edge cases (wrong password, duplicate email, missing patient, expired JWT) | **`17/17`** passing via `mvn clean test` |
| **API Documentation** | Structuring Springdoc OpenAPI annotations and Postman collection variables | Cross-checked against every controller |
| **Code Review** | Ensuring externalized secrets (`MYSQL_PASSWORD`, `JWT_SECRET`), RBAC guards, and clean UI copy | Verified before committing |

---

## 11. Quick Start — Running the Full Stack Locally

### 1. Environment Variables

```bash
export MYSQL_USER=root
export MYSQL_PASSWORD="<your-mysql-password>"
export JWT_SECRET="<optional-custom-hs256-secret-min-32-chars>"
export HMS_KAFKA_ENABLED=false   # Set to true when Apache Kafka is running on localhost:9092
```

### 2. Backend Build & Startup Order

```bash
cd Capstone-Project/backend
mvn clean test
```

Start services in this order:
1. `eureka-server` (`8761`)
2. `auth-service` (`8081`), `patient-service` (`8082`), `doctor-service` (`8083`), `billing-service` (`8086`), `notification-service` (`8087`)
3. `appointment-service` (`8084`), `medical-record-service` (`8085`)
4. `api-gateway` (`8080`)

### 3. Frontend

```bash
cd Capstone-Project/frontend
npm install
npm run dev       # http://localhost:5174
npm run build     # Production build in dist/
```

### 4. Seeded Demo Credentials

| Role | Email | Password |
| --- | --- | --- |
| `PATIENT` | `patient@medcore.health` | `password123` |
| `DOCTOR` | `doctor@medcore.health` | `password123` |
| `ADMIN` | `admin@medcore.health` | `password123` |

---

## 12. Final Demonstration Walkthrough & Submission Checklist

### 10-Minute Live Demo Script

1. **Introduction & Problem Statement** — 9 modules & patient journey
2. **Architecture Diagram** — `architecture-diagram.svg` (Gateway, Eureka, 7 services, 6 DBs, Kafka, Resilience4J)
3. **Database Design** — ER diagram & `08_verify_all.sql` row counts
4. **Frontend UI** — Homepage → Patient / Doctor / Admin portals (Clinical Blue & Teal)
5. **REST APIs & Swagger** — Postman collection + `swagger-ui.html`
6. **Microservices Discovery & Feign** — Eureka dashboard (`8761`) + cross-service flows
7. **JWT & RBAC** — `401` (no token) → `200` (login) → `403` (Patient on Admin route) → `200`/`201` (Admin)
8. **Kafka Messaging** — 9 event topics & `HmsEventKafkaListener`
9. **Resilience4J Circuit Breaker** — Stop Doctor/Billing service → show fallback & `/actuator/circuitbreakers`
10. **Testing & Docs** — `17/17` JUnit/Mockito report + GitHub structure

### Final Submission Checklist

- [x] Complete source code (`frontend/` + `backend/`)
- [x] GitHub repository URL (`https://github.com/AKHILREDDY359/WTN-Phase-2`)
- [x] Database SQL scripts (`database/01`–`08`)
- [x] Postman collection (`documentation/MedCore-HMS.postman_collection.json`)
- [x] Docker Compose (`documentation/docker-compose.yml`)
- [x] Architecture diagram (`documentation/architecture-diagram.svg`)
- [x] Complete root documentation (`Capstone-Project/README.md`) + modular guides (`documentation/01`–`08`)
- [x] UI screenshots (`documentation/screenshots/landing-hero.png`, `dashboard-overview.png`)
- [ ] Live demonstration / recorded video during evaluation

---

## 13. Individual Documentation Modules (`documentation/`)

For focused deep-dives, each topic is also maintained as a standalone document:

- [01 — Project Overview & System Architecture](./documentation/01-PROJECT-OVERVIEW-AND-ARCHITECTURE.md)
- [02 — Database Design](./documentation/02-DATABASE-DESIGN.md)
- [03 — Backend Microservices & REST API Catalog](./documentation/03-API-AND-MICROSERVICES.md)
- [04 — Security, Eureka & API Gateway](./documentation/04-SECURITY-AND-GATEWAY.md)
- [05 — Frontend Documentation](./documentation/05-FRONTEND-DOCUMENTATION.md)
- [06 — Apache Kafka & Resilience4J](./documentation/06-KAFKA-AND-RESILIENCE4J.md)
- [07 — Testing, Debugging & GenAI](./documentation/07-TESTING-DEBUGGING-AND-GENAI.md)
- [08 — Final Demonstration Guide & Submission Checklist](./documentation/08-DEMO-GUIDE-AND-SUBMISSION.md)
- [Documentation Index](./documentation/README.md)
