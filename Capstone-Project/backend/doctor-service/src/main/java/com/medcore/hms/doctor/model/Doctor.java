package com.medcore.hms.doctor.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "doctors")
public class Doctor {

    @Id
    @Column(length = 32)
    private String id;

    @Column(nullable = false, length = 120)
    private String name;

    @Column(nullable = false, unique = true, length = 160)
    private String email;

    @Column(nullable = false, length = 100)
    private String department;

    @Column(nullable = false, length = 140)
    private String specialization;

    @Column(length = 140)
    private String qualification;

    @Column(name = "experience_years")
    private Integer experienceYears;

    @Column(name = "consultation_fee", nullable = false)
    private Integer consultationFee;

    private Double rating;

    @Column(length = 40)
    private String room;

    @Column(name = "days_csv", length = 120)
    private String daysCsv;

    @Column(name = "slots_csv", length = 255)
    private String slotsCsv;

    @Column(nullable = false)
    private Boolean available;

    public Doctor() {}

    public Doctor(String id, String name, String email, String department, String specialization,
                  String qualification, Integer experienceYears, Integer consultationFee,
                  Double rating, String room, String daysCsv, String slotsCsv, Boolean available) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.department = department;
        this.specialization = specialization;
        this.qualification = qualification;
        this.experienceYears = experienceYears;
        this.consultationFee = consultationFee;
        this.rating = rating;
        this.room = room;
        this.daysCsv = daysCsv;
        this.slotsCsv = slotsCsv;
        this.available = available;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public String getSpecialization() { return specialization; }
    public void setSpecialization(String specialization) { this.specialization = specialization; }
    public String getQualification() { return qualification; }
    public void setQualification(String qualification) { this.qualification = qualification; }
    public Integer getExperienceYears() { return experienceYears; }
    public void setExperienceYears(Integer experienceYears) { this.experienceYears = experienceYears; }
    public Integer getConsultationFee() { return consultationFee; }
    public void setConsultationFee(Integer consultationFee) { this.consultationFee = consultationFee; }
    public Double getRating() { return rating; }
    public void setRating(Double rating) { this.rating = rating; }
    public String getRoom() { return room; }
    public void setRoom(String room) { this.room = room; }
    public String getDaysCsv() { return daysCsv; }
    public void setDaysCsv(String daysCsv) { this.daysCsv = daysCsv; }
    public String getSlotsCsv() { return slotsCsv; }
    public void setSlotsCsv(String slotsCsv) { this.slotsCsv = slotsCsv; }
    public Boolean getAvailable() { return available; }
    public void setAvailable(Boolean available) { this.available = available; }
}
