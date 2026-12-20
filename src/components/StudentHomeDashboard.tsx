import { useMemo } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  LogIn,
  Settings,
  Sparkles,
  Star,
  Trophy,
  Users,
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { AGE_GROUPS } from '../types/auth';
import { isCustomPhotoAvatar } from '../data/avatarCatalog';
import { loadLevel1Progress } from '../vocabulary/level1/progressStore';
import { loadLevel2Progress } from '../vocabulary/level2/progressStore';

export type DashboardRouteTarget =
  | '/english'
  | '/english/alphabets'
  | '/english/phonics'
  | '/english/vocabulary'
  | '/english/grammar'
  | '/english/stories'
  | '/mathematics'
  | '/library'
  | '/settings'
  | '/account';

interface StudentHomeDashboardProps {
  onNavigate: (target: DashboardRouteTarget) => void;
}

const R2_BASE = 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images';

interface AlphabetStorage {
  done?: Record<string, { stars?: number }>;
  streak?: number;
  cards?: string[];
}

interface PhonicsStorage {
  profiles?: Array<{
    id?: string;
    stars?: number;
    streak?: number;
    completedUnits?: number[];
    satpinProgress?: { completedSteps?: string[] };
  }>;
  activeProfileId?: string;
}

function readAlphabetProgress() {
  try {
    const raw = localStorage.getItem('eak3');
    if (!raw) return { completed: 0, total: 50, stars: 0, streak: 0, stickers: 0 };
    const data = JSON.parse(raw) as AlphabetStorage;
    const doneEntries = Object.values(data.done ?? {});
    return {
      completed: doneEntries.length,
      total: 50, // 6 units across My First Alphabet Workbook
      stars: doneEntries.reduce((sum, d) => sum + (d.stars ?? 0), 0),
      streak: data.streak ?? 0,
      stickers: data.cards?.length ?? 0,
    };
  } catch {
    return { completed: 0, total: 50, stars: 0, streak: 0, stickers: 0 };
  }
}

function readPhonicsProgress() {
  try {
    const raw = localStorage.getItem('edtechra_phonics_v1');
    if (!raw) return { completed: 0, total: 24, stars: 0, streak: 0 };
    const data = JSON.parse(raw) as PhonicsStorage;
    const profiles = data.profiles ?? [];
    const active =
      profiles.find((p: { id?: string }) => p.id === data.activeProfileId) ?? profiles[0];
    if (!active) return { completed: 0, total: 24, stars: 0, streak: 0 };
    const satpinSteps = active.satpinProgress?.completedSteps?.length ?? 0;
    const units = active.completedUnits?.length ?? 0;
    return {
      completed: satpinSteps + units,
      total: 24,
      stars: active.stars ?? 0,
      streak: active.streak ?? 0,
    };
  } catch {
    return { completed: 0, total: 24, stars: 0, streak: 0 };
  }
}

export function StudentHomeDashboard({ onNavigate }: StudentHomeDashboardProps) {
  const { firebaseUser, profile, activeStudent, displayName, displayAvatar } = useAuth();
  const avatarIsPhoto = isCustomPhotoAvatar(displayAvatar);

  const overview = useMemo(() => {
    const alpha = readAlphabetProgress();
    const phonics = readPhonicsProgress();
    const l1 = loadLevel1Progress();
    const l2 = loadLevel2Progress();

    const l1Units = Object.values(l1.units);
    const l2Units = Object.values(l2.units);

    const vocabCompleted =
      l1Units.reduce((s, u) => s + u.completedActivityIds.length, 0) +
      l2Units.reduce((s, u) => s + u.completedActivityIds.length, 0);
    const vocabTotal = 50 * 8; // 50 units × 8 activities
    const vocabWords =
      new Set(l1Units.flatMap((u) => u.learnedItemIds)).size +
      new Set(l2Units.flatMap((u) => u.introducedItemIds)).size;
    const vocabStars =
      l2Units.reduce((s, u) => s + u.starsEarned, 0) +
      l1Units.reduce((s, u) => s + u.completedActivityIds.length, 0);

    const programmes = [
      {
        id: 'alphabet',
        title: 'Alphabet Adventure',
        description: 'Uppercase & lowercase A–Z, tracing, letter order & sounds',
        image: `${R2_BASE}/vocabulary/level-1/objects-living-things/school-objects/book.png`,
        bg: 'bg-[#FFF4DB]',
        border: 'border-[#FFD978]',
        completed: alpha.completed,
        total: alpha.total,
        pct: Math.min(100, Math.round((alpha.completed / alpha.total) * 100)),
        extra: `${alpha.stickers} / 78 stickers`,
        target: '/english/alphabets' as const,
      },
      {
        id: 'phonics',
        title: 'Phonics Adventure',
        description: 'Letter sounds, blending, CVC words & reading stories',
        image: `${R2_BASE}/vocabulary/level-1/objects-living-things/birds/parrot.png`,
        bg: 'bg-[#EEF8F4]',
        border: 'border-[#B9DED1]',
        completed: phonics.completed,
        total: phonics.total,
        pct: Math.min(100, Math.round((phonics.completed / phonics.total) * 100)),
        extra: `${phonics.stars} phonics stars`,
        target: '/english/phonics' as const,
      },
      {
        id: 'vocabulary',
        title: 'Vocabulary Adventure',
        description: 'Level 1 & Level 2 picture words, listening & challenges',
        image: `${R2_BASE}/vocabulary/level-1/objects-living-things/fruits/apple.png`,
        bg: 'bg-[#FEF3EC]',
        border: 'border-[#F28B55]/60',
        completed: vocabCompleted,
        total: vocabTotal,
        pct: Math.min(100, Math.round((vocabCompleted / vocabTotal) * 100)),
        extra: `${vocabWords} words explored`,
        target: '/english/vocabulary' as const,
      },
      {
        id: 'numbers',
        title: 'Numbers Adventure',
        description: 'Little Garden Maths, counting, addition & puzzles',
        image: `${R2_BASE}/subjects/mathematics.png`,
        bg: 'bg-[#EEF7FC]',
        border: 'border-[#B9DDF0]',
        completed: 0,
        total: 10,
        pct: 0,
        extra: 'Interactive garden maths',
        target: '/mathematics' as const,
      },
    ];

    const totalCompletedLessons = alpha.completed + phonics.completed + vocabCompleted;
    const totalAvailableLessons = alpha.total + phonics.total + vocabTotal + 10;
    const overallPct = Math.min(
      100,
      Math.round((totalCompletedLessons / Math.max(1, totalAvailableLessons)) * 100)
    );
    const totalStars = alpha.stars + phonics.stars + vocabStars;
    const bestStreak = Math.max(alpha.streak, phonics.streak);

    return {
      programmes,
      totalProgrammes: programmes.length,
      totalCompletedLessons,
      overallPct,
      totalStars,
      bestStreak,
      vocabWords,
      alphaStickers: alpha.stickers,
    };
  }, []);

  const badges = useMemo(
    () => [
      {
        id: 'first-lesson',
        title: 'First Step',
        desc: 'Complete your first lesson',
        unlocked: overview.totalCompletedLessons >= 1,
        color: 'bg-[#FFF4DB] border-[#FFD978]',
      },
      {
        id: 'word-explorer',
        title: 'Word Explorer',
        desc: 'Learn your first 5 words',
        unlocked: overview.vocabWords >= 5,
        color: 'bg-[#EEF8F4] border-[#B9DED1]',
      },
      {
        id: 'star-collector',
        title: 'Star Collector',
        desc: 'Earn 10 learning stars',
        unlocked: overview.totalStars >= 10,
        color: 'bg-[#EEF7FC] border-[#B9DDF0]',
      },
      {
        id: 'sticker-fan',
        title: 'Sticker Collector',
        desc: 'Win 3 alphabet stickers',
        unlocked: overview.alphaStickers >= 3,
        color: 'bg-[#F5F0FB] border-[#D9CBEF]',
      },
    ],
    [overview]
  );

  const ageGroupLabel = activeStudent
    ? `${AGE_GROUPS[activeStudent.ageGroup].label}: ${AGE_GROUPS[activeStudent.ageGroup].title}`
    : profile?.role === 'teacher'
      ? 'Teacher Account'
      : profile?.role === 'parent'
        ? 'Parent Account'
        : 'Young Explorer';

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Student Overview Banner */}
      <section className="storybook-shadow relative overflow-hidden rounded-[32px] border-2 border-[#FFD978] bg-[#FFF4DB] p-6 sm:p-8">
        <img
          src={`${R2_BASE}/decorations/flowers.png`}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -bottom-4 hidden h-28 w-28 object-contain opacity-30 sm:block"
        />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border-4 border-white bg-white shadow-md sm:h-24 sm:w-24">
              <img
                src={displayAvatar}
                alt={displayName}
                className={`h-full w-full ${avatarIsPhoto ? 'object-cover' : 'object-contain p-1'}`}
              />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-[#4F988F] shadow-sm">
                <Star className="h-3.5 w-3.5 fill-[#FFD978] text-[#D49B22]" />
                <span>{ageGroupLabel}</span>
              </span>
              <h1 className="mt-2 font-display text-3xl font-bold text-[#3B2F2F] sm:text-4xl">
                Welcome back, {displayName.split(' ')[0]}!
              </h1>
              <p className="mt-1 text-sm font-medium text-[#6E5D57] sm:text-base">
                {overview.totalCompletedLessons > 0
                  ? `You completed ${overview.totalCompletedLessons} lessons and earned ${overview.totalStars} stars across ${overview.totalProgrammes} programmes.`
                  : 'All your learning progress, stars, and streaks are tracked right here.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('/settings')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#EADBC8] bg-white px-4 py-2.5 text-sm font-bold text-[#3B2F2F] transition-colors hover:bg-[#FFF9EF]"
            >
              <Settings className="h-4 w-4 text-[#F28B55]" />
              <span>Edit Profile</span>
            </button>

            {firebaseUser && (profile?.role === 'parent' || profile?.role === 'teacher') ? (
              <button
                type="button"
                onClick={() => onNavigate('/account')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#76BDB5] px-4 py-2.5 text-sm font-bold text-white shadow-sm"
              >
                <Users className="h-4 w-4" />
                <span>{profile.role === 'parent' ? 'Manage Children' : 'Teacher Portal'}</span>
              </button>
            ) : !firebaseUser ? (
              <button
                type="button"
                onClick={() => onNavigate('/account')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F28B55] px-4 py-2.5 text-sm font-bold text-white shadow-sm"
              >
                <LogIn className="h-4 w-4" />
                <span>Sign In</span>
              </button>
            ) : null}
          </div>
        </div>
      </section>

      {/* Centralized Student Overview Stats */}
      <section className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-5">
        <div className="storybook-card-shadow rounded-3xl border-2 border-[#EADBC8] bg-white p-5">
          <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFF9EF]">
            <BookOpen className="h-5 w-5 text-[#F28B55]" />
          </div>
          <p className="font-display text-3xl font-bold text-[#3B2F2F]">
            {overview.totalProgrammes}
          </p>
          <p className="text-xs font-bold text-[#6E5D57]">Programmes</p>
        </div>

        <div className="storybook-card-shadow rounded-3xl border-2 border-[#B9DED1]/80 bg-white p-5">
          <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EEF8F4]">
            <Sparkles className="h-5 w-5 text-[#4F988F]" />
          </div>
          <p className="font-display text-3xl font-bold text-[#3B2F2F]">{overview.overallPct}%</p>
          <p className="text-xs font-bold text-[#6E5D57]">Overall Progress</p>
        </div>

        <div className="storybook-card-shadow rounded-3xl border-2 border-[#B9DDF0]/80 bg-white p-5">
          <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EEF7FC]">
            <CheckCircle2 className="h-5 w-5 text-[#437596]" />
          </div>
          <p className="font-display text-3xl font-bold text-[#3B2F2F]">
            {overview.totalCompletedLessons}
          </p>
          <p className="text-xs font-bold text-[#6E5D57]">Completed Lessons</p>
        </div>

        <div className="storybook-card-shadow rounded-3xl border-2 border-[#FFD978]/80 bg-white p-5">
          <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFF4DB]">
            <Star className="h-5 w-5 fill-[#FFD978] text-[#D49B22]" />
          </div>
          <p className="font-display text-3xl font-bold text-[#3B2F2F]">{overview.totalStars}</p>
          <p className="text-xs font-bold text-[#6E5D57]">Total Stars</p>
        </div>

        <div className="storybook-card-shadow col-span-2 rounded-3xl border-2 border-[#D9CBEF]/80 bg-white p-5 lg:col-span-1">
          <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F5F0FB]">
            <Flame className="h-5 w-5 text-[#7C5DA6]" />
          </div>
          <p className="font-display text-3xl font-bold text-[#3B2F2F]">{overview.bestStreak}</p>
          <p className="text-xs font-bold text-[#6E5D57]">Day Streak</p>
        </div>
      </section>

      {/* My Learning Programmes */}
      <section className="mt-10">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#3B2F2F] sm:text-3xl">
              My Learning Programmes
            </h2>
            <p className="text-sm font-medium text-[#6E5D57]">
              Continue where you left off across all your adventures.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/library')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#EADBC8] bg-white px-4 py-2 text-xs font-extrabold text-[#3B2F2F] hover:bg-[#FFF4DB]"
          >
            <span>Browse Full Library</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#F28B55]" />
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {overview.programmes.map((prog) => (
            <div
              key={prog.id}
              className={`storybook-card-shadow flex flex-col rounded-[28px] border-2 p-5 ${prog.bg} ${prog.border}`}
            >
              <div className="mb-4 flex h-32 items-center justify-center rounded-2xl bg-white/80 p-3">
                <img
                  src={prog.image}
                  alt={prog.title}
                  className="h-full w-full object-contain"
                />
              </div>

              <h3 className="font-display text-xl font-bold text-[#3B2F2F]">{prog.title}</h3>
              <p className="mt-1 flex-1 text-xs font-semibold text-[#6E5D57]">{prog.description}</p>

              <div className="mt-4 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-[#3B2F2F]">
                  <span>
                    {prog.completed} / {prog.total} lessons
                  </span>
                  <span className="text-[#4F988F]">{prog.pct}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/80">
                  <div
                    className="h-full rounded-full bg-[#76BDB5] transition-all duration-500"
                    style={{ width: `${prog.pct}%` }}
                  />
                </div>
                <p className="text-[11px] font-semibold text-[#6E5D57]">{prog.extra}</p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate(prog.target)}
                className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F28B55] py-2.5 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <span>{prog.completed > 0 ? 'Continue Learning' : 'Start Learning'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements & Sticker Overview */}
      <section className="mt-10 grid gap-5 lg:grid-cols-3">
        <div className="storybook-card-shadow rounded-[28px] border-2 border-[#EADBC8] bg-white p-6 lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <Trophy className="h-5 w-5 text-[#F28B55]" />
            <h2 className="font-display text-xl font-bold text-[#3B2F2F]">
              Achievements & Badges
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`flex items-center gap-3.5 rounded-2xl border-2 p-3.5 ${
                  badge.unlocked
                    ? badge.color
                    : 'border-[#EADBC8]/70 bg-[#FFF9EF]/70 opacity-65'
                }`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                  <Award
                    className={`h-6 w-6 ${
                      badge.unlocked ? 'text-[#F28B55]' : 'text-[#B5A8A2]'
                    }`}
                  />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#3B2F2F]">{badge.title}</p>
                  <p className="text-xs font-semibold text-[#6E5D57]">
                    {badge.unlocked ? 'Unlocked!' : badge.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="storybook-card-shadow rounded-[28px] border-2 border-[#B9DED1] bg-[#EEF8F4] p-6">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#4F988F]" />
            <h2 className="font-display text-xl font-bold text-[#3B2F2F]">More English</h2>
          </div>
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('/english/stories')}
              className="flex cursor-pointer items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#3B2F2F] shadow-sm transition-transform hover:translate-x-0.5"
            >
              <span>Storybook Reading Library</span>
              <ArrowRight className="h-4 w-4 text-[#F28B55]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/english/grammar')}
              className="flex cursor-pointer items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#3B2F2F] shadow-sm transition-transform hover:translate-x-0.5"
            >
              <span>Grammar Explorer</span>
              <ArrowRight className="h-4 w-4 text-[#F28B55]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/english')}
              className="flex cursor-pointer items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#3B2F2F] shadow-sm transition-transform hover:translate-x-0.5"
            >
              <span>English World Hub</span>
              <ArrowRight className="h-4 w-4 text-[#F28B55]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
