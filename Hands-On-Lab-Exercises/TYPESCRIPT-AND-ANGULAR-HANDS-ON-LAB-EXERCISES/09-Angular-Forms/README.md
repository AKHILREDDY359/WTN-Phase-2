# 09 - Angular Forms

Standalone Angular 18 application demonstrating **Template-Driven Forms** and **Reactive Forms** with full validation rules, inline error messages, and submission to the Spring Boot REST API (`POST /students`).

## Exercises Covered

1. **Exercise 1 – Template-Driven Form:** `TemplateStudentFormComponent` using `FormsModule`, `ngForm`, and `ngModel`.
2. **Exercise 2 – Reactive Form:** `ReactiveStudentFormComponent` using `ReactiveFormsModule`, `FormBuilder`, `FormGroup`, and `Validators`.
3. **Exercise 3 – Validations (Both Forms):**
   - `required` / `Validators.required` on all fields
   - `minlength="3"` / `Validators.minLength(3)` on `studentName`
   - `pattern="^[A-Za-z ]+$"` / `Validators.pattern(/^[A-Za-z ]+$/)` on `studentName`
   - `email` / `Validators.email` on `email`
   - `min="0"` & `max="100"` / `Validators.min(0)` & `Validators.max(100)` on `marks`
4. **Exercise 4 – Validation Messages:** Displays field-specific error messages when a control is invalid and touched or after submitting.
5. **Exercise 5 – Submit to Spring Boot REST API:** Sends validated `Student` JSON (`studentName`, `department`, `email`, `marks`) to `POST /students` via `HttpClient` and `proxy.conf.json` (`http://localhost:8080`).

## Folder Structure

```text
09-Angular-Forms/
├── src/
│   ├── app/
│   │   ├── models/
│   │   │   └── student.model.ts
│   │   ├── reactive-form/
│   │   │   └── reactive-student-form.component.ts
│   │   ├── services/
│   │   │   └── student-api.service.ts
│   │   ├── template-form/
│   │   │   └── template-student-form.component.ts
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

1. Start a Spring Boot Student API on port `8080` (for example `02-Spring-Data-JPA-MySQL` or `04-Exception-Handling-And-Validation`).
2. Start this Angular app:

```bash
npm install
NG_CLI_ANALYTICS=false npm start
```

3. Open `http://localhost:4200` and switch between **Template-Driven Form** and **Reactive Form**.

## How to Build

```bash
NG_CLI_ANALYTICS=false npm run build
```
