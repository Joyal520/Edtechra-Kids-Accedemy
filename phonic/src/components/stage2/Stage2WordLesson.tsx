import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Volume2,
} from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import type { Stage2WordGroupId } from '../../store/AppContext';
import { getStage2WordGroup, type Stage2WordEntry } from './stage2WordGroups';

interface Stage2WordLessonProps {
  groupId: number;
  customWords?: Stage2WordEntry[];
  badgeLabel?: string;
  completeButtonLabel?: string;
  backButtonLabel?: string;
  summaryBackLabel?: string;
  specialWordNotes?: Record<string, string>;
  completedEntryIds: string[];
  onWordCompleted: (entryId: string, word: string, totalWordsInGroup: number) => void;
  onStartPractice: () => void;
  onBackToGroups: () => void;
}

function getTileSizeClasses(count: number): {
  tile: string;
  text: string;
  plus: string;
  icon: string;
  gap: string;
} {
  if (count <= 2) {
    return {
      tile: 'w-28 h-28 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-[28px] sm:rounded-[34px]',
      text: 'text-5xl sm:text-7xl md:text-8xl',
      plus: 'text-2xl sm:text-4xl',
      icon: 'w-5 h-5 sm:w-6 sm:h-6 top-3 right-3',
      gap: 'gap-3 sm:gap-5',
    };
  }
  if (count === 3) {
    return {
      tile: 'w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-[24px] sm:rounded-[30px]',
      text: 'text-4xl sm:text-6xl md:text-7xl',
      plus: 'text-xl sm:text-3xl',
      icon: 'w-4 h-4 sm:w-5 sm:h-5 top-2.5 right-2.5',
      gap: 'gap-2 sm:gap-3.5',
    };
  }
  if (count === 4) {
    return {
      tile: 'w-[70px] h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-[20px] sm:rounded-[26px]',
      text: 'text-3xl sm:text-5xl md:text-6xl',
      plus: 'text-lg sm:text-2xl',
      icon: 'w-3.5 h-3.5 sm:w-4 sm:h-4 top-2 right-2',
      gap: 'gap-1.5 sm:gap-2.5',
    };
  }
  // 5+ graphemes: compact single horizontal row with zero wrapping/overflow
  return {
    tile: 'w-14 h-16 sm:w-22 sm:h-24 md:w-24 md:h-26 rounded-2xl sm:rounded-[22px]',
    text: 'text-2xl sm:text-4xl md:text-5xl',
    plus: 'text-sm sm:text-xl',
    icon: 'w-3 h-3 sm:w-3.5 sm:h-3.5 top-1.5 right-1.5',
    gap: 'gap-1 sm:gap-2',
  };
}

export const Stage2WordLesson: React.FC<Stage2WordLessonProps> = ({
  groupId,
  customWords,
  completeButtonLabel = 'Start Practice',
  summaryBackLabel = 'Roadmap',
  specialWordNotes,
  completedEntryIds,
  onWordCompleted,
  onStartPractice,
  onBackToGroups,
}) => {
  const words = customWords ?? getStage2WordGroup(groupId as Stage2WordGroupId).words;

  const [wordIdx, setWordIdx] = useState<number>(() => {
    const firstTodo = words.findIndex((w) => !completedEntryIds.includes(w.entryId));
    return firstTodo >= 0 ? firstTodo : 0;
  });
  const [showGroupSummary, setShowGroupSummary] = useState(false);

  const [activeLetterIdx, setActiveLetterIdx] = useState<number | null>(null);
  const [seqProgress, setSeqProgress] = useState<number>(0);
  const [highlightedIndices, setHighlightedIndices] = useState<number[]>([]);
  const [isBlended, setIsBlended] = useState<boolean>(false);
  const [wordCelebrated, setWordCelebrated] = useState<boolean>(false);

  const actionTokenRef = useRef(0);
  const entry = words[wordIdx];
  const graphemes = entry.graphemes;
  const sizing = getTileSizeClasses(graphemes.length);

  useEffect(() => {
    const firstTodo = words.findIndex((w) => !completedEntryIds.includes(w.entryId));
    setWordIdx(firstTodo >= 0 ? firstTodo : 0);
    setShowGroupSummary(false);
  }, [groupId]);

  useEffect(() => {
    actionTokenRef.current += 1;
    audioEngine.stopSpeech();
    setActiveLetterIdx(null);
    setSeqProgress(0);
    setHighlightedIndices([]);
    setIsBlended(false);
    setWordCelebrated(false);

    return () => {
      actionTokenRef.current += 1;
      audioEngine.stopSpeech();
    };
  }, [wordIdx, groupId]);

  const triggerAutomaticBlend = (token: number) => {
    if (token !== actionTokenRef.current) return;
    setActiveLetterIdx(null);
    setIsBlended(true);
    setWordCelebrated(true);
    audioEngine.playSfx('fanfare');
    onWordCompleted(entry.entryId, entry.word, words.length);
    audioEngine.speakWordAsset(entry.audioUrl, entry.word, {
      onEnd: () => {
        if (token !== actionTokenRef.current) return;
      },
    });
  };

  const handleTileTap = (idx: number) => {
    const token = ++actionTokenRef.current;
    setIsBlended(false);
    setWordCelebrated(false);
    setActiveLetterIdx(idx);
    audioEngine.playSfx('pop');

    let nextSeq = 0;
    if (idx === seqProgress) {
      nextSeq = seqProgress + 1;
    } else if (idx === 0) {
      nextSeq = 1;
    } else {
      nextSeq = 0;
    }
    setSeqProgress(nextSeq);
    setHighlightedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));

    const isCompletingSequence = nextSeq === graphemes.length;
    const gKey = graphemes[idx].toLowerCase();
    const multiSeq = gKey === 'x' ? ['k', 's'] : gKey === 'qu' ? ['k', 'w'] : null;

    if (multiSeq) {
      audioEngine.speakPhoneme(multiSeq[0], false, () => {
        if (token !== actionTokenRef.current) return;
        audioEngine.speakPhoneme(multiSeq[1], false, () => {
          if (token !== actionTokenRef.current) return;
          setActiveLetterIdx(null);
          if (isCompletingSequence) {
            triggerAutomaticBlend(token);
          }
        });
      });
    } else {
      audioEngine.speakPhoneme(graphemes[idx], false, () => {
        if (token !== actionTokenRef.current) return;
        setActiveLetterIdx(null);
        if (isCompletingSequence) {
          triggerAutomaticBlend(token);
        }
      });
    }
  };

  const handleListenWord = () => {
    const token = ++actionTokenRef.current;
    setActiveLetterIdx(null);
    setIsBlended(true);
    setWordCelebrated(true);
    audioEngine.speakWordAsset(entry.audioUrl, entry.word, {
      onEnd: () => {
        if (token !== actionTokenRef.current) return;
      },
    });
  };

  const handleResetWord = () => {
    actionTokenRef.current += 1;
    audioEngine.stopSpeech();
    setActiveLetterIdx(null);
    setSeqProgress(0);
    setHighlightedIndices([]);
    setIsBlended(false);
    setWordCelebrated(false);
  };

  const completedInGroup = words.filter((w) => completedEntryIds.includes(w.entryId)).length;
  const progressPct = Math.round((completedInGroup / Math.max(1, words.length)) * 100);
  const allWordsDone = completedInGroup >= words.length;
  const isLastWord = wordIdx === words.length - 1;
  const visibleStars = Math.min(words.length, 5);
  const filledStars = Math.round((completedInGroup / Math.max(1, words.length)) * visibleStars);

  if (showGroupSummary) {
    return (
      <div className="min-h-[calc(100vh-2.5rem)] flex items-center justify-center">
        <div className="w-full max-w-xl rounded-[36px] bg-white border border-slate-200/80 shadow-lg p-6 sm:p-10 flex flex-col items-center text-center gap-6">
          <div className="w-20 h-20 rounded-full bg-[#FFC629]/25 text-[#092B67] flex items-center justify-center shadow-sm">
            <Trophy className="w-10 h-10 text-[#D49B22]" />
          </div>

          <div className="space-y-1">
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#092B67]">
              Well Done!
            </div>
            <p className="text-sm sm:text-base font-bold text-emerald-600">
              All {words.length} words blended! Ready for practice?
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 max-w-md">
            {words.map((w) => (
              <span
                key={w.entryId}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold"
              >
                <span>{w.display}</span>
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 w-full max-w-md pt-2">
            <button
              type="button"
              onClick={onBackToGroups}
              className="cursor-pointer px-5 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#092B67] font-extrabold text-sm sm:text-base transition"
            >
              {summaryBackLabel}
            </button>

            <button
              type="button"
              onClick={onStartPractice}
              className="flex-1 cursor-pointer inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1261C9] hover:bg-[#092B67] active:scale-95 text-white font-extrabold text-base shadow-md transition"
            >
              <span>{completeButtonLabel}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-2rem)] w-full flex items-center justify-center py-2">
      <div className="w-full max-w-4xl min-h-[min(620px,calc(100vh-2.5rem))] bg-white rounded-[36px] border border-[#1261C9]/15 shadow-[0_20px_60px_rgba(9,43,103,0.08)] px-5 py-6 sm:px-10 sm:py-8 flex flex-col items-center justify-between gap-6">
        {/* 1. Minimal Distraction-Free Top Bar */}
        <div className="w-full flex items-center justify-between gap-3 sm:gap-5 pr-10 sm:pr-12">
          <button
            type="button"
            onClick={onBackToGroups}
            className="shrink-0 cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1261C9] hover:bg-[#092B67] active:scale-95 text-white font-extrabold text-sm shadow-sm transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <div className="flex-1 max-w-sm h-3.5 rounded-full bg-slate-100 overflow-hidden shadow-inner">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <span className="text-xs sm:text-sm font-extrabold text-[#092B67] tabular-nums whitespace-nowrap">
              Word {wordIdx + 1} of {words.length}
            </span>
            <div className="hidden sm:flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: visibleStars }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`w-4 h-4 ${
                    idx < filledStars
                      ? 'fill-[#FFC629] text-[#E0A800]'
                      : 'fill-transparent text-slate-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 2. Centered Enlarged Letter Tiles */}
        <div className="w-full flex-1 flex flex-col items-center justify-center gap-6 sm:gap-7 py-2">
          <div
            className={`w-full flex flex-nowrap items-center justify-center transition-all duration-500 ${
              isBlended ? 'gap-1 sm:gap-2' : sizing.gap
            }`}
          >
            {graphemes.map((g, idx) => {
              const isActive = activeLetterIdx === idx;
              const isHighlighted = highlightedIndices.includes(idx) || idx < seqProgress;
              const isSplitDigraph = /^[aeiou]_e$/i.test(g);
              const label = isSplitDigraph ? `${g[0].toUpperCase()}·E` : g.toUpperCase();

              return (
                <React.Fragment key={`${entry.entryId}-${idx}`}>
                  {idx > 0 && !isBlended && (
                    <span
                      aria-hidden="true"
                      className={`font-display font-extrabold text-slate-300 select-none shrink-0 ${sizing.plus}`}
                    >
                      +
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleTileTap(idx)}
                    aria-label={`Sound ${label}`}
                    className={`relative shrink-0 cursor-pointer border-4 font-display font-extrabold flex items-center justify-center transition-all duration-200 select-none ${sizing.tile} ${sizing.text} ${
                      isBlended
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-700 scale-105 shadow-md'
                        : isActive
                          ? 'border-[#38BDF8] bg-[#E0F2FE] text-[#092B67] scale-105 -translate-y-1.5 shadow-lg ring-4 ring-[#BAE6FD]'
                          : isHighlighted
                            ? 'border-[#7DD3FC] bg-[#F0F9FF] text-[#092B67] shadow-md'
                            : 'border-slate-200 bg-white text-[#092B67] shadow-sm hover:border-[#7DD3FC] hover:bg-[#F8FCFF] hover:shadow-md'
                    }`}
                  >
                    <Volume2
                      aria-hidden="true"
                      className={`absolute transition-colors ${sizing.icon} ${
                        isActive ? 'text-[#0284C7]' : 'text-slate-300'
                      }`}
                    />
                    {isSplitDigraph ? (
                      <span className="inline-flex flex-col items-center leading-none">
                        <svg
                          viewBox="0 0 60 14"
                          className="w-10 sm:w-14 h-3 mb-0.5 overflow-visible"
                          aria-hidden="true"
                        >
                          <path
                            d="M 8 12 Q 30 -2 52 12"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                        </svg>
                        <span>{label}</span>
                      </span>
                    ) : (
                      label
                    )}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          {specialWordNotes?.[entry.word] && (
            <div className="px-4 py-1.5 rounded-full bg-[#FFC629]/20 border border-[#FFC629]/60 text-[#092B67] font-extrabold text-xs sm:text-sm text-center">
              {specialWordNotes[entry.word]}
            </div>
          )}

          {/* Friendly Instruction OR Blended Word Banner */}
          <div className="min-h-[52px] flex items-center justify-center">
            {isBlended ? (
              <div
                className={`inline-flex items-center gap-2 px-7 py-2 rounded-full bg-emerald-500 text-white font-display text-2xl sm:text-3xl font-extrabold tracking-wider shadow-md ${
                  wordCelebrated ? 'animate-bounce' : ''
                }`}
              >
                <Sparkles className="w-5 h-5" />
                <span>{entry.display}</span>
              </div>
            ) : (
              <p className="font-display text-lg sm:text-2xl font-semibold text-[#092B67]/75 text-center">
                Tap each letter to blend!
              </p>
            )}
          </div>
        </div>

        {/* 3. Clean Single Bottom Control Row */}
        <div className="w-full flex flex-wrap items-center justify-center gap-3 sm:gap-5 pt-2">
          <button
            type="button"
            onClick={handleListenWord}
            aria-label="Listen to full word"
            className="cursor-pointer inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-[#1261C9]/25 bg-white hover:bg-[#F1F7FF] active:scale-95 text-[#1261C9] font-extrabold text-base transition"
          >
            <Volume2 className="w-5 h-5" />
            <span>Listen</span>
          </button>

          {isLastWord ? (
            <button
              type="button"
              disabled={!allWordsDone}
              onClick={() => setShowGroupSummary(true)}
              className="cursor-pointer inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#1261C9] hover:bg-[#092B67] disabled:bg-slate-200 disabled:text-slate-400 active:scale-95 text-white font-extrabold text-base shadow-md transition"
            >
              <span>{allWordsDone ? completeButtonLabel : `Blend all ${words.length} words`}</span>
              {allWordsDone && <ArrowRight className="w-5 h-5" />}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setWordIdx((i) => i + 1)}
              className="cursor-pointer inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#1261C9] hover:bg-[#092B67] active:scale-95 text-white font-extrabold text-base shadow-md transition"
            >
              <span>Next Word</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}

          <button
            type="button"
            onClick={handleResetWord}
            aria-label="Restart word blending"
            className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-slate-500 hover:text-[#092B67] hover:bg-slate-100 active:scale-95 font-bold text-sm transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Restart</span>
          </button>
        </div>
      </div>
    </div>
  );
};
