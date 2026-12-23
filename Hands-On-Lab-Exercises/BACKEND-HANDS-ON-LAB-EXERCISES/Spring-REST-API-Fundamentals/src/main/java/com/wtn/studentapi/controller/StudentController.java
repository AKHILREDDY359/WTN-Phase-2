package com.wtn.studentapi.controller;

import com.wtn.studentapi.model.Student;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final Map<Integer, Student> store = new ConcurrentHashMap<>();
    private final AtomicInteger idSeq = new AtomicInteger(102);

    public StudentController() {
        store.put(101, new Student(101, "Ananya Rao", "CSE", "ananya.rao@example.edu", 88.5));
        store.put(102, new Student(102, "Vikram Nair", "ECE", "vikram.nair@example.edu", 82.0));
    }

    @GetMapping
    public List<Student> listAll() {
        return new ArrayList<>(store.values());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> fetchOne(@PathVariable Integer id) {
        Student found = store.get(id);
        return found != null ? ResponseEntity.ok(found) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<Student> create(@RequestBody Student payload) {
        int id = payload.getStudentId() != null ? payload.getStudentId() : idSeq.incrementAndGet();
        if (store.containsKey(id)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }
        idSeq.accumulateAndGet(id, Math::max);
        payload.setStudentId(id);
        store.put(id, payload);
        return ResponseEntity.status(HttpStatus.CREATED).body(payload);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Student> modify(@PathVariable Integer id, @RequestBody Student payload) {
        Student current = store.get(id);
        if (current == null) {
            return ResponseEntity.notFound().build();
        }
        current.setStudentName(payload.getStudentName());
        current.setDepartment(payload.getDepartment());
        current.setEmail(payload.getEmail());
        current.setMarks(payload.getMarks());
        return ResponseEntity.ok(current);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> remove(@PathVariable Integer id) {
        if (store.remove(id) == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(Map.of("message", "Deleted student " + id));
    }
}
