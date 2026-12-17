import { ArrowLeft, CheckCircle2, Play, Volume2 } from 'lucide-react';
import type { Level1Unit } from '../../../data/level1Vocabulary';
import { audioManager } from '../audioManager';
import {
  getUnitProgress,
  LEVEL1_ACTIVITIES,
  setUnitSessionIndex,
  type ActivityId,
} from '../progressStore';
import { getTotalSessions } from '../questionEngine';
import { AudioControlsBar } from './AudioControlsBar';

interface UnitScreenProps {
  unit: Level1Unit;
  onBack: () => void;
  onStartActivity: (activityId: ActivityId, sessionIndex: number) => void;
}

export function UnitScreen({ unit, onBack, onStartActivity }: UnitScreenProps) {
  const progress = getUnitProgress(unit.id);
  const totalSessions = getTotalSessions(unit);
  const sessionIndex = Math.min(progress.currentSessionIndex, totalSessions - 1);

  const nextActivity =
    LEVEL1_ACTIVITIES.find((a) => !progress.completedActivityIds.includes(a.id)) ??
    LEVEL1_ACTIVITIES[0];

  const handleHearUnitName = () => {
    audioManager.playClue(unit.title);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 pt-6 pb-20 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#EADBC8] bg-[#FFF4DB] px-4 py-2 text-sm font-bold text-[#3B2F2F]"
        >
          <ArrowLeft className="h-4 w-4 text-[#F28B55]" />
          <span>All Units</span>
        </button>

        <AudioControlsBar showReplay={false} />
      </div>

      {/* Unit Hero Card */}
      <div
        style={{ backgroundColor: unit.bgColor, borderColor: unit.accentColor }}
        className="storybook-shadow flex flex-col items-center gap-6 rounded-[32px] border-2 p-6 sm:flex-row sm:p-8"
      >
        <div className="flex h-44 w-44 shrink-0 items-center justify-center rounded-[28px] bg-white p-4 shadow-sm sm:h-52 sm:w-52">
          <img
            src={unit.coverImage}
            alt={unit.title}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex flex-1 flex-col items-center text-center sm:items-start sm:text-left">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-3xl font-bold text-[#3B2F2F] sm:text-4xl">
              {unit.title}
            </h2>
            <button
              type="button"
              onClick={handleHearUnitName}
              aria-label={`Hear ${unit.title}`}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-[#FFD978] bg-[#FFF9EF] text-[#F28B55] shadow-xs transition-transform hover:scale-105"
            >
              <Volume2 className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-3 flex flex-wrap justify-center gap-3 sm:justify-start">
            <span className="rounded-full bg-white/90 px-4 py-1.5 text-sm font-extrabold text-[#3B2F2F]">
              {progress.learnedItemIds.length} / {unit.items.length} words learned
            </span>
            <span className="rounded-full bg-white/90 px-4 py-1.5 text-sm font-extrabold text-[#4F988F]">
              {progress.completedActivityIds.length} / {LEVEL1_ACTIVITIES.length} activities
            </span>
          </div>

          {/* Session Picker (3-4 words per session) */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            {Array.from({ length: totalSessions }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setUnitSessionIndex(unit.id, idx);
                  onStartActivity('listen-learn', idx);
                }}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                  idx === sessionIndex
                    ? 'bg-[#3B2F2F] text-white'
                    : 'bg-white/80 text-[#6E5D57] hover:bg-white'
                }`}
              >
                Group {idx + 1}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onStartActivity(nextActivity.id, sessionIndex)}
            className="mt-6 inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#F28B55] px-9 py-4 font-display text-xl font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#E98779]"
          >
            <Play className="h-6 w-6 fill-current" />
            <span>Start</span>
          </button>
        </div>
      </div>

      {/* 8 Activities Grid */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {LEVEL1_ACTIVITIES.map((act) => {
          const isDone = progress.completedActivityIds.includes(act.id);
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => onStartActivity(act.id, sessionIndex)}
              className="storybook-card-shadow flex cursor-pointer flex-col items-center rounded-[24px] border-2 border-[#EADBC8] bg-white p-4 text-center transition-all hover:-translate-y-1 hover:border-[#FFD978]"
            >
              <div
                style={{ backgroundColor: act.color }}
                className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl font-display text-xl font-bold text-[#3B2F2F]"
              >
                {act.order}
              </div>
              <span className="font-display text-base font-bold text-[#3B2F2F]">
                {act.title}
              </span>
              {isDone && (
                <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#EEF8F4] px-2.5 py-0.5 text-[11px] font-extrabold text-[#4A8254]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Done</span>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
