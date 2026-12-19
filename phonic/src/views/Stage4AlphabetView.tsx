import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, Trophy } from 'lucide-react';
import {
  isStage4LevelCompleted,
  useApp,
  type Stage2PracticeActivityId,
  type Stage4RoadmapLevelNumber,
  type Stage4SoundId,
  type Stage4WordGroupId,
} from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import { STAGE4_ORDER, STAGE4_SOUND_CONFIGS } from '../components/stage4/stage4Config';
import {
  getResumeTracingIndex,
  isTracingLetterUnlocked,
} from '../components/tracing/tracingProgression';
import { SynchronisedTracingCanvas } from '../components/stage2/SynchronisedTracingCanvas';
import { Stage4DiscoverSounds } from '../components/stage4/Stage4DiscoverSounds';
import { Stage2WordLesson } from '../components/stage2/Stage2WordLesson';
import { getStage4WordGroup } from '../components/stage4/stage4WordGroups';
import { Stage4GroupActivities } from '../components/stage4/Stage4GroupActivities';
import { Stage2PictureAssessment } from '../components/stage2/Stage2PictureAssessment';
import { STAGE4_LEVEL15_PICTURE_QUESTIONS } from '../components/stage4/stage4PictureRecognitionData';
import {
  Stage4MasteryAssessment,
  Stage4MoreConsonantsRevision,
} from '../components/stage4/Stage4CumulativeLevels';
import {
  getGroupStartLevel,
  getStage4WordLevelDescriptor,
  STAGE4_WORD_GROUP_LEVELS,
} from '../components/stage2/wordGroupLevels';

interface Stage4AlphabetViewProps {
  initialLevel?: Stage4RoadmapLevelNumber;
  initialSound?: Stage4SoundId;
  initialSection?: 'letters' | 'words';
  initialGroupId?: Stage4WordGroupId;
  initialActivityId?: Stage2PracticeActivityId;
  onNavigate: (route: AppRoute) => void;
}

function resolveInitialLevel(props: Stage4AlphabetViewProps): Stage4RoadmapLevelNumber {
  if (props.initialLevel) return props.initialLevel;
  if (props.initialGroupId) {
    return getGroupStartLevel(STAGE4_WORD_GROUP_LEVELS, props.initialGroupId) as Stage4RoadmapLevelNumber;
  }
  if (props.initialSection === 'words') return 3;
  return 1;
}

export const Stage4AlphabetView: React.FC<Stage4AlphabetViewProps> = (props) => {
  const { initialSound, onNavigate } = props;

  const {
    activeProfile,
    settings,
    triggerLevelCelebration,
    completeStage4Activity,
    recordStage4TraceCase,
    recordStage4WordCompleted,
    recordStage4PracticeQuestion,
    completeStage4PracticeActivity,
    recordStage4ImageChallengeQuestion,
    completeStage4ImageChallenge,
    recordStage4WeakWord,
    completeStage4Revision,
    completeStage4Mastery,
  } = useApp();

  const s4 = activeProfile?.stage4Progress;
  const unlockAll = settings.unlockAllMode;

  const [activeLevel, setActiveLevel] = useState<Stage4RoadmapLevelNumber>(() =>
    resolveInitialLevel(props)
  );

  const [selectedSound, setSelectedSound] = useState<Stage4SoundId>(() => {
    if (initialSound && STAGE4_ORDER.includes(initialSound)) return initialSound;
    const idx = getResumeTracingIndex(STAGE4_ORDER, (id) =>
      Boolean(s4?.sounds?.[id as Stage4SoundId]?.drawCompleted)
    );
    return STAGE4_ORDER[idx] ?? 'r';
  });

  const [tracingDoneScreen, setTracingDoneScreen] = useState(false);

  useEffect(() => {
    if (props.initialLevel) {
      setActiveLevel(props.initialLevel);
      setTracingDoneScreen(false);
      if (props.initialLevel === 2) {
        const idx = getResumeTracingIndex(STAGE4_ORDER, (id) =>
          Boolean(s4?.sounds?.[id as Stage4SoundId]?.drawCompleted)
        );
        setSelectedSound(STAGE4_ORDER[idx] ?? 'r');
      }
    }
  }, [props.initialLevel]);

  // Level 1: Discover New Sounds (R, H, B, F, L)
  if (activeLevel === 1) {
    const completedSounds = STAGE4_ORDER.filter((s) => Boolean(s4?.sounds?.[s]?.meetCompleted));
    return (
      <Stage4DiscoverSounds
        completedSounds={completedSounds}
        onSoundDiscovered={(sound) => {
          completeStage4Activity(sound, 'meet');
          completeStage4Activity(sound, 'recognition', { attempts: 1, accuracy: 100 });
        }}
        onComplete={() => {
          triggerLevelCelebration({
            key: 'stage4-level1',
            stage: 4,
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
    const desc = getStage4WordLevelDescriptor(activeLevel);
    if (desc) {
      const { groupId, kind } = desc;
      const gProg = s4?.wordLearning?.groups?.[groupId];

      if (kind === 'blending') {
        const groupCfg = getStage4WordGroup(groupId);
        return (
          <Stage2WordLesson
            key={`s4-meet-${groupId}`}
            groupId={groupId}
            customWords={groupCfg.words}
            badgeLabel={`Stage 4 · Level ${activeLevel} of 17 · Group ${groupId}`}
            completeButtonLabel={`Next: Level ${activeLevel + 1} (Activities)`}
            backButtonLabel="Roadmap"
            summaryBackLabel="Roadmap"
            completedEntryIds={gProg?.completedEntryIds ?? []}
            onWordCompleted={(entryId, word, total) =>
              recordStage4WordCompleted(groupId, entryId, word, total)
            }
            onStartPractice={() =>
              setActiveLevel((activeLevel + 1) as Stage4RoadmapLevelNumber)
            }
            onBackToGroups={() => onNavigate({ name: 'journey' })}
          />
        );
      }

      return (
        <Stage4GroupActivities
          key={`s4-act-${groupId}`}
          groupId={groupId}
          levelNumber={activeLevel}
          savedListen={gProg?.practice?.listenAndTap}
          savedMissing={gProg?.practice?.missingLetter}
          onQuestionResult={(activityId, outcome, deltaMs) => {
            recordStage4PracticeQuestion(groupId, activityId, outcome, deltaMs);
            if (outcome.retries > 0) {
              recordStage4WeakWord(outcome.targetWord);
            }
          }}
          onActivityComplete={(activityId, totalMs) =>
            completeStage4PracticeActivity(groupId, activityId, totalMs)
          }
          onLevelComplete={() => {
            if (activeLevel < 14) {
              setActiveLevel((activeLevel + 1) as Stage4RoadmapLevelNumber);
            } else {
              setActiveLevel(15);
            }
          }}
          onBack={() => onNavigate({ name: 'journey' })}
        />
      );
    }
  }

  // Level 15: Picture Recognition (RAT, HAT, BAG, FAN, LEG)
  if (activeLevel === 15) {
    return (
      <Stage2PictureAssessment
        customQuestions={STAGE4_LEVEL15_PICTURE_QUESTIONS}
        savedProgress={s4?.imageChallenge}
        onQuestionResult={(outcome, deltaMs) =>
          recordStage4ImageChallengeQuestion(outcome, deltaMs)
        }
        onComplete={(totalMs) => {
          completeStage4ImageChallenge(totalMs);
          setActiveLevel(16);
        }}
        onBackToRoadmap={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 16: More Consonants Revision
  if (activeLevel === 16) {
    return (
      <Stage4MoreConsonantsRevision
        weakWords={s4?.weakWords ?? []}
        onComplete={(words) => {
          completeStage4Revision(words);
          setActiveLevel(17);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 17: Stage 4 Mastery
  if (activeLevel === 17) {
    return (
      <Stage4MasteryAssessment
        onComplete={(words) => {
          completeStage4Mastery(words);
          onNavigate({ name: 'journey' });
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 2: Trace My Letters (R/r, H/h, B/b, F/f, L/l)
  const config = STAGE4_SOUND_CONFIGS[selectedSound] ?? STAGE4_SOUND_CONFIGS.r;
  const soundProg = s4?.sounds?.[config.id];
  const currentIdx = STAGE4_ORDER.indexOf(config.id);
  const nextSound =
    currentIdx >= 0 && currentIdx + 1 < STAGE4_ORDER.length ? STAGE4_ORDER[currentIdx + 1] : null;
  const isDrawDone = (id: Stage4SoundId) => Boolean(s4?.sounds?.[id]?.drawCompleted);

  if (tracingDoneScreen || isStage4LevelCompleted(2, s4)) {
    if (tracingDoneScreen) {
      return (
        <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-sm p-8 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <Trophy className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-slate-900">
              All 5 Letters Traced!
            </h2>
            <p className="text-slate-600 font-bold">
              You traced R r, H h, B b, F f, and L l! Ready for Group 1 words?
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

        <span className="px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-extrabold text-xs uppercase tracking-wider">
          Stage 4 · Level 2 of 17 · Trace My Letters
        </span>

        <div className="flex items-center gap-1.5">
          {STAGE4_ORDER.map((id, idx) => {
            const done = isDrawDone(id);
            const unlocked =
              unlockAll ||
              isTracingLetterUnlocked(STAGE4_ORDER, idx, (l) => isDrawDone(l as Stage4SoundId));
            const current = id === config.id;
            const upper = id.toUpperCase();
            return (
              <button
                key={id}
                type="button"
                disabled={!unlocked}
                onClick={() => unlocked && setSelectedSound(id)}
                aria-label={`Letter ${upper}${!unlocked ? ' (locked)' : ''}`}
                className={`w-9 h-9 rounded-full font-display text-sm font-extrabold flex items-center justify-center transition ${
                  current
                    ? 'bg-indigo-600 text-white ring-4 ring-indigo-100 scale-105'
                    : done
                      ? 'bg-[#22C55E] text-white hover:bg-emerald-400'
                      : unlocked
                        ? 'bg-indigo-50 text-indigo-800 border border-indigo-200 hover:border-indigo-400'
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
            {STAGE4_ORDER.filter(isDrawDone).length} / 5 Letters Completed
          </div>
        </div>

        <SynchronisedTracingCanvas
          key={config.id}
          config={config}
          alreadyCompleted={Boolean(soundProg?.drawCompleted)}
          initialUpperCompleted={Boolean(soundProg?.upperTraced || soundProg?.drawCompleted)}
          initialLowerCompleted={Boolean(soundProg?.lowerTraced || soundProg?.drawCompleted)}
          continueLabel={
            nextSound ? `Next: ${nextSound.toUpperCase()} ${nextSound}` : 'Finish Tracing'
          }
          onCaseComplete={(caseType) => recordStage4TraceCase(config.id, caseType)}
          onComplete={(timeSpentMs) => {
            completeStage4Activity(config.id, 'draw', { timeSpentMs });
            if (nextSound) {
              setSelectedSound(nextSound);
            } else {
              triggerLevelCelebration({
                key: 'stage4-level2',
                stage: 4,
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
