import { ArrowRight, CalendarCheck, Clock, MapPin, Phone, ShieldCheck, Stethoscope } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { StatusBadge } from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useHospitalData } from '../context/HospitalDataContext';
import { MICROSERVICES_MAP } from '../data/mockData';

const PATIENT_STEPS = [
  {
    num: '01',
    title: 'Register & Verify',
    desc: 'Create a patient record once with blood group, allergies, and JWT-secured login credentials.',
  },
  {
    num: '02',
    title: 'Find an Available Doctor',
    desc: 'Filter specialists across six hospital departments and inspect live weekly consultation slots.',
  },
  {
    num: '03',
    title: 'Book & Consult',
    desc: 'Confirm your appointment slot instantly. An itemized invoice is generated automatically.',
  },
  {
    num: '04',
    title: 'EMR, Rx & Receipt',
    desc: 'Receive your digital prescription, vitals summary, follow-up date, and payment receipt online.',
  },
];

export function LandingPage() {
  const { departments, doctors, appointments } = useHospitalData();
  const { isAuthenticated, loginAsDemo } = useAuth();
  const navigate = useNavigate();

  const availableDoctors = doctors.filter((d) => d.available);
  const confirmedCount = appointments.filter((a) => a.status === 'CONFIRMED').length;

  const openPortal = (route, role = 'PATIENT') => {
    if (!isAuthenticated) {
      loginAsDemo(role);
    }
    navigate(route);
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="paper-grain" />

      {/* Hospital Emergency / Info Strip */}
      <div className="relative z-20 border-b border-ink/15 bg-ink text-sheet">
        <div className="mx-auto flex max-w-[1220px] flex-wrap items-center justify-between gap-2 px-5 py-2 text-[10.5px]">
          <span className="lbl flex items-center gap-2 text-sheet" style={{ fontSize: '9.5px' }}>
            <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
            24/7 EMERGENCY &amp; TRIAGE DESK · +91 40 2900 1080
          </span>
          <span className="lbl hidden items-center gap-4 text-sheet/80 sm:flex" style={{ fontSize: '9.5px' }}>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3 w-3" /> OPD 09:00 – 17:30 (MON–SAT)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3 w-3" /> BLOCK A–C · HYDERABAD
            </span>
          </span>
        </div>
      </div>

      {/* Primary Header */}
      <header className="sticky top-0 z-30 border-b border-ink/20 bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[72px] max-w-[1220px] items-center justify-between px-5">
          <Link to="/">
            <Logo size={22} showSub />
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            <a href="#departments" className="lbl text-ink hover:text-cobalt">
              Departments
            </a>
            <a href="#doctors" className="lbl text-ink hover:text-cobalt">
              Doctors
            </a>
            <a href="#workflow" className="lbl text-ink hover:text-cobalt">
              Patient Flow
            </a>
            <a href="#architecture" className="lbl text-ink hover:text-cobalt">
              Architecture
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link to="/login" className="box-lbl lbl text-ink">
              Sign In
            </Link>
            <button
              type="button"
              onClick={() => openPortal('/dashboard/appointments', 'PATIENT')}
              className="cobalt-btn h-9 px-4"
            >
              Book Visit
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section — Real Hospital Management Structure */}
      <section className="relative z-10 border-b border-ink/20">
        <div className="mx-auto grid max-w-[1220px] gap-10 px-5 py-14 lg:grid-cols-[1.2fr_0.95fr] lg:items-center lg:py-20">
          <div>
            <span className="lbl inline-flex items-center gap-2 border border-cobalt px-2.5 py-1 text-cobalt">
              <ShieldCheck className="h-3.5 w-3.5" />
              HOSPITAL MANAGEMENT SYSTEM
            </span>

            <h1 className="mt-5 font-sans text-4xl font-semibold leading-[1.06] tracking-[-0.025em] text-cobalt sm:text-5xl lg:text-[56px]">
              Care coordinated.
              <br />
              <span className="font-serif font-normal italic text-ink">
                Every ward, every visit.
              </span>
            </h1>

            <p className="mt-5 max-w-xl font-serif text-lg leading-relaxed text-muted">
              A unified hospital operations portal for patient registration, doctor
              availability scheduling, appointment booking, electronic medical records,
              digital prescriptions, and billing.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openPortal('/dashboard/appointments', 'PATIENT')}
                className="cobalt-btn h-12 px-6"
              >
                <CalendarCheck className="h-4 w-4" />
                Book Appointment
              </button>
              <button
                type="button"
                onClick={() => openPortal('/dashboard/doctors', 'PATIENT')}
                className="ink-btn h-12 px-6"
              >
                <Stethoscope className="h-4 w-4" />
                Find a Doctor
              </button>
            </div>

            {/* Direct Role Workspace Launchers */}
            <div className="mt-8 border-t border-ink/15 pt-5">
              <p className="lbl mb-3 text-muted" style={{ fontSize: '9.5px' }}>
                OPEN WORKSPACE BY ROLE
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => openPortal('/dashboard', 'PATIENT')}
                  className="box-lbl lbl text-ink"
                >
                  Patient Portal &rarr;
                </button>
                <button
                  type="button"
                  onClick={() => openPortal('/dashboard', 'DOCTOR')}
                  className="box-lbl lbl text-ink"
                >
                  Doctor Desk &rarr;
                </button>
                <button
                  type="button"
                  onClick={() => openPortal('/dashboard', 'ADMIN')}
                  className="box-lbl lbl text-ink"
                >
                  Admin Console &rarr;
                </button>
              </div>
            </div>
          </div>

          {/* Right: Live Hospital Operations Board */}
          <div className="border border-ink bg-sheet shadow-[0_24px_50px_-30px_rgba(20,16,10,0.35)]">
            <div className="flex items-center justify-between border-b border-ink bg-cream/70 px-5 py-3.5">
              <span className="lbl text-ink">TODAY&rsquo;S CLINIC BOARD</span>
              <span className="lbl text-sage" style={{ fontSize: '9px' }}>
                ● OPD OPEN
              </span>
            </div>

            <div className="grid grid-cols-2 divide-x divide-y divide-ink/15 border-b border-ink/20">
              <div className="p-4">
                <p className="lbl text-muted" style={{ fontSize: '9px' }}>DEPARTMENTS</p>
                <p className="tabular-num mt-1.5 font-sans text-3xl font-semibold text-cobalt">
                  {departments.length}
                </p>
                <p className="font-serif text-xs italic text-muted">Active wings</p>
              </div>
              <div className="p-4">
                <p className="lbl text-muted" style={{ fontSize: '9px' }}>DOCTORS ON DUTY</p>
                <p className="tabular-num mt-1.5 font-sans text-3xl font-semibold text-sage">
                  {availableDoctors.length}/{doctors.length}
                </p>
                <p className="font-serif text-xs italic text-muted">Available today</p>
              </div>
              <div className="p-4">
                <p className="lbl text-muted" style={{ fontSize: '9px' }}>CONFIRMED VISITS</p>
                <p className="tabular-num mt-1.5 font-sans text-3xl font-semibold text-ink">
                  {confirmedCount}
                </p>
                <p className="font-serif text-xs italic text-muted">Queued in OPD</p>
              </div>
              <div className="p-4">
                <p className="lbl text-muted" style={{ fontSize: '9px' }}>MICROSERVICES</p>
                <p className="tabular-num mt-1.5 font-sans text-3xl font-semibold text-ink">
                  7
                </p>
                <p className="font-serif text-xs italic text-muted">Spring Boot + Kafka</p>
              </div>
            </div>

            <div className="divide-y divide-ink/10 px-5 py-2">
              {appointments.slice(0, 3).map((apt) => (
                <div key={apt.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-ink">
                      {apt.doctorName}
                      <span className="ml-2 font-serif font-normal italic text-muted">
                        {apt.department}
                      </span>
                    </p>
                    <p className="tabular-num mt-0.5 text-[11px] text-muted">
                      {apt.id} · {apt.date} at {apt.slot}
                    </p>
                  </div>
                  <StatusBadge status={apt.status} />
                </div>
              ))}
            </div>

            <div className="border-t border-ink/20 bg-paper px-5 py-3 text-right">
              <button
                type="button"
                onClick={() => openPortal('/dashboard', 'PATIENT')}
                className="lbl inline-flex items-center gap-1.5 text-cobalt hover:underline"
              >
                Open Full Operations Console
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Grid */}
      <section id="departments" className="relative z-10 border-b border-ink/20 py-16">
        <div className="mx-auto max-w-[1220px] px-5">
          <div className="flex flex-col justify-between gap-3 border-b border-ink pb-5 sm:flex-row sm:items-end">
            <div>
              <span className="lbl text-cobalt">CLINICAL WINGS</span>
              <h2 className="mt-1.5 font-sans text-3xl font-semibold tracking-tight text-ink">
                Hospital Departments
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openPortal('/dashboard/departments', 'PATIENT')}
              className="lbl text-cobalt hover:underline"
            >
              Manage All Departments &rarr;
            </button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((dept) => (
              <article
                key={dept.id}
                onClick={() => openPortal('/dashboard/departments', 'PATIENT')}
                className="paper-card paper-card-hover flex cursor-pointer flex-col p-6"
              >
                <div className="flex items-center justify-between border-b border-ink/15 pb-3">
                  <span className="lbl text-cobalt">{dept.id}</span>
                  <span className="lbl text-muted" style={{ fontSize: '9px' }}>
                    {dept.wing}
                  </span>
                </div>
                <h3 className="mt-4 font-sans text-xl font-semibold text-ink">{dept.name}</h3>
                <p className="mt-2 flex-1 font-serif text-sm leading-relaxed text-muted">
                  {dept.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-ink/15 pt-3 text-[11px] font-semibold uppercase tracking-wider">
                  <span className="text-ink">{dept.headDoctor}</span>
                  <span className="tabular-num text-cobalt">{dept.activeBeds} BEDS</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Specialists Directory Preview */}
      <section id="doctors" className="relative z-10 border-b border-ink/20 bg-sheet py-16">
        <div className="mx-auto max-w-[1220px] px-5">
          <div className="flex flex-col justify-between gap-3 border-b border-ink pb-5 sm:flex-row sm:items-end">
            <div>
              <span className="lbl text-cobalt">MEDICAL STAFF</span>
              <h2 className="mt-1.5 font-sans text-3xl font-semibold tracking-tight text-ink">
                Doctors &amp; OPD Availability
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openPortal('/dashboard/doctors', 'PATIENT')}
              className="lbl text-cobalt hover:underline"
            >
              View Full Schedule &rarr;
            </button>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {doctors.slice(0, 6).map((doc) => (
              <article key={doc.id} className="flex flex-col border border-ink/20 bg-paper p-5">
                <div className="flex items-start justify-between gap-2 border-b border-ink/15 pb-3">
                  <div>
                    <h3 className="font-sans text-lg font-semibold text-ink">{doc.name}</h3>
                    <p className="font-serif text-sm italic text-cobalt">{doc.department}</p>
                  </div>
                  <StatusBadge status={doc.available ? 'AVAILABLE' : 'UNAVAILABLE'} />
                </div>

                <p className="mt-3 text-xs text-muted">
                  {doc.specialization} · {doc.experienceYears} yrs exp
                </p>
                <p className="tabular-num mt-1 lbl text-ink" style={{ fontSize: '9px' }}>
                  {doc.days.join(' · ')} &nbsp;|&nbsp; ROOM {doc.room}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-ink/15 pt-3">
                  <span className="tabular-num font-sans text-sm font-semibold text-ink">
                    ₹{doc.consultationFee}
                    <span className="ml-1 font-serif text-xs font-normal italic text-muted">
                      / visit
                    </span>
                  </span>
                  <button
                    type="button"
                    disabled={!doc.available}
                    onClick={() => openPortal(`/dashboard/appointments?doctor=${doc.id}`, 'PATIENT')}
                    className="cobalt-outline-btn h-8 px-3.5 disabled:opacity-40"
                  >
                    Book Slot
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Patient Care Workflow */}
      <section id="workflow" className="relative z-10 border-b border-ink/20 py-16">
        <div className="mx-auto max-w-[1220px] px-5">
          <div className="border-b border-ink pb-5">
            <span className="lbl text-cobalt">CASE STUDY SCENARIO</span>
            <h2 className="mt-1.5 font-sans text-3xl font-semibold tracking-tight text-ink">
              End-to-End Patient Journey
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PATIENT_STEPS.map((step) => (
              <div key={step.num} className="paper-card p-6">
                <span className="font-sans text-4xl font-semibold tracking-tight text-cobalt">
                  {step.num}
                </span>
                <h3 className="mt-4 font-sans text-base font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 font-serif text-sm leading-relaxed text-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Backend Microservices Architecture Ledger */}
      <section id="architecture" className="relative z-10 border-b border-ink/20 bg-sheet py-16">
        <div className="mx-auto max-w-[1220px] px-5">
          <div className="flex flex-col justify-between gap-3 border-b border-ink pb-5 sm:flex-row sm:items-end">
            <div>
              <span className="lbl text-cobalt">SYSTEM ARCHITECTURE</span>
              <h2 className="mt-1.5 font-sans text-3xl font-semibold tracking-tight text-ink">
                7 Spring Boot Microservices
              </h2>
            </div>
            <span className="lbl text-muted" style={{ fontSize: '9.5px' }}>
              EUREKA :8761 · API GATEWAY :8080 · KAFKA :9092
            </span>
          </div>

          <div className="mt-8 overflow-x-auto border border-ink/25 bg-paper">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-ink/20 bg-cream lbl text-muted" style={{ fontSize: '9px' }}>
                  <th className="whitespace-nowrap px-4 py-3">Microservice</th>
                  <th className="whitespace-nowrap px-4 py-3">Port</th>
                  <th className="whitespace-nowrap px-4 py-3">Database</th>
                  <th className="whitespace-nowrap px-4 py-3">Kafka Topic</th>
                  <th className="px-4 py-3">Responsibility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {MICROSERVICES_MAP.map((svc) => (
                  <tr key={svc.name} className="transition hover:bg-sheet">
                    <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-cobalt">
                      {svc.name}
                    </td>
                    <td className="tabular-num whitespace-nowrap px-4 py-3.5 font-medium text-ink">
                      :{svc.port}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-muted">{svc.db}</td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-medium text-sage">
                      {svc.topic}
                    </td>
                    <td className="px-4 py-3.5 font-serif text-sm text-ink">{svc.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-paper py-12">
        <div className="mx-auto grid max-w-[1220px] gap-8 px-5 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo size={20} />
            <p className="mt-3 max-w-xs font-serif text-sm leading-relaxed text-muted">
              Wipro TalentNext Phase 2 Capstone — Hospital Management System built with
              React, Spring Cloud Microservices, MySQL, Apache Kafka &amp; Resilience4J.
            </p>
          </div>
          <div>
            <h4 className="lbl mb-3 text-ink">PATIENT SERVICES</h4>
            <ul className="space-y-2 text-xs text-muted">
              <li>
                <Link to="/register" className="hover:text-cobalt">Patient Registration</Link>
              </li>
              <li>
                <button type="button" onClick={() => openPortal('/dashboard/doctors')} className="hover:text-cobalt">
                  Find a Doctor
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openPortal('/dashboard/appointments')} className="hover:text-cobalt">
                  Book Appointment
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openPortal('/dashboard/billing')} className="hover:text-cobalt">
                  Pay Invoices
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="lbl mb-3 text-ink">CLINICAL PORTAL</h4>
            <ul className="space-y-2 text-xs text-muted">
              <li>
                <button type="button" onClick={() => openPortal('/dashboard/departments', 'ADMIN')} className="hover:text-cobalt">
                  Department Admin
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openPortal('/dashboard/records', 'DOCTOR')} className="hover:text-cobalt">
                  EMR &amp; Prescriptions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openPortal('/dashboard/history', 'PATIENT')} className="hover:text-cobalt">
                  Patient History
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="lbl mb-3 text-ink">CONTACT DESK</h4>
            <p className="flex items-center gap-2 text-xs text-ink">
              <Phone className="h-3.5 w-3.5 text-cobalt" /> +91 40 2900 1080
            </p>
            <p className="mt-2 font-serif text-xs italic text-muted">
              Emergency Trauma Wing open 24 hours, 7 days a week.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-[1220px] flex-wrap items-center justify-between gap-2 border-t border-ink/20 px-5 pt-6">
          <span className="lbl text-muted" style={{ fontSize: '9.5px' }}>
            © 2026 MEDCORE HOSPITAL MANAGEMENT SYSTEM
          </span>
          <span className="lbl text-cobalt" style={{ fontSize: '9.5px' }}>
            WTN PHASE 2 CAPSTONE
          </span>
        </div>
      </footer>
    </div>
  );
}
