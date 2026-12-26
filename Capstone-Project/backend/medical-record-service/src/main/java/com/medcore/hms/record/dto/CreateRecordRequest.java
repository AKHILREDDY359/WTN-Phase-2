package com.medcore.hms.record.dto;

import com.medcore.hms.record.model.Vitals;
import jakarta.validation.constraints.NotBlank;

import java.util.List;

public record CreateRecordRequest(
        String appointmentId,
        @NotBlank(message = "Patient ID is required") String patientId,
        @NotBlank(message = "Patient name is required") String patientName,
        @NotBlank(message = "Doctor ID is required") String doctorId,
        @NotBlank(message = "Doctor name is required") String doctorName,
        @NotBlank(message = "Department is required") String department,
        @NotBlank(message = "Diagnosis is required") String diagnosis,
        Vitals vitals,
        String notes,
        String followUpDate,
        List<MedicationDto> medications
) {
    public record MedicationDto(String name, String dosage, String frequency, String duration) {}
}
