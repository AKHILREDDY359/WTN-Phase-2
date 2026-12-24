import { AlertCircle, ArrowRight, ShieldCheck, Stethoscope, User } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const { login, loginAsDemo } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('patient@medcore.health');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = (role) => {
    loginAsDemo(role);
    navigate('/dashboard');
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-base px-4 py-12">
      <div className="radial-hero-glow pointer-events-none absolute inset-x-0 top-0 h-[420px]" />

      <div className="relative mb-8">
        <Link to="/">
          <Logo size={26} />
        </Link>
      </div>

      <div className="relative w-full max-w-md rounded-2xl border border-edge bg-surface p-8 shadow-glow">
        <span className="overline-pill">JWT Authentication</span>
        <h1 className="gradient-text mt-2 text-2xl font-semibold tracking-tight">
          Sign in to MedCore
        </h1>
        <p className="mt-1.5 text-xs text-fg-2">
          Access the Hospital Management console based on your assigned role.
        </p>

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2.5 text-xs text-rose-400">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-fg-2" htmlFor="login-email">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              className="mc-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@medcore.health"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-fg-2" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              className="mc-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="liquid-btn inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-medium"
          >
            {loading ? 'Signing in...' : 'Sign In'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Quick Demo Role Switchers */}
        <div className="mt-7 border-t border-edge pt-5">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-fg-3">
            Quick Demo Access
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleDemo('PATIENT')}
              className="ghost-btn flex flex-col items-center gap-1.5 rounded-xl px-2 py-2.5 text-[11px] font-medium"
            >
              <User className="h-4 w-4 text-accent-soft" />
              Patient
            </button>
            <button
              type="button"
              onClick={() => handleDemo('DOCTOR')}
              className="ghost-btn flex flex-col items-center gap-1.5 rounded-xl px-2 py-2.5 text-[11px] font-medium"
            >
              <Stethoscope className="h-4 w-4 text-emerald-400" />
              Doctor
            </button>
            <button
              type="button"
              onClick={() => handleDemo('ADMIN')}
              className="ghost-btn flex flex-col items-center gap-1.5 rounded-xl px-2 py-2.5 text-[11px] font-medium"
            >
              <ShieldCheck className="h-4 w-4 text-amber-400" />
              Admin
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-fg-3">
          New patient?{' '}
          <Link to="/register" className="font-medium text-accent-soft hover:underline">
            Register an account
          </Link>
        </p>
      </div>
    </div>
  );
}
