package com.medcore.hms.doctor.service;

import com.medcore.hms.doctor.dto.AvailabilityUpdateRequest;
import com.medcore.hms.doctor.dto.DepartmentRequest;
import com.medcore.hms.doctor.model.Department;
import com.medcore.hms.doctor.model.Doctor;
import com.medcore.hms.doctor.repository.DepartmentRepository;
import com.medcore.hms.doctor.repository.DoctorRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DoctorServiceTest {

    @Mock
    private DoctorRepository doctorRepository;
    @Mock
    private DepartmentRepository departmentRepository;
    @Mock
    private DoctorEventPublisher eventPublisher;

    @InjectMocks
    private DoctorService doctorService;

    @Test
    void createDepartmentGeneratesIdAndPublishesEvent() {
        when(departmentRepository.existsByNameIgnoreCase("Oncology")).thenReturn(false);
        when(departmentRepository.count()).thenReturn(6L);
        when(departmentRepository.save(any(Department.class))).thenAnswer(inv -> inv.getArgument(0));

        Department created = doctorService.createDepartment(
                new DepartmentRequest("Oncology", "Block D", "Dr. Rao", 4, 15, "Cancer care")
        );

        assertEquals("DEPT-07", created.getId());
        assertEquals("ACTIVE", created.getStatus());
        verify(eventPublisher).publish(anyString(), anyString(), anyString(), anyString());
    }

    @Test
    void updateAvailabilityUpdatesSlotsAndStatus() {
        Doctor doc = new Doctor("DOC-101", "Dr. Kavya Menon", "kavya@medcore.health", "Cardiology",
                "Cardiologist", "MD", 12, 850, 4.9, "A-304", "Mon,Wed", "09:30,10:30", true);
        when(doctorRepository.findById("DOC-101")).thenReturn(Optional.of(doc));
        when(doctorRepository.save(any(Doctor.class))).thenAnswer(inv -> inv.getArgument(0));

        var res = doctorService.updateAvailability("DOC-101",
                new AvailabilityUpdateRequest(false, List.of("Mon", "Fri"), List.of("10:00", "14:00")));

        assertFalse(res.available());
        assertEquals(List.of("Mon", "Fri"), res.days());
        assertEquals(List.of("10:00", "14:00"), res.slots());
    }
}
