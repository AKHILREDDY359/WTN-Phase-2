package com.medcore.hms.record.config;

import com.medcore.hms.record.model.MedicalRecord;
import com.medcore.hms.record.model.PrescribedMedication;
import com.medcore.hms.record.model.Vitals;
import com.medcore.hms.record.repository.MedicalRecordRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final MedicalRecordRepository repository;

    public DataInitializer(MedicalRecordRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) return;

        MedicalRecord r1 = new MedicalRecord();
        r1.setId("EMR-301");
        r1.setRxId("RX-201");
        r1.setAppointmentId("APT-403");
        r1.setPatientId("PAT-201");
        r1.setPatientName("Ananya Rao");
        r1.setDoctorId("DOC-106");
        r1.setDoctorName("Dr. Rohan Iyer");
        r1.setDepartment("General Medicine");
        r1.setDate("2026-12-18");
        r1.setDiagnosis("Acute Viral Pharyngitis");
        r1.setVitals(new Vitals("118/76 mmHg", "99.8 °F", "78 bpm", "99%"));
        r1.setNotes("Adequate hydration, warm saline gargles twice daily. Rest for 3 days. Review if fever persists past 72 hours.");
        r1.setFollowUpDate("2026-12-28");
        r1.addMedication(new PrescribedMedication("Paracetamol 500mg", "1 tablet", "TID (After food)", "3 days"));
        r1.addMedication(new PrescribedMedication("Cetirizine 10mg", "1 tablet", "OD (Night)", "5 days"));
        r1.addMedication(new PrescribedMedication("Vitamin C 500mg", "1 chewable", "OD (Morning)", "7 days"));

        MedicalRecord r2 = new MedicalRecord();
        r2.setId("EMR-302");
        r2.setRxId("RX-202");
        r2.setAppointmentId("APT-402");
        r2.setPatientId("PAT-202");
        r2.setPatientName("Karthik Reddy");
        r2.setDoctorId("DOC-102");
        r2.setDoctorName("Dr. Arjun Deshmukh");
        r2.setDepartment("Neurology");
        r2.setDate("2026-12-20");
        r2.setDiagnosis("Episodic Migraine without Aura");
        r2.setVitals(new Vitals("124/82 mmHg", "98.4 °F", "72 bpm", "98%"));
        r2.setNotes("Maintain a sleep & trigger diary. Limit screen glare late evenings. Brain MRI not indicated at this stage.");
        r2.setFollowUpDate("2027-01-10");
        r2.addMedication(new PrescribedMedication("Sumatriptan 50mg", "1 tablet", "SOS (At onset)", "Max 2/week"));
        r2.addMedication(new PrescribedMedication("Propranolol 20mg", "1 tablet", "BD", "14 days"));

        repository.save(r1);
        repository.save(r2);
    }
}
