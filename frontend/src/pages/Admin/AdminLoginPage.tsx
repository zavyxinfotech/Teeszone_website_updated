import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, ArrowRight, Eye, EyeOff, Loader2, Lock } from 'lucide-react';
import { usePageSEO } from '@/hooks/usePageSEO';
import { adminLogin, getAdminSession } from '@/services/adminApiService';
import '@/styles/schoolUniforms.css';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  usePageSEO({
    title: 'Admin Login | TeesZone',
    description: 'Secure administrator login for TeesZone School Uniform Enquiry Dashboard.',
    canonicalPath: '/admin/login',
  });

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const session = await getAdminSession();
        if (!active) return;
        if (session.setupRequired) {
          navigate('/admin/register', { replace: true });
          return;
        }
        if (session.authenticated && session.user) {
          navigate('/admin/dashboard', { replace: true });
          return;
        }
      } catch {
        // Ignore session check failure on login screen so user still sees login UI
      } finally {
        if (active) setCheckingSession(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError('Please enter your email address and password.');
      return;
    }

    setSubmitting(true);
    try {
      await adminLogin({ email: email.trim(), password });
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="school-uniforms-landing flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#FDF9F3] via-[#FFFDF9] to-[#FAF1E6] px-4 py-12 text-[#0F172A]">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-[#E8DCD0] bg-white shadow-soft"
      >
        <div className="bg-gradient-to-r from-[#6B021C] via-[#800020] to-[#59061A] px-6 py-6 text-center text-white">
          <Link to="/" className="inline-block" aria-label="TeesZone Home">
            <img
              src="/assets/logo/teeszone-logo.webp"
              alt="TeesZone"
              className="mx-auto h-11 w-auto object-contain brightness-0 invert"
            />
          </Link>
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F8E2B0]">
            <Lock className="h-3 w-3" aria-hidden="true" />
            <span>Administrator Portal</span>
          </div>
          <h1 className="mt-2 font-heading text-[22px] font-bold text-white">
            Sign In to Dashboard
          </h1>
        </div>

        <div className="p-6 sm:p-8">
          {checkingSession ? (
            <div className="flex flex-col items-center justify-center py-8 text-[#475569]">
              <Loader2 className="h-6 w-6 animate-spin text-[#800020]" />
              <p className="mt-2.5 text-[13px]">Checking active session...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-[13px] text-red-800"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-1.5 block text-[13px] font-semibold text-[#1E293B]"
                >
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="abc@gmail.com"
                  required
                  className="w-full rounded-lg border border-[#D9C7B8] bg-[#FFFDF9] px-3.5 py-2.5 text-[14px] text-[#0F172A] focus:border-[#800020] focus:outline-none focus:ring-2 focus:ring-[#800020]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-[13px] font-semibold text-[#1E293B]"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full rounded-lg border border-[#D9C7B8] bg-[#FFFDF9] px-3.5 py-2.5 pr-10 text-[14px] text-[#0F172A] focus:border-[#800020] focus:outline-none focus:ring-2 focus:ring-[#800020]/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] transition-all duration-200 hover:scale-110 hover:text-[#800020] active:scale-95 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#800020] px-6 py-3 font-heading text-[14.5px] font-semibold text-white shadow-soft transition-all duration-200 hover:bg-[#6B021C] hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>

              <div className="pt-2 text-center text-[12.5px] text-[#64748B]">
                <Link to="/" className="hover:text-[#800020] hover:underline">
                  ← Return to TeesZone Website
                </Link>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default AdminLoginPage;
