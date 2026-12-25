import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useHospitalData } from '../context/HospitalDataContext';

export function DepartmentsPage() {
  const { user } = useAuth();
  const { departments, addDepartment } = useHospitalData();

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    wing: 'Block A · Floor 4',
    headDoctor: '',
    doctorsCount: 4,
    activeBeds: 12,
    description: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    addDepartment(form);
    setForm({
      name: '',
      wing: 'Block A · Floor 4',
      headDoctor: '',
      doctorsCount: 4,
      activeBeds: 12,
      description: '',
    });
    setOpen(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-ink pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="lbl text-cobalt">FOLIO 02 / HOSPITAL WINGS</span>
          <h1 className="mt-2 font-sans text-3xl font-semibold tracking-[-0.02em] text-cobalt sm:text-4xl">
            Departments
          </h1>
          <p className="mt-1 font-serif text-base italic text-muted">
            Clinical specialties, department heads, active doctors, and ward bed capacity.
          </p>
        </div>

        {user?.role === 'ADMIN' && (
          <button type="button" onClick={() => setOpen(true)} className="cobalt-btn h-10 px-5">
            <Plus className="h-3.5 w-3.5" />
            Add Department
          </button>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {departments.map((dept) => (
          <article key={dept.id} className="paper-card paper-card-hover flex flex-col p-6">
            <div className="flex items-center justify-between border-b border-ink/15 pb-3">
              <span className="lbl text-cobalt">{dept.id}</span>
              <StatusBadge status={dept.status} />
            </div>

            <h2 className="mt-4 font-sans text-xl font-semibold tracking-tight text-ink">
              {dept.name}
            </h2>
            <p className="lbl mt-1 text-muted" style={{ fontSize: '9.5px' }}>
              {dept.wing}
            </p>
            <p className="mt-3 flex-1 font-serif text-[14px] leading-relaxed text-ink/85">
              {dept.description}
            </p>

            <div className="mt-5 border-t border-ink/15 pt-3.5 text-xs">
              <p className="text-muted">
                Head: <span className="font-medium text-ink">{dept.headDoctor || 'TBD'}</span>
              </p>
              <div className="tabular-num mt-2 flex items-center justify-between font-sans text-[11px] font-semibold uppercase tracking-wider text-ink">
                <span>{dept.doctorsCount} DOCTORS</span>
                <span className="text-cobalt">{dept.activeBeds} BEDS</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add New Department"
        subtitle="Create a hospital department wing (Admin access)."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="lbl mb-1.5 block text-ink">Department Name *</label>
            <input
              className="paper-input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Oncology"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="lbl mb-1.5 block text-ink">Wing / Floor</label>
              <input
                className="paper-input"
                value={form.wing}
                onChange={(e) => setForm({ ...form, wing: e.target.value })}
              />
            </div>
            <div>
              <label className="lbl mb-1.5 block text-ink">Head Doctor</label>
              <input
                className="paper-input"
                value={form.headDoctor}
                onChange={(e) => setForm({ ...form, headDoctor: e.target.value })}
                placeholder="Dr. ..."
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="lbl mb-1.5 block text-ink">Doctors Count</label>
              <input
                type="number"
                min="1"
                className="paper-input"
                value={form.doctorsCount}
                onChange={(e) => setForm({ ...form, doctorsCount: e.target.value })}
              />
            </div>
            <div>
              <label className="lbl mb-1.5 block text-ink">Active Beds</label>
              <input
                type="number"
                min="1"
                className="paper-input"
                value={form.activeBeds}
                onChange={(e) => setForm({ ...form, activeBeds: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="lbl mb-1.5 block text-ink">Description</label>
            <textarea
              rows={3}
              className="paper-input"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Key clinical services offered..."
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="ink-btn h-10 px-4">
              Cancel
            </button>
            <button type="submit" className="cobalt-btn h-10 px-5">
              Create Department
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
