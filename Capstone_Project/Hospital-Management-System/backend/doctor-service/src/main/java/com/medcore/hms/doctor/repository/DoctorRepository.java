package com.medcore.hms.doctor.repository;

import com.medcore.hms.doctor.model.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DoctorRepository extends JpaRepository<Doctor, String> {
    List<Doctor> findByDepartmentIgnoreCase(String department);
}
