import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="card">
      <!-- Exercise 2: Interpolation -->
      <h2>Student Profile: {{ studentName }}</h2>
      <p><strong>ID:</strong> {{ studentId }}</p>
      <p><strong>Department:</strong> {{ department }}</p>
      <p><strong>Email:</strong> {{ email }}</p>
      <p><strong>Marks:</strong> {{ marks }} ({{ marks >= 40 ? 'Pass' : 'Fail' }})</p>

      <!-- Exercise 3: Property Binding -->
      <button [disabled]="isLocked" [title]="buttonTip" (click)="addBonus()">
        Add +2 Bonus Marks
      </button>
      <!-- Exercise 4: Event Binding -->
      <button (click)="toggleLock()">
        {{ isLocked ? 'Unlock Editing' : 'Lock Editing' }}
      </button>
      <button (click)="saveProfile()">Save Profile</button>
      @if (message) {
        <p class="status">{{ message }}</p>
      }
    </div>

    <!-- Exercise 5: Two-Way Binding with ngModel -->
    <div class="card">
      <h3>Edit Profile (Two-Way Binding with ngModel)</h3>
      <div class="field">
        <label>Student Name</label>
        <input type="text" [(ngModel)]="studentName" [disabled]="isLocked" />
      </div>
      <div class="field">
        <label>Department</label>
        <select [(ngModel)]="department" [disabled]="isLocked">
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
        </select>
      </div>
      <div class="field">
        <label>Email</label>
        <input type="email" [(ngModel)]="email" [disabled]="isLocked" />
      </div>
      <div class="field">
        <label>Marks</label>
        <input type="number" [(ngModel)]="marks" [disabled]="isLocked" />
      </div>
    </div>
  `,
})
export class StudentComponent {
  studentId = 101;
  studentName = 'Ananya Rao';
  department = 'CSE';
  email = 'ananya@example.edu';
  marks = 88;
  isLocked = false;
  buttonTip = 'Click to add bonus marks';
  message = '';

  addBonus(): void {
    if (this.marks < 99) {
      this.marks += 2;
      this.message = 'Bonus marks added!';
    }
  }

  toggleLock(): void {
    this.isLocked = !this.isLocked;
  }

  saveProfile(): void {
    this.message = `Saved profile for ${this.studentName} (${this.department}, Marks: ${this.marks})`;
  }
}
