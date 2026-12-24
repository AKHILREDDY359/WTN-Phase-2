import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Student } from '../models/student.model';
import { StudentApiService } from '../services/student-api.service';

// Exercise 3: Dynamic routing (/students/:id)
@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="box">
      <h2>Student Details (Route: /students/{{ studentId }})</h2>

      @if (loading) {
        <div class="status-box status-loading">
          Loading student ID {{ studentId }} from backend...
        </div>
      }

      @if (errorMessage) {
        <div class="status-box status-error">
          <strong>Error:</strong> {{ errorMessage }}
        </div>
      }

      @if (!loading && !errorMessage && student) {
        <div class="detail-card">
          <p><strong>Student ID:</strong> {{ student.studentId }}</p>
          <p><strong>Name:</strong> {{ student.studentName }}</p>
          <p><strong>Department:</strong> {{ student.department }}</p>
          <p><strong>Email:</strong> {{ student.email }}</p>
          <p><strong>Marks:</strong> {{ student.marks }}</p>
        </div>
      }

      @if (!loading && !errorMessage && !student) {
        <div class="status-box status-error">
          No student found with ID {{ studentId }}.
        </div>
      }

      <div class="actions">
        <a routerLink="/students" class="btn-link secondary">&larr; Back to Students</a>
      </div>
    </section>
  `
})
export class StudentDetailComponent implements OnInit {
  studentId = 0;
  student: Student | null = null;
  loading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private studentApi: StudentApiService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.studentId = Number(idParam);

    if (!this.studentId || Number.isNaN(this.studentId)) {
      this.errorMessage = 'Invalid student ID in URL.';
      return;
    }

    this.loadStudent();
  }

  private loadStudent(): void {
    this.loading = true;
    this.errorMessage = '';

    this.studentApi.getStudentById(this.studentId).subscribe({
      next: (data) => {
        this.student = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage =
          `Could not fetch student ID ${this.studentId}. Make sure the Spring Boot backend is running on http://localhost:8080.`;
        console.error('Error loading student:', err);
      }
    });
  }
}
