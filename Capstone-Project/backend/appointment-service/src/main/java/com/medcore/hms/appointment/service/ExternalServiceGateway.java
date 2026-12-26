package com.medcore.hms.appointment.service;

import com.medcore.hms.appointment.client.BillingServiceClient;
import com.medcore.hms.appointment.client.DoctorServiceClient;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

@Component
public class ExternalServiceGateway {

    private static final Logger log = LoggerFactory.getLogger(ExternalServiceGateway.class);

    private final DoctorServiceClient doctorClient;
    private final BillingServiceClient billingClient;

    public ExternalServiceGateway(DoctorServiceClient doctorClient, BillingServiceClient billingClient) {
        this.doctorClient = doctorClient;
        this.billingClient = billingClient;
    }

    @CircuitBreaker(name = "doctorService", fallbackMethod = "doctorFallback")
    public Map<String, Object> fetchDoctor(String doctorId, String fallbackName, String fallbackDept, Integer fallbackFee) {
        return doctorClient.getDoctor(doctorId);
    }

    public Map<String, Object> doctorFallback(
            String doctorId, String fallbackName, String fallbackDept, Integer fallbackFee, Throwable ex
    ) {
        log.warn("DoctorService circuit breaker fallback for {}: {}", doctorId, ex.getMessage());
        return Map.of(
                "id", doctorId,
                "name", fallbackName == null || fallbackName.isBlank() ? "Assigned Specialist" : fallbackName,
                "department", fallbackDept == null || fallbackDept.isBlank() ? "General Medicine" : fallbackDept,
                "consultationFee", fallbackFee == null ? 600 : fallbackFee,
                "fallback", true
        );
    }

    @CircuitBreaker(name = "billingService", fallbackMethod = "billingFallback")
    public void triggerInvoiceCreation(
            String appointmentId, String patientId, String patientName,
            String doctorName, String department, String date, int fee
    ) {
        billingClient.createInvoice(Map.of(
                "appointmentId", appointmentId,
                "patientId", patientId,
                "patientName", patientName,
                "doctorName", doctorName,
                "department", department,
                "date", date,
                "items", List.of(Map.of("label", department + " Consultation", "amount", fee))
        ));
    }

    public void billingFallback(
            String appointmentId, String patientId, String patientName,
            String doctorName, String department, String date, int fee, Throwable ex
    ) {
        log.warn("BillingService circuit breaker fallback for appointment {}: {}", appointmentId, ex.getMessage());
    }
}
