import { useMemo } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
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

export function StudentHomeDashboard({ onNavigate }: StudentHomeDashboardProps) {
  const { firebaseUser, profile, activeStudent, displayName, displayAvatar } = useAuth();
  const avatarIsPhoto = isCustomPhotoAvatar(displayAvatar);

  const stats = useMemo(() => {
    const l1 = loadLevel1Progress();
    const l2 = loadLevel2Progress();

    const l1Units = Object.values(l1.units);
    const l2Units = Object.values(l2.units);

    const l1Words = new Set(l1Units.flatMap((u) => u.learnedItemIds)).size;
    const l2Words = new Set(l2Units.flatMap((u) => u.introducedItemIds)).size;
    const l2Mastered = new Set(l2Units.flatMap((u) => u.masteredItemIds)).size;

    const l1Activities = l1Units.reduce((sum, u) => sum + u.completedActivityIds.length, 0);
    const l2Activities = l2Units.reduce((sum, u) => sum + u.completedActivityIds.length, 0);

    const l1Correct = l1Units.reduce((sum, u) => sum + u.correctAnswers, 0);
    const l1Wrong = l1Units.reduce((sum, u) => sum + u.incorrectAttempts, 0);
    const l2Correct = l2Units.reduce((sum, u) => sum + u.correctAnswers, 0);
    const l2Wrong = l2Units.reduce((sum, u) => sum + u.incorrectAttempts, 0);

    const totalCorrect = l1Correct + l2Correct;
    const totalAttempts = totalCorrect + l1Wrong + l2Wrong;
    const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

    const starsEarned = l2Units.reduce((sum, u) => sum + u.starsEarned, 0) + l1Activities;
    const unitsCompleted =
      l1Units.filter((u) => u.completed).length + l2Units.filter((u) => u.completed).length;

    return {
      totalWords: l1Words + l2Words,
      l1Words,
      l2Words,
      l2Mastered,
      totalActivities: l1Activities + l2Activities,
      unitsCompleted,
      starsEarned,
      accuracy,
      hasProgress: l1Activities + l2Activities + l1Words + l2Words > 0,
    };
  }, []);

  const badges = useMemo(
    () => [
      {
        id: 'first-word',
        title: 'Word Explorer',
        desc: 'Learn your first 5 words',
        unlocked: stats.totalWords >= 5,
        color: 'bg-[#FFF4DB] border-[#FFD978]',
      },
      {
        id: 'activity-star',
        title: 'Active Learner',
        desc: 'Complete 3 activities',
        unlocked: stats.totalActivities >= 3,
        color: 'bg-[#EEF8F4] border-[#B9DED1]',
      },
      {
        id: 'star-collector',
        title: 'Star Collector',
        desc: 'Earn 10 learning stars',
        unlocked: stats.starsEarned >= 10,
        color: 'bg-[#EEF7FC] border-[#B9DDF0]',
      },
      {
        id: 'unit-hero',
        title: 'Unit Champion',
        desc: 'Finish your first full unit',
        unlocked: stats.unitsCompleted >= 1,
        color: 'bg-[#F5F0FB] border-[#D9CBEF]',
      },
    ],
    [stats]
  );

  const subjects = [
    {
      id: 'english',
      title: 'English World',
      subtitle: 'Alphabets, phonics, vocabulary, grammar & stories',
      image: `${R2_BASE}/subjects/english.png`,
      bg: 'bg-[#FFF4DB]',
      border: 'border-[#FFD978]',
      target: '/english' as const,
      meta: `${stats.totalWords} words explored`,
    },
    {
      id: 'vocabulary',
      title: 'Vocabulary Adventure',
      subtitle: 'Level 1 & Level 2 interactive word worlds',
      image: `${R2_BASE}/vocabulary/level-1/objects-living-things/fruits/apple.png`,
      bg: 'bg-[#EEF8F4]',
      border: 'border-[#B9DED1]',
      target: '/english/vocabulary' as const,
      meta: `${stats.totalActivities} activities done`,
    },
    {
      id: 'stories',
      title: 'Storybook Library',
      subtitle: 'Illustrated read-along stories with audio',
      image: `${R2_BASE}/subjects/english.png`,
      bg: 'bg-[#FEF3EC]',
      border: 'border-[#F28B55]/60',
      target: '/english/stories' as const,
      meta: 'Listen & read along',
    },
    {
      id: 'mathematics',
      title: 'Mathematics World',
      subtitle: 'Little Garden Maths, counting & puzzles',
      image: `${R2_BASE}/subjects/math.png`,
      bg: 'bg-[#EEF7FC]',
      border: 'border-[#B9DDF0]',
      target: '/mathematics' as const,
      meta: 'Interactive activities',
    },
  ];

  const ageGroupLabel = activeStudent
    ? `${AGE_GROUPS[activeStudent.ageGroup].label}: ${AGE_GROUPS[activeStudent.ageGroup].title}`
    : profile?.role === 'teacher'
      ? 'Teacher Account'
      : profile?.role === 'parent'
        ? 'Parent Account'
        : 'Young Explorer';

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Welcome Banner */}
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
                {stats.hasProgress
                  ? `You have explored ${stats.totalWords} words and earned ${stats.starsEarned} stars. Ready for your next adventure?`
                  : 'Start your storybook journey today and earn your first learning stars!'}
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
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#76BDB5] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <Users className="h-4 w-4" />
                <span>{profile.role === 'parent' ? 'Manage Children' : 'Teacher Portal'}</span>
              </button>
            ) : !firebaseUser ? (
              <button
                type="button"
                onClick={() => onNavigate('/account')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F28B55] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5"
              >
                <LogIn className="h-4 w-4" />
                <span>Sign In</span>
              </button>
            ) : null}
          </div>
        </div>
      </section>

      {/* Progress Stat Cards */}
      <section className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="storybook-card-shadow rounded-3xl border-2 border-[#FFD978]/80 bg-white p-5">
          <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFF4DB]">
            <Star className="h-5 w-5 fill-[#FFD978] text-[#D49B22]" />
          </div>
          <p className="font-display text-3xl font-bold text-[#3B2F2F]">{stats.starsEarned}</p>
          <p className="text-xs font-bold text-[#6E5D57]">Learning Stars</p>
        </div>

        <div className="storybook-card-shadow rounded-3xl border-2 border-[#B9DED1]/80 bg-white p-5">
          <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EEF8F4]">
            <CheckCircle2 className="h-5 w-5 text-[#4F988F]" />
          </div>
          <p className="font-display text-3xl font-bold text-[#3B2F2F]">{stats.totalActivities}</p>
          <p className="text-xs font-bold text-[#6E5D57]">Activities Completed</p>
        </div>

        <div className="storybook-card-shadow rounded-3xl border-2 border-[#B9DDF0]/80 bg-white p-5">
          <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EEF7FC]">
            <BookOpen className="h-5 w-5 text-[#437596]" />
          </div>
          <p className="font-display text-3xl font-bold text-[#3B2F2F]">{stats.totalWords}</p>
          <p className="text-xs font-bold text-[#6E5D57]">Words Explored</p>
        </div>

        <div className="storybook-card-shadow rounded-3xl border-2 border-[#D9CBEF]/80 bg-white p-5">
          <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F5F0FB]">
            <Flame className="h-5 w-5 text-[#7C5DA6]" />
          </div>
          <p className="font-display text-3xl font-bold text-[#3B2F2F]">
            {stats.accuracy > 0 ? `${stats.accuracy}%` : '—'}
          </p>
          <p className="text-xs font-bold text-[#6E5D57]">Quiz Accuracy</p>
        </div>
      </section>

      {/* Continue Learning / Enrolled Subjects */}
      <section className="mt-10">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#3B2F2F] sm:text-3xl">
              Continue Learning
            </h2>
            <p className="text-sm font-medium text-[#6E5D57]">
              Pick a subject and keep building your skills.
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
          {subjects.map((subj) => (
            <button
              key={subj.id}
              type="button"
              onClick={() => onNavigate(subj.target)}
              className={`storybook-card-shadow group flex cursor-pointer flex-col rounded-[28px] border-2 p-5 text-left transition-all duration-300 hover:-translate-y-1 ${subj.bg} ${subj.border}`}
            >
              <div className="mb-4 flex h-32 items-center justify-center rounded-2xl bg-white/75 p-3">
                <img
                  src={subj.image}
                  alt={subj.title}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="font-display text-xl font-bold text-[#3B2F2F]">{subj.title}</h3>
              <p className="mt-1 flex-1 text-xs font-semibold text-[#6E5D57]">{subj.subtitle}</p>
              <div className="mt-4 flex items-center justify-between text-xs font-extrabold text-[#4F988F]">
                <span>{subj.meta}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Quick Shortcuts */}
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
            <h2 className="font-display text-xl font-bold text-[#3B2F2F]">Quick Jump</h2>
          </div>
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('/english/alphabets')}
              className="flex cursor-pointer items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#3B2F2F] shadow-sm transition-transform hover:translate-x-0.5"
            >
              <span>Alphabets Adventure</span>
              <ArrowRight className="h-4 w-4 text-[#F28B55]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/english/phonics')}
              className="flex cursor-pointer items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#3B2F2F] shadow-sm transition-transform hover:translate-x-0.5"
            >
              <span>Phonics Adventures</span>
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
              onClick={() => onNavigate('/mathematics')}
              className="flex cursor-pointer items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm font-bold text-[#3B2F2F] shadow-sm transition-transform hover:translate-x-0.5"
            >
              <span className="inline-flex items-center gap-2">
                <Calculator className="h-4 w-4 text-[#437596]" />
                Little Garden Maths
              </span>
              <ArrowRight className="h-4 w-4 text-[#F28B55]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
