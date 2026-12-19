import { useEffect, useState } from 'react';
import { Clock, LogOut, Plus } from 'lucide-react';
import {
  createClassroom,
  listTeacherClassrooms,
} from '../firebase/classroomService';
import type { ClassroomDocument } from '../types/auth';
import { useAuth } from './AuthContext';

export function TeacherDashboard() {
  const { profile, logout } = useAuth();
  const [classrooms, setClassrooms] = useState<ClassroomDocument[]>([]);
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');
  const [ageGroup, setAgeGroup] = useState('7–8');
  const [desc, setDesc] = useState('');

  useEffect(() => {
    if (profile?.accountStatus === 'active') {
      listTeacherClassrooms(profile.uid).then(setClassrooms).catch(() => {});
    }
  }, [profile?.uid, profile?.accountStatus]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    const created = await createClassroom(profile.uid, {
      classroomName: name,
      ageGroup,
      description: desc,
    });
    setClassrooms((prev) => [created, ...prev]);
    setName('');
    setDesc('');
    setCreating(false);
  };

  if (profile?.accountStatus === 'pending_approval') {
    return (
      <div className="mx-auto max-w-xl px-4 py-14 text-center">
        <div className="storybook-shadow rounded-[32px] border-2 border-[#B9DDF0] bg-[#EEF7FC] p-10">
          <Clock className="mx-auto h-12 w-12 text-[#437596]" />
          <h1 className="mt-4 font-display text-3xl font-bold text-[#3B2F2F]">
            Application Pending Approval
          </h1>
          <p className="mt-3 text-sm font-medium text-[#6E5D57]">
            Thank you for applying as a teacher, <strong>{profile.fullName}</strong>. An
            administrator will review your application before classroom management features are
            unlocked.
          </p>
          <button
            type="button"
            onClick={logout}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#EADBC8] bg-white px-6 py-2.5 text-sm font-bold text-[#3B2F2F]"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="storybook-shadow mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[30px] border-2 border-[#B9DDF0] bg-[#EEF7FC] p-6">
        <div>
          <span className="text-xs font-extrabold tracking-wider text-[#437596] uppercase">
            Teacher Dashboard
          </span>
          <h1 className="font-display text-3xl font-bold text-[#3B2F2F]">
            {profile?.fullName}
          </h1>
        </div>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => setCreating(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F28B55] px-5 py-2.5 font-display text-sm font-bold text-white"
          >
            <Plus className="h-4 w-4" />
            <span>Create Classroom</span>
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

      {creating && (
        <form onSubmit={handleCreate} className="mb-6 rounded-[24px] border-2 border-[#FFD978] bg-[#FFF4DB] p-6 space-y-3">
          <input
            required
            placeholder="Classroom Name (e.g. Grade 2 English)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-2xl border border-[#EADBC8] bg-white px-4 py-2.5 font-semibold"
          />
          <select
            value={ageGroup}
            onChange={(e) => setAgeGroup(e.target.value)}
            className="w-full rounded-2xl border border-[#EADBC8] bg-white px-4 py-2.5 font-semibold"
          >
            <option value="5–6">5–6 (Level 1)</option>
            <option value="7–8">7–8 (Level 2)</option>
            <option value="9–10">9–10 (Level 3)</option>
          </select>
          <input
            placeholder="Description (optional)"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full rounded-2xl border border-[#EADBC8] bg-white px-4 py-2.5 font-semibold"
          />
          <button type="submit" className="cursor-pointer rounded-full bg-[#76BDB5] px-6 py-2.5 font-display font-bold text-white">
            Save Classroom
          </button>
        </form>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {classrooms.map((c) => (
          <div key={c.id} className="rounded-[26px] border-2 border-[#EADBC8] bg-white p-5">
            <h3 className="font-display text-xl font-bold text-[#3B2F2F]">{c.classroomName}</h3>
            <p className="text-xs font-bold text-[#4F988F]">Age Group: {c.ageGroup}</p>
            <p className="mt-2 rounded-xl bg-[#FFF4DB] px-3 py-1.5 text-center font-mono text-sm font-extrabold text-[#3B2F2F]">
              Code: {c.invitationCode}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
