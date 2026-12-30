package com.medcore.hms.record.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.Map;

@FeignClient(name = "APPOINTMENT-SERVICE")
public interface AppointmentServiceClient {

    @PatchMapping("/api/appointments/{id}/status")
    Map<String, Object> updateStatus(@PathVariable("id") String id, @RequestBody Map<String, String> body);
}
