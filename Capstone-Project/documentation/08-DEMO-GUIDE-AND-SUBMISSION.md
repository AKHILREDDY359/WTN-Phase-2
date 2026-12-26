# 08 — Final Demonstration Guide & Submission Checklist

> **Wipro TalentNext (WTN) Phase 2 Capstone — Final Capstone Demonstration and Evaluation**

---

## 1. Live Demonstration Walkthrough Script (~10 Minutes)

| Step | Rubric Topic | What to Show / Do |
| --- | --- | --- |
| 1 | **Project Introduction & Problem Statement** | Open [01-PROJECT-OVERVIEW-AND-ARCHITECTURE.md](./01-PROJECT-OVERVIEW-AND-ARCHITECTURE.md); explain the MedCore HMS problem statement, 9 functional modules, and patient journey |
| 2 | **Architecture Diagram** | Open [`architecture-diagram.svg`](./architecture-diagram.svg); walk through Presentation → API Gateway + Eureka → 7 microservices → 6 MySQL DBs + Apache Kafka + Resilience4J |
| 3 | **Database Design** | Show [02-DATABASE-DESIGN.md](./02-DATABASE-DESIGN.md) ER diagram and run `08_verify_all.sql` to display row counts across all 6 isolated schemas |
| 4 | **Frontend Walkthrough** | Open `http://localhost:5174/` (Landing Page), then sign in as **Patient**, **Doctor**, and **Admin** to showcase Clinical Blue & Teal dashboard, doctor search, appointment booking, EMR/Rx, billing payment, and care history |
| 5 | **Backend REST APIs & Swagger** | Show Postman collection (`MedCore-HMS.postman_collection.json`) and open `http://localhost:8084/swagger-ui.html` (or any service port `8081`–`8087`) |
| 6 | **Microservices Communication** | Open Eureka Dashboard (`http://localhost:8761`) showing registered services; highlight OpenFeign calls (`auth → patient`, `appointment → doctor/billing`, `record → appointment`) |
| 7 | **JWT Authentication & RBAC** | Send `GET /api/appointments` without token (`401`), login as Patient (`200`), try `POST /api/doctors/departments` (`403`), then login as Admin (`200`/`201`) |
| 8 | **Kafka Integration** | Explain the 9 event topics and `HmsEventKafkaListener`; if Docker Kafka is started (`HMS_KAFKA_ENABLED=true`), book an appointment and view it in `GET /api/notifications` |
| 9 | **Circuit Breaker (Resilience4J)** | Stop `billing-service` or `doctor-service`, book an appointment, show graceful fallback response and `/actuator/circuitbreakers` state transition (`CLOSED → OPEN → HALF_OPEN`) |
| 10 | **GitHub, Testing & Docs** | Show repository structure, `17/17` JUnit/Mockito results in [07-TESTING-DEBUGGING-AND-GENAI.md](./07-TESTING-DEBUGGING-AND-GENAI.md), and complete documentation index |

---

## 2. Demo Accounts (Seeded by `AuthService`)

| Role | Email | Password | Primary Capabilities |
| --- | --- | --- | --- |
| `PATIENT` | `patient@medcore.health` | `password123` | Browse doctors, book appointments, view EMR/Rx, pay invoices, view history |
| `DOCTOR` | `doctor@medcore.health` | `password123` | Manage OPD availability/slots, view patient directory, issue EMR & prescriptions |
| `ADMIN` | `admin@medcore.health` | `password123` | Create departments, manage doctors & patients, oversee billing and operations |

> Note: When running the backend stack for the first time, `AuthService`'s `DataInitializer` encodes and seeds these three accounts with BCrypt automatically.

---

## 3. Evaluation Rubric Traceability Matrix

| Evaluation Criterion | Documentation Reference | Status |
| --- | --- | :---: |
| Project introduction & problem statement | [01-PROJECT-OVERVIEW-AND-ARCHITECTURE.md](./01-PROJECT-OVERVIEW-AND-ARCHITECTURE.md) | Complete |
| Architecture diagram (SVG + Mermaid) | [`architecture-diagram.svg`](./architecture-diagram.svg) & `01` | Complete |
| Database design (6 isolated MySQL schemas + ER diagram) | [02-DATABASE-DESIGN.md](./02-DATABASE-DESIGN.md) & [`../database/`](../database/) | Complete |
| Frontend application (React 18 + Vite + Tailwind) | [05-FRONTEND-DOCUMENTATION.md](./05-FRONTEND-DOCUMENTATION.md) & [`../frontend/`](../frontend/) | Complete |
| Backend REST APIs (7 microservices + Swagger/OpenAPI) | [03-API-AND-MICROSERVICES.md](./03-API-AND-MICROSERVICES.md) & [`../backend/`](../backend/) | Complete |
| Microservices communication (Eureka + OpenFeign + Gateway) | `03` & [04-SECURITY-AND-GATEWAY.md](./04-SECURITY-AND-GATEWAY.md) | Complete |
| JWT authentication & RBAC (`ADMIN`, `DOCTOR`, `PATIENT`) | [04-SECURITY-AND-GATEWAY.md](./04-SECURITY-AND-GATEWAY.md) | Complete |
| Kafka integration (9 topics + listener + Docker Compose) | [06-KAFKA-AND-RESILIENCE4J.md](./06-KAFKA-AND-RESILIENCE4J.md) | Complete |
| Resilience4J circuit breaker & fallback behavior | [06-KAFKA-AND-RESILIENCE4J.md](./06-KAFKA-AND-RESILIENCE4J.md) | Complete |
| Testing, debugging & GenAI documentation (`17/17` unit tests) | [07-TESTING-DEBUGGING-AND-GENAI.md](./07-TESTING-DEBUGGING-AND-GENAI.md) | Complete |

---

## 4. Final Submission Artifacts Checklist

- [x] **Complete source code:** `Capstone-Project/frontend/` (React 18) and `Capstone-Project/backend/` (9 Maven modules)
- [x] **GitHub repository URL:** `https://github.com/AKHILREDDY359/WTN-Phase-2`
- [x] **Database SQL scripts:** `Capstone-Project/database/01_create_databases.sql` through `08_verify_all.sql`
- [x] **Postman collection:** [`MedCore-HMS.postman_collection.json`](./MedCore-HMS.postman_collection.json)
- [x] **Docker Compose (MySQL 8.4 + Kafka 3.8 KRaft):** [`docker-compose.yml`](./docker-compose.yml)
- [x] **Architecture diagram:** [`architecture-diagram.svg`](./architecture-diagram.svg)
- [x] **Complete project documentation:** Guides `01` through `08` + master [`README.md`](./README.md)
- [x] **UI screenshots:** [`screenshots/landing-hero.png`](./screenshots/landing-hero.png) and [`screenshots/dashboard-overview.png`](./screenshots/dashboard-overview.png)
- [ ] **Live demonstration / recorded video:** Use the 10-minute walkthrough script in Section 1 during final evaluation

---

## Navigation

- Previous: [07 — Testing, Debugging & GenAI](./07-TESTING-DEBUGGING-AND-GENAI.md)
- Index: [Documentation Home](./README.md)
