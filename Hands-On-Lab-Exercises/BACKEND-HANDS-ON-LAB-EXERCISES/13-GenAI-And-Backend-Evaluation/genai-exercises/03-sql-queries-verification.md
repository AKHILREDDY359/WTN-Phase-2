# Exercise 3: Sample SQL Queries & Verification

Sample queries tested against the `studentdb.students` table created in Exercise 02.

```sql
USE studentdb;

-- 1. View all students
SELECT * FROM students;

-- 2. Filter students by department
SELECT student_id, student_name, marks
FROM students
WHERE department = 'CSE';

-- 3. Students scoring above 80, sorted highest first
SELECT student_name, department, marks
FROM students
WHERE marks > 80
ORDER BY marks DESC;

-- 4. Count and average marks per department
SELECT department, COUNT(*) AS total_students, ROUND(AVG(marks), 2) AS avg_marks
FROM students
GROUP BY department;

-- 5. Top scorer using subquery
SELECT student_name, marks
FROM students
WHERE marks = (SELECT MAX(marks) FROM students);
```

## Verification Output (`studentdb.students`)

- Query 1 returned 3 rows (`Ananya Rao` CSE 88.5, `Vikram Nair` ECE 72, `Kiran Das` CSE 91).
- Query 2 returned 2 CSE students (`Ananya Rao`, `Kiran Das`).
- Query 3 returned `Kiran Das` (91) then `Ananya Rao` (88.5).
- Query 4 returned `CSE: 2, avg 89.75` and `ECE: 1, avg 72.00`.
- Query 5 returned `Kiran Das` (91).
