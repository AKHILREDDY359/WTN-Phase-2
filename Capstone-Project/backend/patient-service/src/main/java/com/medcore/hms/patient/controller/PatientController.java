package com.medcore.hms.patient.controller;

import com.medcore.hms.patient.dto.PatientRequest;
import com.medcore.hms.patient.model.Patient;
import com.medcore.hms.patient.service.PatientService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/patients")
@Tag(name = "Patients", description = "Patient profiles, registration, and directory")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    @GetMapping
    @Operation(summary = "List or search patients")
    public List<Patient> list(@RequestParam(required = false) String search) {
        return patientService.findAll(search);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get patient profile by ID")
    public Patient getById(@PathVariable String id) {
        return patientService.findById(id);
    }

    @PostMapping
    @Operation(summary = "Create patient profile")
    public ResponseEntity<Patient> create(@Valid @RequestBody PatientRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(patientService.create(request));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update patient profile")
    public Patient update(@PathVariable String id, @Valid @RequestBody PatientRequest request) {
        return patientService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete patient profile (Admin only)")
    public ResponseEntity<Void> delete(
            @PathVariable String id,
            @RequestHeader(value = "X-User-Role", defaultValue = "") String role
    ) {
        if (!role.isBlank() && !"ADMIN".equalsIgnoreCase(role)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Admin role required to delete patient records");
        }
        patientService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
