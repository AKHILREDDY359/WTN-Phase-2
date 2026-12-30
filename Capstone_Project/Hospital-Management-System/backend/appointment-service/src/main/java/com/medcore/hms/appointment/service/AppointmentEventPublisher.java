package com.medcore.hms.appointment.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class AppointmentEventPublisher {

    private static final Logger log = LoggerFactory.getLogger(AppointmentEventPublisher.class);
    private final KafkaTemplate<String, String> kafkaTemplate;
    private final ObjectMapper objectMapper;
    private final boolean enabled;

    public AppointmentEventPublisher(
            KafkaTemplate<String, String> kafkaTemplate,
            ObjectMapper objectMapper,
            @Value("${hms.kafka.enabled:false}") boolean enabled
    ) {
        this.kafkaTemplate = kafkaTemplate;
        this.objectMapper = objectMapper;
        this.enabled = enabled;
    }

    public void publish(String topic, String key, String message, String severity) {
        if (!enabled) return;
        try {
            Map<String, Object> event = new LinkedHashMap<>();
            event.put("topic", topic);
            event.put("message", message);
            event.put("severity", severity);
            event.put("timestamp", Instant.now().toString());
            kafkaTemplate.send(topic, key, objectMapper.writeValueAsString(event));
        } catch (Exception ex) {
            log.warn("Kafka publish skipped for topic {}: {}", topic, ex.getMessage());
        }
    }
}
