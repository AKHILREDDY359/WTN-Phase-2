# 08 — Demo Guide & Submission Checklist

---

## 10-Minute Demo Steps

1. **Overview** — Explain the MedCore HMS problem statement and 5-step patient journey ([01](./01-PROJECT-OVERVIEW-AND-ARCHITECTURE.md)).
2. **Architecture** — Show [`architecture-diagram.svg`](../architecture-diagram/architecture-diagram.svg).
3. **Database** — Show the 6 MySQL databases and run `08_verify_all.sql` ([02](./02-DATABASE-DESIGN.md)).
4. **Frontend** — Open `http://localhost:5174`, then sign in as Patient, Doctor, and Admin.
5. **REST APIs** — Show the Postman collection and Swagger UI (`http://localhost:8084/swagger-ui.html`).
6. **Eureka** — Open `http://localhost:8761` to show all running services.
7. **JWT & Roles** — Call `/api/appointments` without a token (`401`), log in (`200`), try creating a department as Patient (`403`), then as Admin (`201`).
8. **Kafka** — Walk through the 9 event topics ([06](./06-KAFKA-AND-RESILIENCE4J.md)).
9. **Circuit Breaker** — Stop `billing-service` or `doctor-service`, book an appointment, and show the fallback + `/actuator/circuitbreakers`.
10. **Tests & GitHub** — Show `17 / 17` passing unit tests and repository folders.

---

## Demo Accounts

| Role | Email | Password |
| --- | --- | --- |
| Patient | `patient@medcore.health` | `password123` |
| Doctor | `doctor@medcore.health` | `password123` |
| Admin | `admin@medcore.health` | `password123` |

---

## Submission Checklist

- [x] Frontend & backend source code (`frontend/`, `backend/`)
- [x] GitHub repository: `https://github.com/AKHILREDDY359/WTN-Phase-2`
- [x] Database SQL scripts (`database/01`–`08`)
- [x] Postman collection (`postman-collection/MedCore-HMS.postman_collection.json`)
- [x] Architecture diagram (`architecture-diagram/architecture-diagram.svg`)
- [x] Clear project documentation (`Capstone_Project/Hospital-Management-System/README.md` + `documentation/01`–`08`)
- [x] Screenshots of all 11 pages (`documentation/screenshots/`)
- [x] Docker Compose for MySQL + Kafka (`documentation/docker-compose.yml`)
- [ ] Live demo or recorded video during evaluation

---

Previous: [07 — Testing, Debugging & GenAI](./07-TESTING-DEBUGGING-AND-GENAI.md) · [Index](./README.md)
