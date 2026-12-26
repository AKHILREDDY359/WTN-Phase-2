package com.medcore.hms.doctor.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record DepartmentRequest(
        @NotBlank(message = "Department name is required") String name,
        String wing,
        String headDoctor,
        @Min(value = 1, message = "Doctors count must be at least 1") Integer doctorsCount,
        @Min(value = 1, message = "Active beds must be at least 1") Integer activeBeds,
        String description
) {}
