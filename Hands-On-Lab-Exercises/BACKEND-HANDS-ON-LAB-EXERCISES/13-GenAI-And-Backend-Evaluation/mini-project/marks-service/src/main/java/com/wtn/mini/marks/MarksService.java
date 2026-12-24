package com.wtn.mini.marks;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class MarksService {

    private final MarksRepository marksRepository;
    private final StudentClient studentClient;
    private final CourseClient courseClient;
    private final List<String> receivedEvents = new ArrayList<>();

    public MarksService(MarksRepository marksRepository, StudentClient studentClient, CourseClient courseClient) {
        this.marksRepository = marksRepository;
        this.studentClient = studentClient;
        this.courseClient = courseClient;
    }

    public Marks addMarks(Marks marks) {
        return marksRepository.save(marks);
    }

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    @CircuitBreaker(name = "detailsBreaker", fallbackMethod = "detailsFallback")
    public Map<String, Object> getMarksWithDetails(Integer id) {
        Marks marks = marksRepository.findById(id).orElse(null);
        if (marks == null) {
            return Map.of("error", "Marks not found with id: " + id);
        }
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("marksId", marks.getMarksId());
        result.put("score", marks.getScore());
        result.put("student", studentClient.getStudentById(marks.getStudentId()));
        result.put("course", courseClient.getCourseById(marks.getCourseId()));
        return result;
    }

    public Map<String, Object> detailsFallback(Integer id, Throwable ex) {
        return Map.of("marksId", id, "message", "Dependent service unavailable. Showing fallback response.");
    }

    @KafkaListener(topics = "student-events", groupId = "mini-marks-group")
    public void onStudentEvent(String message) {
        receivedEvents.add(message);
        System.out.println("Marks Service received event: " + message);
    }

    public List<String> getReceivedEvents() {
        return receivedEvents;
    }
}
