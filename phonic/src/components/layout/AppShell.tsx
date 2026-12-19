import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Flame,
  Gamepad2,
  Gem,
  Gift,
  GraduationCap,
  Home,
  Map,
  Menu,
  Music,
  SlidersHorizontal,
  Star,
  User,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  useApp,
  type SatpinStepId,
  type Stage2LetterId,
  type Stage2PracticeActivityId,
  type Stage2RoadmapLevelNumber,
  type Stage2WordGroupId,
  type Stage3LetterId,
  type Stage3RoadmapLevelNumber,
  type Stage4RoadmapLevelNumber,
  type Stage4SoundId,
  type Stage5RoadmapLevelNumber,
  type Stage5SoundId,
  type Stage6RoadmapLevelNumber,
  type Stage7RoadmapLevelNumber,
  type Stage8RoadmapLevelNumber,
  type Stage9RoadmapLevelNumber,
  type Stage10RoadmapLevelNumber,
  type Stage11RoadmapLevelNumber,
  type Stage12RoadmapLevelNumber,
  type Stage13RoadmapLevelNumber,
  type Stage14RoadmapLevelNumber,
  type Stage15RoadmapLevelNumber,
  type Stage16RoadmapLevelNumber,
  type WordConnectLevelId,
} from '../../store/AppContext';
import { AvatarRenderer } from '../characters/AvatarRenderer';
import { BuddyOwl } from '../characters/BuddyOwl';

export type AppRoute =
  | { name: 'home' }
  | { name: 'journey'; stageId?: number }
  | { name: 'satpin'; step: SatpinStepId }
  | {
      name: 'stage2-alphabet';
      level?: Stage2RoadmapLevelNumber;
      letter?: Stage2LetterId;
      section?: 'letters' | 'words';
      groupId?: Stage2WordGroupId;
      activityId?: Stage2PracticeActivityId;
    }
  | { name: 'stage3-alphabet'; level?: Stage3RoadmapLevelNumber; letter?: Stage3LetterId }
  | { name: 'stage4-alphabet'; level?: Stage4RoadmapLevelNumber; sound?: Stage4SoundId }
  | { name: 'stage5-digraphs'; level?: Stage5RoadmapLevelNumber; sound?: Stage5SoundId }
  | { name: 'stage6-vowels'; level?: Stage6RoadmapLevelNumber }
  | { name: 'stage7-adventures'; level?: Stage7RoadmapLevelNumber }
  | { name: 'stage8-magice'; level?: Stage8RoadmapLevelNumber }
  | { name: 'stage9-alternatives'; level?: Stage9RoadmapLevelNumber }
  | { name: 'stage10-vowels'; level?: Stage10RoadmapLevelNumber }
  | { name: 'stage11-magice'; level?: Stage11RoadmapLevelNumber }
  | { name: 'stage12-vowels'; level?: Stage12RoadmapLevelNumber }
  | { name: 'stage13-consonants'; level?: Stage13RoadmapLevelNumber }
  | { name: 'stage14-detective'; level?: Stage14RoadmapLevelNumber }
  | { name: 'stage15-tricky'; level?: Stage15RoadmapLevelNumber; showCollection?: boolean }
  | { name: 'stage16-silent'; level?: Stage16RoadmapLevelNumber }
  | { name: 'reading-adventures' }
  | { name: 'songs'; songId?: string }
  | { name: 'word-connect'; initialLevel?: WordConnectLevelId }
  | { name: 'games' }
  | { name: 'rewards' }
  | { name: 'profile' }
  | { name: 'unit'; unitNumber: number }
  | { name: 'stage-assessment'; stageId: number }
  | { name: 'final-assessment' }
  | { name: 'parent' };

interface AppShellProps {
  route: AppRoute;
  onNavigate: (r: AppRoute) => void;
  onExitToAcademy?: () => void;
  children: React.ReactNode;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export const AppShell: React.FC<AppShellProps> = ({ route, onNavigate, onExitToAcademy, children }) => {
  const { activeProfile, settings, toggleSetting, setVolume } = useApp();
  const [showAudioMenu, setShowAudioMenu] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const primaryNav: { id: AppRoute['name']; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Home className="h-5 w-5" /> },
    { id: 'journey', label: 'My Journey', icon: <Map className="h-5 w-5" /> },
    { id: 'reading-adventures', label: 'Reading Adventures', icon: <BookOpen className="h-5 w-5" /> },
    { id: 'songs', label: 'Songs', icon: <Music className="h-5 w-5" /> },
    { id: 'games', label: 'Practice & Games', icon: <Gamepad2 className="h-5 w-5" /> },
    { id: 'rewards', label: 'Progress & Rewards', icon: <Award className="h-5 w-5" /> },
  ];

  const mobileBottomNav: { id: AppRoute['name']; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Home className="h-4 w-4" /> },
    { id: 'journey', label: 'Journey', icon: <Map className="h-4 w-4" /> },
    { id: 'games', label: 'Practice', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'rewards', label: 'Rewards', icon: <Gift className="h-4 w-4" /> },
    { id: 'profile', label: 'Profile', icon: <User className="h-4 w-4" /> },
  ];

  const isActiveTab = (id: AppRoute['name']) => {
    if (route.name === id) return true;
    if (
      id === 'journey' &&
      (route.name === 'satpin' ||
        route.name === 'stage2-alphabet' ||
        route.name === 'stage3-alphabet' ||
        route.name === 'stage4-alphabet' ||
        route.name === 'stage5-digraphs' ||
        route.name === 'stage6-vowels' ||
        route.name === 'stage7-adventures' ||
        route.name === 'stage8-magice' ||
        route.name === 'stage9-alternatives' ||
        route.name === 'stage10-vowels' ||
        route.name === 'stage11-magice' ||
        route.name === 'stage12-vowels' ||
        route.name === 'stage13-consonants' ||
        route.name === 'stage14-detective' ||
        route.name === 'stage15-tricky' ||
        route.name === 'stage16-silent' ||
        route.name === 'word-connect' ||
        route.name === 'unit' ||
        route.name === 'stage-assessment' ||
        route.name === 'final-assessment')
    ) {
      return true;
    }
    return false;
  };

  const navigateAndClose = (next: AppRoute) => {
    setMobileDrawerOpen(false);
    onNavigate(next);
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col justify-between px-4 py-5 text-white">
      <div className="space-y-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => navigateAndClose({ name: 'home' })}
          className="flex items-center gap-3 px-2 text-left w-full"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
            <BuddyOwl size={30} mood="happy" />
          </div>
          <div className="min-w-0">
            <div className="font-display text-lg font-extrabold tracking-tight leading-tight text-white">
              EdTechra
            </div>
            <div className="text-xs font-bold text-teal-300 tracking-wide">
              Phonics Academy
            </div>
          </div>
        </button>

        {/* Main Navigation */}
        <nav aria-label="Primary Sidebar" className="space-y-1.5">
          {primaryNav.map((item) => {
            const active = isActiveTab(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateAndClose({ name: item.id } as AppRoute)}
                className={`w-full flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${
                  active
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white shadow-md shadow-blue-950/40'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Utility Links */}
      <div className="space-y-1.5 border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={() => navigateAndClose({ name: 'profile' })}
          className={`w-full flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-bold transition ${
            route.name === 'profile'
              ? 'bg-white/15 text-white'
              : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
        >
          <User className="h-4 w-4" />
          <span>Profile</span>
        </button>

        <button
          type="button"
          onClick={() => navigateAndClose({ name: 'parent' })}
          className={`w-full flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-bold transition ${
            route.name === 'parent'
              ? 'bg-white/15 text-white'
              : 'text-slate-300 hover:bg-white/10 hover:text-white'
          }`}
        >
          <GraduationCap className="h-4 w-4 text-teal-300" />
          <span>Parent / Teacher</span>
        </button>

        {onExitToAcademy && (
          <button
            type="button"
            onClick={() => {
              setMobileDrawerOpen(false);
              onExitToAcademy();
            }}
            className="w-full flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-bold text-amber-200 hover:bg-white/10 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Academy</span>
          </button>
        )}
      </div>
    </div>
  );

  const adventureLessonMeta = (() => {
    if (route.name === 'satpin' && (route.step === 'letters' || route.step === 'tracing')) {
      return {
        label: route.step === 'tracing' ? 'Stage 1 • SATPIN · Level 2' : 'Stage 1 • SATPIN',
        desktopBg: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics-adventure-desktop.webp',
        mobileBg: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics-adventure-mobile.webp',
      };
    }
    if (
      route.name === 'stage2-alphabet' &&
      route.section !== 'words' &&
      ((route.level ?? 1) === 1 || route.level === 2)
    ) {
      return {
        label:
          route.level === 2
            ? 'Stage 2 • Level 2 • Letter Tracing'
            : 'Stage 2 • Level 1 • Expand My Alphabet',
        desktopBg: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage2-adventure-desktop.webp',
        mobileBg: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage2-adventure-mobile.webp',
      };
    }
    if (route.name === 'stage3-alphabet' && ((route.level ?? 1) === 1 || route.level === 2)) {
      return {
        label:
          route.level === 2
            ? 'Stage 3 • Level 2 • Letter Tracing'
            : 'Stage 3 • Level 1 • More Letters & Words',
        desktopBg: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage3-adventure-desktop.webp',
        mobileBg: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage3-adventure-mobile.webp',
      };
    }
    if (route.name === 'stage4-alphabet' && ((route.level ?? 1) === 1 || route.level === 2)) {
      return {
        label:
          route.level === 2
            ? 'Stage 4 • Level 2 • Letter Tracing'
            : 'Stage 4 • Level 1 • Word Builders',
        desktopBg: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage4-adventure-desktop.webp',
        mobileBg: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage4-adventure-mobile.webp',
      };
    }
    if (route.name === 'stage5-digraphs' && (route.level ?? 1) === 1) {
      return {
        label: 'Stage 5 • Level 1 • Special Sound Teams',
        desktopBg: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage5-adventure-desktop.webp',
        mobileBg: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage5-adventure-mobile.webp',
      };
    }
    if (route.name === 'stage6-vowels' && (route.level ?? 1) === 1) {
      return {
        label: 'Stage 6 • Level 1 • Long Vowel Discovery',
        desktopBg: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage6-adventure-desktop.webp',
        mobileBg: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics-adventure-mobile.webp',
      };
    }
    if (route.name === 'stage7-adventures' && (route.level ?? 1) === 1) {
      return {
        label: 'Stage 7 • Level 1 • Vowel Sound Adventures',
        desktopBg: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage7-adventure-desktop.webp',
        mobileBg: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage7-adventure-mobile.webp',
      };
    }
    return null;
  })();

  const isAdventureLesson = adventureLessonMeta !== null;

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-[#172554]">
      {/* Fixed Left Sidebar (Desktop) */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 z-40 bg-[#172554] shadow-xl no-print">
        <SidebarContent />
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <aside className="relative w-64 max-w-[80vw] bg-[#172554] h-full shadow-2xl z-10">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(false)}
              aria-label="Close menu"
              className="absolute right-3 top-4 p-2 rounded-xl text-slate-300 hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div
        className={`flex-1 flex flex-col min-w-0 md:ml-64 ${
          isAdventureLesson
            ? 'satpin-adventure-main'
            : `pb-24 md:pb-8 ${
                route.name === 'home' ? 'home-main' : route.name === 'journey' ? 'roadmap-main' : ''
              }`
        }`}
        style={{
          paddingBottom: isAdventureLesson
            ? 'env(safe-area-inset-bottom)'
            : 'max(6rem, env(safe-area-inset-bottom))',
        }}
      >
        {adventureLessonMeta && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-y-0 right-0 left-0 md:left-64 z-0 overflow-hidden"
          >
            <picture className="block h-full w-full">
              <source media="(max-width: 768px)" srcSet={adventureLessonMeta.mobileBg} />
              <img
                src={adventureLessonMeta.desktopBg}
                alt=""
                className="h-full w-full object-cover object-bottom md:object-[78%_center]"
              />
            </picture>
          </div>
        )}
        {route.name === 'home' && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-y-0 right-0 left-0 md:left-64 z-0 overflow-hidden"
          >
            <div className="home-bg-art w-full h-full" />
            <div
              className="absolute inset-x-0 bottom-0 h-28"
              style={{
                background:
                  'linear-gradient(180deg, rgba(244, 239, 217, 0) 0%, rgba(244, 239, 217, 0.55) 100%)',
              }}
            />
          </div>
        )}

        {route.name === 'journey' && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-y-0 right-0 left-0 md:left-64 z-0 overflow-hidden"
          >
            <div className="roadmap-bg-art w-full h-full" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255, 252, 245, 0.08) 0%, rgba(255, 252, 245, 0.14) 60%, rgba(244, 239, 217, 0.35) 100%)',
              }}
            />
          </div>
        )}

        {/* Compact Modern Top Header */}
        <header
          className={`sticky top-0 z-30 no-print ${
            isAdventureLesson
              ? 'bg-transparent border-b border-transparent'
              : route.name === 'home' || route.name === 'journey'
                ? 'border-b backdrop-blur-md border-white/60 bg-[rgba(255,252,245,0.82)]'
                : 'border-b backdrop-blur-md border-slate-200/80 bg-white/95'
          }`}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 sm:px-6 py-3">
            {/* Left: Mobile Menu + Greeting OR Lesson Back + Stage Pill */}
            <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                aria-label="Open navigation menu"
                className={`md:hidden flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border text-[#172554] ${
                  isAdventureLesson
                    ? 'border-white/90 bg-white/85 backdrop-blur-md shadow-sm'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <Menu className="h-5 w-5" />
              </button>

              {adventureLessonMeta ? (
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'journey' })}
                    aria-label="Back to journey map"
                    className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-white/85 backdrop-blur-md border border-white/90 text-[#172554] shadow-sm hover:bg-white transition cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                  </button>
                  <span className="inline-flex items-center rounded-full bg-white/85 backdrop-blur-md border border-white/90 shadow-sm px-3.5 sm:px-5 py-1.5 sm:py-2 font-display text-xs sm:text-sm font-extrabold text-[#172554] truncate">
                    {adventureLessonMeta.label}
                  </span>
                </div>
              ) : (
                <div className="min-w-0">
                  <div className="font-display text-sm sm:text-lg font-extrabold text-[#172554] truncate">
                    {getGreeting()}, {activeProfile?.name ?? 'Explorer'}! 👋
                  </div>
                  <div className="text-[11px] sm:text-xs font-medium text-slate-500 hidden sm:block">
                    Ready for a new learning adventure?
                  </div>
                </div>
              )}
            </div>

            {/* Right: Streak, XP, Gems/Coins, Sound, Settings, Avatar */}
            <div className="relative flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              {activeProfile && (
                <>
                  <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200/80 px-3 py-1.5 text-xs font-extrabold text-orange-700">
                    <Flame className="h-3.5 w-3.5 fill-orange-500 text-orange-500" />
                    <span>{activeProfile.streakDays}d</span>
                  </div>

                  <div className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200/80 px-2.5 sm:px-3 py-1.5 text-xs font-extrabold text-amber-800 tabular-nums">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                    <span>{activeProfile.xp} XP</span>
                  </div>

                  <div className="hidden sm:inline-flex items-center gap-1 rounded-full bg-violet-50 border border-violet-200/80 px-3 py-1.5 text-xs font-extrabold text-violet-700 tabular-nums">
                    <Gem className="h-3.5 w-3.5 text-violet-500" />
                    <span>{activeProfile.coins}</span>
                  </div>
                </>
              )}

              <button
                type="button"
                onClick={() => toggleSetting('soundEnabled')}
                className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${
                  settings.soundEnabled
                    ? 'border-teal-200 bg-teal-50 text-teal-700'
                    : 'border-slate-200 bg-white text-slate-400'
                }`}
                title={settings.soundEnabled ? 'Mute voice audio' : 'Unmute voice audio'}
                aria-label="Toggle voice audio"
              >
                {settings.soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={() => setShowAudioMenu((v) => !v)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-blue-400 transition"
                title="Sound and Motion settings"
                aria-label="Sound and Motion settings"
                aria-expanded={showAudioMenu}
              >
                <SlidersHorizontal className="h-4 w-4" />
              </button>

              {activeProfile && (
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'profile' })}
                  aria-label="Student Profile"
                  className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full border-2 border-blue-200 bg-blue-50 overflow-hidden hover:border-blue-500 transition"
                >
                  <AvatarRenderer config={activeProfile.avatar} size={32} />
                </button>
              )}

              {showAudioMenu && (
                <div className="absolute right-0 top-12 z-50 w-64 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl space-y-3 animate-pop-in">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="font-display text-sm font-bold text-[#172554]">
                      Sound &amp; Motion
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowAudioMenu(false)}
                      className="text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      Done
                    </button>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-500 mb-1">
                      <span>Volume</span>
                      <span>{Math.round(settings.volume * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(settings.volume * 100)}
                      onChange={(e) => setVolume(Number(e.target.value) / 100)}
                      className="w-full accent-[#2563EB]"
                      aria-label="Audio Volume"
                    />
                  </div>

                  <label className="flex items-center justify-between text-xs font-semibold text-[#172554] cursor-pointer">
                    <span>Sound Effects</span>
                    <input
                      type="checkbox"
                      checked={settings.sfxEnabled}
                      onChange={() => toggleSetting('sfxEnabled')}
                      className="h-4 w-4 accent-[#2563EB]"
                    />
                  </label>

                  <label className="flex items-center justify-between text-xs font-semibold text-[#172554] cursor-pointer">
                    <span>Reduced Motion</span>
                    <input
                      type="checkbox"
                      checked={settings.reducedMotion}
                      onChange={() => toggleSetting('reducedMotion')}
                      className="h-4 w-4 accent-[#2563EB]"
                    />
                  </label>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Page Content */}
        <main
          className={`relative z-10 mx-auto w-full max-w-6xl flex-1 px-3 sm:px-6 ${
            isAdventureLesson ? 'py-2 sm:py-3' : 'py-5 sm:py-6'
          }`}
        >
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation (hidden on full-screen Level 1 lessons which have their own thumb nav) */}
      {!isAdventureLesson && (
        <nav
          aria-label="Mobile Navigation"
          className="fixed bottom-2.5 left-2.5 right-2.5 z-40 mx-auto max-w-md md:hidden no-print"
        >
        <div className="grid grid-cols-5 gap-1 rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-md p-1 shadow-lg">
          {mobileBottomNav.map((item) => {
            const active = isActiveTab(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate({ name: item.id } as AppRoute)}
                className={`flex min-h-[44px] flex-col items-center justify-center rounded-xl px-1 py-1.5 transition ${
                  active ? 'bg-[#172554] text-white' : 'text-slate-500 hover:text-[#172554]'
                }`}
              >
                {item.icon}
                <span className="mt-0.5 text-[10px] font-semibold truncate max-w-full">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
        </nav>
      )}
    </div>
  );
};
