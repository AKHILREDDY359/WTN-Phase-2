# MedCore — Hospital Management System Frontend

React 18 + Vite + Tailwind CSS frontend for the **Hospital Management System** Capstone Project, designed in a warm archival paper (`#ECE8E0` / `#F3F0EA`), ink (`#141414`), and cobalt (`#1F3FB0`) editorial system with `Inter Tight` and `Newsreader` typography.

## Features & Functional Modules

- **Interactive Curved 3D Archive Shelf (`/`):** 12 hospital clinical folios arranged on a perspective-curved receding shelf driven by a single `requestAnimationFrame` loop. Includes drag/wheel/arrow navigation, hover lift, 3D cover tilt, giant halftone watermark typography (`CARE` / `CLINIC`), SVG paper grain, mask-slide captions, gliding ruler timeline, custom cobalt cursor on desktop, and a full-screen `clip-path` detail sheet with a 7-circle ragged SVG ink-blot poster reveal.
- **Patient Registration & Login (`/register`, `/login`):** Form validation, JWT session management (`Authorization: Bearer <token>`), and quick demo role access (`PATIENT`, `DOCTOR`, `ADMIN`).
- **Console Overview (`/dashboard`):** Role-aware KPIs, recent appointments ledger, and live Kafka event log.
- **Department Management (`/dashboard/departments`):** Wing overview, bed capacity, and Admin creation modal.
- **Doctor Profiles & Availability Scheduling (`/dashboard/doctors`):** Search, department filter, availability toggle, and slot editor modal.
- **Appointment Booking (`/dashboard/appointments`):** Doctor/date/slot booking, status filters, confirm/cancel actions, and auto-invoice generation.
- **EMR & Prescriptions (`/dashboard/records`):** Vitals, diagnosis, clinical notes, structured digital prescriptions, printable view, and Doctor entry modal.
- **Billing & Payments (`/dashboard/billing`):** Itemized invoices, balance summary, and payment modal (`UPI`, `Card`, `NetBanking`).
- **Patient History (`/dashboard/history`):** Chronological care timeline linking registration, appointments, EMR/Rx, and payments.
- **Patients Directory (`/dashboard/patients`):** Searchable patient directory for Doctors and Admins.

## API Integration

All backend calls live in `src/api/client.js` and target `/api` (proxied to `http://localhost:8080/api` by `vite.config.js`). When the Spring Cloud API Gateway is offline, authentication and data flows fall back seamlessly to interactive standalone demo mode (`DEMO` badge in the sidebar).

### Demo Credentials

| Role | Email | Password |
| --- | --- | --- |
| Patient | `patient@medcore.health` | `password123` |
| Doctor | `doctor@medcore.health` | `password123` |
| Admin | `admin@medcore.health` | `password123` |

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5174`.

## Production Build

```bash
npm run build
```
