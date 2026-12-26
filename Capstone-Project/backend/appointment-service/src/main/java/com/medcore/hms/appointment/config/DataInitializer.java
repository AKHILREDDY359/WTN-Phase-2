package com.medcore.hms.appointment.config;

import com.medcore.hms.appointment.model.Appointment;
import com.medcore.hms.appointment.repository.AppointmentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final AppointmentRepository repository;

    public DataInitializer(AppointmentRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) return;
        repository.saveAll(List.of(
                new Appointment("APT-401", "PAT-201", "Ananya Rao", "DOC-101", "Dr. Kavya Menon", "Cardiology", "2026-12-26", "10:30", "Follow-up ECG & blood pressure review", "CONFIRMED", 850),
                new Appointment("APT-402", "PAT-202", "Karthik Reddy", "DOC-102", "Dr. Arjun Deshmukh", "Neurology", "2026-12-20", "15:00", "Recurring migraine evaluation", "COMPLETED", 900),
                new Appointment("APT-403", "PAT-201", "Ananya Rao", "DOC-106", "Dr. Rohan Iyer", "General Medicine", "2026-12-18", "11:00", "Seasonal fever and fatigue", "COMPLETED", 500),
                new Appointment("APT-404", "PAT-203", "Priya Sharma", "DOC-103", "Dr. Vikram Kulkarni", "Orthopedics", "2026-12-27", "14:00", "Right knee stiffness post-jogging", "PENDING", 700),
                new Appointment("APT-405", "PAT-204", "Siddharth Nair", "DOC-104", "Dr. Meera Krishnan", "Pediatrics", "2026-12-21", "16:00", "Annual wellness certificate", "CANCELLED", 650)
        ));
    }
}
