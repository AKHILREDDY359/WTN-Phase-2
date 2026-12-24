package com.wtn.testing.repository;

import com.wtn.testing.model.Student;

import java.util.List;
import java.util.Optional;

public interface StudentRepository {
    Student save(Student student);
    List<Student> findAll();
    Optional<Student> findById(int id);
    void deleteById(int id);
}
