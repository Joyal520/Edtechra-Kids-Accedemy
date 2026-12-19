import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';

export interface LessonSoundVariant {
  id: string;
  label: string;
  onPlay: () => void;
}

export interface LessonSoundItem {
  id: string;
  upper: string;
  lower: string;
  /** Optional subtle pill above the letters (e.g. "Short OO" / "Long OO") */
  badge?: string;
  /** Optional sound variants (e.g. Stage 5 TH unvoiced / voiced) */
  variants?: LessonSoundVariant[];
  onPlay: () => void;
}

export interface PhonicsAdventureLessonProps {
  items: LessonSoundItem[];
  learnedIds: string[];
  unlockAll?: boolean;
  levelCompleted?: boolean;
  onComplete: () => void;
  completeLabel?: string;
}

export const PhonicsAdventureLesson: React.FC<PhonicsAdventureLessonProps> = ({
  items,
  learnedIds,
  unlockAll = false,
  levelCompleted = false,
  onComplete,
  completeLabel = 'Continue to next level',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeForm, setActiveForm] = useState<'upper' | 'lower'>('upper');
  const [activeVariantId, setActiveVariantId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animTick, setAnimTick] = useState(0);
  const [localLearned, setLocalLearned] = useState<Set<string>>(() => new Set(learnedIds));

  const playTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setLocalLearned(new Set(learnedIds));
  }, [learnedIds]);

  useEffect(() => {
    // Clamp index if items length changes
    if (currentIndex >= items.length && items.length > 0) {
      setCurrentIndex(0);
    }
  }, [items.length, currentIndex]);

  useEffect(() => {
    return () => {
      if (playTimerRef.current !== null) {
        window.clearTimeout(playTimerRef.current);
      }
      audioEngine.stopSpeech();
    };
  }, []);

  if (items.length === 0) return null;

  const current = items[currentIndex] ?? items[0];
  const isMultiChar = current.upper.length > 1 || current.lower.length > 1;

  const isItemLearned = (idx: number) => {
    const item = items[idx];
    if (!item) return false;
    return levelCompleted || localLearned.has(item.id);
  };

  const isDotUnlocked = (idx: number) => {
    if (unlockAll || levelCompleted || idx === 0) return true;
    if (idx <= currentIndex) return true;
    return isItemLearned(idx) || isItemLearned(idx - 1);
  };

  const triggerPlay = (form?: 'upper' | 'lower', variantOverride?: LessonSoundVariant) => {
    if (form) {
      setActiveForm(form);
    }
    setAnimTick((t) => t + 1);
    setIsPlaying(true);

    if (playTimerRef.current !== null) {
      window.clearTimeout(playTimerRef.current);
    }

    if (!localLearned.has(current.id)) {
      setLocalLearned((prev) => {
        const next = new Set(prev);
        next.add(current.id);
        return next;
      });
    }

    if (variantOverride) {
      setActiveVariantId(variantOverride.id);
      variantOverride.onPlay();
    } else if (current.variants && current.variants.length > 0) {
      const selectedVar =
        current.variants.find((v) => v.id === activeVariantId) ?? current.variants[0];
      setActiveVariantId(selectedVar.id);
      selectedVar.onPlay();
    } else {
      current.onPlay();
    }

    playTimerRef.current = window.setTimeout(() => {
      setIsPlaying(false);
    }, 950);
  };

  const handleSelectIndex = (idx: number) => {
    if (idx < 0 || idx >= items.length) return;
    const nextItem = items[idx];
    setCurrentIndex(idx);
    setActiveForm('upper');
    setActiveVariantId(nextItem?.variants?.[0]?.id ?? null);
    setIsPlaying(false);
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      handleSelectIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < items.length - 1) {
      handleSelectIndex(currentIndex + 1);
      return;
    }

    const firstUnheardIdx = items.findIndex((_, idx) => !isItemLearned(idx));
    if (unlockAll || levelCompleted || firstUnheardIdx === -1) {
      onComplete();
    } else {
      handleSelectIndex(firstUnheardIdx);
    }
  };

  const upperSizeClass = isMultiChar
    ? 'text-[4.25rem] sm:text-[6.25rem] lg:text-[7.25rem]'
    : 'text-[7.25rem] sm:text-[9.5rem] lg:text-[10.5rem]';

  const lowerSizeClass = isMultiChar
    ? 'text-[3.5rem] sm:text-[5.25rem] lg:text-[6rem]'
    : 'text-[5.75rem] sm:text-[7.5rem] lg:text-[8.5rem]';

  return (
    <div className="relative flex min-h-[calc(100dvh-104px)] md:min-h-[calc(100dvh-96px)] w-full flex-col justify-between items-center md:items-start pt-2 pb-4 sm:py-4 md:pl-4 lg:pl-10 xl:pl-14 select-none">
      {/* Top spacer for vertical balance on desktop */}
      <div className="hidden md:block h-2" aria-hidden="true" />

      {/* Main Translucent Lesson Card */}
      <div className="w-full max-w-[340px] sm:max-w-[480px] md:max-w-[520px] lg:max-w-[560px] rounded-[32px] sm:rounded-[40px] bg-white/65 backdrop-blur-md border border-white/85 shadow-[0_20px_50px_rgba(23,37,84,0.12)] px-6 py-8 sm:px-12 sm:py-11 flex flex-col items-center justify-center gap-5 sm:gap-7">
        {/* Optional subtle badge (e.g. Short OO / Long OO) */}
        {current.badge && (
          <span className="inline-flex items-center rounded-full bg-white/80 border border-sky-200/80 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0B5ED7] shadow-xs">
            {current.badge}
          </span>
        )}

        {/* Interactive Letter / Sound Pair */}
        <div
          key={`${current.id}-${animTick}-${activeForm}`}
          className={`flex items-baseline justify-center ${
            isMultiChar ? 'gap-4 sm:gap-7' : 'gap-6 sm:gap-10'
          }`}
        >
          {/* Uppercase */}
          <button
            type="button"
            onClick={() => triggerPlay('upper')}
            aria-label={`Uppercase ${current.upper}, tap to hear phonics sound`}
            aria-pressed={activeForm === 'upper'}
            className={`relative font-phonics font-bold leading-none transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-400/50 rounded-3xl px-2 py-1 active:scale-95 ${upperSizeClass} ${
              activeForm === 'upper'
                ? 'text-[#0B63E5] drop-shadow-[0_0_22px_rgba(37,99,235,0.42)] animate-letter-pop'
                : 'text-[#172554] hover:text-[#1E3A8A]'
            }`}
          >
            {activeForm === 'upper' && (
              <svg
                aria-hidden="true"
                viewBox="0 0 36 36"
                className={`pointer-events-none absolute -top-2 -left-3 sm:-top-3 sm:-left-4 w-7 h-7 sm:w-9 sm:h-9 text-[#0B63E5] transition-transform duration-200 ${
                  isPlaying ? 'scale-115 opacity-100' : 'opacity-85'
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              >
                <path d="M18 4 L20 12" />
                <path d="M6 12 L13 17" />
                <path d="M4 24 L12 24" />
              </svg>
            )}
            {current.upper}
          </button>

          {/* Lowercase */}
          <button
            type="button"
            onClick={() => triggerPlay('lower')}
            aria-label={`Lowercase ${current.lower}, tap to hear phonics sound`}
            aria-pressed={activeForm === 'lower'}
            className={`relative font-phonics font-bold leading-none transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-400/50 rounded-3xl px-2 py-1 active:scale-95 ${lowerSizeClass} ${
              activeForm === 'lower'
                ? 'text-[#0B63E5] drop-shadow-[0_0_22px_rgba(37,99,235,0.42)] animate-letter-pop'
                : 'text-[#172554] hover:text-[#1E3A8A]'
            }`}
          >
            {activeForm === 'lower' && (
              <svg
                aria-hidden="true"
                viewBox="0 0 36 36"
                className={`pointer-events-none absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-7 h-7 sm:w-9 sm:h-9 text-[#0B63E5] scale-x-[-1] transition-transform duration-200 ${
                  isPlaying ? 'scale-y-115 scale-x-[-1.15] opacity-100' : 'opacity-85'
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              >
                <path d="M18 4 L20 12" />
                <path d="M6 12 L13 17" />
                <path d="M4 24 L12 24" />
              </svg>
            )}
            {current.lower}
          </button>
        </div>

        {/* Optional Sound Variants (e.g. Stage 5 TH Unvoiced / Voiced) */}
        {current.variants && current.variants.length > 0 && (
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/80 border border-white/90 p-1 shadow-xs">
            {current.variants.map((variant, idx) => {
              const isSelectedVariant =
                activeVariantId ? activeVariantId === variant.id : idx === 0;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => triggerPlay(undefined, variant)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition cursor-pointer ${
                    isSelectedVariant
                      ? 'bg-[#0B5ED7] text-white shadow-xs'
                      : 'text-[#172554] hover:bg-white'
                  }`}
                >
                  {variant.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Large Pill Sound Button */}
        <button
          type="button"
          onClick={() => triggerPlay()}
          aria-label={`Play phonics sound for ${current.upper}`}
          className={`group relative inline-flex items-center justify-center gap-2.5 min-w-[132px] h-14 sm:min-w-[148px] sm:h-16 rounded-full bg-gradient-to-b from-[#1D7AFC] to-[#0B5ED7] text-white shadow-[0_10px_24px_rgba(11,94,215,0.36)] hover:shadow-[0_14px_28px_rgba(11,94,215,0.45)] hover:brightness-105 active:scale-95 transition-all duration-200 cursor-pointer ${
            isPlaying ? 'scale-105 ring-4 ring-blue-300/60' : ''
          }`}
        >
          <Volume2 className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.4]" />
          {isPlaying && (
            <span className="flex items-center gap-1 h-5" aria-hidden="true">
              <span className="w-1 h-3 bg-white/90 rounded-full animate-wave-bar" />
              <span
                className="w-1 h-4.5 bg-white rounded-full animate-wave-bar"
                style={{ animationDelay: '0.15s' }}
              />
              <span
                className="w-1 h-3 bg-white/90 rounded-full animate-wave-bar"
                style={{ animationDelay: '0.3s' }}
              />
            </span>
          )}
        </button>
      </div>

      {/* Floating Bottom Navigation Bar */}
      <nav
        aria-label="Lesson sound navigation"
        className="w-full max-w-[340px] sm:max-w-[480px] md:max-w-[520px] lg:max-w-[560px] rounded-full bg-white/80 backdrop-blur-md border border-white/90 shadow-[0_12px_32px_rgba(23,37,84,0.12)] px-3 py-2 sm:px-4 sm:py-2.5 flex items-center justify-between gap-2"
      >
        {/* Previous Button */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          aria-label="Previous sound"
          className={`h-11 w-12 sm:h-12 sm:w-14 shrink-0 rounded-full flex items-center justify-center transition-all ${
            currentIndex === 0
              ? 'bg-slate-100/70 text-slate-300 cursor-not-allowed'
              : 'bg-slate-100/90 text-[#172554] hover:bg-white shadow-xs active:scale-95 cursor-pointer'
          }`}
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
        </button>

        {/* Dynamic Progress Dots */}
        <div
          className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap"
          role="tablist"
          aria-label="Lesson sounds"
        >
          {items.map((item, idx) => {
            const isActive = idx === currentIndex;
            const learned = isItemLearned(idx);
            const unlocked = isDotUnlocked(idx);

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${item.upper}${learned ? ', completed' : ''}`}
                disabled={!unlocked}
                onClick={() => handleSelectIndex(idx)}
                title={item.upper}
                className={`relative flex items-center justify-center rounded-full transition-all duration-200 ${
                  isActive
                    ? 'w-4 h-4 sm:w-4.5 sm:h-4.5 bg-[#0B5ED7] shadow-[0_0_0_4px_rgba(37,99,235,0.22)] scale-110 cursor-pointer'
                    : learned
                      ? 'w-3.5 h-3.5 sm:w-4 sm:h-4 bg-emerald-500 text-white hover:scale-110 cursor-pointer'
                      : unlocked
                        ? 'w-3 h-3 sm:w-3.5 sm:h-3.5 bg-sky-300/90 hover:bg-sky-400 hover:scale-110 cursor-pointer'
                        : 'w-2.5 h-2.5 sm:w-3 sm:h-3 bg-slate-300/75 cursor-not-allowed'
                }`}
              >
                {!isActive && learned && (
                  <Check className="w-2.5 h-2.5 stroke-[3.5]" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Next Button */}
        <button
          type="button"
          onClick={handleNext}
          aria-label={currentIndex === items.length - 1 ? completeLabel : 'Next sound'}
          className="h-11 w-14 sm:h-12 sm:w-16 shrink-0 rounded-full bg-gradient-to-b from-[#1D7AFC] to-[#0B5ED7] text-white shadow-[0_6px_16px_rgba(11,94,215,0.32)] hover:brightness-105 active:scale-95 flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.75]" />
        </button>
      </nav>
    </div>
  );
};
