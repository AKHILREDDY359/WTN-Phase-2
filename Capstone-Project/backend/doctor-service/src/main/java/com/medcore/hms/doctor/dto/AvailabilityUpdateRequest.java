package com.medcore.hms.doctor.dto;

import java.util.List;

public record AvailabilityUpdateRequest(
        Boolean available,
        List<String> days,
        List<String> slots
) {}
