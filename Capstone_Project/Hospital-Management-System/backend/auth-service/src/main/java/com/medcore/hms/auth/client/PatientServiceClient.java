package com.medcore.hms.auth.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.Map;

@FeignClient(name = "PATIENT-SERVICE")
public interface PatientServiceClient {

    @PostMapping("/api/patients")
    Map<String, Object> createPatient(@RequestBody Map<String, Object> payload);
}
