package com.wtn.testing.repository;

import com.wtn.testing.model.Student;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Repository
public class InMemoryStudentRepository implements StudentRepository {

    private final List<Student> students = new ArrayList<>();

    public InMemoryStudentRepository() {
        students.add(new Student(101, "Ananya Rao", "CSE", "ananya@example.edu", 88.5));
        students.add(new Student(102, "Vikram Nair", "ECE", "vikram@example.edu", 82.0));
    }

    @Override
    public Student save(Student student) {
        students.add(student);
        return student;
    }

    @Override
    public List<Student> findAll() {
        return students;
    }

    @Override
    public Optional<Student> findById(int id) {
        for (Student s : students) {
            if (s.getStudentId() == id) {
                return Optional.of(s);
            }
        }
        return Optional.empty();
    }

    @Override
    public void deleteById(int id) {
        students.removeIf(s -> s.getStudentId() == id);
    }
}
