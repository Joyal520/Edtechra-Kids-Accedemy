import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Home,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { LEVEL1_UNITS, type Level1Unit } from '../data/level1Vocabulary';
import { LEVEL2_UNITS, type Level2Unit } from '../data/level2Vocabulary';
import { loadLevel1Progress, type ActivityId } from '../vocabulary/level1/progressStore';
import { loadLevel2Progress, type Level2ActivityId } from '../vocabulary/level2/progressStore';
import { Level1Home } from '../vocabulary/level1/components/Level1Home';
import { UnitScreen } from '../vocabulary/level1/components/UnitScreen';
import { ActivityRunner } from '../vocabulary/level1/components/ActivityRunner';
import { ParentProgressModal } from '../vocabulary/level1/components/ParentProgressModal';
import { Level2Home } from '../vocabulary/level2/components/Level2Home';
import { Level2UnitScreen } from '../vocabulary/level2/components/Level2UnitScreen';
import { Level2ActivityRunner } from '../vocabulary/level2/components/Level2ActivityRunner';
import { Level2NotebookModal } from '../vocabulary/level2/components/Level2NotebookModal';
import { Level2MissingAssetsModal } from '../vocabulary/level2/components/Level2MissingAssetsModal';
import {
  getLatestPlacementAttempt,
  markPlacementIntroDismissed,
  shouldShowPlacementIntroModal,
  type PlacementAttemptRecord,
} from '../vocabulary/placement/placementStore';
import { PlacementIntroModal } from '../vocabulary/placement/components/PlacementIntroModal';
import { PlacementRunner } from '../vocabulary/placement/components/PlacementRunner';

interface VocabularyViewProps {
  onBackEnglish: () => void;
  onBackHome: () => void;
}

export function VocabularyView({ onBackEnglish, onBackHome }: VocabularyViewProps) {
  const { firebaseUser, activeStudent } = useAuth();
  const studentId = activeStudent?.id || firebaseUser?.uid || 'guest';

  const [selectedLevel, setSelectedLevel] = useState<1 | 2 | 3>(1);
  // Show the clean hero landing view first; clicking "Continue Learning" reveals collections/units
  const [browsingLevel, setBrowsingLevel] = useState<1 | 2 | null>(null);

  // Placement Assessment state (isolated from L1/L2 learning progress)
  const [placementOpen, setPlacementOpen] = useState(false);
  const [placementIntroOpen, setPlacementIntroOpen] = useState(false);
  const [placementSummaryOpen, setPlacementSummaryOpen] = useState(false);
  const [latestPlacement, setLatestPlacement] = useState<PlacementAttemptRecord | null>(() =>
    getLatestPlacementAttempt(studentId)
  );

  useEffect(() => {
    setLatestPlacement(getLatestPlacementAttempt(studentId));
    setPlacementIntroOpen(shouldShowPlacementIntroModal(studentId));
  }, [studentId]);

  const handleOpenPlacementQuiz = () => {
    markPlacementIntroDismissed(studentId);
    setPlacementIntroOpen(false);
    setPlacementSummaryOpen(false);
    setPlacementOpen(true);
  };

  const handleMaybeLaterPlacement = () => {
    markPlacementIntroDismissed(studentId);
    setPlacementIntroOpen(false);
  };

  const handleStartRecommendedLevel = (level: 1 | 2) => {
    setLatestPlacement(getLatestPlacementAttempt(studentId));
    setPlacementOpen(false);
    setActiveL1Unit(null);
    setActiveL1Activity(null);
    setActiveL2Unit(null);
    setActiveL2Activity(null);
    setSelectedLevel(level);
    setBrowsingLevel(level);
  };

  // Level 1 state
  const [activeL1Unit, setActiveL1Unit] = useState<Level1Unit | null>(null);
  const [activeL1Activity, setActiveL1Activity] = useState<{
    activityId: ActivityId;
    sessionIndex: number;
  } | null>(null);
  const [parentOpen, setParentOpen] = useState(false);

  // Level 2 state
  const [activeL2Unit, setActiveL2Unit] = useState<Level2Unit | null>(null);
  const [activeL2Activity, setActiveL2Activity] = useState<{
    activityId: Level2ActivityId;
    sessionIndex: number;
  } | null>(null);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [missingOpen, setMissingOpen] = useState(false);

  // Full-screen Placement Assessment Runner
  if (placementOpen) {
    return (
      <div className="min-h-screen bg-[#F1F7FF]">
        <PlacementRunner
          studentId={studentId}
          onExit={() => {
            setLatestPlacement(getLatestPlacementAttempt(studentId));
            setPlacementOpen(false);
          }}
          onStartRecommendedLevel={handleStartRecommendedLevel}
        />
      </div>
    );
  }

  // Full-screen Activity Runners
  if (selectedLevel === 1 && activeL1Unit && activeL1Activity) {
    return (
      <div className="min-h-screen bg-[#F1F7FF]">
        <ActivityRunner
          unit={activeL1Unit}
          activityId={activeL1Activity.activityId}
          sessionIndex={activeL1Activity.sessionIndex}
          onExit={() => setActiveL1Activity(null)}
          onComplete={(nextId, nextSessionIndex) => {
            if (nextId) {
              setActiveL1Activity({
                activityId: nextId,
                sessionIndex: nextSessionIndex ?? activeL1Activity.sessionIndex,
              });
            } else {
              setActiveL1Activity(null);
            }
          }}
        />
      </div>
    );
  }

  if (selectedLevel === 2 && activeL2Unit && activeL2Activity) {
    return (
      <div className="min-h-screen bg-[#F1F7FF]">
        <Level2ActivityRunner
          unit={activeL2Unit}
          activityId={activeL2Activity.activityId}
          sessionIndex={activeL2Activity.sessionIndex}
          onExit={() => setActiveL2Activity(null)}
          onComplete={(nextId) => {
            if (nextId) {
              setActiveL2Activity({
                activityId: nextId,
                sessionIndex: activeL2Activity.sessionIndex,
              });
            } else {
              setActiveL2Activity(null);
            }
          }}
        />
      </div>
    );
  }

  const hasActiveUnit = Boolean(
    (selectedLevel === 1 && activeL1Unit) || (selectedLevel === 2 && activeL2Unit)
  );
  const isLandingView = !hasActiveUnit && browsingLevel === null;

  const headerTitle =
    selectedLevel === 1 && activeL1Unit
      ? activeL1Unit.title
      : selectedLevel === 2 && activeL2Unit
      ? activeL2Unit.title
      : browsingLevel !== null
      ? `Level ${browsingLevel} Vocabulary`
      : 'Vocabulary World';

  // Live progress calculation for the landing card
  const l1Progress = loadLevel1Progress();
  const l1Completed = LEVEL1_UNITS.filter((u) => l1Progress.units[u.id]?.completed).length;
  const l1Total = LEVEL1_UNITS.length;

  const l2Progress = loadLevel2Progress();
  const l2Completed = LEVEL2_UNITS.filter((u) => l2Progress.units[u.id]?.completed).length;
  const l2Total = LEVEL2_UNITS.length;

  const activeCompleted = selectedLevel === 1 ? l1Completed : l2Completed;
  const activeTotal = selectedLevel === 1 ? l1Total : l2Total;
  const activePct = activeTotal > 0 ? Math.round((activeCompleted / activeTotal) * 100) : 0;

  return (
    <div
      className={`relative flex min-h-screen flex-col ${
        hasActiveUnit ? 'bg-[#F1F7FF] pb-16' : isLandingView ? 'bg-[#6BC8FF]' : 'bg-[#F1F7FF] pb-16'
      }`}
    >
      {/* Shared Top Navigation (Preserved) */}
      <header className="sticky top-0 z-40 border-b border-[#1261C9]/15 bg-white/95 px-4 py-2.5 backdrop-blur-md shadow-xs sm:px-6 sm:py-3">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (selectedLevel === 1 && activeL1Unit) setActiveL1Unit(null);
                else if (selectedLevel === 2 && activeL2Unit) setActiveL2Unit(null);
                else if (browsingLevel !== null) setBrowsingLevel(null);
                else onBackEnglish();
              }}
              className="btn-liquid-secondary btn-liquid-sm"
            >
              <ArrowLeft className="h-4 w-4 text-[#1261C9]" />
              <span>
                {hasActiveUnit
                  ? `Level ${selectedLevel}`
                  : browsingLevel !== null
                  ? 'Vocabulary World'
                  : 'English World'}
              </span>
            </button>

            <button
              type="button"
              onClick={onBackHome}
              className="btn-liquid-outline btn-liquid-sm"
            >
              <Home className="h-4 w-4 text-[#168FE5]" />
              <span className="hidden sm:inline">Homepage</span>
            </button>
          </div>

          <h1 className="font-display text-lg font-extrabold text-[#092B67] sm:text-xl">
            {headerTitle}
          </h1>

          <div className="w-16 sm:w-28" />
        </div>
      </header>

      {/* CLEAN HERO LANDING VIEW — Matches Reference Screenshot */}
      {isLandingView ? (
        <main className="relative flex flex-1 items-center overflow-hidden bg-[#6BC8FF]">
          {/* Shared Illustrated Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-[#6BC8FF] bg-cover bg-[position:78%_bottom] bg-no-repeat md:bg-[position:right_bottom]"
            style={{ backgroundImage: "url('/assets/vocabulary/bg-vocab-home.jpg')" }}
          />
          {/* Subtle left-side scrim on small screens so text stays effortlessly legible */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#7CD2FF]/55 via-[#7CD2FF]/20 to-transparent lg:bg-none"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start px-5 py-8 sm:px-8 sm:py-12 lg:py-14">
            <div className="w-full max-w-[440px]">
              {/* Large Rounded Bold Navy Heading */}
              <div className="relative inline-block">
                <h2 className="font-display text-[44px] leading-[1.02] font-extrabold tracking-tight text-[#092B67] sm:text-[58px]">
                  Vocabulary
                  <br />
                  World
                </h2>
                {/* Subtle warm yellow burst rays matching reference */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none -right-8 bottom-3 hidden sm:flex absolute flex-col gap-1.5"
                >
                  <span className="h-1.5 w-4 -rotate-12 rounded-full bg-[#FFC629]" />
                  <span className="h-1.5 w-5 rounded-full bg-[#FFC629]" />
                  <span className="h-1.5 w-4 rotate-12 rounded-full bg-[#FFC629]" />
                </span>
              </div>

              {/* Rounded Pill-Style Level Selector */}
              <div
                role="tablist"
                aria-label="Vocabulary level selector"
                className="mt-5 inline-flex items-center gap-1 rounded-full border border-white/80 bg-white/88 p-1.5 shadow-sm backdrop-blur-xs"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedLevel === 1}
                  onClick={() => setSelectedLevel(1)}
                  className={`cursor-pointer rounded-full px-5 py-2 font-display text-sm font-extrabold transition-all ${
                    selectedLevel === 1
                      ? 'bg-[#1261C9] text-white shadow-xs'
                      : 'text-[#092B67]/80 hover:text-[#092B67]'
                  }`}
                >
                  Level 1
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedLevel === 2}
                  onClick={() => setSelectedLevel(2)}
                  className={`cursor-pointer rounded-full px-5 py-2 font-display text-sm font-extrabold transition-all ${
                    selectedLevel === 2
                      ? 'bg-[#1261C9] text-white shadow-xs'
                      : 'text-[#092B67]/80 hover:text-[#092B67]'
                  }`}
                >
                  Level 2
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedLevel === 3}
                  onClick={() => setSelectedLevel(3)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 font-display text-sm font-extrabold transition-all ${
                    selectedLevel === 3
                      ? 'bg-[#1261C9] text-white shadow-xs'
                      : 'text-[#092B67]/75 hover:text-[#092B67]'
                  }`}
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>L3</span>
                </button>
              </div>

              {/* Single Prominent Level Information Card */}
              <div className="mt-6 rounded-[30px] border-2 border-[#CFE2FB] bg-white/95 p-6 shadow-[0_14px_34px_-12px_rgba(9,43,103,0.18)] backdrop-blur-xs sm:p-7">
                {selectedLevel === 3 ? (
                  <>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FB] px-3.5 py-1 font-display text-xs font-extrabold tracking-wide text-[#4A6082] uppercase">
                      <Lock className="h-3 w-3" />
                      LEVEL 3
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-extrabold text-[#092B67] sm:text-3xl">
                      Coming Soon
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#4A6082]">
                      Level 3 is locked while new units are prepared. Start with Level 1 or Level 2 today!
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedLevel(2)}
                      className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FFC629] px-6 py-3.5 font-display text-base font-extrabold text-[#092B67] shadow-[0_6px_0_#E5A500] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 sm:text-lg"
                    >
                      <Sparkles className="h-5 w-5" />
                      <span>Explore Level 2</span>
                      <ArrowRight className="h-5 w-5" />
                    </button>
                  </>
                ) : (
                  <>
                    <span className="inline-flex items-center rounded-full bg-[#FFF0B8] px-3.5 py-1 font-display text-xs font-extrabold tracking-wide text-[#5D4622] uppercase">
                      LEVEL {selectedLevel}
                    </span>

                    <h3 className="mt-3 font-display text-2xl font-extrabold text-[#092B67] sm:text-[30px]">
                      {selectedLevel === 1 ? 'My First Word World' : 'Exploring My World'}
                    </h3>

                    {/* Actual Student Progress Bar */}
                    <div className="mt-4 flex items-center gap-3">
                      <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#E3EDF9]">
                        <div
                          className="h-full rounded-full bg-[#1261C9] transition-all duration-300"
                          style={{ width: `${activePct}%` }}
                        />
                      </div>
                      <span className="shrink-0 text-xs font-extrabold text-[#092B67]/80 sm:text-sm">
                        {activeCompleted} of {activeTotal} units completed
                      </span>
                    </div>

                    {/* Primary Warm Yellow CTA */}
                    <button
                      type="button"
                      onClick={() => setBrowsingLevel(selectedLevel)}
                      className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#FFC629] px-6 py-3.5 font-display text-lg font-extrabold text-[#092B67] shadow-[0_6px_0_#E5A500] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 sm:text-xl"
                    >
                      <Play className="h-5 w-5 fill-[#092B67]" />
                      <span>Continue Learning</span>
                      <ArrowRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Compact Placement Quiz Integration (never dominates the page) */}
              <div className="mt-4 rounded-2xl border border-white/80 bg-white/88 px-4 py-3.5 shadow-xs backdrop-blur-xs">
                {!latestPlacement ? (
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-2.5">
                      <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#1261C9]" />
                      <div>
                        <div className="font-display text-sm font-extrabold text-[#092B67]">
                          Not sure where to start?
                        </div>
                        <p className="text-xs font-medium text-[#4A6082]">
                          Take the short Vocabulary Placement Quiz to find your recommended level.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleOpenPlacementQuiz}
                      className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#1261C9]/20 bg-[#F1F7FF] px-4 py-2 font-display text-xs font-extrabold text-[#1261C9] transition-colors hover:bg-[#1261C9] hover:text-white"
                    >
                      Take the Placement Quiz
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 shrink-0 text-[#E0A800]" />
                      <span className="font-display text-sm font-extrabold text-[#092B67]">
                        Your Recommended Level: Level {latestPlacement.recommendedLevel}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPlacementSummaryOpen(true)}
                        className="cursor-pointer rounded-full border-2 border-[#1261C9]/20 bg-[#F1F7FF] px-3.5 py-1.5 font-display text-xs font-extrabold text-[#1261C9] hover:bg-[#1261C9] hover:text-white"
                      >
                        View My Result
                      </button>
                      <button
                        type="button"
                        onClick={handleOpenPlacementQuiz}
                        aria-label="Retake placement quiz"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#CFE2FB] bg-white text-[#4A6082] hover:text-[#1261C9]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile breathing space at bottom so the girl remains visible */}
          <div className="pointer-events-none hidden h-0 lg:block" />
        </main>
      ) : (
        /* EXISTING COLLECTIONS, UNITS & PROGRESS VIEWS (Preserved via Continue Learning) */
        <div className="relative z-10">
          {selectedLevel === 1 ? (
            activeL1Unit ? (
              <UnitScreen
                unit={activeL1Unit}
                onBack={() => setActiveL1Unit(null)}
                onStartActivity={(activityId, sessionIndex) =>
                  setActiveL1Activity({ activityId, sessionIndex })
                }
              />
            ) : (
              <Level1Home
                onSelectUnit={(unit) => setActiveL1Unit(unit)}
                onOpenParentView={() => setParentOpen(true)}
              />
            )
          ) : (
            activeL2Unit ? (
              <Level2UnitScreen
                unit={activeL2Unit}
                onBack={() => setActiveL2Unit(null)}
                onStartActivity={(activityId, sessionIndex) =>
                  setActiveL2Activity({ activityId, sessionIndex })
                }
              />
            ) : (
              <Level2Home
                onSelectUnit={(unit) => setActiveL2Unit(unit)}
                onOpenNotebook={() => setNotebookOpen(true)}
                onOpenMissingAssets={() => setMissingOpen(true)}
              />
            )
          )}
        </div>
      )}

      {/* Compact Placement Result Modal ("View My Result") */}
      {placementSummaryOpen && latestPlacement && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#092B67]/50 p-4 backdrop-blur-xs"
          onClick={() => setPlacementSummaryOpen(false)}
        >
          <div
            className="storybook-shadow w-full max-w-md rounded-[30px] border-[4px] border-[#FFC629] bg-[#FFFDF5] p-6 text-center sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-2xl font-extrabold text-[#092B67]">
              Your Placement Result
            </h3>
            <p className="mt-1 text-sm font-bold text-[#1D7A4C]">
              Recommended Level: Level {latestPlacement.recommendedLevel}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-[#CFE2FB] bg-white p-3">
              <div>
                <div className="font-display text-xl font-extrabold text-[#092B67]">
                  {latestPlacement.totalScore}/{latestPlacement.maxScore}
                </div>
                <div className="text-[11px] font-bold text-[#4A6082]">Score</div>
              </div>
              <div>
                <div className="font-display text-xl font-extrabold text-[#1D7A4C]">
                  {latestPlacement.correctCount}
                </div>
                <div className="text-[11px] font-bold text-[#1D7A4C]">Correct</div>
              </div>
              <div>
                <div className="font-display text-xl font-extrabold text-[#B91C1C]">
                  {latestPlacement.incorrectCount}
                </div>
                <div className="text-[11px] font-bold text-[#B91C1C]">Incorrect</div>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setPlacementSummaryOpen(false);
                  handleStartRecommendedLevel(latestPlacement.recommendedLevel);
                }}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FFC629] px-6 py-3 font-display text-base font-extrabold text-[#092B67] shadow-[0_4px_0_#E5A500]"
              >
                <span>Go to Level {latestPlacement.recommendedLevel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPlacementSummaryOpen(false)}
                className="w-full cursor-pointer rounded-full border-2 border-[#CFE2FB] bg-white px-5 py-2 font-display text-sm font-bold text-[#4A6082]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <PlacementIntroModal
        open={placementIntroOpen}
        onStartQuiz={handleOpenPlacementQuiz}
        onMaybeLater={handleMaybeLaterPlacement}
      />
      <ParentProgressModal open={parentOpen} onClose={() => setParentOpen(false)} />
      <Level2NotebookModal open={notebookOpen} onClose={() => setNotebookOpen(false)} />
      <Level2MissingAssetsModal open={missingOpen} onClose={() => setMissingOpen(false)} />
    </div>
  );
}
