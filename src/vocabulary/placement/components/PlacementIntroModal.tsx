import { Compass, Sparkles, X } from 'lucide-react';

interface PlacementIntroModalProps {
  open: boolean;
  onStartQuiz: () => void;
  onMaybeLater: () => void;
}

export function PlacementIntroModal({
  open,
  onStartQuiz,
  onMaybeLater,
}: PlacementIntroModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="placement-intro-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#092B67]/50 p-4 backdrop-blur-xs"
      onClick={onMaybeLater}
    >
      <div
        className="storybook-shadow relative w-full max-w-lg rounded-[32px] border-[5px] border-[#FFC629] bg-[#FFFDF5] p-6 text-center sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onMaybeLater}
          aria-label="Close"
          className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F1F7FF] text-[#4A6082] hover:bg-[#E2ECF9] hover:text-[#092B67]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#FFD978] bg-[#FFF4DB] shadow-xs">
          <Compass className="h-9 w-9 text-[#F28B55]" />
        </div>

        <h2
          id="placement-intro-title"
          className="font-display text-2xl font-extrabold text-[#092B67] sm:text-3xl"
        >
          Let&apos;s Discover Your Vocabulary Level!
        </h2>

        <p className="mt-3 text-sm font-medium leading-relaxed text-[#4A6082] sm:text-base">
          Do you know how many English words you understand? Take this short quiz to discover your
          vocabulary level and find the best place to start learning.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3.5 font-display text-lg font-extrabold text-[#092B67] shadow-md transition-transform hover:-translate-y-0.5 active:scale-[0.99]"
          >
            <Sparkles className="h-5 w-5" />
            <span>Take the Placement Quiz</span>
          </button>

          <button
            type="button"
            onClick={onMaybeLater}
            className="inline-flex w-full cursor-pointer items-center justify-center rounded-full border-2 border-[#CFE0F7] bg-white px-6 py-2.5 font-display text-sm font-bold text-[#4A6082] transition-colors hover:border-[#1261C9]/40 hover:text-[#092B67]"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
}
