package com.wtn.courseservice.service;

import com.wtn.courseservice.model.Course;
import com.wtn.courseservice.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    public Course addCourse(Course course) {
        return courseRepository.save(course);
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course getCourseById(Integer id) {
        return courseRepository.findById(id).orElse(null);
    }

    public String deleteCourse(Integer id) {
        courseRepository.deleteById(id);
        return "Deleted course with id: " + id;
    }
}
