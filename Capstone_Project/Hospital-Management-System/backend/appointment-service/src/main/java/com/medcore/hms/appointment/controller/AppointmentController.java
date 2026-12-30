package com.medcore.hms.appointment.controller;

import com.medcore.hms.appointment.dto.BookAppointmentRequest;
import com.medcore.hms.appointment.dto.StatusUpdateRequest;
import com.medcore.hms.appointment.model.Appointment;
import com.medcore.hms.appointment.service.AppointmentService;
import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
@Tag(name = "Appointments", description = "Appointment booking, status workflow, and circuit breaker health")
public class AppointmentController {

    private final AppointmentService service;
    private final CircuitBreakerRegistry circuitBreakerRegistry;

    public AppointmentController(AppointmentService service, CircuitBreakerRegistry circuitBreakerRegistry) {
        this.service = service;
        this.circuitBreakerRegistry = circuitBreakerRegistry;
    }

    @GetMapping
    @Operation(summary = "List appointments scoped by role header when provided")
    public List<Appointment> list(
            @RequestHeader(value = "X-User-Role", defaultValue = "") String role,
            @RequestHeader(value = "X-User-Id", defaultValue = "") String userId
    ) {
        return service.list(role, userId);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get appointment by ID")
    public Appointment getById(@PathVariable String id) {
        return service.getById(id);
    }

    @PostMapping
    @Operation(summary = "Book an appointment and auto-trigger billing invoice")
    public ResponseEntity<Appointment> book(@Valid @RequestBody BookAppointmentRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.book(request));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Update appointment status (PENDING, CONFIRMED, COMPLETED, CANCELLED)")
    public Appointment updateStatus(@PathVariable String id, @Valid @RequestBody StatusUpdateRequest request) {
        return service.updateStatus(id, request.status());
    }

    @GetMapping("/circuit-breaker-status")
    @Operation(summary = "Inspect live Resilience4J circuit breaker states")
    public Map<String, String> circuitBreakerStatus() {
        Map<String, String> states = new LinkedHashMap<>();
        for (CircuitBreaker cb : circuitBreakerRegistry.getAllCircuitBreakers()) {
            states.put(cb.getName(), cb.getState().name());
        }
        return states;
    }
}
