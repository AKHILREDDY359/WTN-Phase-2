import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Student } from '../models/student.model';
import { StudentApiService } from '../services/student-api.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="box">
      <div class="actions" style="justify-content: space-between; margin-bottom: 10px;">
        <h2 style="margin: 0;">Students (From Spring Boot &amp; MySQL)</h2>
        <div class="actions">
          <button type="button" class="secondary" (click)="loadStudents()" [disabled]="loading">
            Refresh
          </button>
          <a routerLink="/add-student" class="btn-link">+ Add Student</a>
        </div>
      </div>

      @if (loading) {
        <div class="status-box status-loading">
          Loading student records from the backend API...
        </div>
      }

      @if (errorMessage) {
        <div class="status-box status-error">
          <strong>Error:</strong> {{ errorMessage }}
          <div style="margin-top: 8px;">
            <button type="button" (click)="loadStudents()">Retry</button>
          </div>
        </div>
      }

      @if (statusMessage) {
        <div class="status-box status-success">{{ statusMessage }}</div>
      }

      @if (!loading && !errorMessage) {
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
                  <a [routerLink]="['/students', s.studentId]" class="btn-link">
                    View Details
                  </a>
                  <button
                    type="button"
                    class="danger"
                    (click)="deleteStudent(s.studentId)"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="6" class="muted">
                  No student records found in MySQL. Click "+ Add Student" to create one.
                </td>
              </tr>
            }
          </tbody>
        </table>
      }
    </section>
  `
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  loading = false;
  errorMessage = '';
  statusMessage = '';

  constructor(private studentApi: StudentApiService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.loading = true;
    this.errorMessage = '';

    this.studentApi.getStudents().subscribe({
      next: (data) => {
        this.students = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage =
          'Could not load students. Make sure the Spring Boot MySQL backend is running on http://localhost:8080.';
        console.error('Error loading students:', err);
      }
    });
  }

  deleteStudent(id?: number): void {
    if (id === undefined) {
      return;
    }

    this.statusMessage = '';
    this.errorMessage = '';

    this.studentApi.deleteStudent(id).subscribe({
      next: () => {
        this.statusMessage = `Deleted student ID ${id}.`;
        this.loadStudents();
      },
      error: (err) => {
        this.errorMessage = `Failed to delete student ID ${id}.`;
        console.error('Error deleting student:', err);
      }
    });
  }
}
