import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import type {
  Stage2PracticeActivityProgress,
  Stage2PracticeQuestionOutcome,
} from '../../store/AppContext';
import {
  STAGE3_IMAGE_RECOGNITION_ITEMS,
  buildRandomizedStage3Challenge,
} from './stage3PictureRecognitionData';

export interface ImageRecognitionOption {
  id: string;
  imageUrl: string;
  isCorrect: boolean;
  label?: string;
}

export interface ImageRecognitionItem {
  id: string;
  word: string;
  slug?: string;
  displayWord?: string;
  targetImage: string;
  audioUrl: string;
}

export interface ImageRecognitionChallengeQuestion<
  TItem extends ImageRecognitionItem = ImageRecognitionItem,
> {
  item: TItem;
  options: ImageRecognitionOption[];
}

interface Stage3ImageRecognitionViewProps<
  TItem extends ImageRecognitionItem = ImageRecognitionItem,
> {
  mode: 'learn' | 'challenge';
  learnCompleted: boolean;
  reviewedIds: string[];
  challengeProgress?: Stage2PracticeActivityProgress;
  onLearnItemViewed: (itemId: string) => void;
  onLearnComplete: () => void;
  onStartChallenge: () => void;
  onChallengeQuestionResult: (outcome: Stage2PracticeQuestionOutcome, deltaMs: number) => void;
  onChallengeComplete: (totalTimeSpentMs: number) => void;
  onBackToRoadmap: () => void;
  items?: TItem[];
  buildChallenge?: (items: TItem[]) => ImageRecognitionChallengeQuestion<TItem>[];
  stageCompletedLabel?: string;
}

export function Stage3ImageRecognitionView<
  TItem extends ImageRecognitionItem = ImageRecognitionItem,
>({
  mode,
  learnCompleted,
  reviewedIds,
  challengeProgress,
  onLearnItemViewed,
  onLearnComplete,
  onStartChallenge,
  onChallengeQuestionResult,
  onChallengeComplete,
  onBackToRoadmap,
  items = STAGE3_IMAGE_RECOGNITION_ITEMS as unknown as TItem[],
  buildChallenge = buildRandomizedStage3Challenge as unknown as (
    items: TItem[]
  ) => ImageRecognitionChallengeQuestion<TItem>[],
  stageCompletedLabel = 'Stage 3 Completed',
}: Stage3ImageRecognitionViewProps<TItem>) {

  // --- ACTIVITY A: IMAGE RECOGNITION — LEARN ---
  const [learnIdx, setLearnIdx] = useState<number>(() => {
    const firstTodo = items.findIndex((it) => !reviewedIds.includes(it.id));
    return firstTodo >= 0 ? firstTodo : 0;
  });
  const [showLearnDone, setShowLearnDone] = useState(false);

  const currentLearnItem = items[learnIdx];

  useEffect(() => {
    if (mode !== 'learn' || showLearnDone) return;
    onLearnItemViewed(currentLearnItem.id);
    const timer = setTimeout(() => {
      audioEngine.speakWordAsset(currentLearnItem.audioUrl, currentLearnItem.word);
    }, 180);
    return () => {
      clearTimeout(timer);
      audioEngine.stopSpeech();
    };
  }, [mode, showLearnDone, currentLearnItem.id, currentLearnItem.audioUrl, currentLearnItem.word]);

  // --- ACTIVITY B: IMAGE RECOGNITION — CHALLENGE ---
  const [quizSeed, setQuizSeed] = useState(0);
  const challengeQuestions = useMemo(
    () => buildChallenge(items),
    [buildChallenge, items, quizSeed]
  );

  const [qIdx, setQIdx] = useState<number>(() => {
    if (!challengeProgress || challengeProgress.completed) return 0;
    const firstTodo = challengeQuestions.findIndex(
      (q) => !challengeProgress.questions?.[q.item.id]?.completed
    );
    return firstTodo >= 0 ? firstTodo : 0;
  });
  const [showChallengeSummary, setShowChallengeSummary] = useState<boolean>(
    () => mode === 'challenge' && Boolean(challengeProgress?.completed)
  );
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const challengeStartRef = useRef<number>(Date.now());
  const questionStartRef = useRef<number>(Date.now());
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentChallenge = challengeQuestions[qIdx];

  useEffect(() => {
    if (mode !== 'challenge' || showChallengeSummary) return;
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    setAttempts(0);
    setFeedback('none');
    setSelectedOptionId(null);
    questionStartRef.current = Date.now();

    const timer = setTimeout(() => {
      audioEngine.speakWordAsset(
        currentChallenge.item.audioUrl,
        currentChallenge.item.word
      );
    }, 180);

    return () => {
      clearTimeout(timer);
      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current);
        advanceTimerRef.current = null;
      }
      audioEngine.stopSpeech();
    };
  }, [
    mode,
    showChallengeSummary,
    currentChallenge.item.id,
    currentChallenge.item.audioUrl,
    currentChallenge.item.word,
    quizSeed,
  ]);

  const handleSelectChallengeOption = (optionId: string, isCorrect: boolean) => {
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

      onChallengeQuestionResult(
        {
          questionId: currentChallenge.item.id,
          targetWord: currentChallenge.item.word,
          attempts: nextAttempts,
          retries,
          score,
          correctOnFirstAttempt: retries === 0,
          completed: true,
        },
        deltaMs
      );

      advanceTimerRef.current = setTimeout(() => {
        if (qIdx + 1 < challengeQuestions.length) {
          setQIdx((i) => i + 1);
        } else {
          onChallengeComplete(Date.now() - challengeStartRef.current);
          setShowChallengeSummary(true);
        }
      }, 950);
    } else {
      setFeedback('wrong');
      audioEngine.playSfx('tryAgain');
    }
  };

  if (mode === 'learn') {
    if (showLearnDone) {
      return (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10 max-w-lg mx-auto flex flex-col items-center text-center gap-6">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm">
            <Sparkles className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#172554]">
              WELL DONE!
            </h2>
            <p className="text-base font-bold text-slate-600">
              You reviewed all 10 pictures. Ready for the Image Recognition Challenge!
            </p>
          </div>

          <div className="w-full flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => {
                setShowLearnDone(false);
                setLearnIdx(0);
              }}
              className="px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm sm:text-base transition"
            >
              Replay Lesson
            </button>

            <button
              type="button"
              onClick={onStartChallenge}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#22C55E] hover:bg-emerald-500 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
            >
              <span>Start Challenge</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8 max-w-xl mx-auto flex flex-col items-center gap-6">
        <div className="w-full flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToRoadmap}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Roadmap</span>
          </button>

          <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 font-extrabold text-xs uppercase tracking-wider">
            Image Recognition · Learn
          </span>

          <span className="text-xs sm:text-sm font-extrabold text-slate-500 tabular-nums">
            {learnIdx + 1}/{items.length}
          </span>
        </div>

        <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-sky-500 rounded-full transition-all duration-300"
            style={{ width: `${((learnIdx + 1) / items.length) * 100}%` }}
          />
        </div>

        {/* Large Individual Picture + Target Word */}
        <div className="flex flex-col items-center gap-4 py-2">
          <div className="w-60 h-60 sm:w-72 sm:h-72 rounded-3xl border-4 border-sky-100 bg-[#FFF9EC] overflow-hidden shadow-sm transition-all duration-300">
            <img
              key={currentLearnItem.id}
              src={currentLearnItem.targetImage}
              alt={currentLearnItem.word}
              className="w-full h-full object-cover animate-pop-in"
              draggable={false}
            />
          </div>

          <div className="px-8 py-2.5 rounded-2xl bg-sky-50 border-2 border-sky-200 font-display text-4xl sm:text-5xl font-extrabold text-[#172554] tracking-wider">
            {currentLearnItem.slug ?? currentLearnItem.word}
          </div>

          <button
            type="button"
            onClick={() =>
              audioEngine.speakWordAsset(currentLearnItem.audioUrl, currentLearnItem.word)
            }
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-900 font-extrabold text-base shadow-sm transition"
          >
            <Volume2 className="w-5 h-5" />
            <span>Listen</span>
          </button>
        </div>

        {/* Previous / Next Navigation */}
        <div className="w-full max-w-md flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => learnIdx > 0 && setLearnIdx((i) => i - 1)}
            disabled={learnIdx === 0}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-35 text-slate-700 font-extrabold text-base transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>

          {learnIdx < items.length - 1 ? (
            <button
              type="button"
              onClick={() => setLearnIdx((i) => i + 1)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-400 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
            >
              <span>Next Word</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onLearnComplete();
                setShowLearnDone(true);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#22C55E] hover:bg-emerald-500 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
            >
              <span>{learnCompleted ? 'Start Challenge' : 'Complete Lesson'}</span>
              <Check className="w-5 h-5 stroke-[3]" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // --- ACTIVITY B: CHALLENGE ---
  if (showChallengeSummary) {
    const score = challengeProgress?.score ?? 0;
    const correctCount = challengeProgress?.correctCount ?? 0;
    const maxScore = challengeQuestions.length * 20;
    const accuracyPct = Math.round((score / maxScore) * 100);

    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10 max-w-lg mx-auto flex flex-col items-center text-center gap-6">
        <div className="w-20 h-20 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shadow-sm">
          <Trophy className="w-10 h-10" />
        </div>

        <div className="space-y-1.5">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase tracking-wider">
            {stageCompletedLabel}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#172554]">
            AMAZING WORK!
          </h2>
          <p className="text-base font-bold text-slate-600">
            You recognised {correctCount} out of {challengeQuestions.length} pictures!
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
            onClick={() => {
              challengeStartRef.current = Date.now();
              setQuizSeed((s) => s + 1);
              setQIdx(0);
              setShowChallengeSummary(false);
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm sm:text-base transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retry Challenge</span>
          </button>

          <button
            type="button"
            onClick={onBackToRoadmap}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#22C55E] hover:bg-emerald-500 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
          >
            <span>Back to Roadmap</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8 max-w-2xl mx-auto flex flex-col items-center gap-5">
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
          Image Recognition · Challenge
        </span>

        <span className="text-xs sm:text-sm font-extrabold text-slate-500 tabular-nums">
          {qIdx + 1}/{challengeQuestions.length}
        </span>
      </div>

      <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-emerald-500 rounded-full transition-all duration-300"
          style={{
            width: `${((qIdx + (feedback === 'correct' ? 1 : 0)) / challengeQuestions.length) * 100}%`,
          }}
        />
      </div>

      <div className="flex flex-col items-center gap-2.5 text-center">
        <p className="font-display text-lg sm:text-xl font-extrabold text-[#172554]">
          Listen carefully. Tap the correct picture.
        </p>
        <button
          type="button"
          onClick={() =>
            audioEngine.speakWordAsset(
              currentChallenge.item.audioUrl,
              currentChallenge.item.word
            )
          }
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-900 font-extrabold text-sm sm:text-base shadow-sm transition"
        >
          <Volume2 className="w-5 h-5" />
          <span>Play Word</span>
        </button>
      </div>

      {/* 2x2 Image Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full max-w-md">
        {currentChallenge.options.map((opt) => {
          const isSelected = selectedOptionId === opt.id;
          const isRight = feedback === 'correct' && opt.isCorrect;
          const isWrong = feedback === 'wrong' && isSelected && !opt.isCorrect;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelectChallengeOption(opt.id, opt.isCorrect)}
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
