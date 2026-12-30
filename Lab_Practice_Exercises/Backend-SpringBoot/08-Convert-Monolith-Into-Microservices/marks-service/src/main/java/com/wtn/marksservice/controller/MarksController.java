package com.wtn.marksservice.controller;

import com.wtn.marksservice.model.Marks;
import com.wtn.marksservice.service.MarksService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/marks")
public class MarksController {

    @Autowired
    private MarksService marksService;

    @PostMapping
    public Marks addMarks(@RequestBody Marks marks) {
        return marksService.addMarks(marks);
    }

    @GetMapping
    public List<Marks> getAllMarks() {
        return marksService.getAllMarks();
    }

    @GetMapping("/student/{studentId}")
    public List<Marks> getMarksByStudentId(@PathVariable Integer studentId) {
        return marksService.getMarksByStudentId(studentId);
    }

    @DeleteMapping("/{id}")
    public String deleteMarks(@PathVariable Integer id) {
        return marksService.deleteMarks(id);
    }
}
