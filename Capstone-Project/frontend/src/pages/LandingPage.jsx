import {
  Activity,
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  CreditCard,
  FileText,
  History,
  Lock,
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

const HIGHLIGHTS = [
  {
    icon: Clock,
    title: 'Faster Patient Check-In',
    desc: 'Digital registration and scheduled time slots eliminate long reception queues and duplicate paperwork.',
  },
  {
    icon: Stethoscope,
    title: 'Live Doctor Availability',
    desc: 'Patients and front-desk staff see real-time consultation days, room numbers, and open OPD slots.',
  },
  {
    icon: Pill,
    title: 'Digital Prescriptions',
    desc: 'Clear dosage schedules, meal instructions, and printable summaries available immediately after every visit.',
  },
  {
    icon: CreditCard,
    title: 'Unified Billing & Receipts',
    desc: 'Consultation and diagnostic charges populate automatically with instant UPI, Card, and NetBanking receipts.',
  },
  {
    icon: History,
    title: 'Complete Care Timeline',
    desc: 'Every visit, vital reading, diagnosis, prescription, and payment stays organized in one patient record.',
  },
  {
    icon: Lock,
    title: 'Role-Based Privacy',
    desc: 'Dedicated access levels ensure patients, doctors, and administrators see only the records meant for them.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'How does the appointment booking process work?',
    a: 'Patients can register online, browse doctors by department, view open time slots, and book an appointment in seconds. The booking is confirmed immediately and an invoice is prepared automatically.',
  },
  {
    q: 'Can patients access prescriptions and medical history online?',
    a: 'Yes. Once a doctor completes a consultation, the diagnosis, vitals, clinical notes, and digital prescription appear inside the patient’s Medical Records and Care Timeline.',
  },
  {
    q: 'How do doctors manage their weekly schedules?',
    a: 'Doctors and hospital administrators can toggle live availability and update consultation days or time slots anytime from the Doctors & Slots screen.',
  },
  {
    q: 'What payment options are supported for hospital bills?',
    a: 'Pending invoices can be settled online using UPI, Credit/Debit Card, or NetBanking. Payment status and receipts update immediately across the billing ledger.',
  },
  {
    q: 'How is patient information protected?',
    a: 'Every account uses secure sign-in and role-based access control so patients only see their own records, while doctors and administrators access clinical and operational workflows.',
  },
  {
    q: 'Can new hospital departments be added as we grow?',
    a: 'Yes. Hospital administrators can add new departments with assigned department heads, wing locations, doctor counts, and bed capacities directly from the Departments page.',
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
        <div className="flex h-full w-full items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-16">
          <Link to="/">
            <Logo size={34} />
          </Link>

          <nav className="hidden items-center gap-7 text-[14px] font-semibold text-slate-600 md:flex">
            <a href="#modules" className="transition hover:text-brand">Modules</a>
            <a href="#dashboard-preview" className="transition hover:text-brand">Dashboard</a>
            <a href="#billing" className="transition hover:text-brand">Billing</a>
            <a href="#benefits" className="transition hover:text-brand">Why MedCore</a>
            <a href="#faq" className="transition hover:text-brand">FAQ</a>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <Link to="/login" className="hms-btn-outline hidden h-[42px] whitespace-nowrap sm:inline-flex">
              Sign In
            </Link>
            <button
              type="button"
              onClick={() => openPortal('/dashboard', 'PATIENT')}
              className="hms-btn-primary h-[40px] whitespace-nowrap px-3.5 text-xs sm:h-[42px] sm:px-5 sm:text-sm"
            >
              <span className="sm:hidden">Open Portal</span>
              <span className="hidden sm:inline">Open Hospital Portal</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. Deep-Navy Gradient Hero */}
      <section className="hero-navy-gradient flex min-h-[calc(100vh-68px)] items-center text-white">
        <div className="grid w-full gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14 lg:px-12 lg:py-16 xl:px-16">
          <div>
            <span className="hms-eyebrow inline-block rounded-full bg-white/10 px-3.5 py-1.5 text-brand-muted">
              HOSPITAL MANAGEMENT SYSTEM
            </span>

            <h1 className="mt-5 text-[34px] font-extrabold leading-[1.12] tracking-tight sm:text-[44px] lg:text-[50px]">
              Hospital Management Software your staff and patients trust
            </h1>

            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-brand-muted">
              Unify patient registration, doctor availability, appointment booking,
              electronic medical records, prescriptions, and billing in one connected
              hospital platform.
            </p>

            {/* Care Team Proof Strip */}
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
                {doctors.length} specialists · {departments.length} departments · {totalBeds} beds available
              </p>
            </div>

            <div className="mt-7 border-t border-white/15 pt-6">
              <div className="flex flex-wrap items-center gap-3">
                {[
                  { top: 'NABH', bot: 'READY' },
                  { top: 'ABDM', bot: 'HEALTH ID' },
                  { top: 'ISO', bot: '27001' },
                  { top: '24/7', bot: 'SUPPORT' },
                ].map((seal) => (
                  <div
                    key={seal.top}
                    className="flex h-[54px] min-w-[70px] flex-col items-center justify-center rounded-[12px] bg-white px-2.5 text-center shadow-sm"
                  >
                    <span className="text-[10.5px] font-extrabold leading-tight text-navy">
                      {seal.top}
                    </span>
                    <span className="text-[9px] font-bold text-brand">{seal.bot}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-brand-muted">
                <span>★ Secure Role-Based Access</span>
                <span>★ Instant Online Booking</span>
                <span>★ Digital Prescriptions</span>
              </p>
            </div>
          </div>

          {/* Floating White Role Selector Card */}
          <div className="rounded-[18px] bg-white p-6 text-slate-900 shadow-card-lg sm:p-7">
            <span className="hms-eyebrow text-brand">GET STARTED</span>
            <h2 className="mt-1.5 text-xl font-extrabold text-navy">
              Which workspace would you like to open?
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Choose your hospital role below to jump straight into your dashboard.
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
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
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

      {/* 4. Interactive Dashboard Walkthrough Preview (#F0FDFA) */}
      <section id="dashboard-preview" className="bg-brand-tint py-16 lg:py-20">
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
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

          <div className="mt-10 overflow-hidden rounded-[20px] border border-brand-border bg-white shadow-card">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-semibold text-slate-500">
                medcore.health/dashboard
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> OPD Open
              </span>
            </div>

            <div className="grid lg:grid-cols-[210px_1fr]">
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
                  <div className="overflow-hidden rounded-[14px] border border-slate-200">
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
                              <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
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
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-2xl">
            <span className="hms-eyebrow text-brand">PATIENT JOURNEY</span>
            <h2 className="mt-2 text-[28px] font-extrabold tracking-tight text-navy sm:text-[38px]">
              From patient signup to digital prescription in 4 steps
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: 1,
                title: 'Register & Login',
                desc: 'Create a secure patient account with contact details, blood group, and allergy notes.',
              },
              {
                num: 2,
                title: 'Find Available Doctor',
                desc: 'Search specialists by department, review consultation fees, and check live weekly slots.',
              },
              {
                num: 3,
                title: 'Book Appointment',
                desc: 'Reserve a preferred time slot instantly and receive immediate booking confirmation.',
              },
              {
                num: 4,
                title: 'EMR, Rx & Payment',
                desc: 'Receive your digital prescription after consultation, pay online, and print your receipt.',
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

      {/* 6. Doctor OPD & Prescription Showcase (#F0FDFA) */}
      <section className="bg-brand-tint py-16 lg:py-20">
        <div className="grid w-full items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-12 xl:px-16">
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
                'Instant patient notification when a prescription is ready',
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
        <div className="grid w-full items-start gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14 lg:px-12 xl:px-16">
          <div>
            <span className="hms-eyebrow text-brand">COMPLETE HMS SUITE</span>
            <h2 className="mt-2 text-[28px] font-extrabold tracking-tight text-navy sm:text-[36px]">
              Every hospital module your team needs, connected
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-slate-600">
              Reception, doctors, and billing all work inside the same unified system —
              so patient details never have to be typed twice.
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
                9 Core Modules
              </span>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                {
                  group: 'Front Desk',
                  items: [
                    { name: 'Patient Registration', route: '/register', icon: UserPlus },
                    { name: 'Secure Sign In', route: '/login', icon: ShieldCheck },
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

      {/* 8. Hospital Billing Feature Row */}
      <section id="billing" className="border-t border-slate-100 bg-white py-16">
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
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
                desc: 'Every confirmed appointment immediately creates an itemized bill ready for settlement.',
              },
              {
                num: 2,
                title: 'UPI, Card & NetBanking support',
                desc: 'Flexible online payment options update invoice status to Paid and record timestamps.',
              },
              {
                num: 3,
                title: 'Linked receipts & audit trail',
                desc: 'Settled payments appear automatically inside the patient’s chronological care history.',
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

      {/* 9. Why Hospitals Choose MedCore (#F0FDFA) */}
      <section id="benefits" className="bg-brand-tint py-16 lg:py-20">
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-2xl">
            <span className="hms-eyebrow text-brand">WHY MEDCORE</span>
            <h2 className="mt-2 text-[28px] font-extrabold tracking-tight text-navy sm:text-[36px]">
              Designed for smooth hospital operations every day
            </h2>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="hms-card-blue p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-brand-tint text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-[16px] font-extrabold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ + Sticky CTA Sidebar (White) */}
      <section id="faq" className="bg-white py-16 lg:py-20">
        <div className="grid w-full gap-10 px-5 sm:px-8 lg:grid-cols-[1.45fr_0.55fr] lg:gap-12 lg:px-12 xl:px-16">
          <div>
            <span className="hms-eyebrow text-brand">FREQUENTLY ASKED QUESTIONS</span>
            <h2 className="mt-2 text-[28px] font-extrabold tracking-tight text-navy sm:text-[34px]">
              Common questions from patients &amp; staff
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
                Need help getting started?
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Open the hospital console to book appointments, check doctor availability,
                view prescriptions, or manage billing.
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
            Ready for smoother hospital operations?
          </h2>
          <p className="mt-3 text-[16px] text-brand-muted">
            Book appointments, manage doctors, issue digital prescriptions, and settle
            bills from one reliable portal.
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
        <div className="flex w-full flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-12 xl:px-16">
          <Logo size={28} />
          <p className="text-xs font-semibold text-slate-500">
            © 2026 MedCore Hospital Management System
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
