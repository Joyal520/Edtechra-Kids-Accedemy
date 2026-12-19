import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, Trophy } from 'lucide-react';
import {
  isStage3GroupPracticeComplete,
  type Stage2PracticeActivityId,
  type Stage2PracticeQuestionOutcome,
  type Stage2WordGroupProgress,
  type Stage3WordGroupId,
} from '../../store/AppContext';
import {
  STAGE3_GROUP4_TRANSFORMATIONS,
  getStage3WordGroup,
} from './stage3WordGroups';
import { ListenAndTapActivity } from '../stage2/ListenAndTapActivity';
import { MissingLetterActivity } from '../stage2/MissingLetterActivity';
import { ListenAndSpellActivity } from '../stage2/ListenAndSpellActivity';
import { LookListenLearnActivity } from '../stage2/LookListenLearnActivity';
import { WordTransformationActivity } from './WordTransformationActivity';

interface Stage3WordPracticeProps {
  groupId: Stage3WordGroupId;
  initialActivity?: Stage2PracticeActivityId;
  groupProgress?: Stage2WordGroupProgress;
  unlockAll?: boolean;
  onQuestionResult: (
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    deltaMs: number
  ) => void;
  onActivityComplete: (activityId: Stage2PracticeActivityId, totalTimeMs: number) => void;
  onReviewWords: () => void;
  onBackToRoadmap: () => void;
  onNextGroup?: (nextGroupId: Stage3WordGroupId) => void;
}

function getOrderForGroup(groupId: Stage3WordGroupId): Stage2PracticeActivityId[] {
  if (groupId === 4) {
    return [
      'listenAndTap',
      'missingLetter',
      'listenAndSpell',
      'wordTransformation',
      'lookListenLearn',
    ];
  }
  return ['listenAndTap', 'missingLetter', 'listenAndSpell', 'lookListenLearn'];
}

function getInitialStage(
  groupId: Stage3WordGroupId,
  groupProgress?: Stage2WordGroupProgress
): Stage2PracticeActivityId | 'summary' {
  const p = groupProgress?.practice;
  for (const act of getOrderForGroup(groupId)) {
    if (!p?.[act]?.completed) return act;
  }
  return 'summary';
}

export const Stage3WordPractice: React.FC<Stage3WordPracticeProps> = ({
  groupId,
  initialActivity,
  groupProgress,
  unlockAll = false,
  onQuestionResult,
  onActivityComplete,
  onReviewWords,
  onBackToRoadmap,
  onNextGroup,
}) => {
  const group = getStage3WordGroup(groupId);
  const order = getOrderForGroup(groupId);

  const [stage, setStage] = useState<Stage2PracticeActivityId | 'summary'>(
    () => initialActivity ?? getInitialStage(groupId, groupProgress)
  );

  useEffect(() => {
    setStage(initialActivity ?? getInitialStage(groupId, groupProgress));
  }, [groupId, initialActivity]);

  const practice = groupProgress?.practice ?? {};
  const ltProg = practice.listenAndTap;
  const mlProg = practice.missingLetter;
  const lsProg = practice.listenAndSpell;
  const wtProg = practice.wordTransformation;
  const lllProg = practice.lookListenLearn;

  const ltCorrect = ltProg?.correctCount ?? 0;
  const mlCorrect = mlProg?.correctCount ?? 0;
  const lsCorrect = lsProg?.correctCount ?? 0;
  const wtCorrect = wtProg?.correctCount ?? 0;
  const lllCorrect = lllProg?.correctCount ?? 0;

  const maxScore = groupId === 4 ? 500 : 400;
  const totalScore =
    (ltProg?.score ?? 0) +
    (mlProg?.score ?? 0) +
    (lsProg?.score ?? 0) +
    (groupId === 4 ? wtProg?.score ?? 0 : 0) +
    (lllProg?.score ?? 0);
  const accuracyPct = Math.round((totalScore / maxScore) * 100);
  const allComplete = isStage3GroupPracticeComplete(groupId, practice);
  const nextGroupId = groupId < 5 ? ((groupId + 1) as Stage3WordGroupId) : null;

  const isListenAndTap = stage === 'listenAndTap';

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

        <div className="flex items-center gap-1.5 flex-wrap justify-center">
          <button
            type="button"
            onClick={onReviewWords}
            className="px-3 py-1.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition"
          >
            1. Words ✓
          </button>

          {order.map((actId, idx) => {
            const done = Boolean(practice[actId]?.completed);
            const current = stage === actId;
            const prevDone =
              unlockAll || idx === 0 || Boolean(practice[order[idx - 1]]?.completed);
            const num = idx + 2;
            const label =
              actId === 'listenAndTap'
                ? `${num}. Listen & Tap`
                : actId === 'missingLetter'
                  ? `${num}. Missing Letter`
                  : actId === 'listenAndSpell'
                    ? `${num}. Listen & Spell`
                    : actId === 'wordTransformation'
                      ? `${num}. Transform`
                      : `${num}. Look & Learn`;

            return (
              <button
                key={actId}
                type="button"
                disabled={!prevDone && !done}
                onClick={() => (prevDone || done) && setStage(actId)}
                className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition ${
                  current
                    ? 'bg-sky-500 text-white'
                    : done
                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                      : prevDone
                        ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                }`}
              >
                {label} {done && !current ? '✓' : ''}
              </button>
            );
          })}
        </div>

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
        {stage === 'listenAndTap' && (
          <ListenAndTapActivity
            groupId={groupId}
            stageLabel={`Stage 3 · Level ${groupId + 3} of 9`}
            questions={group.listenAndTap}
            savedProgress={ltProg}
            onQuestionResult={(outcome, deltaMs) =>
              onQuestionResult('listenAndTap', outcome, deltaMs)
            }
            onComplete={(totalMs) => {
              onActivityComplete('listenAndTap', totalMs);
              setStage('missingLetter');
            }}
          />
        )}

        {stage === 'missingLetter' && (
          <MissingLetterActivity
            groupId={groupId}
            questions={group.missingLetter}
            savedProgress={mlProg}
            onQuestionResult={(outcome, deltaMs) =>
              onQuestionResult('missingLetter', outcome, deltaMs)
            }
            onComplete={(totalMs) => {
              onActivityComplete('missingLetter', totalMs);
              setStage('listenAndSpell');
            }}
          />
        )}

        {stage === 'listenAndSpell' && (
          <ListenAndSpellActivity
            groupId={groupId}
            questions={group.listenAndSpell}
            savedProgress={lsProg}
            onQuestionResult={(outcome, deltaMs) =>
              onQuestionResult('listenAndSpell', outcome, deltaMs)
            }
            onComplete={(totalMs) => {
              onActivityComplete('listenAndSpell', totalMs);
              setStage(groupId === 4 ? 'wordTransformation' : 'lookListenLearn');
            }}
          />
        )}

        {stage === 'wordTransformation' && groupId === 4 && (
          <WordTransformationActivity
            groupId={groupId}
            steps={STAGE3_GROUP4_TRANSFORMATIONS}
            savedProgress={wtProg}
            onQuestionResult={(outcome, deltaMs) =>
              onQuestionResult('wordTransformation', outcome, deltaMs)
            }
            onComplete={(totalMs) => {
              onActivityComplete('wordTransformation', totalMs);
              setStage('lookListenLearn');
            }}
          />
        )}

        {stage === 'lookListenLearn' && (
          <LookListenLearnActivity
            groupId={groupId}
            customItems={group.lookListenLearn}
            savedProgress={lllProg}
            onQuestionResult={(outcome, deltaMs) =>
              onQuestionResult('lookListenLearn', outcome, deltaMs)
            }
            onComplete={(totalMs) => onActivityComplete('lookListenLearn', totalMs)}
            onDone={() => setStage('summary')}
          />
        )}

        {stage === 'summary' && (
          <div className="w-full max-w-md mx-auto flex flex-col items-center text-center gap-6 py-4">
            <div className="w-20 h-20 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shadow-sm">
              <Trophy className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <div className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
                {allComplete ? `WORD GROUP ${groupId} COMPLETE` : `WORD GROUP ${groupId} PROGRESS`}
              </div>
              <p className="text-sm font-bold text-slate-500">
                Stage 3 · {group.subtitle}
              </p>
            </div>

            <div className="w-full space-y-2.5 text-left">
              <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="font-bold text-sm sm:text-base text-slate-800">
                  🎧 Listen and Tap
                </span>
                <span className="font-display font-extrabold text-base text-emerald-600 tabular-nums">
                  {ltCorrect} / 5 {ltProg?.completed ? <Check className="inline w-4 h-4 ml-1" /> : ''}
                </span>
              </div>

              <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="font-bold text-sm sm:text-base text-slate-800">
                  🔤 Missing Letter
                </span>
                <span className="font-display font-extrabold text-base text-emerald-600 tabular-nums">
                  {mlCorrect} / 5 {mlProg?.completed ? <Check className="inline w-4 h-4 ml-1" /> : ''}
                </span>
              </div>

              <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="font-bold text-sm sm:text-base text-slate-800">
                  ⌨️ Listen and Spell
                </span>
                <span className="font-display font-extrabold text-base text-emerald-600 tabular-nums">
                  {lsCorrect} / 5 {lsProg?.completed ? <Check className="inline w-4 h-4 ml-1" /> : ''}
                </span>
              </div>

              {groupId === 4 && (
                <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <span className="font-bold text-sm sm:text-base text-slate-800">
                    ✨ Word Transformation
                  </span>
                  <span className="font-display font-extrabold text-base text-emerald-600 tabular-nums">
                    {wtCorrect} / 5 {wtProg?.completed ? <Check className="inline w-4 h-4 ml-1" /> : ''}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="font-bold text-sm sm:text-base text-slate-800">
                  👀 Look, Listen &amp; Learn
                </span>
                <span className="font-display font-extrabold text-base text-emerald-600 tabular-nums">
                  {lllCorrect} / 10 {lllProg?.completed ? <Check className="inline w-4 h-4 ml-1" /> : ''}
                </span>
              </div>
            </div>

            <div className="w-full rounded-3xl bg-sky-50 border border-sky-200 p-5 flex items-center justify-around">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                  Total Score
                </div>
                <div className="font-display text-3xl font-extrabold text-slate-900 tabular-nums">
                  {totalScore} / {maxScore}
                </div>
              </div>
              <div className="h-10 w-px bg-sky-200" />
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                  Accuracy
                </div>
                <div className="font-display text-3xl font-extrabold text-emerald-600 tabular-nums">
                  {accuracyPct}%
                </div>
              </div>
            </div>

            <div className="w-full flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBackToRoadmap}
                className="px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm sm:text-base transition"
              >
                Roadmap
              </button>

              {!allComplete ? (
                <button
                  type="button"
                  onClick={() => setStage(getInitialStage(groupId, groupProgress))}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-400 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
                >
                  <span>CONTINUE LEARNING</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : nextGroupId && onNextGroup ? (
                <button
                  type="button"
                  onClick={() => onNextGroup(nextGroupId)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
                >
                  <span>NEXT: WORD GROUP {nextGroupId}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBackToRoadmap}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
                >
                  <span>STAGE 3 COMPLETE!</span>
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
