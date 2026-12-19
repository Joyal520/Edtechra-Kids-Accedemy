import { ArrowLeft, CheckCircle2, ImageOff, Play, Star } from 'lucide-react';
import type { Level2Unit } from '../../../data/level2Vocabulary';
import {
  getLevel2UnitProgress,
  LEVEL2_ACTIVITIES,
  setLevel2SessionIndex,
  type Level2ActivityId,
} from '../progressStore';
import { getL2TotalSessions } from '../questionEngine';
import { AudioControlsBar } from '../../level1/components/AudioControlsBar';

interface Level2UnitScreenProps {
  unit: Level2Unit;
  onBack: () => void;
  onStartActivity: (activityId: Level2ActivityId, sessionIndex: number) => void;
}

export function Level2UnitScreen({ unit, onBack, onStartActivity }: Level2UnitScreenProps) {
  const progress = getLevel2UnitProgress(unit.id);
  const totalSessions = getL2TotalSessions(unit);
  const sessionIdx = Math.min(progress.currentSessionIndex, totalSessions - 1);

  const nextAct =
    LEVEL2_ACTIVITIES.find((a) => !progress.completedActivityIds.includes(a.id)) ??
    LEVEL2_ACTIVITIES[0];

  return (
    <div className="mx-auto max-w-5xl px-4 pt-6 pb-20 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#EADBC8] bg-[#FFF4DB] px-4 py-2 text-sm font-bold text-[#3B2F2F]"
        >
          <ArrowLeft className="h-4 w-4 text-[#F28B55]" />
          <span>Level 2 Units</span>
        </button>
        <AudioControlsBar showReplay={false} />
      </div>

      {/* Unit Hero */}
      <div
        style={{ backgroundColor: unit.bgColor, borderColor: unit.accentColor }}
        className="storybook-shadow flex flex-col items-center gap-6 rounded-[32px] border-2 p-6 sm:flex-row sm:p-8"
      >
        <div className="flex h-44 w-44 shrink-0 items-center justify-center rounded-[28px] bg-white p-4 shadow-sm sm:h-48 sm:w-48">
          {unit.coverImage ? (
            <img src={unit.coverImage} alt={unit.title} className="h-full w-full object-contain" />
          ) : (
            <ImageOff className="h-10 w-10 text-[#8B776D]/50" />
          )}
        </div>

        <div className="flex flex-1 flex-col items-center text-center sm:items-start sm:text-left">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-3xl font-bold text-[#3B2F2F] sm:text-4xl">
              {unit.title}
            </h2>
            {unit.pilot && (
              <span className="rounded-full bg-[#FFD978] px-3 py-0.5 text-xs font-extrabold text-[#5D4622] uppercase">
                Pilot
              </span>
            )}
          </div>

          <div className="mt-3 flex flex-wrap justify-center gap-2.5 sm:justify-start">
            <span className="rounded-full bg-white/90 px-3.5 py-1 text-xs font-extrabold text-[#3B2F2F]">
              {progress.introducedItemIds.length} / {unit.items.length} words introduced
            </span>
            <span className="rounded-full bg-white/90 px-3.5 py-1 text-xs font-extrabold text-[#4F988F]">
              {progress.masteredItemIds.length} mastered
            </span>
            {progress.starsEarned > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF4DB] px-3 py-1 text-xs font-extrabold text-[#5D4622]">
                <Star className="h-3.5 w-3.5 fill-[#FFD978] text-[#D49B22]" />
                <span>{progress.starsEarned} Stars</span>
              </span>
            )}
          </div>

          {/* Learning Sessions */}
          <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
            {Array.from({ length: totalSessions }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setLevel2SessionIndex(unit.id, idx);
                  onStartActivity('explore-discover', idx);
                }}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold ${
                  idx === sessionIdx
                    ? 'bg-[#3B2F2F] text-white'
                    : 'bg-white/80 text-[#6E5D57] hover:bg-white'
                }`}
              >
                Session {idx + 1}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onStartActivity(nextAct.id, sessionIdx)}
            className="mt-6 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#F28B55] px-8 py-3.5 font-display text-lg font-bold text-white shadow-md hover:bg-[#E98779]"
          >
            <Play className="h-5 w-5 fill-current" />
            <span>Start: {nextAct.title}</span>
          </button>
        </div>
      </div>

      {/* 8 Activities Grid */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {LEVEL2_ACTIVITIES.map((act) => {
          const isDone = progress.completedActivityIds.includes(act.id);
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => onStartActivity(act.id, sessionIdx)}
              className="storybook-card-shadow flex cursor-pointer flex-col items-start rounded-[24px] border-2 border-[#EADBC8] bg-white p-5 text-left transition-all hover:-translate-y-1 hover:border-[#FFD978]"
            >
              <div className="mb-3 flex w-full items-center justify-between">
                <div
                  style={{ backgroundColor: act.color }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl font-display text-lg font-bold text-[#3B2F2F]"
                >
                  {act.order}
                </div>
                {isDone && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF8F4] px-2.5 py-0.5 text-[11px] font-extrabold text-[#4A8254]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Done</span>
                  </span>
                )}
              </div>
              <span className="font-display text-base font-bold text-[#3B2F2F]">{act.title}</span>
              <span className="mt-1 text-xs font-medium text-[#6E5D57]">{act.description}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
