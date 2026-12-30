package com.wtn.kafka.student;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {

    @Autowired
    private StudentEventProducer producer;

    private List<Student> students = new ArrayList<>();

    @PostMapping
    public String registerStudent(@RequestBody Student student) {
        students.add(student);
        producer.sendStudentEvent(student);
        return "Student registered and event published to student-events: " + student.getStudentName();
    }

    @GetMapping
    public List<Student> getAllStudents() {
        return students;
    }
}
