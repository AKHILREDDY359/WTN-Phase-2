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
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-paper px-4 py-12 text-ink">
      <div className="paper-grain" />

      <div className="relative z-10 mb-8 flex w-full max-w-xl items-center justify-between">
        <Link to="/">
          <Logo size={20} />
        </Link>
        <Link to="/" className="box-lbl lbl text-ink">
          &larr; SHELF
        </Link>
      </div>

      <div className="relative z-10 w-full max-w-xl border border-ink bg-sheet p-8 shadow-[0_24px_50px_-28px_rgba(20,16,10,0.4)]">
        <span className="lbl text-cobalt">MODULE 01 / PATIENT ONBOARDING</span>
        <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-cobalt">
          Patient Registration
        </h1>
        <p className="mt-1.5 font-serif text-sm italic text-muted">
          Create your record once to book consultations, access EMR notes, and settle invoices.
        </p>

        {error && (
          <div className="mt-4 flex items-center gap-2 border border-vermilion bg-vermilion/5 px-3 py-2.5 text-xs text-vermilion">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="lbl mb-1.5 block text-ink">Full Name *</label>
            <input
              name="name"
              className="paper-input"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Ananya Rao"
              required
            />
          </div>

          <div>
            <label className="lbl mb-1.5 block text-ink">Email *</label>
            <input
              name="email"
              type="email"
              className="paper-input"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="lbl mb-1.5 block text-ink">Phone *</label>
            <input
              name="phone"
              className="paper-input"
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98480 00000"
              required
            />
          </div>

          <div>
            <label className="lbl mb-1.5 block text-ink">Age</label>
            <input
              name="age"
              type="number"
              min="1"
              max="120"
              className="paper-input"
              value={form.age}
              onChange={handleChange}
              placeholder="28"
            />
          </div>

          <div>
            <label className="lbl mb-1.5 block text-ink">Gender</label>
            <select name="gender" className="paper-input" value={form.gender} onChange={handleChange}>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="lbl mb-1.5 block text-ink">Blood Group</label>
            <select
              name="bloodGroup"
              className="paper-input"
              value={form.bloodGroup}
              onChange={handleChange}
            >
              {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="lbl mb-1.5 block text-ink">Known Allergies</label>
            <input
              name="allergies"
              className="paper-input"
              value={form.allergies}
              onChange={handleChange}
              placeholder="None / Penicillin"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="lbl mb-1.5 block text-ink">Password *</label>
            <input
              name="password"
              type="password"
              className="paper-input"
              value={form.password}
              onChange={handleChange}
              placeholder="Minimum 6 characters"
              required
            />
          </div>

          <div className="sm:col-span-2 pt-2">
            <button type="submit" disabled={loading} className="cobalt-btn h-11 w-full">
              {loading ? 'Registering...' : 'Register & Open Workspace'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>

        <p className="mt-6 text-center font-serif text-sm text-muted">
          Already registered?{' '}
          <Link to="/login" className="font-medium text-cobalt underline underline-offset-4">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
}
