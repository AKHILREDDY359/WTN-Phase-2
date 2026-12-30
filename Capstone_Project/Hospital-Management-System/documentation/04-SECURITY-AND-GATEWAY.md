# 04 — Security & API Gateway

Every request from the frontend or Postman goes through the **Spring Cloud API Gateway (`8080`)**. It finds the right service using **Eureka (`8761`)** and checks the user's **JWT token**.

---

## Gateway Routes

| URL Path | Sent To |
| --- | --- |
| `/api/auth/**` | `auth-service` |
| `/api/patients/**` | `patient-service` |
| `/api/doctors/**` | `doctor-service` |
| `/api/appointments/**` | `appointment-service` |
| `/api/records/**` | `medical-record-service` |
| `/api/billing/**` | `billing-service` |
| `/api/notifications/**` | `notification-service` |

Allowed frontend origins (CORS): `http://localhost:5174` and `http://localhost:5173`.

---

## How Login & JWT Work

1. User logs in via `POST /api/auth/login`.
2. `auth-service` checks the BCrypt password and returns a signed **HS256 JWT token**.
3. On later requests, the frontend sends header:
   ```text
   Authorization: Bearer <your-token>
   ```
4. `JwtAuthGlobalFilter` in the API Gateway checks the token:
   - Missing or invalid token → returns **`401 Unauthorized`**.
   - Valid token → forwards user info headers (`X-User-Id`, `X-User-Email`, `X-User-Name`, `X-User-Role`) to the backend service.

**Public URLs (no token needed):**
- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/doctors` and `GET /api/doctors/departments/**`
- `/actuator/**`

---

## Role Permissions

| Action | `PATIENT` | `DOCTOR` | `ADMIN` |
| --- | :---: | :---: | :---: |
| Browse doctors & departments | Yes | Yes | Yes |
| Book appointments & pay bills | Yes | Yes | Yes |
| View medical records | Yes | Yes | Yes |
| Update doctor availability | No (`403`) | Yes | Yes |
| Issue medical records & prescriptions | No (`403`) | Yes | Yes |
| Open Patients Directory page | No | Yes | Yes |
| Create a new department | No (`403`) | No (`403`) | Yes |
| Delete a patient record | No (`403`) | No (`403`) | Yes |

---

## Quick Security Checks (`curl`)

```bash
# No token -> returns 401 Unauthorized
curl -i http://localhost:8080/api/appointments

# Login -> returns 200 OK with JWT token
curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"patient@medcore.health","password":"password123"}'

# With token -> returns 200 OK
curl -i http://localhost:8080/api/appointments \
  -H "Authorization: Bearer <token>"

# Patient trying Admin action -> returns 403 Forbidden
curl -i -X POST http://localhost:8080/api/doctors/departments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <patient-token>" \
  -d '{"name":"Oncology","wing":"Block D","headDoctor":"Dr. S. Rao","doctorsCount":4,"activeBeds":14}'
```

---

Previous: [03 — Backend APIs](./03-API-AND-MICROSERVICES.md) · Next: [05 — Frontend Guide](./05-FRONTEND-DOCUMENTATION.md)
