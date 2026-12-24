# Capstone Project — Hospital Management System (MedCore)

End-to-end full-stack **Hospital Management System** developed for Wipro TalentNext (WTN) Phase 2 Capstone.

## Project Structure

```text
Capstone-Project/
├── frontend/                  (React 18 + Vite + Tailwind CSS UI)
├── backend/                   (Spring Boot + Spring Cloud Microservices — Phase 2)
├── database/                  (MySQL schema & seed scripts — Phase 2)
├── documentation/             (Architecture diagram, Postman collection, docs — Phase 2)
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

## Planned Microservices Architecture

- **Frontend:** `frontend/` (Port `5174`, proxy `/api` → `http://localhost:8080`)
- **Service Discovery:** `eureka-server` (`8761`)
- **API Gateway:** `api-gateway` (`8080`, JWT Validation & Routing)
- **Services:** `auth-service` (`8081`), `patient-service` (`8082`), `doctor-service` (`8083`), `appointment-service` (`8084`), `medical-record-service` (`8085`), `billing-service` (`8086`), `notification-service` (`8087`)
- **Messaging & Resilience:** Apache Kafka + Resilience4J Circuit Breaker
- **Database:** MySQL (database-per-service)

## Quick Start (Frontend)

```bash
cd frontend
npm install
npm run dev
```
