package com.medcore.hms.auth.service;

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
public class KafkaEventPublisher {

    private static final Logger log = LoggerFactory.getLogger(KafkaEventPublisher.class);

    private final KafkaTemplate<String, String> kafkaTemplate;
    private final ObjectMapper objectMapper;
    private final boolean kafkaEnabled;

    public KafkaEventPublisher(
            KafkaTemplate<String, String> kafkaTemplate,
            ObjectMapper objectMapper,
            @Value("${hms.kafka.enabled:false}") boolean kafkaEnabled
    ) {
        this.kafkaTemplate = kafkaTemplate;
        this.objectMapper = objectMapper;
        this.kafkaEnabled = kafkaEnabled;
    }

    public void publish(String topic, String key, String message, String severity) {
        if (!kafkaEnabled) {
            log.debug("Kafka disabled; skipped event topic={} message={}", topic, message);
            return;
        }
        try {
            Map<String, Object> payload = new LinkedHashMap<>();
            payload.put("topic", topic);
            payload.put("message", message);
            payload.put("severity", severity);
            payload.put("timestamp", Instant.now().toString());
            kafkaTemplate.send(topic, key, objectMapper.writeValueAsString(payload));
        } catch (Exception ex) {
            log.warn("Unable to publish Kafka event to topic {}: {}", topic, ex.getMessage());
        }
    }
}
