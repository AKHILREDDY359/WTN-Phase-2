package com.wtn.monolith.marks;

import com.wtn.monolith.course.CourseController;
import com.wtn.monolith.student.StudentController;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/marks")
public class MarksController {

    // Dependency on Student and Course modules
    @Autowired
    private StudentController studentController;

    @Autowired
    private CourseController courseController;

    private List<Marks> marksList = new ArrayList<>();

    public MarksController() {
        marksList.add(new Marks(1, 101, 20, 91.5));
        marksList.add(new Marks(2, 102, 10, 84.0));
    }

    @GetMapping
    public List<Marks> getAllMarks() {
        return marksList;
    }

    @PostMapping
    public String addMarks(@RequestBody Marks marks) {
        if (studentController.findById(marks.getStudentId()) == null) {
            return "Invalid studentId: " + marks.getStudentId();
        }
        if (courseController.findById(marks.getCourseId()) == null) {
            return "Invalid courseId: " + marks.getCourseId();
        }
        marksList.add(marks);
        return "Marks added for studentId: " + marks.getStudentId();
    }
}
