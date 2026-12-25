import { FilePlus2, Pill, Printer } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Modal } from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { useHospitalData } from '../context/HospitalDataContext';

export function RecordsPage() {
  const { user } = useAuth();
  const { records, appointments, doctors, patients, addMedicalRecord } = useHospitalData();
  const [searchParams] = useSearchParams();

  const [open, setOpen] = useState(false);
  const [diagnosis, setDiagnosis] = useState('');
  const [notes, setNotes] = useState('');
  const [followUpDate, setFollowUpDate] = useState('2027-01-05');
  const [selectedAptId, setSelectedAptId] = useState('');
  const [bp, setBp] = useState('120/80 mmHg');
  const [temp, setTemp] = useState('98.6 °F');
  const [pulse, setPulse] = useState('74 bpm');
  const [spo2, setSpo2] = useState('99%');
  const [meds, setMeds] = useState([
    { name: '', dosage: '1 tablet', frequency: 'BD (After food)', duration: '5 days' },
  ]);

  const canPrescribe = user?.role === 'DOCTOR' || user?.role === 'ADMIN';

  useEffect(() => {
    const aptParam = searchParams.get('apt');
    if (aptParam && canPrescribe) {
      setSelectedAptId(aptParam);
      setOpen(true);
    }
  }, [searchParams, canPrescribe]);

  const visibleRecords =
    user?.role === 'PATIENT'
      ? records.filter((r) => r.patientId === user.id || r.patientName === user.name)
      : records;

  const updateMed = (index, field, value) => {
    setMeds((prev) => prev.map((m, i) => (i === index ? { ...m, [field]: value } : m)));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const apt = appointments.find((a) => a.id === selectedAptId);
    const patient = apt
      ? { id: apt.patientId, name: apt.patientName }
      : patients[0] || { id: 'PAT-201', name: 'Ananya Rao' };
    const doctor = apt
      ? { id: apt.doctorId, name: apt.doctorName, department: apt.department }
      : doctors.find((d) => d.id === user?.id) || doctors[0];

    addMedicalRecord({
      appointmentId: apt?.id || null,
      patientId: patient.id,
      patientName: patient.name,
      doctorId: doctor.id,
      doctorName: doctor.name,
      department: doctor.department,
      diagnosis,
      vitals: { bp, temp, pulse, spo2 },
      notes,
      followUpDate,
      medications: meds.filter((m) => m.name.trim()),
    });

    setDiagnosis('');
    setNotes('');
    setMeds([{ name: '', dosage: '1 tablet', frequency: 'BD (After food)', duration: '5 days' }]);
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="hms-eyebrow text-brand">EMR &amp; DIGITAL RX</span>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Medical Records &amp; Prescriptions
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Structured consultation summaries, vitals, clinical notes, and digital prescriptions.
          </p>
        </div>

        <div className="no-print flex shrink-0 flex-wrap items-center gap-2">
          <button type="button" onClick={() => window.print()} className="hms-btn-outline h-[42px] whitespace-nowrap">
            <Printer className="h-4 w-4" />
            Print Records
          </button>
          {canPrescribe && (
            <button type="button" onClick={() => setOpen(true)} className="hms-btn-primary h-[42px] whitespace-nowrap">
              <FilePlus2 className="h-4 w-4" />
              New EMR &amp; Rx
            </button>
          )}
        </div>
      </div>

      <div className="space-y-5">
        {visibleRecords.map((rec) => (
          <article key={rec.id} className="hms-card p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                  <span className="rounded-full bg-brand-tint px-2.5 py-0.5 text-brand">{rec.id}</span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-emerald-700">{rec.rxId}</span>
                  <span className="text-slate-400">{rec.date}</span>
                </div>
                <h2 className="mt-2 text-xl font-extrabold text-navy">{rec.diagnosis}</h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Patient: <span className="font-bold text-navy">{rec.patientName}</span> · {rec.doctorName} ({rec.department})
                </p>
              </div>
              <div className="text-right text-xs">
                <p className="font-semibold text-slate-400">Follow-up</p>
                <p className="tabular-num mt-0.5 font-extrabold text-brand">{rec.followUpDate}</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Blood Pressure', val: rec.vitals.bp },
                { label: 'Temperature', val: rec.vitals.temp },
                { label: 'Pulse', val: rec.vitals.pulse },
                { label: 'SpO2', val: rec.vitals.spo2 },
              ].map((v) => (
                <div key={v.label} className="rounded-[12px] border border-brand-border bg-brand-tint/55 p-3">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">{v.label}</p>
                  <p className="tabular-num mt-1 text-sm font-extrabold text-navy">{v.val}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              <span className="font-extrabold text-navy">Clinical Notes:</span> {rec.notes}
            </p>

            <div className="mt-5 rounded-[14px] border border-slate-200 bg-slate-50/70 p-4">
              <p className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-brand">
                <Pill className="h-3.5 w-3.5" /> Prescribed Medications ({rec.rxId})
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-[10px] font-extrabold uppercase text-slate-400">
                      <th className="py-2 pr-4">Medicine</th>
                      <th className="py-2 pr-4">Dosage</th>
                      <th className="py-2 pr-4">Frequency</th>
                      <th className="py-2">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/60">
                    {rec.medications.map((m, i) => (
                      <tr key={i}>
                        <td className="py-2.5 pr-4 font-bold text-navy">{m.name}</td>
                        <td className="py-2.5 pr-4 text-slate-700">{m.dosage}</td>
                        <td className="py-2.5 pr-4 text-slate-600">{m.frequency}</td>
                        <td className="tabular-num py-2.5 font-bold text-brand">{m.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </article>
        ))}

        {visibleRecords.length === 0 && (
          <div className="hms-card p-10 text-center text-sm text-slate-400">
            No medical records or prescriptions issued yet.
          </div>
        )}
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add EMR & Digital Prescription"
        subtitle="Saves the consultation summary and sends the prescription to the patient."
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-navy">Linked Appointment</label>
            <select
              className="hms-input"
              value={selectedAptId}
              onChange={(e) => setSelectedAptId(e.target.value)}
            >
              <option value="">Select appointment (optional)</option>
              {appointments.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.id} — {a.patientName} with {a.doctorName} ({a.date})
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-navy">Diagnosis *</label>
              <input
                className="hms-input"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                placeholder="e.g. Seasonal Allergic Rhinitis"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-navy">Follow-up Date</label>
              <input
                type="date"
                className="hms-input"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <input className="hms-input" value={bp} onChange={(e) => setBp(e.target.value)} placeholder="BP" />
            <input className="hms-input" value={temp} onChange={(e) => setTemp(e.target.value)} placeholder="Temp" />
            <input className="hms-input" value={pulse} onChange={(e) => setPulse(e.target.value)} placeholder="Pulse" />
            <input className="hms-input" value={spo2} onChange={(e) => setSpo2(e.target.value)} placeholder="SpO2" />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-navy">Clinical Notes *</label>
            <textarea
              rows={2}
              className="hms-input"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Observations and lifestyle advice..."
              required
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-navy">Medications</span>
              <button
                type="button"
                onClick={() =>
                  setMeds((prev) => [
                    ...prev,
                    { name: '', dosage: '1 tablet', frequency: 'OD', duration: '5 days' },
                  ])
                }
                className="text-xs font-bold text-brand hover:underline"
              >
                + Add medicine
              </button>
            </div>
            {meds.map((m, idx) => (
              <div key={idx} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <input
                  className="hms-input"
                  value={m.name}
                  onChange={(e) => updateMed(idx, 'name', e.target.value)}
                  placeholder="Medicine name"
                  required
                />
                <input
                  className="hms-input"
                  value={m.dosage}
                  onChange={(e) => updateMed(idx, 'dosage', e.target.value)}
                  placeholder="Dosage"
                />
                <input
                  className="hms-input"
                  value={m.frequency}
                  onChange={(e) => updateMed(idx, 'frequency', e.target.value)}
                  placeholder="Frequency"
                />
                <input
                  className="hms-input"
                  value={m.duration}
                  onChange={(e) => updateMed(idx, 'duration', e.target.value)}
                  placeholder="Duration"
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="hms-btn-outline h-10">
              Cancel
            </button>
            <button type="submit" className="hms-btn-primary h-10">
              Issue EMR &amp; Prescription
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
