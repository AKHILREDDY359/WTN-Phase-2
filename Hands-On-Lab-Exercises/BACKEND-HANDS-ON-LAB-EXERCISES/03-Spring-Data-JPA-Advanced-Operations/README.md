# 03 - Spring Data JPA Advanced Operations

Simple Spring Boot + MySQL project (`studentjpa_advanced` database) covering pagination, sorting, entity relationships, and custom JPQL queries.

## Run

Set your MySQL password and start the app:

```bash
cd Hands-On-Lab-Exercises/BACKEND-HANDS-ON-LAB-EXERCISES/03-Spring-Data-JPA-Advanced-Operations
export MYSQL_PASSWORD="your_mysql_password"
mvn spring-boot:run
```

App runs on `http://localhost:8080`. Tables created automatically: `addresses`, `departments`, `courses`, `students`, and `student_courses`.

## Entity Relationships (Exercise 2)
- **One-to-One**: `Student` ↔ `Address`
- **One-to-Many / Many-to-One**: `Department` ↔ `Student`
- **Many-to-Many**: `Student` ↔ `Course` (join table `student_courses`)

## Endpoints

### Setup Data
| Method | Path | Purpose |
| --- | --- | --- |
| `POST` / `GET` | `/departments` | Add or list departments |
| `POST` / `GET` | `/courses` | Add or list courses |
| `POST` / `GET` | `/students` | Add or list students |

### Exercise 1 — Pagination & Sorting
| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/students/page?page=0&size=2` | Display students page by page |
| `GET` | `/students/sort/name` | Sort students by name (ascending) |
| `GET` | `/students/sort/marks` | Sort students by marks (descending) |
| `GET` | `/students/department/{deptName}` | Get students by department |

### Exercise 3 — Custom JPQL Queries
| Method | Path | Query |
| --- | --- | --- |
| `GET` | `/students/jpql/department/{deptName}` | Students in a department |
| `GET` | `/students/jpql/marks/{marks}` | Students with marks above a value |
| `GET` | `/students/jpql/city/{city}` | Students living in a city |
| `GET` | `/students/jpql/course/{courseName}` | Students enrolled in a course |

## Sample POST Body (`POST /students`)

```json
{
  "studentName": "Ananya Rao",
  "email": "ananya@example.edu",
  "marks": 92.5,
  "address": { "street": "Park St", "city": "Bengaluru", "state": "KA" },
  "department": { "departmentId": 1 },
  "courses": [{ "courseId": 1 }, { "courseId": 2 }]
}
```
