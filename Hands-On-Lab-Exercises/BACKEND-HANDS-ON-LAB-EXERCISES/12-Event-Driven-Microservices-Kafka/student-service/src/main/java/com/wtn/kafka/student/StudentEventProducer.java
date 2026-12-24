package com.wtn.kafka.student;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class StudentEventProducer {

    private static final String TOPIC = "student-events";

    @Autowired
    private KafkaTemplate<String, String> kafkaTemplate;

    // Exercise 3 & 4: Send student registration event to Kafka topic
    public void sendStudentEvent(Student student) {
        String eventMessage = "StudentRegistered{id=" + student.getStudentId()
                + ", name=" + student.getStudentName()
                + ", department=" + student.getDepartment() + "}";
        kafkaTemplate.send(TOPIC, eventMessage);
        System.out.println("Sent event to Kafka: " + eventMessage);
    }
}
