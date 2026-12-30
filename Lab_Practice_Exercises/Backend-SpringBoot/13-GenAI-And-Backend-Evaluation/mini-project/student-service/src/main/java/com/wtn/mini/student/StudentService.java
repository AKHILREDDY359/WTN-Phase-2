package com.wtn.mini.student;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final KafkaTemplate<String, String> kafkaTemplate;

    public StudentService(StudentRepository studentRepository, KafkaTemplate<String, String> kafkaTemplate) {
        this.studentRepository = studentRepository;
        this.kafkaTemplate = kafkaTemplate;
    }

    public Student registerStudent(Student student) {
        Student saved = studentRepository.save(student);
        String event = "StudentRegistered{id=" + saved.getStudentId() + ", name=" + saved.getStudentName() + "}";
        kafkaTemplate.send("student-events", event);
        return saved;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Integer id) {
        return studentRepository.findById(id).orElse(null);
    }

    public void deleteStudent(Integer id) {
        studentRepository.deleteById(id);
    }
}
