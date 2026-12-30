import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Student } from '../models/student.model';
import { StudentApiService } from '../services/student-api.service';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <section class="box">
      <h2>Add Student (POST /students)</h2>

      @if (errorMessage) {
        <div class="status-box status-error">
          <strong>Error:</strong> {{ errorMessage }}
        </div>
      }

      @if (successMessage) {
        <div class="status-box status-success">{{ successMessage }}</div>
      }

      <form (ngSubmit)="submitStudent()">
        <div class="form-grid">
          <label class="field">
            Student Name
            <input
              type="text"
              name="studentName"
              [(ngModel)]="student.studentName"
              placeholder="Enter student name"
              required
            />
          </label>

          <label class="field">
            Department
            <select name="department" [(ngModel)]="student.department" required>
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
              name="email"
              [(ngModel)]="student.email"
              placeholder="student@example.com"
              required
            />
          </label>

          <label class="field">
            Marks (0 - 100)
            <input
              type="number"
              name="marks"
              [(ngModel)]="student.marks"
              min="0"
              max="100"
              required
            />
          </label>
        </div>

        <div class="actions">
          <button type="submit" [disabled]="submitting">
            {{ submitting ? 'Saving...' : 'Save Student' }}
          </button>
          <a routerLink="/students" class="btn-link secondary">Cancel</a>
        </div>
      </form>
    </section>
  `
})
export class AddStudentComponent {
  student: Student = {
    studentName: '',
    department: 'CSE',
    email: '',
    marks: 0
  };

  submitting = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private studentApi: StudentApiService,
    private router: Router
  ) {}

  submitStudent(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.student.studentName.trim()) {
      this.errorMessage = 'Student name cannot be empty.';
      return;
    }

    if (!this.student.email.includes('@')) {
      this.errorMessage = 'Please enter a valid email address.';
      return;
    }

    if (this.student.marks < 0 || this.student.marks > 100) {
      this.errorMessage = 'Marks must be between 0 and 100.';
      return;
    }

    this.submitting = true;

    this.studentApi.addStudent(this.student).subscribe({
      next: (created) => {
        this.submitting = false;
        this.successMessage = `Saved ${created.studentName} (ID: ${created.studentId}).`;
        this.router.navigate(['/students']);
      },
      error: (err) => {
        this.submitting = false;
        this.errorMessage =
          'Could not save student. Make sure the Spring Boot MySQL backend is running on http://localhost:8080.';
        console.error('Error adding student:', err);
      }
    });
  }
}
