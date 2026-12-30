package com.wtn.monolith.student;

public class Student {
    private int studentId;
    private String studentName;
    private int departmentId;
    private int courseId;

    public Student() {
    }

    public Student(int studentId, String studentName, int departmentId, int courseId) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.departmentId = departmentId;
        this.courseId = courseId;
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

    public int getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(int departmentId) {
        this.departmentId = departmentId;
    }

    public int getCourseId() {
        return courseId;
    }

    public void setCourseId(int courseId) {
        this.courseId = courseId;
    }
}
