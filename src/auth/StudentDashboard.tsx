import { BookOpen, Calculator, LogOut, Sparkles, Star } from 'lucide-react';
import { AGE_GROUPS } from '../types/auth';
import { useAuth } from './AuthContext';

interface StudentDashboardProps {
  onNavigate: (path: '/english' | '/english/vocabulary' | '/english/grammar' | '/english/stories' | '/mathematics') => void;
  onExitStudent: () => void;
}

export function StudentDashboard({ onNavigate, onExitStudent }: StudentDashboardProps) {
  const { activeStudent } = useAuth();
  if (!activeStudent) return null;

  const group = AGE_GROUPS[activeStudent.ageGroup];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="storybook-shadow mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[30px] border-2 border-[#FFD978] bg-[#FFF4DB] p-6">
        <div className="flex items-center gap-4">
          <img
            src={activeStudent.avatar}
            alt={activeStudent.fullName}
            className="h-20 w-20 rounded-full border-2 border-white bg-white object-contain p-2 shadow-sm"
          />
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-0.5 text-xs font-extrabold text-[#4F988F]">
              <Star className="h-3.5 w-3.5 fill-[#FFD978] text-[#D49B22]" />
              <span>{group.label}: {group.title}</span>
            </span>
            <h1 className="mt-1 font-display text-3xl font-bold text-[#3B2F2F]">
              Hi, {activeStudent.preferredName || activeStudent.fullName}!
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={onExitStudent}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#EADBC8] bg-white px-4 py-2 text-sm font-bold text-[#6E5D57]"
        >
          <LogOut className="h-4 w-4" />
          <span>Switch Profile</span>
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: 'Vocabulary World', path: '/english/vocabulary' as const, bg: 'bg-[#FFF4DB]', border: 'border-[#FFD978]', Icon: Sparkles },
          { label: 'Grammar Adventures', path: '/english/grammar' as const, bg: 'bg-[#F5F0FB]', border: 'border-[#D9CBEF]', Icon: BookOpen },
          { label: 'Reading Corner', path: '/english/stories' as const, bg: 'bg-[#FEF3EC]', border: 'border-[#F28B55]/60', Icon: BookOpen },
          { label: 'Mathematics World', path: '/mathematics' as const, bg: 'bg-[#EEF7FC]', border: 'border-[#B9DDF0]', Icon: Calculator },
          { label: 'English Learning World', path: '/english' as const, bg: 'bg-[#EEF8F4]', border: 'border-[#B9DED1]', Icon: Sparkles },
        ].map(({ label, path, bg, border, Icon }) => (
          <button
            key={path}
            type="button"
            onClick={() => onNavigate(path)}
            className={`storybook-card-shadow flex cursor-pointer flex-col items-center rounded-[28px] border-2 p-7 text-center transition-all hover:-translate-y-1 ${bg} ${border}`}
          >
            <Icon className="mb-3 h-10 w-10 text-[#F28B55]" />
            <span className="font-display text-xl font-bold text-[#3B2F2F]">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
