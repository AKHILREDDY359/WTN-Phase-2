package com.wtn.openapi.controller;

import com.wtn.openapi.model.Student;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/students")
@Tag(name = "Student Controller", description = "CRUD operations for managing students")
public class StudentController {

    private List<Student> students = new ArrayList<>();

    public StudentController() {
        students.add(new Student(101, "Ananya Rao", "CSE", "ananya@example.edu", 88.5));
        students.add(new Student(102, "Vikram Nair", "ECE", "vikram@example.edu", 82.0));
    }

    @GetMapping
    @Operation(summary = "Get all students", description = "Returns the list of all students")
    @ApiResponse(responseCode = "200", description = "List of students returned")
    public List<Student> getAllStudents() {
        return students;
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get student by ID", description = "Returns a single student matching the given ID")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Student found",
                    content = @Content(schema = @Schema(implementation = Student.class))),
            @ApiResponse(responseCode = "404", description = "Student not found", content = @Content)
    })
    public ResponseEntity<Student> getStudentById(
            @Parameter(description = "ID of the student", example = "101") @PathVariable int id) {
        for (Student s : students) {
            if (s.getStudentId() == id) {
                return ResponseEntity.ok(s);
            }
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping
    @Operation(summary = "Add a new student", description = "Creates a new student record")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Student created",
                    content = @Content(schema = @Schema(implementation = Student.class))),
            @ApiResponse(responseCode = "409", description = "Student ID already exists", content = @Content)
    })
    public ResponseEntity<Student> addStudent(@RequestBody Student student) {
        for (Student s : students) {
            if (s.getStudentId() == student.getStudentId()) {
                return ResponseEntity.status(HttpStatus.CONFLICT).build();
            }
        }
        students.add(student);
        return ResponseEntity.status(HttpStatus.CREATED).body(student);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a student", description = "Updates an existing student by ID")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Student updated",
                    content = @Content(schema = @Schema(implementation = Student.class))),
            @ApiResponse(responseCode = "404", description = "Student not found", content = @Content)
    })
    public ResponseEntity<Student> updateStudent(
            @Parameter(description = "ID of the student to update", example = "101") @PathVariable int id,
            @RequestBody Student updated) {
        for (Student s : students) {
            if (s.getStudentId() == id) {
                s.setStudentName(updated.getStudentName());
                s.setDepartment(updated.getDepartment());
                s.setEmail(updated.getEmail());
                s.setMarks(updated.getMarks());
                return ResponseEntity.ok(s);
            }
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a student", description = "Deletes a student by ID")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Student deleted"),
            @ApiResponse(responseCode = "404", description = "Student not found")
    })
    public ResponseEntity<String> deleteStudent(
            @Parameter(description = "ID of the student to delete", example = "102") @PathVariable int id) {
        for (int i = 0; i < students.size(); i++) {
            if (students.get(i).getStudentId() == id) {
                students.remove(i);
                return ResponseEntity.ok("Deleted student with id: " + id);
            }
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Student not found with id: " + id);
    }
}
