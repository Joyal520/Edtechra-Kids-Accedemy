import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, Trophy } from 'lucide-react';
import {
  isStage2LevelCompleted,
  useApp,
  type Stage2LetterId,
  type Stage2PracticeActivityId,
  type Stage2RoadmapLevelNumber,
  type Stage2WordGroupId,
} from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import { STAGE2_LETTER_CONFIGS, STAGE2_ORDER } from '../components/stage2/stage2Config';
import {
  getResumeTracingIndex,
  isTracingLetterUnlocked,
} from '../components/tracing/tracingProgression';
import { SynchronisedTracingCanvas } from '../components/stage2/SynchronisedTracingCanvas';
import { Stage2DiscoverSounds } from '../components/stage2/Stage2DiscoverSounds';
import { Stage2WordLesson } from '../components/stage2/Stage2WordLesson';
import { Stage2GroupActivities } from '../components/stage2/Stage2GroupActivities';
import { Stage2PictureAssessment } from '../components/stage2/Stage2PictureAssessment';
import {
  Stage2GrowingSoundsRevision,
  Stage2MasteryAssessment,
} from '../components/stage2/Stage2CumulativeLevels';
import {
  getGroupStartLevel,
  getStage2WordLevelDescriptor,
  STAGE2_WORD_GROUP_LEVELS,
} from '../components/stage2/wordGroupLevels';

interface Stage2AlphabetViewProps {
  initialLevel?: Stage2RoadmapLevelNumber;
  initialLetter?: Stage2LetterId;
  initialSection?: 'letters' | 'words';
  initialGroupId?: Stage2WordGroupId;
  initialActivityId?: Stage2PracticeActivityId;
  onNavigate: (route: AppRoute) => void;
}

function resolveInitialLevel(props: Stage2AlphabetViewProps): Stage2RoadmapLevelNumber {
  if (props.initialLevel) return props.initialLevel;
  if (props.initialGroupId) {
    return getGroupStartLevel(STAGE2_WORD_GROUP_LEVELS, props.initialGroupId) as Stage2RoadmapLevelNumber;
  }
  if (props.initialSection === 'words') return 3;
  return 1;
}

export const Stage2AlphabetView: React.FC<Stage2AlphabetViewProps> = (props) => {
  const { initialLetter, onNavigate } = props;

  const {
    activeProfile,
    settings,
    triggerLevelCelebration,
    completeStage2Activity,
    recordStage2TraceCase,
    recordStage2WordCompleted,
    recordStage2PracticeQuestion,
    completeStage2PracticeActivity,
    recordStage2PictureAssessmentQuestion,
    completeStage2PictureAssessment,
    recordStage2WeakWord,
    completeStage2Revision,
    completeStage2Mastery,
  } = useApp();

  const s2 = activeProfile?.stage2Progress;
  const unlockAll = settings.unlockAllMode;

  const [activeLevel, setActiveLevel] = useState<Stage2RoadmapLevelNumber>(() =>
    resolveInitialLevel(props)
  );

  const [selectedLetter, setSelectedLetter] = useState<Stage2LetterId>(() => {
    if (initialLetter && STAGE2_ORDER.includes(initialLetter)) return initialLetter;
    const idx = getResumeTracingIndex(STAGE2_ORDER, (id) =>
      Boolean(s2?.letters?.[id as Stage2LetterId]?.drawCompleted)
    );
    return STAGE2_ORDER[idx] ?? 'm';
  });

  const [tracingDoneScreen, setTracingDoneScreen] = useState(false);

  useEffect(() => {
    if (props.initialLevel) {
      setActiveLevel(props.initialLevel);
      setTracingDoneScreen(false);
      if (props.initialLevel === 2) {
        const idx = getResumeTracingIndex(STAGE2_ORDER, (id) =>
          Boolean(s2?.letters?.[id as Stage2LetterId]?.drawCompleted)
        );
        setSelectedLetter(STAGE2_ORDER[idx] ?? 'm');
      }
    }
  }, [props.initialLevel]);

  // Level 1: Discover M, D, G, O
  if (activeLevel === 1) {
    const completedLetters = STAGE2_ORDER.filter((l) => Boolean(s2?.letters?.[l]?.meetCompleted));
    return (
      <Stage2DiscoverSounds
        completedLetters={completedLetters}
        onSoundDiscovered={(letter) => {
          completeStage2Activity(letter, 'meet');
          completeStage2Activity(letter, 'recognition', { attempts: 1, accuracy: 100 });
        }}
        onComplete={() => {
          triggerLevelCelebration({
            key: 'stage2-level1',
            stage: 2,
            level: 1,
            xpEarned: 40,
            starsEarned: 3,
          });
          setActiveLevel(2);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Levels 3–14: Word Groups 1–6 (Odd = Meet My Words, Even = Group Activities)
  if (activeLevel >= 3 && activeLevel <= 14) {
    const desc = getStage2WordLevelDescriptor(activeLevel);
    if (desc) {
      const { groupId, kind } = desc;
      const gProg = s2?.wordLearning?.groups?.[groupId];

      if (kind === 'blending') {
        return (
          <Stage2WordLesson
            key={`s2-meet-${groupId}`}
            groupId={groupId}
            badgeLabel={`Stage 2 · Level ${activeLevel} of 17 · Group ${groupId}`}
            completeButtonLabel={`Next: Level ${activeLevel + 1} (Activities)`}
            backButtonLabel="Roadmap"
            summaryBackLabel="Roadmap"
            completedEntryIds={gProg?.completedEntryIds ?? []}
            onWordCompleted={(entryId, word, total) =>
              recordStage2WordCompleted(groupId, entryId, word, total)
            }
            onStartPractice={() =>
              setActiveLevel((activeLevel + 1) as Stage2RoadmapLevelNumber)
            }
            onBackToGroups={() => onNavigate({ name: 'journey' })}
          />
        );
      }

      return (
        <Stage2GroupActivities
          key={`s2-act-${groupId}`}
          groupId={groupId}
          levelNumber={activeLevel}
          savedListen={gProg?.practice?.listenAndTap}
          savedMissing={gProg?.practice?.missingLetter}
          onQuestionResult={(activityId, outcome, deltaMs) => {
            recordStage2PracticeQuestion(groupId, activityId, outcome, deltaMs);
            if (outcome.retries > 0) {
              recordStage2WeakWord(outcome.targetWord);
            }
          }}
          onActivityComplete={(activityId, totalMs) =>
            completeStage2PracticeActivity(groupId, activityId, totalMs)
          }
          onLevelComplete={() => {
            if (activeLevel < 14) {
              setActiveLevel((activeLevel + 1) as Stage2RoadmapLevelNumber);
            } else {
              setActiveLevel(15);
            }
          }}
          onBack={() => onNavigate({ name: 'journey' })}
        />
      );
    }
  }

  // Level 15: Picture Recognition (MAN, MAP, DOG, PIG, MAT)
  if (activeLevel === 15) {
    return (
      <Stage2PictureAssessment
        savedProgress={s2?.pictureAssessment}
        onQuestionResult={(outcome, deltaMs) =>
          recordStage2PictureAssessmentQuestion(outcome, deltaMs)
        }
        onComplete={(totalMs) => {
          completeStage2PictureAssessment(totalMs);
          setActiveLevel(16);
        }}
        onBackToRoadmap={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 16: Growing Sounds Revision
  if (activeLevel === 16) {
    return (
      <Stage2GrowingSoundsRevision
        weakWords={s2?.weakWords ?? []}
        onComplete={(words) => {
          completeStage2Revision(words);
          setActiveLevel(17);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 17: Stage 2 Mastery
  if (activeLevel === 17) {
    return (
      <Stage2MasteryAssessment
        onComplete={(words) => {
          completeStage2Mastery(words);
          onNavigate({ name: 'journey' });
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 2: Trace My Letters (M/m, D/d, G/g, O/o)
  const config = STAGE2_LETTER_CONFIGS[selectedLetter] ?? STAGE2_LETTER_CONFIGS.m;
  const letterProg = s2?.letters?.[config.id];
  const currentIdx = STAGE2_ORDER.indexOf(config.id);
  const nextLetter =
    currentIdx >= 0 && currentIdx + 1 < STAGE2_ORDER.length ? STAGE2_ORDER[currentIdx + 1] : null;
  const isDrawDone = (id: Stage2LetterId) => Boolean(s2?.letters?.[id]?.drawCompleted);

  if (tracingDoneScreen || isStage2LevelCompleted(2, s2)) {
    if (tracingDoneScreen) {
      return (
        <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-sm p-8 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <Trophy className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-slate-900">
              All 4 Letters Traced!
            </h2>
            <p className="text-slate-600 font-bold">
              You traced M m, D d, G g, and O o! Ready for Group 1 words?
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ name: 'journey' })}
              className="px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm"
            >
              Back to Roadmap
            </button>
            <button
              type="button"
              onClick={() => setActiveLevel(3)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-base shadow-sm"
            >
              <span>Continue to Level 3 (Meet My Words)</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      );
    }
  }

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'journey' })}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>

        <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 font-extrabold text-xs uppercase tracking-wider">
          Stage 2 · Level 2 of 17 · Trace My Letters
        </span>

        <div className="flex items-center gap-1.5">
          {STAGE2_ORDER.map((id, idx) => {
            const done = isDrawDone(id);
            const unlocked = unlockAll || isTracingLetterUnlocked(STAGE2_ORDER, idx, (l) => isDrawDone(l as Stage2LetterId));
            const current = id === config.id;
            const upper = id.toUpperCase();
            return (
              <button
                key={id}
                type="button"
                disabled={!unlocked}
                onClick={() => unlocked && setSelectedLetter(id)}
                aria-label={`Letter ${upper}${!unlocked ? ' (locked)' : ''}`}
                className={`w-9 h-9 rounded-full font-display text-sm font-extrabold flex items-center justify-center transition ${
                  current
                    ? 'bg-[#2563EB] text-white ring-4 ring-blue-100 scale-105'
                    : done
                      ? 'bg-[#22C55E] text-white hover:bg-emerald-400'
                      : unlocked
                        ? 'bg-sky-50 text-sky-800 border border-sky-200 hover:border-sky-400'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed opacity-70'
                }`}
              >
                {done && !current ? (
                  <Check className="w-4 h-4 stroke-[3]" />
                ) : !unlocked ? (
                  <Lock className="w-3.5 h-3.5" />
                ) : (
                  upper
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-4 sm:p-8 space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-4">
          <div className="font-display text-xl sm:text-2xl font-extrabold text-[#172554]">
            Letter {config.upper} {config.letter}
          </div>
          <div className="text-xs font-extrabold text-slate-500">
            {STAGE2_ORDER.filter(isDrawDone).length} / 4 Letters Completed
          </div>
        </div>

        <SynchronisedTracingCanvas
          key={config.id}
          config={config}
          alreadyCompleted={Boolean(letterProg?.drawCompleted)}
          initialUpperCompleted={Boolean(letterProg?.upperTraced || letterProg?.drawCompleted)}
          initialLowerCompleted={Boolean(letterProg?.lowerTraced || letterProg?.drawCompleted)}
          continueLabel={
            nextLetter ? `Next: ${nextLetter.toUpperCase()} ${nextLetter}` : 'Finish Tracing'
          }
          onCaseComplete={(caseType) => recordStage2TraceCase(config.id, caseType)}
          onComplete={(timeSpentMs) => {
            completeStage2Activity(config.id, 'draw', { timeSpentMs });
            if (nextLetter) {
              setSelectedLetter(nextLetter);
            } else {
              triggerLevelCelebration({
                key: 'stage2-level2',
                stage: 2,
                level: 2,
                xpEarned: 40,
                starsEarned: 3,
              });
              setTracingDoneScreen(true);
            }
          }}
        />
      </div>
    </div>
  );
};
