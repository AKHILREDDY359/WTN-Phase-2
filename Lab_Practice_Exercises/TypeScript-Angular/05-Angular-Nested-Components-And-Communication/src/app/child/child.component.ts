import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-child',
  standalone: true,
  template: `
    <div class="child-box">
      <h3>ChildComponent (Receives data via &#64;Input)</h3>

      @if (student) {
        <p class="detail-row"><strong>Student ID:</strong> {{ student.studentId }}</p>
        <p class="detail-row"><strong>Name:</strong> {{ student.studentName }}</p>
        <p class="detail-row"><strong>Department:</strong> {{ student.department }}</p>
        <p class="detail-row"><strong>Email:</strong> {{ student.email }}</p>
        <p class="detail-row"><strong>Marks:</strong> {{ student.marks }}</p>

        <button type="button" class="secondary" (click)="sendToParent()">
          Send Selected Student to Parent (&#64;Output)
        </button>
      } @else {
        <p class="muted">No student selected yet. Pick a card below.</p>
      }
    </div>
  `
})
export class ChildComponent {
  @Input() student: Student | null = null;
  @Output() studentConfirmed = new EventEmitter<Student>();

  sendToParent(): void {
    if (this.student) {
      this.studentConfirmed.emit(this.student);
    }
  }
}
