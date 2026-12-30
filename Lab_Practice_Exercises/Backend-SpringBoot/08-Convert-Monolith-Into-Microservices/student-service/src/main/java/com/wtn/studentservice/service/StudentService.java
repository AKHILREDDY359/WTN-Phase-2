package com.wtn.studentservice.service;

import com.wtn.studentservice.model.Student;
import com.wtn.studentservice.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    public Student addStudent(Student student) {
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Integer id) {
        return studentRepository.findById(id).orElse(null);
    }

    public String deleteStudent(Integer id) {
        studentRepository.deleteById(id);
        return "Deleted student with id: " + id;
    }
}
