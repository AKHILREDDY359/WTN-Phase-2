package com.medcore.hms.record.model;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "medical_records")
public class MedicalRecord {

    @Id
    @Column(length = 32)
    private String id;

    @Column(name = "rx_id", nullable = false, length = 32)
    private String rxId;

    @Column(name = "appointment_id", length = 32)
    private String appointmentId;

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

    @Column(name = "record_date", nullable = false, length = 20)
    private String date;

    @Column(nullable = false, length = 255)
    private String diagnosis;

    @Embedded
    private Vitals vitals;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(name = "follow_up_date", length = 20)
    private String followUpDate;

    @OneToMany(mappedBy = "record", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<PrescribedMedication> medications = new ArrayList<>();

    public MedicalRecord() {}

    public void addMedication(PrescribedMedication med) {
        med.setRecord(this);
        this.medications.add(med);
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getRxId() { return rxId; }
    public void setRxId(String rxId) { this.rxId = rxId; }
    public String getAppointmentId() { return appointmentId; }
    public void setAppointmentId(String appointmentId) { this.appointmentId = appointmentId; }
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
    public String getDiagnosis() { return diagnosis; }
    public void setDiagnosis(String diagnosis) { this.diagnosis = diagnosis; }
    public Vitals getVitals() { return vitals; }
    public void setVitals(Vitals vitals) { this.vitals = vitals; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public String getFollowUpDate() { return followUpDate; }
    public void setFollowUpDate(String followUpDate) { this.followUpDate = followUpDate; }
    public List<PrescribedMedication> getMedications() { return medications; }
    public void setMedications(List<PrescribedMedication> medications) { this.medications = medications; }
}
