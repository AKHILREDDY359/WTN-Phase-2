# 07 — Testing, Debugging & GenAI

---

## Backend Unit Tests (`17 / 17` Passed)

All tests use **JUnit 5** and **Mockito**. Run them with:

```bash
cd Capstone_Project/Hospital-Management-System/backend
mvn clean test
```

| Service | Test Class | Passed | Time |
| --- | --- | :---: | :---: |
| `api-gateway` | `JwtAuthGlobalFilterTest` | `3 / 3` | `0.726s` |
| `auth-service` | `AuthServiceTest` | `4 / 4` | `0.619s` |
| `patient-service` | `PatientServiceTest` | `2 / 2` | `0.557s` |
| `doctor-service` | `DoctorServiceTest` | `2 / 2` | `0.584s` |
| `appointment-service` | `AppointmentServiceTest` | `2 / 2` | `0.571s` |
| `medical-record-service` | `MedicalRecordServiceTest` | `1 / 1` | `0.570s` |
| `billing-service` | `BillingServiceTest` | `2 / 2` | `0.519s` |
| `notification-service` | `NotificationStoreTest` | `1 / 1` | `0.015s` |
| **Total** | **8 suites** | **`17 / 17`** | **`4.161s`** |

---

## Frontend Checks

- `/login` and `/register` validate required fields, email format, and password length.
- `/dashboard/doctors` filters by search text and department, and clearly disables unavailable doctors (`DOC-105`).
- `/dashboard/appointments` books slots and updates booking status.
- `/dashboard/records` adds vitals, diagnoses, and medicines with a print option.
- `/dashboard/billing` updates totals immediately when an invoice is paid.
- `/dashboard/patients` redirects away if a `PATIENT` tries to open it.

Build check:
```bash
cd Capstone_Project/Hospital-Management-System/frontend
npm run build
```

---

## Common Problems & Fixes

| Problem | Fix |
| --- | --- |
| CORS error in browser | Call APIs through `http://localhost:8080` or Vite `/api` proxy |
| `503 Service Unavailable` | Make sure the service shows `UP` at `http://localhost:8761`, wait ~30s |
| MySQL `Access denied` | Export `MYSQL_PASSWORD` before starting the backend |
| Kafka connection warnings | Leave `HMS_KAFKA_ENABLED=false` unless Kafka is running |
| App still shows `DEMO` badge | Log out and log in again after starting the backend |

---

## GenAI Usage

| Task | How It Helped | Checked By |
| --- | --- | --- |
| Code explanation | Understanding Gateway JWT filter ordering and headers | Verified with unit tests |
| Debugging | Fixing Eureka `503` delay, cached demo sessions, and Tailwind reloads | Verified in browser & logs |
| Test cases | Writing edge-case JUnit 5 & Mockito scenarios | `17 / 17` passing |
| API docs | Drafting OpenAPI notes and Postman requests | Checked against controllers |
| Code review | Checking for hardcoded passwords and missing role guards | Reviewed before committing |

---

Previous: [06 — Kafka & Circuit Breaker](./06-KAFKA-AND-RESILIENCE4J.md) · Next: [08 — Demo Guide & Checklist](./08-DEMO-GUIDE-AND-SUBMISSION.md)
