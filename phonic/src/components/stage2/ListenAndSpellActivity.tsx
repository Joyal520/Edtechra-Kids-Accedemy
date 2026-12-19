import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Lightbulb, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import type {
  Stage2PracticeActivityProgress,
  Stage2PracticeQuestionOutcome,
} from '../../store/AppContext';
import type { ListenAndSpellQuestion } from './stage2WordPracticeConfig';

interface ListenAndSpellActivityProps {
  groupId: number;
  questions: ListenAndSpellQuestion[];
  savedProgress?: Stage2PracticeActivityProgress;
  onQuestionResult: (outcome: Stage2PracticeQuestionOutcome, deltaMs: number) => void;
  onComplete: (totalTimeSpentMs: number) => void;
}

export const ListenAndSpellActivity: React.FC<ListenAndSpellActivityProps> = ({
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
  const [typed, setTyped] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [hintText, setHintText] = useState<string>('');

  const inputRef = useRef<HTMLInputElement | null>(null);
  const activityStartRef = useRef<number>(Date.now());
  const questionStartRef = useRef<number>(Date.now());

  const question = questions[qIdx];
  const letters = question.targetWord.split('');

  useEffect(() => {
    setTyped('');
    setAttempts(0);
    setFeedback('none');
    setHintText('');
    questionStartRef.current = Date.now();

    const timer = setTimeout(() => {
      audioEngine.speakWordAsset(question.audioUrl, question.targetWord);
      inputRef.current?.focus();
    }, 180);

    return () => {
      clearTimeout(timer);
      audioEngine.stopSpeech();
    };
  }, [question.id, question.audioUrl, question.targetWord]);

  const handleReplay = () => {
    audioEngine.speakWordAsset(question.audioUrl, question.targetWord);
    inputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback === 'correct') return;

    const cleaned = typed.trim().toUpperCase();
    if (!cleaned) return;

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (cleaned === question.targetWord.toUpperCase()) {
      setFeedback('correct');
      setHintText('');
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
    } else {
      setFeedback('wrong');
      audioEngine.playSfx('tryAgain');

      if (nextAttempts === 1) {
        setHintText('Try again.');
      } else if (nextAttempts === 2) {
        setHintText('Listen to the word again.');
        setTimeout(() => {
          audioEngine.speakWordAsset(question.audioUrl, question.targetWord);
        }, 250);
      } else {
        setHintText(`Hint: The first letter is ${question.targetWord[0]}.`);
      }

      inputRef.current?.focus();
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
  const displayChars = typed.trim().toUpperCase().split('');

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center gap-6">
      {/* Progress & Header */}
      <div className="w-full flex items-center justify-between gap-3">
        <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 font-extrabold text-xs uppercase tracking-wider">
          Group {groupId} · Activity 3 · Listen &amp; Spell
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

      {/* Audio Prompt */}
      <div className="flex flex-col items-center gap-3 text-center">
        <p className="font-display text-lg sm:text-xl font-extrabold text-slate-800">
          🔊 Listen to the word.
        </p>
        <button
          type="button"
          onClick={handleReplay}
          aria-label="Replay word audio"
          className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-900 font-extrabold text-base shadow-md transition"
        >
          <Volume2 className="w-5 h-5" />
          <span>Play Word</span>
        </button>
      </div>

      {/* Visual Letter Boxes */}
      <div className="relative flex items-center justify-center gap-2.5 sm:gap-3">
        <AnswerConfetti active={feedback === 'correct'} />
        {letters.map((_, idx) => {
          const ch = displayChars[idx] ?? '';
          return (
            <div
              key={`${question.id}-slot-${idx}`}
              className={`w-14 h-16 sm:w-18 sm:h-20 rounded-2xl border-4 font-display text-3xl sm:text-4xl font-extrabold flex items-center justify-center transition ${
                feedback === 'correct'
                  ? 'animate-success-pop border-emerald-500 bg-emerald-50 text-emerald-700'
                  : feedback === 'wrong'
                    ? 'animate-shake-gentle border-rose-500 bg-rose-50 text-rose-700'
                    : ch
                      ? 'border-sky-400 bg-sky-50 text-slate-900'
                      : 'border-dashed border-slate-300 bg-slate-50 text-slate-300'
              }`}
            >
              {ch || '_'}
            </div>
          );
        })}
      </div>

      {/* Mobile-friendly Typing Form */}
      <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col gap-3">
        <input
          ref={inputRef}
          type="text"
          value={typed}
          disabled={feedback === 'correct'}
          onChange={(e) => {
            setTyped(e.target.value);
            if (feedback === 'wrong') setFeedback('none');
          }}
          placeholder="Type the word..."
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          aria-label="Type the spelling of the word"
          className={`w-full px-5 py-4 rounded-2xl border-4 text-center font-display text-2xl sm:text-3xl font-extrabold tracking-widest uppercase outline-none transition ${
            feedback === 'correct'
              ? 'animate-success-pop border-emerald-500 bg-emerald-50 text-emerald-700'
              : feedback === 'wrong'
                ? 'animate-shake-gentle border-rose-500 bg-rose-50 text-rose-700'
                : 'border-slate-200 bg-white focus:border-sky-500 text-slate-900'
          }`}
        />

        {feedback !== 'correct' && (
          <button
            type="submit"
            disabled={!typed.trim()}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-sky-500 hover:bg-sky-400 disabled:bg-slate-200 disabled:text-slate-400 active:scale-95 text-white font-extrabold text-lg shadow-sm transition"
          >
            <Check className="w-5 h-5" />
            <span>Check Spelling</span>
          </button>
        )}
      </form>

      {/* Progressive Hints */}
      <div className="relative min-h-[44px] flex items-center justify-center text-center">
        {feedback !== 'correct' && hintText && (
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-100 text-amber-900 font-extrabold text-sm sm:text-base">
            <Lightbulb className="w-4 h-4 shrink-0" />
            <span>{hintText}</span>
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
        <span>{isLast ? `Finish Group ${groupId}` : 'Next Word'}</span>
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};
