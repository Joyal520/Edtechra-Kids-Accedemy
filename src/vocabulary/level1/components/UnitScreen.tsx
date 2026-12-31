import { useState } from 'react';
import { ArrowLeft, Award, CheckCircle2, Lock, Play, RotateCcw, Sparkles, Star, Volume2 } from 'lucide-react';
import type { Level1Unit } from '../../../data/level1Vocabulary';
import { audioManager } from '../audioManager';
import {
  CORE_GROUP_STAGES,
  getMasteredItemIds,
  getNextStageForGroup,
  getUnitProgress,
  isGroupStageUnlocked,
  setUnitSessionIndex,
  type ActivityId,
  type CoreStageId,
} from '../progressStore';
import { getSessionItems, getTotalSessions } from '../questionEngine';
import { AudioControlsBar } from './AudioControlsBar';

interface UnitScreenProps {
  unit: Level1Unit;
  onBack: () => void;
  onStartActivity: (activityId: ActivityId, sessionIndex: number) => void;
}

const STAGE_SUBTITLES: Record<CoreStageId, string> = {
  'listen-learn': 'Familiarisation',
  'listen-find': 'Auditory recognition',
  'listen-match': 'Audio-visual match',
  'flip-memory': 'Memory & recall',
};

export function UnitScreen({ unit, onBack, onStartActivity }: UnitScreenProps) {
  const progress = getUnitProgress(unit.id);
  const totalGroups = getTotalSessions(unit);
  const [selectedGroup, setSelectedGroup] = useState<number>(
    Math.min(progress.currentSessionIndex, totalGroups - 1)
  );

  const unitItemIds = unit.items.map((i) => i.id);
  const introducedCount = unitItemIds.filter((id) => progress.learnedItemIds.includes(id)).length;
  const masteredCount = getMasteredItemIds(unit.id, unitItemIds).length;

  const activeGroupItems = getSessionItems(unit, selectedGroup);
  const activeGp = progress.groupProgress[selectedGroup] ?? {
    completedStages: [],
    stars: 0,
    completed: false,
  };

  const nextStage: CoreStageId = getNextStageForGroup(unit.id, selectedGroup);
  const hasStartedGroup =
    activeGp.completedStages.length > 0 || (activeGp.introducedItemIds?.length ?? 0) > 0;

  const selectGroup = (gIdx: number) => {
    setSelectedGroup(gIdx);
    setUnitSessionIndex(unit.id, gIdx);
  };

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

      {/* Unit Mastery Hero Card */}
      <div
        style={{ backgroundColor: unit.bgColor, borderColor: unit.accentColor }}
        className="storybook-shadow flex flex-col items-center gap-6 rounded-[32px] border-2 p-6 sm:flex-row sm:p-8"
      >
        <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-[28px] bg-white p-4 shadow-sm sm:h-48 sm:w-48">
          <img
            src={unit.coverImage}
            alt={unit.title}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="flex flex-1 flex-col items-center text-center sm:items-start sm:text-left">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-3xl font-bold text-[#092B67] sm:text-4xl">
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

          <div className="mt-3 flex flex-wrap justify-center gap-2.5 sm:justify-start">
            <span className="rounded-full bg-white/95 px-4 py-1.5 text-xs font-extrabold text-[#092B67] shadow-xs sm:text-sm">
              {introducedCount} / {unit.items.length} Words Introduced
            </span>
            <span className="rounded-full bg-[#EEF8F4] px-4 py-1.5 text-xs font-extrabold text-[#1D7A4C] shadow-xs sm:text-sm">
              {masteredCount} / {unit.items.length} Words Mastered
            </span>
            <span className="rounded-full bg-white/90 px-4 py-1.5 text-xs font-extrabold text-[#4A6082] shadow-xs sm:text-sm">
              {totalGroups} Groups • 5 Words Each
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setUnitSessionIndex(unit.id, selectedGroup);
              onStartActivity(nextStage, selectedGroup);
            }}
            className="mt-5 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-8 py-3.5 font-display text-lg font-extrabold text-[#092B67] shadow-md transition-transform hover:-translate-y-0.5"
          >
            <Play className="h-5 w-5 fill-current" />
            <span>
              {activeGp.completed
                ? `Replay Group ${selectedGroup + 1}`
                : hasStartedGroup
                ? `Continue Group ${selectedGroup + 1}`
                : `Start Group ${selectedGroup + 1}`}
            </span>
          </button>
        </div>
      </div>

      {/* Group Journey Dashboard (5-word groups + Cumulative Review every 2 groups) */}
      <div className="mt-8">
        <h3 className="mb-3 font-display text-xl font-extrabold text-[#092B67]">
          Learning Journey
        </h3>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {Array.from({ length: totalGroups }).map((_, gIdx) => {
            const gp = progress.groupProgress[gIdx];
            const isSelected = gIdx === selectedGroup;
            const isDone = Boolean(gp?.completed);
            const inProg = !isDone && (gp?.completedStages?.length ?? 0) > 0;
            const showReviewAfter = (gIdx + 1) % 2 === 0;
            const reviewDone = progress.completedReviews.includes(gIdx);

            return (
              <div key={gIdx} className="contents">
                <button
                  type="button"
                  onClick={() => selectGroup(gIdx)}
                  className={`flex cursor-pointer flex-col items-start rounded-2xl border-2 p-4 text-left transition-all hover:-translate-y-0.5 ${
                    isSelected
                      ? 'border-[#FFB703] bg-[#FFFDF5] shadow-md ring-2 ring-[#FFC629]/50'
                      : isDone
                      ? 'border-[#76BDB5] bg-[#EEF8F4]'
                      : 'border-[#CFE0F7] bg-white hover:border-[#168FE5]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-display text-base font-extrabold text-[#092B67]">
                      Group {gIdx + 1}
                    </span>
                    {isDone ? (
                      <div className="flex items-center gap-0.5">
                        {[0, 1, 2].map((s) => (
                          <Star
                            key={s}
                            className={`h-3.5 w-3.5 ${
                              s < (gp?.stars ?? 0)
                                ? 'fill-[#FFC629] text-[#E0A800]'
                                : 'text-[#CBD5E1]'
                            }`}
                          />
                        ))}
                      </div>
                    ) : inProg ? (
                      <span className="rounded-full bg-[#FFF4DB] px-2 py-0.5 text-[10px] font-extrabold text-[#B86E00]">
                        {gp?.completedStages.length}/4
                      </span>
                    ) : (
                      <span className="rounded-full bg-[#F1F7FF] px-2 py-0.5 text-[10px] font-extrabold text-[#4A6082]">
                        5 words
                      </span>
                    )}
                  </div>
                  <span className="mt-1 text-xs font-semibold text-[#4A6082]">
                    Words {gIdx * 5 + 1}–{Math.min(unit.items.length, (gIdx + 1) * 5)}
                  </span>
                </button>

                {showReviewAfter && (
                  <button
                    type="button"
                    onClick={() => onStartActivity('group-review', gIdx)}
                    className={`flex cursor-pointer flex-col items-start rounded-2xl border-2 p-4 text-left transition-all hover:-translate-y-0.5 ${
                      reviewDone
                        ? 'border-[#76BDB5] bg-[#EEF8F4]'
                        : 'border-[#F28B55]/50 bg-[#FEF3EC] hover:border-[#F28B55]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-[#092B67]">
                        <RotateCcw className="h-4 w-4 text-[#F28B55]" />
                        <span>Review</span>
                      </span>
                      {reviewDone && <CheckCircle2 className="h-4 w-4 text-[#1D9E57]" />}
                    </div>
                    <span className="mt-1 text-xs font-semibold text-[#4A6082]">
                      Groups {gIdx}–{gIdx + 1} mix
                    </span>
                  </button>
                )}
              </div>
            );
          })}

          {/* Final Unit Completion Assessment */}
          <button
            type="button"
            onClick={() => onStartActivity('unit-complete', totalGroups - 1)}
            className={`flex cursor-pointer flex-col items-start rounded-2xl border-2 p-4 text-left transition-all hover:-translate-y-0.5 ${
              progress.completed
                ? 'border-[#2DC66E] bg-[#EEF8F4]'
                : 'border-[#1261C9]/30 bg-[#E6F1FF] hover:border-[#1261C9]'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-[#092B67]">
                <Award className="h-4 w-4 text-[#1261C9]" />
                <span>Unit Finish</span>
              </span>
              {progress.completed && <Sparkles className="h-4 w-4 text-[#2DC66E]" />}
            </div>
            <span className="mt-1 text-xs font-semibold text-[#4A6082]">
              10-word challenge
            </span>
          </button>
        </div>
      </div>

      {/* Selected Group's 4 Core Stages */}
      <div className="mt-8 rounded-[28px] border-2 border-[#CFE0F7] bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-xl font-extrabold text-[#092B67]">
            Group {selectedGroup + 1} — Four-Stage Journey
          </h3>
          <span className="rounded-full bg-[#F1F7FF] px-3 py-1 text-xs font-extrabold text-[#1261C9]">
            {activeGp.completedStages.length} / 4 Stages Done
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CORE_GROUP_STAGES.map((stage) => {
            const stageId = stage.id as CoreStageId;
            const done = activeGp.completedStages.includes(stageId);
            const unlocked = isGroupStageUnlocked(unit.id, selectedGroup, stageId);
            return (
              <button
                key={stage.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  if (!unlocked) return;
                  setUnitSessionIndex(unit.id, selectedGroup);
                  onStartActivity(stage.id, selectedGroup);
                }}
                className={`flex flex-col items-center rounded-2xl border-2 p-4 text-center transition-all ${
                  !unlocked
                    ? 'cursor-not-allowed border-[#E2E8F0] bg-[#F8FAFC] opacity-60'
                    : done
                    ? 'cursor-pointer border-[#2DC66E] bg-[#EEF8F4] hover:-translate-y-0.5'
                    : 'cursor-pointer border-[#EADBC8] bg-[#FFFDF9] hover:-translate-y-0.5 hover:border-[#FFC629]'
                }`}
              >
                <div
                  style={{ backgroundColor: unlocked ? stage.color : '#E2E8F0' }}
                  className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl font-display text-lg font-extrabold text-[#092B67]"
                >
                  {unlocked ? `0${stage.order}` : <Lock className="h-5 w-5 text-[#64748B]" />}
                </div>
                <span className="font-display text-sm font-extrabold text-[#092B67] sm:text-base">
                  {stage.title}
                </span>
                <span className="mt-0.5 text-[11px] font-semibold text-[#4A6082]">
                  {STAGE_SUBTITLES[stageId]}
                </span>
                {done && (
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#1D7A4C]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Done</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Per-Word Mastery Matrix for Active Group */}
        <div className="mt-5 overflow-x-auto rounded-2xl border border-[#E2ECF9]">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#F1F7FF] text-[11px] font-extrabold tracking-wide text-[#4A6082] uppercase">
                <th className="px-3.5 py-2.5">Word</th>
                <th className="px-2.5 py-2.5 text-center">Find</th>
                <th className="px-2.5 py-2.5 text-center">Match</th>
                <th className="px-2.5 py-2.5 text-center">Memory</th>
              </tr>
            </thead>
            <tbody>
              {activeGroupItems.map((item) => {
                const m = progress.wordMastery[item.id];
                const badge = (st?: string) =>
                  st === 'mastered' ? (
                    <span className="font-extrabold text-[#1D9E57]">✓</span>
                  ) : st === 'needs_review' ? (
                    <span className="font-extrabold text-[#E07A00]">↺</span>
                  ) : (
                    <span className="text-[#CBD5E1]">•</span>
                  );
                return (
                  <tr key={item.id} className="border-t border-[#E2ECF9]">
                    <td className="flex items-center gap-2 px-3.5 py-2 font-bold text-[#092B67]">
                      <img src={item.image} alt="" className="h-7 w-7 rounded-md object-contain" />
                      <span>{item.name}</span>
                    </td>
                    <td className="px-2.5 py-2 text-center">{badge(m?.listenFind)}</td>
                    <td className="px-2.5 py-2 text-center">{badge(m?.listenMatch)}</td>
                    <td className="px-2.5 py-2 text-center">{badge(m?.flipMemory)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
