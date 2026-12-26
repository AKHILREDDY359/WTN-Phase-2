package com.medcore.hms.patient.repository;

import com.medcore.hms.patient.model.Patient;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PatientRepository extends JpaRepository<Patient, String> {
    Optional<Patient> findByEmailIgnoreCase(String email);
    List<Patient> findByNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrIdContainingIgnoreCase(
            String name, String email, String id);
}
