import { Component, OnInit } from '@angular/core';
import { Student } from './models/student.model';
import { StudentLifecycleComponent } from './student-lifecycle/student-lifecycle.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentLifecycleComponent],
  template: `
    <div class="page">
      <header class="app-header">
        <h1>Angular Lifecycle Methods</h1>
        <p>
          Exercise 06 &mdash; Observing all 8 lifecycle hooks using the browser console
        </p>
      </header>

      <section class="box">
        <h2>Student Controls</h2>
        <p class="muted">
          Open DevTools Console (<code>F12</code> &rarr; Console) to observe every lifecycle
          hook in execution order. Switch students to trigger <code>ngOnChanges()</code>,
          or hide the component to trigger <code>ngOnDestroy()</code>.
        </p>

        <div class="controls">
          @for (s of students; track s.studentId) {
            <button
              type="button"
              [class.active]="selectedStudent.studentId === s.studentId"
              (click)="selectStudent(s)"
            >
              {{ s.studentName }}
            </button>
          }

          <button
            type="button"
            [class.danger]="showChild"
            [class.success]="!showChild"
            (click)="toggleChild()"
          >
            {{ showChild ? 'Destroy Child Component' : 'Create Child Component' }}
          </button>
        </div>

        @if (showChild) {
          <app-student-lifecycle [student]="selectedStudent">
            Projected content rendered inside &lt;ng-content&gt; (for ngAfterContentInit).
          </app-student-lifecycle>
        } @else {
          <p class="muted">
            StudentLifecycleComponent has been destroyed. Check the console for
            <code>8. ngOnDestroy() called - cleaning up timer</code>.
          </p>
        }
      </section>

      <section class="box">
        <h2>Angular Lifecycle Hook Execution Order</h2>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Method</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td><code>ngOnChanges()</code></td>
              <td>Runs before <code>ngOnInit()</code> and whenever an <code>&#64;Input()</code> changes.</td>
            </tr>
            <tr>
              <td>2</td>
              <td><code>ngOnInit()</code></td>
              <td>Runs once to initialize data (e.g., load student records).</td>
            </tr>
            <tr>
              <td>3</td>
              <td><code>ngDoCheck()</code></td>
              <td>Runs during every change detection cycle.</td>
            </tr>
            <tr>
              <td>4</td>
              <td><code>ngAfterContentInit()</code></td>
              <td>Runs once after projected content (<code>&lt;ng-content&gt;</code>) is initialized.</td>
            </tr>
            <tr>
              <td>5</td>
              <td><code>ngAfterContentChecked()</code></td>
              <td>Runs after every check of projected content.</td>
            </tr>
            <tr>
              <td>6</td>
              <td><code>ngAfterViewInit()</code></td>
              <td>Runs once after the component view and child views initialize.</td>
            </tr>
            <tr>
              <td>7</td>
              <td><code>ngAfterViewChecked()</code></td>
              <td>Runs after every check of the component view and child views.</td>
            </tr>
            <tr>
              <td>8</td>
              <td><code>ngOnDestroy()</code></td>
              <td>Runs right before the component is removed (cleanup timers/subscriptions).</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  `
})
export class AppComponent implements OnInit {
  students: Student[] = [];
  selectedStudent!: Student;
  showChild = true;

  // Exercise 2: Load student records inside ngOnInit()
  ngOnInit(): void {
    console.log('AppComponent: ngOnInit() - loading student records');
    this.students = [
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
        marks: 78
      }
    ];
    this.selectedStudent = this.students[0];
  }

  selectStudent(student: Student): void {
    this.selectedStudent = student;
  }

  toggleChild(): void {
    this.showChild = !this.showChild;
  }
}
