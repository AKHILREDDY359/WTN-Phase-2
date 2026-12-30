package com.medcore.hms.notification.service;

import com.medcore.hms.notification.model.NotificationEvent;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Deque;
import java.util.List;
import java.util.concurrent.ConcurrentLinkedDeque;
import java.util.concurrent.atomic.AtomicInteger;

@Service
public class NotificationStore {

    private static final int MAX_EVENTS = 50;
    private final Deque<NotificationEvent> events = new ConcurrentLinkedDeque<>();
    private final AtomicInteger counter = new AtomicInteger(904);

    public NotificationStore() {
        events.addLast(new NotificationEvent("EVT-901", "appointment.booked",
                "Appointment APT-401 confirmed for Ananya Rao with Dr. Kavya Menon (2026-12-26, 10:30).", "2 mins ago", "info"));
        events.addLast(new NotificationEvent("EVT-902", "prescription.issued",
                "Prescription RX-202 issued by Dr. Arjun Deshmukh for Karthik Reddy (EMR-302).", "18 mins ago", "success"));
        events.addLast(new NotificationEvent("EVT-903", "billing.invoice.generated",
                "Invoice INV-803 (₹1,450) generated for APT-401 via BillingService.", "25 mins ago", "warning"));
        events.addLast(new NotificationEvent("EVT-904", "billing.payment.completed",
                "Payment received for INV-801 (₹740 via UPI) by Ananya Rao.", "1 hour ago", "success"));
    }

    public NotificationEvent record(String topic, String message, String severity) {
        String id = "EVT-" + counter.incrementAndGet();
        NotificationEvent event = new NotificationEvent(
                id,
                topic == null || topic.isBlank() ? "hms.event" : topic,
                message == null ? "" : message,
                "Just now",
                severity == null || severity.isBlank() ? "info" : severity
        );
        events.addFirst(event);
        while (events.size() > MAX_EVENTS) {
            events.pollLast();
        }
        return event;
    }

    public List<NotificationEvent> list() {
        return new ArrayList<>(events);
    }
}
