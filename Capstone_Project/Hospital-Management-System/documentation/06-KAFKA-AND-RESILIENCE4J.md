# 06 — Apache Kafka & Resilience4J Circuit Breaker

MedCore uses **Apache Kafka** for background event notifications and **Resilience4J** so appointment booking keeps working even if another service is down.

---

## Apache Kafka (Event Messaging)

When something important happens (signup, booking, prescription, payment), the service sends a message to Kafka. `notification-service` (`8087`) reads those messages and exposes them at `GET /api/notifications`.

### Kafka Topics (9 Topics)

| Topic | Sent By | When |
| --- | --- | --- |
| `user.registered` | `auth-service` | New user registers |
| `patient.registered` | `patient-service` | New patient profile created |
| `doctor.department.created` | `doctor-service` | Admin adds a department |
| `doctor.schedule.updated` | `doctor-service` | Doctor schedule changes |
| `appointment.booked` | `appointment-service` | Appointment is booked |
| `appointment.updated` | `appointment-service` | Appointment status changes |
| `prescription.issued` | `medical-record-service` | Doctor saves EMR and prescription |
| `billing.invoice.generated` | `billing-service` | Invoice is created |
| `billing.payment.completed` | `billing-service` | Invoice is paid |

### Turning Kafka On or Off

- **Off by default (`HMS_KAFKA_ENABLED=false`)** so all backend services start smoothly without Docker or Kafka.
- **To run Kafka locally with Docker:**
  ```bash
  cd Capstone_Project/Hospital-Management-System/documentation
  docker compose up -d kafka
  export HMS_KAFKA_ENABLED=true
  ```

---

## Resilience4J Circuit Breaker

Inside `appointment-service` (`8084`), calls to `doctor-service` and `billing-service` are wrapped with a circuit breaker:

| Setting | Value | Meaning |
| --- | :---: | --- |
| `slidingWindowSize` | `6` | Checks the last 6 calls |
| `minimumNumberOfCalls` | `3` | Needs at least 3 calls before deciding |
| `failureRateThreshold` | `50%` | Opens if half or more calls fail |
| `waitDurationInOpenState` | `15s` | Waits 15 seconds before trying again |
| `permittedNumberOfCallsInHalfOpenState` | `2` | Tests 2 calls before closing again |

### What Happens When a Service Is Down

- **`doctor-service` down:** Returns default doctor details (`"fallback": true`) so booking does not crash.
- **`billing-service` down:** Logs a warning and lets the appointment booking succeed.

### How to Test It

1. Keep `doctor-service` or `billing-service` stopped.
2. Call `POST /api/appointments` 3 or more times with a valid token.
3. Check the state at:
   - `GET http://localhost:8080/api/appointments/circuit-breaker-status`
   - `GET http://localhost:8084/actuator/circuitbreakers`
4. Restart the stopped service, wait **15 seconds**, and make 2 more calls — state moves `OPEN → HALF_OPEN → CLOSED`.

---

Previous: [05 — Frontend Guide](./05-FRONTEND-DOCUMENTATION.md) · Next: [07 — Testing, Debugging & GenAI](./07-TESTING-DEBUGGING-AND-GENAI.md)
