package com.medcore.hms.billing.repository;

import com.medcore.hms.billing.model.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InvoiceRepository extends JpaRepository<Invoice, String> {
    List<Invoice> findByPatientIdOrderByDateDesc(String patientId);
}
