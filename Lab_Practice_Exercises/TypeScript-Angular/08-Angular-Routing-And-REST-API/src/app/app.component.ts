import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

// Exercise 2: Navigation with RouterLink and RouterOutlet
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="page">
      <header class="app-header">
        <h1>Angular Routing and REST API Integration</h1>
        <p>
          Exercise 08 &mdash; Angular Router + HttpClient connected to Spring Boot &amp; MySQL
        </p>
      </header>

      <nav class="navbar">
        <a routerLink="/home" routerLinkActive="active-link">Home</a>
        <a
          routerLink="/students"
          routerLinkActive="active-link"
          [routerLinkActiveOptions]="{ exact: true }"
        >
          Students
        </a>
        <a routerLink="/add-student" routerLinkActive="active-link">Add Student</a>
      </nav>

      <main>
        <router-outlet></router-outlet>
      </main>
    </div>
  `
})
export class AppComponent {}
