import { AlertCircle, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { useAuth } from '../context/AuthContext';
import { useHospitalData } from '../context/HospitalDataContext';

export function RegisterPage() {
  const { register } = useAuth();
  const { registerPatientProfile } = useHospitalData();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: 'Female',
    bloodGroup: 'O+',
    allergies: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.name.trim().length < 3) {
      setError('Full name must be at least 3 characters.');
      return;
    }
    if (!form.email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      const { user } = await register(form);
      registerPatientProfile({ ...form, id: user.id });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-base px-4 py-12">
      <div className="radial-hero-glow pointer-events-none absolute inset-x-0 top-0 h-[420px]" />

      <div className="relative mb-8">
        <Link to="/">
          <Logo size={26} />
        </Link>
      </div>

      <div className="relative w-full max-w-xl rounded-2xl border border-edge bg-surface p-8 shadow-glow">
        <span className="overline-pill">Patient Onboarding</span>
        <h1 className="gradient-text mt-2 text-2xl font-semibold tracking-tight">
          Create your patient account
        </h1>
        <p className="mt-1.5 text-xs text-fg-2">
          Register once to search specialists, book appointments, and view prescriptions online.
        </p>

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2.5 text-xs text-rose-400">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-fg-2">Full Name *</label>
            <input
              name="name"
              className="mc-input"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Ananya Rao"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-fg-2">Email *</label>
            <input
              name="email"
              type="email"
              className="mc-input"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-fg-2">Phone Number *</label>
            <input
              name="phone"
              className="mc-input"
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98480 00000"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-fg-2">Age</label>
            <input
              name="age"
              type="number"
              min="1"
              max="120"
              className="mc-input"
              value={form.age}
              onChange={handleChange}
              placeholder="e.g. 28"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-fg-2">Gender</label>
            <select name="gender" className="mc-input" value={form.gender} onChange={handleChange}>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-fg-2">Blood Group</label>
            <select
              name="bloodGroup"
              className="mc-input"
              value={form.bloodGroup}
              onChange={handleChange}
            >
              {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-fg-2">Known Allergies</label>
            <input
              name="allergies"
              className="mc-input"
              value={form.allergies}
              onChange={handleChange}
              placeholder="None / Penicillin"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-fg-2">Password *</label>
            <input
              name="password"
              type="password"
              className="mc-input"
              value={form.password}
              onChange={handleChange}
              placeholder="Minimum 6 characters"
              required
            />
          </div>

          <div className="sm:col-span-2 pt-1">
            <button
              type="submit"
              disabled={loading}
              className="liquid-btn inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-medium"
            >
              {loading ? 'Registering...' : 'Register & Open Dashboard'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-xs text-fg-3">
          Already registered?{' '}
          <Link to="/login" className="font-medium text-accent-soft hover:underline">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
}
