import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { StatusBadge } from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { useHospitalData } from '../context/HospitalDataContext';

export function DashboardHome() {
  const { user } = useAuth();
  const { doctors, appointments, records, invoices, notifications } = useHospitalData();

  const myAppointments =
    user?.role === 'PATIENT'
      ? appointments.filter((a) => a.patientId === user.id || a.patientName === user.name)
      : user?.role === 'DOCTOR'
      ? appointments.filter((a) => a.doctorId === user.id)
      : appointments;

  const myRecords =
    user?.role === 'PATIENT'
      ? records.filter((r) => r.patientId === user.id || r.patientName === user.name)
      : records;

  const myInvoices =
    user?.role === 'PATIENT'
      ? invoices.filter((i) => i.patientId === user.id || i.patientName === user.name)
      : invoices;

  const pendingAmount = myInvoices
    .filter((i) => i.status === 'PENDING')
    .reduce((sum, i) => sum + i.total, 0);

  const availableDoctors = doctors.filter((d) => d.available).length;

  const kpis = [
    {
      code: '01',
      label: user?.role === 'PATIENT' ? 'My Appointments' : 'Total Appointments',
      value: myAppointments.length,
      sub: `${myAppointments.filter((a) => a.status === 'CONFIRMED').length} confirmed`,
    },
    {
      code: '02',
      label: 'Available Doctors',
      value: `${availableDoctors}/${doctors.length}`,
      sub: 'Across 6 departments',
    },
    {
      code: '03',
      label: 'Medical Records',
      value: myRecords.length,
      sub: 'EMR & digital Rx',
    },
    {
      code: '04',
      label: 'Pending Balance',
      value: `₹${pendingAmount.toLocaleString('en-IN')}`,
      sub: pendingAmount === 0 ? 'All invoices settled' : 'Ready for settlement',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-ink pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="lbl text-cobalt">{user?.role} WORKSPACE / FOLIO 01</span>
          <h1 className="mt-2 font-sans text-3xl font-semibold tracking-[-0.02em] text-cobalt sm:text-4xl">
            {user?.name}
          </h1>
          <p className="mt-1 font-serif text-base italic text-muted">
            Overview of active consultations, clinical charts, and real-time Kafka events.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link to="/dashboard/appointments" className="cobalt-btn h-10 px-5">
            {user?.role === 'DOCTOR' ? 'View Schedule' : 'Book Appointment'}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link to="/dashboard/doctors" className="ink-btn h-10 px-4">
            Find Doctors
          </Link>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map(({ code, label, value, sub }) => (
          <div key={label} className="paper-card paper-card-hover p-5">
            <div className="flex items-center justify-between">
              <span className="lbl text-muted" style={{ fontSize: '9.5px' }}>{label}</span>
              <span className="lbl text-cobalt" style={{ fontSize: '9px' }}>{code}</span>
            </div>
            <p className="tabular-num mt-3 font-sans text-3xl font-semibold tracking-tight text-ink">
              {value}
            </p>
            <p className="mt-1.5 font-serif text-xs italic text-sage">{sub}</p>
          </div>
        ))}
      </div>

      {/* Appointments + Event Stream */}
      <div className="grid gap-6 lg:grid-cols-[1.65fr_1fr]">
        <section className="paper-card">
          <div className="flex items-center justify-between border-b border-ink/20 px-5 py-4">
            <h2 className="lbl text-ink">RECENT APPOINTMENTS</h2>
            <Link to="/dashboard/appointments" className="lbl text-cobalt hover:underline">
              VIEW ALL &rarr;
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-ink/15 bg-cream/60 lbl text-muted" style={{ fontSize: '9px' }}>
                  <th className="whitespace-nowrap px-4 py-3">ID</th>
                  <th className="whitespace-nowrap px-4 py-3">Patient</th>
                  <th className="whitespace-nowrap px-4 py-3">Doctor</th>
                  <th className="whitespace-nowrap px-4 py-3">Schedule</th>
                  <th className="whitespace-nowrap px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {myAppointments.slice(0, 5).map((apt) => (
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
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <StatusBadge status={apt.status} />
                    </td>
                  </tr>
                ))}
                {myAppointments.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center font-serif italic text-muted">
                      No appointments scheduled yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="paper-card flex flex-col">
          <div className="flex items-center justify-between border-b border-ink/20 px-5 py-4">
            <h2 className="lbl text-ink">KAFKA EVENT LOG</h2>
            <span className="lbl text-sage" style={{ fontSize: '9px' }}>● LIVE</span>
          </div>
          <div className="divide-y divide-ink/10 px-5">
            {notifications.slice(0, 5).map((evt) => (
              <div key={evt.id} className="py-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="lbl truncate text-cobalt" style={{ fontSize: '9px' }}>
                    {evt.topic}
                  </span>
                  <span className="shrink-0 text-[10px] text-muted">{evt.timestamp}</span>
                </div>
                <p className="mt-1 font-serif text-[13px] leading-snug text-ink">{evt.message}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
