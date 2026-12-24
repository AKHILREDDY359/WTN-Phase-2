package com.wtn.marksservice.repository;

import com.wtn.marksservice.model.Marks;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MarksRepository extends JpaRepository<Marks, Integer> {
    List<Marks> findByStudentId(Integer studentId);
}
