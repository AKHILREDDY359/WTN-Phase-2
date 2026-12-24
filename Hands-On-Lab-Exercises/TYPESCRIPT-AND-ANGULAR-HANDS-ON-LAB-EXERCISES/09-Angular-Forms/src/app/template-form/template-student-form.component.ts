import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Student } from '../models/student.model';
import { StudentApiService } from '../services/student-api.service';

// Exercise 1, 3, 4 & 5: Template-Driven Student Registration Form
@Component({
  selector: 'app-template-student-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="box">
      <h2>Template-Driven Registration Form</h2>
      <p class="muted">
        Built with <code>FormsModule</code>, <code>ngForm</code>, and <code>ngModel</code>.
      </p>

      @if (successMessage) {
        <div class="banner banner-success">{{ successMessage }}</div>
      }

      @if (errorMessage) {
        <div class="banner banner-error">{{ errorMessage }}</div>
      }

      <form #studentForm="ngForm" (ngSubmit)="onSubmit(studentForm)" novalidate>
        <div class="form-grid">
          <div class="field">
            <label for="tdName">Student Name *</label>
            <input
              id="tdName"
              name="studentName"
              type="text"
              [(ngModel)]="student.studentName"
              #nameCtrl="ngModel"
              required
              minlength="3"
              pattern="^[A-Za-z ]+$"
              placeholder="e.g. Akhil Reddy"
              [class.invalid]="nameCtrl.invalid && (nameCtrl.touched || submitted)"
            />
            @if (nameCtrl.invalid && (nameCtrl.touched || submitted)) {
              @if (nameCtrl.errors?.['required']) {
                <span class="error-text">Student name is required.</span>
              }
              @if (nameCtrl.errors?.['minlength']) {
                <span class="error-text">Student name must be at least 3 characters.</span>
              }
              @if (nameCtrl.errors?.['pattern']) {
                <span class="error-text">Only letters and spaces are allowed.</span>
              }
            }
          </div>

          <div class="field">
            <label for="tdDept">Department *</label>
            <select
              id="tdDept"
              name="department"
              [(ngModel)]="student.department"
              #deptCtrl="ngModel"
              required
              [class.invalid]="deptCtrl.invalid && (deptCtrl.touched || submitted)"
            >
              <option value="">-- Select Department --</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="IT">IT</option>
              <option value="MECH">MECH</option>
            </select>
            @if (deptCtrl.invalid && (deptCtrl.touched || submitted)) {
              <span class="error-text">Department is required.</span>
            }
          </div>

          <div class="field">
            <label for="tdEmail">Email *</label>
            <input
              id="tdEmail"
              name="email"
              type="email"
              [(ngModel)]="student.email"
              #emailCtrl="ngModel"
              required
              email
              placeholder="student@example.com"
              [class.invalid]="emailCtrl.invalid && (emailCtrl.touched || submitted)"
            />
            @if (emailCtrl.invalid && (emailCtrl.touched || submitted)) {
              @if (emailCtrl.errors?.['required']) {
                <span class="error-text">Email is required.</span>
              }
              @if (emailCtrl.errors?.['email']) {
                <span class="error-text">Please enter a valid email address.</span>
              }
            }
          </div>

          <div class="field">
            <label for="tdMarks">Marks (0 - 100) *</label>
            <input
              id="tdMarks"
              name="marks"
              type="number"
              [(ngModel)]="student.marks"
              #marksCtrl="ngModel"
              required
              min="0"
              max="100"
              placeholder="0 to 100"
              [class.invalid]="marksCtrl.invalid && (marksCtrl.touched || submitted)"
            />
            @if (marksCtrl.invalid && (marksCtrl.touched || submitted)) {
              @if (marksCtrl.errors?.['required']) {
                <span class="error-text">Marks are required.</span>
              }
              @if (marksCtrl.errors?.['min']) {
                <span class="error-text">Marks cannot be less than 0.</span>
              }
              @if (marksCtrl.errors?.['max']) {
                <span class="error-text">Marks cannot exceed 100.</span>
              }
            }
          </div>
        </div>

        <div class="actions">
          <button type="submit" class="submit-btn" [disabled]="submitting">
            {{ submitting ? 'Submitting...' : 'Register Student (POST /students)' }}
          </button>
          <button type="button" class="secondary-btn" (click)="resetForm(studentForm)">
            Reset
          </button>
        </div>
      </form>
    </section>
  `
})
export class TemplateStudentFormComponent {
  student: Student = {
    studentName: '',
    department: '',
    email: '',
    marks: 0
  };

  submitted = false;
  submitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(private studentApi: StudentApiService) {}

  onSubmit(form: NgForm): void {
    this.submitted = true;
    this.successMessage = '';
    this.errorMessage = '';

    if (form.invalid) {
      this.errorMessage = 'Please fix the validation errors before submitting.';
      return;
    }

    this.submitting = true;

    this.studentApi.registerStudent({ ...this.student }).subscribe({
      next: (created) => {
        this.submitting = false;
        this.successMessage =
          `Student "${created.studentName}" registered successfully (ID: ${created.studentId ?? 'saved'}).`;
        this.resetForm(form);
      },
      error: (err) => {
        this.submitting = false;
        this.errorMessage =
          'Could not submit to backend API. Start Spring Boot on http://localhost:8080 and try again.';
        console.error('Template form submit error:', err);
      }
    });
  }

  resetForm(form: NgForm): void {
    this.submitted = false;
    form.resetForm({
      studentName: '',
      department: '',
      email: '',
      marks: 0
    });
  }
}
