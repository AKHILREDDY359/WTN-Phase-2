package com.medcore.hms.doctor.config;

import com.medcore.hms.doctor.model.Department;
import com.medcore.hms.doctor.model.Doctor;
import com.medcore.hms.doctor.repository.DepartmentRepository;
import com.medcore.hms.doctor.repository.DoctorRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final DepartmentRepository departmentRepository;
    private final DoctorRepository doctorRepository;

    public DataInitializer(DepartmentRepository departmentRepository, DoctorRepository doctorRepository) {
        this.departmentRepository = departmentRepository;
        this.doctorRepository = doctorRepository;
    }

    @Override
    public void run(String... args) {
        if (departmentRepository.count() == 0) {
            departmentRepository.saveAll(List.of(
                    new Department("DEPT-01", "Cardiology", "Block A · Floor 3", "Dr. Kavya Menon", 6, 24, "Non-invasive diagnostics, echocardiography, and preventive cardiac care.", "ACTIVE"),
                    new Department("DEPT-02", "Neurology", "Block B · Floor 2", "Dr. Arjun Deshmukh", 5, 18, "Stroke unit, headache clinics, EEG monitoring, and neuro-rehabilitation.", "ACTIVE"),
                    new Department("DEPT-03", "Orthopedics", "Block A · Floor 1", "Dr. Vikram Kulkarni", 4, 20, "Joint replacement, sports injury rehabilitation, and trauma care.", "ACTIVE"),
                    new Department("DEPT-04", "Pediatrics", "Block C · Floor 2", "Dr. Meera Krishnan", 5, 16, "Neonatal wellness, immunizations, and comprehensive child healthcare.", "ACTIVE"),
                    new Department("DEPT-05", "Dermatology", "Block C · Floor 1", "Dr. Neha Kapoor", 3, 8, "Clinical dermatology, allergy screening, and outpatient procedures.", "ACTIVE"),
                    new Department("DEPT-06", "General Medicine", "Block B · Floor 1", "Dr. Rohan Iyer", 7, 30, "Primary consultations, chronic disease management, and health checkups.", "ACTIVE")
            ));
        }

        if (doctorRepository.count() == 0) {
            doctorRepository.saveAll(List.of(
                    new Doctor("DOC-101", "Dr. Kavya Menon", "kavya.menon@medcore.health", "Cardiology", "Interventional Cardiologist", "MD, DM (Cardiology)", 12, 850, 4.9, "A-304", "Mon,Tue,Wed,Fri", "09:30,10:30,11:30,14:30,16:00", true),
                    new Doctor("DOC-102", "Dr. Arjun Deshmukh", "arjun.d@medcore.health", "Neurology", "Clinical Neurologist", "MD, DM (Neurology)", 10, 900, 4.8, "B-208", "Mon,Wed,Thu,Sat", "10:00,11:00,15:00,16:30", true),
                    new Doctor("DOC-103", "Dr. Vikram Kulkarni", "vikram.k@medcore.health", "Orthopedics", "Sports & Joint Specialist", "MS (Orthopedics)", 9, 700, 4.7, "A-112", "Tue,Thu,Fri", "09:00,10:30,14:00,15:30", true),
                    new Doctor("DOC-104", "Dr. Meera Krishnan", "meera.k@medcore.health", "Pediatrics", "Senior Pediatrician", "MD (Pediatrics)", 14, 650, 4.9, "C-201", "Mon,Tue,Wed,Thu,Fri", "09:00,10:00,11:30,16:00,17:00", true),
                    new Doctor("DOC-105", "Dr. Neha Kapoor", "neha.kapoor@medcore.health", "Dermatology", "Clinical Dermatologist", "MD (DVL)", 7, 600, 4.6, "C-105", "Wed,Thu,Fri,Sat", "11:00,12:00,15:00,16:30", false),
                    new Doctor("DOC-106", "Dr. Rohan Iyer", "rohan.iyer@medcore.health", "General Medicine", "Internal Medicine Physician", "MD (General Medicine)", 11, 500, 4.8, "B-104", "Mon,Tue,Wed,Thu,Fri,Sat", "09:00,10:00,11:00,14:00,15:00,17:00", true)
            ));
        }
    }
}
