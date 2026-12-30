import {
  Bell,
  Building2,
  CalendarCheck,
  CreditCard,
  FileText,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  Stethoscope,
  Users,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';
import { useAuth } from '../context/AuthContext';
import { useHospitalData } from '../context/HospitalDataContext';

export function ConsoleLayout() {
  const { user, authMode, logout } = useAuth();
  const { notifications } = useHospitalData();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const navItems = [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/dashboard/departments', label: 'Departments', icon: Building2 },
    { to: '/dashboard/doctors', label: 'Doctors & Slots', icon: Stethoscope },
    { to: '/dashboard/appointments', label: 'Appointments', icon: CalendarCheck },
    { to: '/dashboard/records', label: 'EMR & Prescriptions', icon: FileText },
    { to: '/dashboard/billing', label: 'Billing & Payments', icon: CreditCard },
    { to: '/dashboard/history', label: 'Patient History', icon: History },
    ...(user?.role !== 'PATIENT'
      ? [{ to: '/dashboard/patients', label: 'Patients', icon: Users }]
      : []),
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-brand-tint text-slate-900">
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy-deep/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Primary #123B5D Clinical Blue Sidebar */}
      <aside
        className={`no-print fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-navy text-white transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-[68px] items-center justify-between border-b border-white/10 px-5">
          <Link to="/" onClick={() => setMobileOpen(false)}>
            <Logo size={30} dark />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="text-brand-muted lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p className="mb-2 px-3 text-[10px] font-extrabold uppercase tracking-wider text-white/50">
            Hospital Modules
          </p>
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-[11px] px-3.5 py-2.5 text-[13.5px] font-bold transition ${
                  isActive
                    ? 'bg-brand-accent text-white shadow-sm'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="mb-3 rounded-[12px] border border-white/15 bg-white/10 p-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-muted">
                {user?.role}
              </span>
              <span className="text-[10px] font-bold text-[#6EE7B7]">
                ● {authMode === 'live' ? 'ONLINE' : 'ACTIVE'}
              </span>
            </div>
            <p className="mt-1 truncate text-sm font-extrabold text-white">{user?.name}</p>
            <p className="truncate text-[11px] font-semibold text-white/65">{user?.id}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-[10px] border border-white/20 bg-white/5 text-xs font-bold text-white transition hover:bg-white/15"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur-sm sm:px-7">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-navy lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="hidden text-xs font-bold text-slate-500 sm:inline">
              MedCore Hospital Management Portal
            </span>
          </div>

          <div className="relative flex items-center gap-2.5">
            <Link to="/" className="hms-btn-outline h-9 px-3.5 text-xs">
              Home Page
            </Link>

            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-brand-border bg-brand-tint px-3 text-xs font-bold text-brand transition hover:bg-brand hover:text-white"
              aria-label="Notifications"
            >
              <Bell className="h-3.5 w-3.5" />
              <span>{notifications.length}</span>
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-12 z-50 w-80 rounded-[16px] border border-slate-200 bg-white p-4 shadow-card-lg">
                <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-navy">
                    Recent Notifications
                  </span>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    className="text-xs font-bold text-brand hover:underline"
                  >
                    Close
                  </button>
                </div>
                <div className="max-h-72 space-y-2.5 overflow-y-auto">
                  {notifications.slice(0, 6).map((evt) => (
                    <div key={evt.id} className="rounded-[10px] border border-slate-100 bg-slate-50 p-2.5">
                      <div className="flex items-center justify-between text-[10px] font-bold">
                        <span className="text-brand">{evt.topic}</span>
                        <span className="text-slate-400">{evt.timestamp}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{evt.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </header>

        <main className="w-full flex-1 p-5 sm:p-7 lg:px-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
