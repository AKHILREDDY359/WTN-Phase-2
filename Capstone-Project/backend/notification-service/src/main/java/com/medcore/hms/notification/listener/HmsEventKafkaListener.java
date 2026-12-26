package com.medcore.hms.notification.listener;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.medcore.hms.notification.service.NotificationStore;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.support.KafkaHeaders;
import org.springframework.messaging.handler.annotation.Header;
import org.springframework.stereotype.Component;

@Component
public class HmsEventKafkaListener {

    private static final Logger log = LoggerFactory.getLogger(HmsEventKafkaListener.class);

    private final NotificationStore store;
    private final ObjectMapper objectMapper;

    public HmsEventKafkaListener(NotificationStore store, ObjectMapper objectMapper) {
        this.store = store;
        this.objectMapper = objectMapper;
    }

    @KafkaListener(
            topics = {
                    "user.registered",
                    "patient.registered",
                    "doctor.department.created",
                    "doctor.schedule.updated",
                    "appointment.booked",
                    "appointment.updated",
                    "prescription.issued",
                    "billing.invoice.generated",
                    "billing.payment.completed"
            },
            groupId = "${spring.kafka.consumer.group-id:medcore-notification-group}",
            autoStartup = "${hms.kafka.enabled:false}"
    )
    public void onEvent(String payload, @Header(KafkaHeaders.RECEIVED_TOPIC) String topic) {
        try {
            JsonNode node = objectMapper.readTree(payload);
            String message = node.path("message").asText(payload);
            String severity = node.path("severity").asText("info");
            store.record(topic, message, severity);
            log.info("Consumed Kafka event [{}]: {}", topic, message);
        } catch (Exception ex) {
            store.record(topic, payload, "info");
            log.warn("Stored raw Kafka event on [{}]: {}", topic, ex.getMessage());
        }
    }
}
