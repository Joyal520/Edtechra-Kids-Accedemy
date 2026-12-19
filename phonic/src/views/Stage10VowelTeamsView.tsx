import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, Trophy } from 'lucide-react';
import {
  isStage10LevelCompleted,
  useApp,
  type Stage10GraphemeId,
  type Stage10RoadmapLevelNumber,
} from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import { STAGE10_GRAPHEME_CONFIGS, STAGE10_ORDER } from '../components/stage10/stage10Config';
import { COMPLETE_LETTER_TRACING_DATA } from '../components/tracing/letterTracingData';
import {
  getResumeTracingIndex,
  isTracingLetterUnlocked,
} from '../components/tracing/tracingProgression';
import { SynchronisedTracingCanvas } from '../components/stage2/SynchronisedTracingCanvas';
import { Stage10DiscoverPatterns } from '../components/stage10/Stage10DiscoverPatterns';
import { Stage2WordLesson } from '../components/stage2/Stage2WordLesson';
import { getStage10WordGroup } from '../components/stage10/stage10WordGroups';
import { Stage10GroupActivities } from '../components/stage10/Stage10GroupActivities';
import { Stage2PictureAssessment } from '../components/stage2/Stage2PictureAssessment';
import { STAGE10_LEVEL21_PICTURE_QUESTIONS } from '../components/stage10/stage10PictureData';
import {
  Stage10DiphthongChallenge,
  Stage10MasteryAssessment,
  Stage10RControlledRevision,
  Stage10VowelPatternRevision,
} from '../components/stage10/Stage10CumulativeLevels';
import { getStage10WordLevelDescriptor } from '../components/stage2/wordGroupLevels';

interface Stage10VowelTeamsViewProps {
  initialLevel?: Stage10RoadmapLevelNumber;
  onNavigate: (route: AppRoute) => void;
}

export const Stage10VowelTeamsView: React.FC<Stage10VowelTeamsViewProps> = ({
  initialLevel = 1,
  onNavigate,
}) => {
  const {
    activeProfile,
    settings,
    triggerLevelCelebration,
    completeStage10Activity,
    recordStage10TraceCase,
    recordStage10WordCompleted,
    recordStage10PracticeQuestion,
    completeStage10PracticeActivity,
    recordStage10PictureQuestion,
    completeStage10PictureRecognition,
    recordStage10WeakWord,
    completeStage10LevelFlag,
  } = useApp();

  const s10 = activeProfile?.stage10Progress;
  const unlockAll = settings.unlockAllMode;

  const [activeLevel, setActiveLevel] = useState<Stage10RoadmapLevelNumber>(initialLevel);
  const [selectedGrapheme, setSelectedGrapheme] = useState<Stage10GraphemeId>(() => {
    const idx = getResumeTracingIndex(STAGE10_ORDER, (id) =>
      Boolean(s10?.graphemes?.[id as Stage10GraphemeId]?.drawCompleted)
    );
    return STAGE10_ORDER[idx] ?? 'ar';
  });
  const [partIdx, setPartIdx] = useState<number>(0);
  const [tracingDoneScreen, setTracingDoneScreen] = useState(false);

  useEffect(() => {
    setActiveLevel(initialLevel);
    setTracingDoneScreen(false);
    if (initialLevel === 2) {
      const idx = getResumeTracingIndex(STAGE10_ORDER, (id) =>
        Boolean(s10?.graphemes?.[id as Stage10GraphemeId]?.drawCompleted)
      );
      setSelectedGrapheme(STAGE10_ORDER[idx] ?? 'ar');
      setPartIdx(0);
    }
  }, [initialLevel]);

  // Level 1: Discover New Vowel Patterns
  if (activeLevel === 1) {
    const completedSounds = STAGE10_ORDER.filter((s) => Boolean(s10?.graphemes?.[s]?.meetCompleted));
    return (
      <Stage10DiscoverPatterns
        completedSounds={completedSounds}
        onSoundDiscovered={(sound) => {
          completeStage10Activity(sound, 'meet');
          completeStage10Activity(sound, 'recognition', { attempts: 1, accuracy: 100 });
        }}
        onComplete={() => {
          triggerLevelCelebration({
            key: 'stage10-level1',
            stage: 10,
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

  // Levels 3–20: 9 Pattern Groups across Units 10A–10E
  if (activeLevel >= 3 && activeLevel <= 20) {
    const desc = getStage10WordLevelDescriptor(activeLevel);
    if (desc) {
      const { groupId, kind } = desc;
      const gProg = s10?.wordLearning?.groups?.[groupId];

      if (kind === 'blending') {
        const groupCfg = getStage10WordGroup(groupId);
        return (
          <Stage2WordLesson
            key={`s10-meet-${groupId}`}
            groupId={groupId}
            customWords={groupCfg.words}
            badgeLabel={`Stage 10 · Level ${activeLevel} of 25 · ${groupCfg.title}`}
            completeButtonLabel={`Next: Level ${activeLevel + 1} (Activities)`}
            backButtonLabel="Roadmap"
            summaryBackLabel="Roadmap"
            completedEntryIds={gProg?.completedEntryIds ?? []}
            onWordCompleted={(entryId, word, total) =>
              recordStage10WordCompleted(groupId, entryId, word, total)
            }
            onStartPractice={() =>
              setActiveLevel((activeLevel + 1) as Stage10RoadmapLevelNumber)
            }
            onBackToGroups={() => onNavigate({ name: 'journey' })}
          />
        );
      }

      return (
        <Stage10GroupActivities
          key={`s10-act-${groupId}`}
          groupId={groupId}
          levelNumber={activeLevel}
          savedListen={gProg?.practice?.listenAndTap}
          savedMissing={gProg?.practice?.missingLetter}
          onQuestionResult={(activityId, outcome, deltaMs) => {
            recordStage10PracticeQuestion(groupId, activityId, outcome, deltaMs);
            if (outcome.retries > 0) recordStage10WeakWord(outcome.targetWord);
          }}
          onActivityComplete={(activityId, totalMs) =>
            completeStage10PracticeActivity(groupId, activityId, totalMs)
          }
          onLevelComplete={() => {
            if (activeLevel < 20) {
              setActiveLevel((activeLevel + 1) as Stage10RoadmapLevelNumber);
            } else {
              setActiveLevel(21);
            }
          }}
          onBack={() => onNavigate({ name: 'journey' })}
        />
      );
    }
  }

  // Level 21: Picture Recognition
  if (activeLevel === 21) {
    return (
      <Stage2PictureAssessment
        customQuestions={STAGE10_LEVEL21_PICTURE_QUESTIONS}
        savedProgress={s10?.pictureRecognition}
        onQuestionResult={(outcome, deltaMs) => recordStage10PictureQuestion(outcome, deltaMs)}
        onComplete={(totalMs) => {
          completeStage10PictureRecognition(totalMs);
          setActiveLevel(22);
        }}
        onBackToRoadmap={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 22: R-Controlled Revision
  if (activeLevel === 22) {
    return (
      <Stage10RControlledRevision
        onWeakWord={(word) => recordStage10WeakWord(word)}
        onComplete={(words) => {
          completeStage10LevelFlag(22, words);
          setActiveLevel(23);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 23: Diphthong Challenge
  if (activeLevel === 23) {
    return (
      <Stage10DiphthongChallenge
        onWeakWord={(word) => recordStage10WeakWord(word)}
        onComplete={(words) => {
          completeStage10LevelFlag(23, words);
          setActiveLevel(24);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 24: Vowel Pattern Revision
  if (activeLevel === 24) {
    return (
      <Stage10VowelPatternRevision
        onWeakWord={(word) => recordStage10WeakWord(word)}
        onComplete={(words) => {
          completeStage10LevelFlag(24, words);
          setActiveLevel(25);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 25: Stage 10 Mastery (18 Questions)
  if (activeLevel === 25) {
    return (
      <Stage10MasteryAssessment
        onWeakWord={(word) => recordStage10WeakWord(word)}
        onComplete={(words) => {
          completeStage10LevelFlag(25, words);
          onNavigate({ name: 'journey' });
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 2: Trace My Vowel Patterns
  const baseConfig = STAGE10_GRAPHEME_CONFIGS[selectedGrapheme] ?? STAGE10_GRAPHEME_CONFIGS.ar;
  const activeLetter = baseConfig.traceLetters[partIdx] ?? baseConfig.traceLetters[0];
  const traceEntry = COMPLETE_LETTER_TRACING_DATA[activeLetter];
  const activeTraceConfig = {
    ...baseConfig,
    letter: activeLetter,
    upper: activeLetter.toUpperCase(),
    audio: baseConfig.audio,
    tracingStrokes: traceEntry.lowerForm.strokes,
    upperTracingStrokes: traceEntry.upperForm.strokes,
  };

  const soundProg = s10?.graphemes?.[baseConfig.id];
  const currentIdx = STAGE10_ORDER.indexOf(baseConfig.id);
  const nextGrapheme =
    currentIdx >= 0 && currentIdx + 1 < STAGE10_ORDER.length ? STAGE10_ORDER[currentIdx + 1] : null;
  const isDrawDone = (id: Stage10GraphemeId) => Boolean(s10?.graphemes?.[id]?.drawCompleted);

  if (tracingDoneScreen || isStage10LevelCompleted(2, s10)) {
    if (tracingDoneScreen) {
      return (
        <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-sm p-8 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <Trophy className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-slate-900">
              All Vowel Patterns Traced!
            </h2>
            <p className="text-slate-600 font-bold">
              You traced AR, OR, UR, ER, OW, OI, EAR, AIR, and URE! Ready for Unit 10A?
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
              <span>Start Level 3: Meet AR</span>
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

        <span className="px-3.5 py-1 rounded-full bg-rose-50 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 10 · Level 2 of 25 · Trace My Vowel Patterns
        </span>

        <div className="flex flex-wrap items-center gap-1">
          {STAGE10_ORDER.map((id, idx) => {
            const unlocked =
              unlockAll ||
              isTracingLetterUnlocked(STAGE10_ORDER, idx, (g) => isDrawDone(g as Stage10GraphemeId));
            const done = isDrawDone(id);
            const current = id === selectedGrapheme;
            const upper = STAGE10_GRAPHEME_CONFIGS[id].upper;
            return (
              <button
                key={id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  setSelectedGrapheme(id);
                  setPartIdx(0);
                }}
                className={`px-2 h-9 rounded-xl font-display font-extrabold text-xs flex items-center justify-center transition ${
                  current
                    ? 'bg-rose-600 text-white shadow-sm'
                    : done
                      ? 'bg-emerald-100 text-emerald-700'
                      : unlocked
                        ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        : 'bg-slate-50 text-slate-300 cursor-not-allowed'
                }`}
                title={upper}
              >
                {done && !current ? (
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                ) : !unlocked ? (
                  <Lock className="w-3 h-3" />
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
            Pattern {baseConfig.upper} {baseConfig.letter} (Tracing {activeLetter.toUpperCase()} {activeLetter} · Letter {partIdx + 1}/{baseConfig.traceLetters.length})
          </div>
          <div className="text-xs font-extrabold text-slate-500">
            {STAGE10_ORDER.filter(isDrawDone).length} / 9 Patterns Completed
          </div>
        </div>

        <SynchronisedTracingCanvas
          key={`${baseConfig.id}-${partIdx}`}
          config={activeTraceConfig}
          alreadyCompleted={Boolean(soundProg?.drawCompleted)}
          initialUpperCompleted={false}
          initialLowerCompleted={false}
          continueLabel={
            partIdx + 1 < baseConfig.traceLetters.length
              ? `Next: Trace ${baseConfig.traceLetters[partIdx + 1].toUpperCase()} ${baseConfig.traceLetters[partIdx + 1]} (${partIdx + 2}/${baseConfig.traceLetters.length})`
              : nextGrapheme
                ? `Next: ${STAGE10_GRAPHEME_CONFIGS[nextGrapheme].upper} ${STAGE10_GRAPHEME_CONFIGS[nextGrapheme].letter}`
                : 'Finish Tracing'
          }
          onCaseComplete={(caseType) => recordStage10TraceCase(baseConfig.id, caseType)}
          onComplete={(timeSpentMs) => {
            if (partIdx + 1 < baseConfig.traceLetters.length) {
              setPartIdx((p) => p + 1);
              return;
            }
            completeStage10Activity(baseConfig.id, 'draw', { timeSpentMs });
            if (nextGrapheme) {
              setSelectedGrapheme(nextGrapheme);
              setPartIdx(0);
            } else {
              triggerLevelCelebration({
                key: 'stage10-level2',
                stage: 10,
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
