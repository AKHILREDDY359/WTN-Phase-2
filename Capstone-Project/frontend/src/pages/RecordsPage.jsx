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
          <span className="overline-pill">Electronic Medical Records &amp; Rx</span>
          <h1 className="gradient-text mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
            Medical Records &amp; Prescriptions
          </h1>
          <p className="mt-1 text-sm text-fg-2">
            Structured consultation summaries, vitals, clinical notes, and digital prescriptions.
          </p>
        </div>

        <div className="no-print flex gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="ghost-btn inline-flex h-10 items-center gap-2 rounded-full px-4 text-xs font-medium"
          >
            <Printer className="h-3.5 w-3.5" />
            Print Records
          </button>
          {canPrescribe && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="liquid-btn inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-medium"
            >
              <FilePlus2 className="h-4 w-4" />
              New EMR &amp; Rx
            </button>
          )}
        </div>
      </div>

      <div className="space-y-5">
        {visibleRecords.map((rec) => (
          <article key={rec.id} className="mc-card overflow-hidden p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-edge pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="rounded bg-accent-mid/15 px-2 py-0.5 text-accent-soft">{rec.id}</span>
                  <span className="rounded bg-emerald-500/12 px-2 py-0.5 text-emerald-400">{rec.rxId}</span>
                  <span className="text-fg-3">{rec.date}</span>
                </div>
                <h2 className="mt-2 text-lg font-semibold text-fg">{rec.diagnosis}</h2>
                <p className="text-xs text-fg-2">
                  Patient: <span className="font-medium text-fg">{rec.patientName}</span> &nbsp;·&nbsp;
                  {rec.doctorName} ({rec.department})
                </p>
              </div>
              <div className="text-right font-mono text-[11px] text-fg-3">
                <p>Follow-up</p>
                <p className="mt-0.5 font-medium text-fg">{rec.followUpDate}</p>
              </div>
            </div>

            {/* Vitals */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Blood Pressure', val: rec.vitals.bp },
                { label: 'Temperature', val: rec.vitals.temp },
                { label: 'Pulse', val: rec.vitals.pulse },
                { label: 'SpO2', val: rec.vitals.spo2 },
              ].map((v) => (
                <div key={v.label} className="rounded-xl border border-edge bg-raised/50 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-fg-3">{v.label}</p>
                  <p className="mt-1 font-mono text-sm font-medium text-fg">{v.val}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-fg-2">
              <span className="font-semibold text-fg">Clinical Notes:</span> {rec.notes}
            </p>

            {/* Prescription Table */}
            <div className="mt-5 rounded-xl border border-edge bg-base/40 p-4">
              <p className="mb-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-accent-soft">
                <Pill className="h-3.5 w-3.5" /> Prescribed Medications ({rec.rxId})
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-edge font-mono text-[10px] uppercase text-fg-3">
                      <th className="py-2 pr-4">Medicine</th>
                      <th className="py-2 pr-4">Dosage</th>
                      <th className="py-2 pr-4">Frequency</th>
                      <th className="py-2">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-edge/60">
                    {rec.medications.map((m, i) => (
                      <tr key={i}>
                        <td className="py-2.5 pr-4 font-medium text-fg">{m.name}</td>
                        <td className="py-2.5 pr-4 text-fg-2">{m.dosage}</td>
                        <td className="py-2.5 pr-4 text-fg-2">{m.frequency}</td>
                        <td className="py-2.5 font-mono text-fg-3">{m.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </article>
        ))}

        {visibleRecords.length === 0 && (
          <div className="mc-card p-10 text-center text-sm text-fg-3">
            No medical records or prescriptions issued yet.
          </div>
        )}
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add EMR & Digital Prescription"
        subtitle="Publishes prescription.issued event to Kafka NotificationService."
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-fg-2">Linked Appointment</label>
            <select
              className="mc-input"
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
              <label className="mb-1.5 block text-xs font-medium text-fg-2">Diagnosis *</label>
              <input
                className="mc-input"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                placeholder="e.g. Seasonal Allergic Rhinitis"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-fg-2">Follow-up Date</label>
              <input
                type="date"
                className="mc-input"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <input className="mc-input" value={bp} onChange={(e) => setBp(e.target.value)} placeholder="BP" />
            <input className="mc-input" value={temp} onChange={(e) => setTemp(e.target.value)} placeholder="Temp" />
            <input className="mc-input" value={pulse} onChange={(e) => setPulse(e.target.value)} placeholder="Pulse" />
            <input className="mc-input" value={spo2} onChange={(e) => setSpo2(e.target.value)} placeholder="SpO2" />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-fg-2">Clinical Notes *</label>
            <textarea
              rows={2}
              className="mc-input"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Observations and lifestyle advice..."
              required
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-fg-2">Medications</span>
              <button
                type="button"
                onClick={() =>
                  setMeds((prev) => [
                    ...prev,
                    { name: '', dosage: '1 tablet', frequency: 'OD', duration: '5 days' },
                  ])
                }
                className="text-xs text-accent-soft hover:underline"
              >
                + Add medicine
              </button>
            </div>
            {meds.map((m, idx) => (
              <div key={idx} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <input
                  className="mc-input"
                  value={m.name}
                  onChange={(e) => updateMed(idx, 'name', e.target.value)}
                  placeholder="Medicine name"
                  required
                />
                <input
                  className="mc-input"
                  value={m.dosage}
                  onChange={(e) => updateMed(idx, 'dosage', e.target.value)}
                  placeholder="Dosage"
                />
                <input
                  className="mc-input"
                  value={m.frequency}
                  onChange={(e) => updateMed(idx, 'frequency', e.target.value)}
                  placeholder="Frequency"
                />
                <input
                  className="mc-input"
                  value={m.duration}
                  onChange={(e) => updateMed(idx, 'duration', e.target.value)}
                  placeholder="Duration"
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="ghost-btn rounded-full px-4 py-2 text-xs">
              Cancel
            </button>
            <button type="submit" className="liquid-btn rounded-full px-5 py-2 text-xs font-medium">
              Issue EMR &amp; Prescription
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
