import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import type {
  Stage2PracticeActivityId,
  Stage2PracticeActivityProgress,
  Stage2PracticeQuestionOutcome,
  Stage5WordGroupId,
} from '../../store/AppContext';
import { STAGE5_WORD_PRACTICE } from './stage5WordGroups';
import { ListenAndTapActivity } from '../stage2/ListenAndTapActivity';
import { MissingLetterActivity } from '../stage2/MissingLetterActivity';

interface Stage5GroupActivitiesProps {
  groupId: Stage5WordGroupId;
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

export const Stage5GroupActivities: React.FC<Stage5GroupActivitiesProps> = ({
  groupId,
  levelNumber,
  savedListen,
  savedMissing,
  onQuestionResult,
  onActivityComplete,
  onLevelComplete,
  onBack,
}) => {
  const cfg = STAGE5_WORD_PRACTICE[groupId];
  const [step, setStep] = useState<'listen' | 'missing'>(() =>
    savedListen?.completed && !savedMissing?.completed ? 'missing' : 'listen'
  );
  const secondLabel = groupId >= 6 ? '2. Missing Sound' : '2. Missing Letter';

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

        <span className="px-3.5 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 5 · Level {levelNumber} of 19 · Group {groupId}
        </span>

        <div className="flex items-center gap-2 text-xs font-extrabold">
          <button
            type="button"
            onClick={() => setStep('listen')}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full transition ${
              step === 'listen'
                ? 'bg-amber-500 text-white'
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
                ? 'bg-amber-500 text-white'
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
          key={`s5-g${groupId}-lt`}
          groupId={groupId}
          stageLabel={`Stage 5 · Level ${levelNumber} of 19`}
          questions={cfg.listenAndTap}
          savedProgress={savedListen}
          onQuestionResult={(outcome, deltaMs) =>
            onQuestionResult('listenAndTap', outcome, deltaMs)
          }
          onComplete={(ms) => {
            onActivityComplete('listenAndTap', ms);
            setStep('missing');
          }}
        />
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8">
          <MissingLetterActivity
            key={`s5-g${groupId}-ml`}
            groupId={groupId}
            questions={cfg.missingLetter}
            savedProgress={savedMissing}
            onQuestionResult={(outcome, deltaMs) =>
              onQuestionResult('missingLetter', outcome, deltaMs)
            }
            onComplete={(ms) => {
              onActivityComplete('missingLetter', ms);
              onLevelComplete();
            }}
          />
        </div>
      )}
    </div>
  );
};
