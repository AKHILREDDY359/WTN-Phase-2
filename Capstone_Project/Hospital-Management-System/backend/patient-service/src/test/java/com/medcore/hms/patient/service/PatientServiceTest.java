package com.medcore.hms.patient.service;

import com.medcore.hms.patient.dto.PatientRequest;
import com.medcore.hms.patient.model.Patient;
import com.medcore.hms.patient.repository.PatientRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PatientServiceTest {

    @Mock
    private PatientRepository repository;
    @Mock
    private PatientEventPublisher eventPublisher;

    @InjectMocks
    private PatientService service;

    @Test
    void createPersistsNewPatientAndPublishesKafkaEvent() {
        when(repository.findByEmailIgnoreCase("riya@mail.com")).thenReturn(Optional.empty());
        when(repository.save(any(Patient.class))).thenAnswer(inv -> inv.getArgument(0));

        PatientRequest req = new PatientRequest("PAT-555", "Riya Sen", "riya@mail.com", "+91 90000 12345", 27, "Female", "B+", "None", "Delhi");
        Patient created = service.create(req);

        assertEquals("PAT-555", created.getId());
        assertEquals("Riya Sen", created.getName());
        verify(eventPublisher).publish(anyString(), anyString(), anyString(), anyString());
    }

    @Test
    void findByIdThrowsNotFoundWhenMissing() {
        when(repository.findById("PAT-999")).thenReturn(Optional.empty());
        assertThrows(ResponseStatusException.class, () -> service.findById("PAT-999"));
    }
}
