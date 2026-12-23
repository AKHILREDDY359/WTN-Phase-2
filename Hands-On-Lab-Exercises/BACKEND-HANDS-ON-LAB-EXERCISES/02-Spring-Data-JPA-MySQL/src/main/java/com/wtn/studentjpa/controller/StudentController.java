package com.wtn.studentjpa.controller;

import com.wtn.studentjpa.entity.Student;
import com.wtn.studentjpa.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {

    @Autowired
    private StudentRepository studentRepository;

    // Exercise 1: save()
    @PostMapping
    public Student addStudent(@RequestBody Student student) {
        return studentRepository.save(student);
    }

    // Exercise 1: findAll()
    @GetMapping
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Exercise 1: findById()
    @GetMapping("/{id}")
    public Student getStudentById(@PathVariable Integer id) {
        return studentRepository.findById(id).orElse(null);
    }

    // Exercise 1: deleteById()
    @DeleteMapping("/{id}")
    public String deleteStudent(@PathVariable Integer id) {
        studentRepository.deleteById(id);
        return "Student deleted with id: " + id;
    }

    // Exercise 2: findByDepartment()
    @GetMapping("/department/{department}")
    public List<Student> getByDepartment(@PathVariable String department) {
        return studentRepository.findByDepartment(department);
    }

    // Exercise 2: findByStudentName()
    @GetMapping("/name/{name}")
    public List<Student> getByStudentName(@PathVariable String name) {
        return studentRepository.findByStudentName(name);
    }

    // Exercise 2: findByMarksGreaterThan()
    @GetMapping("/marks/{marks}")
    public List<Student> getByMarksGreaterThan(@PathVariable double marks) {
        return studentRepository.findByMarksGreaterThan(marks);
    }
}
