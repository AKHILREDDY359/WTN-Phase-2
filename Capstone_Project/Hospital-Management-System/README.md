# MedCore — Hospital Management System

**MedCore** is a full-stack Hospital Management System that helps patients, doctors, and hospital admins manage registrations, doctors, departments, appointments, medical records, prescriptions, and billing in one place.

![MedCore Architecture Diagram](./architecture-diagram/architecture-diagram.svg)

---

## How It Works (Patient Journey)

1. A **patient** registers an account and logs in.
2. They browse **departments** and check **doctor availability**.
3. They **book an appointment** for an open time slot (an invoice is created automatically).
4. After the visit, the **doctor** adds medical notes, vitals, and a **prescription**.
5. The patient views their **care history** and **pays the bill** (`UPI`, `Card`, or `NetBanking`).

---

## Project Folders

| Folder | What's Inside |
| --- | --- |
| [`frontend/`](./frontend/) | React web application (runs on port `5174`) |
| [`backend/`](./backend/) | Spring Boot microservices (9 Maven modules) |
| [`database/`](./database/) | MySQL schema, sample data, and check scripts (`01`–`08`) |
| [`architecture-diagram/`](./architecture-diagram/) | Full system architecture SVG diagram |
| [`postman-collection/`](./postman-collection/) | Postman file to test all REST APIs |
| [`documentation/`](./documentation/) | Detailed guides (`01`–`08`), Docker Compose, and UI screenshots |

---

## Main Features

- **Login & Registration** — Separate access for `PATIENT`, `DOCTOR`, and `ADMIN`
- **Departments** — View wings, beds, and head doctors (Admins can add new ones)
- **Doctors & Schedules** — Search by specialty, toggle availability, and edit time slots
- **Appointments** — Book slots, filter by status, confirm, or cancel
- **Medical Records & Prescriptions** — Vitals, diagnosis, notes, medicines, and print view
- **Billing & Payments** — Itemized invoices with `UPI`, `Card`, and `NetBanking` checkout
- **Patient History** — Timeline of visits, prescriptions, and payments
- **Patients Directory** — Searchable patient list for Doctors and Admins

---

## Services & Ports

| Service | Port | What It Handles |
| --- | :---: | --- |
| React Frontend | `5174` | Web UI |
| `eureka-server` | `8761` | Service registry |
| `api-gateway` | `8080` | Single entry point, CORS, and JWT token check |
| `auth-service` | `8081` | Login, signup, and roles (`hms_auth_db`) |
| `patient-service` | `8082` | Patient profiles (`hms_patient_db`) |
| `doctor-service` | `8083` | Departments, doctors, and slots (`hms_doctor_db`) |
| `appointment-service` | `8084` | Bookings and circuit breaker (`hms_appointment_db`) |
| `medical-record-service` | `8085` | Medical records and prescriptions (`hms_record_db`) |
| `billing-service` | `8086` | Invoices and payments (`hms_billing_db`) |
| `notification-service` | `8087` | Event feed (Kafka consumer) |

---

## How to Run Locally

### 1. Set Up MySQL Database

```bash
cd database
for f in 01_create_databases.sql 02_hms_auth_db.sql 03_hms_patient_db.sql 04_hms_doctor_db.sql 05_hms_appointment_db.sql 06_hms_record_db.sql 07_hms_billing_db.sql 08_verify_all.sql; do
  mysql -u root -p < "$f"
done
```

### 2. Run Backend Tests & Start Services

```bash
export MYSQL_USER=root
export MYSQL_PASSWORD="<your-mysql-password>"
export HMS_KAFKA_ENABLED=false   # Change to true if Kafka is running on localhost:9092

cd backend
mvn clean test                   # Runs all 17 unit tests
```

Start the services in order:
1. `eureka-server` (`8761`)
2. `auth-service`, `patient-service`, `doctor-service`, `billing-service`, `notification-service`
3. `appointment-service`, `medical-record-service`
4. `api-gateway` (`8080`)

### 3. Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Open **`http://localhost:5174`** in your browser. *(If the backend is stopped, the app still works in Demo Mode.)*

### Demo Accounts

| Role | Email | Password |
| --- | --- | --- |
| Patient | `patient@medcore.health` | `password123` |
| Doctor | `doctor@medcore.health` | `password123` |
| Admin | `admin@medcore.health` | `password123` |

---

## Testing Summary

- **Backend Unit Tests:** `17 / 17` passed (`0` failures, `0` errors) using JUnit 5 and Mockito.
- **API Testing:** Import [`postman-collection/MedCore-HMS.postman_collection.json`](./postman-collection/MedCore-HMS.postman_collection.json) into Postman.
- **Swagger UI:** Available at `http://localhost:<port>/swagger-ui.html` for services `8081`–`8087`.

---

## Screenshots

### Home Page
![Home Page](./documentation/screenshots/landing-hero.png)

### Login Page
![Login Page](./documentation/screenshots/login-page.png)

### Patient Registration
![Patient Registration](./documentation/screenshots/register-page.png)

### Dashboard
![Dashboard](./documentation/screenshots/dashboard-overview.png)

### Departments
![Departments](./documentation/screenshots/departments-page.png)

### Doctors & Slots
![Doctors & Slots](./documentation/screenshots/doctors-page.png)

### Appointments
![Appointments](./documentation/screenshots/appointments-page.png)

### Medical Records & Prescriptions
![Medical Records & Prescriptions](./documentation/screenshots/records-page.png)

### Billing & Payments
![Billing & Payments](./documentation/screenshots/billing-page.png)

### Patient History
![Patient History](./documentation/screenshots/history-page.png)

### Patients Directory
![Patients Directory](./documentation/screenshots/patients-page.png)

---

## Detailed Documentation

For full technical details, see the guides inside [`documentation/`](./documentation/README.md):

1. [Project Overview & Architecture](./documentation/01-PROJECT-OVERVIEW-AND-ARCHITECTURE.md)
2. [Database Design](./documentation/02-DATABASE-DESIGN.md)
3. [Backend APIs & Microservices](./documentation/03-API-AND-MICROSERVICES.md)
4. [Security & API Gateway](./documentation/04-SECURITY-AND-GATEWAY.md)
5. [Frontend Guide](./documentation/05-FRONTEND-DOCUMENTATION.md)
6. [Kafka & Circuit Breaker](./documentation/06-KAFKA-AND-RESILIENCE4J.md)
7. [Testing, Debugging & GenAI](./documentation/07-TESTING-DEBUGGING-AND-GENAI.md)
8. [Demo Guide & Submission Checklist](./documentation/08-DEMO-GUIDE-AND-SUBMISSION.md)
