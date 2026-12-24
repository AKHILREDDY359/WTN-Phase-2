# 07 - Context API and React Router

Demonstrates multi-page navigation with **React Router**, shared auth state with **Context API**, and a **protected route** for the Student Dashboard.

## Exercises Covered

- **Exercise 1**: Pages for `Home`, `Students` (Dashboard), `Courses`, and `About`.
- **Exercise 2**: Navigation using `BrowserRouter`, `Routes`, `Route`, and `Link` from `react-router-dom`.
- **Exercise 3 & 4**: [AuthContext.jsx](./src/context/AuthContext.jsx) providing `user`, `login`, and `logout` via Context API.
- **Exercise 5**: [ProtectedRoute.jsx](./src/components/ProtectedRoute.jsx) redirects unauthenticated visitors from `/students` to `/login`.

## Run Locally

```bash
cd Hands-On-Lab-Exercises/REACT-JS-HANDS-ON-LAB-EXERCISES/07-Context-API-And-React-Router
npm install
npm run dev
```
