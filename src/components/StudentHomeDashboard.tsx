import { useMemo } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Flame,
  Gamepad2,
  LogIn,
  Map,
  Music,
  Settings,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
  Zap,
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
  | '/english/phonics/songs'
  | '/english/phonics/reading'
  | '/english/phonics/games'
  | '/english/phonics/rewards'
  | '/english/phonics/journey'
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

interface PhonicsProfileData {
  id?: string;
  xp?: number;
  coins?: number;
  stars?: number;
  streakDays?: number;
  streak?: number;
  completedUnits?: number[];
  satpinProgress?: { completedSteps?: string[] };
  dailyQuest?: { completedCount?: number; targetCount?: number };
}

interface PhonicsStorage {
  profiles?: PhonicsProfileData[];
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
      total: 50,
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
    if (!raw) {
      return {
        completed: 0,
        total: 24,
        xp: 0,
        coins: 0,
        stars: 0,
        streak: 0,
        stageLabel: 'Stage 1',
        levelLabel: 'Level 1',
        dailyDone: 0,
        dailyTarget: 3,
      };
    }
    const data = JSON.parse(raw) as PhonicsStorage;
    const profiles = data.profiles ?? [];
    const active = profiles.find((p) => p.id === data.activeProfileId) ?? profiles[0];
    if (!active) {
      return {
        completed: 0,
        total: 24,
        xp: 0,
        coins: 0,
        stars: 0,
        streak: 0,
        stageLabel: 'Stage 1',
        levelLabel: 'Level 1',
        dailyDone: 0,
        dailyTarget: 3,
      };
    }
    const satpinSteps = active.satpinProgress?.completedSteps?.length ?? 0;
    const units = active.completedUnits?.length ?? 0;
    const completed = satpinSteps + units;
    const stageNum = completed >= 8 ? 2 : 1;
    const levelNum = completed >= 8 ? Math.max(1, completed - 7) : Math.min(8, completed + 1);
    return {
      completed,
      total: 24,
      xp: active.xp ?? 0,
      coins: active.coins ?? 0,
      stars: active.stars ?? 0,
      streak: active.streakDays ?? active.streak ?? 0,
      stageLabel: `Stage ${stageNum}`,
      levelLabel: `Level ${levelNum}`,
      dailyDone: active.dailyQuest?.completedCount ?? 0,
      dailyTarget: active.dailyQuest?.targetCount ?? 3,
    };
  } catch {
    return {
      completed: 0,
      total: 24,
      xp: 0,
      coins: 0,
      stars: 0,
      streak: 0,
      stageLabel: 'Stage 1',
      levelLabel: 'Level 1',
      dailyDone: 0,
      dailyTarget: 3,
    };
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
    const vocabTotal = 50 * 8;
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
        stage: 'A–Z Workbook',
        level: '6 Units',
        image: `${R2_BASE}/vocabulary/level-1/objects-living-things/school-objects/book.png`,
        completed: alpha.completed,
        total: alpha.total,
        pct: Math.min(100, Math.round((alpha.completed / alpha.total) * 100)),
        extra: `${alpha.stickers} / 78 stickers`,
        target: '/english/alphabets' as const,
      },
      {
        id: 'phonics',
        title: 'Phonics Adventure',
        stage: phonics.stageLabel,
        level: phonics.levelLabel,
        image: `${R2_BASE}/vocabulary/level-1/objects-living-things/birds/parrot.png`,
        completed: phonics.completed,
        total: phonics.total,
        pct: Math.min(100, Math.round((phonics.completed / phonics.total) * 100)),
        extra: `${phonics.xp} XP · ${phonics.coins} gems`,
        target: '/english/phonics' as const,
      },
      {
        id: 'vocabulary',
        title: 'Vocabulary Adventure',
        stage: 'Levels 1 & 2',
        level: '50 Units',
        image: `${R2_BASE}/vocabulary/level-1/objects-living-things/fruits/apple.png`,
        completed: vocabCompleted,
        total: vocabTotal,
        pct: Math.min(100, Math.round((vocabCompleted / vocabTotal) * 100)),
        extra: `${vocabWords} words explored`,
        target: '/english/vocabulary' as const,
      },
      {
        id: 'numbers',
        title: 'Numbers Adventure',
        stage: 'Garden Maths',
        level: 'Interactive',
        image: `${R2_BASE}/subjects/mathematics.png`,
        completed: 0,
        total: 10,
        pct: 0,
        extra: 'Counting & puzzles',
        target: '/mathematics' as const,
      },
    ];

    const totalStars = alpha.stars + phonics.stars + vocabStars;
    const totalXp = phonics.xp + alpha.stars * 10 + vocabStars * 10;
    const collectedRewards = alpha.stickers + phonics.coins;
    const streakDays = Math.max(alpha.streak, phonics.streak);
    const dailyPct = Math.min(
      100,
      Math.round((phonics.dailyDone / Math.max(1, phonics.dailyTarget)) * 100)
    );

    return {
      programmes,
      totalStars,
      totalXp,
      collectedRewards,
      streakDays,
      dailyDone: phonics.dailyDone,
      dailyTarget: phonics.dailyTarget,
      dailyRemaining: Math.max(0, phonics.dailyTarget - phonics.dailyDone),
      dailyPct,
      vocabWords,
      alphaStickers: alpha.stickers,
      totalCompleted: alpha.completed + phonics.completed + vocabCompleted,
    };
  }, []);

  const badges = useMemo(
    () => [
      {
        id: 'first-lesson',
        title: 'First Step',
        desc: 'Complete your first lesson',
        unlocked: overview.totalCompleted >= 1,
      },
      {
        id: 'word-explorer',
        title: 'Word Explorer',
        desc: 'Learn your first 5 words',
        unlocked: overview.vocabWords >= 5,
      },
      {
        id: 'star-collector',
        title: 'Star Collector',
        desc: 'Earn 10 learning stars',
        unlocked: overview.totalStars >= 10,
      },
      {
        id: 'sticker-fan',
        title: 'Sticker Collector',
        desc: 'Win 3 alphabet stickers',
        unlocked: overview.alphaStickers >= 3,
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
    <div className="min-h-screen bg-[#F1F7FF]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* 1. Student Overview Banner */}
        <section className="overflow-hidden rounded-[32px] bg-[#092B67] p-6 text-white shadow-lg sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border-4 border-[#FFC629] bg-white shadow-md sm:h-24 sm:w-24">
                <img
                  src={displayAvatar}
                  alt={displayName}
                  className={`h-full w-full ${avatarIsPhoto ? 'object-cover' : 'object-contain p-1'}`}
                />
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-[#FFC629]">
                  <Star className="h-3.5 w-3.5 fill-[#FFC629] text-[#FFC629]" />
                  <span>{ageGroupLabel}</span>
                </span>
                <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
                  Welcome back, {displayName.split(' ')[0]}!
                </h1>
                <p className="mt-1 text-sm text-white/80">
                  All your learning progress, daily goals, XP, and rewards in one place.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('/settings')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white/15 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/25"
              >
                <Settings className="h-4 w-4 text-[#FFC629]" />
                <span>Edit Profile</span>
              </button>

              {firebaseUser && (profile?.role === 'parent' || profile?.role === 'teacher') ? (
                <button
                  type="button"
                  onClick={() => onNavigate('/account')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#16B9E8] px-4 py-2.5 text-sm font-bold text-[#092B67]"
                >
                  <Users className="h-4 w-4" />
                  <span>{profile.role === 'parent' ? 'Manage Children' : 'Teacher Portal'}</span>
                </button>
              ) : !firebaseUser ? (
                <button
                  type="button"
                  onClick={() => onNavigate('/account')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FFC629] px-4 py-2.5 text-sm font-bold text-[#092B67]"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Sign In</span>
                </button>
              ) : null}
            </div>
          </div>

          {/* Overview Metrics */}
          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/15 pt-5 sm:gap-4">
            <div className="rounded-2xl bg-white/10 p-3.5 sm:p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#16B9E8]">
                <Flame className="h-4 w-4 text-[#FFC629]" />
                <span>Day Streak</span>
              </div>
              <p className="mt-1 font-display text-2xl font-bold sm:text-3xl">
                {overview.streakDays}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3.5 sm:p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#16B9E8]">
                <Zap className="h-4 w-4 text-[#FFC629]" />
                <span>Total XP</span>
              </div>
              <p className="mt-1 font-display text-2xl font-bold sm:text-3xl">
                {overview.totalXp}
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3.5 sm:p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#16B9E8]">
                <Award className="h-4 w-4 text-[#FFC629]" />
                <span>Rewards</span>
              </div>
              <p className="mt-1 font-display text-2xl font-bold sm:text-3xl">
                {overview.collectedRewards}
              </p>
            </div>
          </div>
        </section>

        {/* 2. My Learning Journey */}
        <section className="mt-8">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#092B67]">
                My Learning Journey
              </h2>
              <p className="text-sm font-medium text-[#092B67]/70">
                Track every programme and jump right back in.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/english/phonics/journey')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1261C9]/20 bg-white px-4 py-2 text-xs font-extrabold text-[#1261C9] hover:bg-[#168FE5]/10"
            >
              <Map className="h-3.5 w-3.5" />
              <span>Phonics Full Roadmap</span>
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {overview.programmes.map((prog) => (
              <div
                key={prog.id}
                className="flex flex-col rounded-[28px] border border-[#1261C9]/15 bg-white p-5 shadow-sm"
              >
                <div className="mb-3 flex items-center justify-between text-[11px] font-extrabold">
                  <span className="rounded-full bg-[#F1F7FF] px-2.5 py-1 text-[#1261C9]">
                    {prog.stage}
                  </span>
                  <span className="text-[#092B67]/60">{prog.level}</span>
                </div>

                <div className="mb-4 flex h-28 items-center justify-center rounded-2xl bg-[#F1F7FF] p-3">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                <h3 className="font-display text-lg font-bold text-[#092B67]">{prog.title}</h3>

                <div className="mt-3 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#092B67]">
                    <span>
                      {prog.completed} / {prog.total} lessons
                    </span>
                    <span className="text-[#1261C9]">{prog.pct}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F1F7FF]">
                    <div
                      className="h-full rounded-full bg-[#168FE5] transition-all duration-500"
                      style={{ width: `${prog.pct}%` }}
                    />
                  </div>
                  <p className="text-[11px] font-semibold text-[#092B67]/60">{prog.extra}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(prog.target)}
                  className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1261C9] py-2.5 text-sm font-bold text-white transition hover:bg-[#092B67]"
                >
                  <span>{prog.completed > 0 ? 'Continue Learning' : 'Start Learning'}</span>
                  <ArrowRight className="h-4 w-4 text-[#FFC629]" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Daily Goals + 4. Practice & Games */}
        <section className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="rounded-[28px] border border-[#1261C9]/15 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-[#1261C9]" />
                <h2 className="font-display text-xl font-bold text-[#092B67]">
                  Daily Learning Goals
                </h2>
              </div>
              <span className="rounded-full bg-[#FFC629]/25 px-3 py-1 text-xs font-extrabold text-[#092B67]">
                {overview.dailyPct}%
              </span>
            </div>

            <div className="h-3 w-full overflow-hidden rounded-full bg-[#F1F7FF]">
              <div
                className="h-full rounded-full bg-[#16B9E8] transition-all duration-500"
                style={{ width: `${overview.dailyPct}%` }}
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-[#F1F7FF] p-3">
                <p className="font-display text-xl font-bold text-[#092B67]">
                  {overview.dailyTarget}
                </p>
                <p className="text-[11px] font-bold text-[#092B67]/65">Target</p>
              </div>
              <div className="rounded-2xl bg-[#F1F7FF] p-3">
                <p className="font-display text-xl font-bold text-[#1261C9]">
                  {overview.dailyDone}
                </p>
                <p className="text-[11px] font-bold text-[#092B67]/65">Completed</p>
              </div>
              <div className="rounded-2xl bg-[#F1F7FF] p-3">
                <p className="font-display text-xl font-bold text-[#092B67]">
                  {overview.dailyRemaining}
                </p>
                <p className="text-[11px] font-bold text-[#092B67]/65">Remaining</p>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-[#1261C9]/15 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Gamepad2 className="h-5 w-5 text-[#168FE5]" />
              <h2 className="font-display text-xl font-bold text-[#092B67]">Practice & Games</h2>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => onNavigate('/english/phonics/games')}
                className="flex cursor-pointer items-center justify-between rounded-2xl bg-[#F1F7FF] px-4 py-3 text-sm font-bold text-[#092B67] transition hover:bg-[#168FE5]/15"
              >
                <span className="inline-flex items-center gap-2">
                  <Gamepad2 className="h-4 w-4 text-[#1261C9]" />
                  Phonics Games
                </span>
                <ArrowRight className="h-4 w-4 text-[#168FE5]" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/english/phonics/songs')}
                className="flex cursor-pointer items-center justify-between rounded-2xl bg-[#F1F7FF] px-4 py-3 text-sm font-bold text-[#092B67] transition hover:bg-[#168FE5]/15"
              >
                <span className="inline-flex items-center gap-2">
                  <Music className="h-4 w-4 text-[#1261C9]" />
                  Phonics Songs
                </span>
                <ArrowRight className="h-4 w-4 text-[#168FE5]" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/english/phonics/reading')}
                className="flex cursor-pointer items-center justify-between rounded-2xl bg-[#F1F7FF] px-4 py-3 text-sm font-bold text-[#092B67] transition hover:bg-[#168FE5]/15"
              >
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-[#1261C9]" />
                  Reading Practice
                </span>
                <ArrowRight className="h-4 w-4 text-[#168FE5]" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/library')}
                className="flex cursor-pointer items-center justify-between rounded-2xl bg-[#F1F7FF] px-4 py-3 text-sm font-bold text-[#092B67] transition hover:bg-[#168FE5]/15"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#1261C9]" />
                  Full Library
                </span>
                <ArrowRight className="h-4 w-4 text-[#168FE5]" />
              </button>
            </div>
          </div>
        </section>

        {/* 5. Achievements & Rewards */}
        <section className="mt-8 rounded-[28px] border border-[#1261C9]/15 bg-white p-6 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-[#FFC629]" />
              <h2 className="font-display text-xl font-bold text-[#092B67]">
                Achievements & Rewards
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/english/phonics/rewards')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#FFC629] px-4 py-2 text-xs font-extrabold text-[#092B67]"
            >
              <Award className="h-3.5 w-3.5" />
              <span>View All Rewards</span>
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`flex items-center gap-3 rounded-2xl border p-3.5 ${
                  badge.unlocked
                    ? 'border-[#FFC629] bg-[#FFC629]/15'
                    : 'border-[#1261C9]/10 bg-[#F1F7FF]/70 opacity-65'
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                  <Award
                    className={`h-5 w-5 ${badge.unlocked ? 'text-[#1261C9]' : 'text-slate-400'}`}
                  />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#092B67]">{badge.title}</p>
                  <p className="text-[11px] font-semibold text-[#092B67]/65">
                    {badge.unlocked ? 'Unlocked!' : badge.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
