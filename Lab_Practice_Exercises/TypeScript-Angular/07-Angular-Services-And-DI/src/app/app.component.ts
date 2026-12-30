import { Component } from '@angular/core';
import { StudentComponent } from './student/student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentComponent],
  template: `
    <div class="page">
      <header class="app-header">
        <h1>Angular Services and Dependency Injection</h1>
        <p>
          Exercise 07 &mdash; StudentService injected into StudentComponent with full CRUD methods
        </p>
      </header>

      <app-student></app-student>
    </div>
  `
})
export class AppComponent {}
