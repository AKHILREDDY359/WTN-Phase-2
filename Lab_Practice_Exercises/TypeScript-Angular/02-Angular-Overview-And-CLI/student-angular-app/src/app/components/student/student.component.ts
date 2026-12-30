import { Component } from '@angular/core';

@Component({
  selector: 'app-student',
  standalone: true,
  template: `
    <section class="card">
      <h2>Student Details</h2>
      <p><strong>Student ID:</strong> {{ studentId }}</p>
      <p><strong>Name:</strong> {{ studentName }}</p>
      <p><strong>Department:</strong> {{ department }}</p>
      <p><strong>Email:</strong> {{ email }}</p>
      <p><strong>Marks:</strong> {{ marks }}</p>
    </section>
  `,
})
export class StudentComponent {
  studentId = 101;
  studentName = 'Ananya Rao';
  department = 'CSE';
  email = 'ananya@example.edu';
  marks = 88.5;
}
