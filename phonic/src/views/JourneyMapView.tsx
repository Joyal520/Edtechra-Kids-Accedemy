import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Award, Check, ChevronDown, ChevronRight, ChevronUp, Lock, Play, Star, Unlock } from 'lucide-react';
import { InstructionPanel, LessonCard } from '../components/ui';
import { STAGES, getStageBundle } from '../curriculum';
import type { StageId } from '../curriculum/types';
import { useApp } from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import { SatpinRoadmap } from '../components/satpin/SatpinRoadmap';

export interface RoadmapSavedUiState {
  scrollY: number;
  selectedStageId?: StageId;
  showFullCurriculum?: boolean;
  showAllCatalog?: boolean;
}

interface JourneyMapViewProps {
  initialStageId?: number;
  savedUiState?: RoadmapSavedUiState;
  shouldRestoreScroll?: boolean;
  onSaveUiState?: (ui: Omit<RoadmapSavedUiState, 'scrollY'>) => void;
  onScrollRestored?: () => void;
  onNavigate: (r: AppRoute) => void;
}

export const JourneyMapView: React.FC<JourneyMapViewProps> = ({
  initialStageId,
  savedUiState,
  shouldRestoreScroll = false,
  onSaveUiState,
  onScrollRestored,
  onNavigate,
}) => {
  const { activeProfile, isUnitUnlocked, isStageUnlocked, settings, toggleSetting } = useApp();
  const defaultStage = (initialStageId && initialStageId >= 1 && initialStageId <= 6
    ? initialStageId
    : savedUiState?.selectedStageId ??
      (STAGES.find((s) => s.units.some((u) => u.unitNumber === activeProfile?.currentUnit))?.theme.id ??
        1)) as StageId;

  const [selectedStageId, setSelectedStageId] = useState<StageId>(defaultStage);
  const [showAllCatalog, setShowAllCatalog] = useState(
    () => (initialStageId ? false : Boolean(savedUiState?.showAllCatalog))
  );
  const [showFullCurriculum, setShowFullCurriculum] = useState(
    () => Boolean(initialStageId) || Boolean(savedUiState?.showFullCurriculum)
  );

  useEffect(() => {
    onSaveUiState?.({ selectedStageId, showFullCurriculum, showAllCatalog });
  }, [selectedStageId, showFullCurriculum, showAllCatalog, onSaveUiState]);

  useLayoutEffect(() => {
    if (!shouldRestoreScroll) return;
    const targetY = savedUiState?.scrollY ?? 0;
    window.scrollTo({ top: targetY, behavior: 'auto' });
    const raf = requestAnimationFrame(() => {
      window.scrollTo({ top: targetY, behavior: 'auto' });
      onScrollRestored?.();
    });
    return () => cancelAnimationFrame(raf);
  }, [shouldRestoreScroll]);

  if (!activeProfile) return null;

  const stage = getStageBundle(selectedStageId);
  const stageUnlocked = isStageUnlocked(selectedStageId);
  const stageAssDone = activeProfile.stageAssessments[selectedStageId]?.completed;

  const lastUnitInStage = stage.units[stage.units.length - 1].unitNumber;
  const isStageAssessmentUnlocked =
    settings.unlockAllMode || Boolean(activeProfile.unitProgress[lastUnitInStage]?.mastered);

  const satpinStars = Object.values(activeProfile.satpinProgress?.stars ?? {}).reduce<number>(
    (sum, v) => sum + (v ?? 0),
    0
  );
  const unitStars = Object.values(activeProfile.unitProgress).reduce<number>(
    (sum, u) => sum + (u.stars ?? 0),
    0
  );
  const totalStars = satpinStars + unitStars;

  return (
    <div className="space-y-6">
      <SatpinRoadmap
        progress={activeProfile.satpinProgress}
        stage2Progress={activeProfile.stage2Progress}
        stage3Progress={activeProfile.stage3Progress}
        stage4Progress={activeProfile.stage4Progress}
        stage5Progress={activeProfile.stage5Progress}
        stage6Progress={activeProfile.stage6Progress}
        stage7Progress={activeProfile.stage7Progress}
        stage8Progress={activeProfile.stage8Progress}
        stage9Progress={activeProfile.stage9Progress}
        stage10Progress={activeProfile.stage10Progress}
        stage11Progress={activeProfile.stage11Progress}
        stage12Progress={activeProfile.stage12Progress}
        stage13Progress={activeProfile.stage13Progress}
        stage14Progress={activeProfile.stage14Progress}
        stage15Progress={activeProfile.stage15Progress}
        stage16Progress={activeProfile.stage16Progress}
        stars={totalStars}
        unlockAll={settings.unlockAllMode}
        onSelectStep={(step) => onNavigate({ name: 'satpin', step })}
        onSelectStage2Level={(level) => onNavigate({ name: 'stage2-alphabet', level })}
        onSelectStage3Level={(level) => onNavigate({ name: 'stage3-alphabet', level })}
        onSelectStage4Level={(level) => onNavigate({ name: 'stage4-alphabet', level })}
        onSelectStage5Level={(level) => onNavigate({ name: 'stage5-digraphs', level })}
        onSelectStage6Level={(level) => onNavigate({ name: 'stage6-vowels', level })}
        onSelectStage7Level={(level) => onNavigate({ name: 'stage7-adventures', level })}
        onSelectStage8Level={(level) => onNavigate({ name: 'stage8-magice', level })}
        onSelectStage9Level={(level) => onNavigate({ name: 'stage9-alternatives', level })}
        onSelectStage10Level={(level) => onNavigate({ name: 'stage10-vowels', level })}
        onSelectStage11Level={(level) => onNavigate({ name: 'stage11-magice', level })}
        onSelectStage12Level={(level) => onNavigate({ name: 'stage12-vowels', level })}
        onSelectStage13Level={(level) => onNavigate({ name: 'stage13-consonants', level })}
        onSelectStage14Level={(level) => onNavigate({ name: 'stage14-detective', level })}
        onSelectStage15Level={(level) => onNavigate({ name: 'stage15-tricky', level })}
        onSelectStage16Level={(level) => onNavigate({ name: 'stage16-silent', level })}
      />

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setShowFullCurriculum((v) => !v)}
          className="roadmap-surface inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-[#172554] hover:scale-[1.02] transition"
        >
          <span>{showFullCurriculum ? 'Hide Full 41-Unit Map' : 'Explore All 6 Stages · 41 Units'}</span>
          {showFullCurriculum ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {showFullCurriculum && (
      <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D]">All 6 Stages & 41 Units</h2>
          <p className="text-sm text-[#475569]">
            Structured phonics progression across all stages.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAllCatalog((v) => !v)}
            className="min-h-[40px] rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#14213D] hover:border-[#0F766E]"
          >
            {showAllCatalog ? 'Path View' : 'All 41 Units Overview'}
          </button>
          <button
            type="button"
            onClick={() => toggleSetting('unlockAllMode')}
            className={`min-h-[40px] flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              settings.unlockAllMode
                ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D]'
                : 'border-[#CBD5E1] bg-white text-[#475569]'
            }`}
          >
            {settings.unlockAllMode ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
            <span>{settings.unlockAllMode ? 'All 41 Unlocked' : 'Guided Sequence'}</span>
          </button>
        </div>
      </div>

      {/* Stage Selector Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {STAGES.map((s) => {
          const active = s.theme.id === selectedStageId;
          const doneCount = s.units.filter((u) => activeProfile.unitProgress[u.unitNumber]?.mastered).length;
          return (
            <button
              key={s.theme.id}
              type="button"
              onClick={() => setSelectedStageId(s.theme.id)}
              className={`shrink-0 rounded-xl border px-4 py-2.5 text-left transition ${
                active
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-[#E2DDD5] bg-white text-[#14213D] hover:border-[#0F766E]/60'
              }`}
            >
              <div
                className={`text-[10px] font-bold uppercase tracking-wider ${
                  active ? 'text-[#CCFBF1]' : 'text-[#475569]'
                }`}
              >
                Stage {s.theme.id}
              </div>
              <div className="font-display text-xs sm:text-sm font-bold leading-tight mt-0.5">
                {s.theme.levelName} ({doneCount}/{s.units.length})
              </div>
            </button>
          );
        })}
      </div>

      {showAllCatalog ? (
        <div className="space-y-5">
          {STAGES.map((st) => (
            <LessonCard key={st.theme.id} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2DDD5] pb-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#14213D]">
                    Stage {st.theme.id}: {st.theme.levelName}
                  </h2>
                  <p className="text-xs text-[#475569]">
                    {st.theme.stageLabel} • {st.theme.ageRange}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'stage-assessment', stageId: st.theme.id })}
                  className="rounded-xl border border-[#CBD5E1] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#0F766E] hover:border-[#0F766E]"
                >
                  Stage {st.theme.id} Assessment
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {st.units.map((u) => {
                  const unlocked = isUnitUnlocked(u.unitNumber);
                  const prog = activeProfile.unitProgress[u.unitNumber];
                  return (
                    <button
                      key={u.unitNumber}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => onNavigate({ name: 'unit', unitNumber: u.unitNumber })}
                      className={`flex items-center justify-between gap-2 rounded-xl border p-3 text-left transition ${
                        prog?.mastered
                          ? 'border-[#BBF7D0] bg-[#F0FDF4]/60'
                          : unlocked
                            ? 'border-[#CBD5E1] bg-white hover:border-[#0F766E]'
                            : 'border-[#E2DDD5] bg-[#F3EFE9]/70 opacity-60 cursor-not-allowed'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-bold text-[#475569]">Unit {u.unitNumber}</div>
                        <div className="font-display text-sm font-bold text-[#14213D] truncate">
                          {u.title}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {prog?.mastered ? (
                          <span className="text-xs font-bold text-[#D97706]">
                            {'★'.repeat(prog.stars)}
                          </span>
                        ) : !unlocked ? (
                          <Lock className="h-4 w-4 text-[#64748B]" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-[#0F766E]" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </LessonCard>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#14213D] bg-[#14213D] p-5 text-white">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#99F6E4]">
                  {stage.theme.stageLabel} • {stage.theme.ageRange}
                </div>
                <h2 className="font-display text-2xl font-bold mt-0.5">
                  Stage {stage.theme.id}: {stage.theme.levelName}
                </h2>
                <p className="mt-1 text-sm text-slate-300 max-w-2xl">{stage.theme.description}</p>
              </div>
              {!stageUnlocked && (
                <div className="rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold">
                  Complete Stage {selectedStageId - 1} to unlock
                </div>
              )}
            </div>
          </div>

          {!stageUnlocked && (
            <InstructionPanel
              instruction={`Complete Stage ${selectedStageId - 1} Assessment to unlock Stage ${selectedStageId}, or enable "Guided Sequence" unlock above.`}
            />
          )}

          <LessonCard className="p-5 sm:p-6">
            <div className="mx-auto max-w-xl space-y-3">
              {stage.units.map((unit) => {
                const unlocked = isUnitUnlocked(unit.unitNumber);
                const prog = activeProfile.unitProgress[unit.unitNumber];
                const isCurrent = unit.unitNumber === activeProfile.currentUnit;
                const isMastered = Boolean(prog?.mastered);

                return (
                  <button
                    key={unit.unitNumber}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => onNavigate({ name: 'unit', unitNumber: unit.unitNumber })}
                    className={`w-full flex items-center gap-4 rounded-xl border p-4 text-left transition ${
                      isCurrent
                        ? 'border-[#0F766E] bg-[#F0FDFA] ring-1 ring-[#0F766E]'
                        : isMastered
                          ? 'border-[#BBF7D0] bg-[#F0FDF4]/60 hover:border-[#15803D]'
                          : unlocked
                            ? 'border-[#CBD5E1] bg-white hover:border-[#0F766E]'
                            : 'border-[#E2DDD5] bg-[#F3EFE9]/70 opacity-65 cursor-not-allowed'
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-display text-lg font-bold ${
                        isMastered
                          ? 'bg-[#15803D] text-white'
                          : unlocked
                            ? 'bg-[#0F766E] text-white'
                            : 'bg-[#CBD5E1] text-[#475569]'
                      }`}
                    >
                      {isMastered ? (
                        <Check className="h-5 w-5" />
                      ) : unlocked ? (
                        unit.unitNumber
                      ) : (
                        <Lock className="h-5 w-5" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
                          Unit {unit.unitNumber}
                        </span>
                        {isCurrent && (
                          <span className="rounded-md bg-[#0F766E] px-2 py-0.5 text-[10px] font-bold text-white">
                            CURRENT
                          </span>
                        )}
                      </div>
                      <div className="font-display text-base font-bold text-[#14213D] truncate">
                        {unit.title}
                      </div>
                      <div className="text-xs text-[#475569] truncate">{unit.subtitle}</div>
                    </div>

                    <div className="shrink-0">
                      {isMastered ? (
                        <div className="flex gap-0.5">
                          {[1, 2, 3].map((s) => (
                            <Star
                              key={s}
                              className={`h-4 w-4 ${
                                s <= (prog?.stars ?? 0)
                                  ? 'fill-[#D97706] text-[#D97706]'
                                  : 'text-[#E2DDD5]'
                              }`}
                            />
                          ))}
                        </div>
                      ) : unlocked ? (
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#CBD5E1] bg-white text-[#0F766E]">
                          <Play className="h-4 w-4 fill-current" />
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-[#64748B]">Locked</span>
                      )}
                    </div>
                  </button>
                );
              })}

              {/* Stage Assessment Gate */}
              <button
                type="button"
                disabled={!isStageAssessmentUnlocked}
                onClick={() => onNavigate({ name: 'stage-assessment', stageId: selectedStageId })}
                className={`w-full flex items-center gap-4 rounded-xl border p-4 text-left transition ${
                  stageAssDone || isStageAssessmentUnlocked
                    ? 'border-[#0F766E] bg-[#F0FDFA]/70 hover:bg-[#F0FDFA]'
                    : 'border-[#E2DDD5] bg-[#F3EFE9] opacity-70 cursor-not-allowed'
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#14213D] text-white">
                  <Award className="h-6 w-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                    Stage Milestone Check
                  </div>
                  <div className="font-display text-base font-bold text-[#14213D]">
                    Stage {selectedStageId} Revision &amp; Assessment
                  </div>
                  <div className="text-xs text-[#475569]">
                    {stageAssDone
                      ? 'Completed — replay anytime'
                      : isStageAssessmentUnlocked
                        ? `Ready to unlock Stage ${Math.min(6, selectedStageId + 1)}`
                        : `Complete Unit ${lastUnitInStage} to unlock`}
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-[#0F766E] shrink-0" />
              </button>

              {selectedStageId === 6 && (
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'final-assessment' })}
                  className="w-full flex items-center justify-between gap-4 rounded-xl border border-[#14213D] bg-[#14213D] p-5 text-left text-white"
                >
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#99F6E4]">
                      Curriculum Capstone
                    </div>
                    <div className="font-display text-lg font-bold">
                      Final Phonics Proficiency Assessment
                    </div>
                    <div className="text-xs text-slate-300">
                      Earn your Completion Certificate across all 6 stages
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-[#99F6E4] shrink-0" />
                </button>
              )}
            </div>
          </LessonCard>
        </div>
      )}
      </div>
      )}
    </div>
  );
};
