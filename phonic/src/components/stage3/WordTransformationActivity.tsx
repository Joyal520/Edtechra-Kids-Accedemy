import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, RotateCcw, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import type {
  Stage2PracticeActivityProgress,
  Stage2PracticeQuestionOutcome,
} from '../../store/AppContext';
import { shuffleOptions } from '../stage2/stage2WordPracticeConfig';
import type { WordTransformationStep } from './stage3WordGroups';

interface WordTransformationActivityProps {
  groupId: number;
  steps: WordTransformationStep[];
  savedProgress?: Stage2PracticeActivityProgress;
  onQuestionResult: (outcome: Stage2PracticeQuestionOutcome, deltaMs: number) => void;
  onComplete: (totalTimeSpentMs: number) => void;
}

export const WordTransformationActivity: React.FC<WordTransformationActivityProps> = ({
  groupId,
  steps,
  savedProgress,
  onQuestionResult,
  onComplete,
}) => {
  const [stepIdx, setStepIdx] = useState<number>(() => {
    if (!savedProgress) return 0;
    const firstTodo = steps.findIndex((s) => !savedProgress.questions?.[s.id]?.completed);
    return firstTodo >= 0 ? firstTodo : 0;
  });
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);

  const activityStartRef = useRef<number>(Date.now());
  const stepStartRef = useRef<number>(Date.now());

  const step = steps[stepIdx];
  const currentLetters = (feedback === 'correct' ? step.toWord : step.fromWord).split('');

  const randomizedOptions = useMemo(
    () => shuffleOptions(Array.from(new Set(step.options))),
    [step.id]
  );

  useEffect(() => {
    setAttempts(0);
    setFeedback('none');
    setSelectedLetter(null);
    stepStartRef.current = Date.now();
    return () => {
      audioEngine.stopSpeech();
    };
  }, [step.id]);

  const handleSelectLetter = (letter: string) => {
    if (feedback === 'correct') return;

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    setSelectedLetter(letter);

    if (letter === step.targetLetter) {
      setFeedback('correct');
      audioEngine.playSfx('correct');

      const deltaMs = Date.now() - stepStartRef.current;
      const retries = Math.max(0, nextAttempts - 1);
      onQuestionResult(
        {
          questionId: step.id,
          targetWord: step.toWord,
          attempts: nextAttempts,
          retries,
          score: retries === 0 ? 20 : 10,
          correctOnFirstAttempt: retries === 0,
          completed: true,
        },
        deltaMs
      );

      setTimeout(() => {
        audioEngine.speakWordAsset(step.toAudioUrl, step.toWord);
      }, 220);
    } else {
      setFeedback('wrong');
      audioEngine.playSfx('tryAgain');
    }
  };

  const handleNext = () => {
    if (stepIdx + 1 < steps.length) {
      setStepIdx((i) => i + 1);
    } else {
      onComplete(Date.now() - activityStartRef.current);
    }
  };

  const isLast = stepIdx === steps.length - 1;

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center gap-6">
      {/* Header */}
      <div className="w-full flex items-center justify-between gap-3">
        <span className="px-3.5 py-1 rounded-full bg-violet-50 text-violet-700 font-extrabold text-xs uppercase tracking-wider">
          Group {groupId} · Word Transformation
        </span>
        <span className="text-xs sm:text-sm font-extrabold text-slate-500 tabular-nums">
          {stepIdx + 1} / {steps.length}
        </span>
      </div>

      <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-violet-500 rounded-full transition-all duration-300"
          style={{
            width: `${((stepIdx + (feedback === 'correct' ? 1 : 0)) / steps.length) * 100}%`,
          }}
        />
      </div>

      <p className="font-display text-lg sm:text-xl font-extrabold text-slate-800 text-center">
        Change <span className="text-violet-600">{step.fromWord[step.changeIndex]}</span> to make{' '}
        <span className="text-emerald-600">{step.toWord}</span>!
      </p>

      {/* Word Tiles with Highlighted Target Position */}
      <div className="flex items-center justify-center gap-3 sm:gap-4 py-2">
        {currentLetters.map((ch, idx) => {
          const isTargetPos = idx === step.changeIndex;
          return (
            <div
              key={`${step.id}-${idx}`}
              className={`min-w-[68px] h-24 sm:min-w-[88px] sm:h-28 px-3 rounded-3xl border-4 font-display text-4xl sm:text-6xl font-extrabold flex items-center justify-center transition-all duration-300 select-none ${
                feedback === 'correct' && isTargetPos
                  ? 'border-emerald-500 bg-emerald-500 text-white scale-110 shadow-lg'
                  : feedback === 'correct'
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                    : isTargetPos
                      ? 'border-violet-400 bg-violet-50 text-violet-800 ring-4 ring-violet-100'
                      : 'border-slate-200 bg-white text-slate-900 shadow-sm'
              }`}
            >
              {ch}
            </div>
          );
        })}
      </div>

      {feedback === 'correct' && (
        <button
          type="button"
          onClick={() => audioEngine.speakWordAsset(step.toAudioUrl, step.toWord)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-900 font-extrabold text-sm transition"
        >
          <Volume2 className="w-4 h-4" />
          <span>Hear {step.toWord}</span>
        </button>
      )}

      {/* Replacement Letter Choices */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-md">
        {randomizedOptions.map((letter) => {
          const isSelected = selectedLetter === letter;
          const isRight = feedback === 'correct' && letter === step.targetLetter;
          const isWrong = feedback === 'wrong' && isSelected;

          return (
            <button
              key={letter}
              type="button"
              onClick={() => handleSelectLetter(letter)}
              className={`relative h-20 sm:h-24 rounded-3xl border-4 font-display text-3xl sm:text-4xl font-extrabold transition active:scale-95 select-none ${
                isRight
                  ? 'animate-success-pop border-emerald-500 bg-emerald-500 text-white shadow-md'
                  : isWrong
                    ? 'animate-shake-gentle border-rose-500 bg-rose-50 text-rose-700'
                    : 'border-slate-200 bg-white hover:border-violet-400 hover:bg-violet-50 text-slate-900 shadow-sm'
              }`}
            >
              <AnswerConfetti active={isRight} />
              {letter}
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      <div className="relative min-h-[40px] flex items-center justify-center">
        {feedback === 'wrong' && (
          <span className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-sm">
            <RotateCcw className="w-4 h-4" />
            <span>Try again! Pick the letter to make {step.toWord}.</span>
          </span>
        )}
      </div>

      {/* Next Button */}
      <button
        type="button"
        onClick={handleNext}
        disabled={feedback !== 'correct'}
        className="w-full max-w-md inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-200 disabled:text-slate-400 text-white font-extrabold text-lg shadow-sm transition active:scale-95"
      >
        <span>{isLast ? 'Continue to Look & Learn' : 'Next Transformation'}</span>
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};
