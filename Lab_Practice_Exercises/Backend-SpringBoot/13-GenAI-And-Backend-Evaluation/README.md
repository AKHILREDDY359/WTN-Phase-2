# 13 - GenAI and Backend Evaluation

Covers GenAI-assisted backend exercises (Exercises 1–4) and the complete **Student Management Microservices Mini Project** (Exercise 5).

## GenAI Exercises (Exercises 1–4)

- [01-rest-api-test-cases.md](./genai-exercises/01-rest-api-test-cases.md) — Sample REST API test cases
- [02-spring-boot-exception-debugging.md](./genai-exercises/02-spring-boot-exception-debugging.md) — Spring Boot exception explanation & debugging steps
- [03-sql-queries-verification.md](./genai-exercises/03-sql-queries-verification.md) — Sample SQL queries verified against MySQL (`studentdb`)
- [04-service-code-review.md](./genai-exercises/04-service-code-review.md) — Code review and improvements for `StudentService`

## Exercise 5 — Backend Mini Project (`mini-project/`)

| Service | Port | Database | Features |
| --- | --- | --- | --- |
| [eureka-server](./mini-project/eureka-server/) | `8761` | — | Service discovery dashboard |
| [api-gateway](./mini-project/api-gateway/) | `8080` | — | Routes `/api/students/**`, `/api/courses/**`, `/api/marks/**` |
| [student-service](./mini-project/student-service/) | `8081` | `mini_student_db` | MySQL JPA, Swagger UI, Kafka Producer (`student-events`), JUnit/Mockito |
| [course-service](./mini-project/course-service/) | `8082` | `mini_course_db` | MySQL JPA, Swagger UI, JUnit/Mockito |
| [marks-service](./mini-project/marks-service/) | `8083` | `mini_marks_db` | MySQL JPA, OpenFeign, Resilience4J Circuit Breaker, Kafka Consumer, Swagger UI, JUnit/Mockito |

## Architecture Diagram

![Student Management Microservices Architecture](./architecture/architecture-diagram.svg)

```mermaid
flowchart TD
    Client["Client / Postman"] --> GW["API Gateway (:8080)"]
    GW -->|/api/students/**| SS["Student Service (:8081)"]
    GW -->|/api/courses/**| CS["Course Service (:8082)"]
    GW -->|/api/marks/**| MS["Marks Service (:8083)"]

    SS -.->|Register| EU["Eureka Server (:8761)"]
    CS -.->|Register| EU
    MS -.->|Register| EU
    GW -.->|Discover| EU

    MS -->|OpenFeign + Resilience4J| SS
    MS -->|OpenFeign + Resilience4J| CS

    SS -->|Publish: student-events| K["Apache Kafka (:9092)"]
    K -->|Consume: mini-marks-group| MS

    SS --> DB1[("mini_student_db")]
    CS --> DB2[("mini_course_db")]
    MS --> DB3[("mini_marks_db")]
```

## Submission Artifacts

- **Source code**: [mini-project/](./mini-project/)
- **Database script**: [sql/database-setup.sql](./sql/database-setup.sql)
- **Postman collection**: [postman/Student-Management-Microservices.postman_collection.json](./postman/Student-Management-Microservices.postman_collection.json)
- **Kafka Docker Compose (optional)**: [docker-compose.yml](./docker-compose.yml)
- **Architecture diagram**: above (SVG + Mermaid)

## Quick Run Order

```bash
export MYSQL_PASSWORD="your_mysql_password"

# Optional Kafka broker (if Docker is installed)
docker compose up -d

# Start services in separate terminals
cd mini-project/eureka-server   && mvn spring-boot:run
cd mini-project/student-service && mvn spring-boot:run
cd mini-project/course-service  && mvn spring-boot:run
cd mini-project/marks-service   && mvn spring-boot:run
cd mini-project/api-gateway     && mvn spring-boot:run
```

## Run Unit Tests (JUnit 5 + Mockito)

```bash
mvn -f mini-project/student-service/pom.xml test
mvn -f mini-project/course-service/pom.xml test
mvn -f mini-project/marks-service/pom.xml test
```
