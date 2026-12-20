import React, { useState } from 'react';
import { ArrowLeft, SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';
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
  backLabel?: string;
  children: React.ReactNode;
}

const TOP_LEVEL_ROUTES = new Set<AppRoute['name']>([
  'home',
  'songs',
  'reading-adventures',
  'games',
  'rewards',
  'journey',
  'profile',
  'parent',
]);

function getRouteHeading(route: AppRoute): string {
  switch (route.name) {
    case 'songs':
      return 'Phonics Songs';
    case 'reading-adventures':
      return 'Phonics Reading Activities';
    case 'games':
      return 'Practice & Games';
    case 'rewards':
      return 'Progress & Rewards';
    case 'journey':
      return 'Phonics Roadmap';
    case 'profile':
      return 'Phonics Profile';
    case 'parent':
      return 'Parent & Teacher';
    default:
      return 'Phonics Adventure';
  }
}

export const AppShell: React.FC<AppShellProps> = ({
  route,
  onNavigate,
  onExitToAcademy,
  backLabel = 'Back to Library',
  children,
}) => {
  const { settings, toggleSetting, setVolume } = useApp();
  const [showAudioMenu, setShowAudioMenu] = useState(false);

  const adventureLessonMeta = (() => {
    if (route.name === 'satpin' && (route.step === 'letters' || route.step === 'tracing')) {
      return {
        label: route.step === 'tracing' ? 'Stage 1 • SATPIN · Level 2' : 'Stage 1 • SATPIN',
        desktopBg:
          'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics-adventure-desktop.webp',
        mobileBg:
          'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics-adventure-mobile.webp',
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
        desktopBg:
          'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage2-adventure-desktop.webp',
        mobileBg:
          'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage2-adventure-mobile.webp',
      };
    }
    if (route.name === 'stage3-alphabet' && ((route.level ?? 1) === 1 || route.level === 2)) {
      return {
        label:
          route.level === 2
            ? 'Stage 3 • Level 2 • Letter Tracing'
            : 'Stage 3 • Level 1 • More Letters & Words',
        desktopBg:
          'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage3-adventure-desktop.webp',
        mobileBg:
          'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage3-adventure-mobile.webp',
      };
    }
    if (route.name === 'stage4-alphabet' && ((route.level ?? 1) === 1 || route.level === 2)) {
      return {
        label:
          route.level === 2
            ? 'Stage 4 • Level 2 • Letter Tracing'
            : 'Stage 4 • Level 1 • Word Builders',
        desktopBg:
          'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage4-adventure-desktop.webp',
        mobileBg:
          'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage4-adventure-mobile.webp',
      };
    }
    if (route.name === 'stage5-digraphs' && (route.level ?? 1) === 1) {
      return {
        label: 'Stage 5 • Level 1 • Special Sound Teams',
        desktopBg:
          'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage5-adventure-desktop.webp',
        mobileBg:
          'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage5-adventure-mobile.webp',
      };
    }
    if (route.name === 'stage6-vowels' && (route.level ?? 1) === 1) {
      return {
        label: 'Stage 6 • Level 1 • Long Vowel Discovery',
        desktopBg:
          'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage6-adventure-desktop.webp',
        mobileBg:
          'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics-adventure-mobile.webp',
      };
    }
    if (route.name === 'stage7-adventures' && (route.level ?? 1) === 1) {
      return {
        label: 'Stage 7 • Level 1 • Vowel Sound Adventures',
        desktopBg:
          'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage7-adventure-desktop.webp',
        mobileBg:
          'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/stage7-adventure-mobile.webp',
      };
    }
    return null;
  })();

  const isAdventureLesson = adventureLessonMeta !== null;
  const isTopLevel = TOP_LEVEL_ROUTES.has(route.name);
  const isInLevel = !isTopLevel;

  const handleBack = () => {
    if (isTopLevel && onExitToAcademy) {
      onExitToAcademy();
    } else if (route.name === 'home' && onExitToAcademy) {
      onExitToAcademy();
    } else {
      onNavigate({ name: 'journey' });
    }
  };

  // Show the AppShell top bar on top-level views and adventure lessons (which don't render an inner Roadmap button).
  // Inside standard activity levels (which already render their own ← Roadmap bar), render only a compact floating audio toggle so there is never a duplicate back button or wasted top space.
  const showTopBar = isTopLevel || isAdventureLesson;

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F7FF] text-[#092B67]">
      {adventureLessonMeta && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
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

      {showTopBar ? (
        <div
          className={`relative z-20 no-print ${
            isAdventureLesson
              ? 'bg-transparent'
              : 'border-b border-[#1261C9]/15 bg-white/95 backdrop-blur-md'
          }`}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#1261C9]/20 bg-white/95 px-3.5 py-2 text-xs font-extrabold text-[#092B67] shadow-sm transition hover:border-[#168FE5] hover:bg-[#F1F7FF]"
              >
                <ArrowLeft className="h-4 w-4 text-[#1261C9]" />
                <span>{isTopLevel ? backLabel : 'Phonics Roadmap'}</span>
              </button>

              <div className="min-w-0">
                <div className="truncate font-display text-sm font-extrabold text-[#092B67] sm:text-base">
                  {adventureLessonMeta ? adventureLessonMeta.label : getRouteHeading(route)}
                </div>
              </div>
            </div>

            {/* Right: Audio toggle & Sound settings only */}
            <div className="relative flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => toggleSetting('soundEnabled')}
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border transition ${
                  settings.soundEnabled
                    ? 'border-[#16B9E8]/40 bg-[#F1F7FF] text-[#1261C9]'
                    : 'border-slate-200 bg-white text-slate-400'
                }`}
                title={settings.soundEnabled ? 'Mute voice audio' : 'Unmute voice audio'}
                aria-label="Toggle voice audio"
              >
                {settings.soundEnabled ? (
                  <Volume2 className="h-4 w-4" />
                ) : (
                  <VolumeX className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowAudioMenu((v) => !v)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#1261C9]/20 bg-white text-[#092B67] transition hover:border-[#168FE5]"
                title="Sound and Motion settings"
                aria-label="Sound and Motion settings"
                aria-expanded={showAudioMenu}
              >
                <SlidersHorizontal className="h-4 w-4" />
              </button>

              {showAudioMenu && (
                <div className="absolute right-0 top-11 z-50 w-64 space-y-3 rounded-2xl border border-[#1261C9]/15 bg-white p-4 shadow-xl">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="font-display text-sm font-bold text-[#092B67]">
                      Sound &amp; Motion
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowAudioMenu(false)}
                      className="cursor-pointer text-xs font-bold text-[#1261C9] hover:underline"
                    >
                      Done
                    </button>
                  </div>

                  <div>
                    <div className="mb-1 flex justify-between text-xs font-semibold text-slate-500">
                      <span>Volume</span>
                      <span>{Math.round(settings.volume * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(settings.volume * 100)}
                      onChange={(e) => setVolume(Number(e.target.value) / 100)}
                      className="w-full accent-[#1261C9]"
                      aria-label="Audio Volume"
                    />
                  </div>

                  <label className="flex cursor-pointer items-center justify-between text-xs font-semibold text-[#092B67]">
                    <span>Sound Effects</span>
                    <input
                      type="checkbox"
                      checked={settings.sfxEnabled}
                      onChange={() => toggleSetting('sfxEnabled')}
                      className="h-4 w-4 accent-[#1261C9]"
                    />
                  </label>

                  <label className="flex cursor-pointer items-center justify-between text-xs font-semibold text-[#092B67]">
                    <span>Reduced Motion</span>
                    <input
                      type="checkbox"
                      checked={settings.reducedMotion}
                      onChange={() => toggleSetting('reducedMotion')}
                      className="h-4 w-4 accent-[#1261C9]"
                    />
                  </label>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Distraction-free focus mode: floating audio toggle only, zero duplicate back button */
        <div className="fixed right-3 top-3 z-30 flex items-center gap-1.5 no-print sm:right-5 sm:top-4">
          <button
            type="button"
            onClick={() => toggleSetting('soundEnabled')}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border shadow-sm backdrop-blur-md transition ${
              settings.soundEnabled
                ? 'border-[#16B9E8]/40 bg-white/90 text-[#1261C9]'
                : 'border-slate-200 bg-white/90 text-slate-400'
            }`}
            title={settings.soundEnabled ? 'Mute voice audio' : 'Unmute voice audio'}
            aria-label="Toggle voice audio"
          >
            {settings.soundEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>
        </div>
      )}

      {/* Main Content */}
      <div
        className={`relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 ${
          isInLevel ? 'py-3 sm:py-4' : 'py-6 sm:py-8'
        }`}
      >
        {children}
      </div>
    </div>
  );
};
