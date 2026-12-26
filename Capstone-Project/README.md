# Capstone Project — Hospital Management System (MedCore)

End-to-end full-stack **Hospital Management System** developed for Wipro TalentNext (WTN) Phase 2 Capstone.

## Project Structure

```text
Capstone-Project/
├── backend/                   (Spring Boot 3.3.0 + Spring Cloud 2023.0.3 — 9 modules)
├── database/                  (MySQL schema, seed, and verification scripts)
├── documentation/             (Postman collection, Docker Compose, architecture guide)
├── frontend/                  (React 18 + Vite + Tailwind CSS UI)
└── README.md
```

## Functional Modules

1. Patient Registration and Login (JWT + RBAC: `ADMIN`, `DOCTOR`, `PATIENT`)
2. Doctor Profile Management
3. Department Management
4. Appointment Booking
5. Doctor Availability Scheduling
6. Electronic Medical Records (EMR)
7. Prescription Management
8. Billing and Payment Management
9. Patient History

## Microservices Architecture

- **Frontend:** `frontend/` (Port `5174`, proxy `/api` → `http://localhost:8080`)
- **Service Discovery:** `eureka-server` (`8761`)
- **API Gateway:** `api-gateway` (`8080`, JWT Validation, CORS & Routing)
- **Services:** `auth-service` (`8081`), `patient-service` (`8082`), `doctor-service` (`8083`), `appointment-service` (`8084`), `medical-record-service` (`8085`), `billing-service` (`8086`), `notification-service` (`8087`)
- **Messaging & Resilience:** Apache Kafka + Resilience4J Circuit Breaker + OpenFeign + Spring Cloud LoadBalancer
- **Database:** MySQL (database-per-service)

## Documentation

Complete capstone documentation covering setup, architecture, database design, REST APIs, JWT/RBAC security, frontend design, Apache Kafka, Resilience4J, testing (`17/17` unit tests), debugging, GenAI usage, and final demo/submission checklists is available in [documentation/README.md](./documentation/README.md):

- [01 — Project Overview & System Architecture](./documentation/01-PROJECT-OVERVIEW-AND-ARCHITECTURE.md)
- [02 — Database Design](./documentation/02-DATABASE-DESIGN.md)
- [03 — Backend Microservices & REST API Catalog](./documentation/03-API-AND-MICROSERVICES.md)
- [04 — Security, Eureka & API Gateway](./documentation/04-SECURITY-AND-GATEWAY.md)
- [05 — Frontend Documentation](./documentation/05-FRONTEND-DOCUMENTATION.md)
- [06 — Apache Kafka & Resilience4J](./documentation/06-KAFKA-AND-RESILIENCE4J.md)
- [07 — Testing, Debugging & GenAI](./documentation/07-TESTING-DEBUGGING-AND-GENAI.md)
- [08 — Final Demonstration Guide & Submission Checklist](./documentation/08-DEMO-GUIDE-AND-SUBMISSION.md)
- [Architecture Diagram (SVG)](./documentation/architecture-diagram.svg)
- [Postman Collection](./documentation/MedCore-HMS.postman_collection.json)

## Quick Start

### 1. Backend
```bash
cd backend
export MYSQL_USER=root
export MYSQL_PASSWORD="<your-mysql-password>"
mvn clean test
```
Start `eureka-server`, the domain services, and finally `api-gateway`. See [backend/README.md](./backend/README.md) for full instructions.

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5174`. The frontend automatically connects to `/api` when the backend gateway is running and falls back to standalone demo mode when offline.
