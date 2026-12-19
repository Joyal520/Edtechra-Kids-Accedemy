import React from 'react';
import { ArrowRight, Headphones, Lock, RotateCcw, Volume2 } from 'lucide-react';
import { AnswerConfetti } from '../ui/AnswerFeedback';

export interface ListenAndTapShellProps {
  /** Top-left stage & level indicator, e.g. "Stage 2 · Level 4 of 8" */
  stageLabel: string;
  /** Current 0-based question index */
  questionIndex: number;
  /** Total number of questions */
  totalQuestions: number;
  /** Answer options to display */
  options: string[];
  /** Currently selected option */
  selectedOption: string | null;
  /** Correct target word (for highlighting right answer) */
  targetWord: string;
  /** Current feedback state */
  feedback: 'none' | 'correct' | 'wrong';
  /** Number of attempts on current question */
  attempts?: number;
  /** Called when Play Word button is tapped */
  onPlayWord: () => void;
  /** Called when an answer card is tapped */
  onPickOption: (option: string) => void;
  /** Called when Next button is tapped */
  onNext: () => void;
  /** Label for the Next button */
  nextLabel: string;
  /** Optional custom wrong-answer hint */
  wrongMessage?: string;
}

const CARD_ACCENTS = [
  'border-[#7DD3FC] shadow-[0_8px_22px_rgba(56,189,248,0.18)] hover:border-[#0EA5E9]',
  'border-[#C084FC] shadow-[0_8px_22px_rgba(168,85,247,0.18)] hover:border-[#9333EA]',
  'border-[#4ADE80] shadow-[0_8px_22px_rgba(34,197,94,0.18)] hover:border-[#16A34A]',
  'border-[#FBBF24] shadow-[0_8px_22px_rgba(245,158,11,0.18)] hover:border-[#D97706]',
];

export const ListenAndTapBackground: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-y-0 right-0 left-0 md:left-64 z-0 overflow-hidden"
  >
    <img
      src="https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/listen-and-tap-bg.webp"
      alt=""
      className="h-full w-full object-cover object-[76%_center] md:object-center"
    />
  </div>
);

export const ListenAndTapShell: React.FC<ListenAndTapShellProps> = ({
  stageLabel,
  questionIndex,
  totalQuestions,
  options,
  selectedOption,
  targetWord,
  feedback,
  onPlayWord,
  onPickOption,
  onNext,
  nextLabel,
  wrongMessage = 'Try again! Listen and tap the matching word.',
}) => {
  const isThreeCol = options.length === 3;
  const maxDots = Math.min(totalQuestions, 10);

  return (
    <div className="w-full max-w-[660px] mx-auto rounded-[32px] sm:rounded-[38px] bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_24px_60px_rgba(23,37,84,0.14)] px-5 py-6 sm:px-10 sm:py-8 flex flex-col items-center gap-5 sm:gap-6 select-none">
      {/* Top Section: Stage & Level Pill + Progress Indicators */}
      <div className="w-full flex items-center justify-between gap-3 flex-wrap">
        <span className="inline-flex items-center rounded-full bg-white/90 border border-sky-100 px-4 py-1.5 text-xs sm:text-sm font-extrabold text-[#1D4ED8] shadow-xs">
          {stageLabel}
        </span>

        <div className="flex items-center gap-1.5" aria-label={`Question ${questionIndex + 1} of ${totalQuestions}`}>
          {Array.from({ length: maxDots }).map((_, idx) => {
            const activeIdx =
              totalQuestions > maxDots
                ? Math.min(maxDots - 1, Math.floor((questionIndex / totalQuestions) * maxDots))
                : questionIndex;
            const isCurrent = idx === activeIdx;
            const isDone = idx < activeIdx || (isCurrent && feedback === 'correct');
            return (
              <span
                key={idx}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  isCurrent
                    ? 'w-6 bg-[#2563EB] shadow-[0_0_8px_rgba(37,99,235,0.4)]'
                    : isDone
                      ? 'w-3 bg-emerald-400'
                      : 'w-3.5 bg-white/90 border border-sky-200'
                }`}
              />
            );
          })}
          <span className="ml-1.5 text-xs font-extrabold text-[#172554]/70 tabular-nums">
            {questionIndex + 1}/{totalQuestions}
          </span>
        </div>
      </div>

      {/* Centered LISTEN & TAP Pill */}
      <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/95 border border-sky-100 text-[#172554] font-extrabold text-xs uppercase tracking-wider shadow-xs">
        <Headphones className="w-3.5 h-3.5 text-[#2563EB]" />
        <span>LISTEN &amp; TAP</span>
      </span>

      {/* Main Section: Heading + Prominent Play Word Button */}
      <div className="flex flex-col items-center gap-3.5 text-center">
        <div className="relative inline-flex items-center justify-center px-6">
          <span aria-hidden="true" className="text-amber-400 font-black text-xl sm:text-2xl mr-2 select-none">
            ╲
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#172554] tracking-tight">
            Listen carefully!
          </h2>
          <span aria-hidden="true" className="text-amber-400 font-black text-xl sm:text-2xl ml-2 select-none">
            ╱
          </span>
        </div>

        <button
          type="button"
          onClick={onPlayWord}
          aria-label="Replay word audio"
          className="inline-flex items-center justify-center gap-2.5 min-w-[200px] sm:min-w-[230px] px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-b from-[#FACC15] via-[#FBBF24] to-[#F59E0B] hover:brightness-105 active:scale-95 text-[#172554] font-display font-extrabold text-lg sm:text-xl shadow-[0_10px_24px_rgba(245,158,11,0.36)] border-2 border-white/80 transition cursor-pointer"
        >
          <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
          <span>Play Word</span>
        </button>
      </div>

      {/* Answer Section */}
      <div
        className={`grid gap-3.5 sm:gap-4 w-full ${
          isThreeCol ? 'grid-cols-3' : 'grid-cols-2 max-w-lg'
        }`}
      >
        {options.map((opt, idx) => {
          const isSelected = selectedOption === opt;
          const isRight = feedback === 'correct' && opt === targetWord;
          const isWrong = feedback === 'wrong' && isSelected;
          const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];

          return (
            <button
              key={opt}
              type="button"
              onClick={() => onPickOption(opt)}
              className={`relative min-h-[88px] sm:min-h-[112px] rounded-[24px] sm:rounded-[28px] border-[3px] font-display text-2xl sm:text-4xl font-extrabold tracking-wide transition-all duration-200 active:scale-95 cursor-pointer px-2 ${
                isRight
                  ? 'animate-success-pop border-emerald-500 bg-emerald-50 text-emerald-700 shadow-[0_10px_24px_rgba(16,185,129,0.3)] scale-[1.04]'
                  : isWrong
                    ? 'animate-shake-gentle border-rose-500 bg-rose-50 text-rose-700 shadow-sm'
                    : `bg-white/95 text-[#172554] hover:-translate-y-0.5 ${accent}`
              }`}
            >
              <AnswerConfetti active={isRight} />
              {opt}
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      <div className="relative min-h-[34px] flex items-center justify-center">
        {feedback === 'wrong' && (
          <span className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full bg-amber-100/95 border border-amber-200 text-amber-900 font-extrabold text-sm sm:text-base shadow-xs">
            <RotateCcw className="w-4 h-4" />
            <span>{wrongMessage}</span>
          </span>
        )}
      </div>

      {/* Bottom Section: Next Button */}
      <button
        type="button"
        onClick={onNext}
        disabled={feedback !== 'correct'}
        className={`w-full max-w-[260px] sm:max-w-[300px] inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-full font-display font-extrabold text-base sm:text-lg transition-all duration-200 ${
          feedback === 'correct'
            ? 'bg-gradient-to-r from-[#22C55E] to-[#16A34A] hover:brightness-105 text-white shadow-[0_10px_24px_rgba(22,163,74,0.35)] active:scale-95 cursor-pointer'
            : 'bg-slate-200/85 text-slate-400 cursor-not-allowed'
        }`}
      >
        {feedback !== 'correct' && <Lock className="w-4 h-4" />}
        <span>{nextLabel}</span>
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};
