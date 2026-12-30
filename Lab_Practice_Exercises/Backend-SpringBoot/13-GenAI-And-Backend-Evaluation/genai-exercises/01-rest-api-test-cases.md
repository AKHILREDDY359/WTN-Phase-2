# Exercise 1: Sample REST API Test Cases (Generated with GenAI)

Sample test cases for the Student Management REST API (`http://localhost:8080/api/students`).

| ID | Scenario | Method & URL | Request Body | Expected Status | Expected Result |
| --- | --- | --- | --- | --- | --- |
| TC-01 | Register valid student | `POST /api/students` | `{"studentName":"Ananya Rao","department":"CSE","email":"ananya@example.edu"}` | `200` / `201` | Saved student with auto-generated `studentId` |
| TC-02 | Get all students | `GET /api/students` | — | `200` | JSON array of students |
| TC-03 | Get existing student by ID | `GET /api/students/1` | — | `200` | Matching student JSON |
| TC-04 | Get non-existent student | `GET /api/students/999` | — | `404` | Error message: student not found |
| TC-05 | Empty student name | `POST /api/students` | `{"studentName":"","department":"CSE","email":"a@example.edu"}` | `400` | Validation error on `studentName` |
| TC-06 | Invalid email format | `POST /api/students` | `{"studentName":"Ravi","department":"ECE","email":"not-an-email"}` | `400` | Validation error on `email` |
| TC-07 | Marks out of range | `POST /api/marks` | `{"studentId":1,"courseId":1,"score":120}` | `400` | Validation error: marks must be 0–100 |
| TC-08 | Delete existing student | `DELETE /api/students/1` | — | `200` | Confirmation message |
| TC-09 | Fetch deleted student | `GET /api/students/1` | — | `404` | Student not found |
| TC-10 | Course service down (Circuit Breaker) | `GET /api/marks/details/1` | — | `200` | Fallback response returned gracefully |
