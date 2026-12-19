import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { BuddyOwl } from '../characters/BuddyOwl';
import { ConfettiBurst } from '../ui/ConfettiBurst';

export interface GroupLetterDiscoveryItem {
  id: string;
  upper: string;
  lower: string;
  soundLabel: string;
  audio: string;
  wordExample?: string;
}

interface GroupLetterSoundDiscoveryProps {
  title: string;
  subtitle: string;
  badgeLabel?: string;
  accentColor?: 'sky' | 'blue' | 'teal' | 'indigo';
  items: GroupLetterDiscoveryItem[];
  exploredIds: string[];
  onLetterExplored: (id: string) => void;
  onContinue: () => void;
  continueLabel?: string;
}

const ACCENT_STYLES: Record<
  NonNullable<GroupLetterSoundDiscoveryProps['accentColor']>,
  {
    badge: string;
    selectedCard: string;
    selectedBadge: string;
    progressBar: string;
  }
> = {
  sky: {
    badge: 'bg-sky-100 text-sky-900',
    selectedCard: 'border-sky-500 bg-sky-50 ring-4 ring-sky-200/70 text-sky-950 shadow-lg',
    selectedBadge: 'bg-sky-600 text-white',
    progressBar: 'bg-sky-500',
  },
  blue: {
    badge: 'bg-blue-100 text-blue-900',
    selectedCard: 'border-blue-500 bg-blue-50 ring-4 ring-blue-200/70 text-blue-950 shadow-lg',
    selectedBadge: 'bg-blue-600 text-white',
    progressBar: 'bg-blue-500',
  },
  teal: {
    badge: 'bg-teal-100 text-teal-900',
    selectedCard: 'border-teal-500 bg-teal-50 ring-4 ring-teal-200/70 text-teal-950 shadow-lg',
    selectedBadge: 'bg-teal-600 text-white',
    progressBar: 'bg-teal-500',
  },
  indigo: {
    badge: 'bg-indigo-100 text-indigo-900',
    selectedCard: 'border-indigo-500 bg-indigo-50 ring-4 ring-indigo-200/70 text-indigo-950 shadow-lg',
    selectedBadge: 'bg-indigo-600 text-white',
    progressBar: 'bg-indigo-500',
  },
};

export const GroupLetterSoundDiscovery: React.FC<GroupLetterSoundDiscoveryProps> = ({
  title,
  subtitle,
  badgeLabel = 'Lesson 1 · Letter Sound Discovery',
  accentColor = 'teal',
  items,
  exploredIds,
  onLetterExplored,
  onContinue,
  continueLabel = 'Next: Letter Tracing',
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [animatingId, setAnimatingId] = useState<string | null>(null);
  const [localExplored, setLocalExplored] = useState<Set<string>>(() => new Set(exploredIds));
  const [completionShown, setCompletionShown] = useState<boolean>(
    () => items.length > 0 && items.every((it) => exploredIds.includes(it.id))
  );
  const [justCompleted, setJustCompleted] = useState(false);

  const animTimerRef = useRef<number | null>(null);
  const completionTimerRef = useRef<number | null>(null);
  const voiceTimerRef = useRef<number | null>(null);
  const completionFiredRef = useRef(false);

  useEffect(() => {
    const next = new Set(exploredIds);
    setLocalExplored(next);
    if (items.length > 0 && items.every((it) => next.has(it.id)) && !completionFiredRef.current) {
      setCompletionShown(true);
    }
  }, [exploredIds, items]);

  useEffect(() => {
    return () => {
      if (animTimerRef.current !== null) window.clearTimeout(animTimerRef.current);
      if (completionTimerRef.current !== null) window.clearTimeout(completionTimerRef.current);
      if (voiceTimerRef.current !== null) window.clearTimeout(voiceTimerRef.current);
      audioEngine.stopSpeech();
    };
  }, []);

  const theme = ACCENT_STYLES[accentColor];
  const exploredCount = items.filter((it) => localExplored.has(it.id)).length;
  const allExplored = items.length > 0 && exploredCount === items.length;
  const activeItem = items.find((it) => it.id === selectedId) ?? null;

  const triggerCompletionCelebration = () => {
    if (completionFiredRef.current) return;
    completionFiredRef.current = true;
    if (completionTimerRef.current !== null) {
      window.clearTimeout(completionTimerRef.current);
      completionTimerRef.current = null;
    }
    setCompletionShown(true);
    setJustCompleted(true);
    audioEngine.playSfx('fanfare');
    voiceTimerRef.current = window.setTimeout(() => {
      audioEngine.playLettersCompletedVoiceover();
    }, 220);
  };

  const handleTapLetter = (item: GroupLetterDiscoveryItem) => {
    setSelectedId(item.id);
    setAnimatingId(item.id);
    if (animTimerRef.current !== null) window.clearTimeout(animTimerRef.current);
    animTimerRef.current = window.setTimeout(() => {
      setAnimatingId((curr) => (curr === item.id ? null : curr));
    }, 520);

    const wasAlreadyExplored = localExplored.has(item.id);
    const nextSet = new Set(localExplored);
    if (!wasAlreadyExplored) {
      nextSet.add(item.id);
      setLocalExplored(nextSet);
      onLetterExplored(item.id);
    }

    const completesGroupNow =
      !wasAlreadyExplored && items.length > 0 && items.every((it) => nextSet.has(it.id));

    if (completesGroupNow) {
      completionFiredRef.current = false;
      audioEngine.speakPhoneme(item.audio, false, () => {
        triggerCompletionCelebration();
      });
      // Safe fallback in case audio playback is muted or blocked in headless environments
      if (completionTimerRef.current !== null) window.clearTimeout(completionTimerRef.current);
      completionTimerRef.current = window.setTimeout(() => {
        triggerCompletionCelebration();
      }, 1500);
    } else {
      audioEngine.speakPhoneme(item.audio);
    }
  };

  const showCompletionCard = allExplored && completionShown;

  return (
    <div className="mx-auto max-w-2xl rounded-3xl bg-white border border-slate-200/80 shadow-sm p-5 sm:p-8 space-y-6 select-none">
      <ConfettiBurst active={justCompleted} />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${theme.badge}`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{badgeLabel}</span>
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#172554]">
            {title}
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-slate-600">{subtitle}</p>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-center">
          <div className="font-display text-base sm:text-lg font-extrabold text-[#172554] tabular-nums">
            {exploredCount} / {items.length}
          </div>
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
            Sounds Heard
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${theme.progressBar}`}
          style={{ width: `${items.length ? (exploredCount / items.length) * 100 : 0}%` }}
        />
      </div>

      {/* Group Letter Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {items.map((item) => {
          const isSelected = selectedId === item.id;
          const isAnimating = animatingId === item.id;
          const isDone = localExplored.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTapLetter(item)}
              aria-label={`Letter ${item.upper} ${item.lower}, sound ${item.soundLabel}`}
              className={`group relative min-h-[118px] sm:min-h-[132px] rounded-3xl border-3 p-4 flex flex-col items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer active:scale-95 ${
                isSelected
                  ? `${theme.selectedCard} ${isAnimating ? 'scale-[1.06]' : 'scale-[1.02]'}`
                  : isDone
                    ? 'border-emerald-300 bg-emerald-50/55 text-[#172554] hover:border-emerald-400 shadow-xs'
                    : 'border-slate-200 bg-slate-50/70 text-[#172554] hover:border-teal-300 hover:bg-white shadow-xs'
              }`}
            >
              {/* Heard Checkmark */}
              {isDone && (
                <span
                  className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs"
                  aria-hidden="true"
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              )}

              {/* Active Speaker Indicator */}
              {isSelected && (
                <span
                  className={`absolute top-2.5 left-2.5 w-6 h-6 rounded-full flex items-center justify-center ${theme.selectedBadge} ${
                    isAnimating ? 'animate-pulse' : ''
                  }`}
                  aria-hidden="true"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </span>
              )}

              <div className="font-phonics text-4xl sm:text-5xl font-bold tracking-tight leading-none">
                {item.upper} <span className="opacity-85">{item.lower}</span>
              </div>

              <span
                className={`mt-1 px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                  isSelected
                    ? theme.selectedBadge
                    : isDone
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-white border border-slate-200 text-slate-600'
                }`}
              >
                {item.soundLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Sound Replay Bar */}
      <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        {activeItem ? (
          <>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 flex items-center justify-center font-phonics text-2xl font-bold text-[#172554]">
                {activeItem.upper}
                {activeItem.lower}
              </div>
              <div>
                <div className="font-display text-sm sm:text-base font-extrabold text-[#172554]">
                  Sound: <span className="font-mono text-teal-700">{activeItem.soundLabel}</span>
                </div>
                {activeItem.wordExample && (
                  <div className="text-xs font-semibold text-slate-500">
                    As in <span className="font-bold text-slate-700">{activeItem.wordExample}</span>
                  </div>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleTapLetter(activeItem)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold text-xs sm:text-sm shadow-xs transition active:scale-95"
            >
              <Volume2 className="w-4 h-4" />
              <span>Hear Again</span>
            </button>
          </>
        ) : (
          <p className="text-xs sm:text-sm font-bold text-slate-600 mx-auto text-center">
            Tap each letter card above to hear its pure phonics sound. Tap again anytime to replay!
          </p>
        )}
      </div>

      {/* Completion Screen & Next Button (Appears ONLY after all letters are listened to) */}
      {showCompletionCard ? (
        <div
          className="rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50/70 to-amber-50 border-2 border-emerald-300 p-5 sm:p-6 space-y-4 shadow-sm animate-pop-in"
          role="status"
          aria-live="polite"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3.5">
              <div className="relative shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-white border-2 border-emerald-200 flex items-center justify-center shadow-xs">
                  <BuddyOwl mood="cheering" size={50} />
                </div>
                <span
                  className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-amber-400 text-white flex items-center justify-center shadow-xs"
                  aria-hidden="true"
                >
                  <Trophy className="w-4 h-4" />
                </span>
              </div>

              <div className="space-y-0.5">
                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white text-[11px] font-extrabold uppercase tracking-wider">
                  <span aria-hidden="true">🎉</span>
                  <span>All Letters Learned!</span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-emerald-950">
                  Well done! You have learned all the letters!
                </h3>
                <p className="text-xs sm:text-sm font-bold text-emerald-800">
                  Great job! Let&apos;s move on!
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => audioEngine.playLettersCompletedVoiceover()}
              aria-label="Replay celebration voiceover"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-emerald-300 hover:bg-emerald-50 text-emerald-900 font-extrabold text-xs transition shrink-0"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Hear Again</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              audioEngine.stopSpeech();
              onContinue();
            }}
            className="w-full min-h-[56px] inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#22C55E] hover:bg-emerald-500 text-white font-display font-extrabold text-lg shadow-md shadow-emerald-500/25 transition active:scale-95 animate-pop-in"
          >
            <span>{continueLabel}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      ) : (
        <div className="rounded-2xl bg-slate-50/80 border border-dashed border-slate-200 px-4 py-3 text-center">
          <p className="text-xs sm:text-sm font-bold text-slate-500">
            Tap all {items.length} letters ({items.length - exploredCount} left) to listen to every sound and unlock the Next button!
          </p>
        </div>
      )}
    </div>
  );
};
