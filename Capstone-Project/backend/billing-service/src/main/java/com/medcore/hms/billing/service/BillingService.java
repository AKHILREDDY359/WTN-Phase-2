package com.medcore.hms.billing.service;

import com.medcore.hms.billing.dto.CreateInvoiceRequest;
import com.medcore.hms.billing.model.Invoice;
import com.medcore.hms.billing.model.InvoiceItem;
import com.medcore.hms.billing.repository.InvoiceRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class BillingService {

    private static final DateTimeFormatter PAID_FMT = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");

    private final InvoiceRepository repository;
    private final BillingEventPublisher eventPublisher;

    public BillingService(InvoiceRepository repository, BillingEventPublisher eventPublisher) {
        this.repository = repository;
        this.eventPublisher = eventPublisher;
    }

    public List<Invoice> list(String role, String userId, String patientIdFilter) {
        if ("PATIENT".equalsIgnoreCase(role) && userId != null && !userId.isBlank()) {
            return repository.findByPatientIdOrderByDateDesc(userId);
        }
        if (patientIdFilter != null && !patientIdFilter.isBlank()) {
            return repository.findByPatientIdOrderByDateDesc(patientIdFilter.trim());
        }
        return repository.findAll();
    }

    public Invoice getById(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Invoice not found: " + id));
    }

    @Transactional
    public Invoice create(CreateInvoiceRequest req) {
        Invoice invoice = new Invoice();
        invoice.setId(nextId());
        invoice.setAppointmentId(req.appointmentId());
        invoice.setPatientId(req.patientId().trim());
        invoice.setPatientName(req.patientName().trim());
        invoice.setDoctorName(req.doctorName().trim());
        invoice.setDepartment(req.department().trim());
        invoice.setDate(req.date() == null || req.date().isBlank() ? LocalDate.now().toString() : req.date().trim());
        invoice.setStatus("PENDING");

        int total = 0;
        if (req.items() != null) {
            for (CreateInvoiceRequest.ItemDto it : req.items()) {
                int amt = it.amount() == null ? 0 : it.amount();
                invoice.addItem(new InvoiceItem(it.label(), amt));
                total += amt;
            }
        }
        invoice.setTotal(total);

        Invoice saved = repository.save(invoice);
        eventPublisher.publish(
                "billing.invoice.generated",
                saved.getId(),
                "Invoice " + saved.getId() + " (₹" + saved.getTotal() + ") generated for " + saved.getAppointmentId() + ".",
                "warning"
        );
        return saved;
    }

    @Transactional
    public Invoice pay(String id, String method) {
        Invoice invoice = getById(id);
        if ("PAID".equalsIgnoreCase(invoice.getStatus())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Invoice is already paid: " + id);
        }
        invoice.setStatus("PAID");
        invoice.setMethod(method.trim());
        invoice.setPaidAt(LocalDateTime.now().format(PAID_FMT));
        Invoice saved = repository.save(invoice);
        eventPublisher.publish(
                "billing.payment.completed",
                saved.getId(),
                "Invoice " + saved.getId() + " (₹" + saved.getTotal() + ") paid via " + saved.getMethod() + ".",
                "success"
        );
        return saved;
    }

    private String nextId() {
        String id;
        do {
            id = "INV-" + ThreadLocalRandom.current().nextInt(810, 999);
        } while (repository.existsById(id));
        return id;
    }
}
