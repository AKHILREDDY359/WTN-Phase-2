package com.medcore.hms.record.controller;

import com.medcore.hms.record.dto.CreateRecordRequest;
import com.medcore.hms.record.model.MedicalRecord;
import com.medcore.hms.record.service.MedicalRecordService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/records")
@Tag(name = "EMR & Prescriptions", description = "Electronic medical records, vitals, and digital prescriptions")
public class MedicalRecordController {

    private final MedicalRecordService service;

    public MedicalRecordController(MedicalRecordService service) {
        this.service = service;
    }

    @GetMapping
    @Operation(summary = "List medical records scoped by role or patientId")
    public List<MedicalRecord> list(
            @RequestHeader(value = "X-User-Role", defaultValue = "") String role,
            @RequestHeader(value = "X-User-Id", defaultValue = "") String userId,
            @RequestParam(required = false) String patientId
    ) {
        return service.list(role, userId, patientId);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a medical record by ID")
    public MedicalRecord getById(@PathVariable String id) {
        return service.getById(id);
    }

    @PostMapping
    @Operation(summary = "Create EMR entry and issue prescription (Doctor or Admin role)")
    public ResponseEntity<MedicalRecord> create(
            @Valid @RequestBody CreateRecordRequest request,
            @RequestHeader(value = "X-User-Role", defaultValue = "") String role
    ) {
        if (!role.isBlank() && !"DOCTOR".equalsIgnoreCase(role) && !"ADMIN".equalsIgnoreCase(role)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Doctor or Admin role required to issue prescriptions");
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }
}
