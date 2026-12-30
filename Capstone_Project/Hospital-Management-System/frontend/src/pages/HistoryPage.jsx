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
      tint: 'bg-brand-tint text-brand',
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
          tint: 'bg-sky-50 text-sky-700',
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
          tint: 'bg-emerald-50 text-emerald-700',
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
          tint: i.status === 'PAID' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700',
        })
      );
  }

  events.sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="hms-eyebrow text-brand">PATIENT HISTORY</span>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Care Timeline
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Unified chronological log of onboarding, visits, prescriptions, and payments.
          </p>
        </div>

        {user?.role !== 'PATIENT' && (
          <select
            className="hms-input sm:w-64"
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

      {patient && (
        <div className="hms-card flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <p className="text-lg font-extrabold text-navy">{patient.name}</p>
            <p className="text-xs font-semibold text-slate-400">
              {patient.id} {patient.email ? `· ${patient.email}` : ''}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 text-xs font-bold">
            <span className="rounded-full bg-brand-tint px-3.5 py-1.5 text-navy">
              Blood Group: <span className="text-brand">{patient.bloodGroup || '—'}</span>
            </span>
            <span className="rounded-full bg-rose-50 px-3.5 py-1.5 text-rose-700">
              Allergies: {patient.allergies || 'None'}
            </span>
          </div>
        </div>
      )}

      <div className="relative pl-10">
        <div className="absolute bottom-2 left-4 top-2 w-0.5 bg-brand-border" />
        <div className="space-y-4">
          {events.map(({ id, date, type, title, desc, icon: Icon, tint }) => (
            <div key={id} className="relative">
              <div className={`absolute -left-10 top-3.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white shadow-sm ${tint}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="hms-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-extrabold uppercase tracking-wider">
                  <span className="text-brand">{type}</span>
                  <span className="tabular-num text-slate-400">{date}</span>
                </div>
                <h3 className="mt-1.5 text-sm font-extrabold text-navy">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
