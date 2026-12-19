import { useEffect, useState } from 'react';
import { LogOut, Plus, ShieldCheck, Trash2, UserCheck } from 'lucide-react';
import {
  AGE_GROUPS,
  classifyAgeGroup,
  type StudentDocument,
} from '../types/auth';
import {
  createStudentProfile,
  deactivateStudentProfile,
  hashStudentPin,
  listParentStudents,
  resetStudentPin,
} from '../firebase/studentService';
import { resendVerificationEmail } from '../firebase/authService';
import { useAuth } from './AuthContext';

const AVATAR_CHOICES = [
  'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/characters/girl_waving.png',
  'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/characters/hero_girl_books.png',
  'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/animals/lion.png',
  'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/animals/elephant.png',
  'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/animals/rabbit.png',
  'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/vocabulary/level-1/objects-living-things/birds/owl.png',
];

interface ParentDashboardProps {
  onOpenStudentDashboard: () => void;
}

export function ParentDashboard({ onOpenStudentDashboard }: ParentDashboardProps) {
  const { firebaseUser, profile, setActiveStudent, logout } = useAuth();
  const [students, setStudents] = useState<StudentDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  // Add child form
  const [fullName, setFullName] = useState('');
  const [preferredName, setPreferredName] = useState('');
  const [age, setAge] = useState(6);
  const [avatar, setAvatar] = useState(AVATAR_CHOICES[0]);
  const [pin, setPin] = useState('');

  // PIN login verification
  const [pinTarget, setPinTarget] = useState<StudentDocument | null>(null);
  const [pinInput, setPinInput] = useState('');
  const [pinAttempts, setPinAttempts] = useState(0);

  const load = async () => {
    if (!profile) return;
    setLoading(true);
    try {
      const list = await listParentStudents(profile.uid);
      setStudents(list.filter((s) => s.status !== 'inactive'));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load student profiles.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [profile?.uid]);

  const handleAddChild = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setError(null);
    try {
      await createStudentProfile(profile.uid, {
        fullName,
        preferredName,
        age,
        avatar,
        pin: pin || undefined,
      });
      setFullName('');
      setPreferredName('');
      setPin('');
      setAdding(false);
      setInfo('Child learning profile created!');
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create profile.');
    }
  };

  const handleEnterStudent = async (s: StudentDocument) => {
    if (!s.pinHash) {
      setActiveStudent(s);
      onOpenStudentDashboard();
      return;
    }
    setPinTarget(s);
    setPinInput('');
  };

  const handleVerifyPin = async () => {
    if (!pinTarget || !pinTarget.pinHash) return;
    if (pinAttempts >= 5) {
      setError('Too many attempts. Please reset the PIN.');
      return;
    }
    const candidate = await hashStudentPin(pinInput, pinTarget.loginIdentifier);
    if (candidate === pinTarget.pinHash) {
      setPinAttempts(0);
      setActiveStudent(pinTarget);
      setPinTarget(null);
      onOpenStudentDashboard();
    } else {
      setPinAttempts((a) => a + 1);
      setError('Incorrect PIN. Please try again.');
    }
  };

  const handleDeactivate = async (id: string) => {
    if (!window.confirm('Deactivate this child profile? Learning history is retained safely.')) return;
    await deactivateStudentProfile(id);
    await load();
  };

  const handleResetPin = async (s: StudentDocument) => {
    const newPin = window.prompt('Enter a new 4–6 digit PIN:');
    if (!newPin) return;
    try {
      await resetStudentPin(s.id, s.loginIdentifier, newPin);
      setInfo(`PIN updated for ${s.preferredName || s.fullName}.`);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid PIN.');
    }
  };

  const autoGroup = AGE_GROUPS[classifyAgeGroup(age)];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="storybook-shadow mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[30px] border-2 border-[#FFD978] bg-[#FFF4DB] p-6">
        <div>
          <span className="text-xs font-extrabold tracking-wider text-[#5D4622] uppercase">
            Parent Dashboard
          </span>
          <h1 className="font-display text-3xl font-bold text-[#3B2F2F]">
            Welcome, {profile?.fullName}
          </h1>
          {firebaseUser && !firebaseUser.emailVerified && (
            <button
              type="button"
              onClick={() => resendVerificationEmail(firebaseUser).then(() => setInfo('Verification email sent!'))}
              className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#F28B55]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Verify your email</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F28B55] px-5 py-2.5 font-display text-sm font-bold text-white"
          >
            <Plus className="h-4 w-4" />
            <span>Add Child</span>
          </button>
          <button
            type="button"
            onClick={logout}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#EADBC8] bg-white px-4 py-2.5 text-sm font-bold text-[#6E5D57]"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded-2xl border border-[#E98779] bg-[#FDF1EF] px-4 py-3 text-sm font-bold text-[#8A3B31]">
          {error}
        </div>
      )}
      {info && (
        <div className="mb-4 rounded-2xl border border-[#B9DED1] bg-[#EEF8F4] px-4 py-3 text-sm font-bold text-[#265147]">
          {info}
        </div>
      )}

      {/* Onboarding / Empty State */}
      {!loading && students.length === 0 && !adding && (
        <div className="rounded-[28px] border-2 border-dashed border-[#FFD978] bg-[#FFF4DB]/50 p-10 text-center">
          <h2 className="font-display text-2xl font-bold text-[#3B2F2F]">
            Let's Create Your Child's Learning Profile!
          </h2>
          <p className="mt-2 text-sm font-medium text-[#6E5D57]">
            Add one or more children to unlock age-matched learning worlds and progress tracking.
          </p>
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="mt-5 cursor-pointer rounded-full bg-[#F28B55] px-7 py-3 font-display text-base font-bold text-white"
          >
            Create First Profile
          </button>
        </div>
      )}

      {/* Children Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {students.map((s) => {
          const ag = AGE_GROUPS[s.ageGroup];
          return (
            <div
              key={s.id}
              className="storybook-card-shadow flex flex-col items-center rounded-[28px] border-2 border-[#EADBC8] bg-white p-6 text-center"
            >
              <img
                src={s.avatar}
                alt={s.fullName}
                className="mb-3 h-24 w-24 rounded-full border-2 border-[#FFD978] bg-[#FFF4DB] object-contain p-2"
              />
              <h3 className="font-display text-xl font-bold text-[#3B2F2F]">
                {s.preferredName || s.fullName}
              </h3>
              <p className="text-xs font-bold text-[#4F988F]">
                Age {s.age} • {ag.label}: {ag.title}
              </p>
              <p className="mt-1 text-[11px] font-semibold text-[#6E5D57]">
                ID: {s.loginIdentifier}
              </p>

              <button
                type="button"
                onClick={() => handleEnterStudent(s)}
                className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#76BDB5] py-2.5 font-display text-sm font-bold text-white"
              >
                <UserCheck className="h-4 w-4" />
                <span>Start Learning</span>
              </button>

              <div className="mt-3 flex gap-3 text-xs font-bold text-[#6E5D57]">
                <button type="button" onClick={() => handleResetPin(s)} className="cursor-pointer hover:text-[#3B2F2F]">
                  Reset PIN
                </button>
                <button
                  type="button"
                  onClick={() => handleDeactivate(s.id)}
                  className="inline-flex cursor-pointer items-center gap-1 text-[#B34335]"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>Deactivate</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Child Modal */}
      {adding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2F2F]/40 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleAddChild}
            className="storybook-shadow w-full max-w-lg rounded-[28px] border-2 border-[#FFD978] bg-[#FFF9EF] p-6 sm:p-8 space-y-4"
          >
            <h2 className="font-display text-2xl font-bold text-[#3B2F2F]">
              Let's Create Your Child's Learning Profile!
            </h2>
            <input
              required
              placeholder="Student Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-2xl border-2 border-[#EADBC8] bg-white px-4 py-3 font-semibold"
            />
            <input
              placeholder="Preferred Name (optional)"
              value={preferredName}
              onChange={(e) => setPreferredName(e.target.value)}
              className="w-full rounded-2xl border-2 border-[#EADBC8] bg-white px-4 py-3 font-semibold"
            />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-extrabold text-[#6E5D57] uppercase">Age</label>
                <select
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="mt-1 w-full rounded-2xl border-2 border-[#EADBC8] bg-white px-4 py-3 font-bold"
                >
                  {[5, 6, 7, 8, 9, 10].map((n) => (
                    <option key={n} value={n}>{n} years old</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-extrabold text-[#6E5D57] uppercase">Auto Group</label>
                <div className="mt-1 rounded-2xl border-2 border-[#B9DED1] bg-[#EEF8F4] px-3 py-3 text-xs font-extrabold text-[#265147]">
                  {autoGroup.label}: {autoGroup.title} ({autoGroup.range})
                </div>
              </div>
            </div>
            <div>
              <label className="text-xs font-extrabold text-[#6E5D57] uppercase">
                Choose an Avatar
              </label>
              <div className="mt-2 grid grid-cols-6 gap-2">
                {AVATAR_CHOICES.map((url) => (
                  <button
                    key={url}
                    type="button"
                    onClick={() => setAvatar(url)}
                    className={`cursor-pointer rounded-2xl border-2 bg-white p-1 ${
                      avatar === url ? 'border-[#F28B55] ring-2 ring-[#FFD978]' : 'border-[#EADBC8]'
                    }`}
                  >
                    <img src={url} alt="" className="h-10 w-10 object-contain" />
                  </button>
                ))}
              </div>
            </div>
            <input
              placeholder="Optional 4–6 digit PIN (stored hashed)"
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className="w-full rounded-2xl border-2 border-[#EADBC8] bg-white px-4 py-3 font-semibold"
            />
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setAdding(false)}
                className="cursor-pointer rounded-full border-2 border-[#EADBC8] bg-white px-6 py-2.5 font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 cursor-pointer rounded-full bg-[#F28B55] py-2.5 font-display text-base font-bold text-white"
              >
                Save Profile
              </button>
            </div>
          </form>
        </div>
      )}

      {/* PIN Modal */}
      {pinTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2F2F]/40 p-4 backdrop-blur-xs">
          <div className="storybook-shadow w-full max-w-sm rounded-[28px] border-2 border-[#76BDB5] bg-[#FFF9EF] p-6 text-center space-y-4">
            <h3 className="font-display text-2xl font-bold text-[#3B2F2F]">
              Enter PIN for {pinTarget.preferredName || pinTarget.fullName}
            </h3>
            <input
              type="password"
              inputMode="numeric"
              placeholder="4–6 digit PIN"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className="w-full rounded-2xl border-2 border-[#EADBC8] bg-white px-4 py-3 text-center text-2xl font-bold tracking-widest"
            />
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setPinTarget(null)}
                className="flex-1 cursor-pointer rounded-full border-2 border-[#EADBC8] bg-white py-2.5 font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleVerifyPin}
                className="flex-1 cursor-pointer rounded-full bg-[#76BDB5] py-2.5 font-display font-bold text-white"
              >
                Enter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
