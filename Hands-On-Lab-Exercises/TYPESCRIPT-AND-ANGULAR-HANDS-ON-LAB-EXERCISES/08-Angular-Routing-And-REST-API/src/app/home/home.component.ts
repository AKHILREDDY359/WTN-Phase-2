import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="box">
      <h2>Welcome to the Student Management Portal</h2>
      <p>
        This Angular 18 app demonstrates client-side routing (<code>RouterLink</code>,
        <code>RouterOutlet</code>, dynamic <code>/students/:id</code>) connected to the
        Spring Boot + MySQL REST API (<code>GET / POST / DELETE /students</code>) using
        <code>HttpClient</code>.
      </p>

      <div class="actions" style="margin-top: 14px;">
        <a routerLink="/students" class="btn-link">View Students (MySQL)</a>
        <a routerLink="/add-student" class="btn-link secondary">Add New Student</a>
      </div>
    </section>

    <section class="box">
      <h2>Configured Routes</h2>
      <table>
        <thead>
          <tr>
            <th>Route</th>
            <th>Component</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>/home</code></td>
            <td><code>HomeComponent</code></td>
            <td>Overview and quick links</td>
          </tr>
          <tr>
            <td><code>/students</code></td>
            <td><code>StudentListComponent</code></td>
            <td>Loads students from <code>GET /students</code> with loading &amp; error states</td>
          </tr>
          <tr>
            <td><code>/students/:id</code></td>
            <td><code>StudentDetailComponent</code></td>
            <td>Dynamic route loading a single student via <code>GET /students/&#123;id&#125;</code></td>
          </tr>
          <tr>
            <td><code>/add-student</code></td>
            <td><code>AddStudentComponent</code></td>
            <td>Creates a student via <code>POST /students</code></td>
          </tr>
        </tbody>
      </table>
    </section>
  `
})
export class HomeComponent {}
