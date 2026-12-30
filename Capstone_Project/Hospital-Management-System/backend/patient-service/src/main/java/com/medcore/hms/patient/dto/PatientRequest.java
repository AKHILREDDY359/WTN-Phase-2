package com.medcore.hms.patient.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record PatientRequest(
        String id,
        @NotBlank(message = "Patient name is required") String name,
        @NotBlank(message = "Email is required") @Email(message = "Enter a valid email") String email,
        String phone,
        @Min(value = 0, message = "Age cannot be negative")
        @Max(value = 125, message = "Age must be valid") Integer age,
        String gender,
        String bloodGroup,
        String allergies,
        String address
) {}
