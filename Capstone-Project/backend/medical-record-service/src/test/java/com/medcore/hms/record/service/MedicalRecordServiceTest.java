package com.medcore.hms.record.service;

import com.medcore.hms.record.client.AppointmentServiceClient;
import com.medcore.hms.record.dto.CreateRecordRequest;
import com.medcore.hms.record.model.MedicalRecord;
import com.medcore.hms.record.model.Vitals;
import com.medcore.hms.record.repository.MedicalRecordRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MedicalRecordServiceTest {

    @Mock
    private MedicalRecordRepository repository;
    @Mock
    private AppointmentServiceClient appointmentClient;
    @Mock
    private RecordEventPublisher eventPublisher;

    @InjectMocks
    private MedicalRecordService service;

    @Test
    void createSavesRecordCompletesAppointmentAndPublishesRxEvent() {
        when(repository.save(any(MedicalRecord.class))).thenAnswer(inv -> inv.getArgument(0));

        CreateRecordRequest req = new CreateRecordRequest(
                "APT-401", "PAT-201", "Ananya Rao", "DOC-101", "Dr. Kavya Menon", "Cardiology",
                "Mild Hypertension", new Vitals("134/86 mmHg", "98.4 °F", "76 bpm", "99%"),
                "Low sodium diet", "2027-01-10",
                List.of(new CreateRecordRequest.MedicationDto("Amlodipine 5mg", "1 tablet", "OD", "14 days"))
        );

        MedicalRecord created = service.create(req);

        assertEquals("Mild Hypertension", created.getDiagnosis());
        assertEquals(1, created.getMedications().size());
        verify(appointmentClient).updateStatus("APT-401", Map.of("status", "COMPLETED"));
        verify(eventPublisher).publish(anyString(), anyString(), anyString(), anyString());
    }
}
