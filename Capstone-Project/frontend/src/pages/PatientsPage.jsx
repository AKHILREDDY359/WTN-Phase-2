import { Search } from 'lucide-react';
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
    <div className="space-y-8">
      <div className="border-b border-ink pb-6">
        <span className="lbl text-cobalt">FOLIO 08 / PATIENT REGISTRY</span>
        <h1 className="mt-2 font-sans text-3xl font-semibold tracking-[-0.02em] text-cobalt sm:text-4xl">
          Registered Patients
        </h1>
        <p className="mt-1 font-serif text-base italic text-muted">
          Search patient files and jump directly to their chronological care timeline.
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          className="paper-input pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, patient ID, or email..."
        />
      </div>

      <section className="paper-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-ink/15 bg-cream/60 lbl text-muted" style={{ fontSize: '9px' }}>
                <th className="whitespace-nowrap px-4 py-3">Patient ID</th>
                <th className="whitespace-nowrap px-4 py-3">Name</th>
                <th className="whitespace-nowrap px-4 py-3">Age / Gender</th>
                <th className="whitespace-nowrap px-4 py-3">Blood</th>
                <th className="whitespace-nowrap px-4 py-3">Allergies</th>
                <th className="whitespace-nowrap px-4 py-3">Last Visit</th>
                <th className="whitespace-nowrap px-4 py-3">Archive</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {filtered.map((p) => (
                <tr key={p.id} className="transition hover:bg-cream/50">
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 font-semibold text-cobalt">
                    {p.id}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span className="font-medium text-ink">{p.name}</span>
                    <span className="block font-serif text-xs italic text-muted">{p.email}</span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-ink">
                    {p.age} · {p.gender}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-ink">
                    {p.bloodGroup}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-ink/80">{p.allergies}</td>
                  <td className="tabular-num whitespace-nowrap px-4 py-3.5 text-muted">
                    {p.lastVisit}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <Link
                      to={`/dashboard/history?patient=${p.id}`}
                      className="box-lbl lbl text-ink"
                      style={{ fontSize: '9px' }}
                    >
                      TIMELINE &rarr;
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
