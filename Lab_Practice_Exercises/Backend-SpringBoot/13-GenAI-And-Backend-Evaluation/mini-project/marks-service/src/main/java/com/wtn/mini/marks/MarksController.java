package com.wtn.mini.marks;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/marks")
@Tag(name = "Marks Management API")
public class MarksController {

    private final MarksService marksService;

    public MarksController(MarksService marksService) {
        this.marksService = marksService;
    }

    @PostMapping
    @Operation(summary = "Add marks for a student and course")
    public Marks addMarks(@RequestBody Marks marks) {
        return marksService.addMarks(marks);
    }

    @GetMapping
    @Operation(summary = "List all marks")
    public List<Marks> getAll() {
        return marksService.getAllMarks();
    }

    @GetMapping("/details/{id}")
    @Operation(summary = "Get marks with student and course details (Feign + Resilience4J)")
    public Map<String, Object> getDetails(@PathVariable Integer id) {
        return marksService.getMarksWithDetails(id);
    }

    @GetMapping("/events")
    @Operation(summary = "View student registration events received from Kafka")
    public List<String> getEvents() {
        return marksService.getReceivedEvents();
    }
}
