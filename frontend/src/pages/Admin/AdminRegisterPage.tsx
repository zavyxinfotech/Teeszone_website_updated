import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2, Lock, ShieldCheck } from 'lucide-react';
import { usePageSEO } from '@/hooks/usePageSEO';
import { getAdminSession, initialAdminSetup } from '@/services/adminApiService';
import '@/styles/schoolUniforms.css';

export function AdminRegisterPage() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [setupRequired, setSetupRequired] = useState(false);
  const [checkError, setCheckError] = useState<string | null>(null);

  const [name, setName] = useState('TeesZone Admin');
  const [email, setEmail] = useState('teeszoneoffice@gmail.com');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  usePageSEO({
    title: 'Admin Setup | TeesZone',
    description: 'Initial administrator account setup for TeesZone School Uniform Enquiries.',
    canonicalPath: '/admin/register',
  });

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const session = await getAdminSession();
        if (!active) return;
        if (session.setupRequired) {
          setSetupRequired(true);
          return;
        }
        if (session.authenticated && session.user) {
          navigate('/admin/dashboard', { replace: true });
          return;
        }
        setSetupRequired(false);
      } catch (err) {
        if (!active) return;
        setCheckError(
          err instanceof Error ? err.message : 'Unable to verify server setup status.'
        );
      } finally {
        if (active) setChecking(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter an administrator name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid administrator email.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await initialAdminSetup({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      setSuccessMsg(res.message);
      setSetupRequired(false);
      setPassword('');
      setConfirmPassword('');
      window.setTimeout(() => navigate('/admin/login', { replace: true }), 1800);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Initial setup failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="school-uniforms-landing flex min-h-screen flex-col items-center justify-center bg-[#FFFDF9] px-4 py-12 text-[#0F172A]">
      <div className="w-full max-w-md rounded-2xl border border-[#E8DCD0] bg-white p-6 shadow-soft sm:p-8">
        <div className="mb-6 text-center">
          <Link to="/" className="inline-block" aria-label="TeesZone Home">
            <img
              src="/assets/logo/teeszone-logo.webp"
              alt="TeesZone"
              className="mx-auto h-11 w-auto object-contain"
            />
          </Link>
          <h1 className="mt-4 font-heading text-[22px] font-bold text-[#59061A]">
            Administrator Setup
          </h1>
        </div>

        {checking ? (
          <div className="flex flex-col items-center justify-center py-8 text-[#475569]">
            <Loader2 className="h-7 w-7 animate-spin text-[#800020]" />
            <p className="mt-3 text-[13.5px]">Checking server setup status...</p>
          </div>
        ) : checkError ? (
          <div className="space-y-4">
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-[13.5px] text-amber-950">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <p>{checkError}</p>
            </div>
            <Link
              to="/admin/login"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#800020] px-6 py-2.5 font-heading text-[14px] font-semibold text-white hover:bg-[#6B021C]"
            >
              Go to Admin Login
            </Link>
          </div>
        ) : successMsg ? (
          <div className="space-y-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <p className="text-[14px] font-medium text-emerald-900">{successMsg}</p>
            <p className="text-[12.5px] text-[#64748B]">Redirecting to Admin Login...</p>
          </div>
        ) : !setupRequired ? (
          <div className="space-y-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FDF2F4] text-[#800020]">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="font-heading text-[17px] font-bold text-[#0F172A]">
              Registration Disabled
            </h2>
            <p className="text-[13.5px] leading-relaxed text-[#475569]">
              The initial administrator account has already been configured. Public registration is
              permanently disabled for security.
            </p>
            <Link
              to="/admin/login"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#800020] px-6 py-2.5 font-heading text-[14px] font-semibold text-white transition-colors hover:bg-[#6B021C]"
            >
              Proceed to Admin Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="flex items-start gap-2.5 rounded-xl border border-[#E2C799] bg-[#FDF9F3] p-3 text-[12.5px] text-[#59061A]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#800020]" />
              <span>
                One-time setup. Once created, registration is automatically locked.
              </span>
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-[13px] text-red-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="mb-1 block text-[13px] font-semibold text-[#1E293B]">
                Admin Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-lg border border-[#D9C7B8] bg-[#FFFDF9] px-3.5 py-2.5 text-[14px] focus:border-[#800020] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-semibold text-[#1E293B]">
                Admin Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-[#D9C7B8] bg-[#FFFDF9] px-3.5 py-2.5 text-[14px] focus:border-[#800020] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-semibold text-[#1E293B]">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  required
                  className="w-full rounded-lg border border-[#D9C7B8] bg-[#FFFDF9] px-3.5 py-2.5 pr-10 text-[14px] focus:border-[#800020] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#800020]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[13px] font-semibold text-[#1E293B]">
                Confirm Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full rounded-lg border border-[#D9C7B8] bg-[#FFFDF9] px-3.5 py-2.5 text-[14px] focus:border-[#800020] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#800020] px-6 py-3 font-heading text-[14px] font-semibold text-white shadow-soft transition-all hover:bg-[#6B021C] disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{submitting ? 'Creating Admin Account...' : 'Complete Initial Setup'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default AdminRegisterPage;
