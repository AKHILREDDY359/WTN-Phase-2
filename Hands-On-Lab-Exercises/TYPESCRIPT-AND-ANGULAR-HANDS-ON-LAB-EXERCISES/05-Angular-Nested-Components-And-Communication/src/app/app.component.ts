import { Component } from '@angular/core';
import { ParentComponent } from './parent/parent.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ParentComponent],
  template: `
    <div class="page">
      <header class="app-header">
        <h1>Nested Components and Component Communication</h1>
        <p>
          Exercise 05 &mdash; ParentComponent, ChildComponent, &#64;Input, &#64;Output,
          EventEmitter, and reusable StudentCardComponent
        </p>
      </header>

      <app-parent></app-parent>
    </div>
  `
})
export class AppComponent {}
