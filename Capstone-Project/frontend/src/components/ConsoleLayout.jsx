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
  Moon,
  Stethoscope,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { useAuth } from '../context/AuthContext';
import { useHospitalData } from '../context/HospitalDataContext';
import { useTheme } from '../context/ThemeContext';

export function ConsoleLayout() {
  const { user, authMode, logout } = useAuth();
  const { notifications } = useHospitalData();
  const { theme, toggleTheme } = useTheme();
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
    <div className="flex min-h-screen bg-base text-fg">
      {/* Mobile Sidebar Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`no-print fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-edge bg-surface transition-transform lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-edge px-5">
          <Link to="/" onClick={() => setMobileOpen(false)}>
            <Logo size={22} />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1 text-fg-2 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p className="mb-2 px-3 font-mono text-[10px] uppercase tracking-widest text-fg-3">
            Clinical Modules
          </p>
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                  isActive
                    ? 'border border-accent-soft/30 bg-accent-mid/15 font-medium text-fg'
                    : 'border border-transparent text-fg-2 hover:bg-raised hover:text-fg'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-edge p-4">
          <div className="mb-3 rounded-xl border border-edge bg-raised/60 p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent-soft">
                {user?.role}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {authMode === 'live' ? 'LIVE API' : 'DEMO MODE'}
              </span>
            </div>
            <p className="mt-1 truncate text-sm font-medium text-fg">{user?.name}</p>
            <p className="truncate font-mono text-[10px] text-fg-3">{user?.id}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="ghost-btn flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-medium"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-30 flex h-16 items-center justify-between border-b border-edge bg-base/85 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-edge p-2 text-fg-2 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs text-fg-3">
              console.medcore.health
            </span>
          </div>

          <div className="relative flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-full border border-edge p-2 text-fg-2 transition hover:border-edge-active hover:text-fg"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="relative rounded-full border border-edge p-2 text-fg-2 transition hover:border-edge-active hover:text-fg"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent-soft" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-12 z-50 w-80 rounded-2xl border border-edge bg-surface p-4 shadow-glow">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-fg-3">
                    Kafka Event Feed
                  </span>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    className="text-xs text-fg-3 hover:text-fg"
                  >
                    Close
                  </button>
                </div>
                <div className="max-h-72 space-y-2.5 overflow-y-auto">
                  {notifications.slice(0, 6).map((evt) => (
                    <div key={evt.id} className="rounded-xl border border-edge bg-raised/60 p-2.5">
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="text-accent-soft">{evt.topic}</span>
                        <span className="text-fg-3">{evt.timestamp}</span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-fg-2">{evt.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1200px] flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
