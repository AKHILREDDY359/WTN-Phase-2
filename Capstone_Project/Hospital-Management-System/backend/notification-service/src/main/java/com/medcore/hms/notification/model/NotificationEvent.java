package com.medcore.hms.notification.model;

public record NotificationEvent(
        String id,
        String topic,
        String message,
        String timestamp,
        String severity
) {}
