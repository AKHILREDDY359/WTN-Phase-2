import {
  Activity,
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CreditCard,
  FileText,
  History,
  Pill,
  ShieldCheck,
  Stethoscope,
  UserPlus,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { StatusBadge } from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useHospitalData } from '../context/HospitalDataContext';
import { MICROSERVICES_MAP } from '../data/mockData';

const FAQ_ITEMS = [
  {
    q: 'How does the patient booking to prescription flow work?',
    a: 'A patient registers and logs in with JWT authentication, searches available doctors by department and slot, books an appointment, receives an auto-generated invoice, and gets a digital prescription with vitals once the doctor completes the consultation.',
  },
  {
    q: 'What roles are supported by MedCore HMS?',
    a: 'Role-based access control supports three roles: PATIENT (book appointments, view own EMR/Rx, pay bills, view history), DOCTOR (manage availability, complete consultations, issue prescriptions), and ADMIN (manage departments, staff, patients, and system operations).',
  },
  {
    q: 'How are backend microservices organized?',
    a: 'Seven independent Spring Boot microservices (AuthService, PatientService, DoctorService, AppointmentService, MedicalRecordService, BillingService, NotificationService) sit behind a Spring Cloud API Gateway (:8080) with Eureka Service Discovery (:8761).',
  },
  {
    q: 'What happens when a microservice is temporarily unavailable?',
    a: 'AppointmentService uses OpenFeign with Spring Cloud LoadBalancer and Resilience4J circuit breakers to degrade gracefully with fallback responses instead of cascading failures.',
  },
  {
    q: 'How are notifications triggered in real time?',
    a: 'Key domain events — patient.registered, appointment.booked, prescription.issued, and billing.payment.completed — are published to Apache Kafka and consumed by NotificationService.',
  },
  {
    q: 'Can I test the frontend without starting all backend services?',
    a: 'Yes. All API requests route through src/api/client.js to /api (proxied to http://localhost:8080/api). When the gateway is offline, MedCore seamlessly runs in interactive Demo Mode.',
  },
];

export function LandingPage() {
  const { departments, doctors, appointments, records, invoices } = useHospitalData();
  const { isAuthenticated, loginAsDemo } = useAuth();
  const navigate = useNavigate();

  const [openFaq, setOpenFaq] = useState(0);

  const openPortal = (route, role = 'PATIENT') => {
    if (!isAuthenticated) {
      loginAsDemo(role);
    }
    navigate(route);
  };

  const launchRole = (role) => {
    loginAsDemo(role);
    navigate('/dashboard');
  };

  const availableDoctors = doctors.filter((d) => d.available).length;
  const totalBeds = departments.reduce((sum, d) => sum + d.activeBeds, 0);
  const sampleRecord = records[0];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* 1. Sticky Header */}
      <header className="sticky top-0 z-40 h-[68px] border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-5">
          <Link to="/">
            <Logo size={34} />
          </Link>

          <nav className="hidden items-center gap-7 text-[14px] font-semibold text-slate-600 md:flex">
            <a href="#modules" className="transition hover:text-brand">Modules</a>
            <a href="#dashboard-preview" className="transition hover:text-brand">Dashboard</a>
            <a href="#billing" className="transition hover:text-brand">Billing</a>
            <a href="#architecture" className="transition hover:text-brand">Architecture</a>
            <a href="#faq" className="transition hover:text-brand">FAQ</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link to="/login" className="hms-btn-outline h-[42px] hidden sm:inline-flex">
              Sign In
            </Link>
            <button
              type="button"
              onClick={() => openPortal('/dashboard', 'PATIENT')}
              className="hms-btn-primary h-[42px]"
            >
              Open Hospital Portal
            </button>
          </div>
        </div>
      </header>

      {/* 2. Deep-Navy Gradient Hero */}
      <section className="hero-navy-gradient text-white">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:py-20">
          <div>
            <span className="hms-eyebrow inline-block rounded-full bg-white/10 px-3.5 py-1.5 text-brand-muted">
              HOSPITAL MANAGEMENT SYSTEM (HMS)
            </span>

            <h1 className="mt-5 text-[34px] font-extrabold leading-[1.12] tracking-tight sm:text-[44px] lg:text-[50px]">
              Hospital Management Software your staff and patients trust
            </h1>

            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-brand-muted">
              Unify patient registration, doctor availability, appointment booking,
              electronic medical records, prescriptions, and billing in one connected
              platform powered by Spring Boot microservices.
            </p>

            {/* Social / System Proof Strip */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <div className="flex -space-x-2">
                {['KM', 'AD', 'VK', 'MK', 'RI'].map((init, i) => (
                  <span
                    key={init}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-navy text-[11px] font-extrabold text-white ${
                      ['bg-brand', 'bg-emerald-600', 'bg-sky-600', 'bg-indigo-500', 'bg-coral'][i]
                    }`}
                  >
                    {init}
                  </span>
                ))}
              </div>
              <p className="text-sm font-semibold text-white">
                {doctors.length} specialists · {departments.length} departments · {totalBeds} beds ready
              </p>
            </div>

            <div className="mt-7 border-t border-white/15 pt-6">
              <div className="flex flex-wrap items-center gap-3">
                {[
                  { top: 'SPRING', bot: 'BOOT 3' },
                  { top: 'MYSQL', bot: 'JPA DB' },
                  { top: 'APACHE', bot: 'KAFKA' },
                  { top: 'JWT', bot: 'RBAC' },
                ].map((seal) => (
                  <div
                    key={seal.top}
                    className="flex h-[54px] min-w-[68px] flex-col items-center justify-center rounded-[12px] bg-white px-2 text-center shadow-sm"
                  >
                    <span className="text-[10px] font-extrabold leading-tight text-navy">
                      {seal.top}
                    </span>
                    <span className="text-[9px] font-bold text-brand">{seal.bot}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-brand-muted">
                <span>★ Eureka Discovery</span>
                <span>★ Resilience4J Circuit Breaker</span>
                <span>★ API Gateway Security</span>
              </p>
            </div>
          </div>

          {/* Floating White Role Selector Card */}
          <div className="rounded-[18px] bg-white p-6 text-slate-900 shadow-card-lg sm:p-7">
            <span className="hms-eyebrow text-brand">STEP 1 OF 2 · QUICK ACCESS</span>
            <h2 className="mt-1.5 text-xl font-extrabold text-navy">
              Which workspace would you like to open?
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Launch instantly in interactive mode or sign in with your credentials.
            </p>

            <div className="mt-5 space-y-2.5">
              {[
                {
                  role: 'PATIENT',
                  title: 'Patient Portal',
                  desc: 'Book appointments, view Rx & pay bills',
                  icon: UserPlus,
                  tint: 'bg-brand-tint text-brand',
                },
                {
                  role: 'DOCTOR',
                  title: 'Doctor Desk',
                  desc: 'Manage schedule, EMR & prescriptions',
                  icon: Stethoscope,
                  tint: 'bg-emerald-50 text-emerald-700',
                },
                {
                  role: 'ADMIN',
                  title: 'Hospital Admin Console',
                  desc: 'Departments, patients, billing & ops',
                  icon: ShieldCheck,
                  tint: 'bg-indigo-50 text-indigo-700',
                },
              ].map(({ role, title, desc, icon: Icon, tint }) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => launchRole(role)}
                  className="group flex w-full items-center justify-between rounded-[12px] border border-slate-200 bg-white px-4 py-3.5 text-left transition hover:border-brand hover:bg-brand-tint/50"
                >
                  <div className="flex items-center gap-3.5">
                    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-[10px] ${tint}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[14px] font-bold text-navy group-hover:text-brand">
                        {title}
                      </p>
                      <p className="text-xs text-slate-500">{desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand" />
                </button>
              ))}

              <Link
                to="/register"
                className="group flex w-full items-center justify-between rounded-[12px] border border-brand-border bg-brand-tint/60 px-4 py-3 text-left transition hover:border-brand hover:bg-brand-tint"
              >
                <span className="text-[13.5px] font-bold text-brand">
                  New patient? Register an account
                </span>
                <ArrowRight className="h-4 w-4 text-brand transition group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Hospital Departments Strip (White) */}
      <section className="border-b border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-[1200px] px-5">
          <p className="hms-eyebrow mb-6 text-center text-slate-500">
            CONNECTED HOSPITAL DEPARTMENTS &amp; BED CAPACITY
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {departments.map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() => openPortal('/dashboard/departments', 'PATIENT')}
                className="flex flex-col items-center rounded-[14px] border border-slate-200 bg-white px-3 py-4 text-center shadow-sm transition hover:border-brand hover:shadow-card"
              >
                <Building2 className="h-5 w-5 text-navy" />
                <span className="mt-2 text-xs font-extrabold text-navy">{dept.name}</span>
                <span className="mt-1.5 rounded-full bg-brand-tint px-2.5 py-0.5 text-[10px] font-bold text-brand">
                  {dept.activeBeds} beds
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Dashboard Walkthrough Preview (#EFF4FF) */}
      <section id="dashboard-preview" className="bg-brand-tint py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="mx-auto max-w-2xl text-center">
            <span className="hms-eyebrow text-brand">LIVE OPERATIONS CONSOLE</span>
            <h2 className="mt-2 text-[28px] font-extrabold tracking-tight text-navy sm:text-[38px]">
              Everything happening in your hospital, at a glance
            </h2>
            <p className="mt-3 text-[16px] text-slate-600">
              Monitor live appointments, doctor availability, bed occupancy, medical records,
              and billing settlements in one unified dashboard.
            </p>
          </div>

          {/* Browser-framed Mockup */}
          <div className="mt-10 overflow-hidden rounded-[20px] border border-brand-border bg-white shadow-card">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="rounded-full bg-white px-4 py-1 text-xs font-semibold text-slate-500 border border-slate-200">
                medcore.health/dashboard
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Live System
              </span>
            </div>

            <div className="grid lg:grid-cols-[210px_1fr]">
              {/* Mini Sidebar */}
              <div className="hidden border-r border-slate-200 bg-slate-50/70 p-4 lg:block">
                <p className="mb-3 px-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Menu
                </p>
                <div className="space-y-1 text-[13px] font-semibold">
                  {['Overview', 'Departments', 'Doctors & Slots', 'Appointments', 'EMR & Rx', 'Billing', 'History'].map(
                    (item, i) => (
                      <div
                        key={item}
                        className={`rounded-[10px] px-3 py-2 ${
                          i === 0 ? 'bg-brand text-white' : 'text-slate-600'
                        }`}
                      >
                        {item}
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Preview Content */}
              <div className="p-6">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { label: 'Active Departments', val: departments.length, sub: 'All wings open', color: 'text-brand' },
                    { label: 'Doctors Available', val: `${availableDoctors}/${doctors.length}`, sub: 'On OPD duty', color: 'text-emerald-700' },
                    { label: 'Appointments', val: appointments.length, sub: 'Booked & completed', color: 'text-navy' },
                    { label: 'Total Invoices', val: invoices.length, sub: 'Auto-generated', color: 'text-amber-700' },
                  ].map((k) => (
                    <div key={k.label} className="rounded-[14px] border border-slate-200 bg-slate-50/60 p-4">
                      <p className="text-xs font-semibold text-slate-500">{k.label}</p>
                      <p className={`tabular-num mt-1.5 text-2xl font-extrabold ${k.color}`}>{k.val}</p>
                      <p className="mt-0.5 text-[11px] font-semibold text-slate-400">{k.sub}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
                  <div className="rounded-[14px] border border-slate-200 overflow-hidden">
                    <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-extrabold text-navy">
                      Today&rsquo;s Appointments
                    </div>
                    <div className="divide-y divide-slate-100">
                      {appointments.slice(0, 4).map((apt) => (
                        <div key={apt.id} className="flex items-center justify-between gap-3 px-4 py-3 text-xs">
                          <div>
                            <p className="font-bold text-navy">{apt.patientName}</p>
                            <p className="text-slate-500">{apt.doctorName} · {apt.department}</p>
                          </div>
                          <StatusBadge status={apt.status} />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[14px] border border-slate-200 p-4">
                    <p className="mb-3 text-xs font-extrabold text-navy">Department Bed Utilization</p>
                    <div className="space-y-3">
                      {departments.slice(0, 4).map((d, idx) => {
                        const pct = [82, 68, 75, 58][idx] || 65;
                        return (
                          <div key={d.id}>
                            <div className="mb-1 flex justify-between text-xs font-semibold">
                              <span className="text-slate-700">{d.name}</span>
                              <span className="tabular-num text-brand">{pct}%</span>
                            </div>
                            <div className="h-2.5 w-full overflow-hidden rounded-full bg-brand-tint">
                              <div
                                className="h-full rounded-full bg-brand"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => openPortal('/dashboard', 'ADMIN')}
              className="hms-btn-primary h-[48px] px-7"
            >
              Launch Live Hospital Console
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. 4-Step Patient Journey (White) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="max-w-2xl">
            <span className="hms-eyebrow text-brand">CASE STUDY WORKFLOW</span>
            <h2 className="mt-2 text-[28px] font-extrabold tracking-tight text-navy sm:text-[38px]">
              From patient signup to digital prescription in 4 steps
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: 1,
                title: 'Register & Login',
                desc: 'Patient registers online with demographics and allergies, authenticated by JWT tokens.',
              },
              {
                num: 2,
                title: 'Find Available Doctor',
                desc: 'Search specialists by department, review consultation fees, and check live weekly slots.',
              },
              {
                num: 3,
                title: 'Book Appointment',
                desc: 'Reserve a slot instantly; Kafka notifies NotificationService and creates the invoice.',
              },
              {
                num: 4,
                title: 'EMR, Rx & Payment',
                desc: 'Doctor adds diagnosis, vitals, and digital prescription. Patient pays and prints receipt.',
              },
            ].map((step) => (
              <div key={step.num} className="relative">
                <div className="mb-4 flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-extrabold text-white">
                    {step.num}
                  </span>
                  <div className="hidden h-0.5 flex-1 bg-brand-border lg:block" />
                </div>
                <h3 className="text-[17px] font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Doctor OPD & Prescription Showcase (#EFF4FF) */}
      <section className="bg-brand-tint py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 lg:grid-cols-2">
          {/* Mockup */}
          <div className="hms-card-blue overflow-hidden p-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="rounded-full bg-brand-tint px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-brand">
                  {sampleRecord.id} · {sampleRecord.rxId}
                </span>
                <h3 className="mt-2 text-lg font-extrabold text-navy">{sampleRecord.diagnosis}</h3>
                <p className="text-xs text-slate-500">
                  {sampleRecord.patientName} · {sampleRecord.doctorName} ({sampleRecord.department})
                </p>
              </div>
              <Pill className="h-6 w-6 text-brand" />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                ['BP', sampleRecord.vitals.bp],
                ['Temp', sampleRecord.vitals.temp],
                ['Pulse', sampleRecord.vitals.pulse],
                ['SpO2', sampleRecord.vitals.spo2],
              ].map(([k, v]) => (
                <div key={k} className="rounded-[10px] bg-brand-tint/70 p-2.5 text-center">
                  <p className="text-[10px] font-bold uppercase text-slate-500">{k}</p>
                  <p className="tabular-num mt-0.5 text-xs font-extrabold text-navy">{v}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2">
              {sampleRecord.medications.map((m, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-[10px] border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs"
                >
                  <span className="font-bold text-navy">{m.name}</span>
                  <span className="text-slate-500">{m.frequency} · {m.duration}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="hms-eyebrow text-brand">DOCTOR OPD &amp; EMR</span>
            <h2 className="mt-2 text-[28px] font-extrabold tracking-tight text-navy sm:text-[36px]">
              Digital prescriptions and patient history in one screen
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-slate-600">
              Doctors record vitals, clinical observations, and medications right from
              an appointment — instantly syncing to the patient&rsquo;s care timeline and printable Rx.
            </p>
            <ul className="mt-5 space-y-2.5 text-[15px] font-semibold text-navy">
              {[
                'Structured vitals (BP, Temperature, Pulse, SpO2)',
                'One-click printable prescriptions with dosage schedules',
                'Automatic Kafka prescription.issued notification event',
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  {pt}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => openPortal('/dashboard/records', 'DOCTOR')}
              className="hms-btn-primary mt-7 h-[46px]"
            >
              Open EMR &amp; Prescriptions
            </button>
          </div>
        </div>
      </section>

      {/* 7. All 9 Modules Directory (White) */}
      <section id="modules" className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1200px] items-start gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="hms-eyebrow text-brand">COMPLETE HMS SUITE</span>
            <h2 className="mt-2 text-[28px] font-extrabold tracking-tight text-navy sm:text-[36px]">
              All 9 core hospital modules, built and connected
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-slate-600">
              Every module shares a unified JWT security model and consistent API contract —
              nothing entered twice across reception, doctors, and billing.
            </p>
            <button
              type="button"
              onClick={() => openPortal('/dashboard', 'ADMIN')}
              className="hms-btn-outline mt-6 h-[46px]"
            >
              Explore All Modules
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="hms-card p-6 sm:p-7">
            <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-3.5">
              <span className="text-sm font-extrabold text-navy">MedCore · Modules Menu</span>
              <span className="rounded-full bg-brand-tint px-3 py-0.5 text-[11px] font-bold text-brand">
                9 Functional Modules
              </span>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                {
                  group: 'Front Desk',
                  items: [
                    { name: 'Patient Registration', route: '/register', icon: UserPlus },
                    { name: 'JWT Login & RBAC', route: '/login', icon: ShieldCheck },
                    { name: 'Appointment Booking', route: '/dashboard/appointments', icon: CalendarCheck },
                  ],
                },
                {
                  group: 'Clinical Care',
                  items: [
                    { name: 'Doctor Profiles', route: '/dashboard/doctors', icon: Stethoscope },
                    { name: 'Availability Slots', route: '/dashboard/doctors', icon: Activity },
                    { name: 'EMR & Prescriptions', route: '/dashboard/records', icon: FileText },
                  ],
                },
                {
                  group: 'Operations',
                  items: [
                    { name: 'Departments', route: '/dashboard/departments', icon: Building2 },
                    { name: 'Billing & Payments', route: '/dashboard/billing', icon: CreditCard },
                    { name: 'Patient History', route: '/dashboard/history', icon: History },
                  ],
                },
              ].map((col) => (
                <div key={col.group}>
                  <p className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-brand">
                    {col.group}
                  </p>
                  <div className="space-y-2.5">
                    {col.items.map(({ name, route, icon: Icon }) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() =>
                          route === '/login' || route === '/register'
                            ? navigate(route)
                            : openPortal(route, 'ADMIN')
                        }
                        className="flex w-full items-center gap-2.5 rounded-[10px] border border-slate-100 bg-slate-50 px-3 py-2.5 text-left text-xs font-bold text-navy transition hover:border-brand-border hover:bg-brand-tint hover:text-brand"
                      >
                        <Icon className="h-4 w-4 shrink-0 text-brand" />
                        {name}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Hospital Billing Feature Row (Healthray numbered blue circles) */}
      <section id="billing" className="border-t border-slate-100 bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-5">
          <span className="hms-eyebrow text-brand">BILLING &amp; PAYMENTS</span>
          <h2 className="mt-2 text-[28px] font-extrabold tracking-tight text-navy sm:text-[38px]">
            Hospital billing software, built into your HMS
          </h2>
          <p className="mt-3 max-w-2xl text-[16px] text-slate-600">
            Consultation fees, invoices, and payment receipts flow directly from appointments
            so billing staff never re-type patient or visit details.
          </p>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                num: 1,
                title: 'Auto-generated OPD invoices',
                desc: 'Every confirmed appointment immediately creates an itemized invoice in BillingService.',
              },
              {
                num: 2,
                title: 'UPI, Card & NetBanking support',
                desc: 'Interactive payment settlement flips invoice status to PAID and records timestamps.',
              },
              {
                num: 3,
                title: 'Linked receipts & audit trail',
                desc: 'Settled payments appear automatically inside the patient’s chronological history.',
              },
            ].map((b) => (
              <div key={b.num} className="flex items-start gap-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-extrabold text-white">
                  {b.num}
                </span>
                <div>
                  <h3 className="text-[16px] font-bold text-navy">{b.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Backend Microservices Architecture (#EFF4FF) */}
      <section id="architecture" className="bg-brand-tint py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="hms-eyebrow text-brand">COMMON MICROSERVICES ARCHITECTURE</span>
              <h2 className="mt-2 text-[28px] font-extrabold tracking-tight text-navy sm:text-[36px]">
                7 Spring Boot Microservices
              </h2>
            </div>
            <span className="rounded-full border border-brand-border bg-white px-3.5 py-1.5 text-xs font-bold text-navy">
              Eureka :8761 · Gateway :8080 · Kafka :9092
            </span>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MICROSERVICES_MAP.map((svc) => (
              <div key={svc.name} className="hms-card-blue p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold text-navy">{svc.name}</span>
                  <span className="rounded-full bg-brand-tint px-2 py-0.5 text-[10px] font-extrabold text-brand">
                    :{svc.port}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{svc.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3 text-[10px] font-bold">
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600">{svc.db}</span>
                  <span className="rounded bg-emerald-50 px-2 py-0.5 text-emerald-700">{svc.topic}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ + Sticky CTA Sidebar (White) */}
      <section id="faq" className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <span className="hms-eyebrow text-brand">FREQUENTLY ASKED QUESTIONS</span>
            <h2 className="mt-2 text-[28px] font-extrabold tracking-tight text-navy sm:text-[34px]">
              Architecture &amp; Usage Details
            </h2>

            <div className="mt-7 divide-y divide-slate-200 rounded-[18px] border border-slate-200 bg-white">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="text-[15px] font-bold text-navy">{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-brand transition ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <div className="sticky top-24 rounded-[18px] border border-brand-border bg-brand-tint p-6">
              <Users className="h-7 w-7 text-brand" />
              <h3 className="mt-3 text-lg font-extrabold text-navy">
                Ready to explore the live console?
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Try booking an appointment, editing doctor slots, issuing a prescription,
                or settling an invoice in under a minute.
              </p>
              <button
                type="button"
                onClick={() => openPortal('/dashboard', 'ADMIN')}
                className="hms-btn-primary mt-5 h-[46px] w-full"
              >
                Open Admin Console
              </button>
              <Link to="/register" className="hms-btn-outline mt-2.5 h-[44px] w-full">
                Register as Patient
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Final Dark Navy CTA Band */}
      <section className="hero-navy-gradient py-16 text-center text-white">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="text-[30px] font-extrabold tracking-tight sm:text-[38px]">
            Experience connected hospital operations
          </h2>
          <p className="mt-3 text-[16px] text-brand-muted">
            Wipro TalentNext Phase 2 Capstone — End-to-End Hospital Management System with
            React, Spring Cloud, MySQL, Apache Kafka &amp; Resilience4J.
          </p>
          <button
            type="button"
            onClick={() => openPortal('/dashboard', 'PATIENT')}
            className="mt-7 inline-flex h-[48px] items-center justify-center gap-2 rounded-[12px] bg-white px-7 text-sm font-extrabold text-navy shadow-card-lg transition hover:bg-brand-tint"
          >
            Open Hospital Portal
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* 12. Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-5">
          <Logo size={28} />
          <p className="text-xs font-semibold text-slate-500">
            © 2026 MedCore Hospital Management System · WTN Phase 2 Capstone
          </p>
          <div className="flex gap-5 text-xs font-bold text-navy">
            <Link to="/login" className="hover:text-brand">Sign In</Link>
            <Link to="/register" className="hover:text-brand">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
