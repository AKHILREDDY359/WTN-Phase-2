package com.medcore.hms.billing.dto;

import jakarta.validation.constraints.NotBlank;

import java.util.List;

public record CreateInvoiceRequest(
        String appointmentId,
        @NotBlank(message = "Patient ID is required") String patientId,
        @NotBlank(message = "Patient name is required") String patientName,
        @NotBlank(message = "Doctor name is required") String doctorName,
        @NotBlank(message = "Department is required") String department,
        String date,
        List<ItemDto> items
) {
    public record ItemDto(String label, Integer amount) {}
}
