import { CalendarCheck, CreditCard, FileText, UserPlus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useHospitalData } from '../context/HospitalDataContext';

export function HistoryPage() {
  const { user } = useAuth();
  const { patients, appointments, records, invoices } = useHospitalData();
  const [searchParams] = useSearchParams();

  const [selectedPatientId, setSelectedPatientId] = useState(
    user?.role === 'PATIENT' ? user.id : patients[0]?.id || ''
  );

  useEffect(() => {
    const pParam = searchParams.get('patient');
    if (pParam && user?.role !== 'PATIENT') {
      setSelectedPatientId(pParam);
    }
  }, [searchParams, user?.role]);

  const patient =
    patients.find((p) => p.id === selectedPatientId) ||
    (user?.role === 'PATIENT'
      ? { id: user.id, name: user.name, bloodGroup: 'O+', allergies: 'None', registeredDate: '2026-12-24' }
      : patients[0]);

  const events = [];
  if (patient) {
    events.push({
      id: `reg-${patient.id}`,
      date: patient.registeredDate || '2026-12-24',
      type: 'REGISTRATION',
      title: `Patient Registered (${patient.id})`,
      desc: `Blood group ${patient.bloodGroup || '—'} · Known allergies: ${patient.allergies || 'None'}.`,
      icon: UserPlus,
      color: 'text-accent-soft',
    });

    appointments
      .filter((a) => a.patientId === patient.id || a.patientName === patient.name)
      .forEach((a) =>
        events.push({
          id: a.id,
          date: a.date,
          type: 'APPOINTMENT',
          title: `Appointment ${a.id} — ${a.doctorName} (${a.department})`,
          desc: `${a.reason} · Slot ${a.slot} · Status: ${a.status}.`,
          icon: CalendarCheck,
          color: 'text-sky-400',
        })
      );

    records
      .filter((r) => r.patientId === patient.id || r.patientName === patient.name)
      .forEach((r) =>
        events.push({
          id: r.id,
          date: r.date,
          type: 'EMR / PRESCRIPTION',
          title: `${r.diagnosis} (${r.id} · ${r.rxId})`,
          desc: `${r.medications.length} medication(s) prescribed by ${r.doctorName}. Follow-up: ${r.followUpDate}.`,
          icon: FileText,
          color: 'text-emerald-400',
        })
      );

    invoices
      .filter((i) => i.patientId === patient.id || i.patientName === patient.name)
      .forEach((i) =>
        events.push({
          id: i.id,
          date: i.date,
          type: 'BILLING',
          title: `Invoice ${i.id} — ₹${i.total.toLocaleString('en-IN')} (${i.status})`,
          desc: i.status === 'PAID' ? `Settled via ${i.method} on ${i.paidAt}.` : 'Payment pending.',
          icon: CreditCard,
          color: i.status === 'PAID' ? 'text-emerald-400' : 'text-amber-400',
        })
      );
  }

  events.sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="overline-pill">Longitudinal Care Record</span>
          <h1 className="gradient-text mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
            Patient History Timeline
          </h1>
          <p className="mt-1 text-sm text-fg-2">
            Unified chronological log of onboarding, visits, prescriptions, and payments.
          </p>
        </div>

        {user?.role !== 'PATIENT' && (
          <select
            className="mc-input sm:w-64"
            value={selectedPatientId}
            onChange={(e) => setSelectedPatientId(e.target.value)}
          >
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.id})
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Patient Profile Strip */}
      {patient && (
        <div className="mc-card flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <p className="text-base font-semibold text-fg">{patient.name}</p>
            <p className="font-mono text-[11px] text-fg-3">
              {patient.id} {patient.email ? `· ${patient.email}` : ''}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 font-mono text-xs">
            <span className="rounded-lg border border-edge bg-raised px-3 py-1.5 text-fg-2">
              Blood: <strong className="text-fg">{patient.bloodGroup || '—'}</strong>
            </span>
            <span className="rounded-lg border border-edge bg-raised px-3 py-1.5 text-fg-2">
              Allergies: <strong className="text-fg">{patient.allergies || 'None'}</strong>
            </span>
          </div>
        </div>
      )}

      {/* Centered/Stepped Timeline */}
      <div className="relative pl-8">
        <div className="absolute bottom-2 left-3.5 top-2 w-px bg-gradient-to-b from-accent-soft/60 via-edge to-transparent" />
        <div className="space-y-4">
          {events.map(({ id, date, type, title, desc, icon: Icon, color }) => (
            <div key={id} className="relative">
              <div className="absolute -left-8 top-4 flex h-7 w-7 items-center justify-center rounded-full border border-accent-soft/40 bg-surface shadow-glow-sm">
                <Icon className={`h-3.5 w-3.5 ${color}`} />
              </div>
              <div className="mc-card mc-card-hover p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                  <span className={`uppercase tracking-widest ${color}`}>{type}</span>
                  <span className="text-fg-3">{date}</span>
                </div>
                <h3 className="mt-1.5 text-sm font-semibold text-fg">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-fg-2">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
