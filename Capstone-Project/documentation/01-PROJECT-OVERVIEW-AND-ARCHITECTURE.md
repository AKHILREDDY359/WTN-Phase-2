# 01 — Project Overview & System Architecture

> **Wipro TalentNext (WTN) Phase 2 Capstone — Setup and Architecture (Exercises 1–5)**

---

## 1. Project Selection & Problem Statement (Exercise 1)

- **Selected Capstone Project:** **MedCore — Hospital Management System (HMS)** (Problem Statement #6)
- **Repository:** `https://github.com/AKHILREDDY359/WTN-Phase-2`
- **Project Directory:** `Capstone-Project/`

### Problem Statement

Develop an end-to-end full-stack hospital management application to streamline patient registration and authentication, doctor profile management, department oversight, appointment booking, doctor availability scheduling, electronic medical records (EMR), prescription management, itemized billing and payments, and longitudinal patient history.

### Case Study Scenario

> A patient registers an account, logs in securely via JWT, searches for an available doctor across hospital departments, books an appointment, receives an electronic medical record and digital prescription after consultation, views their chronological care history, and settles the auto-generated invoice.

### Functional Modules

| # | Functional Module | Primary Role(s) | Frontend Route | Owning Microservice |
| --- | --- | --- | --- | --- |
| 1 | Patient Registration and Login | `PATIENT`, `DOCTOR`, `ADMIN` | `/register`, `/login` | `auth-service` (`8081`) |
| 2 | Doctor Profile Management | `PATIENT`, `DOCTOR`, `ADMIN` | `/dashboard/doctors` | `doctor-service` (`8083`) |
| 3 | Department Management | `ADMIN` (create), All (view) | `/dashboard/departments` | `doctor-service` (`8083`) |
| 4 | Appointment Booking | `PATIENT`, `DOCTOR`, `ADMIN` | `/dashboard/appointments` | `appointment-service` (`8084`) |
| 5 | Doctor Availability Scheduling | `DOCTOR`, `ADMIN` | `/dashboard/doctors` | `doctor-service` (`8083`) |
| 6 | Electronic Medical Records (EMR) | `DOCTOR`, `ADMIN`, `PATIENT` (read) | `/dashboard/records` | `medical-record-service` (`8085`) |
| 7 | Prescription Management | `DOCTOR`, `ADMIN` (issue), `PATIENT` (read) | `/dashboard/records` | `medical-record-service` (`8085`) |
| 8 | Billing and Payment Management | `PATIENT`, `ADMIN` | `/dashboard/billing` | `billing-service` (`8086`) |
| 9 | Patient History & Directory | All (history), `DOCTOR`/`ADMIN` (directory) | `/dashboard/history`, `/dashboard/patients` | `patient-service` (`8082`) + aggregated views |

---

## 2. Syllabus Concept Mapping

The WTN Phase 2 Capstone syllabus uses a generic **Student Management** example (`student-service`, `course-service`, `marks-service`, `Admin / Faculty / Student`) to illustrate the common microservices architecture. Below is how **MedCore HMS** maps every required concept directly to the Hospital Management domain:

| Syllabus Reference Concept | MedCore HMS Implementation |
| --- | --- |
| `student-service` | `auth-service` (`8081`) + `patient-service` (`8082`) |
| `course-service` | `doctor-service` (`8083`) (Departments, Doctors & Schedules) |
| `marks-service` | `appointment-service` (`8084`) + `medical-record-service` (`8085`) |
| Payment / Business Service | `billing-service` (`8086`) |
| Notification Service | `notification-service` (`8087`) |
| `eureka-server` | `eureka-server` (`8761`) |
| `api-gateway` | `api-gateway` (`8080`) |
| Role: `Admin` | `ADMIN` (hospital administration, department creation, patient deletion) |
| Role: `Faculty` | `DOCTOR` (OPD availability scheduling, EMR/prescription issuance) |
| Role: `Student` | `PATIENT` (registration, doctor search, appointment booking, bill payment) |
| Student Registration Event | `user.registered`, `patient.registered` (+ 7 domain lifecycle topics) |

---

## 3. System Architecture (Exercise 2)

### Architecture Diagram (Standalone SVG)

![MedCore HMS Microservices Architecture](./architecture-diagram.svg)

### Logical Request & Event Flow (Mermaid)

```mermaid
flowchart TB
    FE["MedCore React Frontend<br/>Vite + Tailwind · Port 5174"]
    GW["Spring Cloud API Gateway<br/>JWT Filter + CORS · Port 8080"]
    EUR["Netflix Eureka Server<br/>Service Discovery · Port 8761"]

    AUTH["auth-service<br/>Port 8081"]
    PAT["patient-service<br/>Port 8082"]
    DOC["doctor-service<br/>Port 8083"]
    APT["appointment-service<br/>Port 8084 · Resilience4J"]
    REC["medical-record-service<br/>Port 8085"]
    BIL["billing-service<br/>Port 8086"]
    NOTIF["notification-service<br/>Port 8087 · Kafka Consumer"]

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

    KAFKA -->|"KafkaListener (medcore-notification-group)"| NOTIF
```

---

## 4. Component Identification (Exercise 3)

### 4.1 Frontend Modules (`Capstone-Project/frontend/src/`)

- **Routing & Guards:** `App.jsx`, `components/ProtectedRoute.jsx`
- **Layout & Shared UI:** `components/ConsoleLayout.jsx`, `components/Logo.jsx`, `components/Modal.jsx`, `components/StatusBadge.jsx`
- **State & API Layer:** `api/client.js`, `context/AuthContext.jsx`, `context/HospitalDataContext.jsx`, `data/mockData.js`
- **Pages (11 total):** `LandingPage.jsx`, `LoginPage.jsx`, `RegisterPage.jsx`, `DashboardHome.jsx`, `DepartmentsPage.jsx`, `DoctorsPage.jsx`, `AppointmentsPage.jsx`, `RecordsPage.jsx`, `BillingPage.jsx`, `HistoryPage.jsx`, `PatientsPage.jsx`

### 4.2 Backend Microservices (`Capstone-Project/backend/`)

| # | Maven Module | Port | MySQL Schema | Key Technologies |
| --- | --- | --- | --- | --- |
| 1 | `eureka-server` | `8761` | None | Spring Cloud Netflix Eureka Server |
| 2 | `api-gateway` | `8080` | None | Spring Cloud Gateway (Reactive), JJWT `0.12.6`, Global CORS |
| 3 | `auth-service` | `8081` | `hms_auth_db` | Spring Security, BCrypt, JJWT, OpenFeign, Springdoc OpenAPI |
| 4 | `patient-service` | `8082` | `hms_patient_db` | Spring Data JPA, MySQL, Springdoc OpenAPI, Kafka Producer |
| 5 | `doctor-service` | `8083` | `hms_doctor_db` | Spring Data JPA, MySQL, Springdoc OpenAPI, Kafka Producer |
| 6 | `appointment-service` | `8084` | `hms_appointment_db` | Spring Data JPA, OpenFeign, Resilience4J `2.2.0`, Kafka Producer |
| 7 | `medical-record-service` | `8085` | `hms_record_db` | Spring Data JPA, OpenFeign, Springdoc OpenAPI, Kafka Producer |
| 8 | `billing-service` | `8086` | `hms_billing_db` | Spring Data JPA, MySQL, Springdoc OpenAPI, Kafka Producer |
| 9 | `notification-service` | `8087` | Stateless | Spring Kafka Consumer (`@KafkaListener`), REST Event Feed |

### 4.3 Database Tables (6 Isolated Schemas)

| Schema | Tables | Seeded Records |
| --- | --- | --- |
| `hms_auth_db` | `users` | `3` accounts seeded by `DataInitializer` on first startup |
| `hms_patient_db` | `patients` | `4` patients (`PAT-201`–`PAT-204`) |
| `hms_doctor_db` | `departments`, `doctors` | `6` departments (`DEPT-01`–`DEPT-06`), `6` doctors (`DOC-101`–`DOC-106`) |
| `hms_appointment_db` | `appointments` | `5` appointments (`APT-401`–`APT-405`) |
| `hms_record_db` | `medical_records`, `prescribed_medications` | `2` records (`EMR-301`–`EMR-302`), `5` medication rows |
| `hms_billing_db` | `invoices`, `invoice_items` | `3` invoices (`INV-801`–`INV-803`), `6` line items |

See [02-DATABASE-DESIGN.md](./02-DATABASE-DESIGN.md) for full column specs and ER diagrams.

### 4.4 REST API & Kafka Event Summary

- **REST APIs:** 25+ endpoints routed through `http://localhost:8080/api/**` — documented in full in [03-API-AND-MICROSERVICES.md](./03-API-AND-MICROSERVICES.md).
- **Kafka Topics (9 topics):** `user.registered`, `patient.registered`, `doctor.department.created`, `doctor.schedule.updated`, `appointment.booked`, `appointment.updated`, `prescription.issued`, `billing.invoice.generated`, `billing.payment.completed` — documented in full in [06-KAFKA-AND-RESILIENCE4J.md](./06-KAFKA-AND-RESILIENCE4J.md).

---

## 5. GitHub Repository & Folder Structure (Exercises 4–5)

```text
WTN-Phase-2/
└── Capstone-Project/
    ├── backend/
    │   ├── pom.xml                       (Parent POM: Spring Boot 3.3.0, Spring Cloud 2023.0.3, Java 21)
    │   ├── eureka-server/                (Port 8761)
    │   ├── api-gateway/                  (Port 8080)
    │   ├── auth-service/                 (Port 8081)
    │   ├── patient-service/              (Port 8082)
    │   ├── doctor-service/               (Port 8083)
    │   ├── appointment-service/          (Port 8084)
    │   ├── medical-record-service/       (Port 8085)
    │   ├── billing-service/              (Port 8086)
    │   ├── notification-service/         (Port 8087)
    │   └── README.md
    ├── database/
    │   ├── 01_create_databases.sql
    │   ├── 02_hms_auth_db.sql
    │   ├── 03_hms_patient_db.sql
    │   ├── 04_hms_doctor_db.sql
    │   ├── 05_hms_appointment_db.sql
    │   ├── 06_hms_record_db.sql
    │   ├── 07_hms_billing_db.sql
    │   ├── 08_verify_all.sql
    │   └── README.md
    ├── documentation/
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
    │   └── README.md
    ├── frontend/
    │   ├── index.html
    │   ├── package.json
    │   ├── tailwind.config.js
    │   ├── vite.config.js
    │   ├── src/
    │   └── README.md
    └── README.md
```

---

## Navigation

- Next: [02 — Database Design](./02-DATABASE-DESIGN.md)
- Index: [Documentation Home](./README.md)
