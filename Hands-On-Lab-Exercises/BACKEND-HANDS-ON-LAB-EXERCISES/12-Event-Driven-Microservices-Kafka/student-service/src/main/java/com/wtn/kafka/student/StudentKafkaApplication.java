package com.wtn.kafka.student;

import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.kafka.config.TopicBuilder;

@SpringBootApplication
public class StudentKafkaApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudentKafkaApplication.class, args);
    }

    // Exercise 2: Create Kafka topic named student-events
    @Bean
    public NewTopic studentEventsTopic() {
        return TopicBuilder.name("student-events")
                .partitions(1)
                .replicas(1)
                .build();
    }
}
