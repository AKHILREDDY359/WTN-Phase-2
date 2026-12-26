package com.medcore.hms.appointment.service;

import com.medcore.hms.appointment.dto.BookAppointmentRequest;
import com.medcore.hms.appointment.model.Appointment;
import com.medcore.hms.appointment.repository.AppointmentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class AppointmentService {

    private static final Set<String> ALLOWED_STATUSES = Set.of("PENDING", "CONFIRMED", "COMPLETED", "CANCELLED");

    private final AppointmentRepository repository;
    private final ExternalServiceGateway gateway;
    private final AppointmentEventPublisher eventPublisher;

    public AppointmentService(
            AppointmentRepository repository,
            ExternalServiceGateway gateway,
            AppointmentEventPublisher eventPublisher
    ) {
        this.repository = repository;
        this.gateway = gateway;
        this.eventPublisher = eventPublisher;
    }

    public List<Appointment> list(String role, String userId) {
        if ("PATIENT".equalsIgnoreCase(role) && userId != null && !userId.isBlank()) {
            return repository.findByPatientIdOrderByDateDesc(userId);
        }
        if ("DOCTOR".equalsIgnoreCase(role) && userId != null && !userId.isBlank()) {
            return repository.findByDoctorIdOrderByDateDesc(userId);
        }
        return repository.findAll();
    }

    public Appointment getById(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Appointment not found: " + id));
    }

    @Transactional
    public Appointment book(BookAppointmentRequest req) {
        Map<String, Object> doc = gateway.fetchDoctor(req.doctorId(), req.doctorName(), req.department(), req.fee());

        String doctorName = String.valueOf(doc.getOrDefault("name", "Assigned Specialist"));
        String department = String.valueOf(doc.getOrDefault("department", "General Medicine"));
        int fee = parseFee(doc.get("consultationFee"), req.fee() == null ? 600 : req.fee());
        String patientName = (req.patientName() == null || req.patientName().isBlank()) ? "Patient" : req.patientName().trim();

        Appointment saved = repository.save(new Appointment(
                nextId(),
                req.patientId().trim(),
                patientName,
                req.doctorId().trim(),
                doctorName,
                department,
                req.date().trim(),
                req.slot().trim(),
                req.reason().trim(),
                "CONFIRMED",
                fee
        ));

        gateway.triggerInvoiceCreation(
                saved.getId(), saved.getPatientId(), saved.getPatientName(),
                saved.getDoctorName(), saved.getDepartment(), saved.getDate(), saved.getFee()
        );

        eventPublisher.publish(
                "appointment.booked",
                saved.getId(),
                "Appointment " + saved.getId() + " booked for " + saved.getPatientName() + " with " + saved.getDoctorName()
                        + " (" + saved.getDate() + ", " + saved.getSlot() + ").",
                "info"
        );
        return saved;
    }

    @Transactional
    public Appointment updateStatus(String id, String rawStatus) {
        String status = rawStatus.trim().toUpperCase();
        if (!ALLOWED_STATUSES.contains(status)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid appointment status: " + status);
        }
        Appointment appointment = getById(id);
        appointment.setStatus(status);
        Appointment saved = repository.save(appointment);
        eventPublisher.publish(
                "appointment.updated",
                saved.getId(),
                "Appointment " + saved.getId() + " status changed to " + status + ".",
                "CANCELLED".equals(status) ? "warning" : "success"
        );
        return saved;
    }

    private int parseFee(Object val, int fallback) {
        if (val instanceof Number n) return n.intValue();
        try {
            return Integer.parseInt(String.valueOf(val));
        } catch (Exception ex) {
            return fallback;
        }
    }

    private String nextId() {
        String id;
        do {
            id = "APT-" + ThreadLocalRandom.current().nextInt(410, 999);
        } while (repository.existsById(id));
        return id;
    }
}
