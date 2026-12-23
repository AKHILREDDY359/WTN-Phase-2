# Spring REST API Fundamentals — Student Management API

Spring Boot REST API supporting full in-memory CRUD operations for students.

## Run

```bash
cd Hands-On-Lab-Exercises/BACKEND-HANDS-ON-LAB-EXERCISES/01-Spring-REST-API-Fundamentals
mvn spring-boot:run
```

Server starts at `http://localhost:8080`.

## Endpoints

| Method | Path | Purpose | Status Codes |
| --- | --- | --- | --- |
| `GET` | `/students` | List all students | `200 OK` |
| `GET` | `/students/{id}` | Fetch one student | `200 OK`, `404 Not Found` |
| `POST` | `/students` | Create a student (`studentId` auto-assigned if omitted) | `201 Created`, `409 Conflict` |
| `PUT` | `/students/{id}` | Update a student | `200 OK`, `404 Not Found` |
| `DELETE` | `/students/{id}` | Delete a student | `200 OK`, `404 Not Found` |

## Postman (Exercise 2)

Import `postman/Student-Management-API.postman_collection.json` into Postman, ensure the app is running, and execute the five requests in order.
