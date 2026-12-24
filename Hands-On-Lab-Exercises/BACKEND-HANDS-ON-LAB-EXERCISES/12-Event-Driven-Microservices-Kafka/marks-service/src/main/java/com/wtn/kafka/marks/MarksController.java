package com.wtn.kafka.marks;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/marks")
public class MarksController {

    @Autowired
    private StudentEventConsumer consumer;

    @GetMapping("/events")
    public List<String> getReceivedEvents() {
        return consumer.getReceivedEvents();
    }
}
