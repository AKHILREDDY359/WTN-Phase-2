import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { StudentApiService } from '../services/student-api.service';

// Exercise 2, 3, 4 & 5: Reactive Student Registration Form
@Component({
  selector: 'app-reactive-student-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section class="box">
      <h2>Reactive Registration Form</h2>
      <p class="muted">
        Built with <code>ReactiveFormsModule</code>, <code>FormBuilder</code>, and
        <code>Validators</code>.
      </p>

      @if (successMessage) {
        <div class="banner banner-success">{{ successMessage }}</div>
      }

      @if (errorMessage) {
        <div class="banner banner-error">{{ errorMessage }}</div>
      }

      <form [formGroup]="studentForm" (ngSubmit)="onSubmit()" novalidate>
        <div class="form-grid">
          <div class="field">
            <label for="rxName">Student Name *</label>
            <input
              id="rxName"
              type="text"
              formControlName="studentName"
              placeholder="e.g. Divya Sharma"
              [class.invalid]="showError('studentName')"
            />
            @if (showError('studentName')) {
              @if (f['studentName'].errors?.['required']) {
                <span class="error-text">Student name is required.</span>
              }
              @if (f['studentName'].errors?.['minlength']) {
                <span class="error-text">Student name must be at least 3 characters.</span>
              }
              @if (f['studentName'].errors?.['pattern']) {
                <span class="error-text">Only letters and spaces are allowed.</span>
              }
            }
          </div>

          <div class="field">
            <label for="rxDept">Department *</label>
            <select
              id="rxDept"
              formControlName="department"
              [class.invalid]="showError('department')"
            >
              <option value="">-- Select Department --</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="IT">IT</option>
              <option value="MECH">MECH</option>
            </select>
            @if (showError('department')) {
              <span class="error-text">Department is required.</span>
            }
          </div>

          <div class="field">
            <label for="rxEmail">Email *</label>
            <input
              id="rxEmail"
              type="email"
              formControlName="email"
              placeholder="student@example.com"
              [class.invalid]="showError('email')"
            />
            @if (showError('email')) {
              @if (f['email'].errors?.['required']) {
                <span class="error-text">Email is required.</span>
              }
              @if (f['email'].errors?.['email']) {
                <span class="error-text">Please enter a valid email address.</span>
              }
            }
          </div>

          <div class="field">
            <label for="rxMarks">Marks (0 - 100) *</label>
            <input
              id="rxMarks"
              type="number"
              formControlName="marks"
              placeholder="0 to 100"
              [class.invalid]="showError('marks')"
            />
            @if (showError('marks')) {
              @if (f['marks'].errors?.['required']) {
                <span class="error-text">Marks are required.</span>
              }
              @if (f['marks'].errors?.['min']) {
                <span class="error-text">Marks cannot be less than 0.</span>
              }
              @if (f['marks'].errors?.['max']) {
                <span class="error-text">Marks cannot exceed 100.</span>
              }
            }
          </div>
        </div>

        <div class="actions">
          <button type="submit" class="submit-btn" [disabled]="submitting">
            {{ submitting ? 'Submitting...' : 'Register Student (POST /students)' }}
          </button>
          <button type="button" class="secondary-btn" (click)="resetForm()">
            Reset
          </button>
        </div>
      </form>
    </section>
  `
})
export class ReactiveStudentFormComponent {
  studentForm: FormGroup;
  submitted = false;
  submitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private studentApi: StudentApiService
  ) {
    this.studentForm = this.fb.group({
      studentName: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.pattern(/^[A-Za-z ]+$/)
        ]
      ],
      department: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      marks: [
        0,
        [Validators.required, Validators.min(0), Validators.max(100)]
      ]
    });
  }

  get f() {
    return this.studentForm.controls;
  }

  showError(controlName: string): boolean {
    const control = this.studentForm.get(controlName);
    return !!control && control.invalid && (control.touched || this.submitted);
  }

  onSubmit(): void {
    this.submitted = true;
    this.successMessage = '';
    this.errorMessage = '';

    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      this.errorMessage = 'Please fix the validation errors before submitting.';
      return;
    }

    this.submitting = true;

    this.studentApi.registerStudent(this.studentForm.value).subscribe({
      next: (created) => {
        this.submitting = false;
        this.successMessage =
          `Student "${created.studentName}" registered successfully (ID: ${created.studentId ?? 'saved'}).`;
        this.resetForm();
      },
      error: (err) => {
        this.submitting = false;
        this.errorMessage =
          'Could not submit to backend API. Start Spring Boot on http://localhost:8080 and try again.';
        console.error('Reactive form submit error:', err);
      }
    });
  }

  resetForm(): void {
    this.submitted = false;
    this.studentForm.reset({
      studentName: '',
      department: '',
      email: '',
      marks: 0
    });
  }
}
