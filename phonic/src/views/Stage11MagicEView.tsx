import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, Trophy } from 'lucide-react';
import {
  isStage11LevelCompleted,
  useApp,
  type Stage11RoadmapLevelNumber,
} from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import {
  STAGE11_SPLIT_DIGRAPHS,
  STAGE11_TRACING_ORDER,
} from '../components/stage11/stage11Config';
import { COMPLETE_LETTER_TRACING_DATA } from '../components/tracing/letterTracingData';
import {
  getResumeTracingIndex,
  isTracingLetterUnlocked,
} from '../components/tracing/tracingProgression';
import { SynchronisedTracingCanvas } from '../components/stage2/SynchronisedTracingCanvas';
import {
  Stage11DiscoverMagicE,
  Stage11MeetSplitDigraphs,
} from '../components/stage11/Stage11DiscoverMagicE';
import { Stage2WordLesson } from '../components/stage2/Stage2WordLesson';
import {
  getStage11WordGroup,
  STAGE11_SPECIAL_WORD_NOTES,
} from '../components/stage11/stage11WordGroups';
import { Stage11GroupActivities } from '../components/stage11/Stage11GroupActivities';
import { Stage2PictureAssessment } from '../components/stage2/Stage2PictureAssessment';
import { buildStage11PictureSessionQuestions } from '../components/stage11/stage11PictureData';
import {
  Stage11ContrastChallenge,
  Stage11MagicERevision,
  Stage11MasteryAssessment,
} from '../components/stage11/Stage11CumulativeLevels';
import { getStage11WordLevelDescriptor } from '../components/stage2/wordGroupLevels';

interface Stage11MagicEViewProps {
  initialLevel?: Stage11RoadmapLevelNumber;
  onNavigate: (route: AppRoute) => void;
}

export const Stage11MagicEView: React.FC<Stage11MagicEViewProps> = ({
  initialLevel = 1,
  onNavigate,
}) => {
  const {
    activeProfile,
    settings,
    triggerLevelCelebration,
    recordStage11ContrastPairExplored,
    recordStage11SplitDigraphExplored,
    recordStage11TraceCase,
    recordStage11WordCompleted,
    recordStage11PracticeQuestion,
    completeStage11PracticeActivity,
    recordStage11PictureQuestion,
    completeStage11PictureRecognition,
    recordStage11WeakWord,
    completeStage11LevelFlag,
  } = useApp();

  const s11 = activeProfile?.stage11Progress;
  const unlockAll = settings.unlockAllMode;

  const [activeLevel, setActiveLevel] = useState<Stage11RoadmapLevelNumber>(initialLevel);
  const [selectedDigraphId, setSelectedDigraphId] = useState<string>(() => {
    const idx = getResumeTracingIndex(STAGE11_TRACING_ORDER, (id) =>
      Boolean(s11?.tracing?.[id]?.drawCompleted)
    );
    return STAGE11_TRACING_ORDER[idx] ?? 'A-E';
  });
  const [partIdx, setPartIdx] = useState<0 | 1>(0);
  const [tracingDoneScreen, setTracingDoneScreen] = useState(false);

  const pictureQuestions = useMemo(() => buildStage11PictureSessionQuestions(), []);

  useEffect(() => {
    setActiveLevel(initialLevel);
  }, [initialLevel]);

  // Level 1: Discover Magic E
  if (activeLevel === 1) {
    return (
      <Stage11DiscoverMagicE
        completedPairs={s11?.exploredContrastPairs ?? []}
        onPairExplored={(pairId) => recordStage11ContrastPairExplored(pairId)}
        onComplete={() => {
          completeStage11LevelFlag(1, []);
          setActiveLevel(2);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 2: Meet the Split Digraphs
  if (activeLevel === 2) {
    return (
      <Stage11MeetSplitDigraphs
        exploredDigraphs={s11?.exploredSplitDigraphs ?? []}
        onDigraphExplored={(id) => recordStage11SplitDigraphExplored(id)}
        onComplete={() => {
          completeStage11LevelFlag(2, []);
          setActiveLevel(3);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Levels 4–17: 7 Word Groups (Meet My Words + Group Activities)
  const wordDescriptor = getStage11WordLevelDescriptor(activeLevel);
  if (wordDescriptor) {
    const groupId = wordDescriptor.groupId;
    const group = getStage11WordGroup(groupId);
    const groupProg = s11?.wordLearning?.groups?.[groupId];

    if (wordDescriptor.kind === 'blending') {
      return (
        <Stage2WordLesson
          key={`s11-lesson-${groupId}`}
          groupId={groupId}
          customWords={group.words}
          badgeLabel={`Stage 11 · ${group.grapheme}`}
          specialWordNotes={STAGE11_SPECIAL_WORD_NOTES}
          completeButtonLabel="Start Group Activities"
          backButtonLabel="Roadmap"
          summaryBackLabel="Back to Roadmap"
          completedEntryIds={groupProg?.completedEntryIds ?? []}
          onWordCompleted={(entryId, word, total) =>
            recordStage11WordCompleted(groupId, entryId, word, total)
          }
          onStartPractice={() =>
            setActiveLevel((activeLevel + 1) as Stage11RoadmapLevelNumber)
          }
          onBackToGroups={() => onNavigate({ name: 'journey' })}
        />
      );
    }

    return (
      <Stage11GroupActivities
        key={`s11-act-${groupId}`}
        groupId={groupId}
        levelNumber={activeLevel}
        savedListen={groupProg?.practice?.listenAndTap}
        savedMissing={groupProg?.practice?.missingLetter}
        onQuestionResult={(actId, outcome, deltaMs) =>
          recordStage11PracticeQuestion(groupId, actId, outcome, deltaMs)
        }
        onActivityComplete={(actId, totalMs) =>
          completeStage11PracticeActivity(groupId, actId, totalMs)
        }
        onLevelComplete={() => {
          triggerLevelCelebration({
            key: `stage11-level${activeLevel}`,
            stage: 11,
            level: activeLevel,
            xpEarned: 50,
            starsEarned: 3,
          });
          setActiveLevel((activeLevel + 1) as Stage11RoadmapLevelNumber);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 18: Magic E Contrast Challenge
  if (activeLevel === 18) {
    return (
      <Stage11ContrastChallenge
        onWeakWord={(word) => recordStage11WeakWord(word)}
        onComplete={(words) => {
          completeStage11LevelFlag(18, words);
          setActiveLevel(19);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 19: Picture Recognition
  if (activeLevel === 19) {
    return (
      <Stage2PictureAssessment
        customQuestions={pictureQuestions}
        savedProgress={s11?.pictureRecognition}
        onQuestionResult={(outcome, deltaMs) =>
          recordStage11PictureQuestion(outcome, deltaMs)
        }
        onComplete={(totalMs) => {
          completeStage11PictureRecognition(totalMs);
          triggerLevelCelebration({
            key: 'stage11-level19',
            stage: 11,
            level: 19,
            xpEarned: 50,
            starsEarned: 3,
          });
          setActiveLevel(20);
        }}
        onBackToRoadmap={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 20: Magic E Revision
  if (activeLevel === 20) {
    return (
      <Stage11MagicERevision
        onWeakWord={(word) => recordStage11WeakWord(word)}
        onComplete={(words) => {
          completeStage11LevelFlag(20, words);
          setActiveLevel(21);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 21: Stage 11 Mastery
  if (activeLevel === 21) {
    return (
      <Stage11MasteryAssessment
        onWeakWord={(word) => recordStage11WeakWord(word)}
        onComplete={(words) => {
          completeStage11LevelFlag(21, words);
          onNavigate({ name: 'journey' });
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 3: Trace My Magic E Patterns (A-E, E-E, I-E, O-E, U-E)
  const baseCfg =
    STAGE11_SPLIT_DIGRAPHS.find((d) => d.id === selectedDigraphId) ??
    STAGE11_SPLIT_DIGRAPHS[0];
  const traceLetters: [string, string] = [baseCfg.id[0].toLowerCase(), 'e'];
  const activeLetter = traceLetters[partIdx] ?? traceLetters[0];
  const traceEntry = COMPLETE_LETTER_TRACING_DATA[activeLetter];
  const activeTraceConfig = {
    id: baseCfg.id,
    letter: activeLetter,
    upper: activeLetter.toUpperCase(),
    sound: baseCfg.soundLabel,
    keyword: baseCfg.exampleWord,
    color: baseCfg.color,
    bgClass: baseCfg.bgClass,
    borderClass: baseCfg.borderClass,
    audio: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/pure-phonemes/${baseCfg.soundKey}.mp3`,
    tracingStrokes: traceEntry.lowerForm.strokes,
    upperTracingStrokes: traceEntry.upperForm.strokes,
  };

  const traceProg = s11?.tracing?.[baseCfg.id];
  const currentIdx = STAGE11_TRACING_ORDER.indexOf(baseCfg.id);
  const nextDigraph =
    currentIdx >= 0 && currentIdx + 1 < STAGE11_TRACING_ORDER.length
      ? STAGE11_TRACING_ORDER[currentIdx + 1]
      : null;
  const isDrawDone = (id: string) => Boolean(s11?.tracing?.[id]?.drawCompleted);

  if (tracingDoneScreen || isStage11LevelCompleted(3, s11)) {
    if (tracingDoneScreen) {
      return (
        <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-sm p-8 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <Trophy className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-slate-900">
              All Magic E Patterns Traced!
            </h2>
            <p className="text-slate-600 font-bold">
              You traced A-E, E-E, I-E, O-E, and U-E! Ready for Meet A-E?
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => setTracingDoneScreen(false)}
              className="flex-1 py-3 px-4 rounded-2xl bg-slate-100 text-slate-800 font-extrabold hover:bg-slate-200"
            >
              Trace Again
            </button>
            <button
              type="button"
              onClick={() => setActiveLevel(4)}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700"
            >
              <span>Start Level 4: Meet A-E</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'journey' })}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-violet-100 text-violet-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 11 · Level 3: Trace Magic E
        </span>
      </div>

      {/* Digraph Selector Strip */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {STAGE11_TRACING_ORDER.map((id, idx) => {
          const unlocked =
            unlockAll || isTracingLetterUnlocked(STAGE11_TRACING_ORDER, idx, isDrawDone);
          const done = isDrawDone(id);
          const selected = selectedDigraphId === id;
          return (
            <button
              key={id}
              type="button"
              disabled={!unlocked}
              onClick={() => {
                setSelectedDigraphId(id);
                setPartIdx(0);
              }}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl font-display font-extrabold text-base border-2 transition ${
                selected
                  ? 'bg-violet-600 border-violet-700 text-white shadow-md'
                  : done
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : unlocked
                      ? 'bg-white border-slate-200 text-slate-800 hover:border-violet-300'
                      : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              {!unlocked && <Lock className="w-3.5 h-3.5" />}
              <span>{id}</span>
              {done && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </button>
          );
        })}
      </div>

      {/* Part 1 / Part 2 Switcher within Split Digraph */}
      <div className="flex items-center justify-center gap-2">
        {traceLetters.map((ltr, idx) => (
          <button
            key={`${baseCfg.id}-part-${idx}`}
            type="button"
            onClick={() => setPartIdx(idx as 0 | 1)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition ${
              partIdx === idx
                ? 'bg-amber-400 text-slate-900'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Letter {idx + 1}: {ltr.toUpperCase()} / {ltr}
          </button>
        ))}
      </div>

      <SynchronisedTracingCanvas
        key={`s11-trace-${baseCfg.id}-${partIdx}`}
        config={activeTraceConfig as any}
        alreadyCompleted={Boolean(traceProg?.drawCompleted)}
        initialUpperCompleted={false}
        initialLowerCompleted={false}
        continueLabel={
          partIdx === 0
            ? `Next: Trace E e (2/2)`
            : nextDigraph
              ? `Next: ${nextDigraph}`
              : 'Finish Tracing'
        }
        onCaseComplete={(letterCase) => {
          if (partIdx === 1) {
            recordStage11TraceCase(baseCfg.id, letterCase);
          }
        }}
        onComplete={() => {
          if (partIdx === 0) {
            setPartIdx(1);
            return;
          }
          if (nextDigraph) {
            setSelectedDigraphId(nextDigraph);
            setPartIdx(0);
          } else {
            completeStage11LevelFlag(3, []);
            setTracingDoneScreen(true);
          }
        }}
      />
    </div>
  );
};
