# 11 - Circuit Breaker using Resilience4J

Demonstrates the **Circuit Breaker** pattern in `student-service` calling `course-service`, including fallback responses and live `CLOSED` → `OPEN` → `HALF_OPEN` state transitions.

## Projects

| Service | Folder | Port |
| --- | --- | --- |
| Student Service (with Resilience4J) | [student-service](./student-service/) | `8086` |
| Course Service | [course-service](./course-service/) | `8087` |

## Exercises Covered

- **Exercise 1**: Integrated `resilience4j-spring-boot3`, `spring-boot-starter-aop`, and `spring-boot-starter-actuator` into `student-service`.
- **Exercise 2**: Configured in [application.yml](./student-service/src/main/resources/application.yml):
  - `slidingWindowSize: 4`, `minimumNumberOfCalls: 4`
  - `failureRateThreshold: 50` (50%)
  - `waitDurationInOpenState: 5s`
  - `permittedNumberOfCallsInHalfOpenState: 2`
  - `automaticTransitionFromOpenToHalfOpenEnabled: true`
  - Fallback method: `courseFallback(Throwable ex)` in [StudentServiceApplication.java](./student-service/src/main/java/com/wtn/resilience/student/StudentServiceApplication.java)
- **Exercise 3**: Stop `course-service` to simulate failure.
- **Exercise 4**: Call `GET http://localhost:8086/students/courses` to receive the fallback response.
- **Exercise 5**: Check `GET http://localhost:8086/actuator/circuitbreakers` to observe `CLOSED`, `OPEN`, and `HALF_OPEN` states.

## Run & Observe States

```bash
# Terminal 1 (start Course Service)
cd course-service && mvn spring-boot:run

# Terminal 2 (start Student Service)
cd student-service && mvn spring-boot:run
```

1. **CLOSED**: Call `GET http://localhost:8086/students/courses` → returns `["Java Programming","Spring Boot","Microservices"]`.
2. **Simulate failure**: Stop `course-service`.
3. **Fallback & OPEN**: Call `GET http://localhost:8086/students/courses` 4 times → returns fallback message; `GET http://localhost:8086/actuator/circuitbreakers` shows `"state":"OPEN"`.
4. **HALF_OPEN**: Wait 5 seconds → state automatically changes to `"HALF_OPEN"`.
5. **Recover to CLOSED**: Restart `course-service` and call `GET http://localhost:8086/students/courses` 2 times → state returns to `"CLOSED"`.
