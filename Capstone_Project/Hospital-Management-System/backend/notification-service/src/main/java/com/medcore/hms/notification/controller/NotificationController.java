package com.medcore.hms.notification.controller;

import com.medcore.hms.notification.model.NotificationEvent;
import com.medcore.hms.notification.service.NotificationStore;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
@Tag(name = "Notifications", description = "Kafka-driven hospital event feed")
public class NotificationController {

    private final NotificationStore store;

    public NotificationController(NotificationStore store) {
        this.store = store;
    }

    @GetMapping
    @Operation(summary = "List recent hospital events")
    public List<NotificationEvent> list() {
        return store.list();
    }

    @PostMapping("/events")
    @Operation(summary = "Record an event directly when Kafka broker is offline")
    public ResponseEntity<NotificationEvent> record(@RequestBody Map<String, String> payload) {
        NotificationEvent event = store.record(
                payload.get("topic"),
                payload.get("message"),
                payload.get("severity")
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(event);
    }
}
