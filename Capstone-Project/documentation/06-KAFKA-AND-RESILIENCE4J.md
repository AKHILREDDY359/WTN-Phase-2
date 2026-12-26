# 06 — Event-Driven Messaging (Apache Kafka) & Resilience4J

> **Wipro TalentNext (WTN) Phase 2 Capstone — Kafka Integration and Advanced Features (Exercises 1–6)**

---

## 1. Apache Kafka Architecture (Exercises 1–4)

MedCore HMS uses **Apache Kafka `3.8.0` (KRaft mode)** on `localhost:9092` for asynchronous domain event streaming between microservices and the central `notification-service`.

### Kafka Event Flow (Mermaid)

```mermaid
flowchart LR
    AUTH["auth-service<br/>(8081)"] -->|"user.registered"| K["Apache Kafka 3.8<br/>KRaft · localhost:9092"]
    PAT["patient-service<br/>(8082)"] -->|"patient.registered"| K
    DOC["doctor-service<br/>(8083)"] -->|"doctor.department.created<br/>doctor.schedule.updated"| K
    APT["appointment-service<br/>(8084)"] -->|"appointment.booked<br/>appointment.updated"| K
    REC["medical-record-service<br/>(8085)"] -->|"prescription.issued"| K
    BIL["billing-service<br/>(8086)"] -->|"billing.invoice.generated<br/>billing.payment.completed"| K
    K -->|"@KafkaListener<br/>group: medcore-notification-group"| NOTIF["notification-service<br/>(8087) · GET /api/notifications"]
```

### Complete Kafka Topics Inventory (9 Topics)

All 9 topics are subscribed by [`HmsEventKafkaListener.java`](../backend/notification-service/src/main/java/com/medcore/hms/notification/listener/HmsEventKafkaListener.java):

| # | Topic Name | Producer Service | Trigger Action |
| --- | --- | --- | --- |
| 1 | `user.registered` | `auth-service` | New user registers via `/api/auth/register` |
| 2 | `patient.registered` | `patient-service` | New patient profile persisted |
| 3 | `doctor.department.created` | `doctor-service` | Admin creates a hospital department |
| 4 | `doctor.schedule.updated` | `doctor-service` | Doctor/Admin updates availability or slots |
| 5 | `appointment.booked` | `appointment-service` | New appointment booked |
| 6 | `appointment.updated` | `appointment-service` | Appointment status updated (`CONFIRMED`, `COMPLETED`, `CANCELLED`) |
| 7 | `prescription.issued` | `medical-record-service` | Doctor issues EMR & digital prescription |
| 8 | `billing.invoice.generated` | `billing-service` | Consultation invoice created |
| 9 | `billing.payment.completed` | `billing-service` | Invoice settled via `UPI`, `Card`, or `NetBanking` |

### Listener Implementation & Expected JSON Payload

`HmsEventKafkaListener` parses `message` and `severity` (default `"info"`) from each JSON payload and records it in `NotificationStore`. If non-JSON text arrives on a topic, it safely stores the raw payload without crashing the consumer.

```json
{
  "message": "Appointment APT-406 booked for Ananya Rao with Dr. Kavya Menon",
  "severity": "info"
}
```

### Local Feature Flag (`HMS_KAFKA_ENABLED`)

- **Default:** `hms.kafka.enabled: ${HMS_KAFKA_ENABLED:false}` (`autoStartup = "${hms.kafka.enabled:false}"`) so all Spring Boot microservices boot cleanly even when Docker/Kafka is not running locally.
- **Fast Failover Producer Timeouts:** `max.block.ms: 1000` and `request.timeout.ms: 1000` ensure API requests never stall when Kafka is offline.
- **Enabling Live Kafka:**
  ```bash
  cd Capstone-Project/documentation
  docker compose up -d kafka
  export HMS_KAFKA_ENABLED=true
  ```
  Restart the microservices; `notification-service` automatically starts consuming all 9 topics.

---

## 2. Resilience4J Circuit Breaker (Exercises 5–6)

Implemented inside `appointment-service` (`8084`) via [`ExternalServiceGateway.java`](../backend/appointment-service/src/main/java/com/medcore/hms/appointment/service/ExternalServiceGateway.java) and configured in [`appointment-service/src/main/resources/application.yml`](../backend/appointment-service/src/main/resources/application.yml).

### Circuit Breaker Instances & Thresholds

| Parameter | `doctorService` | `billingService` | Meaning |
| --- | :---: | :---: | --- |
| `slidingWindowSize` | `6` | `6` | Evaluates the last 6 calls |
| `minimumNumberOfCalls` | `3` | `3` | Waits for 3 calls before computing failure rate |
| `failureRateThreshold` | `50` | `50` | Opens circuit when ≥ 50% of calls fail |
| `waitDurationInOpenState` | `15s` | `15s` | Remains `OPEN` for 15 seconds before probing |
| `permittedNumberOfCallsInHalfOpenState` | `2` | `2` | Allows 2 test calls in `HALF_OPEN` to decide recovery |
| Fallback Method | `doctorFallback` | `billingFallback` | Degrades gracefully without failing appointment booking |

### Fallback Behavior When a Downstream Service Is Down

1. **`doctorFallback(...)` (if `doctor-service:8083` is unavailable):**
   Logs a warning and returns a safe default doctor summary map with `"fallback": true`:
   - `name`: provided `fallbackName` or `"Assigned Specialist"`
   - `department`: provided `fallbackDept` or `"General Medicine"`
   - `consultationFee`: provided `fallbackFee` or `600`
2. **`billingFallback(...)` (if `billing-service:8086` is unavailable):**
   Logs a warning and skips synchronous invoice creation so the patient's appointment booking **still succeeds** instead of failing with a `500` error.

### Circuit Breaker State Lifecycle

```mermaid
stateDiagram-v2
    [*] --> CLOSED
    CLOSED --> OPEN : Failure rate >= 50% (min 3 calls in window of 6)
    OPEN --> HALF_OPEN : After 15s waitDurationInOpenState
    HALF_OPEN --> CLOSED : 2 probe calls succeed
    HALF_OPEN --> OPEN : Probe calls fail
```

### Verifying Fallback & Circuit Breaker States

1. Start `eureka-server`, `appointment-service`, and `api-gateway` (intentionally keep `doctor-service` or `billing-service` stopped).
2. Send 3+ `POST /api/appointments` requests with a valid Bearer JWT.
3. Observe:
   - Bookings continue returning responses using the fallback values rather than crashing.
   - Check live states via:
     - `GET http://localhost:8080/api/appointments/circuit-breaker-status` (with Bearer JWT)
     - `GET http://localhost:8084/actuator/circuitbreakers` (directly on `appointment-service`)
4. Restart the stopped service, wait **15 seconds**, and send 2 successful requests to confirm transition `OPEN → HALF_OPEN → CLOSED`.

---

## Navigation

- Previous: [05 — Frontend Documentation](./05-FRONTEND-DOCUMENTATION.md)
- Next: [07 — Testing, Debugging & GenAI](./07-TESTING-DEBUGGING-AND-GENAI.md)
