package com.wtn.mini.course;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CourseServiceTest {

    @Mock
    private CourseRepository courseRepository;

    @InjectMocks
    private CourseService courseService;

    @Test
    void testAddAndGetCourse() {
        Course course = new Course(1, "Spring Boot", 4);
        when(courseRepository.save(course)).thenReturn(course);
        when(courseRepository.findById(1)).thenReturn(Optional.of(course));

        assertEquals("Spring Boot", courseService.addCourse(course).getCourseName());
        assertEquals(4, courseService.getCourseById(1).getCredits());
        verify(courseRepository).save(course);
        verify(courseRepository).findById(1);
    }
}
