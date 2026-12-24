# 05 - Nested Components and Component Communication

Simple standalone Angular 18 application demonstrating parent-to-child and child-to-parent communication using `@Input`, `@Output`, `EventEmitter`, and a reusable `StudentCardComponent`, aligned with the backend `Student` model (`studentId`, `studentName`, `department`, `email`, `marks`).

## Exercises Covered

1. **Exercise 1 – Parent and Child Components:** Created `ParentComponent` and `ChildComponent`.
2. **Exercise 2 – `@Input` (Parent → Child):** `ParentComponent` passes the selected `Student` object to `ChildComponent` using `[student]="selectedStudent"`.
3. **Exercise 3 – `@Output` & `EventEmitter` (Child → Parent):** `ChildComponent` emits the selected student back to `ParentComponent` via `studentConfirmed.emit(student)` when the button is clicked.
4. **Exercise 4 – Reusable `StudentCardComponent`:** Displays a student's details, Pass/Fail badge, selected highlight, and a select button. Uses `@Input()` for data and `@Output()` to notify the parent.
5. **Exercise 5 – Multiple Student Cards:** `ParentComponent` renders 5 `StudentCardComponent` cards using `@for` and handles selection events from each card.

## Folder Structure

```text
05-Angular-Nested-Components-And-Communication/
├── src/
│   ├── app/
│   │   ├── child/
│   │   │   └── child.component.ts
│   │   ├── models/
│   │   │   └── student.model.ts
│   │   ├── parent/
│   │   │   └── parent.component.ts
│   │   ├── student-card/
│   │   │   └── student-card.component.ts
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

Open `http://localhost:4200` in your browser.

## How to Build

```bash
NG_CLI_ANALYTICS=false npm run build
```

## Key Concepts

- **`@Input()`** sends data **down** from parent to child (`[student]="selectedStudent"`).
- **`@Output()` + `EventEmitter<Student>`** sends events/data **up** from child to parent (`(studentSelected)="onStudentSelected($event)"`).
- **Component Reusability:** `StudentCardComponent` renders any `Student` passed to it, so the parent can display as many cards as needed without duplicating HTML.
