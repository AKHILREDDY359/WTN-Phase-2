# 03 — Backend APIs & Microservices

All backend services use **Spring Boot `3.3.0`**, **Spring Cloud `2023.0.3`**, and **Java `21`**.

Send every request through the API Gateway: **`http://localhost:8080`**.

---

## Startup Order

1. `eureka-server` (`8761`)
2. `auth-service` (`8081`), `patient-service` (`8082`), `doctor-service` (`8083`), `billing-service` (`8086`), `notification-service` (`8087`)
3. `appointment-service` (`8084`), `medical-record-service` (`8085`)
4. `api-gateway` (`8080`)

Check registered services at `http://localhost:8761`.

---

## REST Endpoints

### Login & Signup (`auth-service` — `8081`)

| Method | URL | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/auth/login` | Public | Log in and receive a JWT token |
| `POST` | `/api/auth/register` | Public | Create a new patient account |
| `GET` | `/api/auth/me` | Login required | Get logged-in user details |

### Patients (`patient-service` — `8082`)

| Method | URL | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/patients` | Login required | List all patients |
| `GET` | `/api/patients/{id}` | Login required | Get one patient |
| `POST` | `/api/patients` | Login required | Add a patient |
| `PUT` | `/api/patients/{id}` | Login required | Update a patient |
| `DELETE` | `/api/patients/{id}` | `ADMIN` only | Delete a patient |

### Departments & Doctors (`doctor-service` — `8083`)

| Method | URL | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/doctors/departments` | Public | List departments |
| `POST` | `/api/doctors/departments` | `ADMIN` only | Create a department |
| `GET` | `/api/doctors` | Public | List doctors and slots |
| `GET` | `/api/doctors/{id}` | Public | Get one doctor |
| `PUT` | `/api/doctors/{id}/availability` | `DOCTOR` or `ADMIN` | Update doctor schedule |

### Appointments (`appointment-service` — `8084`)

| Method | URL | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/appointments` | Login required | List appointments |
| `GET` | `/api/appointments/{id}` | Login required | Get one appointment |
| `POST` | `/api/appointments` | Login required | Book an appointment |
| `PATCH` | `/api/appointments/{id}/status` | Login required | Update status |
| `GET` | `/api/appointments/circuit-breaker-status` | Login required | Check Resilience4J states |

### Medical Records & Prescriptions (`medical-record-service` — `8085`)

| Method | URL | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/records` | Login required | List medical records |
| `GET` | `/api/records/{id}` | Login required | Get one record with medicines |
| `POST` | `/api/records` | `DOCTOR` or `ADMIN` | Create EMR and prescription |

### Billing (`billing-service` — `8086`)

| Method | URL | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/billing/invoices` | Login required | List invoices |
| `GET` | `/api/billing/invoices/{id}` | Login required | Get one invoice |
| `POST` | `/api/billing/invoices` | Login required | Create invoice |
| `POST` | `/api/billing/invoices/{id}/pay` | Login required | Pay invoice (`UPI`, `Card`, `NetBanking`) |

### Notifications (`notification-service` — `8087`)

| Method | URL | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/notifications` | Login required | List recent events |
| `POST` | `/api/notifications/events` | Login required | Add a test event |

---

## How Services Call Each Other (OpenFeign)

- `auth-service` → `patient-service`: saves the patient profile right after signup
- `appointment-service` → `doctor-service`: fetches doctor details and fee (with circuit breaker fallback)
- `appointment-service` → `billing-service`: creates the invoice when a booking is made (with fallback)
- `medical-record-service` → `appointment-service`: marks the appointment `COMPLETED` after issuing a prescription

---

## Swagger UI & Postman

- **Swagger UI:** Open `http://localhost:<port>/swagger-ui.html` for ports `8081`–`8087`.
- **Postman:** Import [`../postman-collection/MedCore-HMS.postman_collection.json`](../postman-collection/MedCore-HMS.postman_collection.json). Running **Login** automatically saves your token to `{{token}}`.

---

Previous: [02 — Database Design](./02-DATABASE-DESIGN.md) · Next: [04 — Security & API Gateway](./04-SECURITY-AND-GATEWAY.md)
