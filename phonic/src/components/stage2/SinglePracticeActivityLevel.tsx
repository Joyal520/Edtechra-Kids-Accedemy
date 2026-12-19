import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, RotateCcw, Trophy } from 'lucide-react';
import type {
  Stage2PracticeActivityId,
  Stage2PracticeActivityProgress,
  Stage2PracticeQuestionOutcome,
} from '../../store/AppContext';
import type {
  ListenAndSpellQuestion,
  ListenAndTapQuestion,
  MissingLetterQuestion,
} from './stage2WordPracticeConfig';
import type { Stage2PictureQuestion } from './stage2PictureData';
import type { WordTransformationStep } from '../stage3/stage3WordGroups';
import { ListenAndTapActivity } from './ListenAndTapActivity';
import { MissingLetterActivity } from './MissingLetterActivity';
import { ListenAndSpellActivity } from './ListenAndSpellActivity';
import { LookListenLearnActivity } from './LookListenLearnActivity';
import { WordTransformationActivity } from '../stage3/WordTransformationActivity';

export interface SinglePracticeActivityLevelProps {
  stageNumber: 2 | 3 | 4;
  levelNumber: number;
  totalLevelsInStage: number;
  groupId: number;
  activityId: Stage2PracticeActivityId;
  activityTitle: string;
  savedProgress?: Stage2PracticeActivityProgress;
  listenAndTapQuestions?: ListenAndTapQuestion[];
  missingLetterQuestions?: MissingLetterQuestion[];
  listenAndSpellQuestions?: ListenAndSpellQuestion[];
  lookListenLearnItems?: Stage2PictureQuestion[];
  transformationSteps?: WordTransformationStep[];
  onQuestionResult: (outcome: Stage2PracticeQuestionOutcome, deltaMs: number) => void;
  onActivityComplete: (totalTimeMs: number) => void;
  onReviewWords: () => void;
  onBackToRoadmap: () => void;
  nextLevelLabel?: string;
  onNextLevel?: () => void;
}

export const SinglePracticeActivityLevel: React.FC<SinglePracticeActivityLevelProps> = ({
  stageNumber,
  levelNumber,
  totalLevelsInStage,
  groupId,
  activityId,
  activityTitle,
  savedProgress,
  listenAndTapQuestions = [],
  missingLetterQuestions = [],
  listenAndSpellQuestions = [],
  lookListenLearnItems,
  transformationSteps = [],
  onQuestionResult,
  onActivityComplete,
  onReviewWords,
  onBackToRoadmap,
  nextLevelLabel,
  onNextLevel,
}) => {
  const [showComplete, setShowComplete] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    setShowComplete(false);
    setReplayKey(0);
  }, [stageNumber, levelNumber, groupId, activityId]);

  const isListenAndTap = activityId === 'listenAndTap' && !showComplete;
  const score = savedProgress?.score ?? 0;
  const correctCount = savedProgress?.correctCount ?? 0;

  return (
    <div
      className={
        isListenAndTap
          ? 'relative z-10 min-h-[calc(100vh-10rem)] flex flex-col justify-between gap-4'
          : 'min-h-[calc(100vh-10rem)] bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8 flex flex-col justify-between gap-6'
      }
    >
      {/* Top Bar */}
      <div
        className={
          isListenAndTap
            ? 'relative z-10 w-full max-w-2xl mx-auto flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white/80 backdrop-blur-md border border-white/90 shadow-sm px-3.5 py-3'
            : 'w-full max-w-2xl mx-auto flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4'
        }
      >
        <button
          type="button"
          onClick={onBackToRoadmap}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>

        <span className="px-3.5 py-1.5 rounded-full bg-sky-50 text-[#0B5ED7] font-extrabold text-xs sm:text-sm uppercase tracking-wider">
          Stage {stageNumber} · Level {levelNumber} of {totalLevelsInStage} · {activityTitle}
        </span>

        <button
          type="button"
          onClick={onReviewWords}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-xs sm:text-sm transition"
        >
          <BookOpen className="w-4 h-4" />
          <span>Words</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="my-auto py-2">
        {!showComplete && activityId === 'listenAndTap' && (
          <ListenAndTapActivity
            key={`s${stageNumber}-l${levelNumber}-${replayKey}`}
            groupId={groupId}
            stageLabel={`Stage ${stageNumber} · Level ${levelNumber} of ${totalLevelsInStage}`}
            questions={listenAndTapQuestions}
            savedProgress={savedProgress}
            onQuestionResult={onQuestionResult}
            onComplete={(totalMs) => {
              onActivityComplete(totalMs);
              setShowComplete(true);
            }}
          />
        )}

        {!showComplete && activityId === 'missingLetter' && (
          <MissingLetterActivity
            key={`s${stageNumber}-l${levelNumber}-${replayKey}`}
            groupId={groupId}
            questions={missingLetterQuestions}
            savedProgress={savedProgress}
            onQuestionResult={onQuestionResult}
            onComplete={(totalMs) => {
              onActivityComplete(totalMs);
              setShowComplete(true);
            }}
          />
        )}

        {!showComplete && activityId === 'listenAndSpell' && (
          <ListenAndSpellActivity
            key={`s${stageNumber}-l${levelNumber}-${replayKey}`}
            groupId={groupId}
            questions={listenAndSpellQuestions}
            savedProgress={savedProgress}
            onQuestionResult={onQuestionResult}
            onComplete={(totalMs) => {
              onActivityComplete(totalMs);
              setShowComplete(true);
            }}
          />
        )}

        {!showComplete && activityId === 'wordTransformation' && (
          <WordTransformationActivity
            key={`s${stageNumber}-l${levelNumber}-${replayKey}`}
            groupId={groupId}
            steps={transformationSteps}
            savedProgress={savedProgress}
            onQuestionResult={onQuestionResult}
            onComplete={(totalMs) => {
              onActivityComplete(totalMs);
              setShowComplete(true);
            }}
          />
        )}

        {!showComplete && activityId === 'lookListenLearn' && (
          <LookListenLearnActivity
            key={`s${stageNumber}-l${levelNumber}-${replayKey}`}
            groupId={groupId}
            customItems={lookListenLearnItems}
            savedProgress={savedProgress}
            onQuestionResult={onQuestionResult}
            onComplete={(totalMs) => {
              onActivityComplete(totalMs);
              setShowComplete(true);
            }}
            onDone={() => {
              if (onNextLevel) {
                onNextLevel();
              } else {
                setShowComplete(true);
              }
            }}
          />
        )}

        {showComplete && (
          <div className="w-full max-w-md mx-auto flex flex-col items-center text-center gap-6 py-4">
            <div className="w-20 h-20 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shadow-sm">
              <Trophy className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                Level {levelNumber} Complete!
              </div>
              <p className="text-sm font-bold text-emerald-600">
                {activityTitle} · Group {groupId}
              </p>
            </div>

            <div className="w-full grid grid-cols-2 gap-3 text-left">
              <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Score</div>
                <div className="font-display text-2xl font-extrabold text-slate-900 mt-0.5">
                  {score}/100
                </div>
              </div>
              <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Completed
                </div>
                <div className="font-display text-2xl font-extrabold text-slate-900 mt-0.5">
                  {correctCount} items
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 w-full">
              <button
                type="button"
                onClick={onBackToRoadmap}
                className="px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm transition"
              >
                Roadmap
              </button>
              <button
                type="button"
                onClick={() => {
                  setReplayKey((k) => k + 1);
                  setShowComplete(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-700 font-extrabold text-sm transition"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Replay</span>
              </button>
              {onNextLevel && (
                <button
                  type="button"
                  onClick={onNextLevel}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#22C55E] hover:bg-emerald-500 text-white font-extrabold text-sm sm:text-base shadow-sm transition active:scale-95"
                >
                  <span>{nextLevelLabel ?? `Next: Level ${levelNumber + 1}`}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
