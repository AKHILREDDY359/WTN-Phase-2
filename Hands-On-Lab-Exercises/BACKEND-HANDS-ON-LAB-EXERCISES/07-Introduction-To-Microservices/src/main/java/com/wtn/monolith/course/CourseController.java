package com.wtn.monolith.course;

import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/courses")
public class CourseController {

    private List<Course> courses = new ArrayList<>();

    public CourseController() {
        courses.add(new Course(10, "Java Programming"));
        courses.add(new Course(20, "Spring Boot"));
    }

    @GetMapping
    public List<Course> getAllCourses() {
        return courses;
    }

    @PostMapping
    public Course addCourse(@RequestBody Course course) {
        courses.add(course);
        return course;
    }

    public Course findById(int id) {
        for (Course c : courses) {
            if (c.getCourseId() == id) {
                return c;
            }
        }
        return null;
    }
}
