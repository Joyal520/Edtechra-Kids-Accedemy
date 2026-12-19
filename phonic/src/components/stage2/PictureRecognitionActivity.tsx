import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, RotateCcw, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import type {
  Stage2PracticeActivityProgress,
  Stage2PracticeQuestionOutcome,
} from '../../store/AppContext';
import {
  GROUP1_PICTURE_ITEMS,
  buildRandomizedQuizOptions,
} from './stage2Group1PictureConfig';

interface PictureRecognitionActivityProps {
  savedProgress?: Stage2PracticeActivityProgress;
  onQuestionResult: (outcome: Stage2PracticeQuestionOutcome, deltaMs: number) => void;
  onComplete: (totalTimeSpentMs: number) => void;
  onContinue: () => void;
}

export const PictureRecognitionActivity: React.FC<PictureRecognitionActivityProps> = ({
  savedProgress,
  onQuestionResult,
  onComplete,
  onContinue,
}) => {
  const items = GROUP1_PICTURE_ITEMS;

  // Freshly randomized 4-picture grid for each of the 10 questions per quiz session
  const [quizSeed, setQuizSeed] = useState(0);
  const optionsByQuestion = useMemo(
    () => buildRandomizedQuizOptions(items),
    [quizSeed]
  );

  const [qIdx, setQIdx] = useState<number>(() => {
    if (!savedProgress || savedProgress.completed) return 0;
    const firstTodo = items.findIndex((it) => !savedProgress.questions?.[it.id]?.completed);
    return firstTodo >= 0 ? firstTodo : 0;
  });
  const [showSummary, setShowSummary] = useState<boolean>(() =>
    Boolean(savedProgress?.completed)
  );
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const activityStartRef = useRef<number>(Date.now());
  const questionStartRef = useRef<number>(Date.now());
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const item = items[qIdx];
  const options = optionsByQuestion[item.id];

  useEffect(() => {
    if (showSummary) return;
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    setAttempts(0);
    setFeedback('none');
    setSelectedOptionId(null);
    questionStartRef.current = Date.now();

    const timer = setTimeout(() => {
      audioEngine.speakWordAsset(item.audioUrl, item.word);
    }, 180);

    return () => {
      clearTimeout(timer);
      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current);
        advanceTimerRef.current = null;
      }
      audioEngine.stopSpeech();
    };
  }, [item.id, item.audioUrl, item.word, showSummary, quizSeed]);

  const handleReplay = () => {
    audioEngine.speakWordAsset(item.audioUrl, item.word);
  };

  const handleSelectPicture = (optionId: string, isCorrect: boolean) => {
    if (feedback === 'correct') return;

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    setSelectedOptionId(optionId);

    if (isCorrect) {
      setFeedback('correct');
      audioEngine.playSfx('correct');

      const deltaMs = Date.now() - questionStartRef.current;
      const retries = Math.max(0, nextAttempts - 1);
      const score = retries === 0 ? 20 : 10;

      onQuestionResult(
        {
          questionId: item.id,
          targetWord: item.word,
          attempts: nextAttempts,
          retries,
          score,
          correctOnFirstAttempt: retries === 0,
          completed: true,
        },
        deltaMs
      );

      advanceTimerRef.current = setTimeout(() => {
        if (qIdx + 1 < items.length) {
          setQIdx((i) => i + 1);
        } else {
          onComplete(Date.now() - activityStartRef.current);
          setShowSummary(true);
        }
      }, 1050);
    } else {
      setFeedback('wrong');
      audioEngine.playSfx('tryAgain');
    }
  };

  const handleRetryQuiz = () => {
    activityStartRef.current = Date.now();
    setQuizSeed((s) => s + 1);
    setQIdx(0);
    setShowSummary(false);
  };

  if (showSummary) {
    const score = savedProgress?.score ?? 0;
    const correctCount = savedProgress?.correctCount ?? 0;
    const accuracyPct = Math.round((score / 200) * 100);

    return (
      <div className="w-full max-w-md mx-auto flex flex-col items-center text-center gap-6 py-4">
        <div className="w-20 h-20 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shadow-sm">
          <Trophy className="w-10 h-10" />
        </div>

        <div className="space-y-1.5">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            AMAZING WORK!
          </h2>
          <p className="text-base font-bold text-slate-600">
            You recognised {correctCount} out of {items.length} pictures!
          </p>
        </div>

        <div className="w-full rounded-3xl bg-sky-50 border border-sky-200 p-5 flex items-center justify-around">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
              Score
            </div>
            <div className="font-display text-3xl font-extrabold text-slate-900 tabular-nums">
              {score} / 200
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

        <div className="w-full flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleRetryQuiz}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm sm:text-base transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retry Activity</span>
          </button>

          <button
            type="button"
            onClick={onContinue}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
          >
            <span>Continue</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center gap-5">
      {/* Header & Progress */}
      <div className="w-full flex items-center justify-between gap-3">
        <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 font-extrabold text-xs uppercase tracking-wider">
          Group 1 · Picture Recognition
        </span>
        <span className="text-xs sm:text-sm font-extrabold text-slate-500 tabular-nums">
          Question {qIdx + 1} / {items.length}
        </span>
      </div>

      <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-sky-500 rounded-full transition-all duration-300"
          style={{ width: `${((qIdx + (feedback === 'correct' ? 1 : 0)) / items.length) * 100}%` }}
        />
      </div>

      {/* Audio Prompt */}
      <div className="flex flex-col items-center gap-2.5 text-center">
        <p className="font-display text-lg sm:text-xl font-extrabold text-slate-800">
          Listen carefully. Tap the correct picture.
        </p>
        <button
          type="button"
          onClick={handleReplay}
          aria-label="Replay word audio"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-900 font-extrabold text-sm sm:text-base shadow-sm transition"
        >
          <Volume2 className="w-5 h-5" />
          <span>Play Word</span>
        </button>
      </div>

      {/* 2x2 Picture Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full max-w-md">
        {options.map((opt) => {
          const isSelected = selectedOptionId === opt.id;
          const isRight = feedback === 'correct' && opt.isCorrect;
          const isWrong = feedback === 'wrong' && isSelected && !opt.isCorrect;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelectPicture(opt.id, opt.isCorrect)}
              aria-label="Picture choice"
              className={`relative aspect-square rounded-3xl border-4 overflow-hidden bg-[#FFF9EC] transition-all duration-200 active:scale-95 ${
                isRight
                  ? 'animate-success-pop border-emerald-500 ring-4 ring-emerald-200 scale-[1.03] shadow-lg'
                  : isWrong
                    ? 'animate-shake-gentle border-rose-500 ring-4 ring-rose-100 opacity-85'
                    : 'border-slate-200 hover:border-sky-400 shadow-sm'
              }`}
            >
              <AnswerConfetti active={isRight} />
              <img
                src={opt.imageUrl}
                alt="Illustration option"
                className="w-full h-full object-cover"
                draggable={false}
              />
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      <div className="min-h-[36px] flex items-center justify-center">
        {feedback === 'wrong' && (
          <span className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-sm">
            <RotateCcw className="w-4 h-4" />
            <span>Try again! Listen and tap the matching picture.</span>
          </span>
        )}
      </div>
    </div>
  );
};
