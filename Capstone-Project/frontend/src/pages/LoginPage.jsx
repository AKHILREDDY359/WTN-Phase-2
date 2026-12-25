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
    <div className="hero-navy-gradient flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="mb-7 flex w-full max-w-md items-center justify-between">
        <Link to="/">
          <Logo size={32} dark />
        </Link>
        <Link to="/" className="text-xs font-bold text-brand-muted hover:text-white">
          &larr; Back to Home
        </Link>
      </div>

      <div className="w-full max-w-md rounded-[20px] bg-white p-7 shadow-card-lg sm:p-8">
        <span className="hms-eyebrow text-brand">JWT AUTHENTICATION</span>
        <h1 className="mt-1.5 text-2xl font-extrabold text-navy">Sign in to MedCore</h1>
        <p className="mt-1 text-sm text-slate-500">
          Access your Patient, Doctor, or Admin hospital workspace.
        </p>

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-[10px] border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-navy" htmlFor="login-email">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              className="hms-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@medcore.health"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-navy" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              className="hms-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              required
            />
          </div>

          <button type="submit" disabled={loading} className="hms-btn-primary h-[48px] w-full">
            {loading ? 'Signing in...' : 'Sign In'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-7 border-t border-slate-100 pt-5">
          <p className="mb-3 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
            Quick Demo Access
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleDemo('PATIENT')}
              className="hms-btn-outline flex-col gap-1 py-2.5 text-xs"
            >
              <User className="h-4 w-4 text-brand" />
              Patient
            </button>
            <button
              type="button"
              onClick={() => handleDemo('DOCTOR')}
              className="hms-btn-outline flex-col gap-1 py-2.5 text-xs"
            >
              <Stethoscope className="h-4 w-4 text-emerald-600" />
              Doctor
            </button>
            <button
              type="button"
              onClick={() => handleDemo('ADMIN')}
              className="hms-btn-outline flex-col gap-1 py-2.5 text-xs"
            >
              <ShieldCheck className="h-4 w-4 text-indigo-600" />
              Admin
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          New patient?{' '}
          <Link to="/register" className="font-bold text-brand hover:underline">
            Register an account
          </Link>
        </p>
      </div>
    </div>
  );
}
