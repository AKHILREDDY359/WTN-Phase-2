package com.medcore.hms.patient.config;

import com.medcore.hms.patient.model.Patient;
import com.medcore.hms.patient.repository.PatientRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final PatientRepository repository;

    public DataInitializer(PatientRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) return;
        repository.saveAll(List.of(
                new Patient("PAT-201", "Ananya Rao", "ananya.rao@mail.com", "+91 98480 11223", 29, "Female", "O+", "Penicillin", "2026-10-14", "2026-12-18", "Madhapur, Hyderabad"),
                new Patient("PAT-202", "Karthik Reddy", "karthik.r@mail.com", "+91 99123 44556", 36, "Male", "B+", "None", "2026-11-02", "2026-12-20", "Indiranagar, Bengaluru"),
                new Patient("PAT-203", "Priya Sharma", "priya.sharma@mail.com", "+91 97001 88990", 42, "Female", "A+", "Sulfa drugs", "2026-11-22", "2026-12-12", "Baner, Pune"),
                new Patient("PAT-204", "Siddharth Nair", "sid.nair@mail.com", "+91 94440 77881", 24, "Male", "AB+", "Dust mites", "2026-12-01", "2026-12-21", "Adyar, Chennai")
        ));
    }
}
