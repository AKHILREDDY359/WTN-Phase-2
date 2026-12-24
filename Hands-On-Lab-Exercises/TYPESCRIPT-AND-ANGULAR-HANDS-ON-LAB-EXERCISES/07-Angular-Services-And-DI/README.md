# 07 - Angular Services and Dependency Injection

Simple standalone Angular 18 application demonstrating how to move data and CRUD logic into a `StudentService` and inject it into `StudentComponent` using Angular's Dependency Injection (DI), aligned with the backend `Student` model (`studentId`, `studentName`, `department`, `email`, `marks`).

## Exercises Covered

1. **Exercise 1 – Create `StudentService`:** Created `src/app/services/student.service.ts` decorated with `@Injectable({ providedIn: 'root' })`.
2. **Exercise 2 – Move Student Data to `StudentService`:** `StudentComponent` no longer stores hardcoded student records; all data lives in `StudentService`.
3. **Exercise 3 – Inject `StudentService` into `StudentComponent`:** Injected via constructor DI (`constructor(private studentService: StudentService) {}`).
4. **Exercise 4 – CRUD Methods:**
   - `getStudents()`
   - `getStudentById(studentId)`
   - `addStudent(student)`
   - `updateStudent(updatedStudent)`
   - `deleteStudent(studentId)`
5. **Exercise 5 – Understanding Dependency Injection:** Explained below.

## What Is Dependency Injection (DI)?

- Instead of a component creating its own service with `new StudentService()`, Angular creates and supplies (`injects`) the service instance automatically through the component's constructor.
- Using `providedIn: 'root'` registers **one shared singleton instance** across the entire application, so every component that injects `StudentService` shares the same student data.
- Benefits: cleaner components (separation of concerns), reusable business logic, and easier unit testing.

## Folder Structure

```text
07-Angular-Services-And-DI/
├── src/
│   ├── app/
│   │   ├── models/
│   │   │   └── student.model.ts
│   │   ├── services/
│   │   │   └── student.service.ts
│   │   ├── student/
│   │   │   └── student.component.ts
│   │   └── app.component.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
├── package-lock.json
├── tsconfig.app.json
├── tsconfig.json
└── README.md
```

## How to Run

```bash
npm install
NG_CLI_ANALYTICS=false npm start
```

Open `http://localhost:4200` to test add, search by ID, edit/update, and delete operations through `StudentService`.

## How to Build

```bash
NG_CLI_ANALYTICS=false npm run build
```
