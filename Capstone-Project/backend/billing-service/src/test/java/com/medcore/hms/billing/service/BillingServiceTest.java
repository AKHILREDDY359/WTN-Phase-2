package com.medcore.hms.billing.service;

import com.medcore.hms.billing.dto.CreateInvoiceRequest;
import com.medcore.hms.billing.model.Invoice;
import com.medcore.hms.billing.repository.InvoiceRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class BillingServiceTest {

    @Mock
    private InvoiceRepository repository;
    @Mock
    private BillingEventPublisher eventPublisher;

    @InjectMocks
    private BillingService service;

    @Test
    void createComputesTotalAndPublishesInvoiceEvent() {
        when(repository.existsById(anyString())).thenReturn(false);
        when(repository.save(any(Invoice.class))).thenAnswer(inv -> inv.getArgument(0));

        CreateInvoiceRequest req = new CreateInvoiceRequest(
                "APT-410", "PAT-201", "Ananya Rao", "Dr. Kavya Menon", "Cardiology", "2026-12-28",
                List.of(new CreateInvoiceRequest.ItemDto("Consultation", 850), new CreateInvoiceRequest.ItemDto("ECG", 600))
        );
        Invoice created = service.create(req);

        assertEquals(1450, created.getTotal());
        assertEquals("PENDING", created.getStatus());
        verify(eventPublisher).publish(anyString(), anyString(), anyString(), anyString());
    }

    @Test
    void payMarksInvoicePaidAndSetsTimestamp() {
        Invoice inv = new Invoice();
        inv.setId("INV-802");
        inv.setStatus("PENDING");
        inv.setTotal(1350);
        when(repository.findById("INV-802")).thenReturn(Optional.of(inv));
        when(repository.save(any(Invoice.class))).thenAnswer(i -> i.getArgument(0));

        Invoice paid = service.pay("INV-802", "UPI");

        assertEquals("PAID", paid.getStatus());
        assertEquals("UPI", paid.getMethod());
        assertNotNull(paid.getPaidAt());
    }
}
