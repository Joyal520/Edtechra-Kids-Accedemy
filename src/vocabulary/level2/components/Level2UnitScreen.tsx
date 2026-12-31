import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ImageOff,
  Lock,
  Play,
  RotateCcw,
  Star,
} from 'lucide-react';
import type { Level2Unit } from '../../../data/level2Vocabulary';
import {
  getLevel2UnitProgress,
  isL2ActivityUnlocked,
  isL2GroupUnlocked,
  LEVEL2_CORE_ACTIVITIES,
  loadLevel2Progress,
  setLevel2SessionIndex,
  type Level2ActivityId,
  type Level2CoreActivityId,
} from '../progressStore';
import { getL2SessionItems, getL2TotalSessions } from '../questionEngine';
import { level2AudioManager } from '../level2AudioManager';
import { AudioControlsBar } from '../../level1/components/AudioControlsBar';

interface Level2UnitScreenProps {
  unit: Level2Unit;
  onBack: () => void;
  onStartActivity: (activityId: Level2ActivityId, sessionIndex: number) => void;
}

const STATUS_BADGE: Record<string, { label: string; cls: string }> = {
  new: { label: 'New', cls: 'bg-[#F1F5F9] text-[#64748B]' },
  introduced: { label: 'Introduced', cls: 'bg-[#FFF4DB] text-[#9A5B00]' },
  recognised: { label: 'Recognised', cls: 'bg-[#E6F4FF] text-[#0E4A9E]' },
  matched: { label: 'Matched', cls: 'bg-[#E6F7F1] text-[#1D7A4C]' },
  remembered: { label: 'Remembered', cls: 'bg-[#F3EEFF] text-[#5B3EA8]' },
  spelling_completed: { label: 'Spelled', cls: 'bg-[#FEF3EC] text-[#B84C14]' },
  needs_revision: { label: 'Needs Revision', cls: 'bg-[#FEF2F2] text-[#B91C1C]' },
  mastered: { label: 'Mastered', cls: 'bg-[#DCFCE7] text-[#166534]' },
};

export function Level2UnitScreen({ unit, onBack, onStartActivity }: Level2UnitScreenProps) {
  const state = loadLevel2Progress();
  const progress = getLevel2UnitProgress(unit.id);
  const totalGroups = getL2TotalSessions(unit);

  const initialGroup = (() => {
    const pref = Math.min(progress.currentSessionIndex, totalGroups - 1);
    return isL2GroupUnlocked(unit.id, pref) ? pref : 0;
  })();

  const [selectedGroup, setSelectedGroup] = useState<number>(initialGroup);
  const activeGp = progress.groupProgress[selectedGroup] ?? {
    completedActivities: [],
    memoryRotation: 0,
    stars: 0,
    completed: false,
  };

  const nextAct =
    LEVEL2_CORE_ACTIVITIES.find((a) => !activeGp.completedActivities.includes(a.id as Level2CoreActivityId)) ??
    LEVEL2_CORE_ACTIVITIES[0];

  const activeItems = getL2SessionItems(unit, selectedGroup);

  const selectGroup = (gIdx: number) => {
    if (!isL2GroupUnlocked(unit.id, gIdx)) return;
    setSelectedGroup(gIdx);
    setLevel2SessionIndex(unit.id, gIdx);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 pt-6 pb-20 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#CFE0F7] bg-white px-4 py-2 text-sm font-bold text-[#092B67] shadow-xs"
        >
          <ArrowLeft className="h-4 w-4 text-[#1261C9]" />
          <span>Level 2 Units</span>
        </button>
        <AudioControlsBar showReplay={false} controller={level2AudioManager} />
      </div>

      {/* Unit Hero Card */}
      <div
        style={{ backgroundColor: unit.bgColor, borderColor: unit.accentColor }}
        className="storybook-shadow flex flex-col items-center gap-6 rounded-[32px] border-2 p-6 sm:flex-row sm:p-8"
      >
        <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-[28px] bg-white p-4 shadow-sm sm:h-44 sm:w-44">
          {unit.coverImage ? (
            <img src={unit.coverImage} alt={unit.title} className="h-full w-full object-contain" />
          ) : (
            <ImageOff className="h-10 w-10 text-[#8B776D]/50" />
          )}
        </div>

        <div className="flex flex-1 flex-col items-center text-center sm:items-start sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <h2 className="font-display text-3xl font-extrabold text-[#092B67] sm:text-4xl">
              {unit.title}
            </h2>
            <span className="rounded-full bg-white/90 px-3 py-0.5 text-xs font-extrabold text-[#1261C9]">
              Age 7–8
            </span>
          </div>

          <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
            <span className="rounded-full bg-white/95 px-3.5 py-1 text-xs font-extrabold text-[#092B67]">
              {progress.introducedItemIds.length} / {unit.items.length} introduced
            </span>
            <span className="rounded-full bg-[#EEF8F4] px-3.5 py-1 text-xs font-extrabold text-[#1D7A4C]">
              {progress.masteredItemIds.length} mastered
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF4DB] px-3 py-1 text-xs font-extrabold text-[#8A5200]">
              <Star className="h-3.5 w-3.5 fill-[#FFC629] text-[#E0A800]" />
              <span>{progress.starsEarned} Stars</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => onStartActivity(nextAct.id, selectedGroup)}
            className="mt-5 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#F28B55] px-8 py-3.5 font-display text-lg font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#E0743D]"
          >
            <Play className="h-5 w-5 fill-current" />
            <span>
              Group {selectedGroup + 1}: {nextAct.shortLabel}
            </span>
          </button>
        </div>
      </div>

      {/* Strict Sequential Group Path: Group 1 → Group 2 → Review → Group 3 → ... */}
      <div className="mt-8">
        <h3 className="mb-3 font-display text-xl font-extrabold text-[#092B67]">
          Group Journey ({totalGroups} Groups • 5 Words Each)
        </h3>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: totalGroups }).map((_, gIdx) => {
            const unlocked = isL2GroupUnlocked(unit.id, gIdx);
            const gp = progress.groupProgress[gIdx];
            const isDone = Boolean(gp?.completed);
            const isSelected = gIdx === selectedGroup;
            const showRevisionAfter = (gIdx + 1) % 2 === 0 || gIdx === totalGroups - 1;
            const revDone = progress.completedReviews.includes(gIdx);

            return (
              <div key={gIdx} className="contents">
                <button
                  type="button"
                  disabled={!unlocked}
                  onClick={() => selectGroup(gIdx)}
                  className={`flex flex-col items-start rounded-2xl border-2 p-4 text-left transition-all ${
                    !unlocked
                      ? 'cursor-not-allowed border-[#E2E8F0] bg-[#F8FAFC] opacity-65'
                      : isSelected
                      ? 'cursor-pointer border-[#1261C9] bg-[#E6F1FF] shadow-md'
                      : isDone
                      ? 'cursor-pointer border-[#76BDB5] bg-[#EEF8F4]'
                      : 'cursor-pointer border-[#CFE0F7] bg-white hover:border-[#168FE5]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-display text-base font-extrabold text-[#092B67]">
                      Group {gIdx + 1}
                    </span>
                    {!unlocked ? (
                      <Lock className="h-4 w-4 text-[#94A3B8]" />
                    ) : isDone ? (
                      <CheckCircle2 className="h-5 w-5 text-[#1D9E57]" />
                    ) : (
                      <span className="rounded-full bg-[#FFF4DB] px-2 py-0.5 text-[10px] font-extrabold text-[#8A5200]">
                        {gp?.completedActivities.length ?? 0}/5
                      </span>
                    )}
                  </div>
                  <span className="mt-1 text-xs font-semibold text-[#4A6082]">
                    Words {gIdx * 5 + 1}–{Math.min(unit.items.length, (gIdx + 1) * 5)}
                  </span>
                </button>

                {showRevisionAfter && (
                  <button
                    type="button"
                    disabled={!isDone}
                    onClick={() => onStartActivity('group-review', gIdx)}
                    className={`flex flex-col items-start rounded-2xl border-2 p-4 text-left transition-all ${
                      !isDone
                        ? 'cursor-not-allowed border-[#E2E8F0] bg-[#F8FAFC] opacity-60'
                        : revDone
                        ? 'cursor-pointer border-[#76BDB5] bg-[#EEF8F4]'
                        : 'cursor-pointer border-[#F28B55]/60 bg-[#FEF3EC] hover:border-[#F28B55]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-[#092B67]">
                        <RotateCcw className="h-4 w-4 text-[#F28B55]" />
                        <span>{gIdx === totalGroups - 1 ? 'Final Review' : 'Revision'}</span>
                      </span>
                      {!isDone ? (
                        <Lock className="h-4 w-4 text-[#94A3B8]" />
                      ) : revDone ? (
                        <CheckCircle2 className="h-4 w-4 text-[#1D9E57]" />
                      ) : null}
                    </div>
                    <span className="mt-1 text-xs font-semibold text-[#4A6082]">
                      {gIdx === totalGroups - 1
                        ? `All ${unit.items.length} words`
                        : `Groups 1–${gIdx + 1}`}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Group's 5 Sequential Activities */}
      <div className="mt-8 rounded-[28px] border-2 border-[#CFE0F7] bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-xl font-extrabold text-[#092B67]">
            Group {selectedGroup + 1} — 5 Sequential Activities
          </h3>
          <span className="rounded-full bg-[#EEF7FC] px-3 py-1 text-xs font-extrabold text-[#1261C9]">
            {activeGp.completedActivities.length} / 5 Complete
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {LEVEL2_CORE_ACTIVITIES.map((act) => {
            const unlocked = isL2ActivityUnlocked(unit.id, selectedGroup, act.id as Level2CoreActivityId);
            const done = activeGp.completedActivities.includes(act.id as Level2CoreActivityId);
            return (
              <button
                key={act.id}
                type="button"
                disabled={!unlocked}
                onClick={() => onStartActivity(act.id, selectedGroup)}
                className={`flex flex-col items-start rounded-2xl border-2 p-4 text-left transition-all ${
                  !unlocked
                    ? 'cursor-not-allowed border-[#E2E8F0] bg-[#F8FAFC] opacity-60'
                    : done
                    ? 'cursor-pointer border-[#2DC66E] bg-[#EEF8F4]'
                    : 'cursor-pointer border-[#EADBC8] bg-[#FFFDF9] hover:-translate-y-0.5 hover:border-[#FFB703]'
                }`}
              >
                <div className="mb-2 flex w-full items-center justify-between">
                  <div
                    style={{ backgroundColor: unlocked ? act.color : '#E2E8F0' }}
                    className="flex h-9 w-9 items-center justify-center rounded-xl font-display text-sm font-extrabold text-[#092B67]"
                  >
                    {act.order}
                  </div>
                  {!unlocked ? (
                    <Lock className="h-4 w-4 text-[#94A3B8]" />
                  ) : done ? (
                    <CheckCircle2 className="h-5 w-5 text-[#1D9E57]" />
                  ) : null}
                </div>
                <span className="font-display text-sm font-extrabold text-[#092B67]">
                  {act.title}
                </span>
                <span className="mt-0.5 text-[11px] font-semibold text-[#4A6082]">
                  {act.description}
                </span>
              </button>
            );
          })}
        </div>

        {/* Per-Word Mastery Status Chips */}
        <div className="mt-5 border-t border-[#E2ECF9] pt-4">
          <div className="mb-2.5 text-xs font-extrabold tracking-wide text-[#4A6082] uppercase">
            Group {selectedGroup + 1} Word Mastery
          </div>
          <div className="flex flex-wrap gap-2">
            {activeItems.map((item) => {
              const entry = state.notebook[`${unit.id}:${item.id}`];
              const st = STATUS_BADGE[entry?.status ?? 'new'] ?? STATUS_BADGE.new;
              return (
                <div
                  key={item.id}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2ECF9] bg-[#F8FBFF] px-3 py-1.5"
                >
                  <span className="text-xs font-bold text-[#092B67]">{item.name}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${st.cls}`}>
                    {st.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
