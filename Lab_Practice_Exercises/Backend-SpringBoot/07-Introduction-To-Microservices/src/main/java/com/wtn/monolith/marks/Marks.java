package com.wtn.monolith.marks;

public class Marks {
    private int marksId;
    private int studentId;
    private int courseId;
    private double score;

    public Marks() {
    }

    public Marks(int marksId, int studentId, int courseId, double score) {
        this.marksId = marksId;
        this.studentId = studentId;
        this.courseId = courseId;
        this.score = score;
    }

    public int getMarksId() {
        return marksId;
    }

    public void setMarksId(int marksId) {
        this.marksId = marksId;
    }

    public int getStudentId() {
        return studentId;
    }

    public void setStudentId(int studentId) {
        this.studentId = studentId;
    }

    public int getCourseId() {
        return courseId;
    }

    public void setCourseId(int courseId) {
        this.courseId = courseId;
    }

    public double getScore() {
        return score;
    }

    public void setScore(double score) {
        this.score = score;
    }
}
