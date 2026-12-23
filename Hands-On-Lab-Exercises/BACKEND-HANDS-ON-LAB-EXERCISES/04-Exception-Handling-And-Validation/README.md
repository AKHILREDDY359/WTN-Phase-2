# 04 - Exception Handling and REST API Validation

Demonstrates custom exceptions, global exception handling with `@ControllerAdvice`, and request validation using `@Valid`.

## Exercises Covered

- **Exercise 1**: Custom exceptions:
  - `StudentNotFoundException`
  - `DuplicateStudentException`
  - `InvalidMarksException`
- **Exercise 2**: `GlobalExceptionHandler` using `@ControllerAdvice` and `@ExceptionHandler`.
- **Exercise 3**: Validation annotations on `Student` (`@NotBlank`, `@Email`, `@Min`, `@Max`) with `@Valid`.

## Run

```bash
cd Hands-On-Lab-Exercises/BACKEND-HANDS-ON-LAB-EXERCISES/04-Exception-Handling-And-Validation
mvn spring-boot:run
```

Server starts at `http://localhost:8080`.

## Endpoints

| Method | Path | Test Case | Status |
| --- | --- | --- | --- |
| `GET` | `/students` | List seeded students (`101`, `102`) | `200 OK` |
| `GET` | `/students/999` | Throws `StudentNotFoundException` | `404 Not Found` |
| `POST` | `/students` | Valid student | `200 OK` |
| `POST` | `/students` | Existing `studentId` (`DuplicateStudentException`) | `409 Conflict` |
| `POST` | `/students` | Empty name / invalid email / marks out of 0–100 (`@Valid`) | `400 Bad Request` |
| `PUT` | `/students/101/marks/120` | Throws `InvalidMarksException` | `400 Bad Request` |
| `PUT` | `/students/101/marks/95` | Updates marks | `200 OK` |

## Sample POST Body (Valid)

```json
{
  "studentId": 103,
  "studentName": "Kiran Das",
  "department": "IT",
  "email": "kiran@example.edu",
  "marks": 91
}
```
