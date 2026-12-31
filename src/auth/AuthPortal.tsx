import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Loader2,
  LogIn,
  Users,
} from 'lucide-react';
import {
  formatAuthError,
  loginWithEmail,
  loginWithGoogle,
  registerParentWithGoogle,
  registerStudentWithGoogle,
  registerTeacherWithGoogle,
  sendResetPassword,
} from '../firebase/authService';
import { useAuth } from './AuthContext';

type RoleChoice = 'parent' | 'student' | 'teacher';
type PortalMode = 'onboarding' | 'login' | 'forgot';

const MIN_AGE = 3;
const MAX_AGE = 14;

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
  onSuccess: (role?: RoleChoice) => void;
  onBackHome: () => void;
}

function isValidAgeStr(val: string): boolean {
  if (!val.trim()) return false;
  const n = Number(val);
  return Number.isInteger(n) && n >= MIN_AGE && n <= MAX_AGE;
}

export function AuthPortal({ onSuccess, onBackHome }: AuthPortalProps) {
  const { refreshProfile, setActiveStudent } = useAuth();
  const [mode, setMode] = useState<PortalMode>('onboarding');
  const [selectedRole, setSelectedRole] = useState<RoleChoice | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  // Parent fields (Child's Name + Child's Age)
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [parentTouched, setParentTouched] = useState({ name: false, age: false });

  // Student fields (Student's Name + Student's Age)
  const [studentName, setStudentName] = useState('');
  const [studentAge, setStudentAge] = useState('');
  const [studentTouched, setStudentTouched] = useState({ name: false, age: false });

  // Teacher field (Teacher's Name only — no age)
  const [teacherName, setTeacherName] = useState('');
  const [teacherTouched, setTeacherTouched] = useState(false);

  // Existing-user email login fallback
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const resetMessages = () => {
    setError(null);
    setInfo(null);
  };

  // Validation checks
  const isParentValid = childName.trim().length > 0 && isValidAgeStr(childAge);
  const isStudentValid = studentName.trim().length > 0 && isValidAgeStr(studentAge);
  const isTeacherValid = teacherName.trim().length > 0;

  const canContinueWithGoogle =
    selectedRole === 'parent'
      ? isParentValid
      : selectedRole === 'student'
      ? isStudentValid
      : selectedRole === 'teacher'
      ? isTeacherValid
      : false;

  const markOnboardingSeen = () => {
    try {
      localStorage.setItem('edtechra_onboarding_seen_v1', '1');
    } catch {
      // ignore
    }
  };

  const handleContinueWithGoogle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy || !selectedRole || !canContinueWithGoogle) return;
    resetMessages();
    setBusy(true);

    try {
      if (selectedRole === 'parent') {
        const result = await registerParentWithGoogle({
          childName: childName.trim(),
          childAge: Number(childAge),
        });
        if (result.studentDoc) setActiveStudent(result.studentDoc);
      } else if (selectedRole === 'student') {
        const result = await registerStudentWithGoogle({
          studentName: studentName.trim(),
          studentAge: Number(studentAge),
        });
        if (result.studentDoc) setActiveStudent(result.studentDoc);
      } else {
        await registerTeacherWithGoogle({
          fullName: teacherName.trim(),
          country: 'Unspecified',
          subjects: ['English'],
          ageGroups: ['5–6'],
          intendedUsage: 'School Classroom',
        });
      }
      markOnboardingSeen();
      await refreshProfile();
      onSuccess(selectedRole);
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleExistingGoogleSignIn = async () => {
    if (busy) return;
    resetMessages();
    setBusy(true);
    try {
      const existingProfile = await loginWithGoogle('parent');
      markOnboardingSeen();
      await refreshProfile();
      const r = existingProfile.role;
      onSuccess(r === 'parent' || r === 'student' || r === 'teacher' ? r : undefined);
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    resetMessages();
    setBusy(true);
    try {
      const existingProfile = await loginWithEmail(email, password);
      markOnboardingSeen();
      await refreshProfile();
      const r = existingProfile?.role;
      onSuccess(r === 'parent' || r === 'student' || r === 'teacher' ? r : undefined);
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    resetMessages();
    setBusy(true);
    try {
      await sendResetPassword(email);
      setInfo('Password reset email sent. Check your inbox.');
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleBack = () => {
    resetMessages();
    if (mode === 'forgot') {
      setMode('login');
    } else if (mode === 'login') {
      setMode('onboarding');
    } else {
      markOnboardingSeen();
      onBackHome();
    }
  };

  const ROLE_CARDS: Array<{
    id: RoleChoice;
    title: string;
    desc: string;
    icon: typeof Users;
    accent: string;
    selectedBg: string;
    selectedBorder: string;
  }> = [
    {
      id: 'parent',
      title: 'Parent',
      desc: "Set up and follow your child's learning",
      icon: Users,
      accent: 'bg-[#1877F2]',
      selectedBg: 'bg-[#EDF5FF]',
      selectedBorder: 'border-[#1877F2] ring-4 ring-[#1877F2]/20',
    },
    {
      id: 'student',
      title: 'Student',
      desc: 'Explore alphabets, phonics, words & games',
      icon: BookOpen,
      accent: 'bg-[#1D9E57]',
      selectedBg: 'bg-[#ECFDF3]',
      selectedBorder: 'border-[#1D9E57] ring-4 ring-[#1D9E57]/20',
    },
    {
      id: 'teacher',
      title: 'Teacher',
      desc: 'Manage classrooms & educator resources',
      icon: GraduationCap,
      accent: 'bg-[#F59E0B]',
      selectedBg: 'bg-[#FFFBEB]',
      selectedBorder: 'border-[#F59E0B] ring-4 ring-[#F59E0B]/20',
    },
  ];

  return (
    <div className="min-h-[calc(100dvh-76px)] overflow-x-hidden bg-[linear-gradient(180deg,#E8F4FF_0%,#F4FAFF_55%,#FFFFFF_100%)] px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-2xl">
        <button
          type="button"
          onClick={handleBack}
          className="mb-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#BBD8F7] bg-white px-4 py-2 text-sm font-bold text-[#0B3F8A] shadow-sm transition hover:bg-[#F0F7FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{mode === 'onboarding' ? 'Back to Homepage' : 'Back'}</span>
        </button>

        <div className="rounded-[28px] border border-[#CFE3F8] bg-white p-5 shadow-[0_18px_48px_rgba(11,63,138,0.10)] sm:p-9">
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

          {mode === 'onboarding' && (
            <div>
              <div className="text-center">
                <h1 className="font-display text-2xl font-bold tracking-tight text-[#0B3F8A] sm:text-3xl">
                  How are you using EdTechra Kids Academy?
                </h1>
                <p className="mx-auto mt-2 max-w-md text-sm font-medium text-[#475569] sm:text-base">
                  Choose your role to personalise your experience, then continue with Google.
                </p>
              </div>

              {/* 3 Touch-Friendly Role Cards */}
              <div
                role="radiogroup"
                aria-label="Choose your role"
                className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3"
              >
                {ROLE_CARDS.map((card) => {
                  const Icon = card.icon;
                  const active = selectedRole === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        resetMessages();
                        setSelectedRole(card.id);
                      }}
                      className={`relative flex cursor-pointer flex-col items-center rounded-[22px] border-2 px-4 py-5 text-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2] ${
                        active
                          ? `${card.selectedBg} ${card.selectedBorder} -translate-y-0.5 shadow-md`
                          : 'border-[#DCEAF9] bg-[#F9FCFF] hover:-translate-y-0.5 hover:border-[#93C5FD]'
                      }`}
                    >
                      {active && (
                        <CheckCircle2 className="absolute top-3 right-3 h-5 w-5 text-[#0B3F8A]" />
                      )}
                      <span
                        className={`mb-3 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-md ${card.accent}`}
                      >
                        <Icon className="h-7 w-7" />
                      </span>
                      <span className="font-display text-xl font-bold text-[#0B3F8A]">
                        {card.title}
                      </span>
                      <span className="mt-1 text-xs font-semibold text-[#475569] leading-snug">
                        {card.desc}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Role-Specific Registration Fields */}
              {selectedRole && (
                <form
                  onSubmit={handleContinueWithGoogle}
                  noValidate
                  className="mt-6 space-y-4 rounded-2xl border border-[#DCEAF9] bg-[#F8FBFF] p-5"
                >
                  {selectedRole === 'parent' && (
                    <>
                      <div className="space-y-1.5">
                        <label htmlFor="child-name" className="block text-sm font-bold text-[#0B3F8A]">
                          Child&apos;s Name <span className="text-[#DC2626]">*</span>
                        </label>
                        <input
                          id="child-name"
                          type="text"
                          required
                          maxLength={80}
                          autoComplete="given-name"
                          placeholder="e.g. Sarah"
                          value={childName}
                          onChange={(e) => setChildName(e.target.value)}
                          onBlur={() => setParentTouched((t) => ({ ...t, name: true }))}
                          className="w-full rounded-2xl border-2 border-[#CFE3F8] bg-white px-4 py-3 text-base font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1877F2] focus:outline-none focus:ring-2 focus:ring-[#1877F2]/20"
                        />
                        {parentTouched.name && !childName.trim() && (
                          <p className="text-xs font-semibold text-[#DC2626]">
                            Please enter your child&apos;s name.
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="child-age" className="block text-sm font-bold text-[#0B3F8A]">
                          Child&apos;s Age <span className="text-[#DC2626]">*</span>
                        </label>
                        <input
                          id="child-age"
                          type="number"
                          inputMode="numeric"
                          min={MIN_AGE}
                          max={MAX_AGE}
                          step={1}
                          required
                          placeholder={`e.g. 7 (${MIN_AGE}–${MAX_AGE})`}
                          value={childAge}
                          onChange={(e) => setChildAge(e.target.value)}
                          onBlur={() => setParentTouched((t) => ({ ...t, age: true }))}
                          className="w-full rounded-2xl border-2 border-[#CFE3F8] bg-white px-4 py-3 text-base font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1877F2] focus:outline-none focus:ring-2 focus:ring-[#1877F2]/20"
                        />
                        {parentTouched.age && !isValidAgeStr(childAge) && (
                          <p className="text-xs font-semibold text-[#DC2626]">
                            Please enter a valid whole age between {MIN_AGE} and {MAX_AGE}.
                          </p>
                        )}
                      </div>
                    </>
                  )}

                  {selectedRole === 'student' && (
                    <>
                      <div className="space-y-1.5">
                        <label htmlFor="student-name" className="block text-sm font-bold text-[#0B3F8A]">
                          Student&apos;s Name <span className="text-[#DC2626]">*</span>
                        </label>
                        <input
                          id="student-name"
                          type="text"
                          required
                          maxLength={80}
                          autoComplete="given-name"
                          placeholder="e.g. Daniel"
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          onBlur={() => setStudentTouched((t) => ({ ...t, name: true }))}
                          className="w-full rounded-2xl border-2 border-[#CFE3F8] bg-white px-4 py-3 text-base font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1D9E57] focus:outline-none focus:ring-2 focus:ring-[#1D9E57]/20"
                        />
                        {studentTouched.name && !studentName.trim() && (
                          <p className="text-xs font-semibold text-[#DC2626]">
                            Please enter your name.
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="student-age" className="block text-sm font-bold text-[#0B3F8A]">
                          Student&apos;s Age <span className="text-[#DC2626]">*</span>
                        </label>
                        <input
                          id="student-age"
                          type="number"
                          inputMode="numeric"
                          min={MIN_AGE}
                          max={MAX_AGE}
                          step={1}
                          required
                          placeholder={`e.g. 9 (${MIN_AGE}–${MAX_AGE})`}
                          value={studentAge}
                          onChange={(e) => setStudentAge(e.target.value)}
                          onBlur={() => setStudentTouched((t) => ({ ...t, age: true }))}
                          className="w-full rounded-2xl border-2 border-[#CFE3F8] bg-white px-4 py-3 text-base font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1D9E57] focus:outline-none focus:ring-2 focus:ring-[#1D9E57]/20"
                        />
                        {studentTouched.age && !isValidAgeStr(studentAge) && (
                          <p className="text-xs font-semibold text-[#DC2626]">
                            Please enter a valid whole age between {MIN_AGE} and {MAX_AGE}.
                          </p>
                        )}
                      </div>
                    </>
                  )}

                  {selectedRole === 'teacher' && (
                    <div className="space-y-1.5">
                      <label htmlFor="teacher-name" className="block text-sm font-bold text-[#0B3F8A]">
                        Teacher&apos;s Name <span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="teacher-name"
                        type="text"
                        required
                        maxLength={100}
                        autoComplete="name"
                        placeholder="Enter your full name"
                        value={teacherName}
                        onChange={(e) => setTeacherName(e.target.value)}
                        onBlur={() => setTeacherTouched(true)}
                        className="w-full rounded-2xl border-2 border-[#CFE3F8] bg-white px-4 py-3 text-base font-semibold text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/20"
                      />
                      {teacherTouched && !teacherName.trim() && (
                        <p className="text-xs font-semibold text-[#DC2626]">
                          Please enter your name.
                        </p>
                      )}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={busy || !canContinueWithGoogle}
                    className={`flex w-full items-center justify-center gap-3 rounded-2xl border-2 px-5 py-3.5 text-base font-bold shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1877F2] ${
                      canContinueWithGoogle && !busy
                        ? 'cursor-pointer border-[#1877F2] bg-white text-[#0B3F8A] hover:bg-[#EDF5FF]'
                        : 'cursor-not-allowed border-[#E2E8F0] bg-[#F1F5F9] text-[#94A3B8]'
                    }`}
                  >
                    {busy ? (
                      <Loader2 className="h-5 w-5 animate-spin text-[#1877F2]" />
                    ) : (
                      <GoogleIcon />
                    )}
                    <span>{busy ? 'Connecting to Google...' : 'Continue with Google'}</span>
                  </button>
                </form>
              )}

              {/* Returning user sign-in link */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 border-t border-[#E2EEF9] pt-5">
                <span className="text-sm font-medium text-[#64748B]">Already have an account?</span>
                <button
                  type="button"
                  onClick={() => {
                    resetMessages();
                    setMode('login');
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0B3F8A] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#09326F]"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Sign in</span>
                </button>
              </div>
            </div>
          )}

          {mode === 'login' && (
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#0B3F8A]">Welcome back</h2>
              <p className="text-sm font-medium text-[#64748B]">
                Sign in with your Google account or existing email to jump straight back in.
              </p>

              <button
                type="button"
                disabled={busy}
                onClick={handleExistingGoogleSignIn}
                className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-[#D0E2F7] bg-white px-5 py-3.5 text-base font-bold text-[#0B3F8A] shadow-[0_6px_18px_rgba(11,63,138,0.08)] transition hover:border-[#1877F2] hover:bg-[#F0F7FF] disabled:opacity-60"
              >
                {busy ? <Loader2 className="h-5 w-5 animate-spin text-[#1877F2]" /> : <GoogleIcon />}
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
