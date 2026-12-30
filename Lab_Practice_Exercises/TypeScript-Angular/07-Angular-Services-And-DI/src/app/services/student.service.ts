import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

// Exercise 1 & 2: StudentService holds the student data and CRUD logic
// providedIn: 'root' registers one shared (singleton) instance across the app
@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students: Student[] = [
    {
      studentId: 101,
      studentName: 'Akhil Reddy',
      department: 'CSE',
      email: 'akhil@example.com',
      marks: 91
    },
    {
      studentId: 102,
      studentName: 'Divya Sharma',
      department: 'ECE',
      email: 'divya@example.com',
      marks: 84
    },
    {
      studentId: 103,
      studentName: 'Karthik Rao',
      department: 'IT',
      email: 'karthik@example.com',
      marks: 78
    }
  ];

  // Exercise 4: CRUD methods
  getStudents(): Student[] {
    return [...this.students];
  }

  getStudentById(studentId: number): Student | undefined {
    return this.students.find((s) => s.studentId === studentId);
  }

  addStudent(student: Student): boolean {
    if (this.getStudentById(student.studentId)) {
      return false;
    }
    this.students.push({ ...student });
    return true;
  }

  updateStudent(updatedStudent: Student): boolean {
    const index = this.students.findIndex((s) => s.studentId === updatedStudent.studentId);
    if (index === -1) {
      return false;
    }
    this.students[index] = { ...updatedStudent };
    return true;
  }

  deleteStudent(studentId: number): boolean {
    const index = this.students.findIndex((s) => s.studentId === studentId);
    if (index === -1) {
      return false;
    }
    this.students.splice(index, 1);
    return true;
  }
}
