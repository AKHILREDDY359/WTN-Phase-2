package com.medcore.hms.billing.controller;

import com.medcore.hms.billing.dto.CreateInvoiceRequest;
import com.medcore.hms.billing.dto.PayInvoiceRequest;
import com.medcore.hms.billing.model.Invoice;
import com.medcore.hms.billing.service.BillingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/billing/invoices")
@Tag(name = "Billing & Payments", description = "Itemized invoices and payment settlement")
public class BillingController {

    private final BillingService service;

    public BillingController(BillingService service) {
        this.service = service;
    }

    @GetMapping
    @Operation(summary = "List invoices scoped by role or patientId")
    public List<Invoice> list(
            @RequestHeader(value = "X-User-Role", defaultValue = "") String role,
            @RequestHeader(value = "X-User-Id", defaultValue = "") String userId,
            @RequestParam(required = false) String patientId
    ) {
        return service.list(role, userId, patientId);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get invoice by ID")
    public Invoice getById(@PathVariable String id) {
        return service.getById(id);
    }

    @PostMapping
    @Operation(summary = "Create an itemized invoice")
    public ResponseEntity<Invoice> create(@Valid @RequestBody CreateInvoiceRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    @PostMapping("/{id}/pay")
    @Operation(summary = "Settle an invoice using UPI, Card, or NetBanking")
    public Invoice pay(@PathVariable String id, @Valid @RequestBody PayInvoiceRequest request) {
        return service.pay(id, request.method());
    }
}
