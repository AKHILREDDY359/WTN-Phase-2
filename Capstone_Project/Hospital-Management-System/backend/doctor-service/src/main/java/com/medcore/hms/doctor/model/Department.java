package com.medcore.hms.doctor.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "departments")
public class Department {

    @Id
    @Column(length = 32)
    private String id;

    @Column(nullable = false, unique = true, length = 100)
    private String name;

    @Column(length = 100)
    private String wing;

    @Column(name = "head_doctor", length = 120)
    private String headDoctor;

    @Column(name = "doctors_count")
    private Integer doctorsCount;

    @Column(name = "active_beds")
    private Integer activeBeds;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, length = 24)
    private String status;

    public Department() {}

    public Department(String id, String name, String wing, String headDoctor,
                      Integer doctorsCount, Integer activeBeds, String description, String status) {
        this.id = id;
        this.name = name;
        this.wing = wing;
        this.headDoctor = headDoctor;
        this.doctorsCount = doctorsCount;
        this.activeBeds = activeBeds;
        this.description = description;
        this.status = status;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getWing() { return wing; }
    public void setWing(String wing) { this.wing = wing; }
    public String getHeadDoctor() { return headDoctor; }
    public void setHeadDoctor(String headDoctor) { this.headDoctor = headDoctor; }
    public Integer getDoctorsCount() { return doctorsCount; }
    public void setDoctorsCount(Integer doctorsCount) { this.doctorsCount = doctorsCount; }
    public Integer getActiveBeds() { return activeBeds; }
    public void setActiveBeds(Integer activeBeds) { this.activeBeds = activeBeds; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
