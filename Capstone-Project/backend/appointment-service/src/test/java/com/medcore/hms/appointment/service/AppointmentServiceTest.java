package com.medcore.hms.appointment.service;

import com.medcore.hms.appointment.dto.BookAppointmentRequest;
import com.medcore.hms.appointment.model.Appointment;
import com.medcore.hms.appointment.repository.AppointmentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AppointmentServiceTest {

    @Mock
    private AppointmentRepository repository;
    @Mock
    private ExternalServiceGateway gateway;
    @Mock
    private AppointmentEventPublisher eventPublisher;

    @InjectMocks
    private AppointmentService service;

    @Test
    void bookCreatesAppointmentTriggersBillingAndPublishesEvent() {
        when(gateway.fetchDoctor("DOC-101", null, null, null)).thenReturn(Map.of(
                "name", "Dr. Kavya Menon",
                "department", "Cardiology",
                "consultationFee", 850
        ));
        when(repository.existsById(anyString())).thenReturn(false);
        when(repository.save(any(Appointment.class))).thenAnswer(inv -> inv.getArgument(0));

        BookAppointmentRequest req = new BookAppointmentRequest(
                "PAT-201", "Ananya Rao", "DOC-101", null, null, "2026-12-28", "10:30", "Routine checkup", null
        );
        Appointment booked = service.book(req);

        assertEquals("CONFIRMED", booked.getStatus());
        assertEquals(850, booked.getFee());
        assertEquals("Cardiology", booked.getDepartment());
        verify(gateway).triggerInvoiceCreation(anyString(), anyString(), anyString(), anyString(), anyString(), anyString(), anyInt());
        verify(eventPublisher).publish(anyString(), anyString(), anyString(), anyString());
    }

    @Test
    void updateStatusTransitionsToCompleted() {
        Appointment apt = new Appointment("APT-401", "PAT-201", "Ananya Rao", "DOC-101", "Dr. Kavya Menon",
                "Cardiology", "2026-12-26", "10:30", "Review", "CONFIRMED", 850);
        when(repository.findById("APT-401")).thenReturn(Optional.of(apt));
        when(repository.save(any(Appointment.class))).thenAnswer(inv -> inv.getArgument(0));

        Appointment updated = service.updateStatus("APT-401", "completed");

        assertEquals("COMPLETED", updated.getStatus());
    }
}
