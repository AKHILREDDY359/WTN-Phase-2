import { AlertCircle, ArrowRight } from 'lucide-react';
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
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-paper px-4 py-12 text-ink">
      <div className="paper-grain" />

      <div className="halftone-col" style={{ left: '3vw', top: '12vh' }}>
        ACCESS
      </div>
      <div className="halftone-col" style={{ right: '3vw', top: '12vh' }}>
        PORTAL
      </div>

      <div className="relative z-10 mb-8 flex w-full max-w-md items-center justify-between">
        <Link to="/">
          <Logo size={20} />
        </Link>
        <Link to="/" className="box-lbl lbl text-ink">
          &larr; SHELF
        </Link>
      </div>

      <div className="relative z-10 w-full max-w-md border border-ink bg-sheet p-8 shadow-[0_24px_50px_-28px_rgba(20,16,10,0.4)]">
        <span className="lbl text-cobalt">JWT AUTHENTICATION / RBAC</span>
        <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-cobalt">
          Sign in to MedCore
        </h1>
        <p className="mt-1.5 font-serif text-sm italic text-muted">
          Enter your hospital credentials to open your role-scoped clinical workspace.
        </p>

        {error && (
          <div className="mt-4 flex items-center gap-2 border border-vermilion bg-vermilion/5 px-3 py-2.5 text-xs text-vermilion">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="lbl mb-1.5 block text-ink" htmlFor="login-email">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              className="paper-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@medcore.health"
              required
            />
          </div>

          <div>
            <label className="lbl mb-1.5 block text-ink" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              className="paper-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              required
            />
          </div>

          <button type="submit" disabled={loading} className="cobalt-btn h-11 w-full">
            {loading ? 'Signing in...' : 'Sign In'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-7 border-t border-ink/20 pt-5">
          <p className="lbl mb-3 text-muted">QUICK DEMO ROLES</p>
          <div className="grid grid-cols-3 gap-2">
            <button type="button" onClick={() => handleDemo('PATIENT')} className="cobalt-outline-btn h-9">
              Patient
            </button>
            <button type="button" onClick={() => handleDemo('DOCTOR')} className="cobalt-outline-btn h-9">
              Doctor
            </button>
            <button type="button" onClick={() => handleDemo('ADMIN')} className="ink-btn h-9">
              Admin
            </button>
          </div>
        </div>

        <p className="mt-6 text-center font-serif text-sm text-muted">
          New patient?{' '}
          <Link to="/register" className="font-medium text-cobalt underline underline-offset-4">
            Register an account
          </Link>
        </p>
      </div>
    </div>
  );
}
