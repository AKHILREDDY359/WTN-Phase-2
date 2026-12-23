# 02 - Spring Data JPA and MySQL

Simple Spring Boot project connected to MySQL database `studentdb` using Spring Data JPA.

## Run

Set your MySQL password and start the app:

```bash
cd Hands-On-Lab-Exercises/BACKEND-HANDS-ON-LAB-EXERCISES/02-Spring-Data-JPA-MySQL
export MYSQL_PASSWORD="your_mysql_password"
mvn spring-boot:run
```

App runs on `http://localhost:8080`. The `studentdb` database and `students` table are created automatically.

## Endpoints

### Exercise 1 — Basic JPA Methods
| Method | Path | JPA Method |
| --- | --- | --- |
| `POST` | `/students` | `save()` |
| `GET` | `/students` | `findAll()` |
| `GET` | `/students/{id}` | `findById()` |
| `DELETE` | `/students/{id}` | `deleteById()` |

### Exercise 2 — Custom Finder Methods
| Method | Path | Repository Method |
| --- | --- | --- |
| `GET` | `/students/department/{department}` | `findByDepartment()` |
| `GET` | `/students/name/{name}` | `findByStudentName()` |
| `GET` | `/students/marks/{marks}` | `findByMarksGreaterThan()` |

## Sample POST Body

```json
{
  "studentName": "Ananya Rao",
  "department": "CSE",
  "email": "ananya@example.edu",
  "marks": 88.5
}
```

## Exercise 3 — Verify in MySQL

Run the queries in `sql/studentdb.sql`:

```sql
USE studentdb;
SHOW TABLES;
DESC students;
SELECT * FROM students;
```
