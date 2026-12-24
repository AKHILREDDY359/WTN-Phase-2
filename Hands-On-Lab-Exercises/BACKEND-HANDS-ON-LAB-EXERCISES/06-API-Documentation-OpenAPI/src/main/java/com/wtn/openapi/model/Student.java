package com.wtn.openapi.model;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Student record")
public class Student {

    @Schema(description = "Unique student ID", example = "103")
    private int studentId;

    @Schema(description = "Full name of the student", example = "Kiran Das")
    private String studentName;

    @Schema(description = "Department name", example = "CSE")
    private String department;

    @Schema(description = "Student email address", example = "kiran@example.edu")
    private String email;

    @Schema(description = "Marks scored (0 to 100)", example = "91.5")
    private double marks;

    public Student() {
    }

    public Student(int studentId, String studentName, String department, String email, double marks) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.department = department;
        this.email = email;
        this.marks = marks;
    }

    public int getStudentId() {
        return studentId;
    }

    public void setStudentId(int studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public double getMarks() {
        return marks;
    }

    public void setMarks(double marks) {
        this.marks = marks;
    }
}
