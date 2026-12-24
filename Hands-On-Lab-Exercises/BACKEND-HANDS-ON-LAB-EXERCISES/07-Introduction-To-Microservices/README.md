# 07 - Introduction to Microservices

Simple monolithic Student Management Spring Boot application containing four modules in a single project, along with module dependency analysis, architecture diagram, and comparison against microservices.

## Exercise 1 — Monolithic Application Modules

All four modules run inside one Spring Boot application (`MonolithStudentApplication`):

| Module | Endpoints | Package |
| --- | --- | --- |
| Department Module | `GET /departments`, `POST /departments` | `com.wtn.monolith.department` |
| Course Module | `GET /courses`, `POST /courses` | `com.wtn.monolith.course` |
| Student Module | `GET /students`, `POST /students` | `com.wtn.monolith.student` |
| Marks Module | `GET /marks`, `POST /marks` | `com.wtn.monolith.marks` |

### Run

```bash
cd Hands-On-Lab-Exercises/BACKEND-HANDS-ON-LAB-EXERCISES/07-Introduction-To-Microservices
mvn spring-boot:run
```

## Exercise 2 — Dependencies Between Modules

- **Department Module**: Independent (no dependency on other modules).
- **Course Module**: Independent (no dependency on other modules).
- **Student Module**: Depends on **Department Module** (`departmentId`) and **Course Module** (`courseId`).
- **Marks Module**: Depends on **Student Module** (`studentId`) and **Course Module** (`courseId`).

Because everything is inside one codebase, modules call each other directly via `@Autowired` controller references.

## Exercise 3 — Monolithic Architecture Diagram

```text
+-------------------------------------------------------------------+
|                         Client / Postman                          |
+---------------------------------+---------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|             Single Spring Boot Application (One JAR)              |
|                                                                   |
|   +------------------+   +------------------+                     |
|   | Department       |   | Course           |                     |
|   | Module           |   | Module           |                     |
|   +--------+---------+   +----+--------+----+                     |
|            ^                  ^        ^                          |
|            |                  |        |                          |
|   +--------+------------------+--+  +--+------------------+       |
|   | Student Module               |<-| Marks Module        |       |
|   +------------------------------+  +---------------------+       |
+---------------------------------+---------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                  Single Shared Database / Storage                 |
+-------------------------------------------------------------------+
```

```mermaid
flowchart TD
    Client["Client / Postman"] --> App["Single Spring Boot Application (Monolith)"]
    subgraph App
        Dept["Department Module"]
        Course["Course Module"]
        Student["Student Module"]
        Marks["Marks Module"]
        Student --> Dept
        Student --> Course
        Marks --> Student
        Marks --> Course
    end
    App --> DB[("Single Shared Database / Storage")]
```

## Exercise 4 — Monolithic vs Microservices Architecture

| Feature | Monolithic Architecture | Microservices Architecture |
| --- | --- | --- |
| **Structure** | Single application with all modules together | Multiple small, independent services |
| **Deployment** | Deployed as one single JAR/WAR | Each service is deployed independently |
| **Scaling** | Must scale the entire application | Scale only the service that needs more capacity |
| **Database** | Usually one shared database | Each service typically owns its own database |
| **Fault Isolation** | One crash can bring down the whole app | Failure in one service does not stop others |
| **Technology Stack** | Single language/framework | Different services can use different stacks |
| **Development Complexity** | Simple to start and test locally | More complex (network calls, service discovery, API gateway) |
| **Best For** | Small projects and early prototypes | Large, growing systems with multiple teams |
