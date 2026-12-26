package com.medcore.hms.doctor.controller;

import com.medcore.hms.doctor.dto.AvailabilityUpdateRequest;
import com.medcore.hms.doctor.dto.DepartmentRequest;
import com.medcore.hms.doctor.dto.DoctorResponse;
import com.medcore.hms.doctor.model.Department;
import com.medcore.hms.doctor.service.DoctorService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
@Tag(name = "Doctors & Departments", description = "Department catalog, doctor profiles, and availability scheduling")
public class DoctorController {

    private final DoctorService doctorService;

    public DoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    @GetMapping("/departments")
    @Operation(summary = "List all hospital departments")
    public List<Department> listDepartments() {
        return doctorService.listDepartments();
    }

    @PostMapping("/departments")
    @Operation(summary = "Create a department (Admin role required)")
    public ResponseEntity<Department> createDepartment(
            @Valid @RequestBody DepartmentRequest request,
            @RequestHeader(value = "X-User-Role", defaultValue = "") String role
    ) {
        if (!role.isBlank() && !"ADMIN".equalsIgnoreCase(role)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Admin role required to create departments");
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(doctorService.createDepartment(request));
    }

    @GetMapping
    @Operation(summary = "List or filter doctors")
    public List<DoctorResponse> listDoctors(
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Boolean available
    ) {
        return doctorService.listDoctors(department, search, available);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get doctor profile by ID")
    public DoctorResponse getDoctor(@PathVariable String id) {
        return doctorService.getDoctor(id);
    }

    @PutMapping("/{id}/availability")
    @Operation(summary = "Update doctor availability status, days, and slots")
    public DoctorResponse updateAvailability(
            @PathVariable String id,
            @RequestBody AvailabilityUpdateRequest request,
            @RequestHeader(value = "X-User-Role", defaultValue = "") String role
    ) {
        if (!role.isBlank() && !"ADMIN".equalsIgnoreCase(role) && !"DOCTOR".equalsIgnoreCase(role)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Doctor or Admin role required");
        }
        return doctorService.updateAvailability(id, request);
    }
}
