package com.wtn.jpaadvanced.controller;

import com.wtn.jpaadvanced.entity.Course;
import com.wtn.jpaadvanced.entity.Department;
import com.wtn.jpaadvanced.entity.Student;
import com.wtn.jpaadvanced.repository.CourseRepository;
import com.wtn.jpaadvanced.repository.DepartmentRepository;
import com.wtn.jpaadvanced.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class StudentController {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private CourseRepository courseRepository;

    // Basic endpoints to add and view departments, courses, and students
    @PostMapping("/departments")
    public Department addDepartment(@RequestBody Department department) {
        return departmentRepository.save(department);
    }

    @GetMapping("/departments")
    public List<Department> getAllDepartments() {
        return departmentRepository.findAll();
    }

    @PostMapping("/courses")
    public Course addCourse(@RequestBody Course course) {
        return courseRepository.save(course);
    }

    @GetMapping("/courses")
    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    @PostMapping("/students")
    public Student addStudent(@RequestBody Student student) {
        return studentRepository.save(student);
    }

    @GetMapping("/students")
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Exercise 1: Pagination
    @GetMapping("/students/page")
    public Page<Student> getStudentsByPage(@RequestParam(defaultValue = "0") int page,
                                           @RequestParam(defaultValue = "2") int size) {
        return studentRepository.findAll(PageRequest.of(page, size));
    }

    // Exercise 1: Sort by name
    @GetMapping("/students/sort/name")
    public List<Student> sortByName() {
        return studentRepository.findAll(Sort.by("studentName").ascending());
    }

    // Exercise 1: Sort by marks (highest first)
    @GetMapping("/students/sort/marks")
    public List<Student> sortByMarks() {
        return studentRepository.findAll(Sort.by("marks").descending());
    }

    // Exercise 1: Students by department
    @GetMapping("/students/department/{deptName}")
    public List<Student> getByDepartment(@PathVariable String deptName) {
        return studentRepository.findByDepartmentDepartmentName(deptName);
    }

    // Exercise 3: Custom JPQL queries
    @GetMapping("/students/jpql/department/{deptName}")
    public List<Student> jpqlByDepartment(@PathVariable String deptName) {
        return studentRepository.findStudentsByDepartmentName(deptName);
    }

    @GetMapping("/students/jpql/marks/{marks}")
    public List<Student> jpqlByMarksAbove(@PathVariable double marks) {
        return studentRepository.findStudentsWithMarksAbove(marks);
    }

    @GetMapping("/students/jpql/city/{city}")
    public List<Student> jpqlByCity(@PathVariable String city) {
        return studentRepository.findStudentsByCity(city);
    }

    @GetMapping("/students/jpql/course/{courseName}")
    public List<Student> jpqlByCourse(@PathVariable String courseName) {
        return studentRepository.findStudentsByCourseName(courseName);
    }
}
