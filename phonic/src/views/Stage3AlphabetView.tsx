import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, Trophy } from 'lucide-react';
import {
  isStage3LevelCompleted,
  useApp,
  type Stage2PracticeActivityId,
  type Stage3LetterId,
  type Stage3RoadmapLevelNumber,
  type Stage3WordGroupId,
} from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import { STAGE3_LETTER_CONFIGS, STAGE3_ORDER } from '../components/stage3/stage3Config';
import {
  getResumeTracingIndex,
  isTracingLetterUnlocked,
} from '../components/tracing/tracingProgression';
import { SynchronisedTracingCanvas } from '../components/stage2/SynchronisedTracingCanvas';
import { Stage3DiscoverSounds } from '../components/stage3/Stage3DiscoverSounds';
import { Stage2WordLesson } from '../components/stage2/Stage2WordLesson';
import { getStage3WordGroup } from '../components/stage3/stage3WordGroups';
import { Stage3GroupActivities } from '../components/stage3/Stage3GroupActivities';
import { Stage2PictureAssessment } from '../components/stage2/Stage2PictureAssessment';
import { STAGE3_LEVEL15_PICTURE_QUESTIONS } from '../components/stage3/stage3PictureRecognitionData';
import {
  Stage3MasteryAssessment,
  Stage3MoreSoundsRevision,
} from '../components/stage3/Stage3CumulativeLevels';
import {
  getGroupStartLevel,
  getStage3WordLevelDescriptor,
  STAGE3_WORD_GROUP_LEVELS,
} from '../components/stage2/wordGroupLevels';

interface Stage3AlphabetViewProps {
  initialLevel?: Stage3RoadmapLevelNumber;
  initialLetter?: Stage3LetterId;
  initialSection?: 'letters' | 'words';
  initialGroupId?: Stage3WordGroupId;
  initialActivityId?: Stage2PracticeActivityId;
  onNavigate: (route: AppRoute) => void;
}

function resolveInitialLevel(props: Stage3AlphabetViewProps): Stage3RoadmapLevelNumber {
  if (props.initialLevel) return props.initialLevel;
  if (props.initialGroupId) {
    return getGroupStartLevel(STAGE3_WORD_GROUP_LEVELS, props.initialGroupId) as Stage3RoadmapLevelNumber;
  }
  if (props.initialSection === 'words') return 3;
  return 1;
}

export const Stage3AlphabetView: React.FC<Stage3AlphabetViewProps> = (props) => {
  const { initialLetter, onNavigate } = props;

  const {
    activeProfile,
    settings,
    triggerLevelCelebration,
    completeStage3Activity,
    recordStage3TraceCase,
    recordStage3WordCompleted,
    recordStage3PracticeQuestion,
    completeStage3PracticeActivity,
    recordStage3ImageChallengeQuestion,
    completeStage3ImageChallenge,
    recordStage3WeakWord,
    completeStage3Revision,
    completeStage3Mastery,
  } = useApp();

  const s3 = activeProfile?.stage3Progress;
  const unlockAll = settings.unlockAllMode;

  const [activeLevel, setActiveLevel] = useState<Stage3RoadmapLevelNumber>(() =>
    resolveInitialLevel(props)
  );

  const [selectedLetter, setSelectedLetter] = useState<Stage3LetterId>(() => {
    if (initialLetter && STAGE3_ORDER.includes(initialLetter)) return initialLetter;
    const idx = getResumeTracingIndex(STAGE3_ORDER, (id) =>
      Boolean(s3?.letters?.[id as Stage3LetterId]?.drawCompleted)
    );
    return STAGE3_ORDER[idx] ?? 'c';
  });

  const [tracingDoneScreen, setTracingDoneScreen] = useState(false);

  useEffect(() => {
    if (props.initialLevel) {
      setActiveLevel(props.initialLevel);
      setTracingDoneScreen(false);
      if (props.initialLevel === 2) {
        const idx = getResumeTracingIndex(STAGE3_ORDER, (id) =>
          Boolean(s3?.letters?.[id as Stage3LetterId]?.drawCompleted)
        );
        setSelectedLetter(STAGE3_ORDER[idx] ?? 'c');
      }
    }
  }, [props.initialLevel]);

  // Level 1: Discover More Sounds (C, K, E, U)
  if (activeLevel === 1) {
    const completedLetters = STAGE3_ORDER.filter((l) => Boolean(s3?.letters?.[l]?.meetCompleted));
    return (
      <Stage3DiscoverSounds
        completedLetters={completedLetters}
        onSoundDiscovered={(letter) => {
          completeStage3Activity(letter, 'meet');
          completeStage3Activity(letter, 'recognition', { attempts: 1, accuracy: 100 });
        }}
        onComplete={() => {
          triggerLevelCelebration({
            key: 'stage3-level1',
            stage: 3,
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
    const desc = getStage3WordLevelDescriptor(activeLevel);
    if (desc) {
      const { groupId, kind } = desc;
      const gProg = s3?.wordLearning?.groups?.[groupId];

      if (kind === 'blending') {
        const groupCfg = getStage3WordGroup(groupId);
        return (
          <Stage2WordLesson
            key={`s3-meet-${groupId}`}
            groupId={groupId}
            customWords={groupCfg.words}
            badgeLabel={`Stage 3 · Level ${activeLevel} of 17 · Group ${groupId}`}
            completeButtonLabel={`Next: Level ${activeLevel + 1} (Activities)`}
            backButtonLabel="Roadmap"
            summaryBackLabel="Roadmap"
            completedEntryIds={gProg?.completedEntryIds ?? []}
            onWordCompleted={(entryId, word, total) =>
              recordStage3WordCompleted(groupId, entryId, word, total)
            }
            onStartPractice={() =>
              setActiveLevel((activeLevel + 1) as Stage3RoadmapLevelNumber)
            }
            onBackToGroups={() => onNavigate({ name: 'journey' })}
          />
        );
      }

      return (
        <Stage3GroupActivities
          key={`s3-act-${groupId}`}
          groupId={groupId}
          levelNumber={activeLevel}
          savedListen={gProg?.practice?.listenAndTap}
          savedMissing={gProg?.practice?.missingLetter}
          onQuestionResult={(activityId, outcome, deltaMs) => {
            recordStage3PracticeQuestion(groupId, activityId, outcome, deltaMs);
            if (outcome.retries > 0) {
              recordStage3WeakWord(outcome.targetWord);
            }
          }}
          onActivityComplete={(activityId, totalMs) =>
            completeStage3PracticeActivity(groupId, activityId, totalMs)
          }
          onLevelComplete={() => {
            if (activeLevel < 14) {
              setActiveLevel((activeLevel + 1) as Stage3RoadmapLevelNumber);
            } else {
              setActiveLevel(15);
            }
          }}
          onBack={() => onNavigate({ name: 'journey' })}
        />
      );
    }
  }

  // Level 15: Picture Recognition (CAT, KID, PEN, CUP, SUN)
  if (activeLevel === 15) {
    return (
      <Stage2PictureAssessment
        customQuestions={STAGE3_LEVEL15_PICTURE_QUESTIONS}
        savedProgress={s3?.imageChallenge}
        onQuestionResult={(outcome, deltaMs) =>
          recordStage3ImageChallengeQuestion(outcome, deltaMs)
        }
        onComplete={(totalMs) => {
          completeStage3ImageChallenge(totalMs);
          setActiveLevel(16);
        }}
        onBackToRoadmap={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 16: More Sounds Revision
  if (activeLevel === 16) {
    return (
      <Stage3MoreSoundsRevision
        weakWords={s3?.weakWords ?? []}
        onComplete={(words) => {
          completeStage3Revision(words);
          setActiveLevel(17);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 17: Stage 3 Mastery
  if (activeLevel === 17) {
    return (
      <Stage3MasteryAssessment
        onComplete={(words) => {
          completeStage3Mastery(words);
          onNavigate({ name: 'journey' });
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 2: Trace My Letters (C/c, K/k, E/e, U/u)
  const config = STAGE3_LETTER_CONFIGS[selectedLetter] ?? STAGE3_LETTER_CONFIGS.c;
  const letterProg = s3?.letters?.[config.id];
  const currentIdx = STAGE3_ORDER.indexOf(config.id);
  const nextLetter =
    currentIdx >= 0 && currentIdx + 1 < STAGE3_ORDER.length ? STAGE3_ORDER[currentIdx + 1] : null;
  const isDrawDone = (id: Stage3LetterId) => Boolean(s3?.letters?.[id]?.drawCompleted);

  if (tracingDoneScreen || isStage3LevelCompleted(2, s3)) {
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
              You traced C c, K k, E e, and U u! Ready for Group 1 words?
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

        <span className="px-3.5 py-1 rounded-full bg-teal-50 text-teal-700 font-extrabold text-xs uppercase tracking-wider">
          Stage 3 · Level 2 of 17 · Trace My Letters
        </span>

        <div className="flex items-center gap-1.5">
          {STAGE3_ORDER.map((id, idx) => {
            const done = isDrawDone(id);
            const unlocked =
              unlockAll ||
              isTracingLetterUnlocked(STAGE3_ORDER, idx, (l) => isDrawDone(l as Stage3LetterId));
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
                    ? 'bg-teal-600 text-white ring-4 ring-teal-100 scale-105'
                    : done
                      ? 'bg-[#22C55E] text-white hover:bg-emerald-400'
                      : unlocked
                        ? 'bg-teal-50 text-teal-800 border border-teal-200 hover:border-teal-400'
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
            {STAGE3_ORDER.filter(isDrawDone).length} / 4 Letters Completed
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
          onCaseComplete={(caseType) => recordStage3TraceCase(config.id, caseType)}
          onComplete={(timeSpentMs) => {
            completeStage3Activity(config.id, 'draw', { timeSpentMs });
            if (nextLetter) {
              setSelectedLetter(nextLetter);
            } else {
              triggerLevelCelebration({
                key: 'stage3-level2',
                stage: 3,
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
