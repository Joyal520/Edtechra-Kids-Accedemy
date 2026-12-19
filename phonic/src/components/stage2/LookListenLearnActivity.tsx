import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import type {
  Stage2PracticeActivityProgress,
  Stage2PracticeQuestionOutcome,
} from '../../store/AppContext';
import {
  fisherYatesShuffle,
} from './stage2Group1PictureConfig';
import {
  STAGE2_PICTURE_ITEMS_BY_GROUP,
  type Stage2PictureQuestion,
} from './stage2PictureData';
import type { Stage2WordGroupId } from '../../store/AppContext';

interface LookListenLearnActivityProps {
  groupId: number;
  customItems?: Stage2PictureQuestion[];
  savedProgress?: Stage2PracticeActivityProgress;
  onQuestionResult: (outcome: Stage2PracticeQuestionOutcome, deltaMs: number) => void;
  onComplete: (totalTimeSpentMs: number) => void;
  onDone: () => void;
}

export const LookListenLearnActivity: React.FC<LookListenLearnActivityProps> = ({
  groupId,
  customItems,
  savedProgress,
  onQuestionResult,
  onComplete,
  onDone,
}) => {
  const items = customItems ?? STAGE2_PICTURE_ITEMS_BY_GROUP[groupId as Stage2WordGroupId];

  const [idx, setIdx] = useState<number>(() => {
    if (!savedProgress) return 0;
    const firstTodo = items.findIndex((it) => !savedProgress.questions?.[it.id]?.completed);
    return firstTodo >= 0 ? firstTodo : 0;
  });
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    if (savedProgress?.questions) {
      for (const [k, v] of Object.entries(savedProgress.questions)) {
        if (v.completed) map[k] = true;
      }
    }
    return map;
  });
  const [showReadyScreen, setShowReadyScreen] = useState<boolean>(
    () => Boolean(savedProgress?.completed)
  );

  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [selectedWord, setSelectedWord] = useState<string | null>(null);

  const activityStartRef = useRef<number>(Date.now());
  const itemStartRef = useRef<number>(Date.now());
  const autoAdvanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const item = items[idx];
  const isCurrentDone = Boolean(completedIds[item.id]);

  // Randomise the 3 word choices for every picture
  const randomizedChoices = useMemo(
    () => fisherYatesShuffle(item.learnWordChoices),
    [item.id]
  );

  useEffect(() => {
    if (showReadyScreen) return;
    if (autoAdvanceRef.current) {
      clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = null;
    }
    setAttempts(0);
    setFeedback(completedIds[item.id] ? 'correct' : 'none');
    setSelectedWord(completedIds[item.id] ? item.word : null);
    itemStartRef.current = Date.now();

    const timer = setTimeout(() => {
      audioEngine.speakWordAsset(item.audioUrl, item.word);
    }, 180);

    return () => {
      clearTimeout(timer);
      if (autoAdvanceRef.current) {
        clearTimeout(autoAdvanceRef.current);
        autoAdvanceRef.current = null;
      }
      audioEngine.stopSpeech();
    };
  }, [item.id, item.audioUrl, item.word, showReadyScreen]);

  const handleReplay = () => {
    audioEngine.speakWordAsset(item.audioUrl, item.word);
  };

  const goNext = () => {
    if (!isCurrentDone && feedback !== 'correct') return;
    if (autoAdvanceRef.current) {
      clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = null;
    }
    if (idx + 1 < items.length) {
      setIdx((i) => i + 1);
    } else {
      onComplete(Date.now() - activityStartRef.current);
      setShowReadyScreen(true);
    }
  };

  const goPrev = () => {
    if (idx > 0) {
      setIdx((i) => i - 1);
    }
  };

  const handlePickWord = (choice: string) => {
    if (feedback === 'correct') return;

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    setSelectedWord(choice);

    if (choice === item.word) {
      setFeedback('correct');
      setCompletedIds((prev) => ({ ...prev, [item.id]: true }));
      audioEngine.playSfx('correct');

      const deltaMs = Date.now() - itemStartRef.current;
      const retries = Math.max(0, nextAttempts - 1);
      onQuestionResult(
        {
          questionId: item.id,
          targetWord: item.word,
          attempts: nextAttempts,
          retries,
          score: retries === 0 ? 10 : 5,
          correctOnFirstAttempt: retries === 0,
          completed: true,
        },
        deltaMs
      );

      autoAdvanceRef.current = setTimeout(() => {
        if (idx + 1 < items.length) {
          setIdx((i) => i + 1);
        } else {
          onComplete(Date.now() - activityStartRef.current);
          setShowReadyScreen(true);
        }
      }, 1050);
    } else {
      setFeedback('wrong');
      audioEngine.playSfx('tryAgain');
      if (nextAttempts >= 2) {
        setTimeout(() => {
          audioEngine.speakWordAsset(item.audioUrl, item.word);
        }, 250);
      }
    }
  };

  // Swipe left -> Next (only when current picture answered), Swipe right -> Previous
  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0 && (isCurrentDone || feedback === 'correct')) {
      goNext();
    } else if (dx > 0) {
      goPrev();
    }
  };

  if (showReadyScreen) {
    return (
      <div className="w-full max-w-md mx-auto flex flex-col items-center text-center gap-6 py-6">
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm">
          <Sparkles className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            WELL DONE!
          </h2>
          <p className="text-base sm:text-lg font-bold text-slate-600">
            Group {groupId} completed!
          </p>
        </div>

        <div className="w-full flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              setShowReadyScreen(false);
              setIdx(0);
            }}
            className="px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm sm:text-base transition"
          >
            Review Pictures
          </button>

          <button
            type="button"
            onClick={onDone}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-white font-extrabold text-base sm:text-lg shadow-sm transition"
          >
            <span>CONTINUE</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full max-w-xl mx-auto flex flex-col items-center gap-5 touch-pan-y select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Header & Progress */}
      <div className="w-full flex items-center justify-between gap-3">
        <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 font-extrabold text-xs uppercase tracking-wider">
          LOOK, LISTEN &amp; LEARN
        </span>
        <span className="text-xs sm:text-sm font-extrabold text-slate-500 tabular-nums">
          Picture {idx + 1} of {items.length}
        </span>
      </div>

      <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-sky-500 rounded-full transition-all duration-300"
          style={{ width: `${((idx + (isCurrentDone ? 1 : 0)) / items.length) * 100}%` }}
        />
      </div>

      <p className="text-sm sm:text-base font-bold text-slate-600 text-center">
        Look at the picture. Listen to the word. Tap the correct word.
      </p>

      {/* Large Illustration + Audio Replay */}
      <div className="relative flex flex-col items-center gap-3">
        <div
          className={`w-56 h-56 sm:w-64 sm:h-64 rounded-3xl border-4 overflow-hidden shadow-sm transition-all duration-300 flex items-center justify-center ${
            item.bgClass ?? 'bg-[#FFF9EC]'
          } ${
            feedback === 'correct'
              ? 'border-emerald-400 scale-[1.03] shadow-md'
              : item.borderClass ?? 'border-slate-200'
          }`}
        >
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={`Picture ${idx + 1}`}
              className="w-full h-full object-cover"
              draggable={false}
            />
          ) : (
            <span className="text-8xl sm:text-9xl select-none" role="img" aria-label={item.word}>
              {item.emoji}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleReplay}
          aria-label="Replay word audio"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-900 font-extrabold text-sm sm:text-base shadow-sm transition"
        >
          <Volume2 className="w-4 h-4" />
          <span>Listen</span>
        </button>
      </div>

      {/* 3 Word Choices */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-md">
        {randomizedChoices.map((choice) => {
          const isSelected = selectedWord === choice;
          const isRight = feedback === 'correct' && choice === item.word;
          const isWrong = feedback === 'wrong' && isSelected;

          return (
            <button
              key={`${item.id}-${choice}`}
              type="button"
              onClick={() => handlePickWord(choice)}
              className={`relative min-h-[68px] sm:min-h-[76px] rounded-2xl border-4 font-display text-2xl sm:text-3xl font-extrabold tracking-wide transition active:scale-95 ${
                isRight
                  ? 'animate-success-pop border-emerald-500 bg-emerald-500 text-white shadow-md scale-105'
                  : isWrong
                    ? 'animate-shake-gentle border-rose-500 bg-rose-50 text-rose-700'
                    : 'border-slate-200 bg-white hover:border-sky-400 hover:bg-sky-50 text-slate-900 shadow-sm'
              }`}
            >
              <AnswerConfetti active={isRight} />
              {choice}
            </button>
          );
        })}
      </div>

      {/* Gentle Feedback */}
      <div className="relative min-h-[36px] flex items-center justify-center">
        {feedback === 'wrong' && (
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-sm">
            <RotateCcw className="w-4 h-4" />
            <span>
              {attempts >= 3
                ? `Hint: Look closely and tap ${item.word}.`
                : 'Try again! Listen and tap the matching word.'}
            </span>
          </span>
        )}
      </div>

      {/* Previous / Next Navigation */}
      <div className="w-full max-w-md flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={goPrev}
          disabled={idx === 0}
          className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-35 text-slate-700 font-extrabold text-sm sm:text-base transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <button
          type="button"
          onClick={goNext}
          disabled={!isCurrentDone && feedback !== 'correct'}
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-400 disabled:bg-slate-200 disabled:text-slate-400 text-white font-extrabold text-sm sm:text-base shadow-sm transition active:scale-95"
        >
          <span>{idx === items.length - 1 ? 'Finish' : 'Next'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
