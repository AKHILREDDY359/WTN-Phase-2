# 10 - Spring Cloud Gateway

Simple **API Gateway** using Spring Cloud Gateway and Eureka service discovery to route all client requests through a single entry point (`http://localhost:8080`).

## Exercises Covered

- **Exercise 1**: Created the `API-GATEWAY` Spring Boot application (`ApiGatewayApplication`).
- **Exercise 2**: Configured routes in [application.yml](./src/main/resources/application.yml):
  - `/api/students/**` → `lb://STUDENT-SERVICE` (`StripPrefix=1` forwards to `/students/**`)
  - `/api/courses/**` → `lb://COURSE-SERVICE` (`StripPrefix=1` forwards to `/courses/**`)
  - `/api/marks/**` → `lb://MARKS-SERVICE` (`StripPrefix=1` forwards to `/marks/**`)
- **Exercise 3**: Send all requests through the Gateway (`http://localhost:8080/api/...`).
- **Exercise 4**: Uses `lb://SERVICE-NAME` and Eureka discovery locator (`http://localhost:8080/student-service/students`) for service discovery-based routing.
- **Exercise 5**: Comparison between direct service access and Gateway access (below).

## Run

Make sure `eureka-server` (`8761`), `student-service` (`8081`), `course-service` (`8082`), and `marks-service` (`8083`) from [09-Netflix-OSS-And-Spring-Cloud](../09-Netflix-OSS-And-Spring-Cloud/) are running first, then start the Gateway:

```bash
cd Hands-On-Lab-Exercises/BACKEND-HANDS-ON-LAB-EXERCISES/10-Spring-Cloud-Gateway
mvn spring-boot:run
```

## Gateway Routes (Exercise 3 & 4)

| Gateway URL | Target Service |
| --- | --- |
| `http://localhost:8080/api/students` | `STUDENT-SERVICE` (`/students`) |
| `http://localhost:8080/api/courses` | `COURSE-SERVICE` (`/courses`) |
| `http://localhost:8080/api/marks/details/1` | `MARKS-SERVICE` (`/marks/details/1`) |
| `http://localhost:8080/student-service/students` | Discovery locator route |

## Exercise 5 — Direct Service Access vs Gateway Access

| Feature | Direct Service Access | API Gateway Access |
| --- | --- | --- |
| **Entry Point** | Client must know every service port (`8081`, `8082`, `8083`) | Single entry point (`8080`) for all services |
| **URL Changes** | Changing host/port breaks clients | Hidden behind the Gateway route |
| **Service Discovery** | Hardcoded URLs | Uses Eureka (`lb://SERVICE-NAME`) |
| **Security & Logging** | Must be added in every service | Can be handled centrally in the Gateway |
| **Load Balancing** | Client has to handle it | Handled automatically via Spring Cloud LoadBalancer |
| **Best For** | Quick debugging of one service | Production / frontend / external client access |
