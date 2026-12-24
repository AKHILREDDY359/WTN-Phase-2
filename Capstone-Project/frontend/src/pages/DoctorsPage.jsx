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
        <span className="overline-pill">Doctor Profiles &amp; Scheduling</span>
        <h1 className="gradient-text mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
          Doctors &amp; Availability
        </h1>
        <p className="mt-1 text-sm text-fg-2">
          Search specialists, view live consultation slots, and manage weekly schedules.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-3" />
          <input
            className="mc-input pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by doctor name, department, or specialty..."
          />
        </div>
        <select
          className="mc-input sm:w-52"
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
        >
          <option value="ALL">All Departments</option>
          {departments.map((d) => (
            <option key={d.id} value={d.name}>{d.name}</option>
          ))}
        </select>
      </div>

      {/* Doctor Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((doc) => (
          <article key={doc.id} className="mc-card mc-card-hover p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-fg">{doc.name}</h2>
                <p className="text-xs text-accent-soft">
                  {doc.specialization} · {doc.department}
                </p>
                <p className="mt-1 font-mono text-[11px] text-fg-3">
                  {doc.qualification} · {doc.experienceYears} yrs exp · Room {doc.room}
                </p>
              </div>
              <StatusBadge status={doc.available ? 'AVAILABLE' : 'UNAVAILABLE'} />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 border-y border-edge py-3 text-xs">
              <span className="inline-flex items-center gap-1 font-mono text-fg">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {doc.rating}
              </span>
              <span className="font-mono text-fg-2">
                Fee: <span className="font-semibold text-fg">₹{doc.consultationFee}</span>
              </span>
              <span className="font-mono text-[11px] text-fg-3">
                Days: {doc.days.join(', ')}
              </span>
            </div>

            <div className="mt-3.5">
              <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-3">
                <Clock className="h-3 w-3" /> Available Slots
              </p>
              <div className="flex flex-wrap gap-1.5">
                {doc.slots.map((slot) => (
                  <span
                    key={slot}
                    className="rounded-lg border border-edge bg-raised px-2.5 py-1 font-mono text-[11px] text-fg-2"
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
                className="liquid-btn rounded-full px-4 py-2 text-xs font-medium"
              >
                Book Appointment
              </button>

              {canManage && (
                <>
                  <button
                    type="button"
                    onClick={() => openScheduleModal(doc)}
                    className="ghost-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium"
                  >
                    <CalendarClock className="h-3.5 w-3.5" />
                    Edit Schedule
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleDoctorAvailability(doc.id)}
                    className="ghost-btn rounded-full px-3.5 py-2 text-xs font-medium"
                  >
                    {doc.available ? 'Set Unavailable' : 'Set Available'}
                  </button>
                </>
              )}
            </div>
          </article>
        ))}

        {filtered.length === 0 && (
          <div className="mc-card col-span-full p-10 text-center text-sm text-fg-3">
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
            <p className="mb-2 text-xs font-medium text-fg-2">Consultation Days</p>
            <div className="flex flex-wrap gap-2">
              {ALL_DAYS.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleItem(editDays, setEditDays, day)}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
                    editDays.includes(day)
                      ? 'border-accent-soft/50 bg-accent-mid/20 text-fg'
                      : 'border-edge bg-raised text-fg-3'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-fg-2">Time Slots</p>
            <div className="flex flex-wrap gap-2">
              {ALL_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => toggleItem(editSlots, setEditSlots, slot)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                    editSlots.includes(slot)
                      ? 'border-accent-soft/50 bg-accent-mid/20 text-fg'
                      : 'border-edge bg-raised text-fg-3'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditingDoc(null)}
              className="ghost-btn rounded-full px-4 py-2 text-xs"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={saveSchedule}
              className="liquid-btn rounded-full px-5 py-2 text-xs font-medium"
            >
              Save Schedule
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
