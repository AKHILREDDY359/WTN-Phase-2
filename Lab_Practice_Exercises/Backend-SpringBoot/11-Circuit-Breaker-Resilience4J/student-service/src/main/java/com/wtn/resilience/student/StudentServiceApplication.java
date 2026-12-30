package com.wtn.resilience.student;

import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@SpringBootApplication
@RestController
public class StudentServiceApplication {

    private final RestTemplate restTemplate = new RestTemplate();

    public static void main(String[] args) {
        SpringApplication.run(StudentServiceApplication.class, args);
    }

    @GetMapping("/students/courses")
    @CircuitBreaker(name = "courseService", fallbackMethod = "courseFallback")
    public List<String> getStudentCourses() {
        return restTemplate.getForObject("http://localhost:8087/courses", List.class);
    }

    public List<String> courseFallback(Throwable ex) {
        return List.of("Fallback: Course Service is temporarily unavailable. Please try again later.");
    }
}
