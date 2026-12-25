import { FilePlus2, Printer } from 'lucide-react';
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
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-ink pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="lbl text-cobalt">FOLIO 05 / EMR &amp; DIGITAL RX</span>
          <h1 className="mt-2 font-sans text-3xl font-semibold tracking-[-0.02em] text-cobalt sm:text-4xl">
            Medical Records &amp; Prescriptions
          </h1>
          <p className="mt-1 font-serif text-base italic text-muted">
            Structured vitals, clinical observations, and printable digital prescriptions.
          </p>
        </div>

        <div className="no-print flex flex-wrap gap-2">
          <button type="button" onClick={() => window.print()} className="ink-btn h-10 px-4">
            <Printer className="h-3.5 w-3.5" />
            Print Records
          </button>
          {canPrescribe && (
            <button type="button" onClick={() => setOpen(true)} className="cobalt-btn h-10 px-5">
              <FilePlus2 className="h-3.5 w-3.5" />
              New EMR &amp; Rx
            </button>
          )}
        </div>
      </div>

      <div className="space-y-6">
        {visibleRecords.map((rec) => (
          <article key={rec.id} className="paper-card p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ink/20 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="border border-cobalt px-2 py-0.5 lbl text-cobalt" style={{ fontSize: '9px' }}>
                    {rec.id}
                  </span>
                  <span className="border border-vermilion px-2 py-0.5 lbl text-vermilion" style={{ fontSize: '9px' }}>
                    {rec.rxId}
                  </span>
                  <span className="lbl text-muted" style={{ fontSize: '9px' }}>{rec.date}</span>
                </div>
                <h2 className="mt-3 font-sans text-2xl font-semibold tracking-tight text-ink">
                  {rec.diagnosis}
                </h2>
                <p className="mt-1 font-serif text-sm italic text-muted">
                  Patient: <span className="not-italic font-medium text-ink">{rec.patientName}</span> · {rec.doctorName} ({rec.department})
                </p>
              </div>
              <div className="text-right">
                <p className="lbl text-muted" style={{ fontSize: '9px' }}>FOLLOW-UP</p>
                <p className="tabular-num mt-1 font-sans text-sm font-semibold text-cobalt">
                  {rec.followUpDate}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Blood Pressure', val: rec.vitals.bp },
                { label: 'Temperature', val: rec.vitals.temp },
                { label: 'Pulse', val: rec.vitals.pulse },
                { label: 'SpO2', val: rec.vitals.spo2 },
              ].map((v) => (
                <div key={v.label} className="border border-ink/15 bg-paper p-3">
                  <p className="lbl text-muted" style={{ fontSize: '8.5px' }}>{v.label}</p>
                  <p className="tabular-num mt-1 font-sans text-sm font-semibold text-ink">{v.val}</p>
                </div>
              ))}
            </div>

            <p className="mt-5 font-serif text-[15px] leading-relaxed text-ink">
              <span className="lbl mr-2 text-cobalt" style={{ fontSize: '9.5px' }}>NOTES</span>
              {rec.notes}
            </p>

            <div className="mt-5 border border-ink/25 bg-paper p-4">
              <p className="lbl mb-3 text-vermilion" style={{ fontSize: '9.5px' }}>
                RX PRESCRIBED MEDICATIONS ({rec.rxId})
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-ink/20 lbl text-muted" style={{ fontSize: '9px' }}>
                      <th className="py-2 pr-4">Medicine</th>
                      <th className="py-2 pr-4">Dosage</th>
                      <th className="py-2 pr-4">Frequency</th>
                      <th className="py-2">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10">
                    {rec.medications.map((m, i) => (
                      <tr key={i}>
                        <td className="py-2.5 pr-4 font-semibold text-ink">{m.name}</td>
                        <td className="py-2.5 pr-4 font-serif text-sm text-ink">{m.dosage}</td>
                        <td className="py-2.5 pr-4 text-ink/80">{m.frequency}</td>
                        <td className="tabular-num py-2.5 font-medium text-cobalt">{m.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </article>
        ))}

        {visibleRecords.length === 0 && (
          <div className="paper-card p-12 text-center font-serif italic text-muted">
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
            <label className="lbl mb-1.5 block text-ink">Linked Appointment</label>
            <select
              className="paper-input"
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
              <label className="lbl mb-1.5 block text-ink">Diagnosis *</label>
              <input
                className="paper-input"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                placeholder="e.g. Seasonal Allergic Rhinitis"
                required
              />
            </div>
            <div>
              <label className="lbl mb-1.5 block text-ink">Follow-up Date</label>
              <input
                type="date"
                className="paper-input"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <input className="paper-input" value={bp} onChange={(e) => setBp(e.target.value)} placeholder="BP" />
            <input className="paper-input" value={temp} onChange={(e) => setTemp(e.target.value)} placeholder="Temp" />
            <input className="paper-input" value={pulse} onChange={(e) => setPulse(e.target.value)} placeholder="Pulse" />
            <input className="paper-input" value={spo2} onChange={(e) => setSpo2(e.target.value)} placeholder="SpO2" />
          </div>

          <div>
            <label className="lbl mb-1.5 block text-ink">Clinical Notes *</label>
            <textarea
              rows={2}
              className="paper-input"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Observations and lifestyle advice..."
              required
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="lbl text-ink">Medications</span>
              <button
                type="button"
                onClick={() =>
                  setMeds((prev) => [
                    ...prev,
                    { name: '', dosage: '1 tablet', frequency: 'OD', duration: '5 days' },
                  ])
                }
                className="lbl text-cobalt underline"
              >
                + Add Medicine
              </button>
            </div>
            {meds.map((m, idx) => (
              <div key={idx} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <input
                  className="paper-input"
                  value={m.name}
                  onChange={(e) => updateMed(idx, 'name', e.target.value)}
                  placeholder="Medicine name"
                  required
                />
                <input
                  className="paper-input"
                  value={m.dosage}
                  onChange={(e) => updateMed(idx, 'dosage', e.target.value)}
                  placeholder="Dosage"
                />
                <input
                  className="paper-input"
                  value={m.frequency}
                  onChange={(e) => updateMed(idx, 'frequency', e.target.value)}
                  placeholder="Frequency"
                />
                <input
                  className="paper-input"
                  value={m.duration}
                  onChange={(e) => updateMed(idx, 'duration', e.target.value)}
                  placeholder="Duration"
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="ink-btn h-10 px-4">
              Cancel
            </button>
            <button type="submit" className="cobalt-btn h-10 px-5">
              Issue EMR &amp; Prescription
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
