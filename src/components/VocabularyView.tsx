import { useEffect, useState } from 'react';
import { ArrowLeft, Home, Sparkles, Lock } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import type { Level1Unit } from '../data/level1Vocabulary';
import type { Level2Unit } from '../data/level2Vocabulary';
import type { ActivityId } from '../vocabulary/level1/progressStore';
import type { Level2ActivityId } from '../vocabulary/level2/progressStore';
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
import { PlacementBanner } from '../vocabulary/placement/components/PlacementBanner';
import { PlacementRunner } from '../vocabulary/placement/components/PlacementRunner';

interface VocabularyViewProps {
  onBackEnglish: () => void;
  onBackHome: () => void;
}

export function VocabularyView({ onBackEnglish, onBackHome }: VocabularyViewProps) {
  const { firebaseUser, activeStudent } = useAuth();
  const studentId = activeStudent?.id || firebaseUser?.uid || 'guest';

  const [selectedLevel, setSelectedLevel] = useState<1 | 2 | 3>(1);

  // Placement Assessment state (isolated from L1/L2 learning progress)
  const [placementOpen, setPlacementOpen] = useState(false);
  const [placementIntroOpen, setPlacementIntroOpen] = useState(false);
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
  const headerTitle =
    selectedLevel === 1 && activeL1Unit
      ? activeL1Unit.title
      : selectedLevel === 2 && activeL2Unit
      ? activeL2Unit.title
      : 'Vocabulary World';

  return (
    <div
      className={`relative min-h-screen pb-16 ${
        hasActiveUnit ? 'bg-[#F1F7FF]' : 'bg-[#6BC8FF]'
      }`}
    >
      {/* Shared Vocabulary Homepage Background (Levels 1, 2 & 3 only) */}
      {!hasActiveUnit && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[#6BC8FF] bg-cover bg-[position:75%_bottom] bg-no-repeat sm:bg-[position:72%_bottom] lg:bg-right-bottom"
          style={{ backgroundImage: "url('/assets/vocabulary/bg-vocab-home.jpg')" }}
        />
      )}

      {/* Shared Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#1261C9]/15 bg-white/95 px-4 py-2.5 backdrop-blur-md shadow-xs sm:px-6 sm:py-3">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (selectedLevel === 1 && activeL1Unit) setActiveL1Unit(null);
                else if (selectedLevel === 2 && activeL2Unit) setActiveL2Unit(null);
                else onBackEnglish();
              }}
              className="btn-liquid-secondary btn-liquid-sm"
            >
              <ArrowLeft className="h-4 w-4 text-[#1261C9]" />
              <span>{hasActiveUnit ? `Level ${selectedLevel}` : 'English World'}</span>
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

          {/* Level Switcher */}
          {!hasActiveUnit ? (
            <div className="inline-flex items-center gap-1 rounded-full border border-[#1261C9]/15 bg-[#F1F7FF] p-1">
              <button
                type="button"
                onClick={() => setSelectedLevel(1)}
                className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-extrabold transition-all ${
                  selectedLevel === 1
                    ? 'bg-[#1261C9] text-white shadow-xs'
                    : 'text-[#4A6082] hover:text-[#092B67]'
                }`}
              >
                Level 1
              </button>
              <button
                type="button"
                onClick={() => setSelectedLevel(2)}
                className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-extrabold transition-all ${
                  selectedLevel === 2
                    ? 'bg-[#1261C9] text-white shadow-xs'
                    : 'text-[#4A6082] hover:text-[#092B67]'
                }`}
              >
                Level 2
              </button>
              <button
                type="button"
                onClick={() => setSelectedLevel(3)}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-1 text-xs font-extrabold transition-all ${
                  selectedLevel === 3
                    ? 'bg-[#1261C9] text-white shadow-xs'
                    : 'text-[#4A6082] hover:text-[#092B67]'
                }`}
              >
                <Lock className="h-3 w-3" />
                <span>L3</span>
              </button>
            </div>
          ) : (
            <div className="w-16 sm:w-24" />
          )}
        </div>
      </header>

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
          <>
            <PlacementBanner
              latestAttempt={latestPlacement}
              onStartQuiz={handleOpenPlacementQuiz}
              onGoToLevel={handleStartRecommendedLevel}
            />
            <Level1Home
              onSelectUnit={(unit) => setActiveL1Unit(unit)}
              onOpenParentView={() => setParentOpen(true)}
            />
          </>
        )
      ) : selectedLevel === 2 ? (
        activeL2Unit ? (
          <Level2UnitScreen
            unit={activeL2Unit}
            onBack={() => setActiveL2Unit(null)}
            onStartActivity={(activityId, sessionIndex) =>
              setActiveL2Activity({ activityId, sessionIndex })
            }
          />
        ) : (
          <>
            <PlacementBanner
              latestAttempt={latestPlacement}
              onStartQuiz={handleOpenPlacementQuiz}
              onGoToLevel={handleStartRecommendedLevel}
            />
            <Level2Home
              onSelectUnit={(unit) => setActiveL2Unit(unit)}
              onOpenNotebook={() => setNotebookOpen(true)}
              onOpenMissingAssets={() => setMissingOpen(true)}
            />
          </>
        )
      ) : (
        <div className="mx-auto mt-12 max-w-lg px-4 text-center sm:mt-16">
          <div className="storybook-shadow rounded-[28px] border-2 border-white/80 bg-white/92 p-8 backdrop-blur-xs">
            <Sparkles className="mx-auto h-10 w-10 text-[#FFC629]" />
            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#092B67]">
              Level 3 Coming Soon
            </h2>
            <p className="mt-2 text-sm font-medium text-[#4A6082]">
              Level 3 vocabulary is being prepared. Explore Level 1 and Level 2 right now!
            </p>
            <button
              type="button"
              onClick={() => setSelectedLevel(2)}
              className="btn-liquid-primary mt-5"
            >
              Go to Level 2
            </button>
          </div>
        </div>
      )}
      </div>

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
