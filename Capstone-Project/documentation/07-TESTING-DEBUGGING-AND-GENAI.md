# 07 — Testing, Debugging & GenAI Usage

> **Wipro TalentNext (WTN) Phase 2 Capstone — Testing, Debugging and GenAI (Exercises 1–6)**

---

## 1. Backend JUnit 5 & Mockito Unit Tests (Exercises 1–2)

All business microservices and the API Gateway include **JUnit 5 + Mockito** unit tests executed with `mvn clean test` from `Capstone-Project/backend/`.

### Verified Surefire Test Results (`17/17` Passing)

Results captured directly from `target/surefire-reports/*.xml`:

| Module | Test Class | Tests | Errors | Failures | Skipped | Time (s) |
| --- | --- | :---: | :---: | :---: | :---: | :---: |
| `api-gateway` | `JwtAuthGlobalFilterTest` | `3` | `0` | `0` | `0` | `0.726` |
| `auth-service` | `AuthServiceTest` | `4` | `0` | `0` | `0` | `0.619` |
| `patient-service` | `PatientServiceTest` | `2` | `0` | `0` | `0` | `0.557` |
| `doctor-service` | `DoctorServiceTest` | `2` | `0` | `0` | `0` | `0.584` |
| `appointment-service` | `AppointmentServiceTest` | `2` | `0` | `0` | `0` | `0.571` |
| `medical-record-service` | `MedicalRecordServiceTest` | `1` | `0` | `0` | `0` | `0.570` |
| `billing-service` | `BillingServiceTest` | `2` | `0` | `0` | `0` | `0.519` |
| `notification-service` | `NotificationStoreTest` | `1` | `0` | `0` | `0` | `0.015` |
| **Total** | **8 test suites** | **`17`** | **`0`** | **`0`** | **`0`** | **`4.161`** |

### Running Tests

```bash
cd Capstone-Project/backend
mvn clean test
```

Run a single module:

```bash
mvn -pl auth-service test
```

---

## 2. Frontend Testing & Form Validation Checklist (Exercise 3)

| Flow / Page | Test Case | Expected Result |
| --- | --- | --- |
| `/register` | Submit empty form or malformed email | Inline validation blocks submit |
| `/login` | Invalid password (< 6 chars or wrong creds) | Error banner displayed; user stays on `/login` |
| `/login` | Quick Demo Role buttons (`Patient`, `Doctor`, `Admin`) | Stores session + token, redirects to `/dashboard` |
| `/dashboard` | Full-screen layout check (`1440 × 900`) | Zero horizontal overflow, zero console errors, Clinical Blue & Teal palette rendered |
| `/dashboard/doctors` | Filter by department / search doctor name | List updates instantly; `DOC-105` clearly shows unavailable |
| `/dashboard/appointments` | Book appointment with valid doctor/date/slot | New booking appended; invoice created |
| `/dashboard/records` | Doctor issues new EMR + medication rows | Record appears with vitals & printable Rx view |
| `/dashboard/billing` | Pay pending invoice via `UPI` / `Card` / `NetBanking` | Status flips `PENDING → PAID`, balance KPI recalculates |
| `/dashboard/patients` | Access route while signed in as `PATIENT` | `ProtectedRoute` redirects away from admin/doctor directory |

### Frontend Build Verification

```bash
cd Capstone-Project/frontend
npm run build
```

---

## 3. REST API Testing Matrix (Exercise 4)

Tested via [`MedCore-HMS.postman_collection.json`](./MedCore-HMS.postman_collection.json) and `curl` against `http://localhost:8080`:

| Check | Endpoint | Expected HTTP Status |
| --- | --- | :---: |
| Public catalog read | `GET /api/doctors`, `GET /api/doctors/departments` | `200 OK` |
| Missing Bearer token | `GET /api/appointments` | `401 Unauthorized` |
| Valid login | `POST /api/auth/login` | `200 OK` (returns `token`, `user`) |
| Patient tries Admin action | `POST /api/doctors/departments` (with `PATIENT` JWT) | `403 Forbidden` |
| Admin creates department | `POST /api/doctors/departments` (with `ADMIN` JWT) | `201 Created` / `200 OK` |
| Doctor issues EMR | `POST /api/records` (with `DOCTOR` JWT) | `201 Created` / `200 OK` |
| Patient deletes patient | `DELETE /api/patients/PAT-201` (with `PATIENT` JWT) | `403 Forbidden` |
| Circuit breaker status | `GET /api/appointments/circuit-breaker-status` | `200 OK` |

---

## 4. Common Integration Issues & Debugging Guide (Exercise 5)

| Symptom | Likely Root Cause | Resolution |
| --- | --- | --- |
| Browser reports CORS error on `/api/**` | Calling service port directly instead of Gateway, or origin not whitelisted | Always route via Vite `/api` proxy or Gateway `8080` (`http://localhost:5174` and `http://localhost:5173` allowed in `globalcors`) |
| Gateway returns `503 Service Unavailable` | Downstream service not yet registered or cached by Eureka | Confirm service appears `UP` at `http://localhost:8761`; wait ~30s for registry refresh |
| MySQL `Access denied for user 'root'` | Missing `MYSQL_PASSWORD` environment variable | Run `export MYSQL_PASSWORD="<your-mysql-password>"` before launching services |
| Startup stalls or logs broker warnings | Kafka broker not running while `HMS_KAFKA_ENABLED=true` | Set `HMS_KAFKA_ENABLED=false` for local dev without Kafka, or start `docker compose up -d kafka` |
| Frontend displays stale `DEMO` badge after starting backend | Cached `medcore_mode=demo` session in `localStorage` | Log out and sign in again while `api-gateway:8080` is running |
| Tailwind color changes not reflected in dev | Stale Vite dev process holding cached config | Restart `npm run dev` after editing `tailwind.config.js` |
| Port `5174` already in use | Another Vite instance running | Stop the earlier dev server or use the auto-assigned fallback port (`5175`) |

---

## 5. GenAI Usage Log (Exercise 6)

In alignment with the WTN Capstone **GenAI** exercise objectives, generative workflows were applied across five engineering activities:

| Syllabus Area | How It Was Applied in MedCore HMS | Human Verification Performed |
| --- | --- | --- |
| **Code Explanation** | Clarifying reactive `GlobalFilter` ordering (`getOrder() = -100`) and header mutation inside `JwtAuthGlobalFilter` | Verified against Spring Cloud Gateway filter chain tests |
| **Debugging Suggestions** | Diagnosing `503` Eureka propagation delays, `localStorage` demo fallback state, and Tailwind config hot-reload caching | Reproduced and resolved locally; verified in browser console |
| **Test Case Generation** | Drafting edge-case JUnit 5 + Mockito scenarios for invalid/expired JWTs, duplicate registrations, unavailable doctors, and invoice payments | Compiled and passed `17/17` tests via `mvn clean test` |
| **API Documentation** | Structuring OpenAPI `@Tag` / `@Operation` annotations and Postman request payloads across all 7 microservices | Verified endpoint paths and methods against controller source files |
| **Code Review** | Checking for hardcoded secrets (externalized `MYSQL_PASSWORD` and `JWT_SECRET`), RBAC guards on mutating endpoints, and clean separation of frontend UI copy from backend jargon | Inspected source files, SQL scripts, and UI pages before committing |

---

## Navigation

- Previous: [06 — Apache Kafka & Resilience4J](./06-KAFKA-AND-RESILIENCE4J.md)
- Next: [08 — Demonstration Guide & Submission Checklist](./08-DEMO-GUIDE-AND-SUBMISSION.md)
