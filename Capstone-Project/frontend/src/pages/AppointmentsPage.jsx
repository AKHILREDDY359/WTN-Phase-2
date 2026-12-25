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
      setBanner(`Appointment ${created.id} booked with ${created.doctorName} & invoice generated.`);
      setReason('');
      setOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="hms-eyebrow text-brand">APPOINTMENT BOOKING</span>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Appointments
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Schedule consultations, track status, and auto-generate billing invoices.
          </p>
        </div>
        <button type="button" onClick={() => setOpen(true)} className="hms-btn-primary h-[42px]">
          <CalendarPlus className="h-4 w-4" />
          Book Appointment
        </button>
      </div>

      {banner && (
        <div className="flex items-center justify-between gap-3 rounded-[12px] border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-700">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" /> {banner}
          </span>
          <button type="button" onClick={() => setBanner('')} className="underline">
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
            className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
              filter === st
                ? 'border-brand bg-brand text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-brand hover:text-brand'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      <section className="hms-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500">
                <th className="whitespace-nowrap px-4 py-3">ID</th>
                <th className="whitespace-nowrap px-4 py-3">Patient</th>
                <th className="whitespace-nowrap px-4 py-3">Doctor</th>
                <th className="whitespace-nowrap px-4 py-3">Date &amp; Slot</th>
                <th className="whitespace-nowrap px-4 py-3">Reason</th>
                <th className="whitespace-nowrap px-4 py-3">Fee</th>
                <th className="whitespace-nowrap px-4 py-3">Status</th>
                <th className="whitespace-nowrap px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleAppointments.map((apt) => (
                <tr key={apt.id} className="transition hover:bg-brand-tint/40">
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 font-extrabold text-brand">
                    {apt.id}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-bold text-navy">
                    {apt.patientName}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-slate-700">
                    <span className="font-semibold">{apt.doctorName}</span>
                    <span className="block text-[11px] text-slate-400">{apt.department}</span>
                  </td>
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 text-slate-700">
                    {apt.date}
                    <span className="block text-[11px] text-slate-400">{apt.slot}</span>
                  </td>
                  <td className="max-w-[200px] truncate px-4 py-3.5 text-slate-600">{apt.reason}</td>
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 font-bold text-navy">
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
                          className="rounded-lg bg-brand-tint px-2.5 py-1 text-[11px] font-bold text-brand hover:bg-brand hover:text-white"
                        >
                          Confirm
                        </button>
                      )}
                      {user?.role !== 'PATIENT' && apt.status === 'CONFIRMED' && (
                        <button
                          type="button"
                          onClick={() => navigate(`/dashboard/records?apt=${apt.id}`)}
                          className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 hover:bg-emerald-600 hover:text-white"
                        >
                          Prescribe
                        </button>
                      )}
                      {apt.status !== 'COMPLETED' && apt.status !== 'CANCELLED' && (
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(apt.id, 'CANCELLED')}
                          className="rounded-lg bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-600 hover:text-white"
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
                  <td colSpan={8} className="px-4 py-10 text-center text-slate-400">
                    No appointments found for the selected filter.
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
        subtitle="Confirms the appointment slot and prepares the consultation invoice."
      >
        <form onSubmit={handleBook} className="space-y-4">
          {user?.role !== 'PATIENT' && (
            <div>
              <label className="mb-1.5 block text-xs font-bold text-navy">Patient</label>
              <select
                className="hms-input"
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
            <label className="mb-1.5 block text-xs font-bold text-navy">Select Available Doctor</label>
            <select
              className="hms-input"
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
              <label className="mb-1.5 block text-xs font-bold text-navy">Date</label>
              <input
                type="date"
                className="hms-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-navy">Time Slot</label>
              <select className="hms-input" value={slot} onChange={(e) => setSlot(e.target.value)}>
                {(selectedDoctor?.slots || ['10:00']).map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-navy">Reason for Visit</label>
            <textarea
              rows={3}
              className="hms-input"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Briefly describe symptoms or follow-up reason..."
              required
            />
          </div>

          <div className="flex items-center justify-between rounded-[12px] border border-brand-border bg-brand-tint px-4 py-3 text-xs">
            <span className="font-bold text-navy">Consultation Fee</span>
            <span className="tabular-num text-base font-extrabold text-brand">
              ₹{selectedDoctor?.consultationFee ?? 0}
            </span>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button type="button" onClick={() => setOpen(false)} className="hms-btn-outline h-10">
              Cancel
            </button>
            <button type="submit" className="hms-btn-primary h-10">
              Confirm Booking
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
