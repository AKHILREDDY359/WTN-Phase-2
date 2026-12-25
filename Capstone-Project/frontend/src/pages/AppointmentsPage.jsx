import { CalendarPlus, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useHospitalData } from '../context/HospitalDataContext';

export function AppointmentsPage() {
  const { user } = useAuth();
  const { doctors, patients, appointments, bookAppointment, updateAppointmentStatus } =
    useHospitalData();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [filter, setFilter] = useState('ALL');
  const [open, setOpen] = useState(false);
  const [banner, setBanner] = useState('');

  const [doctorId, setDoctorId] = useState(doctors[0]?.id || '');
  const [patientId, setPatientId] = useState(
    user?.role === 'PATIENT' ? user.id : patients[0]?.id || ''
  );
  const [date, setDate] = useState('2026-12-28');
  const [slot, setSlot] = useState(doctors[0]?.slots[0] || '10:00');
  const [reason, setReason] = useState('');

  useEffect(() => {
    const preselected = searchParams.get('doctor');
    if (preselected) {
      const target = doctors.find((d) => d.id === preselected);
      if (target) {
        setDoctorId(target.id);
        setSlot(target.slots[0] || '10:00');
        setOpen(true);
      }
    }
  }, [searchParams, doctors]);

  const selectedDoctor = doctors.find((d) => d.id === doctorId);

  const visibleAppointments = appointments.filter((a) => {
    if (user?.role === 'PATIENT' && a.patientId !== user.id && a.patientName !== user.name) {
      return false;
    }
    if (user?.role === 'DOCTOR' && a.doctorId !== user.id) {
      return false;
    }
    if (filter !== 'ALL' && a.status !== filter) return false;
    return true;
  });

  const handleBook = (e) => {
    e.preventDefault();
    const targetPatient =
      user?.role === 'PATIENT'
        ? { id: user.id, name: user.name }
        : patients.find((p) => p.id === patientId) || { id: 'PAT-201', name: 'Ananya Rao' };

    const created = bookAppointment({
      patientId: targetPatient.id,
      patientName: targetPatient.name,
      doctorId,
      date,
      slot,
      reason: reason.trim() || 'General consultation',
    });

    if (created) {
      setBanner(`Appointment ${created.id} confirmed with ${created.doctorName}. Invoice automatically created.`);
      setReason('');
      setOpen(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-ink pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="lbl text-cobalt">FOLIO 04 / BOOKING DESK</span>
          <h1 className="mt-2 font-sans text-3xl font-semibold tracking-[-0.02em] text-cobalt sm:text-4xl">
            Appointments
          </h1>
          <p className="mt-1 font-serif text-base italic text-muted">
            Reserve consultation slots, track status, and trigger automated billing invoices.
          </p>
        </div>
        <button type="button" onClick={() => setOpen(true)} className="cobalt-btn h-10 px-5">
          <CalendarPlus className="h-3.5 w-3.5" />
          Book Appointment
        </button>
      </div>

      {banner && (
        <div className="flex items-center justify-between gap-3 border border-sage bg-sage/5 px-4 py-3 text-xs text-sage">
          <span className="inline-flex items-center gap-2 font-medium">
            <CheckCircle2 className="h-4 w-4" /> {banner}
          </span>
          <button type="button" onClick={() => setBanner('')} className="lbl underline">
            Dismiss
          </button>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {['ALL', 'CONFIRMED', 'PENDING', 'COMPLETED', 'CANCELLED'].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            className={`lbl border px-3.5 py-2 transition ${
              filter === st
                ? 'border-cobalt bg-cobalt text-sheet'
                : 'border-ink/25 bg-sheet text-ink hover:border-cobalt'
            }`}
            style={{ fontSize: '9.5px' }}
          >
            {st}
          </button>
        ))}
      </div>

      <section className="paper-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-ink/15 bg-cream/60 lbl text-muted" style={{ fontSize: '9px' }}>
                <th className="whitespace-nowrap px-4 py-3">ID</th>
                <th className="whitespace-nowrap px-4 py-3">Patient</th>
                <th className="whitespace-nowrap px-4 py-3">Doctor</th>
                <th className="whitespace-nowrap px-4 py-3">Date / Slot</th>
                <th className="whitespace-nowrap px-4 py-3">Reason</th>
                <th className="whitespace-nowrap px-4 py-3">Fee</th>
                <th className="whitespace-nowrap px-4 py-3">Status</th>
                <th className="whitespace-nowrap px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {visibleAppointments.map((apt) => (
                <tr key={apt.id} className="transition hover:bg-cream/50">
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 font-semibold text-cobalt">
                    {apt.id}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-medium text-ink">
                    {apt.patientName}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-ink">
                    {apt.doctorName}
                    <span className="block font-serif text-xs italic text-muted">{apt.department}</span>
                  </td>
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 text-ink">
                    {apt.date}
                    <span className="block text-[10.5px] text-muted">{apt.slot}</span>
                  </td>
                  <td className="max-w-[200px] truncate px-4 py-3.5 font-serif text-[13px] text-ink/85">
                    {apt.reason}
                  </td>
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 font-semibold text-ink">
                    ₹{apt.fee}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <StatusBadge status={apt.status} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {user?.role !== 'PATIENT' && apt.status === 'PENDING' && (
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(apt.id, 'CONFIRMED')}
                          className="lbl border border-cobalt px-2.5 py-1 text-cobalt hover:bg-cobalt hover:text-sheet"
                          style={{ fontSize: '9px' }}
                        >
                          Confirm
                        </button>
                      )}
                      {user?.role !== 'PATIENT' && apt.status === 'CONFIRMED' && (
                        <button
                          type="button"
                          onClick={() => navigate(`/dashboard/records?apt=${apt.id}`)}
                          className="lbl border border-sage px-2.5 py-1 text-sage hover:bg-sage hover:text-sheet"
                          style={{ fontSize: '9px' }}
                        >
                          Prescribe
                        </button>
                      )}
                      {apt.status !== 'COMPLETED' && apt.status !== 'CANCELLED' && (
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(apt.id, 'CANCELLED')}
                          className="lbl border border-vermilion px-2.5 py-1 text-vermilion hover:bg-vermilion hover:text-sheet"
                          style={{ fontSize: '9px' }}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {visibleAppointments.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center font-serif italic text-muted">
                    No appointments found for this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Book Appointment"
        subtitle="Creates the booking and publishes appointment.booked via Kafka."
      >
        <form onSubmit={handleBook} className="space-y-4">
          {user?.role !== 'PATIENT' && (
            <div>
              <label className="lbl mb-1.5 block text-ink">Patient</label>
              <select
                className="paper-input"
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
              >
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.id})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="lbl mb-1.5 block text-ink">Available Doctor</label>
            <select
              className="paper-input"
              value={doctorId}
              onChange={(e) => {
                setDoctorId(e.target.value);
                const doc = doctors.find((d) => d.id === e.target.value);
                if (doc?.slots[0]) setSlot(doc.slots[0]);
              }}
            >
              {doctors
                .filter((d) => d.available)
                .map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} — {d.department} (₹{d.consultationFee})
                  </option>
                ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="lbl mb-1.5 block text-ink">Date</label>
              <input
                type="date"
                className="paper-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="lbl mb-1.5 block text-ink">Slot</label>
              <select className="paper-input" value={slot} onChange={(e) => setSlot(e.target.value)}>
                {(selectedDoctor?.slots || ['10:00']).map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="lbl mb-1.5 block text-ink">Reason for Visit</label>
            <textarea
              rows={3}
              className="paper-input"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Briefly describe symptoms or follow-up reason..."
              required
            />
          </div>

          <div className="flex items-center justify-between border border-ink/20 bg-paper px-4 py-3 text-xs">
            <span className="lbl text-muted">CONSULTATION FEE</span>
            <span className="tabular-num font-sans text-base font-semibold text-cobalt">
              ₹{selectedDoctor?.consultationFee ?? 0}
            </span>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="ink-btn h-10 px-4">
              Cancel
            </button>
            <button type="submit" className="cobalt-btn h-10 px-5">
              Confirm Booking
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
