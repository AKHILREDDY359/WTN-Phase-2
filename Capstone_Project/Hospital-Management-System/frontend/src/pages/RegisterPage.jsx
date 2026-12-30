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
    <div className="hero-navy-gradient flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="mb-7 flex w-full max-w-xl items-center justify-between">
        <Link to="/">
          <Logo size={32} dark />
        </Link>
        <Link to="/" className="text-xs font-bold text-brand-muted hover:text-white">
          &larr; Back to Home
        </Link>
      </div>

      <div className="w-full max-w-xl rounded-[20px] bg-white p-7 shadow-card-lg sm:p-8">
        <span className="hms-eyebrow text-brand">PATIENT REGISTRATION</span>
        <h1 className="mt-1.5 text-2xl font-extrabold text-navy">Create your patient account</h1>
        <p className="mt-1 text-sm text-slate-500">
          Register once to search available doctors, book visits, and access digital prescriptions.
        </p>

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-[10px] border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-semibold text-rose-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-bold text-navy">Full Name *</label>
            <input
              name="name"
              className="hms-input"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Ananya Rao"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-navy">Email *</label>
            <input
              name="email"
              type="email"
              className="hms-input"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-navy">Phone *</label>
            <input
              name="phone"
              className="hms-input"
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98480 00000"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-navy">Age</label>
            <input
              name="age"
              type="number"
              min="1"
              max="120"
              className="hms-input"
              value={form.age}
              onChange={handleChange}
              placeholder="28"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-navy">Gender</label>
            <select name="gender" className="hms-input" value={form.gender} onChange={handleChange}>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-navy">Blood Group</label>
            <select
              name="bloodGroup"
              className="hms-input"
              value={form.bloodGroup}
              onChange={handleChange}
            >
              {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-navy">Known Allergies</label>
            <input
              name="allergies"
              className="hms-input"
              value={form.allergies}
              onChange={handleChange}
              placeholder="None / Penicillin"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-bold text-navy">Password *</label>
            <input
              name="password"
              type="password"
              className="hms-input"
              value={form.password}
              onChange={handleChange}
              placeholder="Minimum 6 characters"
              required
            />
          </div>

          <div className="sm:col-span-2 pt-2">
            <button type="submit" disabled={loading} className="hms-btn-primary h-[48px] w-full">
              {loading ? 'Registering...' : 'Register & Open Dashboard'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-xs text-slate-500">
          Already registered?{' '}
          <Link to="/login" className="font-bold text-brand hover:underline">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
}
