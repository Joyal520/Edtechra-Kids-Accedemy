import { useState } from 'react';
import { ArrowLeft, Home, Sparkles, Lock } from 'lucide-react';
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

interface VocabularyViewProps {
  onBackEnglish: () => void;
  onBackHome: () => void;
}

export function VocabularyView({ onBackEnglish, onBackHome }: VocabularyViewProps) {
  const [selectedLevel, setSelectedLevel] = useState<1 | 2 | 3>(1);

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

  // Full-screen Activity Runners
  if (selectedLevel === 1 && activeL1Unit && activeL1Activity) {
    return (
      <div className="min-h-screen bg-[#FFF9EF]">
        <ActivityRunner
          unit={activeL1Unit}
          activityId={activeL1Activity.activityId}
          sessionIndex={activeL1Activity.sessionIndex}
          onExit={() => setActiveL1Activity(null)}
          onComplete={(nextId) => {
            if (nextId) {
              setActiveL1Activity({
                activityId: nextId,
                sessionIndex: activeL1Activity.sessionIndex,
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
      <div className="min-h-screen bg-[#FFF9EF]">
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
    <div className="min-h-screen bg-[#FFF9EF] pb-16">
      {/* Shared Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#EADBC8] bg-[#FFF9EF]/95 px-4 py-3 backdrop-blur-md sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (selectedLevel === 1 && activeL1Unit) setActiveL1Unit(null);
                else if (selectedLevel === 2 && activeL2Unit) setActiveL2Unit(null);
                else onBackEnglish();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#EADBC8] bg-[#FFF4DB] px-3.5 py-1.5 text-sm font-bold text-[#3B2F2F] transition-colors hover:border-[#FFD978]"
            >
              <ArrowLeft className="h-4 w-4 text-[#F28B55]" />
              <span>{hasActiveUnit ? `Level ${selectedLevel}` : 'English World'}</span>
            </button>

            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#EADBC8] bg-[#FFF9EF] px-3 py-1.5 text-sm font-bold text-[#6E5D57] transition-colors hover:bg-[#FFF4DB]"
            >
              <Home className="h-4 w-4 text-[#76BDB5]" />
              <span className="hidden sm:inline">Homepage</span>
            </button>
          </div>

          <h1 className="font-display text-lg font-bold text-[#3B2F2F] sm:text-xl">
            {headerTitle}
          </h1>

          {/* Level Switcher */}
          {!hasActiveUnit ? (
            <div className="inline-flex items-center gap-1 rounded-full border border-[#EADBC8] bg-[#FFF4DB] p-1">
              <button
                type="button"
                onClick={() => setSelectedLevel(1)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold transition-all ${
                  selectedLevel === 1
                    ? 'bg-[#F28B55] text-white'
                    : 'text-[#6E5D57] hover:text-[#3B2F2F]'
                }`}
              >
                Level 1
              </button>
              <button
                type="button"
                onClick={() => setSelectedLevel(2)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold transition-all ${
                  selectedLevel === 2
                    ? 'bg-[#76BDB5] text-white'
                    : 'text-[#6E5D57] hover:text-[#3B2F2F]'
                }`}
              >
                Level 2
              </button>
              <button
                type="button"
                onClick={() => setSelectedLevel(3)}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold transition-all ${
                  selectedLevel === 3
                    ? 'bg-[#76BDB5] text-white'
                    : 'text-[#6E5D57] hover:text-[#3B2F2F]'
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
          <Level2Home
            onSelectUnit={(unit) => setActiveL2Unit(unit)}
            onOpenNotebook={() => setNotebookOpen(true)}
            onOpenMissingAssets={() => setMissingOpen(true)}
          />
        )
      ) : (
        <div className="mx-auto mt-16 max-w-lg px-4 text-center">
          <div className="rounded-[28px] border-2 border-[#B9DED1] bg-[#EEF8F4] p-8">
            <Sparkles className="mx-auto h-10 w-10 text-[#76BDB5]" />
            <h2 className="mt-3 font-display text-2xl font-bold text-[#3B2F2F]">
              Level 3 Coming Soon
            </h2>
            <p className="mt-2 text-sm font-medium text-[#6E5D57]">
              Level 3 vocabulary is being prepared. Explore Level 1 and Level 2 right now!
            </p>
            <button
              type="button"
              onClick={() => setSelectedLevel(2)}
              className="mt-5 cursor-pointer rounded-full bg-[#76BDB5] px-6 py-2.5 font-display text-base font-semibold text-white"
            >
              Go to Level 2
            </button>
          </div>
        </div>
      )}

      <ParentProgressModal open={parentOpen} onClose={() => setParentOpen(false)} />
      <Level2NotebookModal open={notebookOpen} onClose={() => setNotebookOpen(false)} />
      <Level2MissingAssetsModal open={missingOpen} onClose={() => setMissingOpen(false)} />
    </div>
  );
}
