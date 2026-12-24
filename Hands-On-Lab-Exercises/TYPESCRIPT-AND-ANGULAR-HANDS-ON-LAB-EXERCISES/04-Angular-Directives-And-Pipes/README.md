# 04 - Angular Directives and Pipes

Demonstrates Angular control flow (`@if`, `@for`, `@switch`), attribute directives (`ngClass`, `ngStyle`), built-in pipes, and department filtering aligned with the backend `Student` model.

## Exercises Covered

- **Exercise 1**: Modern control flow (`@if`, `@for`, `@switch`) in [app.component.ts](./src/app/app.component.ts).
- **Exercise 2 — Traditional Structural Directives Equivalents**:
  - `*ngIf="condition"` → replaced by `@if (condition) { ... }`
  - `*ngFor="let s of students"` → replaced by `@for (s of students; track s.studentId) { ... }`
  - `[ngSwitch]="dept"` + `*ngSwitchCase` → replaced by `@switch (dept) { @case (...) { ... } }`
- **Exercise 3**: Attribute directives `[ngClass]` (Pass/Fail row highlight) and `[ngStyle]` (green/red bold marks).
- **Exercise 4**: Built-in pipes — `UpperCasePipe` (`uppercase`), `LowerCasePipe` (`lowercase`), `DatePipe` (`date`), `CurrencyPipe` (`currency`), `DecimalPipe` (`number`).
- **Exercise 5**: Interactive department filter dropdown (`ALL`, `CSE`, `ECE`, `IT`).

## Run Locally

```bash
cd Hands-On-Lab-Exercises/TYPESCRIPT-AND-ANGULAR-HANDS-ON-LAB-EXERCISES/04-Angular-Directives-And-Pipes
npm install
npm start
```
