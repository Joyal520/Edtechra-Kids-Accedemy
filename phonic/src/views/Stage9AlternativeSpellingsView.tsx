import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, Trophy } from 'lucide-react';
import {
  isStage9LevelCompleted,
  useApp,
  type Stage9GraphemeId,
  type Stage9RoadmapLevelNumber,
} from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import { STAGE9_GRAPHEME_CONFIGS, STAGE9_ORDER } from '../components/stage9/stage9Config';
import { COMPLETE_LETTER_TRACING_DATA } from '../components/tracing/letterTracingData';
import {
  getResumeTracingIndex,
  isTracingLetterUnlocked,
} from '../components/tracing/tracingProgression';
import { SynchronisedTracingCanvas } from '../components/stage2/SynchronisedTracingCanvas';
import { Stage9DiscoverVowelTeams } from '../components/stage9/Stage9DiscoverVowelTeams';
import { Stage2WordLesson } from '../components/stage2/Stage2WordLesson';
import { getStage9WordGroup } from '../components/stage9/stage9WordGroups';
import { Stage9GroupActivities } from '../components/stage9/Stage9GroupActivities';
import { Stage2PictureAssessment } from '../components/stage2/Stage2PictureAssessment';
import { STAGE9_LEVEL15_PICTURE_QUESTIONS } from '../components/stage9/stage9PictureData';
import {
  Stage9MasteryAssessment,
  Stage9MixedChallenge,
  Stage9OOComparisonChallenge,
  Stage9VowelTeamRevision,
} from '../components/stage9/Stage9CumulativeLevels';
import { getStage9WordLevelDescriptor } from '../components/stage2/wordGroupLevels';

interface Stage9AlternativeSpellingsViewProps {
  initialLevel?: Stage9RoadmapLevelNumber;
  onNavigate: (route: AppRoute) => void;
}

export const Stage9AlternativeSpellingsView: React.FC<
  Stage9AlternativeSpellingsViewProps
> = ({ initialLevel = 1, onNavigate }) => {
  const {
    activeProfile,
    settings,
    triggerLevelCelebration,
    completeStage9Activity,
    recordStage9TraceCase,
    recordStage9WordCompleted,
    recordStage9PracticeQuestion,
    completeStage9PracticeActivity,
    recordStage9PictureQuestion,
    completeStage9PictureRecognition,
    recordStage9WeakWord,
    completeStage9LevelFlag,
  } = useApp();

  const s9 = activeProfile?.stage9Progress;
  const unlockAll = settings.unlockAllMode;

  const [activeLevel, setActiveLevel] = useState<Stage9RoadmapLevelNumber>(initialLevel);
  const [selectedGrapheme, setSelectedGrapheme] = useState<Stage9GraphemeId>(() => {
    const idx = getResumeTracingIndex(STAGE9_ORDER, (id) =>
      Boolean(s9?.graphemes?.[id as Stage9GraphemeId]?.drawCompleted)
    );
    return STAGE9_ORDER[idx] ?? 'ai';
  });
  const [partIdx, setPartIdx] = useState<number>(0);
  const [tracingDoneScreen, setTracingDoneScreen] = useState(false);

  useEffect(() => {
    setActiveLevel(initialLevel);
    setTracingDoneScreen(false);
    if (initialLevel === 2) {
      const idx = getResumeTracingIndex(STAGE9_ORDER, (id) =>
        Boolean(s9?.graphemes?.[id as Stage9GraphemeId]?.drawCompleted)
      );
      setSelectedGrapheme(STAGE9_ORDER[idx] ?? 'ai');
      setPartIdx(0);
    }
  }, [initialLevel]);

  // Level 1: Discover Vowel Teams (AI, EE, IGH, OA, OO)
  if (activeLevel === 1) {
    const completedSounds = STAGE9_ORDER.filter((s) => Boolean(s9?.graphemes?.[s]?.meetCompleted));
    return (
      <Stage9DiscoverVowelTeams
        completedSounds={completedSounds}
        onSoundDiscovered={(sound) => {
          completeStage9Activity(sound, 'meet');
          completeStage9Activity(sound, 'recognition', { attempts: 1, accuracy: 100 });
        }}
        onComplete={() => {
          triggerLevelCelebration({
            key: 'stage9-level1',
            stage: 9,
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

  // Levels 3–14: 6 Vowel-Team Groups (Odd = Meet My Words, Even = Activities)
  if (activeLevel >= 3 && activeLevel <= 14) {
    const desc = getStage9WordLevelDescriptor(activeLevel);
    if (desc) {
      const { groupId, kind } = desc;
      const gProg = s9?.wordLearning?.groups?.[groupId];

      if (kind === 'blending') {
        const groupCfg = getStage9WordGroup(groupId);
        return (
          <Stage2WordLesson
            key={`s9-meet-${groupId}`}
            groupId={groupId}
            customWords={groupCfg.words}
            badgeLabel={`Stage 9 · Level ${activeLevel} of 19 · ${groupCfg.title}`}
            completeButtonLabel={`Next: Level ${activeLevel + 1} (Activities)`}
            backButtonLabel="Roadmap"
            summaryBackLabel="Roadmap"
            completedEntryIds={gProg?.completedEntryIds ?? []}
            onWordCompleted={(entryId, word, total) =>
              recordStage9WordCompleted(groupId, entryId, word, total)
            }
            onStartPractice={() =>
              setActiveLevel((activeLevel + 1) as Stage9RoadmapLevelNumber)
            }
            onBackToGroups={() => onNavigate({ name: 'journey' })}
          />
        );
      }

      return (
        <Stage9GroupActivities
          key={`s9-act-${groupId}`}
          groupId={groupId}
          levelNumber={activeLevel}
          savedListen={gProg?.practice?.listenAndTap}
          savedMissing={gProg?.practice?.missingLetter}
          onQuestionResult={(activityId, outcome, deltaMs) => {
            recordStage9PracticeQuestion(groupId, activityId, outcome, deltaMs);
            if (outcome.retries > 0) recordStage9WeakWord(outcome.targetWord);
          }}
          onActivityComplete={(activityId, totalMs) =>
            completeStage9PracticeActivity(groupId, activityId, totalMs)
          }
          onLevelComplete={() => {
            if (activeLevel < 14) {
              setActiveLevel((activeLevel + 1) as Stage9RoadmapLevelNumber);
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
        customQuestions={STAGE9_LEVEL15_PICTURE_QUESTIONS}
        savedProgress={s9?.pictureRecognition}
        onQuestionResult={(outcome, deltaMs) => recordStage9PictureQuestion(outcome, deltaMs)}
        onComplete={(totalMs) => {
          completeStage9PictureRecognition(totalMs);
          setActiveLevel(16);
        }}
        onBackToRoadmap={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 16: Vowel Team Revision
  if (activeLevel === 16) {
    return (
      <Stage9VowelTeamRevision
        onComplete={(words) => {
          completeStage9LevelFlag(16, words);
          setActiveLevel(17);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 17: Long and Short OO Challenge
  if (activeLevel === 17) {
    return (
      <Stage9OOComparisonChallenge
        onWeakWord={(word) => recordStage9WeakWord(word)}
        onComplete={(words) => {
          completeStage9LevelFlag(17, words);
          setActiveLevel(18);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 18: Reading and Listening Challenge
  if (activeLevel === 18) {
    return (
      <Stage9MixedChallenge
        onWeakWord={(word) => recordStage9WeakWord(word)}
        onComplete={(words) => {
          completeStage9LevelFlag(18, words);
          setActiveLevel(19);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 19: Stage 9 Mastery
  if (activeLevel === 19) {
    return (
      <Stage9MasteryAssessment
        onWeakWord={(word) => recordStage9WeakWord(word)}
        onComplete={(words) => {
          completeStage9LevelFlag(19, words);
          onNavigate({ name: 'journey' });
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 2: Trace My Vowel Teams (AI/ai, EE/ee, IGH/igh, OA/oa, OO/oo)
  const baseConfig = STAGE9_GRAPHEME_CONFIGS[selectedGrapheme] ?? STAGE9_GRAPHEME_CONFIGS.ai;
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

  const soundProg = s9?.graphemes?.[baseConfig.id];
  const currentIdx = STAGE9_ORDER.indexOf(baseConfig.id);
  const nextGrapheme =
    currentIdx >= 0 && currentIdx + 1 < STAGE9_ORDER.length ? STAGE9_ORDER[currentIdx + 1] : null;
  const isDrawDone = (id: Stage9GraphemeId) => Boolean(s9?.graphemes?.[id]?.drawCompleted);

  if (tracingDoneScreen || isStage9LevelCompleted(2, s9)) {
    if (tracingDoneScreen) {
      return (
        <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-sm p-8 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <Trophy className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-slate-900">
              All Vowel Teams Traced!
            </h2>
            <p className="text-slate-600 font-bold">
              You traced AI, EE, IGH, OA, and OO! Ready for Level 3: Meet AI?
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
              <span>Start Level 3: Meet AI</span>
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

        <span className="px-3.5 py-1 rounded-full bg-teal-50 text-teal-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 9 · Level 2 of 19 · Trace My Vowel Teams
        </span>

        <div className="flex items-center gap-1.5">
          {STAGE9_ORDER.map((id, idx) => {
            const unlocked =
              unlockAll ||
              isTracingLetterUnlocked(STAGE9_ORDER, idx, (g) => isDrawDone(g as Stage9GraphemeId));
            const done = isDrawDone(id);
            const current = id === selectedGrapheme;
            const upper = STAGE9_GRAPHEME_CONFIGS[id].upper;
            return (
              <button
                key={id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  setSelectedGrapheme(id);
                  setPartIdx(0);
                }}
                className={`px-2.5 h-10 rounded-xl font-display font-extrabold text-sm flex items-center justify-center transition ${
                  current
                    ? 'bg-teal-600 text-white shadow-sm'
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
            Vowel Team {baseConfig.upper} {baseConfig.letter} (Tracing {activeLetter.toUpperCase()} {activeLetter} · Letter {partIdx + 1}/{baseConfig.traceLetters.length})
          </div>
          <div className="text-xs font-extrabold text-slate-500">
            {STAGE9_ORDER.filter(isDrawDone).length} / 5 Vowel Teams Completed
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
                ? `Next: ${STAGE9_GRAPHEME_CONFIGS[nextGrapheme].upper} ${STAGE9_GRAPHEME_CONFIGS[nextGrapheme].letter}`
                : 'Finish Tracing'
          }
          onCaseComplete={(caseType) => recordStage9TraceCase(baseConfig.id, caseType)}
          onComplete={(timeSpentMs) => {
            if (partIdx + 1 < baseConfig.traceLetters.length) {
              setPartIdx((p) => p + 1);
              return;
            }
            completeStage9Activity(baseConfig.id, 'draw', { timeSpentMs });
            if (nextGrapheme) {
              setSelectedGrapheme(nextGrapheme);
              setPartIdx(0);
            } else {
              triggerLevelCelebration({
                key: 'stage9-level2',
                stage: 9,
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
