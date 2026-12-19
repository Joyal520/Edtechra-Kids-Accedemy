import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, Trophy } from 'lucide-react';
import {
  isStage6LevelCompleted,
  useApp,
  type Stage6RoadmapLevelNumber,
  type Stage6VowelId,
} from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import { STAGE6_GRAPHEME_CONFIGS, STAGE6_ORDER } from '../components/stage6/stage6Config';
import { COMPLETE_LETTER_TRACING_DATA } from '../components/tracing/letterTracingData';
import {
  getResumeTracingIndex,
  isTracingLetterUnlocked,
} from '../components/tracing/tracingProgression';
import { SynchronisedTracingCanvas } from '../components/stage2/SynchronisedTracingCanvas';
import { Stage6DiscoverDoubleLetters } from '../components/stage6/Stage6DiscoverDoubleLetters';
import { Stage2WordLesson } from '../components/stage2/Stage2WordLesson';
import { getStage6WordGroup } from '../components/stage6/stage6WordGroups';
import { Stage6GroupActivities } from '../components/stage6/Stage6GroupActivities';
import { Stage2PictureAssessment } from '../components/stage2/Stage2PictureAssessment';
import { STAGE6_LEVEL15_PICTURE_QUESTIONS } from '../components/stage6/stage6PictureData';
import {
  Stage6DoubleLetterRevision,
  Stage6DoubleTroubleRevision,
  Stage6MasteryAssessment,
  Stage6SoundSpellingChallenge,
} from '../components/stage6/Stage6CumulativeLevels';
import { getStage6WordLevelDescriptor } from '../components/stage2/wordGroupLevels';

interface Stage6VowelsViewProps {
  initialLevel?: Stage6RoadmapLevelNumber;
  onNavigate: (route: AppRoute) => void;
}

export const Stage6VowelsView: React.FC<Stage6VowelsViewProps> = ({
  initialLevel = 1,
  onNavigate,
}) => {
  const {
    activeProfile,
    settings,
    triggerLevelCelebration,
    completeStage6Activity,
    recordStage6TraceCase,
    recordStage6WordCompleted,
    recordStage6PracticeQuestion,
    completeStage6PracticeActivity,
    recordStage6PictureQuestion,
    completeStage6PictureRecognition,
    recordStage6WeakWord,
    completeStage6LevelFlag,
  } = useApp();

  const s6 = activeProfile?.stage6Progress;
  const unlockAll = settings.unlockAllMode;

  const [activeLevel, setActiveLevel] = useState<Stage6RoadmapLevelNumber>(initialLevel);
  const [selectedGrapheme, setSelectedGrapheme] = useState<Stage6VowelId>(() => {
    const idx = getResumeTracingIndex(STAGE6_ORDER, (id) =>
      Boolean(s6?.graphemes?.[id as Stage6VowelId]?.drawCompleted)
    );
    return STAGE6_ORDER[idx] ?? 'ff';
  });
  const [pairIdx, setPairIdx] = useState<0 | 1>(0);
  const [tracingDoneScreen, setTracingDoneScreen] = useState(false);

  useEffect(() => {
    setActiveLevel(initialLevel);
    setTracingDoneScreen(false);
    if (initialLevel === 2) {
      const idx = getResumeTracingIndex(STAGE6_ORDER, (id) =>
        Boolean(s6?.graphemes?.[id as Stage6VowelId]?.drawCompleted)
      );
      setSelectedGrapheme(STAGE6_ORDER[idx] ?? 'ff');
      setPairIdx(0);
    }
  }, [initialLevel]);

  // Level 1: Discover Double Letters (FF, LL, SS, ZZ, CK)
  if (activeLevel === 1) {
    const completedSounds = STAGE6_ORDER.filter((s) => Boolean(s6?.graphemes?.[s]?.meetCompleted));
    return (
      <Stage6DiscoverDoubleLetters
        completedSounds={completedSounds}
        onSoundDiscovered={(sound) => {
          completeStage6Activity(sound, 'meet');
          completeStage6Activity(sound, 'recognition', { attempts: 1, accuracy: 100 });
        }}
        onComplete={() => {
          triggerLevelCelebration({
            key: 'stage6-level1',
            stage: 6,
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

  // Levels 3–12: Word Groups 1–5 (Odd = Meet My Words, Even = Activities)
  if (activeLevel >= 3 && activeLevel <= 12) {
    const desc = getStage6WordLevelDescriptor(activeLevel);
    if (desc) {
      const { groupId, kind } = desc;
      const gProg = s6?.wordLearning?.groups?.[groupId];

      if (kind === 'blending') {
        const groupCfg = getStage6WordGroup(groupId);
        return (
          <Stage2WordLesson
            key={`s6-meet-${groupId}`}
            groupId={groupId}
            customWords={groupCfg.words}
            badgeLabel={`Stage 6 · Level ${activeLevel} of 17 · ${groupCfg.title}`}
            completeButtonLabel={`Next: Level ${activeLevel + 1} (Activities)`}
            backButtonLabel="Roadmap"
            summaryBackLabel="Roadmap"
            completedEntryIds={gProg?.completedEntryIds ?? []}
            onWordCompleted={(entryId, word, total) =>
              recordStage6WordCompleted(groupId, entryId, word, total)
            }
            onStartPractice={() =>
              setActiveLevel((activeLevel + 1) as Stage6RoadmapLevelNumber)
            }
            onBackToGroups={() => onNavigate({ name: 'journey' })}
          />
        );
      }

      return (
        <Stage6GroupActivities
          key={`s6-act-${groupId}`}
          groupId={groupId}
          levelNumber={activeLevel}
          savedListen={gProg?.practice?.listenAndTap}
          savedMissing={gProg?.practice?.missingLetter}
          onQuestionResult={(activityId, outcome, deltaMs) => {
            recordStage6PracticeQuestion(groupId, activityId, outcome, deltaMs);
            if (outcome.retries > 0) {
              recordStage6WeakWord(outcome.targetWord);
            }
          }}
          onActivityComplete={(activityId, totalMs) =>
            completeStage6PracticeActivity(groupId, activityId, totalMs)
          }
          onLevelComplete={() => {
            if (activeLevel < 12) {
              setActiveLevel((activeLevel + 1) as Stage6RoadmapLevelNumber);
            } else {
              setActiveLevel(13);
            }
          }}
          onBack={() => onNavigate({ name: 'journey' })}
        />
      );
    }
  }

  // Level 13: Double Letter Revision
  if (activeLevel === 13) {
    return (
      <Stage6DoubleLetterRevision
        weakWords={s6?.weakWords ?? []}
        onComplete={(words) => {
          completeStage6LevelFlag(13, words);
          setActiveLevel(14);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 14: Sound and Spelling Challenge
  if (activeLevel === 14) {
    return (
      <Stage6SoundSpellingChallenge
        onWeakWord={(word) => recordStage6WeakWord(word)}
        onComplete={(words) => {
          completeStage6LevelFlag(14, words);
          setActiveLevel(15);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 15: Picture Recognition (PUFF, BELL, KISS, DUCK, SOCK)
  if (activeLevel === 15) {
    return (
      <Stage2PictureAssessment
        customQuestions={STAGE6_LEVEL15_PICTURE_QUESTIONS}
        savedProgress={s6?.pictureRecognition}
        onQuestionResult={(outcome, deltaMs) =>
          recordStage6PictureQuestion(outcome, deltaMs)
        }
        onComplete={(totalMs) => {
          completeStage6PictureRecognition(totalMs);
          setActiveLevel(16);
        }}
        onBackToRoadmap={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 16: Double Trouble Revision
  if (activeLevel === 16) {
    return (
      <Stage6DoubleTroubleRevision
        weakWords={s6?.weakWords ?? []}
        onComplete={(words) => {
          completeStage6LevelFlag(16, words);
          setActiveLevel(17);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 17: Stage 6 Mastery
  if (activeLevel === 17) {
    return (
      <Stage6MasteryAssessment
        onWeakWord={(word) => recordStage6WeakWord(word)}
        onComplete={() => {
          completeStage6LevelFlag(17);
          triggerLevelCelebration({
            key: 'stage6-level17',
            stage: 6,
            level: 17,
            xpEarned: 60,
            starsEarned: 3,
          });
          onNavigate({ name: 'journey' });
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 2: Trace My Double Letters (FF/ff, LL/ll, SS/ss, ZZ/zz, CK/ck)
  const baseConfig = STAGE6_GRAPHEME_CONFIGS[selectedGrapheme] ?? STAGE6_GRAPHEME_CONFIGS.ff;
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

  const soundProg = s6?.graphemes?.[baseConfig.id];
  const currentIdx = STAGE6_ORDER.indexOf(baseConfig.id);
  const nextGrapheme =
    currentIdx >= 0 && currentIdx + 1 < STAGE6_ORDER.length ? STAGE6_ORDER[currentIdx + 1] : null;
  const isDrawDone = (id: Stage6VowelId) => Boolean(s6?.graphemes?.[id]?.drawCompleted);

  if (tracingDoneScreen || isStage6LevelCompleted(2, s6)) {
    if (tracingDoneScreen) {
      return (
        <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-sm p-8 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <Trophy className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-slate-900">
              All Double Letters Traced!
            </h2>
            <p className="text-slate-600 font-bold">
              You traced FF, LL, SS, ZZ, and CK! Ready to meet FF words?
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
              <span>Start Level 3: Meet FF</span>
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

        <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 6 · Level 2 of 17 · Trace My Double Letters
        </span>

        <div className="flex items-center gap-1.5">
          {STAGE6_ORDER.map((id, idx) => {
            const unlocked =
              unlockAll ||
              isTracingLetterUnlocked(STAGE6_ORDER, idx, (g) => isDrawDone(g as Stage6VowelId));
            const done = isDrawDone(id);
            const current = id === selectedGrapheme;
            const upper = STAGE6_GRAPHEME_CONFIGS[id].upper;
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
                    ? 'bg-sky-600 text-white shadow-sm'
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
            Grapheme {baseConfig.upper} {baseConfig.letter} (Tracing {activeLetter.toUpperCase()} {activeLetter} · Letter {pairIdx + 1}/2)
          </div>
          <div className="text-xs font-extrabold text-slate-500">
            {STAGE6_ORDER.filter(isDrawDone).length} / 5 Graphemes Completed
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
                  ? `Next: ${STAGE6_GRAPHEME_CONFIGS[nextGrapheme].upper} ${STAGE6_GRAPHEME_CONFIGS[nextGrapheme].letter}`
                  : 'Finish Tracing'
          }
          onCaseComplete={(caseType) => recordStage6TraceCase(baseConfig.id, caseType)}
          onComplete={(timeSpentMs) => {
            if (pairIdx === 0) {
              setPairIdx(1);
              return;
            }
            completeStage6Activity(baseConfig.id, 'draw', { timeSpentMs });
            if (nextGrapheme) {
              setSelectedGrapheme(nextGrapheme);
              setPairIdx(0);
            } else {
              triggerLevelCelebration({
                key: 'stage6-level2',
                stage: 6,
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
