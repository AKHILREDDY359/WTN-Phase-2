import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Student {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
  fee: number;
  joinedDate: Date;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h1>Student List — Directives & Pipes</h1>

      <div class="card">
        <label><strong>Filter by Department: </strong></label>
        <select [(ngModel)]="selectedDepartment">
          <option value="ALL">ALL</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
        </select>

        <!-- Exercise 1: @if, @for, @switch -->
        @if (filteredStudents.length > 0) {
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name (UpperCasePipe)</th>
                <th>Email (LowerCasePipe)</th>
                <th>Dept (@switch)</th>
                <th>Marks (DecimalPipe)</th>
                <th>Fee (CurrencyPipe)</th>
                <th>Joined (DatePipe)</th>
              </tr>
            </thead>
            <tbody>
              @for (s of filteredStudents; track s.studentId) {
                <!-- Exercise 3: ngClass and ngStyle -->
                <tr [ngClass]="s.marks >= 40 ? 'pass' : 'fail'">
                  <td>{{ s.studentId }}</td>
                  <td>{{ s.studentName | uppercase }}</td>
                  <td>{{ s.email | lowercase }}</td>
                  <td>
                    @switch (s.department) {
                      @case ('CSE') { Computer Science }
                      @case ('ECE') { Electronics }
                      @case ('IT') { Info Tech }
                      @default { Other }
                    }
                  </td>
                  <td [ngStyle]="{ 'font-weight': 'bold', color: s.marks >= 40 ? 'green' : 'red' }">
                    {{ s.marks | number:'1.2-2' }}
                  </td>
                  <td>{{ s.fee | currency:'INR' }}</td>
                  <td>{{ s.joinedDate | date:'mediumDate' }}</td>
                </tr>
              }
            </tbody>
          </table>
        } @else {
          <p>No students found in this department.</p>
        }
      </div>
    </div>
  `,
})
export class AppComponent {
  selectedDepartment = 'ALL';

  students: Student[] = [
    { studentId: 101, studentName: 'Ananya Rao', department: 'CSE', email: 'ANANYA@EXAMPLE.EDU', marks: 88.5, fee: 45000, joinedDate: new Date(2026, 6, 15) },
    { studentId: 102, studentName: 'Vikram Nair', department: 'ECE', email: 'VIKRAM@EXAMPLE.EDU', marks: 82.0, fee: 42000, joinedDate: new Date(2026, 6, 18) },
    { studentId: 103, studentName: 'Kiran Das', department: 'IT', email: 'KIRAN@EXAMPLE.EDU', marks: 91.25, fee: 44000, joinedDate: new Date(2026, 6, 20) },
    { studentId: 104, studentName: 'Meera Iyer', department: 'CSE', email: 'MEERA@EXAMPLE.EDU', marks: 36.5, fee: 45000, joinedDate: new Date(2026, 6, 22) },
  ];

  get filteredStudents(): Student[] {
    if (this.selectedDepartment === 'ALL') {
      return this.students;
    }
    return this.students.filter((s) => s.department === this.selectedDepartment);
  }
}
