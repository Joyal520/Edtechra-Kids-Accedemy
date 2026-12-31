import { ArrowRight, Compass, RotateCcw, Star } from 'lucide-react';
import type { PlacementAttemptRecord } from '../placementStore';

interface PlacementBannerProps {
  latestAttempt: PlacementAttemptRecord | null;
  onStartQuiz: () => void;
  onGoToLevel: (level: 1 | 2) => void;
}

export function PlacementBanner({
  latestAttempt,
  onStartQuiz,
  onGoToLevel,
}: PlacementBannerProps) {
  if (!latestAttempt) {
    return (
      <div className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 rounded-[26px] border-2 border-[#FFD978] bg-[#FFFDF5] p-5 shadow-xs sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#FFD978] bg-[#FFF4DB]">
              <Compass className="h-6 w-6 text-[#F28B55]" />
            </div>
            <div>
              <h3 className="font-display text-base font-extrabold text-[#092B67] sm:text-lg">
                Not sure where to start?
              </h3>
              <p className="text-xs font-medium text-[#4A6082] sm:text-sm">
                Take the short Vocabulary Placement Quiz to find your recommended level.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-5 py-2.5 font-display text-sm font-extrabold text-[#092B67] shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <span>Take the Placement Quiz</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  const tierBadge =
    latestAttempt.resultTier === 'strong_level2'
      ? 'Strong Level 2 Vocabulary'
      : latestAttempt.resultTier === 'level2'
      ? 'Ready for Level 2'
      : 'Start with Level 1';

  return (
    <div className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-4 rounded-[26px] border-2 border-[#76BDB5] bg-[#EEF8F4] p-5 shadow-xs sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#2DC66E]/40 bg-white">
            <Star className="h-6 w-6 fill-[#FFC629] text-[#E0A800]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-base font-extrabold text-[#092B67] sm:text-lg">
                Placement Result: Level {latestAttempt.recommendedLevel}
              </span>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#1D7A4C]">
                {tierBadge}
              </span>
            </div>
            <p className="mt-0.5 text-xs font-semibold text-[#4A6082] sm:text-sm">
              Score: {latestAttempt.totalScore} / {latestAttempt.maxScore}
              {latestAttempt.level2Score !== null
                ? ` (Level 1: ${latestAttempt.level1Score}/${latestAttempt.level1Total}, Level 2: ${latestAttempt.level2Score}/${latestAttempt.level2Total})`
                : ` (Level 1: ${latestAttempt.level1Score}/${latestAttempt.level1Total})`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onGoToLevel(latestAttempt.recommendedLevel)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-5 py-2.5 font-display text-sm font-extrabold text-[#092B67] shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <span>Go to Level {latestAttempt.recommendedLevel}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#CFE0F7] bg-white px-4 py-2 font-display text-xs font-extrabold text-[#092B67] hover:border-[#1261C9]/40"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#1261C9]" />
            <span>Retake Quiz</span>
          </button>
        </div>
      </div>
    </div>
  );
}
