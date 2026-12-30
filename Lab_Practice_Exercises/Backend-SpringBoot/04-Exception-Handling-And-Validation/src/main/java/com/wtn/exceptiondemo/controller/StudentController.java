package com.wtn.exceptiondemo.controller;

import com.wtn.exceptiondemo.exception.DuplicateStudentException;
import com.wtn.exceptiondemo.exception.InvalidMarksException;
import com.wtn.exceptiondemo.exception.StudentNotFoundException;
import com.wtn.exceptiondemo.model.Student;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {

    private List<Student> students = new ArrayList<>();

    public StudentController() {
        students.add(new Student(101, "Ananya Rao", "CSE", "ananya@example.edu", 88.5));
        students.add(new Student(102, "Vikram Nair", "ECE", "vikram@example.edu", 82.0));
    }

    @GetMapping
    public List<Student> getAllStudents() {
        return students;
    }

    @GetMapping("/{id}")
    public Student getStudentById(@PathVariable int id) {
        for (Student s : students) {
            if (s.getStudentId() == id) {
                return s;
            }
        }
        throw new StudentNotFoundException("Student not found with id: " + id);
    }

    @PostMapping
    public Student addStudent(@Valid @RequestBody Student student) {
        for (Student s : students) {
            if (s.getStudentId() == student.getStudentId()) {
                throw new DuplicateStudentException("Student already exists with id: " + student.getStudentId());
            }
        }
        students.add(student);
        return student;
    }

    @PutMapping("/{id}/marks/{marks}")
    public Student updateMarks(@PathVariable int id, @PathVariable double marks) {
        if (marks < 0 || marks > 100) {
            throw new InvalidMarksException("Marks must be between 0 and 100");
        }
        for (Student s : students) {
            if (s.getStudentId() == id) {
                s.setMarks(marks);
                return s;
            }
        }
        throw new StudentNotFoundException("Student not found with id: " + id);
    }
}
