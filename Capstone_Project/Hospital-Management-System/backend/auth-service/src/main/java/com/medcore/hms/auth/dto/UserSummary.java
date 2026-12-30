package com.medcore.hms.auth.dto;

public record UserSummary(
        String id,
        String name,
        String email,
        String role,
        String department
) {}
