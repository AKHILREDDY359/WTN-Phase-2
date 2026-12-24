# 06 - API Documentation using OpenAPI

Simple Spring Boot Student Management API documented using **Springdoc OpenAPI** and **Swagger UI**.

## Exercises Covered

- **Exercise 1**: Integrated `springdoc-openapi-starter-webmvc-ui` (`2.6.0`) and [OpenApiConfig.java](./src/main/java/com/wtn/openapi/config/OpenApiConfig.java).
- **Exercise 2**: Documented `GET`, `POST`, `PUT`, and `DELETE` endpoints in [StudentController.java](./src/main/java/com/wtn/openapi/controller/StudentController.java).
- **Exercise 3**: Added `@Tag`, `@Operation`, `@Parameter`, `@ApiResponse` / `@ApiResponses`, and `@Schema` descriptions and examples.
- **Exercise 4**: Open Swagger UI in your browser and execute the APIs.

## Run

```bash
cd Hands-On-Lab-Exercises/BACKEND-HANDS-ON-LAB-EXERCISES/06-API-Documentation-OpenAPI
mvn spring-boot:run
```

## Swagger UI & OpenAPI Spec

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`

## Endpoints

| Method | Path | Description | Status Codes |
| --- | --- | --- | --- |
| `GET` | `/students` | Get all students | `200` |
| `GET` | `/students/{id}` | Get student by ID | `200`, `404` |
| `POST` | `/students` | Add a new student | `201`, `409` |
| `PUT` | `/students/{id}` | Update a student | `200`, `404` |
| `DELETE` | `/students/{id}` | Delete a student | `200`, `404` |
