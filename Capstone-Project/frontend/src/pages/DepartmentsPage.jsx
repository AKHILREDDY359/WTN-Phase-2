import { BedDouble, Building2, Plus, Stethoscope } from 'lucide-react';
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
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="overline-pill">Department Management</span>
          <h1 className="gradient-text mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
            Hospital Departments
          </h1>
          <p className="mt-1 text-sm text-fg-2">
            Specialty wings, assigned department heads, doctor strength, and bed capacity.
          </p>
        </div>

        {user?.role === 'ADMIN' && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="liquid-btn inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-medium"
          >
            <Plus className="h-4 w-4" />
            Add Department
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {departments.map((dept) => (
          <article key={dept.id} className="mc-card mc-card-hover flex flex-col p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent-soft/25 bg-accent-mid/10 text-accent-soft">
                <Building2 className="h-5 w-5" />
              </div>
              <StatusBadge status={dept.status} />
            </div>

            <h2 className="mt-4 text-base font-semibold text-fg">{dept.name}</h2>
            <p className="font-mono text-[11px] text-fg-3">
              {dept.id} · {dept.wing}
            </p>
            <p className="mt-2.5 flex-1 text-xs leading-relaxed text-fg-2">{dept.description}</p>

            <div className="mt-4 border-t border-edge pt-3.5 text-xs">
              <p className="text-fg-2">
                Head: <span className="font-medium text-fg">{dept.headDoctor || 'TBD'}</span>
              </p>
              <div className="mt-2.5 flex items-center gap-4 font-mono text-[11px] text-fg-3">
                <span className="inline-flex items-center gap-1.5">
                  <Stethoscope className="h-3.5 w-3.5 text-accent-soft" /> {dept.doctorsCount} doctors
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble className="h-3.5 w-3.5 text-emerald-400" /> {dept.activeBeds} beds
                </span>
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
            <label className="mb-1.5 block text-xs font-medium text-fg-2">Department Name *</label>
            <input
              className="mc-input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Oncology"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-fg-2">Wing / Floor</label>
              <input
                className="mc-input"
                value={form.wing}
                onChange={(e) => setForm({ ...form, wing: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-fg-2">Head Doctor</label>
              <input
                className="mc-input"
                value={form.headDoctor}
                onChange={(e) => setForm({ ...form, headDoctor: e.target.value })}
                placeholder="Dr. ..."
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-fg-2">Doctors Count</label>
              <input
                type="number"
                min="1"
                className="mc-input"
                value={form.doctorsCount}
                onChange={(e) => setForm({ ...form, doctorsCount: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-fg-2">Active Beds</label>
              <input
                type="number"
                min="1"
                className="mc-input"
                value={form.activeBeds}
                onChange={(e) => setForm({ ...form, activeBeds: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-fg-2">Description</label>
            <textarea
              rows={3}
              className="mc-input"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Key clinical services offered..."
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="ghost-btn rounded-full px-4 py-2 text-xs">
              Cancel
            </button>
            <button type="submit" className="liquid-btn rounded-full px-5 py-2 text-xs font-medium">
              Create Department
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
