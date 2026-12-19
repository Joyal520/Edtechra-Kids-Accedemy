import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import type {
  Stage13WordGroupId,
  Stage2PracticeActivityId,
  Stage2PracticeActivityProgress,
  Stage2PracticeQuestionOutcome,
} from '../../store/AppContext';
import { getStage13WordGroup } from './stage13WordGroups';
import { ListenAndTapActivity } from '../stage2/ListenAndTapActivity';
import { MissingLetterActivity } from '../stage2/MissingLetterActivity';

interface Stage13GroupActivitiesProps {
  groupId: Stage13WordGroupId;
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

export const Stage13GroupActivities: React.FC<Stage13GroupActivitiesProps> = ({
  groupId,
  levelNumber,
  savedListen,
  savedMissing,
  onQuestionResult,
  onActivityComplete,
  onLevelComplete,
  onBack,
}) => {
  const group = getStage13WordGroup(groupId);
  const label = `${group.soundLabel} Activities`;

  const [step, setStep] = useState<'listen' | 'missing'>(() =>
    savedListen?.completed && !savedMissing?.completed ? 'missing' : 'listen'
  );

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStep('listen')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold transition ${
              step === 'listen'
                ? 'bg-sky-600 text-white'
                : savedListen?.completed
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-slate-100 text-slate-600'
            }`}
          >
            {savedListen?.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
            <span>1. Listen &amp; Tap</span>
          </button>

          <button
            type="button"
            onClick={() => setStep('missing')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold transition ${
              step === 'missing'
                ? 'bg-emerald-600 text-white'
                : savedMissing?.completed
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-slate-100 text-slate-600'
            }`}
          >
            {savedMissing?.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
            <span>2. Missing Spelling</span>
          </button>
        </div>

        <span className="text-xs font-extrabold text-slate-500">
          Stage 13 · L{levelNumber} · {label}
        </span>
      </div>

      {step === 'listen' ? (
        <ListenAndTapActivity
          key={`s13-lt-${groupId}`}
          groupId={groupId}
          stageLabel={`Stage 13 · ${group.soundLabel}`}
          questions={group.listenAndTap}
          savedProgress={savedListen}
          onQuestionResult={(outcome, deltaMs) =>
            onQuestionResult('listenAndTap', outcome, deltaMs)
          }
          onComplete={(totalMs) => {
            onActivityComplete('listenAndTap', totalMs);
            setStep('missing');
          }}
        />
      ) : (
        <MissingLetterActivity
          key={`s13-ml-${groupId}`}
          groupId={groupId}
          questions={group.missingLetter}
          savedProgress={savedMissing}
          onQuestionResult={(outcome, deltaMs) =>
            onQuestionResult('missingLetter', outcome, deltaMs)
          }
          onComplete={(totalMs) => {
            onActivityComplete('missingLetter', totalMs);
            onLevelComplete();
          }}
        />
      )}
    </div>
  );
};
