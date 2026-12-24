import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Student } from '../models/student.model';

export interface StudentDialogData {
  mode: 'add' | 'edit';
  student?: Student;
}

// Exercise 2: MatDialog + MatFormField + MatInput + MatButton for Add / Edit Student
@Component({
  selector: 'app-student-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  template: `
    <h2 mat-dialog-title>
      {{ data.mode === 'add' ? 'Add New Student' : 'Edit Student' }}
    </h2>

    <mat-dialog-content>
      <form [formGroup]="form" class="dialog-form">
        <mat-form-field appearance="outline" class="dialog-field">
          <mat-label>Student Name</mat-label>
          <input matInput formControlName="studentName" placeholder="e.g. Akhil Reddy" />
          @if (form.get('studentName')?.hasError('required')) {
            <mat-error>Student name is required.</mat-error>
          }
          @if (form.get('studentName')?.hasError('minlength')) {
            <mat-error>Minimum 3 characters required.</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="dialog-field">
          <mat-label>Department</mat-label>
          <input matInput formControlName="department" placeholder="e.g. CSE, ECE, IT" />
          @if (form.get('department')?.hasError('required')) {
            <mat-error>Department is required.</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="dialog-field">
          <mat-label>Email</mat-label>
          <input matInput type="email" formControlName="email" placeholder="student@example.com" />
          @if (form.get('email')?.hasError('required')) {
            <mat-error>Email is required.</mat-error>
          }
          @if (form.get('email')?.hasError('email')) {
            <mat-error>Enter a valid email address.</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline" class="dialog-field">
          <mat-label>Marks (0 - 100)</mat-label>
          <input matInput type="number" formControlName="marks" min="0" max="100" />
          @if (form.get('marks')?.hasError('required')) {
            <mat-error>Marks are required.</mat-error>
          }
          @if (form.get('marks')?.hasError('min') || form.get('marks')?.hasError('max')) {
            <mat-error>Marks must be between 0 and 100.</mat-error>
          }
        </mat-form-field>
      </form>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button type="button" (click)="cancel()">Cancel</button>
      <button mat-raised-button color="primary" type="button" (click)="save()">
        {{ data.mode === 'add' ? 'Add Student' : 'Save Changes' }}
      </button>
    </mat-dialog-actions>
  `
})
export class StudentDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<StudentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: StudentDialogData
  ) {
    const existing = data.student;
    this.form = this.fb.group({
      studentName: [existing?.studentName ?? '', [Validators.required, Validators.minLength(3)]],
      department: [existing?.department ?? '', [Validators.required]],
      email: [existing?.email ?? '', [Validators.required, Validators.email]],
      marks: [existing?.marks ?? 0, [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const result: Student = {
      ...this.form.value,
      studentId: this.data.student?.studentId
    };
    this.dialogRef.close(result);
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
