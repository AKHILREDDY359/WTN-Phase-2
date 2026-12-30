# 08 - Convert Monolith into Microservices

Splits the monolithic Student Management application into **three independent Spring Boot microservices**, each with its own port, controller, service, repository, and MySQL database.

## Services

| Service | Folder | Port | MySQL Database |
| --- | --- | --- | --- |
| Student Service | [student-service](./student-service/) | `8081` | `student_service_db` |
| Course Service | [course-service](./course-service/) | `8082` | `course_service_db` |
| Marks Service | [marks-service](./marks-service/) | `8083` | `marks_service_db` |

## Exercises Covered

- **Exercise 1**: Three independent Spring Boot Maven projects (`student-service`, `course-service`, `marks-service`).
- **Exercise 2**: Separate `Controller`, `Service`, and `Repository` classes in each service.
- **Exercise 3**: Separate MySQL databases (`student_service_db`, `course_service_db`, `marks_service_db`), auto-created on startup.
- **Exercise 4**: Test each service independently using Postman.

## Run Each Service

Open three separate terminals, set `MYSQL_PASSWORD`, and run each service:

```bash
export MYSQL_PASSWORD="your_mysql_password"

# Terminal 1
cd student-service && mvn spring-boot:run

# Terminal 2
cd course-service && mvn spring-boot:run

# Terminal 3
cd marks-service && mvn spring-boot:run
```

## Postman Endpoints (Exercise 4)

### Student Service (`http://localhost:8081`)
- `POST /students` — body: `{"studentName": "Ananya Rao", "department": "CSE", "email": "ananya@example.edu"}`
- `GET /students`
- `GET /students/1`
- `DELETE /students/1`

### Course Service (`http://localhost:8082`)
- `POST /courses` — body: `{"courseName": "Spring Boot", "credits": 4}`
- `GET /courses`
- `GET /courses/1`
- `DELETE /courses/1`

### Marks Service (`http://localhost:8083`)
- `POST /marks` — body: `{"studentId": 1, "courseId": 1, "score": 92.5}`
- `GET /marks`
- `GET /marks/student/1`
- `DELETE /marks/1`
