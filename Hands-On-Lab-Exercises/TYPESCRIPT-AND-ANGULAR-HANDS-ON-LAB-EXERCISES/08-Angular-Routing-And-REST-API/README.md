# 08 - Angular Routing and REST API Integration

Standalone Angular 18 application demonstrating Angular Router (`RouterLink`, `RouterOutlet`, dynamic routes) and `HttpClient` connected to the Spring Boot + MySQL Student Management backend (`02-Spring-Data-JPA-MySQL`).

## Exercises Covered

1. **Exercise 1 – Routes:** Configured in `src/app/app.routes.ts`:
   - `/home` → `HomeComponent`
   - `/students` → `StudentListComponent`
   - `/students/:id` → `StudentDetailComponent`
   - `/add-student` → `AddStudentComponent`
2. **Exercise 2 – `RouterLink` and `RouterOutlet`:** Implemented in `AppComponent` navigation bar (with `RouterLinkActive`) and `<router-outlet>`.
3. **Exercise 3 – Dynamic Routing:** `StudentDetailComponent` reads the `:id` parameter via `ActivatedRoute` and fetches that student from `GET /students/{id}`.
4. **Exercise 4 – `HttpClient` Integration:** Enabled with `provideHttpClient()` in `main.ts` and used inside `StudentApiService` (`getStudents()`, `getStudentById()`, `addStudent()`, `deleteStudent()`).
5. **Exercise 5 – MySQL Records via Spring Boot API:** Connects via `proxy.conf.json` (`/students` → `http://localhost:8080`) to Backend `02-Spring-Data-JPA-MySQL` (`studentdb`).
   - Uses `{ responseType: 'text' }` on `DELETE /students/{id}` to match Backend `02`'s plain-text response.
   - `studentId` is optional on create so MySQL auto-generates it.
6. **Exercise 6 – Loading and Error Handling:** Displays loading banners, clear error messages (with Retry button on `/students`), and handles missing records (`null` or error).

## Folder Structure

```text
08-Angular-Routing-And-REST-API/
├── src/
│   ├── app/
│   │   ├── add-student/
│   │   │   └── add-student.component.ts
│   │   ├── home/
│   │   │   └── home.component.ts
│   │   ├── models/
│   │   │   └── student.model.ts
│   │   ├── services/
│   │   │   └── student-api.service.ts
│   │   ├── student-detail/
│   │   │   └── student-detail.component.ts
│   │   ├── student-list/
│   │   │   └── student-list.component.ts
│   │   ├── app.component.ts
│   │   └── app.routes.ts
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

1. Start the Spring Boot + MySQL backend (`02-Spring-Data-JPA-MySQL`) on port `8080`:

```bash
cd ../../BACKEND-HANDS-ON-LAB-EXERCISES/02-Spring-Data-JPA-MySQL
MYSQL_PASSWORD=YOUR_MYSQL_PASSWORD mvn spring-boot:run
```

2. Start this Angular app (uses `proxy.conf.json` to avoid CORS issues):

```bash
npm install
NG_CLI_ANALYTICS=false npm start
```

3. Open `http://localhost:4200` in your browser.

## How to Build

```bash
NG_CLI_ANALYTICS=false npm run build
```
