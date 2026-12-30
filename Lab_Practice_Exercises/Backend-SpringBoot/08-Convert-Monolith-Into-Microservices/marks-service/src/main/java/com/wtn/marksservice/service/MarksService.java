package com.wtn.marksservice.service;

import com.wtn.marksservice.model.Marks;
import com.wtn.marksservice.repository.MarksRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    @Autowired
    private MarksRepository marksRepository;

    public Marks addMarks(Marks marks) {
        return marksRepository.save(marks);
    }

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public List<Marks> getMarksByStudentId(Integer studentId) {
        return marksRepository.findByStudentId(studentId);
    }

    public String deleteMarks(Integer id) {
        marksRepository.deleteById(id);
        return "Deleted marks with id: " + id;
    }
}
