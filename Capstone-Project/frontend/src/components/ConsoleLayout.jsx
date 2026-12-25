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
    { to: '/dashboard', label: 'Overview', code: '01', icon: LayoutDashboard, end: true },
    { to: '/dashboard/departments', label: 'Departments', code: '02', icon: Building2 },
    { to: '/dashboard/doctors', label: 'Doctors & Slots', code: '03', icon: Stethoscope },
    { to: '/dashboard/appointments', label: 'Appointments', code: '04', icon: CalendarCheck },
    { to: '/dashboard/records', label: 'EMR & Rx', code: '05', icon: FileText },
    { to: '/dashboard/billing', label: 'Billing', code: '06', icon: CreditCard },
    { to: '/dashboard/history', label: 'History', code: '07', icon: History },
    ...(user?.role !== 'PATIENT'
      ? [{ to: '/dashboard/patients', label: 'Patients', code: '08', icon: Users }]
      : []),
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-paper text-ink">
      <div className="paper-grain" />

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink/45 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Editorial Sidebar */}
      <aside
        className={`no-print fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-ink/20 bg-sheet transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-[70px] items-center justify-between border-b border-ink/20 px-5">
          <Link to="/" onClick={() => setMobileOpen(false)}>
            <Logo size={20} />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="text-ink lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-5">
          <p className="lbl mb-3 px-2 text-muted">HOSPITAL MODULES</p>
          <div className="divide-y divide-ink/10 border-y border-ink/15">
            {navItems.map(({ to, label, code, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-2.5 py-3 text-sm transition ${
                    isActive
                      ? 'bg-cobalt font-semibold text-sheet'
                      : 'text-ink hover:bg-cream hover:text-cobalt'
                  }`
                }
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  {label}
                </span>
                <span className="lbl opacity-70" style={{ fontSize: '9px' }}>
                  {code}
                </span>
              </NavLink>
            ))}
          </div>
        </nav>

        <div className="border-t border-ink/20 p-4">
          <div className="mb-3 border border-ink/25 bg-paper p-3">
            <div className="flex items-center justify-between">
              <span className="lbl text-cobalt" style={{ fontSize: '9px' }}>
                {user?.role}
              </span>
              <span className="lbl text-sage" style={{ fontSize: '8.5px' }}>
                {authMode === 'live' ? '● LIVE' : '● DEMO'}
              </span>
            </div>
            <p className="mt-1.5 truncate font-serif text-base font-medium text-ink">
              {user?.name}
            </p>
            <p className="lbl mt-0.5 text-muted" style={{ fontSize: '9px' }}>
              {user?.id}
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="ink-btn h-9 w-full"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-30 flex h-[70px] items-center justify-between border-b border-ink/20 bg-paper/95 px-5 backdrop-blur-sm sm:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="border border-ink p-1.5 text-ink lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <Link to="/" className="hidden items-center gap-3 text-cobalt sm:flex">
              <span className="lbl">HOSPITAL HOME</span>
              <span className="h-px w-6 bg-cobalt" />
              <span className="lbl text-muted">MEDCORE.HEALTH</span>
            </Link>
          </div>

          <div className="relative flex items-center gap-3">
            <Link to="/" className="box-lbl lbl hidden text-ink sm:inline-flex">
              PORTAL HOME
            </Link>

            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              className="box-lbl relative gap-1.5 text-ink"
              aria-label="Notifications"
            >
              <Bell className="h-3.5 w-3.5" />
              <span className="lbl" style={{ fontSize: '9.5px' }}>
                EVENTS ({notifications.length})
              </span>
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-10 z-50 w-80 border border-ink bg-sheet p-4 shadow-[0_18px_40px_-16px_rgba(20,16,10,0.4)]">
                <div className="mb-3 flex items-center justify-between border-b border-ink/20 pb-2">
                  <span className="lbl text-cobalt">KAFKA EVENT LOG</span>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    className="lbl text-muted hover:text-ink"
                  >
                    CLOSE
                  </button>
                </div>
                <div className="max-h-72 space-y-2.5 overflow-y-auto">
                  {notifications.slice(0, 6).map((evt) => (
                    <div key={evt.id} className="border-b border-ink/10 pb-2.5 last:border-0">
                      <div className="flex items-center justify-between">
                        <span className="lbl text-cobalt" style={{ fontSize: '8.5px' }}>
                          {evt.topic}
                        </span>
                        <span className="text-[10px] text-muted">{evt.timestamp}</span>
                      </div>
                      <p className="mt-1 font-serif text-xs leading-relaxed text-ink">
                        {evt.message}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1220px] flex-1 p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
