package com.wtn.mini.marks;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.Map;

@FeignClient(name = "COURSE-SERVICE")
public interface CourseClient {
    @GetMapping("/courses/{id}")
    Map<String, Object> getCourseById(@PathVariable Integer id);
}
