# 02 - Angular Overview and Angular CLI

Sets up the `student-angular-app` project structure with **Header**, **Footer**, **Home**, and **Student** components aligned with the backend `Student` model (`studentId`, `studentName`, `department`, `email`, `marks`).

## Exercises Covered

- **Exercise 1**: Install Node.js (`v24.15.0` already installed) and Angular CLI:
  ```bash
  npm install -g @angular/cli
  ```
- **Exercise 2**: Angular CLI commands to create and run a new app:
  ```bash
  ng new student-angular-app
  cd student-angular-app
  ng serve -o
  ```
- **Exercise 3 — Project Structure Explained**:
  - `src/` — contains all source code, styles, assets, and `index.html`.
  - `src/app/` — holds Angular components (`header`, `footer`, `home`, `student`, `app.component.ts`).
  - `src/assets/` — static files such as images, icons, or JSON data.
  - `angular.json` — Angular CLI configuration (build/serve options, assets, styles).
  - `package.json` — scripts (`start`, `build`) and project dependencies.
  - `src/main.ts` — entry point that bootstraps `AppComponent`.
- **Exercise 4**: Created standalone components:
  - [header.component.ts](./student-angular-app/src/app/components/header/header.component.ts)
  - [footer.component.ts](./student-angular-app/src/app/components/footer/footer.component.ts)
  - [home.component.ts](./student-angular-app/src/app/components/home/home.component.ts)
  - [student.component.ts](./student-angular-app/src/app/components/student/student.component.ts)

## Run Locally

```bash
cd Hands-On-Lab-Exercises/TYPESCRIPT-AND-ANGULAR-HANDS-ON-LAB-EXERCISES/02-Angular-Overview-And-CLI/student-angular-app
npm install
npm start
```
