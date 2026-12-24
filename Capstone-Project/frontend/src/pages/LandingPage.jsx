import {
  Activity,
  ArrowRight,
  Building2,
  CalendarCheck,
  Check,
  CreditCard,
  FileText,
  Moon,
  ShieldCheck,
  Stethoscope,
  Sun,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { useTheme } from '../context/ThemeContext';
import { MICROSERVICES_MAP } from '../data/mockData';

export function LandingPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-base text-fg">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-edge bg-base/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
          <Link to="/" className="shrink-0">
            <Logo size={24} />
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-fg-2 md:flex">
            <a href="#modules" className="transition hover:text-fg">Modules</a>
            <a href="#workflow" className="transition hover:text-fg">Workflow</a>
            <a href="#architecture" className="transition hover:text-fg">Architecture</a>
            <a href="#security" className="transition hover:text-fg">Security</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-full border border-edge p-2 text-fg-2 transition hover:border-edge-active hover:text-fg"
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link to="/login" className="hidden text-sm text-fg-2 transition hover:text-fg sm:inline">
              Sign in
            </Link>
            <Link
              to="/register"
              className="liquid-btn inline-flex h-9 items-center rounded-full px-4 text-xs font-medium"
            >
              Patient Signup
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="radial-hero-glow pointer-events-none absolute inset-x-0 top-0 h-[540px]" />
        <div className="relative mx-auto max-w-[1200px] px-6 pb-20 pt-20 md:pt-24">
          <div className="max-w-3xl">
            <span className="overline-pill mb-5 inline-flex items-center gap-2 rounded-full border border-accent-soft/25 bg-accent-mid/10 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Hospital Management System · Phase 2 Capstone
            </span>

            <h1 className="gradient-text text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[56px]">
              Precision clinical care.
              <br />
              One unified hospital console.
            </h1>

            <p className="mt-6 max-w-xl text-[15px] font-light leading-relaxed text-fg-2">
              Manage patient registration, doctor availability, appointment booking,
              electronic medical records, prescriptions, and billing — powered by
              event-driven Spring Boot microservices.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/login"
                className="liquid-btn inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-medium"
              >
                Open Hospital Console
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/register"
                className="ghost-btn inline-flex h-12 items-center rounded-full px-6 text-sm font-medium"
              >
                Book Appointment
              </Link>
              <a
                href="#architecture"
                className="ghost-btn inline-flex h-12 items-center rounded-full px-6 text-sm font-medium"
              >
                View Architecture
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-fg-3">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-400" /> JWT RBAC (Admin · Doctor · Patient)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-400" /> 7 Spring Boot Microservices
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-400" /> Apache Kafka Event Stream
              </span>
            </div>
          </div>

          {/* Framed Workspace Preview */}
          <div className="mt-14 overflow-hidden rounded-2xl border border-edge bg-surface shadow-glow">
            {/* macOS window bar */}
            <div className="flex items-center justify-between border-b border-edge bg-raised/70 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              </div>
              <span className="font-mono text-[11px] text-fg-3">console.medcore.health/dashboard</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> ALL SERVICES HEALTHY
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr]">
              {/* Mock Sidebar */}
              <div className="hidden border-r border-edge bg-base/50 p-4 lg:block">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-fg-3">
                  Clinical Workspace
                </p>
                <div className="space-y-1 text-xs">
                  {['Overview', 'Departments', 'Doctors & Slots', 'Appointments', 'EMR & Rx', 'Billing'].map(
                    (item, idx) => (
                      <div
                        key={item}
                        className={`rounded-lg px-3 py-2 ${
                          idx === 0
                            ? 'border border-accent-soft/30 bg-accent-mid/15 font-medium text-fg'
                            : 'text-fg-2'
                        }`}
                      >
                        {item}
                      </div>
                    )
                  )}
                </div>
                <div className="mt-6 rounded-xl border border-edge bg-surface p-3">
                  <p className="font-mono text-[10px] text-fg-3">API GATEWAY</p>
                  <p className="mt-1 font-mono text-xs text-emerald-400">localhost:8080/api</p>
                </div>
              </div>

              {/* Mock Main Stream */}
              <div className="p-6">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { label: 'Active Doctors', val: '24', sub: '6 departments' },
                    { label: 'Appointments Today', val: '48', sub: '92% on schedule' },
                    { label: 'EMR Issued', val: '132', sub: 'digital Rx synced' },
                    { label: 'Invoices Settled', val: '₹1.8L', sub: 'UPI · Card · Bank' },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl border border-edge bg-raised/50 p-3.5">
                      <p className="text-[11px] text-fg-3">{s.label}</p>
                      <p className="mt-1 font-mono text-xl font-semibold text-fg">{s.val}</p>
                      <p className="mt-0.5 font-mono text-[10px] text-emerald-400">{s.sub}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-edge bg-base/40 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-fg-3">
                        Upcoming Consultation
                      </span>
                      <span className="rounded-full border border-accent-soft/30 bg-accent-mid/15 px-2 py-0.5 font-mono text-[10px] text-accent-soft">
                        CONFIRMED
                      </span>
                    </div>
                    <p className="text-sm font-medium text-fg">Dr. Kavya Menon · Cardiology</p>
                    <p className="mt-1 text-xs text-fg-2">Ananya Rao (PAT-201) · Follow-up ECG review</p>
                    <div className="mt-3 flex items-center justify-between border-t border-edge pt-2.5 font-mono text-[11px] text-fg-3">
                      <span>2026-12-26 · 10:30 AM</span>
                      <span className="text-fg">APT-401</span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-edge bg-base/40 p-4">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-fg-3">
                      Kafka Event Stream · Live
                    </p>
                    <div className="space-y-2 font-mono text-[11px]">
                      <div className="flex items-center justify-between gap-2 text-fg-2">
                        <span className="truncate">
                          <span className="text-accent-soft">appointment.booked</span> · APT-401
                        </span>
                        <span className="shrink-0 text-fg-3">2m</span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-fg-2">
                        <span className="truncate">
                          <span className="text-emerald-400">prescription.issued</span> · RX-202
                        </span>
                        <span className="shrink-0 text-fg-3">18m</span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-fg-2">
                        <span className="truncate">
                          <span className="text-amber-400">billing.invoice.generated</span> · INV-803
                        </span>
                        <span className="shrink-0 text-fg-3">25m</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section id="modules" className="mx-auto max-w-[1200px] px-6 py-24">
        <span className="overline-pill">Core Modules</span>
        <h2 className="gradient-text mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Every hospital workflow, connected.
        </h2>
        <p className="mt-3 max-w-2xl text-sm font-light text-fg-2">
          Built around all 9 functional modules — from patient onboarding to electronic
          prescriptions and settled billing receipts.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: 'Patient Registration & Login',
              desc: 'Self-service onboarding with JWT authentication and strict Admin, Doctor, and Patient role boundaries.',
            },
            {
              icon: Stethoscope,
              title: 'Doctor Profiles & Scheduling',
              desc: 'Search specialists by department, review consultation fees, and manage live weekly availability slots.',
            },
            {
              icon: Building2,
              title: 'Department Management',
              desc: 'Organize Cardiology, Neurology, Orthopedics, Pediatrics, Dermatology, and General Medicine wings.',
            },
            {
              icon: CalendarCheck,
              title: 'Appointment Booking',
              desc: 'Instant slot booking with status tracking, consultation completion, and inter-service verification.',
            },
            {
              icon: FileText,
              title: 'EMR & Prescriptions',
              desc: 'Capture vitals, diagnosis notes, follow-up dates, and structured printable digital prescriptions.',
            },
            {
              icon: CreditCard,
              title: 'Billing & Patient History',
              desc: 'Automated invoice creation, payment recording (UPI, Card, Net Banking), and chronological care timelines.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="mc-card mc-card-hover p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent-soft/25 bg-accent-mid/10 text-accent-soft">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-fg">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-fg-2">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow Metric Card (inspired by comparison bar card) */}
      <section id="workflow" className="mx-auto max-w-[1200px] px-6 pb-24">
        <div className="rounded-3xl border border-edge bg-surface/80 p-8 shadow-glow md:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="overline-pill">Case Study Flow</span>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="gradient-text text-7xl font-semibold leading-none tracking-tight sm:text-8xl">
                  4 min
                </span>
                <span className="text-sm text-fg-2">end-to-end</span>
              </div>
              <p className="mt-5 text-sm font-light leading-relaxed text-fg-2">
                A patient registers, discovers an available doctor, confirms an appointment
                slot, receives a digital prescription after consultation, and settles the
                auto-generated invoice in one continuous flow.
              </p>
              <p className="mt-4 font-mono text-[11px] text-fg-3">
                Event-driven via Apache Kafka · Fault-tolerant via Resilience4J
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="text-fg-2">Manual paper registration &amp; queues</span>
                  <span className="font-mono text-fg-3">42 min avg</span>
                </div>
                <div className="h-9 w-full overflow-hidden rounded-xl border border-edge bg-raised">
                  <div className="h-full w-full bg-fg-3/25" />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-xs">
                  <span className="font-medium text-fg">MedCore HMS Digital Flow</span>
                  <span className="font-mono text-accent-soft">4 min avg</span>
                </div>
                <div className="h-9 w-full overflow-hidden rounded-xl border border-edge bg-raised">
                  <div
                    className="h-full w-[16%] rounded-xl"
                    style={{ background: 'linear-gradient(90deg, #4C4DAC 0%, #A2A3E9 100%)' }}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 font-mono text-xs text-emerald-400">
                ✓ 90% faster check-in &nbsp;·&nbsp; Zero duplicate paperwork &nbsp;·&nbsp; Instant Rx delivery
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statement Strip */}
      <section className="border-y border-edge py-16 text-center">
        <p className="font-mono text-xs tracking-[0.28em] text-fg-3 uppercase">
          Register once. Care flows everywhere.
        </p>
      </section>

      {/* Microservices Architecture */}
      <section id="architecture" className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="overline-pill">System Architecture</span>
            <h2 className="gradient-text mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              7 independent Spring Boot microservices.
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-fg-3">
            <Activity className="h-4 w-4 text-accent-soft" />
            Eureka (:8761) · API Gateway (:8080) · Kafka (:9092)
          </span>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MICROSERVICES_MAP.map((svc) => (
            <div key={svc.name} className="mc-card mc-card-hover p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-fg">{svc.name}</span>
                <span className="font-mono text-[10px] text-accent-soft">:{svc.port}</span>
              </div>
              <p className="mt-2 text-xs text-fg-2">{svc.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-edge pt-3 font-mono text-[10px] text-fg-3">
                <span className="rounded bg-raised px-2 py-0.5">{svc.db}</span>
                <span className="rounded bg-accent-mid/10 px-2 py-0.5 text-accent-soft">
                  {svc.topic}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Security + Bottom CTA Banner */}
      <section id="security" className="mx-auto max-w-[1200px] px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-accent-soft/30 bg-surface p-10 text-center md:p-16">
          <div className="radial-banner-glow pointer-events-none absolute inset-0" />
          <div className="relative mx-auto max-w-2xl">
            <span className="overline-pill">Role-Based Access Control</span>
            <h2 className="gradient-text mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              Try the live hospital console.
            </h2>
            <p className="mt-4 text-sm font-light text-fg-2">
              Sign in instantly as a Patient, Doctor, or Administrator to explore booking,
              availability management, EMR prescriptions, and billing receipts.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/login"
                className="liquid-btn inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-medium"
              >
                Launch Console
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/register"
                className="ghost-btn inline-flex h-12 items-center rounded-full px-7 text-sm font-medium"
              >
                Create Patient Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-edge bg-base py-14">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <Logo size={22} />
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-fg-3">
                Wipro TalentNext Phase 2 Capstone — End-to-End Hospital Management System
                built with React, Spring Cloud Microservices, MySQL, and Apache Kafka.
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg">
                Modules
              </h4>
              <ul className="space-y-2 text-xs text-fg-3">
                <li>Patient Management</li>
                <li>Doctors &amp; Availability</li>
                <li>Appointments</li>
                <li>EMR &amp; Prescriptions</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg">
                Platform
              </h4>
              <ul className="space-y-2 text-xs text-fg-3">
                <li>Spring Cloud Gateway</li>
                <li>Eureka Discovery</li>
                <li>JWT Security</li>
                <li>Resilience4J</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg">
                Quick Access
              </h4>
              <ul className="space-y-2 text-xs text-fg-3">
                <li>
                  <Link to="/login" className="hover:text-fg">Sign in</Link>
                </li>
                <li>
                  <Link to="/register" className="hover:text-fg">Patient Registration</Link>
                </li>
                <li>
                  <Link to="/dashboard" className="hover:text-fg">Console Dashboard</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 border-t border-edge pt-8 text-center font-mono text-xs tracking-[0.65em] text-fg-3/70">
            M · E · D · C · O · R · E
          </div>
        </div>
      </footer>
    </div>
  );
}
