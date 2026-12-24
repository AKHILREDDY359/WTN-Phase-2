package com.wtn.kafka.marks;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class StudentEventConsumer {

    private List<String> receivedEvents = new ArrayList<>();

    // Exercise 5 & 6: Receive and display student registration events
    @KafkaListener(topics = "student-events", groupId = "marks-group")
    public void consumeStudentEvent(String message) {
        receivedEvents.add(message);
        System.out.println("Marks Service received event: " + message);
    }

    public List<String> getReceivedEvents() {
        return receivedEvents;
    }
}
