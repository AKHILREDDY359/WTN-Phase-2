import { Component } from '@angular/core';
import { ReactiveStudentFormComponent } from './reactive-form/reactive-student-form.component';
import { TemplateStudentFormComponent } from './template-form/template-student-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TemplateStudentFormComponent, ReactiveStudentFormComponent],
  template: `
    <div class="page">
      <header class="app-header">
        <h1>Angular Forms &amp; Validations</h1>
        <p>
          Exercise 09 &mdash; Template-Driven Forms, Reactive Forms, Validation Messages,
          and Spring Boot REST API Submission
        </p>
      </header>

      <div class="tabs">
        <button
          type="button"
          class="tab-btn"
          [class.active]="activeTab === 'template'"
          (click)="activeTab = 'template'"
        >
          Template-Driven Form
        </button>
        <button
          type="button"
          class="tab-btn"
          [class.active]="activeTab === 'reactive'"
          (click)="activeTab = 'reactive'"
        >
          Reactive Form
        </button>
      </div>

      @if (activeTab === 'template') {
        <app-template-student-form></app-template-student-form>
      } @else {
        <app-reactive-student-form></app-reactive-student-form>
      }

      <section class="box">
        <h2>Validation Rules Implemented (Both Forms)</h2>
        <ul class="rules">
          <li><strong>Required:</strong> Name, Department, Email, and Marks cannot be empty.</li>
          <li><strong>MinLength:</strong> Student Name must be at least 3 characters.</li>
          <li><strong>Pattern:</strong> Student Name accepts only letters and spaces (<code>^[A-Za-z ]+$</code>).</li>
          <li><strong>Email:</strong> Must be a valid email format.</li>
          <li><strong>Min and Max:</strong> Marks must be between <code>0</code> and <code>100</code>.</li>
        </ul>
      </section>
    </div>
  `
})
export class AppComponent {
  activeTab: 'template' | 'reactive' = 'template';
}
