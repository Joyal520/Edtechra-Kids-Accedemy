import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, RotateCcw, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import type {
  Stage2PracticeActivityProgress,
  Stage2PracticeQuestionOutcome,
} from '../../store/AppContext';
import { shuffleOptions, type MissingLetterQuestion } from './stage2WordPracticeConfig';

interface MissingLetterActivityProps {
  groupId: number;
  questions: MissingLetterQuestion[];
  savedProgress?: Stage2PracticeActivityProgress;
  onQuestionResult: (outcome: Stage2PracticeQuestionOutcome, deltaMs: number) => void;
  onComplete: (totalTimeSpentMs: number) => void;
}

export const MissingLetterActivity: React.FC<MissingLetterActivityProps> = ({
  groupId,
  questions,
  savedProgress,
  onQuestionResult,
  onComplete,
}) => {
  const [qIdx, setQIdx] = useState<number>(() => {
    if (!savedProgress) return 0;
    const firstTodo = questions.findIndex((q) => !savedProgress.questions?.[q.id]?.completed);
    return firstTodo >= 0 ? firstTodo : 0;
  });
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);

  const activityStartRef = useRef<number>(Date.now());
  const questionStartRef = useRef<number>(Date.now());

  const question = questions[qIdx];
  const tokens = question.template.split(' ');

  const randomizedOptions = useMemo(
    () => shuffleOptions(Array.from(new Set(question.options))),
    [question.id]
  );

  useEffect(() => {
    setAttempts(0);
    setFeedback('none');
    setSelectedLetter(null);
    questionStartRef.current = Date.now();

    return () => {
      audioEngine.stopSpeech();
    };
  }, [question.id]);

  const handleSelectLetter = (letter: string) => {
    if (feedback === 'correct') return;

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    setSelectedLetter(letter);

    if (letter === question.missingLetter) {
      setFeedback('correct');
      audioEngine.playSfx('correct');

      const deltaMs = Date.now() - questionStartRef.current;
      const retries = Math.max(0, nextAttempts - 1);
      const score = retries === 0 ? 20 : 10;

      onQuestionResult(
        {
          questionId: question.id,
          targetWord: question.targetWord,
          attempts: nextAttempts,
          retries,
          score,
          correctOnFirstAttempt: retries === 0,
          completed: true,
        },
        deltaMs
      );

      // Play the complete-word audio once the missing letter completes the word
      setTimeout(() => {
        audioEngine.speakWordAsset(question.audioUrl, question.targetWord);
      }, 240);
    } else {
      setFeedback('wrong');
      audioEngine.playSfx('tryAgain');
    }
  };

  const handleNext = () => {
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1);
    } else {
      onComplete(Date.now() - activityStartRef.current);
    }
  };

  const isLast = qIdx === questions.length - 1;

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center gap-6">
      {/* Progress & Header */}
      <div className="w-full flex items-center justify-between gap-3">
        <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 font-extrabold text-xs uppercase tracking-wider">
          Group {groupId} · Activity 2 · Missing Letter
        </span>
        <span className="text-xs sm:text-sm font-extrabold text-slate-500 tabular-nums">
          Question {qIdx + 1} / {questions.length}
        </span>
      </div>

      <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-sky-500 rounded-full transition-all duration-300"
          style={{ width: `${((qIdx + (feedback === 'correct' ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      <p className="font-display text-lg sm:text-xl font-extrabold text-slate-800 text-center">
        🔤 Tap the missing letter to complete the word.
      </p>

      {/* Incomplete -> Completed Word Display */}
      <div
        className={`flex items-center justify-center transition-all duration-500 py-2 ${
          feedback === 'correct' ? 'gap-1 sm:gap-1.5 scale-105' : 'gap-3 sm:gap-4'
        }`}
      >
        {(() => {
          let blankCount = 0;
          const splitParts = question.missingLetter.includes('-')
            ? question.missingLetter.split('-')
            : null;
          return tokens.map((tok, idx) => {
            const isBlank = tok === '_';
            const currentBlankIdx = isBlank ? blankCount++ : -1;
            const filled = isBlank && feedback === 'correct';
            const filledText = splitParts
              ? splitParts[currentBlankIdx] ?? question.missingLetter
              : question.missingLetter;
            return (
              <div
                key={`${question.id}-tok-${idx}`}
                className={`min-w-[60px] h-22 sm:min-w-[84px] sm:h-28 px-3 rounded-3xl border-4 font-display text-3xl sm:text-5xl font-extrabold flex items-center justify-center transition-all duration-300 select-none ${
                  filled
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700 scale-110 shadow-md'
                    : isBlank
                      ? 'border-dashed border-sky-400 bg-sky-50/70 text-sky-500'
                      : feedback === 'correct'
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 bg-white text-slate-900 shadow-sm'
                }`}
              >
                {isBlank ? (filled ? filledText : '_') : tok}
              </div>
            );
          });
        })()}
      </div>

      {feedback === 'correct' && (
        <button
          type="button"
          onClick={() => audioEngine.speakWordAsset(question.audioUrl, question.targetWord)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-900 font-extrabold text-sm transition"
        >
          <Volume2 className="w-4 h-4" />
          <span>Hear {question.targetWord}</span>
        </button>
      )}

      {/* Letter / Grapheme Options */}
      <div
        className={`grid gap-3 sm:gap-4 w-full ${
          randomizedOptions.length >= 4
            ? 'grid-cols-2 sm:grid-cols-4 max-w-lg'
            : 'grid-cols-3 max-w-md'
        }`}
      >
        {randomizedOptions.map((letter) => {
          const isSelected = selectedLetter === letter;
          const isRight = feedback === 'correct' && letter === question.missingLetter;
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
                    : 'border-slate-200 bg-white hover:border-sky-400 hover:bg-sky-50 text-slate-900 shadow-sm'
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
          <span className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-sm sm:text-base">
            <RotateCcw className="w-4 h-4" />
            <span>Try again! Pick the letter that fits.</span>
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
        <span>{isLast ? 'Continue to Listen & Spell' : 'Next Question'}</span>
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};
