# 04 — Microservices Communication, Security & API Gateway

> **Wipro TalentNext (WTN) Phase 2 Capstone — Microservices Communication and Security (Exercises 1–7)**

---

## 1. Eureka Service Discovery (Exercise 1)

`eureka-server` runs on port **`8761`** and acts as the central registry. All other modules (`api-gateway` and the 7 business microservices) register with:

```yaml
eureka:
  client:
    service-url:
      defaultZone: ${EUREKA_URI:http://localhost:8761/eureka/}
```

All inter-service calls use logical uppercase Eureka service IDs (`lb://AUTH-SERVICE`, `lb://DOCTOR-SERVICE`, etc.) resolved dynamically through **Spring Cloud LoadBalancer** — zero hardcoded downstream URLs.

---

## 2. Spring Cloud API Gateway (Exercise 2)

Configured in [`api-gateway/src/main/resources/application.yml`](../backend/api-gateway/src/main/resources/application.yml) on port **`8080`**.

### Route Table

| Route ID | Predicate Path | Target Load-Balanced URI |
| --- | --- | --- |
| `auth-service` | `/api/auth/**` | `lb://AUTH-SERVICE` |
| `patient-service` | `/api/patients/**` | `lb://PATIENT-SERVICE` |
| `doctor-service` | `/api/doctors/**` | `lb://DOCTOR-SERVICE` |
| `appointment-service` | `/api/appointments/**` | `lb://APPOINTMENT-SERVICE` |
| `medical-record-service` | `/api/records/**` | `lb://MEDICAL-RECORD-SERVICE` |
| `billing-service` | `/api/billing/**` | `lb://BILLING-SERVICE` |
| `notification-service` | `/api/notifications/**` | `lb://NOTIFICATION-SERVICE` |

### Global CORS Configuration

- **Allowed Origins:** `http://localhost:5174`, `http://localhost:5173`
- **Allowed Methods:** `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS`
- **Allowed Headers:** `*`
- **Allow Credentials:** `true`
- **Discovery Locator:** Enabled (`lower-case-service-id: true`)
- **Actuator Exposure:** `health`, `info`, `gateway`

---

## 3. JWT Authentication Flow (Exercises 4–5)

```mermaid
sequenceDiagram
    participant U as React Frontend / Postman
    participant GW as API Gateway (8080)
    participant AUTH as auth-service (8081)
    participant SVC as Downstream Service

    U->>GW: POST /api/auth/login (email, password)
    GW->>AUTH: Forward (public path)
    AUTH->>AUTH: Verify BCrypt password & sign HS256 JWT
    AUTH-->>U: 200 OK { token, user }

    U->>GW: GET /api/appointments (Authorization: Bearer <jwt>)
    GW->>GW: JwtAuthGlobalFilter verifies signature & expiry
    alt Invalid / Missing Token
        GW-->>U: 401 Unauthorized (JSON error body)
    else Valid Token
        GW->>SVC: Forward + X-User-Id, X-User-Email, X-User-Name, X-User-Role
        SVC-->>U: 200 OK / 403 Forbidden (per role guard)
    end
```

### `JwtAuthGlobalFilter` Rules

Implemented in [`JwtAuthGlobalFilter.java`](../backend/api-gateway/src/main/java/com/medcore/hms/gateway/filter/JwtAuthGlobalFilter.java) (order `-100`):

- **Public Paths (bypass JWT check):**
  - `OPTIONS` preflight requests
  - `/api/auth/login`
  - `/api/auth/register`
  - `/actuator/**`
  - `GET /api/doctors`
  - `GET /api/doctors/departments**`
- **All Other Paths:** Require `Authorization: Bearer <token>` signed with **HS256** (`jwt.secret` from `${JWT_SECRET:...}`).
- **Propagated Downstream Headers:**
  - `X-User-Id` ← claim `id`
  - `X-User-Email` ← claim `sub`
  - `X-User-Name` ← claim `name`
  - `X-User-Role` ← claim `role`
- **Unauthorized Response (`401`):**
  ```json
  {
    "timestamp": "2026-12-26T02:30:00Z",
    "status": 401,
    "error": "Unauthorized",
    "message": "Missing or malformed Authorization Bearer token",
    "path": "/api/appointments"
  }
  ```

---

## 4. Role-Based Access Control (RBAC) Matrix (Exercise 6)

Mapped directly from the WTN syllabus roles (`Admin / Faculty / Student`) to hospital roles (`ADMIN / DOCTOR / PATIENT`):

| Operation / Endpoint | `PATIENT` (Student) | `DOCTOR` (Faculty) | `ADMIN` (Admin) |
| --- | :---: | :---: | :---: |
| Browse departments & doctors (`GET /api/doctors/**`) | Public | Public | Public |
| Create department (`POST /api/doctors/departments`) | `403` | `403` | Allowed |
| Update doctor availability (`PUT /api/doctors/{id}/availability`) | `403` | Allowed | Allowed |
| Issue EMR & prescription (`POST /api/records`) | `403` | Allowed | Allowed |
| Delete patient record (`DELETE /api/patients/{id}`) | `403` | `403` | Allowed |
| Book & view own appointments (`/api/appointments`) | Allowed | Allowed | Allowed |
| View EMRs & pay own invoices (`/api/records`, `/api/billing/invoices`) | Allowed | Allowed | Allowed |
| Access Frontend Patients Directory (`/dashboard/patients`) | Redirected | Allowed | Allowed |

---

## 5. Testing Unauthorized vs Authorized Requests (Exercise 7)

### 5.1 Unauthorized Request (Expect `401`)

```bash
curl -i http://localhost:8080/api/appointments
```

Expected: `HTTP/1.1 401 Unauthorized` with `"Missing or malformed Authorization Bearer token"`.

### 5.2 Obtain JWT Token

```bash
curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"patient@medcore.health","password":"password123"}'
```

### 5.3 Authorized Request (Expect `200`)

```bash
curl -i http://localhost:8080/api/appointments \
  -H "Authorization: Bearer <paste-jwt-token>"
```

### 5.4 Role-Restricted Request as Patient (Expect `403`)

```bash
curl -i -X POST http://localhost:8080/api/doctors/departments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <patient-jwt-token>" \
  -d '{"name":"Oncology","wing":"Block D","headDoctor":"Dr. S. Rao","doctorsCount":4,"activeBeds":14}'
```

Expected: `HTTP/1.1 403 Forbidden` (`"Admin role required to create departments"`).

---

## Navigation

- Previous: [03 — API & Microservices Catalog](./03-API-AND-MICROSERVICES.md)
- Next: [05 — Frontend Documentation](./05-FRONTEND-DOCUMENTATION.md)
