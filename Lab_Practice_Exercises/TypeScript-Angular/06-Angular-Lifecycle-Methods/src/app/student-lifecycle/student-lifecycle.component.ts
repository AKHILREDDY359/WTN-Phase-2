import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  DoCheck,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges
} from '@angular/core';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-student-lifecycle',
  standalone: true,
  template: `
    <div class="lifecycle-card">
      <h3>StudentLifecycleComponent (Active)</h3>

      @if (student) {
        <p><strong>Student ID:</strong> {{ student.studentId }}</p>
        <p><strong>Name:</strong> {{ student.studentName }}</p>
        <p><strong>Department:</strong> {{ student.department }}</p>
        <p><strong>Email:</strong> {{ student.email }}</p>
        <p><strong>Marks:</strong> {{ student.marks }}</p>
      }

      <div class="change-info">
        <strong>ngOnChanges() Tracker:</strong>
        <p>Previous student: {{ previousStudentName }}</p>
        <p>Current student: {{ currentStudentName }}</p>
        <p>Total &#64;Input changes detected: {{ changeCount }}</p>
      </div>

      <div class="timer-badge">
        Component active for: {{ secondsActive }}s (cleared in ngOnDestroy)
      </div>

      <p class="muted" style="margin-top: 10px;">
        <ng-content></ng-content>
      </p>
    </div>
  `
})
export class StudentLifecycleComponent
  implements
    OnChanges,
    OnInit,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  @Input() student!: Student;

  previousStudentName = 'None';
  currentStudentName = 'None';
  changeCount = 0;

  secondsActive = 0;
  private timerId: ReturnType<typeof setInterval> | null = null;

  constructor() {
    console.log('0. constructor() called');
  }

  // Exercise 3: Track changes in @Input() properties
  ngOnChanges(changes: SimpleChanges): void {
    console.log('1. ngOnChanges() called', changes);

    if (changes['student']) {
      const prev: Student | undefined = changes['student'].previousValue;
      const curr: Student | undefined = changes['student'].currentValue;
      this.previousStudentName = prev ? prev.studentName : 'None (first change)';
      this.currentStudentName = curr ? curr.studentName : 'None';
      this.changeCount++;
    }
  }

  // Initialize component state and timer
  ngOnInit(): void {
    console.log('2. ngOnInit() called - starting timer');
    this.timerId = setInterval(() => {
      this.secondsActive++;
    }, 1000);
  }

  ngDoCheck(): void {
    console.log('3. ngDoCheck() called');
  }

  ngAfterContentInit(): void {
    console.log('4. ngAfterContentInit() called');
  }

  ngAfterContentChecked(): void {
    console.log('5. ngAfterContentChecked() called');
  }

  ngAfterViewInit(): void {
    console.log('6. ngAfterViewInit() called');
  }

  ngAfterViewChecked(): void {
    console.log('7. ngAfterViewChecked() called');
  }

  // Exercise 4: Cleanup timer when component is destroyed
  ngOnDestroy(): void {
    console.log('8. ngOnDestroy() called - cleaning up timer');
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}
