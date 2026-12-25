import { CalendarClock, Clock, Search, Star } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useHospitalData } from '../context/HospitalDataContext';

const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const ALL_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'];

export function DoctorsPage() {
  const { user } = useAuth();
  const { doctors, departments, toggleDoctorAvailability, updateDoctorSlots } = useHospitalData();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [editingDoc, setEditingDoc] = useState(null);
  const [editDays, setEditDays] = useState([]);
  const [editSlots, setEditSlots] = useState([]);

  const canManage = user?.role === 'ADMIN' || user?.role === 'DOCTOR';

  const filtered = doctors.filter((doc) => {
    const matchesDept = selectedDept === 'ALL' || doc.department === selectedDept;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      doc.name.toLowerCase().includes(q) ||
      doc.department.toLowerCase().includes(q) ||
      doc.specialization.toLowerCase().includes(q);
    return matchesDept && matchesQuery;
  });

  const openScheduleModal = (doc) => {
    setEditingDoc(doc);
    setEditDays([...doc.days]);
    setEditSlots([...doc.slots]);
  };

  const toggleItem = (list, setList, value) => {
    setList(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const saveSchedule = () => {
    if (!editingDoc) return;
    updateDoctorSlots(editingDoc.id, editDays, editSlots.sort());
    setEditingDoc(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="hms-eyebrow text-brand">DOCTOR PROFILES &amp; SCHEDULING</span>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
          Doctors &amp; Availability
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Search specialists, view live consultation slots, and manage weekly schedules.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            className="hms-input pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by doctor name, department, or specialty..."
          />
        </div>
        <select
          className="hms-input sm:w-56"
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
        >
          <option value="ALL">All Departments</option>
          {departments.map((d) => (
            <option key={d.id} value={d.name}>{d.name}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((doc) => (
          <article key={doc.id} className="hms-card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-navy">{doc.name}</h2>
                <p className="text-xs font-bold text-brand">
                  {doc.specialization} · {doc.department}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {doc.qualification} · {doc.experienceYears} yrs exp · Room {doc.room}
                </p>
              </div>
              <StatusBadge status={doc.available ? 'AVAILABLE' : 'UNAVAILABLE'} />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 border-y border-slate-100 py-3 text-xs font-bold">
              <span className="inline-flex items-center gap-1 text-navy">
                <Star className="h-3.5 w-3.5 fill-star text-star" /> {doc.rating}
              </span>
              <span className="text-slate-500">
                Fee: <span className="text-navy">₹{doc.consultationFee}</span>
              </span>
              <span className="text-slate-500">Days: {doc.days.join(', ')}</span>
            </div>

            <div className="mt-3.5">
              <p className="mb-2 flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-400">
                <Clock className="h-3 w-3" /> Available Slots
              </p>
              <div className="flex flex-wrap gap-1.5">
                {doc.slots.map((slot) => (
                  <span
                    key={slot}
                    className="tabular-num rounded-[8px] border border-brand-border bg-brand-tint px-2.5 py-1 text-[11px] font-bold text-navy"
                  >
                    {slot}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={!doc.available}
                onClick={() => navigate(`/dashboard/appointments?doctor=${doc.id}`)}
                className="hms-btn-primary h-9 px-4 text-xs"
              >
                Book Appointment
              </button>

              {canManage && (
                <>
                  <button
                    type="button"
                    onClick={() => openScheduleModal(doc)}
                    className="hms-btn-outline h-9 px-3.5 text-xs"
                  >
                    <CalendarClock className="h-3.5 w-3.5" />
                    Edit Schedule
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleDoctorAvailability(doc.id)}
                    className="hms-btn-outline h-9 px-3.5 text-xs"
                  >
                    {doc.available ? 'Set Unavailable' : 'Set Available'}
                  </button>
                </>
              )}
            </div>
          </article>
        ))}

        {filtered.length === 0 && (
          <div className="hms-card col-span-full p-10 text-center text-sm text-slate-400">
            No doctors match your current filter.
          </div>
        )}
      </div>

      <Modal
        open={Boolean(editingDoc)}
        onClose={() => setEditingDoc(null)}
        title={`Edit Schedule — ${editingDoc?.name || ''}`}
        subtitle="Update active consultation days and available time slots."
      >
        <div className="space-y-5">
          <div>
            <p className="mb-2 text-xs font-bold text-navy">Consultation Days</p>
            <div className="flex flex-wrap gap-2">
              {ALL_DAYS.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleItem(editDays, setEditDays, day)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                    editDays.includes(day)
                      ? 'border-brand bg-brand text-white'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-bold text-navy">Time Slots</p>
            <div className="flex flex-wrap gap-2">
              {ALL_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => toggleItem(editSlots, setEditSlots, slot)}
                  className={`tabular-num rounded-[8px] border px-3 py-1.5 text-xs font-bold transition ${
                    editSlots.includes(slot)
                      ? 'border-brand bg-brand text-white'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setEditingDoc(null)} className="hms-btn-outline h-10">
              Cancel
            </button>
            <button type="button" onClick={saveSchedule} className="hms-btn-primary h-10">
              Save Schedule
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
