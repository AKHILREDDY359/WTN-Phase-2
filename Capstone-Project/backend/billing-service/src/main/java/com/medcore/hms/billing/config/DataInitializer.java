package com.medcore.hms.billing.config;

import com.medcore.hms.billing.model.Invoice;
import com.medcore.hms.billing.model.InvoiceItem;
import com.medcore.hms.billing.repository.InvoiceRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final InvoiceRepository repository;

    public DataInitializer(InvoiceRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) return;

        Invoice i1 = new Invoice();
        i1.setId("INV-801");
        i1.setAppointmentId("APT-403");
        i1.setPatientId("PAT-201");
        i1.setPatientName("Ananya Rao");
        i1.setDoctorName("Dr. Rohan Iyer");
        i1.setDepartment("General Medicine");
        i1.setDate("2026-12-18");
        i1.setTotal(740);
        i1.setStatus("PAID");
        i1.setMethod("UPI");
        i1.setPaidAt("2026-12-18 11:42");
        i1.addItem(new InvoiceItem("OPD Consultation Fee", 500));
        i1.addItem(new InvoiceItem("Pharmacy (RX-201)", 240));

        Invoice i2 = new Invoice();
        i2.setId("INV-802");
        i2.setAppointmentId("APT-402");
        i2.setPatientId("PAT-202");
        i2.setPatientName("Karthik Reddy");
        i2.setDoctorName("Dr. Arjun Deshmukh");
        i2.setDepartment("Neurology");
        i2.setDate("2026-12-20");
        i2.setTotal(1350);
        i2.setStatus("PENDING");
        i2.addItem(new InvoiceItem("Specialist Consultation", 900));
        i2.addItem(new InvoiceItem("Neurological Screening", 450));

        Invoice i3 = new Invoice();
        i3.setId("INV-803");
        i3.setAppointmentId("APT-401");
        i3.setPatientId("PAT-201");
        i3.setPatientName("Ananya Rao");
        i3.setDoctorName("Dr. Kavya Menon");
        i3.setDepartment("Cardiology");
        i3.setDate("2026-12-26");
        i3.setTotal(1450);
        i3.setStatus("PENDING");
        i3.addItem(new InvoiceItem("Cardiology Consultation", 850));
        i3.addItem(new InvoiceItem("12-Lead ECG", 600));

        repository.save(i1);
        repository.save(i2);
        repository.save(i3);
    }
}
