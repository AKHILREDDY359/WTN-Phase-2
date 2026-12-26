# 05 — Frontend Documentation (React 18 + Vite + Tailwind CSS)

> **Wipro TalentNext (WTN) Phase 2 Capstone — Frontend Development (Exercises 1–7)**

The MedCore Hospital Management System frontend lives in [`Capstone-Project/frontend/`](../frontend/). It is designed with a clean, hospital-authentic interface (**zero backend jargon exposed inside the UI**) that connects transparently to the Spring Cloud API Gateway.

---

## 1. Technology Stack & Dependencies

From [`frontend/package.json`](../frontend/package.json):

| Package | Version | Purpose |
| --- | --- | --- |
| `react` / `react-dom` | `^18.3.1` | Component UI library |
| `react-router-dom` | `^6.28.0` | Client-side routing & protected routes |
| `lucide-react` | `^0.460.0` | Crisp clinical iconography |
| `tailwindcss` | `^3.4.16` | Utility-first styling with custom clinical theme tokens |
| `vite` / `@vitejs/plugin-react` | `^6.0.3` / `^4.3.4` | Fast dev server, HMR, `/api` proxy & production bundler |

---

## 2. Design System — Clinical Blue & Teal

Defined in [`frontend/tailwind.config.js`](../frontend/tailwind.config.js):

| Purpose | Token / Class | Hex |
| --- | --- | --- |
| Primary / Sidebar | `navy` (`DEFAULT`) | `#123B5D` |
| Deep Header / Gradient End | `navy.deep` | `#0C2942` |
| Secondary Blue | `brand` (`DEFAULT`) / `navy.soft` | `#176B87` |
| Accent Teal (Active Pill / CTAs) | `brand.accent` | `#20B8A5` |
| Page Background | `brand.tint` | `#EAF4F7` |
| Cards / Surfaces | `bg-white` | `#FFFFFF` |
| Soft Border | `brand.border` | `#C8E0E8` |
| Typography | `Mulish` (Google Fonts) | Sans-serif stack |

### Live Screenshots (`1440 × 900`)

#### Public Hospital Homepage (`/`)
![MedCore HMS Landing Page Hero](./screenshots/landing-hero.png)

#### Authenticated Console Dashboard (`/dashboard`)
![MedCore HMS Clinical Dashboard](./screenshots/dashboard-overview.png)

---

## 3. Application Routes & Pages (Exercises 1–5)

Configured in [`frontend/src/App.jsx`](../frontend/src/App.jsx):

| Route | Component | Auth / Role | Syllabus Mapping / Purpose |
| --- | --- | --- | --- |
| `/` | `LandingPage.jsx` | Public | Full-screen hospital homepage, Quick Role Access, workflows, modules, FAQ |
| `/login` | `LoginPage.jsx` | Public | Login form + validation + quick role demo login (**Ex 1**) |
| `/register` | `RegisterPage.jsx` | Public | Patient registration form with profile fields (**Ex 2**) |
| `/dashboard` | `DashboardHome.jsx` | Protected | Role-aware KPIs, upcoming appointments, activity feed (**Ex 3**) |
| `/dashboard/departments` | `DepartmentsPage.jsx` | Protected | Department directory, wings, bed capacity, Admin creation modal (**Ex 4**) |
| `/dashboard/doctors` | `DoctorsPage.jsx` | Protected | Doctor search, department filter, availability toggle, slot editor (**Ex 4**) |
| `/dashboard/appointments` | `AppointmentsPage.jsx` | Protected | Appointment booking modal, status filters, confirm/cancel actions (**Ex 4**) |
| `/dashboard/records` | `RecordsPage.jsx` | Protected | Electronic Medical Records (vitals, diagnosis, Rx), printable view, Doctor entry modal (**Ex 5**) |
| `/dashboard/billing` | `BillingPage.jsx` | Protected | Itemized invoices, paid/pending totals, payment modal (`UPI`, `Card`, `NetBanking`) (**Ex 5**) |
| `/dashboard/history` | `HistoryPage.jsx` | Protected | Chronological patient care timeline linking visits, Rx, and payments |
| `/dashboard/patients` | `PatientsPage.jsx` | `ADMIN` / `DOCTOR` | Searchable patient directory guarded by `ProtectedRoute` |
| `*` | `<Navigate to="/" />` | Public | Catch-all redirect to homepage |

---

## 4. API Integration & JWT Handling (Exercises 6–7)

### 4.1 Vite Dev Server Proxy ([`vite.config.js`](../frontend/vite.config.js))

All browser calls use the relative `/api` prefix, which Vite proxies to `http://localhost:8080` (`VITE_API_TARGET` override supported). Production builds can override the target URL with `VITE_API_BASE_URL`.

### 4.2 Centralized API Client ([`src/api/client.js`](../frontend/src/api/client.js))

```javascript
export function getStoredToken() {
  return localStorage.getItem('medcore_jwt');
}

export async function apiRequest(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };
  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  // ...JSON error extraction & 204 handling
}
```

### 4.3 Session Persistence & Standalone Demo Fallback ([`src/context/AuthContext.jsx`](../frontend/src/context/AuthContext.jsx))

- Stores `medcore_user`, `medcore_jwt`, and `medcore_mode` (`live` vs `demo`) in `localStorage` and clears all three keys on `logout()`.
- **Live Mode:** When `api-gateway` (`8080`) is reachable, `login()` and `register()` call `/api/auth/login` and `/api/auth/register` and persist the real HS256 JWT issued by `auth-service`.
- **Demo Mode Fallback:** When the backend gateway is offline (for UI review or standalone previews), `AuthContext` falls back smoothly to seeded demo profiles using a clearly marked `demo-signature` token and displays a `DEMO` indicator badge in the console sidebar.

> **Security Note for Production:** For production deployments, migrate JWT storage from `localStorage` to an `HttpOnly`, `Secure`, `SameSite=Strict` cookie issued by the API Gateway/Auth Service to mitigate XSS token theft. `localStorage` is used in this lab environment for straightforward Bearer-header demonstration and inspection.

---

## 5. Form Validation & UX Highlights

- **Registration Form (`/register`):** Validates required fields (full name, email format, password length, phone, age, gender, blood group) before submitting to `/api/auth/register`.
- **Login Form (`/login`):** Checks email & password requirements and displays descriptive error messages for invalid credentials.
- **Appointment Booking Modal:** Requires doctor selection, valid date, time slot, and visit reason; blocks unavailable doctors (`DOC-105` seeded unavailable).
- **EMR & Prescription Modal (Doctor/Admin):** Captures vitals (`BP`, `Temp`, `Pulse`, `SpO2`), diagnosis, clinical notes, follow-up date, and dynamic medication rows.
- **Billing Payment Modal:** Supports `UPI`, `Card`, and `NetBanking` selection and updates invoice status immediately.
- **Responsive Full-Screen Layout:** `ConsoleLayout.jsx` uses a sticky `#123B5D` sidebar with `#20B8A5` active pills and fluid `w-full` content grids verified at `1440 × 900` with zero horizontal overflow.

---

## 6. Local Run & Build Commands

```bash
cd Capstone-Project/frontend
npm install
npm run dev      # Starts on http://localhost:5174
npm run build    # Produces optimized bundle in dist/
```

---

## Navigation

- Previous: [04 — Security & API Gateway](./04-SECURITY-AND-GATEWAY.md)
- Next: [06 — Apache Kafka & Resilience4J](./06-KAFKA-AND-RESILIENCE4J.md)
