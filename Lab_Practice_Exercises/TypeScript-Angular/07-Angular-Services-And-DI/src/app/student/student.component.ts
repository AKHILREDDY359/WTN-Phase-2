import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../models/student.model';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="box">
      <h2>{{ isEditing ? 'Update Student' : 'Add Student' }}</h2>

      @if (statusMessage) {
        <div class="banner" [class.error]="isError">{{ statusMessage }}</div>
      }

      <div class="form-grid">
        <label class="field">
          Student ID
          <input
            type="number"
            [(ngModel)]="formStudent.studentId"
            [disabled]="isEditing"
            placeholder="e.g. 104"
          />
        </label>

        <label class="field">
          Student Name
          <input
            type="text"
            [(ngModel)]="formStudent.studentName"
            placeholder="Enter name"
          />
        </label>

        <label class="field">
          Department
          <select [(ngModel)]="formStudent.department">
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="IT">IT</option>
            <option value="MECH">MECH</option>
          </select>
        </label>

        <label class="field">
          Email
          <input
            type="email"
            [(ngModel)]="formStudent.email"
            placeholder="student@example.com"
          />
        </label>

        <label class="field">
          Marks (0 - 100)
          <input
            type="number"
            [(ngModel)]="formStudent.marks"
            min="0"
            max="100"
          />
        </label>
      </div>

      <div class="actions">
        <button type="button" (click)="saveStudent()">
          {{ isEditing ? 'Update Student' : 'Add Student' }}
        </button>
        @if (isEditing) {
          <button type="button" class="secondary" (click)="resetForm()">
            Cancel Edit
          </button>
        }
      </div>
    </section>

    <section class="box">
      <h2>Find Student by ID (getStudentById)</h2>
      <div class="actions">
        <input
          type="number"
          [(ngModel)]="searchId"
          placeholder="Enter Student ID (e.g. 101)"
        />
        <button type="button" (click)="findStudent()">Search</button>
      </div>

      @if (foundStudent) {
        <div class="lookup-result">
          <strong>Found:</strong>
          {{ foundStudent.studentId }} &mdash; {{ foundStudent.studentName }}
          ({{ foundStudent.department }}, {{ foundStudent.email }}, Marks: {{ foundStudent.marks }})
        </div>
      } @else if (searchAttempted) {
        <div class="lookup-result">No student found with ID {{ searchId }}.</div>
      }
    </section>

    <section class="box">
      <h2>Student List (Data from StudentService)</h2>
      <p class="muted">
        Total students: <strong>{{ students.length }}</strong>
      </p>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Email</th>
            <th>Marks</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (s of students; track s.studentId) {
            <tr>
              <td>{{ s.studentId }}</td>
              <td>{{ s.studentName }}</td>
              <td>{{ s.department }}</td>
              <td>{{ s.email }}</td>
              <td>{{ s.marks }}</td>
              <td class="actions">
                <button type="button" class="edit" (click)="editStudent(s)">
                  Edit
                </button>
                <button type="button" class="danger" (click)="deleteStudent(s.studentId)">
                  Delete
                </button>
              </td>
            </tr>
          } @empty {
            <tr>
              <td colspan="6" class="muted">No students available.</td>
            </tr>
          }
        </tbody>
      </table>
    </section>
  `
})
export class StudentComponent implements OnInit {
  students: Student[] = [];
  formStudent: Student = this.createEmptyStudent();
  isEditing = false;

  searchId: number | null = null;
  foundStudent: Student | undefined;
  searchAttempted = false;

  statusMessage = '';
  isError = false;

  // Exercise 3: Inject StudentService using Dependency Injection
  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
    this.resetForm();
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
  }

  saveStudent(): void {
    if (!this.formStudent.studentName.trim() || !this.formStudent.email.trim()) {
      this.showMessage('Student name and email are required.', true);
      return;
    }

    if (this.formStudent.marks < 0 || this.formStudent.marks > 100) {
      this.showMessage('Marks must be between 0 and 100.', true);
      return;
    }

    if (this.isEditing) {
      const updated = this.studentService.updateStudent(this.formStudent);
      if (updated) {
        this.showMessage(`Updated student ID ${this.formStudent.studentId}.`, false);
        this.loadStudents();
        this.resetForm();
      } else {
        this.showMessage('Student not found for update.', true);
      }
    } else {
      const added = this.studentService.addStudent(this.formStudent);
      if (added) {
        this.showMessage(`Added student ${this.formStudent.studentName}.`, false);
        this.loadStudents();
        this.resetForm();
      } else {
        this.showMessage(`Student ID ${this.formStudent.studentId} already exists.`, true);
      }
    }
  }

  editStudent(student: Student): void {
    this.formStudent = { ...student };
    this.isEditing = true;
    this.statusMessage = '';
  }

  deleteStudent(studentId: number): void {
    const deleted = this.studentService.deleteStudent(studentId);
    if (deleted) {
      this.showMessage(`Deleted student ID ${studentId}.`, false);
      if (this.foundStudent?.studentId === studentId) {
        this.foundStudent = undefined;
      }
      this.loadStudents();
    }
  }

  findStudent(): void {
    this.searchAttempted = true;
    if (this.searchId === null) {
      this.foundStudent = undefined;
      return;
    }
    this.foundStudent = this.studentService.getStudentById(Number(this.searchId));
  }

  resetForm(): void {
    this.formStudent = this.createEmptyStudent();
    this.isEditing = false;
  }

  private createEmptyStudent(): Student {
    return {
      studentId: this.students.length > 0 ? Math.max(...this.students.map((s) => s.studentId)) + 1 : 101,
      studentName: '',
      department: 'CSE',
      email: '',
      marks: 0
    };
  }

  private showMessage(message: string, isError: boolean): void {
    this.statusMessage = message;
    this.isError = isError;
  }
}
