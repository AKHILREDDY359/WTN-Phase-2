package com.medcore.hms.billing.dto;

import jakarta.validation.constraints.NotBlank;

public record PayInvoiceRequest(
        @NotBlank(message = "Payment method is required") String method
) {}
