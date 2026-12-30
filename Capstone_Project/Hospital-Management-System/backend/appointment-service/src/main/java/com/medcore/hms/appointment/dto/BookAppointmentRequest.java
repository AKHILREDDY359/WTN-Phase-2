package com.medcore.hms.appointment.dto;

import jakarta.validation.constraints.NotBlank;

public record BookAppointmentRequest(
        @NotBlank(message = "Patient ID is required") String patientId,
        String patientName,
        @NotBlank(message = "Doctor ID is required") String doctorId,
        String doctorName,
        String department,
        @NotBlank(message = "Appointment date is required") String date,
        @NotBlank(message = "Time slot is required") String slot,
        @NotBlank(message = "Reason for visit is required") String reason,
        Integer fee
) {}
