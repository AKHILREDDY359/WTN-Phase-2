package com.medcore.hms.auth.dto;

public record AuthResponse(
        String token,
        UserSummary user
) {}
