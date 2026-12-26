# MedCore — Hospital Management System Frontend

React 18 + Vite + Tailwind CSS frontend for the **Hospital Management System** Capstone Project, built with the **Clinical Blue & Teal** healthcare design system (`#123B5D` primary/sidebar, `#176B87` secondary blue, `#20B8A5` accent teal, `#EAF4F7` background, `#FFFFFF` cards) using `Mulish` typography.

## Features & Functional Modules

- **Hospital Homepage (`/`):** Sticky white header, deep-navy gradient hero with Quick Role Access card (`Patient Portal`, `Doctor Desk`, `Hospital Admin Console`), connected departments & bed capacity strip, browser-framed live dashboard preview, 4-step patient workflow, Doctor OPD & digital Rx showcase, 9-module directory, numbered billing highlights, 7-microservice architecture grid, expandable FAQ accordion, and final CTA banner.
- **Patient Registration & Login (`/register`, `/login`):** Form validation, JWT session management (`Authorization: Bearer <token>`), and one-click demo role access (`PATIENT`, `DOCTOR`, `ADMIN`).
- **Console Overview (`/dashboard`):** Role-aware KPIs, recent appointments table, and live Kafka event stream.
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
