package com.medcore.hms.doctor.dto;

import java.util.List;

public record DoctorResponse(
        String id,
        String name,
        String email,
        String department,
        String specialization,
        String qualification,
        Integer experienceYears,
        Integer consultationFee,
        Double rating,
        String room,
        List<String> days,
        List<String> slots,
        Boolean available
) {}
