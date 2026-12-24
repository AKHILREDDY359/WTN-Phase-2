# 10 - Angular Material and Angular Evaluation (Mini-Project)

Complete **Student Management Dashboard** mini-project built with **Angular 18** and **Angular Material**, integrated with the Spring Boot Student REST APIs (`GET`, `POST`, `PUT`, `DELETE /students`).

## Exercises Covered

1. **Exercise 1 – Install Angular Material:** Configured `@angular/material`, `@angular/cdk`, and `@angular/animations` (`^18.2.0`) with the `azure-blue.css` prebuilt theme and `provideAnimationsAsync()`.
2. **Exercise 2 – Angular Material Components Implemented:**
   - `MatToolbar` – Top application bar with Menu toggle and Add Student action
   - `MatSidenav` – Left navigation drawer (`Dashboard`, `Add Student`, `Refresh Data`, `About Project`)
   - `MatTable` – Student records table powered by `MatTableDataSource`
   - `MatPaginator` – Page size selector (`5`, `10`, `20`) and navigation controls
   - `MatSort` – Sortable columns (`ID`, `Name`, `Department`, `Email`, `Marks`)
   - `MatFormField` & `MatInput` – Search filter input and validated Add/Edit modal inputs
   - `MatButton` – Toolbar, navigation, dialog, and table action buttons
   - `MatDialog` – Reusable `StudentDialogComponent` for creating and editing student records
3. **Exercise 3 – Student Management Dashboard:** Summary stat cards (Total Students, Average Marks, Pass Count, Departments), live search filtering, Pass/Fail status badges, loading indicator, and error alerts.
4. **Exercise 4 – Full CRUD REST API Integration:** Connects via `HttpClient` and `proxy.conf.json` (`/students` → `http://localhost:8080`):
   - `GET /students` – Load student list
   - `GET /students/{id}` – Helper method available in `StudentApiService`
   - `POST /students` – Add new student
   - `PUT /students/{id}` – Update existing student
   - `DELETE /students/{id}` – Delete student (`responseType: 'text'`)
5. **Exercise 5 – Complete Mini-Project:** End-to-end standalone Angular Material application aligned with the backend `Student` model (`studentId`, `studentName`, `department`, `email`, `marks`).

## Folder Structure

```text
10-Angular-Material-And-Evaluation/
├── src/
│   ├── app/
│   │   ├── models/
│   │   │   └── student.model.ts
│   │   ├── services/
│   │   │   └── student-api.service.ts
│   │   ├── student-dialog/
│   │   │   └── student-dialog.component.ts
│   │   └── app.component.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
├── package-lock.json
├── proxy.conf.json
├── tsconfig.app.json
├── tsconfig.json
└── README.md
```

## How to Run

1. Start a Spring Boot Student API supporting `GET`, `POST`, `PUT`, and `DELETE /students` on port `8080` (for example `01-Spring-REST-API-Fundamentals` or `04-Exception-Handling-And-Validation`; `02-Spring-Data-JPA-MySQL` supports `GET`, `POST`, and `DELETE`).
2. Install and run the Angular Material dashboard:

```bash
npm install
NG_CLI_ANALYTICS=false npm start
```

3. Open `http://localhost:4200` in your browser.

## How to Build

```bash
NG_CLI_ANALYTICS=false npm run build
```
