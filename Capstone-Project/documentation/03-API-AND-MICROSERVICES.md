# 03 — Backend Microservices & REST API Catalog

> **Wipro TalentNext (WTN) Phase 2 Capstone — Backend Microservices Development (Exercises 1–7)**

All backend modules run on **Spring Boot `3.3.0`**, **Spring Cloud `2023.0.3`**, and **Java `21`**, configured via a multi-module Maven parent POM at [`Capstone-Project/backend/pom.xml`](../backend/pom.xml).

---

## 1. Service Startup Sequence

1. **`eureka-server` (`8761`)** — Netflix Eureka registry must be up first.
2. **Core domain services:**
   - `auth-service` (`8081`)
   - `patient-service` (`8082`)
   - `doctor-service` (`8083`)
   - `billing-service` (`8086`)
   - `notification-service` (`8087`)
3. **Composite services (OpenFeign callers):**
   - `appointment-service` (`8084`)
   - `medical-record-service` (`8085`)
4. **`api-gateway` (`8080`)** — Routes all frontend and Postman traffic.

Verify registration in the Eureka dashboard at `http://localhost:8761`.

### Required Environment Variables

```bash
export MYSQL_USER=root
export MYSQL_PASSWORD="<your-mysql-password>"
export JWT_SECRET="<optional-custom-hs256-secret-min-32-chars>"
export HMS_KAFKA_ENABLED=false   # Set to true when Apache Kafka is running on localhost:9092
```

---

## 2. Complete REST API Endpoint Catalog

All external requests enter through **API Gateway (`http://localhost:8080`)**. Protected endpoints require `Authorization: Bearer <token>`.

### 2.1 AuthService (`8081` · Gateway `/api/auth/**`)

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/login` | Public | Validates BCrypt credentials and returns `{ token, user }` |
| `POST` | `/api/auth/register` | Public | Creates `PATIENT` account, calls `PATIENT-SERVICE` via OpenFeign (`POST /api/patients`), returns JWT |
| `GET` | `/api/auth/me` | JWT | Returns current user details from propagated `X-User-*` headers |

**Sample Login Request:**
```json
POST /api/auth/login
{
  "email": "patient@medcore.health",
  "password": "password123"
}
```

**Sample Registration Request:**
```json
POST /api/auth/register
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
```

### 2.2 PatientService (`8082` · Gateway `/api/patients/**`)

| Method | Path | Auth / Role | Description |
| --- | --- | --- | --- |
| `GET` | `/api/patients` | JWT | Lists all patients |
| `GET` | `/api/patients/{id}` | JWT | Fetch single patient profile by ID |
| `POST` | `/api/patients` | JWT (or Feign) | Create patient record (also invoked by `auth-service` during signup) |
| `PUT` | `/api/patients/{id}` | JWT | Update patient demographic/allergy details |
| `DELETE` | `/api/patients/{id}` | `ADMIN` only | Delete patient record (`403 Forbidden` for non-ADMIN) |

### 2.3 DoctorService (`8083` · Gateway `/api/doctors/**`)

| Method | Path | Auth / Role | Description |
| --- | --- | --- | --- |
| `GET` | `/api/doctors/departments` | Public | Lists all hospital departments & bed counts |
| `POST` | `/api/doctors/departments` | `ADMIN` only | Creates a new department (`403 Forbidden` otherwise) |
| `GET` | `/api/doctors` | Public | Lists all doctors, specialties, fees, and slots |
| `GET` | `/api/doctors/{id}` | Public | Fetches a single doctor profile (called by `appointment-service` via Feign) |
| `PUT` | `/api/doctors/{id}/availability` | `DOCTOR` / `ADMIN` | Updates available toggle, days, and consultation slots |

### 2.4 AppointmentService (`8084` · Gateway `/api/appointments/**`)

| Method | Path | Auth / Role | Description |
| --- | --- | --- | --- |
| `GET` | `/api/appointments` | JWT | Lists appointments (scoped by `X-User-Role` / `X-User-Id`) |
| `GET` | `/api/appointments/{id}` | JWT | Fetch appointment by ID |
| `POST` | `/api/appointments` | JWT | Books appointment, calls `DOCTOR-SERVICE` & `BILLING-SERVICE` via OpenFeign + Resilience4J |
| `PATCH` | `/api/appointments/{id}/status` | JWT | Updates appointment status (`PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`) |
| `GET` | `/api/appointments/circuit-breaker-status` | JWT | Returns current Resilience4J states for `doctorService` and `billingService` |

**Sample Book Appointment Request:**
```json
POST /api/appointments
{
  "patientId": "PAT-201",
  "patientName": "Ananya Rao",
  "doctorId": "DOC-101",
  "date": "2026-12-28",
  "slot": "10:30",
  "reason": "Routine cardiac follow-up"
}
```

### 2.5 MedicalRecordService (`8085` · Gateway `/api/records/**`)

| Method | Path | Auth / Role | Description |
| --- | --- | --- | --- |
| `GET` | `/api/records` | JWT | Lists EMR entries and prescriptions |
| `GET` | `/api/records/{id}` | JWT | Fetch single EMR entry with prescribed medications |
| `POST` | `/api/records` | `DOCTOR` / `ADMIN` | Issues EMR + digital Rx, marks appointment `COMPLETED` via OpenFeign (`PATCH /api/appointments/{id}/status`) |

### 2.6 BillingService (`8086` · Gateway `/api/billing/invoices/**`)

| Method | Path | Auth / Role | Description |
| --- | --- | --- | --- |
| `GET` | `/api/billing/invoices` | JWT | Lists itemized invoices |
| `GET` | `/api/billing/invoices/{id}` | JWT | Fetch single invoice with line items |
| `POST` | `/api/billing/invoices` | JWT (or Feign) | Creates itemized invoice (auto-invoked during appointment booking) |
| `POST` | `/api/billing/invoices/{id}/pay` | JWT | Marks invoice `PAID` with payment method (`UPI`, `Card`, `NetBanking`) |

**Sample Payment Request:**
```json
POST /api/billing/invoices/INV-802/pay
{
  "method": "UPI"
}
```

### 2.7 NotificationService (`8087` · Gateway `/api/notifications/**`)

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/notifications` | JWT | Returns recent hospital events from the in-memory notification store |
| `POST` | `/api/notifications/events` | JWT | Allows direct event ingestion for testing when Kafka is disabled |

---

## 3. OpenFeign Inter-Service Communication Map

| Caller Service | Feign Client Interface | Target Eureka ID | Endpoint Called | Fault Tolerance |
| --- | --- | --- | --- | --- |
| `auth-service` | `PatientServiceClient` | `PATIENT-SERVICE` | `POST /api/patients` | Sync registration onboarding |
| `appointment-service` | `DoctorServiceClient` | `DOCTOR-SERVICE` | `GET /api/doctors/{id}` | Resilience4J `doctorService` CB + `doctorFallback` |
| `appointment-service` | `BillingServiceClient` | `BILLING-SERVICE` | `POST /api/billing/invoices` | Resilience4J `billingService` CB + `billingFallback` |
| `medical-record-service` | `AppointmentServiceClient` | `APPOINTMENT-SERVICE` | `PATCH /api/appointments/{id}/status` | Updates linked consultation to `COMPLETED` |

---

## 4. OpenAPI / Swagger UI

Each servlet-based microservice includes `springdoc-openapi-starter-webmvc-ui:2.6.0` (managed in the parent POM). Once a service is running, inspect and execute its APIs directly at:

- `http://localhost:8081/swagger-ui.html` (`auth-service`)
- `http://localhost:8082/swagger-ui.html` (`patient-service`)
- `http://localhost:8083/swagger-ui.html` (`doctor-service`)
- `http://localhost:8084/swagger-ui.html` (`appointment-service`)
- `http://localhost:8085/swagger-ui.html` (`medical-record-service`)
- `http://localhost:8086/swagger-ui.html` (`billing-service`)
- `http://localhost:8087/swagger-ui.html` (`notification-service`)

---

## 5. Postman Collection Guide (Exercise 7)

Import [`MedCore-HMS.postman_collection.json`](./MedCore-HMS.postman_collection.json) into Postman.

- **Collection Variables:**
  - `baseUrl` = `http://localhost:8080`
  - `token` = auto-populated by test scripts on **Login (Patient)** and **Login (Admin)** requests.
- **Included Folders:**
  1. `Auth` — Login (Patient), Login (Admin), Register Patient
  2. `Security Checks` — Unauthorized Appointments Request (expect `401`)
  3. `Doctors & Departments` — List Departments, List Doctors, Create Department (Admin)
  4. `Patients` — List Patients
  5. `Appointments` — List Appointments, Book Appointment, Circuit Breaker Status
  6. `Medical Records & Rx` — List Medical Records
  7. `Billing` — List Invoices, Pay Invoice
  8. `Notifications` — List Events

---

## Navigation

- Previous: [02 — Database Design](./02-DATABASE-DESIGN.md)
- Next: [04 — Security & API Gateway](./04-SECURITY-AND-GATEWAY.md)
