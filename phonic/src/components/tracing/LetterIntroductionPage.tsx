import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeftRight, Pencil, Volume2 } from 'lucide-react';
import { audioEngine, type LetterIntroPhase } from '../../audio/audioEngine';
import { TeacherOwl } from '../characters/TeacherOwl';

interface LetterIntroductionPageProps {
  upper: string;
  lower: string;
  soundLabel?: string;
  audio?: string;
  onStartWriting: () => void;
}

export const LetterIntroductionPage: React.FC<LetterIntroductionPageProps> = ({
  upper,
  lower,
  audio,
  onStartWriting,
}) => {
  const [phase, setPhase] = useState<LetterIntroPhase>('upper');
  const [hasReachedReady, setHasReachedReady] = useState(false);
  const [showUpper, setShowUpper] = useState(true);
  const [showLower, setShowLower] = useState(false);
  const [tappedForm, setTappedForm] = useState<'upper' | 'lower' | null>(null);
  const [isPlayingTap, setIsPlayingTap] = useState(false);

  const cancelRef = useRef<(() => void) | null>(null);
  const tapTimerRef = useRef<number | null>(null);

  const runIntro = useCallback(() => {
    cancelRef.current?.();
    setTappedForm(null);
    setIsPlayingTap(false);
    setShowUpper(true);
    setShowLower(false);
    setPhase('upper');

    cancelRef.current = audioEngine.speakLetterIntro(upper, lower, (nextPhase) => {
      setPhase(nextPhase);
      if (nextPhase === 'upper') {
        setShowUpper(true);
      } else if (nextPhase === 'lower') {
        setShowUpper(true);
        setShowLower(true);
      } else if (nextPhase === 'both' || nextPhase === 'ready') {
        setShowUpper(true);
        setShowLower(true);
      }
      if (nextPhase === 'ready' || nextPhase === 'idle') {
        setShowUpper(true);
        setShowLower(true);
        setHasReachedReady(true);
      }
    });
  }, [upper, lower]);

  useEffect(() => {
    setHasReachedReady(false);
    let cancelled = false;

    const start = async () => {
      await audioEngine.loadManifest();
      if (cancelled) return;
      runIntro();
    };

    const timer = window.setTimeout(() => {
      void start();
    }, 180);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (tapTimerRef.current !== null) window.clearTimeout(tapTimerRef.current);
      cancelRef.current?.();
      cancelRef.current = null;
    };
  }, [upper, lower, runIntro]);

  const handleTapLetter = (form: 'upper' | 'lower') => {
    cancelRef.current?.();
    if (tapTimerRef.current !== null) window.clearTimeout(tapTimerRef.current);

    setTappedForm(form);
    setIsPlayingTap(true);
    setShowUpper(true);
    setShowLower(true);

    audioEngine.speakPhoneme(audio || lower, false, () => {
      setIsPlayingTap(false);
      setTappedForm((curr) => (curr === form ? null : curr));
    });

    // Safe fallback if audio is muted or blocked
    tapTimerRef.current = window.setTimeout(() => {
      setIsPlayingTap(false);
      setTappedForm((curr) => (curr === form ? null : curr));
    }, 950);
  };

  const upperHighlighted = phase === 'upper' || tappedForm === 'upper';
  const lowerHighlighted = phase === 'lower' || tappedForm === 'lower';
  const isComparing = phase === 'both' || phase === 'ready' || hasReachedReady;

  const captionText =
    phase === 'upper'
      ? `This is capital ${upper}.`
      : phase === 'lower'
        ? `This is small ${lower}.`
        : "Now, let's learn to write them!";

  const isMultiChar = upper.length > 1 || lower.length > 1;
  const glyphSizeClass = isMultiChar
    ? 'text-[52px] sm:text-[68px]'
    : 'text-[82px] sm:text-[106px]';

  return (
    <div className="w-full max-w-[580px] mx-auto rounded-[32px] sm:rounded-[40px] bg-white/70 backdrop-blur-md border border-white/90 shadow-[0_24px_60px_rgba(23,37,84,0.14)] px-4 py-6 sm:px-9 sm:py-8 flex flex-col items-center gap-5 sm:gap-6 select-none">
      {/* Owl Mascot + Speech Bubble */}
      <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 w-full">
        <TeacherOwl
          mood={hasReachedReady || isPlayingTap ? 'cheering' : 'pointing'}
          size={78}
          className="shrink-0 -ml-2 sm:ml-0"
        />
        <button
          type="button"
          onClick={runIntro}
          title="Replay introduction"
          className="group inline-flex items-center gap-2.5 rounded-full bg-white/95 border border-white px-4 py-2.5 sm:px-5 sm:py-3 shadow-[0_6px_20px_rgba(23,37,84,0.08)] hover:shadow-[0_8px_24px_rgba(37,99,235,0.16)] transition active:scale-98 cursor-pointer text-left"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#0B63E5] group-hover:bg-sky-100 transition">
            <Volume2 className="w-4 h-4" />
          </span>
          <span className="font-display text-sm sm:text-base font-extrabold text-[#172554]">
            {captionText}
          </span>
        </button>
      </div>

      {/* Capital & Lowercase Interactive Cards */}
      <div className="relative w-full flex items-center justify-center gap-3 sm:gap-6 py-1">
        {/* Capital Letter Card */}
        <div
          className={`flex flex-col items-center gap-2.5 transition-all duration-500 ease-out ${
            showUpper ? 'opacity-100' : 'opacity-0 scale-50'
          }`}
        >
          <button
            type="button"
            onClick={() => handleTapLetter('upper')}
            aria-label={`Capital ${upper}, tap to hear phonics sound`}
            className={`relative w-32 h-36 sm:w-44 sm:h-48 rounded-[28px] sm:rounded-[32px] border-[3px] flex items-center justify-center font-phonics font-bold leading-none transition-all duration-300 cursor-pointer active:scale-95 ${glyphSizeClass} ${
              upperHighlighted
                ? 'border-amber-300 bg-gradient-to-b from-amber-50/95 via-white to-sky-50/90 shadow-[0_0_30px_rgba(251,191,36,0.48)] ring-4 ring-amber-200/60 scale-[1.06] -translate-y-1.5'
                : 'border-amber-200/90 bg-white/95 shadow-[0_12px_28px_rgba(23,37,84,0.08)] hover:border-amber-300 hover:scale-[1.02]'
            }`}
          >
            {/* 3-ray sparkle accent when active */}
            {upperHighlighted && (
              <svg
                aria-hidden="true"
                viewBox="0 0 36 36"
                className="pointer-events-none absolute -top-4 -left-4 w-8 h-8 text-amber-400 drop-shadow-xs"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              >
                <path d="M18 4 L20 12" />
                <path d="M6 12 L13 17" />
                <path d="M4 24 L12 24" />
              </svg>
            )}

            {/* Sparkle stars when tapped/active */}
            {upperHighlighted && (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 text-amber-400 text-sm animate-pulse"
                >
                  ✦
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 text-sky-400 text-xs animate-pulse"
                >
                  ✦
                </span>
              </>
            )}

            <span className="bg-gradient-to-b from-[#38BDF8] via-[#1D7AFC] to-[#0B5ED7] bg-clip-text text-transparent drop-shadow-[0_3px_8px_rgba(37,99,235,0.25)]">
              {upper}
            </span>

            {/* Sound wave bars while tapped */}
            {tappedForm === 'upper' && isPlayingTap && (
              <span
                aria-hidden="true"
                className="absolute bottom-2.5 right-3 flex items-center gap-0.5 h-4"
              >
                <span className="w-1 h-2 bg-[#0B63E5] rounded-full animate-wave-bar" />
                <span
                  className="w-1 h-3.5 bg-[#0B63E5] rounded-full animate-wave-bar"
                  style={{ animationDelay: '0.15s' }}
                />
                <span
                  className="w-1 h-2 bg-[#0B63E5] rounded-full animate-wave-bar"
                  style={{ animationDelay: '0.3s' }}
                />
              </span>
            )}
          </button>

          <span
            className={`px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wider uppercase shadow-xs transition-colors ${
              upperHighlighted
                ? 'bg-amber-100 text-amber-900 border border-amber-200'
                : 'bg-white/90 text-[#172554] border border-slate-200/80'
            }`}
          >
            CAPITAL {upper}
          </span>
        </div>

        {/* Center Link / Compare Icon */}
        <div
          aria-hidden="true"
          className={`flex items-center justify-center transition-all duration-500 ${
            isComparing ? 'opacity-100 scale-100' : 'opacity-0 scale-50 w-0 overflow-hidden'
          }`}
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-amber-50 border-2 border-amber-200 text-amber-500 flex items-center justify-center shadow-xs">
            <ArrowLeftRight className="w-4 h-4" />
          </div>
        </div>

        {/* Lowercase Letter Card */}
        <div
          className={`flex flex-col items-center gap-2.5 transition-all duration-500 ease-out ${
            showLower ? 'opacity-100' : 'opacity-0 scale-50 pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={() => handleTapLetter('lower')}
            aria-label={`Small ${lower}, tap to hear phonics sound`}
            className={`relative w-32 h-36 sm:w-44 sm:h-48 rounded-[28px] sm:rounded-[32px] border-[3px] flex items-center justify-center font-phonics font-bold leading-none transition-all duration-300 cursor-pointer active:scale-95 ${glyphSizeClass} ${
              lowerHighlighted
                ? 'border-sky-400 bg-gradient-to-b from-sky-50/95 via-white to-blue-50/90 text-[#0B63E5] shadow-[0_0_28px_rgba(14,165,233,0.42)] ring-4 ring-sky-200/70 scale-[1.06] -translate-y-1.5'
                : 'border-sky-200/90 bg-white/95 text-[#172554] shadow-[0_12px_28px_rgba(23,37,84,0.08)] hover:border-sky-300 hover:scale-[1.02]'
            }`}
          >
            {lowerHighlighted && (
              <>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 w-2 h-2 rounded-full bg-sky-400 animate-ping"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 text-sky-500 text-sm animate-pulse"
                >
                  ✦
                </span>
              </>
            )}

            <span>{lower}</span>

            {tappedForm === 'lower' && isPlayingTap && (
              <span
                aria-hidden="true"
                className="absolute bottom-2.5 right-3 flex items-center gap-0.5 h-4"
              >
                <span className="w-1 h-2 bg-[#0B63E5] rounded-full animate-wave-bar" />
                <span
                  className="w-1 h-3.5 bg-[#0B63E5] rounded-full animate-wave-bar"
                  style={{ animationDelay: '0.15s' }}
                />
                <span
                  className="w-1 h-2 bg-[#0B63E5] rounded-full animate-wave-bar"
                  style={{ animationDelay: '0.3s' }}
                />
              </span>
            )}
          </button>

          <span
            className={`px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wider shadow-xs transition-colors ${
              lowerHighlighted
                ? 'bg-sky-100 text-sky-900 border border-sky-200'
                : 'bg-white/90 text-[#172554] border border-slate-200/80'
            }`}
          >
            small {lower}
          </span>
        </div>
      </div>

      {/* Liquid "Start Writing" Button — Hidden until intro audio completes */}
      <div className="w-full flex items-center justify-center min-h-[76px]">
        {hasReachedReady && (
          <div className="relative animate-liquid-reveal">
            {/* Decorative liquid droplets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-4 w-2.5 h-2.5 rounded-full bg-sky-400/80 animate-bounce"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1.5 -right-3 w-2 h-2 rounded-full bg-violet-400/80 animate-pulse"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-1.5 -right-5 w-3 h-3 rounded-full bg-cyan-300/80 animate-bounce"
              style={{ animationDelay: '0.25s' }}
            />

            <button
              type="button"
              onClick={() => {
                cancelRef.current?.();
                onStartWriting();
              }}
              className="group relative overflow-hidden inline-flex items-center justify-center gap-3 min-w-[240px] sm:min-w-[280px] px-8 py-4 sm:py-4.5 rounded-[999px] bg-gradient-to-r from-[#38BDF8] via-[#2563EB] to-[#7C3AED] text-white font-display font-extrabold text-lg sm:text-xl shadow-[0_14px_34px_rgba(37,99,235,0.42),0_0_24px_rgba(139,92,246,0.35)] ring-2 ring-white/75 hover:scale-[1.03] hover:brightness-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              {/* Glossy top highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-1 h-3 rounded-full bg-white/35 blur-[1px]"
              />
              {/* Animated liquid sheen */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-liquid-sheen"
              />
              <Pencil className="relative z-10 w-5 h-5 sm:w-6 sm:h-6 stroke-[2.4]" />
              <span className="relative z-10">Start Writing</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
