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
        <span className="overline-pill">Patient Directory</span>
        <h1 className="gradient-text mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
          Registered Patients
        </h1>
        <p className="mt-1 text-sm text-fg-2">
          Search registered patient profiles and jump straight into their care timeline.
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-3" />
        <input
          className="mc-input pl-10"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, patient ID, or email..."
        />
      </div>

      <section className="mc-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-edge bg-raised/40 font-mono text-[10px] uppercase tracking-wider text-fg-3">
                <th className="px-5 py-3">Patient ID</th>
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Age / Gender</th>
                <th className="px-5 py-3">Blood Group</th>
                <th className="px-5 py-3">Allergies</th>
                <th className="px-5 py-3">Last Visit</th>
                <th className="px-5 py-3">History</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-edge">
              {filtered.map((p) => (
                <tr key={p.id} className="transition hover:bg-raised/35">
                  <td className="px-5 py-3.5 font-mono text-accent-soft">{p.id}</td>
                  <td className="px-5 py-3.5">
                    <span className="font-medium text-fg">{p.name}</span>
                    <span className="block text-[11px] text-fg-3">{p.email}</span>
                  </td>
                  <td className="px-5 py-3.5 text-fg-2">
                    {p.age} · {p.gender}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-fg">{p.bloodGroup}</td>
                  <td className="px-5 py-3.5 text-fg-2">{p.allergies}</td>
                  <td className="px-5 py-3.5 font-mono text-fg-3">{p.lastVisit}</td>
                  <td className="px-5 py-3.5">
                    <Link
                      to={`/dashboard/history?patient=${p.id}`}
                      className="ghost-btn inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px]"
                    >
                      <History className="h-3 w-3 text-accent-soft" />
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
