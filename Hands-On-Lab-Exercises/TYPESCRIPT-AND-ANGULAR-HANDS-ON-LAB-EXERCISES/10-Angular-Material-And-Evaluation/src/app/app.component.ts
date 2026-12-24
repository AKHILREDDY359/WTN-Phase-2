import { DecimalPipe } from '@angular/common';
import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Student } from './models/student.model';
import { StudentApiService } from './services/student-api.service';
import { StudentDialogComponent } from './student-dialog/student-dialog.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    DecimalPipe,
    MatToolbarModule,
    MatSidenavModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule
  ],
  template: `
    <mat-sidenav-container class="sidenav-container">
      <!-- MatSidenav -->
      <mat-sidenav #sidenav mode="side" [opened]="true" class="sidenav">
        <h3 class="sidenav-title">Student Dashboard</h3>
        <button mat-button class="nav-btn" (click)="selectedSection = 'dashboard'">
          Dashboard
        </button>
        <button mat-button class="nav-btn" (click)="openAddDialog()">
          + Add Student
        </button>
        <button mat-button class="nav-btn" (click)="loadStudents()">
          Refresh Data
        </button>
        <button mat-button class="nav-btn" (click)="selectedSection = 'about'">
          About Project
        </button>
      </mat-sidenav>

      <mat-sidenav-content>
        <!-- MatToolbar -->
        <mat-toolbar color="primary" class="toolbar">
          <button mat-button (click)="sidenav.toggle()">&#9776; Menu</button>
          <span>Student Management Dashboard (Angular Material)</span>
          <span class="toolbar-spacer"></span>
          <button mat-raised-button (click)="openAddDialog()">+ Add Student</button>
        </mat-toolbar>

        <main class="main-content">
          @if (selectedSection === 'about') {
            <div class="panel">
              <h2>Angular Material Evaluation Mini-Project</h2>
              <p>
                Built with Angular 18 standalone components and Angular Material:
                <code>MatToolbar</code>, <code>MatSidenav</code>, <code>MatTable</code>,
                <code>MatPaginator</code>, <code>MatSort</code>, <code>MatFormField</code>,
                <code>MatInput</code>, <code>MatButton</code>, and <code>MatDialog</code>.
              </p>
              <p>
                Integrated with the Spring Boot Student REST API (<code>GET</code>,
                <code>POST</code>, <code>PUT</code>, <code>DELETE /students</code>) via
                <code>HttpClient</code> and <code>proxy.conf.json</code>.
              </p>
              <button mat-raised-button color="primary" (click)="selectedSection = 'dashboard'">
                Back to Dashboard
              </button>
            </div>
          } @else {
            <!-- Summary Statistics -->
            <div class="stats-grid">
              <div class="stat-card">
                <div class="stat-label">Total Students</div>
                <div class="stat-value">{{ totalStudents }}</div>
              </div>
              <div class="stat-card">
                <div class="stat-label">Average Marks</div>
                <div class="stat-value">{{ averageMarks | number: '1.1-1' }}</div>
              </div>
              <div class="stat-card">
                <div class="stat-label">Passed (&ge; 40)</div>
                <div class="stat-value">{{ passCount }}</div>
              </div>
              <div class="stat-card">
                <div class="stat-label">Departments</div>
                <div class="stat-value">{{ departmentCount }}</div>
              </div>
            </div>

            <div class="panel">
              <div class="table-toolbar">
                <!-- MatFormField + MatInput -->
                <mat-form-field appearance="outline" class="filter-field">
                  <mat-label>Search students</mat-label>
                  <input
                    matInput
                    (keyup)="applyFilter($event)"
                    placeholder="Filter by name, department, or email"
                  />
                </mat-form-field>

                <div class="action-cell">
                  <button mat-button (click)="loadStudents()" [disabled]="loading">
                    Refresh
                  </button>
                  <button mat-raised-button color="primary" (click)="openAddDialog()">
                    + Add Student
                  </button>
                </div>
              </div>

              @if (loading) {
                <div class="status-banner status-loading">
                  Loading student records from Spring Boot REST API...
                </div>
              }

              @if (errorMessage) {
                <div class="status-banner status-error">
                  <strong>Error:</strong> {{ errorMessage }}
                  <button mat-button (click)="loadStudents()">Retry</button>
                </div>
              }

              @if (successMessage) {
                <div class="status-banner status-success">
                  {{ successMessage }}
                </div>
              }

              <!-- MatTable + MatSort -->
              <table
                mat-table
                [dataSource]="dataSource"
                matSort
                class="full-width-table"
              >
                <ng-container matColumnDef="studentId">
                  <th mat-header-cell *matHeaderCellDef mat-sort-header>ID</th>
                  <td mat-cell *matCellDef="let s">{{ s.studentId }}</td>
                </ng-container>

                <ng-container matColumnDef="studentName">
                  <th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th>
                  <td mat-cell *matCellDef="let s">{{ s.studentName }}</td>
                </ng-container>

                <ng-container matColumnDef="department">
                  <th mat-header-cell *matHeaderCellDef mat-sort-header>Department</th>
                  <td mat-cell *matCellDef="let s">{{ s.department }}</td>
                </ng-container>

                <ng-container matColumnDef="email">
                  <th mat-header-cell *matHeaderCellDef mat-sort-header>Email</th>
                  <td mat-cell *matCellDef="let s">{{ s.email }}</td>
                </ng-container>

                <ng-container matColumnDef="marks">
                  <th mat-header-cell *matHeaderCellDef mat-sort-header>Marks</th>
                  <td mat-cell *matCellDef="let s">{{ s.marks }}</td>
                </ng-container>

                <ng-container matColumnDef="status">
                  <th mat-header-cell *matHeaderCellDef>Status</th>
                  <td mat-cell *matCellDef="let s">
                    <span
                      class="badge"
                      [class.badge-pass]="s.marks >= 40"
                      [class.badge-fail]="s.marks < 40"
                    >
                      {{ s.marks >= 40 ? 'Pass' : 'Fail' }}
                    </span>
                  </td>
                </ng-container>

                <ng-container matColumnDef="actions">
                  <th mat-header-cell *matHeaderCellDef>Actions</th>
                  <td mat-cell *matCellDef="let s">
                    <div class="action-cell">
                      <button mat-button color="primary" (click)="openEditDialog(s)">
                        Edit
                      </button>
                      <button mat-button color="warn" (click)="deleteStudent(s)">
                        Delete
                      </button>
                    </div>
                  </td>
                </ng-container>

                <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                <tr mat-row *matRowDef="let row; columns: displayedColumns"></tr>

                <tr class="mat-row" *matNoDataRow>
                  <td class="empty-row" [attr.colspan]="displayedColumns.length">
                    No matching student records found.
                  </td>
                </tr>
              </table>

              <!-- MatPaginator -->
              <mat-paginator
                [pageSizeOptions]="[5, 10, 20]"
                [pageSize]="5"
                showFirstLastButtons
              ></mat-paginator>
            </div>
          }
        </main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `
})
export class AppComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = [
    'studentId',
    'studentName',
    'department',
    'email',
    'marks',
    'status',
    'actions'
  ];

  dataSource = new MatTableDataSource<Student>([]);
  selectedSection: 'dashboard' | 'about' = 'dashboard';

  loading = false;
  errorMessage = '';
  successMessage = '';

  totalStudents = 0;
  averageMarks = 0;
  passCount = 0;
  departmentCount = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private studentApi: StudentApiService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadStudents(): void {
    this.loading = true;
    this.errorMessage = '';

    this.studentApi.getStudents().subscribe({
      next: (students) => {
        this.dataSource.data = students;
        this.updateStats(students);
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage =
          'Could not connect to Spring Boot REST API on http://localhost:8080. Start the backend and click Retry.';
        console.error('Load error:', err);
      }
    });
  }

  applyFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  openAddDialog(): void {
    const ref = this.dialog.open(StudentDialogComponent, {
      data: { mode: 'add' }
    });

    ref.afterClosed().subscribe((student: Student | undefined) => {
      if (!student) {
        return;
      }

      this.clearMessages();
      this.studentApi.addStudent(student).subscribe({
        next: (created) => {
          this.successMessage = `Added student "${created.studentName}" (ID: ${created.studentId ?? 'saved'}).`;
          this.loadStudents();
        },
        error: (err) => {
          this.errorMessage = 'Failed to add student via POST /students.';
          console.error('Add error:', err);
        }
      });
    });
  }

  openEditDialog(student: Student): void {
    const ref = this.dialog.open(StudentDialogComponent, {
      data: { mode: 'edit', student }
    });

    ref.afterClosed().subscribe((updated: Student | undefined) => {
      if (!updated || updated.studentId === undefined) {
        return;
      }

      this.clearMessages();
      this.studentApi.updateStudent(updated.studentId, updated).subscribe({
        next: () => {
          this.successMessage = `Updated student "${updated.studentName}" (ID: ${updated.studentId}).`;
          this.loadStudents();
        },
        error: (err) => {
          this.errorMessage =
            'Failed to update student via PUT /students/{id}. Make sure the backend supports PUT.';
          console.error('Update error:', err);
        }
      });
    });
  }

  deleteStudent(student: Student): void {
    if (student.studentId === undefined) {
      return;
    }

    this.clearMessages();
    this.studentApi.deleteStudent(student.studentId).subscribe({
      next: () => {
        this.successMessage = `Deleted student "${student.studentName}" (ID: ${student.studentId}).`;
        this.loadStudents();
      },
      error: (err) => {
        this.errorMessage = `Failed to delete student ID ${student.studentId}.`;
        console.error('Delete error:', err);
      }
    });
  }

  private updateStats(students: Student[]): void {
    this.totalStudents = students.length;
    if (students.length === 0) {
      this.averageMarks = 0;
      this.passCount = 0;
      this.departmentCount = 0;
      return;
    }

    const totalMarks = students.reduce((sum, s) => sum + Number(s.marks || 0), 0);
    this.averageMarks = totalMarks / students.length;
    this.passCount = students.filter((s) => s.marks >= 40).length;
    this.departmentCount = new Set(students.map((s) => s.department)).size;
  }

  private clearMessages(): void {
    this.successMessage = '';
    this.errorMessage = '';
  }
}
