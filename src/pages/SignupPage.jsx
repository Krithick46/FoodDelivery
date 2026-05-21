import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function SignupPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Must be at least 6 characters';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    login({ name: form.name, email: form.email });
    toast.success(`Welcome, ${form.name}!`);
    navigate('/');
  };

  const set = (k, v) => {
    setForm((p) => ({ ...p, [k]: v }));
    setErrors((p) => ({ ...p, [k]: '' }));
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex">
      {/* Left: yellow brand panel */}
      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="hidden lg:flex flex-col justify-between w-[45%] bg-yellow p-16"
      >
        <Link to="/" className="text-2xl font-extrabold text-ink">
          QU<span className="bg-ink text-yellow px-0.5">I</span>K
        </Link>
        <div>
          <h2 className="text-5xl font-extrabold text-ink leading-tight mb-5">
            Join 12k+<br />happy<br />customers.
          </h2>
          <p className="text-sm font-medium text-ink/70 max-w-xs leading-relaxed">
            Sign up free and start ordering from the best restaurants near you in seconds.
          </p>
        </div>
        <div className="flex gap-8">
          {[['Free', 'Sign up'], ['2500+', 'Restaurants'], ['40min', 'Max Delivery']].map(([val, label]) => (
            <div key={label}>
              <p className="text-xl font-extrabold text-ink">{val}</p>
              <p className="text-xs text-ink/60 font-semibold">{label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Right: form */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex-1 flex flex-col justify-center px-8 sm:px-16 lg:px-20 bg-white dark:bg-dark-bg"
      >
        <div className="max-w-sm w-full mx-auto">
          <p className="text-xs font-bold tracking-widest text-muted uppercase mb-2">Get started</p>
          <h1 className="text-3xl font-extrabold text-ink dark:text-white mb-8">Create account</h1>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-1.5">
                Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                placeholder="Your name"
                className={`w-full px-4 py-3 text-sm rounded-xl border bg-surface dark:bg-dark-card text-ink dark:text-white placeholder-muted focus:outline-none transition-colors ${
                  errors.name
                    ? 'border-red-400'
                    : 'border-gray-100 dark:border-dark-border focus:border-yellow'
                }`}
              />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => set('email', e.target.value)}
                placeholder="you@example.com"
                className={`w-full px-4 py-3 text-sm rounded-xl border bg-surface dark:bg-dark-card text-ink dark:text-white placeholder-muted focus:outline-none transition-colors ${
                  errors.email
                    ? 'border-red-400'
                    : 'border-gray-100 dark:border-dark-border focus:border-yellow'
                }`}
              />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => set('password', e.target.value)}
                  placeholder="Min. 6 characters"
                  className={`w-full px-4 pr-11 py-3 text-sm rounded-xl border bg-surface dark:bg-dark-card text-ink dark:text-white placeholder-muted focus:outline-none transition-colors ${
                    errors.password
                      ? 'border-red-400'
                      : 'border-gray-100 dark:border-dark-border focus:border-yellow'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink dark:hover:text-white"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-ink dark:bg-white text-white dark:text-ink font-bold text-sm rounded-xl hover:opacity-80 active:scale-[.98] transition-all disabled:opacity-50"
            >
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <p className="text-sm text-muted mt-6 text-center">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-ink dark:text-white underline underline-offset-2">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
