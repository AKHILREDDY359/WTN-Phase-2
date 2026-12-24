package com.wtn.monolith.student;

import com.wtn.monolith.course.CourseController;
import com.wtn.monolith.department.DepartmentController;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {

    // Dependency on Department and Course modules
    @Autowired
    private DepartmentController departmentController;

    @Autowired
    private CourseController courseController;

    private List<Student> students = new ArrayList<>();

    public StudentController() {
        students.add(new Student(101, "Ananya Rao", 1, 20));
        students.add(new Student(102, "Vikram Nair", 2, 10));
    }

    @GetMapping
    public List<Student> getAllStudents() {
        return students;
    }

    @PostMapping
    public String addStudent(@RequestBody Student student) {
        if (departmentController.findById(student.getDepartmentId()) == null) {
            return "Invalid departmentId: " + student.getDepartmentId();
        }
        if (courseController.findById(student.getCourseId()) == null) {
            return "Invalid courseId: " + student.getCourseId();
        }
        students.add(student);
        return "Student added: " + student.getStudentName();
    }

    public Student findById(int id) {
        for (Student s : students) {
            if (s.getStudentId() == id) {
                return s;
            }
        }
        return null;
    }
}
