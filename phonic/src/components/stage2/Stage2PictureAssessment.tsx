import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, RotateCcw, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import type {
  Stage2PracticeActivityProgress,
  Stage2PracticeQuestionOutcome,
} from '../../store/AppContext';
import {
  LEVEL8_ALL_PICTURE_QUESTIONS,
  buildRandomizedStage2PictureOptions,
} from './stage2PictureData';

interface Stage2PictureAssessmentProps {
  customQuestions?: typeof LEVEL8_ALL_PICTURE_QUESTIONS;
  savedProgress?: Stage2PracticeActivityProgress;
  onQuestionResult: (outcome: Stage2PracticeQuestionOutcome, deltaMs: number) => void;
  onComplete: (totalTimeSpentMs: number) => void;
  onBackToRoadmap: () => void;
}

export const Stage2PictureAssessment: React.FC<Stage2PictureAssessmentProps> = ({
  customQuestions,
  savedProgress,
  onQuestionResult,
  onComplete,
  onBackToRoadmap,
}) => {
  const questions = customQuestions ?? LEVEL8_ALL_PICTURE_QUESTIONS;
  const [quizSeed, setQuizSeed] = useState(0);

  const optionsByQuestion = useMemo(
    () => buildRandomizedStage2PictureOptions(questions),
    [quizSeed]
  );

  const [qIdx, setQIdx] = useState<number>(() => {
    if (!savedProgress || savedProgress.completed) return 0;
    const firstTodo = questions.findIndex((q) => !savedProgress.questions?.[q.id]?.completed);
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

  const question = questions[qIdx];
  const options = optionsByQuestion[question.id];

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
      audioEngine.speakWordAsset(question.audioUrl, question.word);
    }, 180);

    return () => {
      clearTimeout(timer);
      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current);
        advanceTimerRef.current = null;
      }
      audioEngine.stopSpeech();
    };
  }, [question.id, question.audioUrl, question.word, showSummary, quizSeed]);

  const handleReplay = () => {
    audioEngine.speakWordAsset(question.audioUrl, question.word);
  };

  const handleSelectOption = (optionId: string, isCorrect: boolean) => {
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
          questionId: question.id,
          targetWord: question.word,
          attempts: nextAttempts,
          retries,
          score,
          correctOnFirstAttempt: retries === 0,
          completed: true,
        },
        deltaMs
      );

      advanceTimerRef.current = setTimeout(() => {
        if (qIdx + 1 < questions.length) {
          setQIdx((i) => i + 1);
        } else {
          onComplete(Date.now() - activityStartRef.current);
          setShowSummary(true);
        }
      }, 950);
    } else {
      setFeedback('wrong');
      audioEngine.playSfx('tryAgain');
    }
  };

  const handleRetryAll = () => {
    activityStartRef.current = Date.now();
    setQuizSeed((s) => s + 1);
    setQIdx(0);
    setShowSummary(false);
  };

  if (showSummary) {
    const maxScore = questions.length * 20; // 200
    const score = Math.min(maxScore, savedProgress?.score ?? 0);
    const correctCount = Math.min(questions.length, savedProgress?.correctCount ?? 0);
    const accuracyPct = Math.min(100, Math.round((score / maxScore) * 100));

    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10 max-w-lg mx-auto flex flex-col items-center text-center gap-6">
        <div className="w-20 h-20 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shadow-sm">
          <Trophy className="w-10 h-10" />
        </div>

        <div className="space-y-1.5">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase tracking-wider">
            Stage 2 Completed
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            AMAZING WORK!
          </h2>
          <p className="text-base font-bold text-slate-600">
            You recognised {correctCount} out of {questions.length} pictures!
          </p>
        </div>

        <div className="w-full rounded-3xl bg-sky-50 border border-sky-200 p-5 flex items-center justify-around">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
              Score
            </div>
            <div className="font-display text-3xl font-extrabold text-slate-900 tabular-nums">
              {score} / {maxScore}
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
            onClick={handleRetryAll}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm sm:text-base transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retry Activity</span>
          </button>

          <button
            type="button"
            onClick={onBackToRoadmap}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
          >
            <span>Back to Roadmap</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8 max-w-2xl mx-auto flex flex-col items-center gap-5">
      {/* Top Bar */}
      <div className="w-full flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToRoadmap}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>

        <span className="px-3.5 py-1 rounded-full bg-violet-50 text-violet-700 font-extrabold text-xs uppercase tracking-wider">
          Level 24 · Picture Recognition
        </span>

        <span className="text-xs sm:text-sm font-extrabold text-slate-500 tabular-nums">
          {qIdx + 1} / {questions.length}
        </span>
      </div>

      {/* 10-Question Progress Bar */}
      <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-emerald-500 rounded-full transition-all duration-300"
          style={{
            width: `${((qIdx + (feedback === 'correct' ? 1 : 0)) / questions.length) * 100}%`,
          }}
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
              onClick={() => handleSelectOption(opt.id, opt.isCorrect)}
              aria-label="Picture choice"
              className={`relative aspect-square rounded-3xl border-4 overflow-hidden flex items-center justify-center transition-all duration-200 active:scale-95 ${
                opt.bgClass ?? 'bg-[#FFF9EC]'
              } ${
                isRight
                  ? 'animate-success-pop border-emerald-500 ring-4 ring-emerald-200 scale-[1.03] shadow-lg'
                  : isWrong
                    ? 'animate-shake-gentle border-rose-500 ring-4 ring-rose-100 opacity-85'
                    : `${opt.borderClass ?? 'border-slate-200'} hover:border-sky-400 shadow-sm`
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
      <div className="relative min-h-[36px] flex items-center justify-center">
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
