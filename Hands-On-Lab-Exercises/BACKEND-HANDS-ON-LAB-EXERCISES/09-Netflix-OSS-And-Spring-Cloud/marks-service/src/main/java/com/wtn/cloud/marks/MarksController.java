package com.wtn.cloud.marks;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/marks")
public class MarksController {

    @Autowired
    private StudentClient studentClient;

    @Autowired
    private CourseClient courseClient;

    private List<Marks> marksList = new ArrayList<>();

    public MarksController() {
        marksList.add(new Marks(1, 1, 20, 92.5));
        marksList.add(new Marks(2, 2, 10, 84.0));
    }

    @GetMapping
    public List<Marks> getAllMarks() {
        return marksList;
    }

    // Exercise 6: Calls STUDENT-SERVICE and COURSE-SERVICE using OpenFeign + LoadBalancer
    @GetMapping("/details/{id}")
    public Map<String, Object> getMarksWithDetails(@PathVariable int id) {
        Marks found = null;
        for (Marks m : marksList) {
            if (m.getMarksId() == id) {
                found = m;
                break;
            }
        }
        if (found == null) {
            return Map.of("error", "Marks not found with id: " + id);
        }

        Map<String, Object> student = studentClient.getStudentById(found.getStudentId());
        Map<String, Object> course = courseClient.getCourseById(found.getCourseId());

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("marksId", found.getMarksId());
        result.put("score", found.getScore());
        result.put("student", student);
        result.put("course", course);
        return result;
    }
}
