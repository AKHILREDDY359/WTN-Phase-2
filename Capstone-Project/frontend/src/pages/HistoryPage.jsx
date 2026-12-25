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
      accent: 'text-cobalt border-cobalt',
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
          accent: 'text-ink border-ink',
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
          accent: 'text-sage border-sage',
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
          accent: i.status === 'PAID' ? 'text-sage border-sage' : 'text-ochre border-ochre',
        })
      );
  }

  events.sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-ink pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="lbl text-cobalt">FOLIO 07 / CARE TIMELINE</span>
          <h1 className="mt-2 font-sans text-3xl font-semibold tracking-[-0.02em] text-cobalt sm:text-4xl">
            Patient History
          </h1>
          <p className="mt-1 font-serif text-base italic text-muted">
            Chronological clinical archive of onboarding, visits, prescriptions, and payments.
          </p>
        </div>

        {user?.role !== 'PATIENT' && (
          <select
            className="paper-input sm:w-64"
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
        <div className="paper-card flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <p className="font-serif text-xl font-medium text-ink">{patient.name}</p>
            <p className="lbl mt-0.5 text-muted" style={{ fontSize: '9.5px' }}>
              {patient.id} {patient.email ? `· ${patient.email}` : ''}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="border border-ink/30 bg-paper px-3 py-1.5 lbl text-ink" style={{ fontSize: '9.5px' }}>
              BLOOD: {patient.bloodGroup || '—'}
            </span>
            <span className="border border-vermilion/40 bg-vermilion/5 px-3 py-1.5 lbl text-vermilion" style={{ fontSize: '9.5px' }}>
              ALLERGIES: {patient.allergies || 'NONE'}
            </span>
          </div>
        </div>
      )}

      <div className="relative pl-8">
        <div className="absolute bottom-2 left-3 top-2 w-px bg-cobalt/50" />
        <div className="space-y-4">
          {events.map((evt) => (
            <div key={evt.id} className="relative">
              <span className="absolute -left-[25px] top-5 h-3 w-3 rounded-full border-2 border-cobalt bg-paper" />
              <div className="paper-card paper-card-hover p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`border px-2 py-0.5 lbl ${evt.accent}`} style={{ fontSize: '8.5px' }}>
                    {evt.type}
                  </span>
                  <span className="tabular-num lbl text-muted" style={{ fontSize: '9.5px' }}>
                    {evt.date}
                  </span>
                </div>
                <h3 className="mt-2.5 font-sans text-base font-semibold text-ink">{evt.title}</h3>
                <p className="mt-1 font-serif text-sm text-muted">{evt.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
