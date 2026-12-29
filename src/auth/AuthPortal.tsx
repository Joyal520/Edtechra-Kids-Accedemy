import { useState } from 'react';
import { ArrowLeft, GraduationCap, Loader2, LogIn, Users } from 'lucide-react';
import {
  loginWithEmail,
  loginWithGoogle,
  registerParentWithGoogle,
  registerTeacherWithGoogle,
  sendResetPassword,
} from '../firebase/authService';
import { useAuth } from './AuthContext';

type PortalMode = 'choose' | 'parent' | 'teacher' | 'login' | 'forgot';

const AGE_OPTIONS = [5, 6, 7, 8, 9, 10] as const;

function GoogleIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

interface AuthPortalProps {
  onSuccess: () => void;
  onBackHome: () => void;
}

export function AuthPortal({ onSuccess, onBackHome }: AuthPortalProps) {
  const { refreshProfile, setActiveStudent } = useAuth();
  const [mode, setMode] = useState<PortalMode>('choose');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  // Parent fields (simplified: name + age only)
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState<string>('');

  // Teacher field (simplified: name only)
  const [teacherName, setTeacherName] = useState('');

  // Existing-user email login fallback
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const resetMessages = () => {
    setError(null);
    setInfo(null);
  };

  const handleParentGoogleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    const cleanName = childName.trim();
    const ageNum = Number(childAge);

    if (!cleanName) {
      setError("Please enter your child's name.");
      return;
    }
    if (!childAge || Number.isNaN(ageNum) || ageNum < 5 || ageNum > 10) {
      setError("Please select your child's age (5 to 10).");
      return;
    }

    setBusy(true);
    try {
      const result = await registerParentWithGoogle({
        childName: cleanName,
        childAge: ageNum,
      });
      if (result.studentDoc) {
        setActiveStudent(result.studentDoc);
      }
      await refreshProfile();
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-up failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleTeacherGoogleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    const cleanName = teacherName.trim();

    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }

    setBusy(true);
    try {
      await registerTeacherWithGoogle({
        fullName: cleanName,
        country: 'Unspecified',
        subjects: ['English'],
        ageGroups: ['5–6'],
        intendedUsage: 'School Classroom',
      });
      await refreshProfile();
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-up failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleExistingGoogleSignIn = async () => {
    resetMessages();
    setBusy(true);
    try {
      await loginWithGoogle('parent');
      await refreshProfile();
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setBusy(true);
    try {
      await loginWithEmail(email, password);
      await refreshProfile();
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setBusy(false);
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    setBusy(true);
    try {
      await sendResetPassword(email);
      setInfo('Password reset email sent. Check your inbox.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send reset email.');
    } finally {
      setBusy(false);
    }
  };

  const handleBack = () => {
    resetMessages();
    if (mode === 'choose') {
      onBackHome();
    } else if (mode === 'forgot') {
      setMode('login');
    } else {
      setMode('choose');
    }
  };

  return (
    <div className="min-h-[calc(100dvh-76px)] bg-[linear-gradient(180deg,#E8F4FF_0%,#F4FAFF_55%,#FFFFFF_100%)] px-4 py-8 sm:py-14">
      <div className="mx-auto max-w-xl">
        <button
          type="button"
          onClick={handleBack}
          className="mb-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#BBD8F7] bg-white px-4 py-2 text-sm font-bold text-[#0B3F8A] shadow-sm transition hover:bg-[#F0F7FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{mode === 'choose' ? 'Back to Homepage' : 'Change role'}</span>
        </button>

        <div className="rounded-[28px] border border-[#CFE3F8] bg-white p-6 shadow-[0_18px_48px_rgba(11,63,138,0.10)] sm:p-10">
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-2xl border border-[#F5B5B5] bg-[#FEF2F2] px-4 py-3 text-sm font-semibold text-[#991B1B]"
            >
              {error}
            </div>
          )}
          {info && (
            <div
              role="status"
              className="mb-5 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 text-sm font-semibold text-[#065F46]"
            >
              {info}
            </div>
          )}

          {mode === 'choose' && (
            <div className="text-center">
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#0B3F8A] sm:text-4xl">
                Create your account
              </h1>
              <p className="mx-auto mt-2 max-w-md text-sm font-medium text-[#475569] sm:text-base">
                Pick who is signing up. It takes less than a minute with Google.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    resetMessages();
                    setMode('parent');
                  }}
                  className="group flex cursor-pointer flex-col items-center rounded-[24px] border-2 border-[#BBD8F7] bg-[#F0F7FF] px-5 py-7 text-center transition hover:-translate-y-0.5 hover:border-[#1877F2] hover:shadow-[0_10px_28px_rgba(24,119,242,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2]"
                >
                  <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1877F2] text-white shadow-[0_8px_18px_rgba(24,119,242,0.32)] transition group-hover:scale-105">
                    <Users className="h-8 w-8" />
                  </span>
                  <span className="font-display text-2xl font-bold text-[#0B3F8A]">Parent</span>
                  <span className="mt-1.5 text-xs font-semibold text-[#475569]">
                    Set up your child&apos;s learning profile
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    resetMessages();
                    setMode('teacher');
                  }}
                  className="group flex cursor-pointer flex-col items-center rounded-[24px] border-2 border-[#FDE68A] bg-[#FFFBEB] px-5 py-7 text-center transition hover:-translate-y-0.5 hover:border-[#F59E0B] hover:shadow-[0_10px_28px_rgba(245,158,11,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
                >
                  <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F59E0B] text-white shadow-[0_8px_18px_rgba(245,158,11,0.32)] transition group-hover:scale-105">
                    <GraduationCap className="h-8 w-8" />
                  </span>
                  <span className="font-display text-2xl font-bold text-[#0B3F8A]">Teacher</span>
                  <span className="mt-1.5 text-xs font-semibold text-[#475569]">
                    Create your educator account
                  </span>
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-[#E2EEF9] pt-6">
                <span className="text-sm font-medium text-[#64748B]">Already have an account?</span>
                <button
                  type="button"
                  onClick={() => {
                    resetMessages();
                    setMode('login');
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0B3F8A] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#09326F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2]"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Sign in</span>
                </button>
              </div>
            </div>
          )}

          {mode === 'parent' && (
            <form onSubmit={handleParentGoogleSignup} className="space-y-5">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1877F2] text-white shadow-[0_6px_14px_rgba(24,119,242,0.28)]">
                  <Users className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#0B3F8A] sm:text-3xl">
                    Parent sign up
                  </h2>
                  <p className="text-sm font-medium text-[#64748B]">
                    Tell us about your child, then continue with Google.
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="child-name" className="block text-sm font-bold text-[#0B3F8A]">
                  Child&apos;s Name
                </label>
                <input
                  id="child-name"
                  type="text"
                  required
                  autoComplete="given-name"
                  placeholder="Enter your child's name"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  className="w-full rounded-2xl border-2 border-[#CFE3F8] bg-[#F8FBFF] px-4 py-3.5 text-base font-semibold text-[#0F172A] placeholder:text-[#94A3B8] transition focus:border-[#1877F2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1877F2]/20"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="child-age" className="block text-sm font-bold text-[#0B3F8A]">
                  Child&apos;s Age
                </label>
                <select
                  id="child-age"
                  required
                  value={childAge}
                  onChange={(e) => setChildAge(e.target.value)}
                  className="w-full cursor-pointer rounded-2xl border-2 border-[#CFE3F8] bg-[#F8FBFF] px-4 py-3.5 text-base font-semibold text-[#0F172A] transition focus:border-[#1877F2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1877F2]/20"
                >
                  <option value="" disabled>
                    Select age (5–10)
                  </option>
                  {AGE_OPTIONS.map((age) => (
                    <option key={age} value={age}>
                      {age} years old
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-[#D0E2F7] bg-white px-5 py-3.5 text-base font-bold text-[#0B3F8A] shadow-[0_6px_18px_rgba(11,63,138,0.10)] transition hover:border-[#1877F2] hover:bg-[#F0F7FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {busy ? <Loader2 className="h-5 w-5 animate-spin text-[#1877F2]" /> : <GoogleIcon />}
                <span>{busy ? 'Signing up...' : 'Sign up with Google'}</span>
              </button>
            </form>
          )}

          {mode === 'teacher' && (
            <form onSubmit={handleTeacherGoogleSignup} className="space-y-5">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F59E0B] text-white shadow-[0_6px_14px_rgba(245,158,11,0.30)]">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#0B3F8A] sm:text-3xl">
                    Teacher sign up
                  </h2>
                  <p className="text-sm font-medium text-[#64748B]">
                    Enter your name, then continue with Google.
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="teacher-name" className="block text-sm font-bold text-[#0B3F8A]">
                  Teacher&apos;s Name
                </label>
                <input
                  id="teacher-name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Enter your name"
                  value={teacherName}
                  onChange={(e) => setTeacherName(e.target.value)}
                  className="w-full rounded-2xl border-2 border-[#CFE3F8] bg-[#F8FBFF] px-4 py-3.5 text-base font-semibold text-[#0F172A] placeholder:text-[#94A3B8] transition focus:border-[#1877F2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1877F2]/20"
                />
              </div>

              <button
                type="submit"
                disabled={busy}
                className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-[#D0E2F7] bg-white px-5 py-3.5 text-base font-bold text-[#0B3F8A] shadow-[0_6px_18px_rgba(11,63,138,0.10)] transition hover:border-[#1877F2] hover:bg-[#F0F7FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {busy ? <Loader2 className="h-5 w-5 animate-spin text-[#1877F2]" /> : <GoogleIcon />}
                <span>{busy ? 'Signing up...' : 'Sign up with Google'}</span>
              </button>
            </form>
          )}

          {mode === 'login' && (
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#0B3F8A]">Sign in</h2>
              <p className="text-sm font-medium text-[#64748B]">
                Welcome back! Sign in with Google or your existing email account.
              </p>

              <button
                type="button"
                disabled={busy}
                onClick={handleExistingGoogleSignIn}
                className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-[#D0E2F7] bg-white px-5 py-3.5 text-base font-bold text-[#0B3F8A] shadow-[0_6px_18px_rgba(11,63,138,0.08)] transition hover:border-[#1877F2] hover:bg-[#F0F7FF] disabled:opacity-60"
              >
                <GoogleIcon />
                <span>Continue with Google</span>
              </button>

              <div className="relative py-2 text-center text-xs font-semibold text-[#94A3B8]">
                <span className="relative z-10 bg-white px-3">or use email</span>
                <span className="absolute inset-x-0 top-1/2 h-px bg-[#E2EEF9]" aria-hidden="true" />
              </div>

              <input
                type="email"
                required
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl border-2 border-[#CFE3F8] bg-[#F8FBFF] px-4 py-3 text-base font-semibold text-[#0F172A] focus:border-[#1877F2] focus:bg-white focus:outline-none"
              />
              <input
                type="password"
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl border-2 border-[#CFE3F8] bg-[#F8FBFF] px-4 py-3 text-base font-semibold text-[#0F172A] focus:border-[#1877F2] focus:bg-white focus:outline-none"
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    resetMessages();
                    setMode('forgot');
                  }}
                  className="cursor-pointer text-xs font-bold text-[#1877F2] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <button
                type="submit"
                disabled={busy}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#1877F2] py-3.5 font-display text-lg font-bold text-white shadow-[0_8px_20px_rgba(24,119,242,0.28)] transition hover:bg-[#1465D1] disabled:opacity-60"
              >
                {busy && <Loader2 className="h-5 w-5 animate-spin" />}
                <span>Sign in</span>
              </button>
            </form>
          )}

          {mode === 'forgot' && (
            <form onSubmit={handleForgot} className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#0B3F8A]">Reset password</h2>
              <p className="text-sm font-medium text-[#64748B]">
                Enter your email address and we&apos;ll send you a reset link.
              </p>
              <input
                type="email"
                required
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl border-2 border-[#CFE3F8] bg-[#F8FBFF] px-4 py-3 text-base font-semibold text-[#0F172A] focus:border-[#1877F2] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={busy}
                className="w-full cursor-pointer rounded-2xl bg-[#1877F2] py-3.5 font-display text-base font-bold text-white shadow-[0_8px_20px_rgba(24,119,242,0.28)] transition hover:bg-[#1465D1] disabled:opacity-60"
              >
                Send reset link
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
