# 01 — Project Overview & Architecture

**MedCore** is a Hospital Management System that brings patient registration, doctor schedules, appointments, medical records, prescriptions, and billing into one web application.

![MedCore Architecture Diagram](../architecture-diagram/architecture-diagram.svg)

---

## Problem Statement

Hospitals need one simple system to manage:
- Patient signup and login
- Departments and doctor profiles
- Doctor availability and appointment slots
- Electronic medical records (EMR) and prescriptions
- Invoices and payments
- Full patient visit history

---

## Patient Journey

1. A **patient** creates an account and logs in.
2. They pick a **department** and find an available **doctor**.
3. They **book an appointment** (an invoice is created automatically).
4. After the consultation, the **doctor** adds diagnosis, vitals, and a **prescription**.
5. The patient checks their **history** and **pays the bill** (`UPI`, `Card`, or `NetBanking`).

---

## Functional Modules

| # | Module | Who Uses It | Page | Service |
| --- | --- | --- | --- | --- |
| 1 | Login & Registration | Everyone | `/login`, `/register` | `auth-service` (`8081`) |
| 2 | Departments | Admin adds, everyone views | `/dashboard/departments` | `doctor-service` (`8083`) |
| 3 | Doctors & Schedules | Doctor/Admin edits, everyone views | `/dashboard/doctors` | `doctor-service` (`8083`) |
| 4 | Appointments | Everyone | `/dashboard/appointments` | `appointment-service` (`8084`) |
| 5 | Medical Records & Prescriptions | Doctor/Admin writes, Patient views | `/dashboard/records` | `medical-record-service` (`8085`) |
| 6 | Billing & Payments | Patient pays, Admin oversees | `/dashboard/billing` | `billing-service` (`8086`) |
| 7 | Patient History | Everyone | `/dashboard/history` | Aggregated view |
| 8 | Patients Directory | Doctor & Admin only | `/dashboard/patients` | `patient-service` (`8082`) |

---

## Services at a Glance

| Service | Port | Database | Job |
| --- | :---: | --- | --- |
| `eureka-server` | `8761` | — | Finds and tracks all running services |
| `api-gateway` | `8080` | — | Single URL for frontend, checks JWT token |
| `auth-service` | `8081` | `hms_auth_db` | Accounts, passwords (BCrypt), and JWT login |
| `patient-service` | `8082` | `hms_patient_db` | Patient profile details |
| `doctor-service` | `8083` | `hms_doctor_db` | Departments, doctors, fees, and slots |
| `appointment-service` | `8084` | `hms_appointment_db` | Bookings, status updates, circuit breaker |
| `medical-record-service` | `8085` | `hms_record_db` | Vitals, diagnoses, and prescriptions |
| `billing-service` | `8086` | `hms_billing_db` | Invoices and payments |
| `notification-service` | `8087` | None | Receives Kafka events and shows feed |

---

## Folder Structure

```text
Capstone_Project/Hospital-Management-System/
├── architecture-diagram/   (architecture-diagram.svg)
├── backend/                (9 Spring Boot modules + pom.xml)
├── database/               (SQL scripts 01–08)
├── documentation/          (Guides 01–08, docker-compose.yml, screenshots/)
├── frontend/               (React 18 + Vite + Tailwind app)
├── postman-collection/     (MedCore-HMS.postman_collection.json)
└── README.md
```

---

Next: [02 — Database Design](./02-DATABASE-DESIGN.md) · [Index](./README.md)
