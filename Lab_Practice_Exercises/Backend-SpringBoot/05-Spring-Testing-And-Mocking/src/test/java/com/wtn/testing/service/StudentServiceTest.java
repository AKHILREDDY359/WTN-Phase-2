package com.wtn.testing.service;

import com.wtn.testing.exception.StudentNotFoundException;
import com.wtn.testing.model.Student;
import com.wtn.testing.repository.StudentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    @Test
    void testCreateStudent() {
        Student student = new Student(103, "Kiran Das", "IT", "kiran@example.edu", 91.0);
        when(studentRepository.save(student)).thenReturn(student);

        Student saved = studentService.createStudent(student);

        assertEquals("Kiran Das", saved.getStudentName());
        verify(studentRepository).save(student);
    }

    @Test
    void testGetStudentById() {
        Student student = new Student(101, "Ananya Rao", "CSE", "ananya@example.edu", 88.5);
        when(studentRepository.findById(101)).thenReturn(Optional.of(student));

        Student found = studentService.getStudentById(101);

        assertEquals(101, found.getStudentId());
        assertEquals("Ananya Rao", found.getStudentName());
        verify(studentRepository).findById(101);
    }

    @Test
    void testStudentNotFound() {
        when(studentRepository.findById(999)).thenReturn(Optional.empty());

        assertThrows(StudentNotFoundException.class, () -> studentService.getStudentById(999));
        verify(studentRepository).findById(999);
    }

    @Test
    void testDeleteStudent() {
        Student student = new Student(102, "Vikram Nair", "ECE", "vikram@example.edu", 82.0);
        when(studentRepository.findById(102)).thenReturn(Optional.of(student));

        studentService.deleteStudent(102);

        verify(studentRepository).findById(102);
        verify(studentRepository).deleteById(102);
    }
}
