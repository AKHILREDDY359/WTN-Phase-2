import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-student-card',
  standalone: true,
  template: `
    <div class="student-card" [class.selected]="isSelected">
      <h3>{{ student.studentName }}</h3>
      <p><strong>ID:</strong> {{ student.studentId }}</p>
      <p><strong>Department:</strong> {{ student.department }}</p>
      <p><strong>Email:</strong> {{ student.email }}</p>
      <p><strong>Marks:</strong> {{ student.marks }}</p>
      <span
        class="badge"
        [class.badge-pass]="student.marks >= 40"
        [class.badge-fail]="student.marks < 40"
      >
        {{ student.marks >= 40 ? 'Pass' : 'Fail' }}
      </span>
      <button type="button" (click)="onSelect()">
        {{ isSelected ? 'Selected' : 'Select Student' }}
      </button>
    </div>
  `
})
export class StudentCardComponent {
  @Input({ required: true }) student!: Student;
  @Input() isSelected = false;

  @Output() studentSelected = new EventEmitter<Student>();

  onSelect(): void {
    this.studentSelected.emit(this.student);
  }
}
