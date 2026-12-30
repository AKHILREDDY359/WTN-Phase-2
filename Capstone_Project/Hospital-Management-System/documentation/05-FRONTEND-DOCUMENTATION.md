# 05 — Frontend Guide

The web interface is inside [`Capstone_Project/Hospital-Management-System/frontend/`](../frontend/). It is built with **React 18**, **React Router**, **Vite**, and **Tailwind CSS**.

---

## Colors (Clinical Blue & Teal)

| Role | Color |
| --- | --- |
| Primary / Sidebar | `#123B5D` |
| Secondary Blue | `#176B87` |
| Accent Teal (buttons & active tab) | `#20B8A5` |
| Background | `#EAF4F7` |
| Cards | `#FFFFFF` |

Font: **Mulish**

---

## Pages & Routes

| URL | Page | Who Can Open |
| --- | --- | --- |
| `/` | Home Page | Everyone |
| `/login` | Login Page | Everyone |
| `/register` | Patient Registration | Everyone |
| `/dashboard` | Dashboard Overview | Logged-in users |
| `/dashboard/departments` | Hospital Departments | Logged-in users |
| `/dashboard/doctors` | Doctors & Time Slots | Logged-in users |
| `/dashboard/appointments` | Appointments | Logged-in users |
| `/dashboard/records` | Medical Records & Prescriptions | Logged-in users |
| `/dashboard/billing` | Billing & Payments | Logged-in users |
| `/dashboard/history` | Patient History Timeline | Logged-in users |
| `/dashboard/patients` | Registered Patients Directory | `DOCTOR` & `ADMIN` only |

---

## Connecting to the Backend

- All API calls live in [`frontend/src/api/client.js`](../frontend/src/api/client.js).
- Calls go to `/api`, which Vite forwards to `http://localhost:8080`.
- When logged in, the app saves the JWT token in `localStorage` (`medcore_jwt`) and attaches `Authorization: Bearer <token>` on every request.
- If the backend is not running, the app switches to **Demo Mode** so every page can still be previewed.

---

## How to Run Locally

```bash
cd Capstone_Project/Hospital-Management-System/frontend
npm install
npm run dev      # http://localhost:5174
npm run build    # Production build in dist/
```

---

## Screenshots (11 Pages)

### Home Page (`/`)
![Home Page](./screenshots/landing-hero.png)

### Login (`/login`)
![Login Page](./screenshots/login-page.png)

### Registration (`/register`)
![Registration Page](./screenshots/register-page.png)

### Dashboard (`/dashboard`)
![Dashboard](./screenshots/dashboard-overview.png)

### Departments (`/dashboard/departments`)
![Departments](./screenshots/departments-page.png)

### Doctors & Slots (`/dashboard/doctors`)
![Doctors & Slots](./screenshots/doctors-page.png)

### Appointments (`/dashboard/appointments`)
![Appointments](./screenshots/appointments-page.png)

### Medical Records & Prescriptions (`/dashboard/records`)
![Medical Records & Prescriptions](./screenshots/records-page.png)

### Billing & Payments (`/dashboard/billing`)
![Billing & Payments](./screenshots/billing-page.png)

### Patient History (`/dashboard/history`)
![Patient History](./screenshots/history-page.png)

### Patients Directory (`/dashboard/patients`)
![Patients Directory](./screenshots/patients-page.png)

---

Previous: [04 — Security & API Gateway](./04-SECURITY-AND-GATEWAY.md) · Next: [06 — Kafka & Circuit Breaker](./06-KAFKA-AND-RESILIENCE4J.md)
