import {
  ArrowRight,
  CalendarCheck,
  CreditCard,
  FileText,
  Stethoscope,
} from 'lucide-react';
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
    },
    {
      label: 'Available Doctors',
      value: `${availableDoctors}/${doctors.length}`,
      sub: 'Across 6 departments',
      icon: Stethoscope,
    },
    {
      label: 'Medical Records',
      value: myRecords.length,
      sub: 'EMR & digital Rx',
      icon: FileText,
    },
    {
      label: 'Pending Balance',
      value: `₹${pendingAmount.toLocaleString('en-IN')}`,
      sub: pendingAmount === 0 ? 'All invoices settled' : 'Ready for online payment',
      icon: CreditCard,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="overline-pill">{user?.role} Workspace</span>
          <h1 className="gradient-text mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
            Welcome back, {user?.name}
          </h1>
          <p className="mt-1 text-sm text-fg-2">
            Real-time overview of appointments, clinical records, and event activity.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/dashboard/appointments"
            className="liquid-btn inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-medium"
          >
            {user?.role === 'DOCTOR' ? 'View Schedule' : 'Book Appointment'}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/dashboard/doctors"
            className="ghost-btn inline-flex h-10 items-center rounded-full px-4 text-xs font-medium"
          >
            Find Doctors
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map(({ label, value, sub, icon: Icon }) => (
          <div key={label} className="mc-card mc-card-hover p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-fg-2">{label}</span>
              <Icon className="h-4 w-4 text-accent-soft" />
            </div>
            <p className="mt-3 font-mono text-2xl font-semibold text-fg">{value}</p>
            <p className="mt-1 font-mono text-[10px] text-emerald-400">{sub}</p>
          </div>
        ))}
      </div>

      {/* Main Two-Column Grid */}
      <div className="grid gap-5 lg:grid-cols-[1.75fr_1fr]">
        {/* Recent Appointments */}
        <section className="mc-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-edge px-5 py-4">
            <h2 className="text-sm font-semibold text-fg">Recent Appointments</h2>
            <Link to="/dashboard/appointments" className="text-xs text-accent-soft hover:underline">
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-edge bg-raised/40 font-mono text-[10px] uppercase tracking-wider text-fg-3">
                  <th className="whitespace-nowrap px-4 py-3">ID</th>
                  <th className="whitespace-nowrap px-4 py-3">Patient</th>
                  <th className="whitespace-nowrap px-4 py-3">Doctor</th>
                  <th className="whitespace-nowrap px-4 py-3">Schedule</th>
                  <th className="whitespace-nowrap px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-edge">
                {myAppointments.slice(0, 5).map((apt) => (
                  <tr key={apt.id} className="transition hover:bg-raised/35">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-accent-soft">{apt.id}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-fg">{apt.patientName}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-fg-2">
                      {apt.doctorName}
                      <span className="block text-[11px] text-fg-3">{apt.department}</span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-fg-2">
                      {apt.date}
                      <span className="block text-[10px] text-fg-3">{apt.slot}</span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <StatusBadge status={apt.status} />
                    </td>
                  </tr>
                ))}
                {myAppointments.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-fg-3">
                      No appointments yet. Click &ldquo;Book Appointment&rdquo; to schedule one.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Live Kafka Activity */}
        <section className="mc-card flex flex-col">
          <div className="flex items-center justify-between border-b border-edge px-5 py-4">
            <h2 className="text-sm font-semibold text-fg">Kafka Event Stream</h2>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> LIVE
            </span>
          </div>
          <div className="flex-1 space-y-3 p-5">
            {notifications.slice(0, 5).map((evt) => (
              <div key={evt.id} className="rounded-xl border border-edge bg-raised/50 p-3">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                  <span className="truncate text-accent-soft">{evt.topic}</span>
                  <span className="shrink-0 text-fg-3">{evt.timestamp}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-fg-2">{evt.message}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
