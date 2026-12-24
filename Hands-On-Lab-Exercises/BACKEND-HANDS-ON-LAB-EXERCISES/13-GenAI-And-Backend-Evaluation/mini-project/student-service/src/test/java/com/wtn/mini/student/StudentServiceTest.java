package com.wtn.mini.student;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.kafka.core.KafkaTemplate;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @Mock
    private KafkaTemplate<String, String> kafkaTemplate;

    @InjectMocks
    private StudentService studentService;

    @Test
    void testRegisterStudentPublishesEvent() {
        Student student = new Student(1, "Ananya Rao", "CSE", "ananya@example.edu");
        when(studentRepository.save(student)).thenReturn(student);

        Student saved = studentService.registerStudent(student);

        assertEquals("Ananya Rao", saved.getStudentName());
        verify(studentRepository).save(student);
        verify(kafkaTemplate).send("student-events", "StudentRegistered{id=1, name=Ananya Rao}");
    }

    @Test
    void testGetStudentById() {
        Student student = new Student(1, "Ananya Rao", "CSE", "ananya@example.edu");
        when(studentRepository.findById(1)).thenReturn(Optional.of(student));

        Student found = studentService.getStudentById(1);

        assertEquals(1, found.getStudentId());
        verify(studentRepository).findById(1);
    }
}
