# 09 - Netflix OSS and Spring Cloud

Demonstrates service discovery with **Netflix Eureka**, client-side load balancing with **Spring Cloud LoadBalancer**, and service-to-service communication using **OpenFeign**.

## Services

| Service | Folder | Port | Eureka Name |
| --- | --- | --- | --- |
| Eureka Server | [eureka-server](./eureka-server/) | `8761` | — |
| Student Service | [student-service](./student-service/) | `8081` | `STUDENT-SERVICE` |
| Course Service | [course-service](./course-service/) | `8082` | `COURSE-SERVICE` |
| Marks Service | [marks-service](./marks-service/) | `8083` | `MARKS-SERVICE` |

## Exercises Covered

- **Exercise 1**: Eureka Discovery Server (`@EnableEurekaServer` on port `8761`).
- **Exercise 2**: `STUDENT-SERVICE` registered with Eureka.
- **Exercise 3**: `COURSE-SERVICE` registered with Eureka.
- **Exercise 4**: `MARKS-SERVICE` registered with Eureka.
- **Exercise 5**: Verify registered instances on the Eureka dashboard (`http://localhost:8761`).
- **Exercise 6**: `MARKS-SERVICE` calls `STUDENT-SERVICE` and `COURSE-SERVICE` using `@FeignClient` (OpenFeign + Spring Cloud LoadBalancer resolves service names via Eureka).

## Run Order

Start `eureka-server` **first**, then start the three client services in separate terminals:

```bash
# 1. Eureka Server
cd eureka-server && mvn spring-boot:run

# 2. Student Service
cd student-service && mvn spring-boot:run

# 3. Course Service
cd course-service && mvn spring-boot:run

# 4. Marks Service
cd marks-service && mvn spring-boot:run
```

## Verify

- **Eureka Dashboard**: `http://localhost:8761` (shows `STUDENT-SERVICE`, `COURSE-SERVICE`, `MARKS-SERVICE`)
- **OpenFeign Call**: `GET http://localhost:8083/marks/details/1` — returns marks combined with student and course details fetched from the other two services.
