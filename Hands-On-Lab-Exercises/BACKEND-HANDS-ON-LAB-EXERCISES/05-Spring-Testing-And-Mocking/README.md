# 05 - Spring Testing and Mocking

Simple Spring Boot project demonstrating unit testing with JUnit 5 & Mockito and REST endpoint integration testing with `MockMvc`.

## Exercises Covered

- **Exercise 1**: JUnit 5 test cases for `StudentService` ([StudentServiceTest.java](./src/test/java/com/wtn/testing/service/StudentServiceTest.java)).
- **Exercise 2**: Tests for student creation, retrieval, student not found, and deletion.
- **Exercise 3**: Mockito annotations and methods — `@Mock`, `@InjectMocks`, `when()`, `thenReturn()`, `verify()`.
- **Exercise 4**: Integration tests for REST endpoints using `MockMvc` ([StudentControllerIntegrationTest.java](./src/test/java/com/wtn/testing/controller/StudentControllerIntegrationTest.java)).

## Run Tests

```bash
cd Hands-On-Lab-Exercises/BACKEND-HANDS-ON-LAB-EXERCISES/05-Spring-Testing-And-Mocking
mvn test
```

## Run App (Optional)

```bash
mvn spring-boot:run
```

Server starts at `http://localhost:8080` using the in-memory repository.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/students` | Create a student (`201 Created`) |
| `GET` | `/students` | List all students (`200 OK`) |
| `GET` | `/students/{id}` | Get student by ID (`200 OK` / `404 Not Found`) |
| `DELETE` | `/students/{id}` | Delete student by ID (`200 OK` / `404 Not Found`) |
