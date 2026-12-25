import { Search } from 'lucide-react';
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
    <div className="space-y-8">
      <div className="border-b border-ink pb-6">
        <span className="lbl text-cobalt">FOLIO 03 / PROFILES &amp; SCHEDULING</span>
        <h1 className="mt-2 font-sans text-3xl font-semibold tracking-[-0.02em] text-cobalt sm:text-4xl">
          Doctors &amp; Availability
        </h1>
        <p className="mt-1 font-serif text-base italic text-muted">
          Search specialists by department, inspect consultation slots, and update weekly schedules.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            className="paper-input pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by doctor name, department, or specialty..."
          />
        </div>
        <select
          className="paper-input sm:w-56"
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
        >
          <option value="ALL">All Departments</option>
          {departments.map((d) => (
            <option key={d.id} value={d.name}>{d.name}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((doc) => (
          <article key={doc.id} className="paper-card paper-card-hover p-6">
            <div className="flex items-start justify-between gap-3 border-b border-ink/15 pb-4">
              <div>
                <h2 className="font-sans text-xl font-semibold text-ink">{doc.name}</h2>
                <p className="mt-0.5 font-serif text-sm italic text-cobalt">
                  {doc.specialization} — {doc.department}
                </p>
                <p className="lbl mt-2 text-muted" style={{ fontSize: '9px' }}>
                  {doc.qualification} · {doc.experienceYears} YRS · ROOM {doc.room}
                </p>
              </div>
              <StatusBadge status={doc.available ? 'AVAILABLE' : 'UNAVAILABLE'} />
            </div>

            <div className="tabular-num flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 py-3 text-xs">
              <span className="font-semibold text-ink">FEE ₹{doc.consultationFee}</span>
              <span className="text-muted">RATING {doc.rating} / 5.0</span>
              <span className="lbl text-ink" style={{ fontSize: '9px' }}>{doc.days.join(' · ')}</span>
            </div>

            <div className="mt-4">
              <p className="lbl mb-2 text-muted" style={{ fontSize: '9px' }}>
                AVAILABLE SLOTS
              </p>
              <div className="flex flex-wrap gap-1.5">
                {doc.slots.map((slot) => (
                  <span
                    key={slot}
                    className="tabular-num border border-ink/30 bg-paper px-2.5 py-1 text-[11px] font-medium text-ink"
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
                className="cobalt-btn h-9 px-4"
              >
                Book Slot
              </button>

              {canManage && (
                <>
                  <button
                    type="button"
                    onClick={() => openScheduleModal(doc)}
                    className="cobalt-outline-btn h-9 px-3.5"
                  >
                    Edit Schedule
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleDoctorAvailability(doc.id)}
                    className="ink-btn h-9 px-3.5"
                  >
                    {doc.available ? 'Mark Away' : 'Mark Available'}
                  </button>
                </>
              )}
            </div>
          </article>
        ))}

        {filtered.length === 0 && (
          <div className="paper-card col-span-full p-12 text-center font-serif italic text-muted">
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
            <p className="lbl mb-2 text-ink">Consultation Days</p>
            <div className="flex flex-wrap gap-2">
              {ALL_DAYS.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleItem(editDays, setEditDays, day)}
                  className={`border px-3.5 py-1.5 lbl transition ${
                    editDays.includes(day)
                      ? 'border-cobalt bg-cobalt text-sheet'
                      : 'border-ink/30 bg-paper text-ink'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="lbl mb-2 text-ink">Time Slots</p>
            <div className="flex flex-wrap gap-2">
              {ALL_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => toggleItem(editSlots, setEditSlots, slot)}
                  className={`tabular-num border px-3 py-1.5 text-xs font-semibold transition ${
                    editSlots.includes(slot)
                      ? 'border-cobalt bg-cobalt text-sheet'
                      : 'border-ink/30 bg-paper text-ink'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setEditingDoc(null)} className="ink-btn h-10 px-4">
              Cancel
            </button>
            <button type="button" onClick={saveSchedule} className="cobalt-btn h-10 px-5">
              Save Schedule
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
