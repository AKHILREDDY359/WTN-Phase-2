# Exercise 4: Spring Boot Service Code Review

## Before (Original Service Class)

```java
@Service
public class StudentService {
    @Autowired
    StudentRepository repo;

    public Student getStudent(int id) {
        return repo.findById(id).get();
    }

    public Student save(Student s) {
        return repo.save(s);
    }
}
```

## Issues Identified & Improvements

| Issue | Why It Matters | Recommended Fix |
| --- | --- | --- |
| Field injection (`@Autowired` on field) | Harder to unit test without Spring context | Use constructor injection (`private final StudentRepository repo;`) |
| `.get()` on `Optional` | Throws generic `NoSuchElementException` (HTTP 500) if missing | Use `.orElseThrow(() -> new StudentNotFoundException(...))` |
| No input validation | Null or invalid values could be saved | Validate fields with `@Valid` (`@NotBlank`, `@Email`) |
| Generic method/variable names (`repo`, `s`) | Reduces readability | Use clear names (`studentRepository`, `student`) |
| No logging or event publishing | Hard to trace errors or notify other services | Log key actions and publish Kafka events on registration |

## After (Improved Version)

```java
@Service
public class StudentService {
    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Student getStudentById(Integer id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException("Student not found with id: " + id));
    }

    public Student registerStudent(Student student) {
        return studentRepository.save(student);
    }
}
```
