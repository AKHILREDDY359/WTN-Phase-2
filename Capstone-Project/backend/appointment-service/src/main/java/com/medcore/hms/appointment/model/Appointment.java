package com.medcore.hms.appointment.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

import java.time.Instant;

@Entity
@Table(name = "appointments")
public class Appointment {

    @Id
    @Column(length = 32)
    private String id;

    @Column(name = "patient_id", nullable = false, length = 32)
    private String patientId;

    @Column(name = "patient_name", nullable = false, length = 120)
    private String patientName;

    @Column(name = "doctor_id", nullable = false, length = 32)
    private String doctorId;

    @Column(name = "doctor_name", nullable = false, length = 120)
    private String doctorName;

    @Column(nullable = false, length = 100)
    private String department;

    @Column(name = "appointment_date", nullable = false, length = 20)
    private String date;

    @Column(nullable = false, length = 20)
    private String slot;

    @Column(nullable = false, length = 500)
    private String reason;

    @Column(nullable = false, length = 24)
    private String status;

    @Column(nullable = false)
    private Integer fee;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    public Appointment() {}

    public Appointment(String id, String patientId, String patientName, String doctorId,
                       String doctorName, String department, String date, String slot,
                       String reason, String status, Integer fee) {
        this.id = id;
        this.patientId = patientId;
        this.patientName = patientName;
        this.doctorId = doctorId;
        this.doctorName = doctorName;
        this.department = department;
        this.date = date;
        this.slot = slot;
        this.reason = reason;
        this.status = status;
        this.fee = fee;
    }

    @PrePersist
    void onCreate() {
        if (this.createdAt == null) this.createdAt = Instant.now();
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getPatientId() { return patientId; }
    public void setPatientId(String patientId) { this.patientId = patientId; }
    public String getPatientName() { return patientName; }
    public void setPatientName(String patientName) { this.patientName = patientName; }
    public String getDoctorId() { return doctorId; }
    public void setDoctorId(String doctorId) { this.doctorId = doctorId; }
    public String getDoctorName() { return doctorName; }
    public void setDoctorName(String doctorName) { this.doctorName = doctorName; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public String getSlot() { return slot; }
    public void setSlot(String slot) { this.slot = slot; }
    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Integer getFee() { return fee; }
    public void setFee(Integer fee) { this.fee = fee; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
