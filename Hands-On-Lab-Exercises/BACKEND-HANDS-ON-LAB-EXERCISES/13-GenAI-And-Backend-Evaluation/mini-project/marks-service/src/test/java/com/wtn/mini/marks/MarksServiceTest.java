package com.wtn.mini.marks;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MarksServiceTest {

    @Mock
    private MarksRepository marksRepository;

    @Mock
    private StudentClient studentClient;

    @Mock
    private CourseClient courseClient;

    @InjectMocks
    private MarksService marksService;

    @Test
    void testGetMarksWithDetails() {
        Marks marks = new Marks(1, 1, 1, 92.5);
        when(marksRepository.findById(1)).thenReturn(Optional.of(marks));
        when(studentClient.getStudentById(1)).thenReturn(Map.of("studentName", "Ananya Rao"));
        when(courseClient.getCourseById(1)).thenReturn(Map.of("courseName", "Spring Boot"));

        Map<String, Object> result = marksService.getMarksWithDetails(1);

        assertEquals(92.5, result.get("score"));
        verify(studentClient).getStudentById(1);
        verify(courseClient).getCourseById(1);
    }
}
