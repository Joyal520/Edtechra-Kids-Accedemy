import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import type {
  Stage2PracticeActivityId,
  Stage2PracticeActivityProgress,
  Stage2PracticeQuestionOutcome,
  Stage8WordGroupId,
} from '../../store/AppContext';
import { STAGE8_WORD_GROUPS, STAGE8_WORD_PRACTICE } from './stage8WordGroups';
import { ListenAndTapActivity } from '../stage2/ListenAndTapActivity';
import { MissingLetterActivity } from '../stage2/MissingLetterActivity';

interface Stage8GroupActivitiesProps {
  groupId: Stage8WordGroupId;
  levelNumber: number;
  savedListen?: Stage2PracticeActivityProgress;
  savedMissing?: Stage2PracticeActivityProgress;
  onQuestionResult: (
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    deltaMs: number
  ) => void;
  onActivityComplete: (activityId: Stage2PracticeActivityId, totalTimeSpentMs: number) => void;
  onLevelComplete: () => void;
  onBack: () => void;
}

export const Stage8GroupActivities: React.FC<Stage8GroupActivitiesProps> = ({
  groupId,
  levelNumber,
  savedListen,
  savedMissing,
  onQuestionResult,
  onActivityComplete,
  onLevelComplete,
  onBack,
}) => {
  const cfg = STAGE8_WORD_PRACTICE[groupId];
  const grapheme = STAGE8_WORD_GROUPS.find((g) => g.id === groupId)?.grapheme ?? `Group ${groupId}`;
  const secondLabel = groupId === 3 ? '2. Sound Recognition' : '2. Missing Sound';

  const [step, setStep] = useState<'listen' | 'missing'>(() =>
    savedListen?.completed && !savedMissing?.completed ? 'missing' : 'listen'
  );

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>

        <span className="px-3.5 py-1 rounded-full bg-violet-50 text-violet-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 8 · Level {levelNumber} of 21 · {grapheme}
        </span>

        <div className="flex items-center gap-2 text-xs font-extrabold">
          <button
            type="button"
            onClick={() => setStep('listen')}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full transition ${
              step === 'listen'
                ? 'bg-violet-600 text-white'
                : savedListen?.completed
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-slate-100 text-slate-600'
            }`}
          >
            {savedListen?.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
            <span>1. Listen &amp; Tap</span>
          </button>
          <button
            type="button"
            onClick={() => setStep('missing')}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full transition ${
              step === 'missing'
                ? 'bg-violet-600 text-white'
                : savedMissing?.completed
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-slate-100 text-slate-600'
            }`}
          >
            {savedMissing?.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
            <span>{secondLabel}</span>
          </button>
        </div>
      </div>

      {step === 'listen' ? (
        <ListenAndTapActivity
          key={`s8-g${groupId}-lt`}
          groupId={groupId}
          stageLabel={`Stage 8 · Level ${levelNumber} of 21 · ${grapheme}`}
          questions={cfg.listenAndTap}
          savedProgress={savedListen}
          onQuestionResult={(outcome, deltaMs) => onQuestionResult('listenAndTap', outcome, deltaMs)}
          onComplete={(totalMs) => {
            onActivityComplete('listenAndTap', totalMs);
            setStep('missing');
          }}
        />
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8 space-y-4">
          {groupId === 3 && (
            <div className="rounded-2xl bg-violet-50 border border-violet-200 px-4 py-2.5 text-center text-xs font-bold text-violet-900">
              Listen to each word carefully to hear whether TH is unvoiced (/θ/ as in THIN, THICK, BATH) or voiced (/ð/ as in THIS, THAT).
            </div>
          )}
          <MissingLetterActivity
            key={`s8-g${groupId}-ml`}
            groupId={groupId}
            questions={cfg.missingLetter}
            savedProgress={savedMissing}
            onQuestionResult={(outcome, deltaMs) =>
              onQuestionResult('missingLetter', outcome, deltaMs)
            }
            onComplete={(totalMs) => {
              onActivityComplete('missingLetter', totalMs);
              onLevelComplete();
            }}
          />
        </div>
      )}
    </div>
  );
};
