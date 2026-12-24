# 01 - Introduction to React and Project Setup

Sets up a Vite + React project (`student-react-app`) for the Student Management System and adds a `Welcome` component displaying student information.

## Exercises Covered

- **Exercise 1**: Verified Node.js (`v24.15.0`) and npm (`11.12.1`) are installed (`node -v`, `npm -v`).
- **Exercise 2**: Created `student-react-app` using Vite (recommended replacement for deprecated Create React App):
  ```bash
  npm create vite@latest student-react-app -- --template react
  cd student-react-app
  npm install
  npm run dev
  ```
- **Exercise 3 — Project Structure Explained**:
  - `package.json` — lists project metadata, scripts (`dev`, `build`, `preview`), and dependencies (`react`, `react-dom`, `vite`).
  - `src/` — contains all React source code (`components/`, `App.jsx`, `main.jsx`, CSS).
  - `public/` — holds static files served directly at the root URL without bundling.
  - `App.jsx` — root React component where page components like `Welcome` are rendered.
  - `main.jsx` — entry point that mounts `<App />` into the `<div id="root">` element in `index.html`.
- **Exercise 4**: Created [Welcome.jsx](./student-react-app/src/components/Welcome.jsx) displaying `studentId`, `studentName`, `department`, `email`, and `marks`.

## Run Locally

```bash
cd Hands-On-Lab-Exercises/REACT-JS-HANDS-ON-LAB-EXERCISES/01-Introduction-To-React-And-Project-Setup/student-react-app
npm install
npm run dev
```
