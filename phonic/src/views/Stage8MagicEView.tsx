import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, Trophy } from 'lucide-react';
import {
  isStage8LevelCompleted,
  useApp,
  type Stage8PatternId,
  type Stage8RoadmapLevelNumber,
} from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import { STAGE8_GRAPHEME_CONFIGS, STAGE8_ORDER } from '../components/stage8/stage8Config';
import { COMPLETE_LETTER_TRACING_DATA } from '../components/tracing/letterTracingData';
import {
  getResumeTracingIndex,
  isTracingLetterUnlocked,
} from '../components/tracing/tracingProgression';
import { SynchronisedTracingCanvas } from '../components/stage2/SynchronisedTracingCanvas';
import { Stage8DiscoverTeams } from '../components/stage8/Stage8DiscoverTeams';
import { Stage2WordLesson } from '../components/stage2/Stage2WordLesson';
import { getStage8WordGroup } from '../components/stage8/stage8WordGroups';
import { Stage8MeetTHLesson } from '../components/stage8/Stage8MeetTHLesson';
import { Stage8GroupActivities } from '../components/stage8/Stage8GroupActivities';
import { Stage2PictureAssessment } from '../components/stage2/Stage2PictureAssessment';
import { STAGE8_LEVEL15_PICTURE_QUESTIONS } from '../components/stage8/stage8PictureData';
import {
  Stage8CumulativeRevision,
  Stage8DigraphRevision,
  Stage8ListeningChallenge,
  Stage8MasteryAssessment,
  Stage8ReadingChallenge,
  Stage8SoundTeamChallenge,
} from '../components/stage8/Stage8CumulativeLevels';
import { getStage8WordLevelDescriptor } from '../components/stage2/wordGroupLevels';

interface Stage8MagicEViewProps {
  initialLevel?: Stage8RoadmapLevelNumber;
  onNavigate: (route: AppRoute) => void;
}

export const Stage8MagicEView: React.FC<Stage8MagicEViewProps> = ({
  initialLevel = 1,
  onNavigate,
}) => {
  const {
    activeProfile,
    settings,
    triggerLevelCelebration,
    completeStage8Activity,
    recordStage8TraceCase,
    recordStage8WordCompleted,
    recordStage8PracticeQuestion,
    completeStage8PracticeActivity,
    recordStage8PictureQuestion,
    completeStage8PictureRecognition,
    recordStage8WeakWord,
    completeStage8LevelFlag,
  } = useApp();

  const s8 = activeProfile?.stage8Progress;
  const unlockAll = settings.unlockAllMode;

  const [activeLevel, setActiveLevel] = useState<Stage8RoadmapLevelNumber>(initialLevel);
  const [selectedGrapheme, setSelectedGrapheme] = useState<Stage8PatternId>(() => {
    const idx = getResumeTracingIndex(STAGE8_ORDER, (id) =>
      Boolean(s8?.graphemes?.[id as Stage8PatternId]?.drawCompleted)
    );
    return STAGE8_ORDER[idx] ?? 'sh';
  });
  const [pairIdx, setPairIdx] = useState<0 | 1>(0);
  const [tracingDoneScreen, setTracingDoneScreen] = useState(false);

  useEffect(() => {
    setActiveLevel(initialLevel);
    setTracingDoneScreen(false);
    if (initialLevel === 2) {
      const idx = getResumeTracingIndex(STAGE8_ORDER, (id) =>
        Boolean(s8?.graphemes?.[id as Stage8PatternId]?.drawCompleted)
      );
      setSelectedGrapheme(STAGE8_ORDER[idx] ?? 'sh');
      setPairIdx(0);
    }
  }, [initialLevel]);

  // Level 1: Discover Special Sound Teams (SH, CH, TH, NG, NK, WH)
  if (activeLevel === 1) {
    const completedSounds = STAGE8_ORDER.filter((s) => Boolean(s8?.graphemes?.[s]?.meetCompleted));
    return (
      <Stage8DiscoverTeams
        completedSounds={completedSounds}
        onSoundDiscovered={(sound) => {
          completeStage8Activity(sound, 'meet');
          completeStage8Activity(sound, 'recognition', { attempts: 1, accuracy: 100 });
        }}
        onComplete={() => {
          triggerLevelCelebration({
            key: 'stage8-level1',
            stage: 8,
            level: 1,
            xpEarned: 50,
            starsEarned: 3,
          });
          setActiveLevel(2);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Levels 3–14: 6 Digraph Groups (Odd = Meet My Words, Even = Activities)
  if (activeLevel >= 3 && activeLevel <= 14) {
    const desc = getStage8WordLevelDescriptor(activeLevel);
    if (desc) {
      const { groupId, kind } = desc;
      const gProg = s8?.wordLearning?.groups?.[groupId];

      if (kind === 'blending') {
        if (groupId === 3) {
          return (
            <Stage8MeetTHLesson
              completedEntryIds={gProg?.completedEntryIds ?? []}
              onWordCompleted={(entryId, word, total) =>
                recordStage8WordCompleted(3, entryId, word, total)
              }
              onStartPractice={() => setActiveLevel(8)}
              onBackToGroups={() => onNavigate({ name: 'journey' })}
            />
          );
        }

        const groupCfg = getStage8WordGroup(groupId);
        return (
          <Stage2WordLesson
            key={`s8-meet-${groupId}`}
            groupId={groupId}
            customWords={groupCfg.words}
            badgeLabel={`Stage 8 · Level ${activeLevel} of 21 · ${groupCfg.title}`}
            completeButtonLabel={`Next: Level ${activeLevel + 1} (Activities)`}
            backButtonLabel="Roadmap"
            summaryBackLabel="Roadmap"
            completedEntryIds={gProg?.completedEntryIds ?? []}
            onWordCompleted={(entryId, word, total) =>
              recordStage8WordCompleted(groupId, entryId, word, total)
            }
            onStartPractice={() =>
              setActiveLevel((activeLevel + 1) as Stage8RoadmapLevelNumber)
            }
            onBackToGroups={() => onNavigate({ name: 'journey' })}
          />
        );
      }

      return (
        <Stage8GroupActivities
          key={`s8-act-${groupId}`}
          groupId={groupId}
          levelNumber={activeLevel}
          savedListen={gProg?.practice?.listenAndTap}
          savedMissing={gProg?.practice?.missingLetter}
          onQuestionResult={(activityId, outcome, deltaMs) => {
            recordStage8PracticeQuestion(groupId, activityId, outcome, deltaMs);
            if (outcome.retries > 0) {
              recordStage8WeakWord(outcome.targetWord);
            }
          }}
          onActivityComplete={(activityId, totalMs) =>
            completeStage8PracticeActivity(groupId, activityId, totalMs)
          }
          onLevelComplete={() => {
            if (activeLevel < 14) {
              setActiveLevel((activeLevel + 1) as Stage8RoadmapLevelNumber);
            } else {
              setActiveLevel(15);
            }
          }}
          onBack={() => onNavigate({ name: 'journey' })}
        />
      );
    }
  }

  // Level 15: Picture Recognition
  if (activeLevel === 15) {
    return (
      <Stage2PictureAssessment
        customQuestions={STAGE8_LEVEL15_PICTURE_QUESTIONS}
        savedProgress={s8?.pictureRecognition}
        onQuestionResult={(outcome, deltaMs) =>
          recordStage8PictureQuestion(outcome, deltaMs)
        }
        onComplete={(totalMs) => {
          completeStage8PictureRecognition(totalMs);
          setActiveLevel(16);
        }}
        onBackToRoadmap={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 16: Digraph Revision
  if (activeLevel === 16) {
    return (
      <Stage8DigraphRevision
        onComplete={(words) => {
          completeStage8LevelFlag(16, words);
          setActiveLevel(17);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 17: Sound Team Challenge
  if (activeLevel === 17) {
    return (
      <Stage8SoundTeamChallenge
        onWeakWord={(word) => recordStage8WeakWord(word)}
        onComplete={(words) => {
          completeStage8LevelFlag(17, words);
          setActiveLevel(18);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 18: Special Sound Team Revision
  if (activeLevel === 18) {
    return (
      <Stage8CumulativeRevision
        weakWords={s8?.weakWords ?? []}
        onComplete={(words) => {
          completeStage8LevelFlag(18, words);
          setActiveLevel(19);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 19: Listening Challenge
  if (activeLevel === 19) {
    return (
      <Stage8ListeningChallenge
        onWeakWord={(word) => recordStage8WeakWord(word)}
        onComplete={(words) => {
          completeStage8LevelFlag(19, words);
          setActiveLevel(20);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 20: Reading Challenge
  if (activeLevel === 20) {
    return (
      <Stage8ReadingChallenge
        onWeakWord={(word) => recordStage8WeakWord(word)}
        onComplete={(words) => {
          completeStage8LevelFlag(20, words);
          setActiveLevel(21);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 21: Stage 8 Mastery
  if (activeLevel === 21) {
    return (
      <Stage8MasteryAssessment
        onWeakWord={(word) => recordStage8WeakWord(word)}
        onComplete={(words) => {
          completeStage8LevelFlag(21, words);
          onNavigate({ name: 'journey' });
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 2: Trace My Sound Teams (SH/sh, CH/ch, TH/th, NG/ng, NK/nk, WH/wh)
  const baseConfig = STAGE8_GRAPHEME_CONFIGS[selectedGrapheme] ?? STAGE8_GRAPHEME_CONFIGS.sh;
  const activeLetter = baseConfig.traceLetters[pairIdx];
  const traceEntry = COMPLETE_LETTER_TRACING_DATA[activeLetter];
  const activeTraceConfig = {
    ...baseConfig,
    letter: activeLetter,
    upper: activeLetter.toUpperCase(),
    audio: baseConfig.audio,
    tracingStrokes: traceEntry.lowerForm.strokes,
    upperTracingStrokes: traceEntry.upperForm.strokes,
  };

  const soundProg = s8?.graphemes?.[baseConfig.id];
  const currentIdx = STAGE8_ORDER.indexOf(baseConfig.id);
  const nextGrapheme =
    currentIdx >= 0 && currentIdx + 1 < STAGE8_ORDER.length ? STAGE8_ORDER[currentIdx + 1] : null;
  const isDrawDone = (id: Stage8PatternId) => Boolean(s8?.graphemes?.[id]?.drawCompleted);

  if (tracingDoneScreen || isStage8LevelCompleted(2, s8)) {
    if (tracingDoneScreen) {
      return (
        <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-sm p-8 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <Trophy className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-slate-900">
              All Sound Teams Traced!
            </h2>
            <p className="text-slate-600 font-bold">
              You traced SH, CH, TH, NG, NK, and WH! Ready to meet SH words?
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
              onClick={() => {
                setTracingDoneScreen(false);
                setActiveLevel(3);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm shadow-sm"
            >
              <span>Start Level 3: Meet SH</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'journey' })}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>

        <span className="px-3.5 py-1 rounded-full bg-violet-50 text-violet-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 8 · Level 2 of 21 · Trace My Sound Teams
        </span>

        <div className="flex items-center gap-1.5">
          {STAGE8_ORDER.map((id, idx) => {
            const unlocked =
              unlockAll ||
              isTracingLetterUnlocked(STAGE8_ORDER, idx, (g) => isDrawDone(g as Stage8PatternId));
            const done = isDrawDone(id);
            const current = id === selectedGrapheme;
            const upper = STAGE8_GRAPHEME_CONFIGS[id].upper;
            return (
              <button
                key={id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  setSelectedGrapheme(id);
                  setPairIdx(0);
                }}
                className={`w-10 h-10 rounded-xl font-display font-extrabold text-sm flex items-center justify-center transition ${
                  current
                    ? 'bg-violet-600 text-white shadow-sm'
                    : done
                      ? 'bg-emerald-100 text-emerald-700'
                      : unlocked
                        ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        : 'bg-slate-50 text-slate-300 cursor-not-allowed'
                }`}
                title={upper}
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
            Sound Team {baseConfig.upper} {baseConfig.letter} (Tracing {activeLetter.toUpperCase()} {activeLetter} · Letter {pairIdx + 1}/2)
          </div>
          <div className="text-xs font-extrabold text-slate-500">
            {STAGE8_ORDER.filter(isDrawDone).length} / 6 Sound Teams Completed
          </div>
        </div>

        <SynchronisedTracingCanvas
          key={`${baseConfig.id}-${pairIdx}`}
          config={activeTraceConfig}
          alreadyCompleted={Boolean(soundProg?.drawCompleted)}
          initialUpperCompleted={false}
          initialLowerCompleted={false}
          continueLabel={
            pairIdx === 0
              ? `Next: Trace ${baseConfig.traceLetters[1].toUpperCase()} ${baseConfig.traceLetters[1]} (2/2)`
              : nextGrapheme
                ? `Next: ${STAGE8_GRAPHEME_CONFIGS[nextGrapheme].upper} ${STAGE8_GRAPHEME_CONFIGS[nextGrapheme].letter}`
                : 'Finish Tracing'
          }
          onCaseComplete={(caseType) => recordStage8TraceCase(baseConfig.id, caseType)}
          onComplete={(timeSpentMs) => {
            if (pairIdx === 0) {
              setPairIdx(1);
              return;
            }
            completeStage8Activity(baseConfig.id, 'draw', { timeSpentMs });
            if (nextGrapheme) {
              setSelectedGrapheme(nextGrapheme);
              setPairIdx(0);
            } else {
              triggerLevelCelebration({
                key: 'stage8-level2',
                stage: 8,
                level: 2,
                xpEarned: 50,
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
