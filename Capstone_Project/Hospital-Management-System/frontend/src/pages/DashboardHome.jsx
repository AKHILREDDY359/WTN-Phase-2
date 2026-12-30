import { ArrowRight, CalendarCheck, CreditCard, FileText, Stethoscope } from 'lucide-react';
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
      label: user?.role === 'PATIENT' ? 'My Appointments' : 'Total Appointments',
      value: myAppointments.length,
      sub: `${myAppointments.filter((a) => a.status === 'CONFIRMED').length} confirmed`,
      icon: CalendarCheck,
      tint: 'bg-brand-tint text-brand',
    },
    {
      label: 'Available Doctors',
      value: `${availableDoctors}/${doctors.length}`,
      sub: 'Across 6 departments',
      icon: Stethoscope,
      tint: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Medical Records',
      value: myRecords.length,
      sub: 'EMR & digital Rx',
      icon: FileText,
      tint: 'bg-indigo-50 text-indigo-700',
    },
    {
      label: 'Pending Balance',
      value: `₹${pendingAmount.toLocaleString('en-IN')}`,
      sub: pendingAmount === 0 ? 'All invoices settled' : 'Ready for online payment',
      icon: CreditCard,
      tint: 'bg-amber-50 text-amber-700',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="hms-eyebrow text-brand">{user?.role} WORKSPACE</span>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Welcome back, {user?.name}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Real-time overview of appointments, clinical records, and hospital events.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <Link to="/dashboard/appointments" className="hms-btn-primary h-[42px] whitespace-nowrap">
            {user?.role === 'DOCTOR' ? 'View Schedule' : 'Book Appointment'}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/dashboard/doctors" className="hms-btn-outline h-[42px] whitespace-nowrap">
            Find Doctors
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map(({ label, value, sub, icon: Icon, tint }) => (
          <div key={label} className="hms-card p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">{label}</span>
              <span className={`inline-flex h-9 w-9 items-center justify-center rounded-[10px] ${tint}`}>
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="tabular-num mt-3 text-2xl font-extrabold text-navy">{value}</p>
            <p className="mt-1 text-xs font-semibold text-emerald-700">{sub}</p>
          </div>
        ))}
      </div>

      {/* Appointments + Event Stream */}
      <div className="grid gap-5 xl:grid-cols-[1.8fr_1fr]">
        <section className="hms-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="text-sm font-extrabold text-navy">Recent Appointments</h2>
            <Link to="/dashboard/appointments" className="text-xs font-bold text-brand hover:underline">
              View all &rarr;
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="whitespace-nowrap px-3.5 py-3">ID</th>
                  <th className="whitespace-nowrap px-3.5 py-3">Patient</th>
                  <th className="whitespace-nowrap px-3.5 py-3">Doctor</th>
                  <th className="whitespace-nowrap px-3.5 py-3">Schedule</th>
                  <th className="whitespace-nowrap px-3.5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {myAppointments.slice(0, 5).map((apt) => (
                  <tr key={apt.id} className="transition hover:bg-brand-tint/40">
                    <td className="tabular-num whitespace-nowrap px-3.5 py-3 font-extrabold text-brand">
                      {apt.id}
                    </td>
                    <td className="whitespace-nowrap px-3.5 py-3 font-bold text-navy">
                      {apt.patientName}
                    </td>
                    <td className="whitespace-nowrap px-3.5 py-3 text-slate-700">
                      <span className="font-semibold">{apt.doctorName}</span>
                      <span className="block text-[11px] text-slate-400">{apt.department}</span>
                    </td>
                    <td className="tabular-num whitespace-nowrap px-3.5 py-3 text-slate-700">
                      {apt.date}
                      <span className="block text-[11px] text-slate-400">{apt.slot}</span>
                    </td>
                    <td className="whitespace-nowrap px-3.5 py-3">
                      <StatusBadge status={apt.status} />
                    </td>
                  </tr>
                ))}
                {myAppointments.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-slate-400">
                      No appointments yet. Click &ldquo;Book Appointment&rdquo; to get started.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="hms-card flex flex-col">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="text-sm font-extrabold text-navy">Recent Activity</h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> LIVE
            </span>
          </div>
          <div className="space-y-2.5 p-4">
            {notifications.slice(0, 5).map((evt) => (
              <div key={evt.id} className="rounded-[12px] border border-slate-100 bg-slate-50/80 p-3">
                <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold">
                  <span className="truncate text-brand">{evt.topic}</span>
                  <span className="shrink-0 text-slate-400">{evt.timestamp}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{evt.message}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
