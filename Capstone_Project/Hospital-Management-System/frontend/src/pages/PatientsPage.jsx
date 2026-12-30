import { History, Search } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useHospitalData } from '../context/HospitalDataContext';

export function PatientsPage() {
  const { patients } = useHospitalData();
  const [search, setSearch] = useState('');

  const filtered = patients.filter((p) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.email.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div>
        <span className="hms-eyebrow text-brand">PATIENT DIRECTORY</span>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
          Registered Patients
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Search registered patient profiles and jump straight into their care timeline.
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          className="hms-input pl-10"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, patient ID, or email..."
        />
      </div>

      <section className="hms-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500">
                <th className="whitespace-nowrap px-4 py-3">Patient ID</th>
                <th className="whitespace-nowrap px-4 py-3">Name</th>
                <th className="whitespace-nowrap px-4 py-3">Age / Gender</th>
                <th className="whitespace-nowrap px-4 py-3">Blood Group</th>
                <th className="whitespace-nowrap px-4 py-3">Allergies</th>
                <th className="whitespace-nowrap px-4 py-3">Last Visit</th>
                <th className="whitespace-nowrap px-4 py-3">History</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => (
                <tr key={p.id} className="transition hover:bg-brand-tint/40">
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 font-extrabold text-brand">
                    {p.id}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span className="font-bold text-navy">{p.name}</span>
                    <span className="block text-[11px] text-slate-400">{p.email}</span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
                    {p.age} · {p.gender}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-bold text-navy">
                    {p.bloodGroup}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">{p.allergies}</td>
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 text-slate-500">
                    {p.lastVisit}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <Link
                      to={`/dashboard/history?patient=${p.id}`}
                      className="hms-btn-outline h-8 px-3 text-[11px]"
                    >
                      <History className="h-3.5 w-3.5" />
                      Timeline
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
