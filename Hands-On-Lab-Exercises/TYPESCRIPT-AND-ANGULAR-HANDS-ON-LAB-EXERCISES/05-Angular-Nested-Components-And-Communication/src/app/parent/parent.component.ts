import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { Student } from '../models/student.model';
import { StudentCardComponent } from '../student-card/student-card.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent, StudentCardComponent],
  template: `
    <section class="box">
      <h2>ParentComponent</h2>
      <p class="muted">
        Select any student card to pass that student to <strong>ChildComponent</strong>
        using <code>&#64;Input</code>, or click the button in the child to send the
        selected student back using <code>&#64;Output</code> and <code>EventEmitter</code>.
      </p>

      @if (messageFromChild) {
        <div class="banner">
          {{ messageFromChild }}
        </div>
      }

      <app-child
        [student]="selectedStudent"
        (studentConfirmed)="onStudentConfirmed($event)"
      ></app-child>
    </section>

    <section class="box">
      <h2>Student Cards (Reusable StudentCardComponent)</h2>
      <p class="muted">
        Showing {{ students.length }} students from ParentComponent using <code>&#64;for</code>.
      </p>

      <div class="card-grid">
        @for (student of students; track student.studentId) {
          <app-student-card
            [student]="student"
            [isSelected]="selectedStudent?.studentId === student.studentId"
            (studentSelected)="onStudentSelected($event)"
          ></app-student-card>
        }
      </div>
    </section>
  `
})
export class ParentComponent {
  students: Student[] = [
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
      marks: 76
    },
    {
      studentId: 104,
      studentName: 'Sneha Nair',
      department: 'CSE',
      email: 'sneha@example.com',
      marks: 36
    },
    {
      studentId: 105,
      studentName: 'Rahul Verma',
      department: 'ECE',
      email: 'rahul@example.com',
      marks: 88
    }
  ];

  selectedStudent: Student | null = this.students[0];
  messageFromChild = '';

  onStudentSelected(student: Student): void {
    this.selectedStudent = student;
    this.messageFromChild = `Parent selected ${student.studentName} (ID: ${student.studentId}) from StudentCardComponent.`;
  }

  onStudentConfirmed(student: Student): void {
    this.messageFromChild = `Received from ChildComponent (@Output): ${student.studentName} (ID: ${student.studentId}, Dept: ${student.department}, Marks: ${student.marks}).`;
  }
}
