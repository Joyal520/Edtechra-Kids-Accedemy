import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Lock, Trophy } from 'lucide-react';
import {
  isStage5LevelCompleted,
  useApp,
  type Stage5RoadmapLevelNumber,
  type Stage5SoundId,
} from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import { STAGE5_GRAPHEME_CONFIGS, STAGE5_ORDER } from '../components/stage5/stage5Config';
import { COMPLETE_LETTER_TRACING_DATA } from '../components/tracing/letterTracingData';
import {
  getResumeTracingIndex,
  isTracingLetterUnlocked,
} from '../components/tracing/tracingProgression';
import { SynchronisedTracingCanvas } from '../components/stage2/SynchronisedTracingCanvas';
import { Stage5DiscoverRareLetters } from '../components/stage5/Stage5DiscoverRareLetters';
import { Stage2WordLesson } from '../components/stage2/Stage2WordLesson';
import { getStage5WordGroup } from '../components/stage5/stage5WordGroups';
import { Stage5GroupActivities } from '../components/stage5/Stage5GroupActivities';
import { Stage2PictureAssessment } from '../components/stage2/Stage2PictureAssessment';
import { STAGE5_LEVEL17_PICTURE_QUESTIONS } from '../components/stage5/stage5PictureData';
import {
  Stage5MasteryAssessment,
  Stage5RareLettersRevision,
} from '../components/stage5/Stage5CumulativeLevels';
import { getStage5WordLevelDescriptor } from '../components/stage2/wordGroupLevels';

interface Stage5DigraphsViewProps {
  initialLevel?: Stage5RoadmapLevelNumber;
  onNavigate: (route: AppRoute) => void;
}

export const Stage5DigraphsView: React.FC<Stage5DigraphsViewProps> = ({
  initialLevel = 1,
  onNavigate,
}) => {
  const {
    activeProfile,
    settings,
    triggerLevelCelebration,
    completeStage5Activity,
    recordStage5TraceCase,
    recordStage5WordCompleted,
    recordStage5PracticeQuestion,
    completeStage5PracticeActivity,
    recordStage5PictureQuestion,
    completeStage5PictureRecognition,
    recordStage5WeakWord,
    completeStage5Revision,
    completeStage5Mastery,
  } = useApp();

  const s5 = activeProfile?.stage5Progress;
  const unlockAll = settings.unlockAllMode;

  const [activeLevel, setActiveLevel] = useState<Stage5RoadmapLevelNumber>(initialLevel);
  const [selectedSound, setSelectedSound] = useState<Stage5SoundId>(() => {
    const idx = getResumeTracingIndex(STAGE5_ORDER, (id) =>
      Boolean(s5?.graphemes?.[id as Stage5SoundId]?.drawCompleted)
    );
    return STAGE5_ORDER[idx] ?? 'j';
  });
  const [quPart, setQuPart] = useState<'q' | 'u'>('q');
  const [tracingDoneScreen, setTracingDoneScreen] = useState(false);

  useEffect(() => {
    setActiveLevel(initialLevel);
    setTracingDoneScreen(false);
    if (initialLevel === 2) {
      const idx = getResumeTracingIndex(STAGE5_ORDER, (id) =>
        Boolean(s5?.graphemes?.[id as Stage5SoundId]?.drawCompleted)
      );
      setSelectedSound(STAGE5_ORDER[idx] ?? 'j');
      setQuPart('q');
    }
  }, [initialLevel]);

  // Level 1: Discover Rare Letters (J, V, W, Y, Z, X, QU)
  if (activeLevel === 1) {
    const completedSounds = STAGE5_ORDER.filter((s) => Boolean(s5?.graphemes?.[s]?.meetCompleted));
    return (
      <Stage5DiscoverRareLetters
        completedSounds={completedSounds}
        onSoundDiscovered={(sound) => {
          completeStage5Activity(sound, 'meet');
          completeStage5Activity(sound, 'recognition', { attempts: 1, accuracy: 100 });
        }}
        onComplete={() => {
          triggerLevelCelebration({
            key: 'stage5-level1',
            stage: 5,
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

  // Levels 3–16: Word Groups 1–7 (Odd = Meet My Words, Even = Group Activities)
  if (activeLevel >= 3 && activeLevel <= 16) {
    const desc = getStage5WordLevelDescriptor(activeLevel);
    if (desc) {
      const { groupId, kind } = desc;
      const gProg = s5?.wordLearning?.groups?.[groupId];

      if (kind === 'blending') {
        const groupCfg = getStage5WordGroup(groupId);
        return (
          <Stage2WordLesson
            key={`s5-meet-${groupId}`}
            groupId={groupId}
            customWords={groupCfg.words}
            badgeLabel={`Stage 5 · Level ${activeLevel} of 19 · Group ${groupId}`}
            completeButtonLabel={`Next: Level ${activeLevel + 1} (Activities)`}
            backButtonLabel="Roadmap"
            summaryBackLabel="Roadmap"
            completedEntryIds={gProg?.completedEntryIds ?? []}
            onWordCompleted={(entryId, word, total) =>
              recordStage5WordCompleted(groupId, entryId, word, total)
            }
            onStartPractice={() =>
              setActiveLevel((activeLevel + 1) as Stage5RoadmapLevelNumber)
            }
            onBackToGroups={() => onNavigate({ name: 'journey' })}
          />
        );
      }

      return (
        <Stage5GroupActivities
          key={`s5-act-${groupId}`}
          groupId={groupId}
          levelNumber={activeLevel}
          savedListen={gProg?.practice?.listenAndTap}
          savedMissing={gProg?.practice?.missingLetter}
          onQuestionResult={(activityId, outcome, deltaMs) => {
            recordStage5PracticeQuestion(groupId, activityId, outcome, deltaMs);
            if (outcome.retries > 0) {
              recordStage5WeakWord(outcome.targetWord);
            }
          }}
          onActivityComplete={(activityId, totalMs) =>
            completeStage5PracticeActivity(groupId, activityId, totalMs)
          }
          onLevelComplete={() => {
            if (activeLevel < 16) {
              setActiveLevel((activeLevel + 1) as Stage5RoadmapLevelNumber);
            } else {
              setActiveLevel(17);
            }
          }}
          onBack={() => onNavigate({ name: 'journey' })}
        />
      );
    }
  }

  // Level 17: Picture Recognition (JAM, VAN, WIG, ZIP, BOX, QUILT)
  if (activeLevel === 17) {
    return (
      <Stage2PictureAssessment
        customQuestions={STAGE5_LEVEL17_PICTURE_QUESTIONS}
        savedProgress={s5?.pictureRecognition}
        onQuestionResult={(outcome, deltaMs) =>
          recordStage5PictureQuestion(outcome, deltaMs)
        }
        onComplete={(totalMs) => {
          completeStage5PictureRecognition(totalMs);
          setActiveLevel(18);
        }}
        onBackToRoadmap={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 18: Rare Letters Revision
  if (activeLevel === 18) {
    return (
      <Stage5RareLettersRevision
        weakWords={s5?.weakWords ?? []}
        onComplete={(words) => {
          completeStage5Revision(words);
          setActiveLevel(19);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 19: Stage 5 Mastery
  if (activeLevel === 19) {
    return (
      <Stage5MasteryAssessment
        onComplete={(words) => {
          completeStage5Mastery(words);
          onNavigate({ name: 'journey' });
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 2: Trace My Letters (J/j, V/v, W/w, Y/y, Z/z, X/x, QU/qu)
  const baseConfig = STAGE5_GRAPHEME_CONFIGS[selectedSound] ?? STAGE5_GRAPHEME_CONFIGS.j;
  const activeTraceConfig =
    selectedSound === 'qu'
      ? {
          ...baseConfig,
          letter: quPart,
          upper: quPart.toUpperCase(),
          audio: quPart === 'q' ? 'k' : 'u',
          tracingStrokes: COMPLETE_LETTER_TRACING_DATA[quPart].lowerForm.strokes,
          upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA[quPart].upperForm.strokes,
        }
      : baseConfig;

  const soundProg = s5?.graphemes?.[baseConfig.id];
  const currentIdx = STAGE5_ORDER.indexOf(baseConfig.id);
  const nextSound =
    currentIdx >= 0 && currentIdx + 1 < STAGE5_ORDER.length ? STAGE5_ORDER[currentIdx + 1] : null;
  const isDrawDone = (id: Stage5SoundId) => Boolean(s5?.graphemes?.[id]?.drawCompleted);

  if (tracingDoneScreen || isStage5LevelCompleted(2, s5)) {
    if (tracingDoneScreen) {
      return (
        <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-sm p-8 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <Trophy className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-slate-900">
              All Rare Letters Traced!
            </h2>
            <p className="text-slate-600 font-bold">
              You traced J, V, W, Y, Z, X, and QU! Ready for Group 1 words?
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

        <span className="px-3.5 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 5 · Level 2 of 19 · Trace My Letters
        </span>

        <div className="flex items-center gap-1.5 flex-wrap">
          {STAGE5_ORDER.map((id, idx) => {
            const done = isDrawDone(id);
            const unlocked =
              unlockAll ||
              isTracingLetterUnlocked(STAGE5_ORDER, idx, (l) => isDrawDone(l as Stage5SoundId));
            const current = id === baseConfig.id;
            const upper = id.toUpperCase();
            return (
              <button
                key={id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  if (!unlocked) return;
                  setSelectedSound(id);
                  setQuPart('q');
                }}
                aria-label={`Grapheme ${upper}${!unlocked ? ' (locked)' : ''}`}
                className={`min-w-[36px] h-9 px-2 rounded-full font-display text-sm font-extrabold flex items-center justify-center transition ${
                  current
                    ? 'bg-amber-500 text-white ring-4 ring-amber-100 scale-105'
                    : done
                      ? 'bg-[#22C55E] text-white hover:bg-emerald-400'
                      : unlocked
                        ? 'bg-amber-50 text-amber-900 border border-amber-200 hover:border-amber-400'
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
            {selectedSound === 'qu'
              ? `Grapheme QU qu (Tracing ${quPart.toUpperCase()} ${quPart})`
              : `Letter ${baseConfig.upper} ${baseConfig.letter}`}
          </div>
          <div className="text-xs font-extrabold text-slate-500">
            {STAGE5_ORDER.filter(isDrawDone).length} / 7 Graphemes Completed
          </div>
        </div>

        <SynchronisedTracingCanvas
          key={`${baseConfig.id}-${quPart}`}
          config={activeTraceConfig}
          alreadyCompleted={Boolean(soundProg?.drawCompleted)}
          initialUpperCompleted={Boolean(
            selectedSound !== 'qu' && (soundProg?.upperTraced || soundProg?.drawCompleted)
          )}
          initialLowerCompleted={Boolean(
            selectedSound !== 'qu' && (soundProg?.lowerTraced || soundProg?.drawCompleted)
          )}
          continueLabel={
            selectedSound === 'qu' && quPart === 'q'
              ? 'Next: Trace U u (for QU)'
              : nextSound
                ? `Next: ${nextSound.toUpperCase()} ${nextSound}`
                : 'Finish Tracing'
          }
          onCaseComplete={(caseType) => recordStage5TraceCase(baseConfig.id, caseType)}
          onComplete={(timeSpentMs) => {
            if (selectedSound === 'qu' && quPart === 'q') {
              setQuPart('u');
              return;
            }
            completeStage5Activity(baseConfig.id, 'draw', { timeSpentMs });
            if (nextSound) {
              setSelectedSound(nextSound);
              setQuPart('q');
            } else {
              triggerLevelCelebration({
                key: 'stage5-level2',
                stage: 5,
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
