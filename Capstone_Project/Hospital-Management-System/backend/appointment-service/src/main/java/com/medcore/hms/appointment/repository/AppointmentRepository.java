package com.medcore.hms.appointment.repository;

import com.medcore.hms.appointment.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, String> {
    List<Appointment> findByPatientIdOrderByDateDesc(String patientId);
    List<Appointment> findByDoctorIdOrderByDateDesc(String doctorId);
}
