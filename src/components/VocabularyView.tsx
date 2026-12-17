import { useState } from 'react';
import { ArrowLeft, Home, Sparkles, Lock } from 'lucide-react';
import type { Level1Unit } from '../data/level1Vocabulary';
import type { ActivityId } from '../vocabulary/level1/progressStore';
import { Level1Home } from '../vocabulary/level1/components/Level1Home';
import { UnitScreen } from '../vocabulary/level1/components/UnitScreen';
import { ActivityRunner } from '../vocabulary/level1/components/ActivityRunner';
import { ParentProgressModal } from '../vocabulary/level1/components/ParentProgressModal';

interface VocabularyViewProps {
  onBackEnglish: () => void;
  onBackHome: () => void;
}

export function VocabularyView({ onBackEnglish, onBackHome }: VocabularyViewProps) {
  const [selectedLevel, setSelectedLevel] = useState<1 | 2 | 3>(1);
  const [activeUnit, setActiveUnit] = useState<Level1Unit | null>(null);
  const [activeActivity, setActiveActivity] = useState<{
    activityId: ActivityId;
    sessionIndex: number;
  } | null>(null);
  const [parentOpen, setParentOpen] = useState(false);

  // Full-screen Activity Runner mode
  if (activeUnit && activeActivity) {
    return (
      <div className="min-h-screen bg-[#FFF9EF]">
        <ActivityRunner
          unit={activeUnit}
          activityId={activeActivity.activityId}
          sessionIndex={activeActivity.sessionIndex}
          onExit={() => setActiveActivity(null)}
          onComplete={(nextId) => {
            if (nextId) {
              setActiveActivity({
                activityId: nextId,
                sessionIndex: activeActivity.sessionIndex,
              });
            } else {
              setActiveActivity(null);
            }
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF9EF] pb-16">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#EADBC8] bg-[#FFF9EF]/95 px-4 py-3 backdrop-blur-md sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (activeUnit) {
                  setActiveUnit(null);
                } else {
                  onBackEnglish();
                }
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#EADBC8] bg-[#FFF4DB] px-3.5 py-1.5 text-sm font-bold text-[#3B2F2F] transition-colors hover:border-[#FFD978]"
            >
              <ArrowLeft className="h-4 w-4 text-[#F28B55]" />
              <span>{activeUnit ? 'Level 1' : 'English World'}</span>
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
            {activeUnit ? activeUnit.title : 'Vocabulary World'}
          </h1>

          {/* Level Selector */}
          {!activeUnit ? (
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
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold transition-all ${
                  selectedLevel === 2
                    ? 'bg-[#76BDB5] text-white'
                    : 'text-[#6E5D57] hover:text-[#3B2F2F]'
                }`}
              >
                <Lock className="h-3 w-3" />
                <span>L2</span>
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

      {selectedLevel !== 1 ? (
        <div className="mx-auto mt-16 max-w-lg px-4 text-center">
          <div className="rounded-[28px] border-2 border-[#B9DED1] bg-[#EEF8F4] p-8">
            <Sparkles className="mx-auto h-10 w-10 text-[#76BDB5]" />
            <h2 className="mt-3 font-display text-2xl font-bold text-[#3B2F2F]">
              Level {selectedLevel} Coming Soon
            </h2>
            <p className="mt-2 text-sm font-medium text-[#6E5D57]">
              Level {selectedLevel} vocabulary is being prepared. Explore all 22 interactive units
              in Level 1 – My First Word World right now!
            </p>
            <button
              type="button"
              onClick={() => setSelectedLevel(1)}
              className="mt-5 cursor-pointer rounded-full bg-[#F28B55] px-6 py-2.5 font-display text-base font-semibold text-white"
            >
              Back to Level 1
            </button>
          </div>
        </div>
      ) : activeUnit ? (
        <UnitScreen
          unit={activeUnit}
          onBack={() => setActiveUnit(null)}
          onStartActivity={(activityId, sessionIndex) =>
            setActiveActivity({ activityId, sessionIndex })
          }
        />
      ) : (
        <Level1Home
          onSelectUnit={(unit) => setActiveUnit(unit)}
          onOpenParentView={() => setParentOpen(true)}
        />
      )}

      <ParentProgressModal open={parentOpen} onClose={() => setParentOpen(false)} />
    </div>
  );
}
