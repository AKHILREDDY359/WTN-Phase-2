# MedCore HMS — Backend Microservices

Spring Boot `3.3.0` + Spring Cloud `2023.0.3` + Java `21` microservices backend for the Hospital Management System Capstone Project.

## Service Registry & Ports

| Module | Port | Database | Responsibility |
| --- | --- | --- | --- |
| `eureka-server` | `8761` | — | Netflix Eureka service discovery registry |
| `api-gateway` | `8080` | — | Spring Cloud Gateway, CORS, JWT validation & role header propagation |
| `auth-service` | `8081` | `hms_auth_db` | Registration, login, BCrypt hashing, JWT issuance, RBAC |
| `patient-service` | `8082` | `hms_patient_db` | Patient profiles, search, onboarding |
| `doctor-service` | `8083` | `hms_doctor_db` | Hospital departments, doctor profiles, schedule/slot management |
| `appointment-service` | `8084` | `hms_appointment_db` | Appointment booking, OpenFeign + Resilience4J circuit breakers |
| `medical-record-service` | `8085` | `hms_record_db` | EMR entries, vitals, digital prescriptions |
| `billing-service` | `8086` | `hms_billing_db` | Itemized invoices and payment settlement |
| `notification-service` | `8087` | Stateless | Kafka consumer and event feed REST API |

## Environment Variables

No credentials are hardcoded in `application.yml`. Configure these before running locally:

```bash
export MYSQL_USER=root
export MYSQL_PASSWORD="<your-mysql-password>"
export JWT_SECRET="<optional-custom-hs256-secret-min-32-chars>"
export HMS_KAFKA_ENABLED=false   # Set to true when Apache Kafka is running on localhost:9092
```

## Build & Run Tests

```bash
cd backend
mvn clean test
```

## Startup Order

1. Start `eureka-server` (`8761`)
2. Start `auth-service`, `patient-service`, `doctor-service`, `billing-service`, `notification-service`
3. Start `appointment-service` (`8084`) and `medical-record-service` (`8085`)
4. Start `api-gateway` (`8080`)

Each service exposes Swagger UI at `http://localhost:<port>/swagger-ui.html` (except reactive `api-gateway` and `eureka-server`).

## Kafka Topics

- `user.registered`
- `patient.registered`
- `doctor.department.created`
- `doctor.schedule.updated`
- `appointment.booked`
- `appointment.updated`
- `prescription.issued`
- `billing.invoice.generated`
- `billing.payment.completed`

## Seeded Demo Accounts

| Role | Email | Password |
| --- | --- | --- |
| `PATIENT` | `patient@medcore.health` | `password123` |
| `DOCTOR` | `doctor@medcore.health` | `password123` |
| `ADMIN` | `admin@medcore.health` | `password123` |
