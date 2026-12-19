import { useState } from 'react';
import { ArrowLeft, GraduationCap, Loader2, LogIn, Users } from 'lucide-react';
import {
  loginWithEmail,
  loginWithGoogle,
  registerParent,
  registerTeacherWithGoogle,
  sendResetPassword,
} from '../firebase/authService';
import { useAuth } from './AuthContext';

type PortalMode = 'choose' | 'login' | 'forgot' | 'parent' | 'teacher';

const SUBJECT_OPTIONS = ['English', 'Mathematics', 'Science', 'ICT', 'General Knowledge', 'Other'];
const AGE_GROUP_OPTIONS = ['5–6', '7–8', '9–10', 'All Age Groups'];
const USAGE_OPTIONS = [
  'School Classroom',
  'Tuition Classes',
  'Private Teaching',
  'Educational Institution',
  'Personal Educational Use',
];

interface AuthPortalProps {
  onSuccess: () => void;
  onBackHome: () => void;
}

export function AuthPortal({ onSuccess, onBackHome }: AuthPortalProps) {
  const { refreshProfile } = useAuth();
  const [mode, setMode] = useState<PortalMode>('choose');
  const [teacherStep, setTeacherStep] = useState<1 | 2 | 3>(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  // Shared form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [country, setCountry] = useState('Sri Lanka');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [consent, setConsent] = useState(false);

  // Teacher fields
  const [institution, setInstitution] = useState('');
  const [experience, setExperience] = useState('');
  const [subjects, setSubjects] = useState<string[]>(['English']);
  const [ageGroups, setAgeGroups] = useState<string[]>(['5–6']);
  const [intendedUsage, setIntendedUsage] = useState(USAGE_OPTIONS[0]);

  const toggleArr = (arr: string[], val: string, setter: (v: string[]) => void) => {
    setter(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const resetMessages = () => {
    setError(null);
    setInfo(null);
  };

  const handleLogin = async (e: React.FormEvent) => {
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

  const handleGoogle = async (role: 'parent' | 'teacher') => {
    resetMessages();
    setBusy(true);
    try {
      await loginWithGoogle(role);
      await refreshProfile();
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed.');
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
      setInfo('Password reset email sent! Check your inbox.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send reset email.');
    } finally {
      setBusy(false);
    }
  };

  const handleParentSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    if (!fullName.trim() || !email.trim() || !country.trim()) {
      setError('Please fill in all required fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!consent) {
      setError('Please confirm parental consent to continue.');
      return;
    }
    setBusy(true);
    try {
      await registerParent({ fullName, email, password, country, phoneNumber });
      await refreshProfile();
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleTeacherSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();
    if (teacherStep === 1) {
      if (!fullName.trim()) {
        setError('Please enter your full name.');
        return;
      }
      setTeacherStep(2);
      return;
    }
    if (teacherStep === 2) {
      if (subjects.length === 0 || ageGroups.length === 0) {
        setError('Please select at least one subject and one age group.');
        return;
      }
      setTeacherStep(3);
      return;
    }
    setBusy(true);
    try {
      await registerTeacherWithGoogle({
        fullName,
        country,
        phoneNumber,
        institution,
        experience,
        subjects,
        ageGroups,
        intendedUsage,
      });
      await refreshProfile();
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleTeacherGoogleQuickSubmit = async () => {
    resetMessages();
    if (!fullName.trim()) {
      setError('Please enter your full name first.');
      return;
    }
    setBusy(true);
    try {
      await registerTeacherWithGoogle({
        fullName,
        country,
        phoneNumber,
        institution,
        experience,
        subjects,
        ageGroups,
        intendedUsage,
      });
      await refreshProfile();
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Google sign-in failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
      <button
        type="button"
        onClick={() => (mode === 'choose' ? onBackHome() : (resetMessages(), setMode('choose')))}
        className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#EADBC8] bg-[#FFF4DB] px-4 py-2 text-sm font-bold text-[#3B2F2F]"
      >
        <ArrowLeft className="h-4 w-4 text-[#F28B55]" />
        <span>{mode === 'choose' ? 'Back to Homepage' : 'Back'}</span>
      </button>

      <div className="storybook-shadow rounded-[32px] border-2 border-[#EADBC8] bg-white p-6 sm:p-10">
        {error && (
          <div className="mb-5 rounded-2xl border border-[#E98779] bg-[#FDF1EF] px-4 py-3 text-sm font-bold text-[#8A3B31]">
            {error}
          </div>
        )}
        {info && (
          <div className="mb-5 rounded-2xl border border-[#B9DED1] bg-[#EEF8F4] px-4 py-3 text-sm font-bold text-[#265147]">
            {info}
          </div>
        )}

        {mode === 'choose' && (
          <div className="text-center">
            <h1 className="font-display text-3xl font-bold text-[#3B2F2F] sm:text-4xl">
              Welcome to EdTechra Kids Academy
            </h1>
            <p className="mt-2 text-sm font-medium text-[#6E5D57] sm:text-base">
              Choose how you would like to join. Student profiles are created safely inside a
              parent or teacher account.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => { resetMessages(); setMode('parent'); }}
                className="flex cursor-pointer flex-col items-center rounded-[26px] border-2 border-[#FFD978] bg-[#FFF4DB] p-6 text-center transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <Users className="mb-3 h-10 w-10 text-[#F28B55]" />
                <span className="font-display text-xl font-bold text-[#3B2F2F]">I'm a Parent</span>
                <span className="mt-1 text-xs font-semibold text-[#6E5D57]">
                  Create child profiles and track learning progress
                </span>
              </button>

              <button
                type="button"
                onClick={() => { resetMessages(); setTeacherStep(1); setMode('teacher'); }}
                className="flex cursor-pointer flex-col items-center rounded-[26px] border-2 border-[#B9DDF0] bg-[#EEF7FC] p-6 text-center transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <GraduationCap className="mb-3 h-10 w-10 text-[#437596]" />
                <span className="font-display text-xl font-bold text-[#3B2F2F]">I'm a Teacher</span>
                <span className="mt-1 text-xs font-semibold text-[#6E5D57]">
                  Apply to manage classrooms and monitor students
                </span>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-[#EADBC8] pt-6">
              <span className="text-sm font-semibold text-[#6E5D57]">Already have an account?</span>
              <button
                type="button"
                onClick={() => { resetMessages(); setMode('login'); }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#3B2F2F] px-5 py-2 text-sm font-bold text-white"
              >
                <LogIn className="h-4 w-4" />
                <span>Sign In</span>
              </button>
            </div>
          </div>
        )}

        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#3B2F2F]">Sign In</h2>
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-3 font-semibold outline-none focus:border-[#76BDB5]"
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-3 font-semibold outline-none focus:border-[#76BDB5]"
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => { resetMessages(); setMode('forgot'); }}
                className="cursor-pointer text-xs font-bold text-[#4F988F] hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <button
              type="submit"
              disabled={busy}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F28B55] py-3.5 font-display text-lg font-bold text-white disabled:opacity-60"
            >
              {busy && <Loader2 className="h-5 w-5 animate-spin" />}
              <span>Sign In</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => handleGoogle('parent')}
              className="w-full cursor-pointer rounded-full border-2 border-[#EADBC8] bg-[#FFF9EF] py-3 text-sm font-extrabold text-[#3B2F2F]"
            >
              Continue with Google
            </button>
          </form>
        )}

        {mode === 'forgot' && (
          <form onSubmit={handleForgot} className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#3B2F2F]">Reset Password</h2>
            <p className="text-sm font-medium text-[#6E5D57]">
              Enter your email address and we'll send you a reset link.
            </p>
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-3 font-semibold"
            />
            <button
              type="submit"
              disabled={busy}
              className="w-full cursor-pointer rounded-full bg-[#76BDB5] py-3 font-display text-base font-bold text-white"
            >
              Send Reset Link
            </button>
          </form>
        )}

        {mode === 'parent' && (
          <form onSubmit={handleParentSignup} className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#3B2F2F]">Parent Registration</h2>
            <input
              required
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-3 font-semibold"
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-3 font-semibold"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="password"
                required
                placeholder="Password (min 6)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-3 font-semibold"
              />
              <input
                type="password"
                required
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-3 font-semibold"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                placeholder="Country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-3 font-semibold"
              />
              <input
                placeholder="Phone Number (optional)"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-3 font-semibold"
              />
            </div>
            <label className="flex items-start gap-2.5 text-xs font-semibold text-[#6E5D57]">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#F28B55]"
              />
              <span>
                I am a parent or legal guardian consenting to create child learning profiles for
                educational use on EdTechra Kids Academy.
              </span>
            </label>
            <button
              type="submit"
              disabled={busy}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F28B55] py-3.5 font-display text-lg font-bold text-white"
            >
              {busy && <Loader2 className="h-5 w-5 animate-spin" />}
              <span>Create Parent Account</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => handleGoogle('parent')}
              className="w-full cursor-pointer rounded-full border-2 border-[#EADBC8] bg-[#FFF9EF] py-3 text-sm font-extrabold text-[#3B2F2F]"
            >
              Sign Up with Google
            </button>
          </form>
        )}

        {mode === 'teacher' && (
          <form onSubmit={handleTeacherSignup} className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-[#3B2F2F]">
                Teacher Application
              </h2>
              <span className="rounded-full bg-[#EEF7FC] px-3 py-1 text-xs font-extrabold text-[#437596]">
                Step {teacherStep} of 3
              </span>
            </div>

            {teacherStep === 1 && (
              <div className="space-y-3">
                <input
                  required
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-3 font-semibold"
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-3 font-semibold"
                  />
                  <input
                    placeholder="Phone Number (optional)"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-3 font-semibold"
                  />
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleTeacherGoogleQuickSubmit}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F28B55] py-3.5 font-display text-lg font-bold text-white disabled:opacity-60"
                >
                  {busy && <Loader2 className="h-5 w-5 animate-spin" />}
                  <span>Continue with Google</span>
                </button>
              </div>
            )}

            {teacherStep === 2 && (
              <div className="space-y-4">
                <input
                  placeholder="School / Institution Name (optional)"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  className="w-full rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-3 font-semibold"
                />
                <input
                  placeholder="Teaching Experience (optional)"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-3 font-semibold"
                />
                <div>
                  <p className="mb-2 text-xs font-extrabold text-[#6E5D57] uppercase">Subjects Taught</p>
                  <div className="flex flex-wrap gap-2">
                    {SUBJECT_OPTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => toggleArr(subjects, s, setSubjects)}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold ${
                          subjects.includes(s)
                            ? 'bg-[#76BDB5] text-white'
                            : 'border border-[#EADBC8] bg-[#FFF9EF] text-[#6E5D57]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-xs font-extrabold text-[#6E5D57] uppercase">Age Groups Taught</p>
                  <div className="flex flex-wrap gap-2">
                    {AGE_GROUP_OPTIONS.map((a) => (
                      <button
                        key={a}
                        type="button"
                        onClick={() => toggleArr(ageGroups, a, setAgeGroups)}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold ${
                          ageGroups.includes(a)
                            ? 'bg-[#F28B55] text-white'
                            : 'border border-[#EADBC8] bg-[#FFF9EF] text-[#6E5D57]'
                        }`}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {teacherStep === 3 && (
              <div className="space-y-3">
                <p className="text-sm font-bold text-[#3B2F2F]">
                  How do you intend to use EdTechra Kids Academy?
                </p>
                {USAGE_OPTIONS.map((opt) => (
                  <label
                    key={opt}
                    className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3 font-semibold ${
                      intendedUsage === opt
                        ? 'border-[#76BDB5] bg-[#EEF8F4]'
                        : 'border-[#EADBC8] bg-[#FFF9EF]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="usage"
                      checked={intendedUsage === opt}
                      onChange={() => setIntendedUsage(opt)}
                      className="accent-[#76BDB5]"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
                <p className="text-xs font-medium text-[#6E5D57]">
                  Your application will start with status <strong>Pending Approval</strong> until
                  reviewed by an administrator.
                </p>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              {teacherStep > 1 && (
                <button
                  type="button"
                  onClick={() => setTeacherStep((s) => (s === 3 ? 2 : 1))}
                  className="cursor-pointer rounded-full border-2 border-[#EADBC8] bg-[#FFF9EF] px-6 py-3 font-bold text-[#3B2F2F]"
                >
                  Back
                </button>
              )}
              <button
                type="submit"
                disabled={busy}
                className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full py-3 font-display text-lg font-bold disabled:opacity-60 ${
                  teacherStep === 1
                    ? 'border-2 border-[#EADBC8] bg-[#FFF9EF] text-[#3B2F2F]'
                    : 'bg-[#F28B55] text-white'
                }`}
              >
                {busy && <Loader2 className="h-5 w-5 animate-spin" />}
                <span>
                  {teacherStep === 1
                    ? 'Add Teaching Details (Optional)'
                    : teacherStep < 3
                      ? 'Continue'
                      : 'Continue with Google'}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
