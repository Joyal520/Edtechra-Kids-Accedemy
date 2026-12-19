import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, Sparkles, Trophy, Volume2 } from 'lucide-react';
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

const LETTER_ACCENTS = [
  { active: 'bg-sky-500 border-sky-600 text-white', settled: 'bg-sky-50 border-sky-400 text-sky-900' },
  { active: 'bg-amber-400 border-amber-500 text-slate-900', settled: 'bg-amber-50 border-amber-400 text-amber-900' },
  { active: 'bg-emerald-500 border-emerald-600 text-white', settled: 'bg-emerald-50 border-emerald-400 text-emerald-900' },
  { active: 'bg-violet-500 border-violet-600 text-white', settled: 'bg-violet-50 border-violet-400 text-violet-900' },
];

export const Stage2WordLesson: React.FC<Stage2WordLessonProps> = ({
  groupId,
  customWords,
  badgeLabel,
  completeButtonLabel = 'Start Practice Activities',
  backButtonLabel = 'Groups',
  summaryBackLabel = 'All Groups',
  specialWordNotes,
  completedEntryIds,
  onWordCompleted,
  onStartPractice,
  onBackToGroups,
}) => {
  const words = customWords ?? getStage2WordGroup(groupId as Stage2WordGroupId).words;

  // Start at the first uncompleted word in the group (or 0 if all completed)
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
  const isCurrentWordDone = completedEntryIds.includes(entry.entryId);

  // Reset when switching group
  useEffect(() => {
    const firstTodo = words.findIndex((w) => !completedEntryIds.includes(w.entryId));
    setWordIdx(firstTodo >= 0 ? firstTodo : 0);
    setShowGroupSummary(false);
  }, [groupId]);

  // Reset per-word state when switching words & stop audio on unmount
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

    // Track strict left-to-right sequential tapping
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
    const multiSeq =
      gKey === 'x' ? ['k', 's'] : gKey === 'qu' ? ['k', 'w'] : null;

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
          // Automatically blend & play whole-word recording right after the final phoneme finishes
          triggerAutomaticBlend(token);
        }
      });
    }
  };

  const handleReplayWord = () => {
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
  const allWordsDone = completedInGroup >= words.length;
  const isLastWord = wordIdx === words.length - 1;

  if (showGroupSummary) {
    return (
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-10 flex flex-col items-center text-center gap-6">
        <div className="w-20 h-20 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shadow-sm">
          <Trophy className="w-10 h-10" />
        </div>

        <div className="space-y-1">
          <div className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            GROUP {groupId} WORDS LEARNED
          </div>
          <p className="text-sm sm:text-base font-bold text-emerald-600">
            All {words.length} words blended! Now complete the 3 practice activities.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 max-w-lg">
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
            className="px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm sm:text-base transition"
          >
            {summaryBackLabel}
          </button>

          <button
            type="button"
            onClick={onStartPractice}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
          >
            <span>{completeButtonLabel}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-10rem)] bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8 flex flex-col items-center justify-between gap-5">
      {/* Top Bar */}
      <div className="w-full max-w-2xl flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToGroups}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{backButtonLabel}</span>
        </button>

        <div className="flex-1 max-w-xs h-3 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-300"
            style={{ width: `${Math.round((completedInGroup / words.length) * 100)}%` }}
          />
        </div>

        <span className="text-xs sm:text-sm font-extrabold text-slate-600 tabular-nums whitespace-nowrap">
          Word {wordIdx + 1} of {words.length}
        </span>
      </div>

      {/* Progressive Word Strip (preserves exact order & duplicate positions) */}
      <div className="w-full max-w-2xl flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {words.map((w, idx) => {
          const done = completedEntryIds.includes(w.entryId);
          const current = idx === wordIdx;
          return (
            <button
              key={w.entryId}
              type="button"
              onClick={() => setWordIdx(idx)}
              className={`shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-extrabold transition ${
                current
                  ? 'bg-sky-500 text-white ring-2 ring-sky-200'
                  : done
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span>{w.display}</span>
              {done && <Check className="w-3 h-3 stroke-[3]" />}
            </button>
          );
        })}
      </div>

      {/* Main Word Teaching Canvas */}
      <div className="w-full max-w-xl flex flex-col items-center gap-6 my-auto py-2">
        <div className="flex items-center gap-2">
          <span className="px-4 py-1 rounded-full bg-sky-50 text-sky-700 font-extrabold text-xs uppercase tracking-wider">
            {badgeLabel ?? `Stage 2 · Group ${groupId}`}
          </span>
          {isCurrentWordDone && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>Blended</span>
            </span>
          )}
        </div>

        {entry.narration && (
          <p className="text-sm sm:text-base font-bold text-slate-600 text-center max-w-md">
            {entry.narration}
          </p>
        )}

        {/* Interactive Letter / Grapheme Tiles */}
        <div
          className={`flex items-center justify-center transition-all duration-500 ${
            isBlended ? 'gap-0.5 sm:gap-1' : 'gap-3 sm:gap-5'
          }`}
        >
          {graphemes.map((g, idx) => {
            const isActive = activeLetterIdx === idx;
            const isHighlighted = highlightedIndices.includes(idx) || idx < seqProgress;
            const accent = LETTER_ACCENTS[idx % LETTER_ACCENTS.length];
            const isSplitDigraph = /^[aeiou]_e$/i.test(g);
            const label = isSplitDigraph ? `${g[0].toUpperCase()}·E` : g.toUpperCase();

            return (
              <button
                key={`${entry.entryId}-${idx}`}
                type="button"
                onClick={() => handleTileTap(idx)}
                aria-label={`Sound ${label}`}
                className={`min-w-[68px] h-24 sm:min-w-[96px] sm:h-28 px-3.5 rounded-3xl border-4 font-display text-4xl sm:text-6xl font-extrabold flex items-center justify-center transition-all duration-300 select-none ${
                  isBlended
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-700 scale-105 shadow-md'
                    : isActive
                      ? `${accent.active} scale-110 -translate-y-2 shadow-xl ring-4 ring-amber-200`
                      : isHighlighted
                        ? `${accent.settled} scale-105 shadow-md`
                        : 'border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:shadow-md'
                }`}
              >
                {isSplitDigraph ? (
                  <span className="inline-flex flex-col items-center leading-none">
                    <svg
                      viewBox="0 0 60 14"
                      className="w-12 sm:w-16 h-3 mb-0.5 overflow-visible"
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
            );
          })}
        </div>

        {graphemes.some((g) => g.toLowerCase() === 'x' || g.toLowerCase() === 'qu') && (
          <div className="px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-900 font-extrabold text-xs sm:text-sm text-center">
            {graphemes
              .flatMap((g) => {
                const k = g.toLowerCase();
                if (k === 'x') return ['/k/', '/s/'];
                if (k === 'qu') return ['/k/', '/w/'];
                return [g.toUpperCase()];
              })
              .join(' – ')}
          </div>
        )}

        {specialWordNotes?.[entry.word] && (
          <div className="px-4 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-900 font-extrabold text-xs sm:text-sm text-center">
            {specialWordNotes[entry.word]}
          </div>
        )}

        {/* Prominent Blended Word Display */}
        <div className="min-h-[64px] flex items-center justify-center">
          {isBlended ? (
            <div
              className={`inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-emerald-500 text-white font-display text-3xl sm:text-4xl font-extrabold tracking-wider shadow-lg ${
                wordCelebrated ? 'animate-bounce' : ''
              }`}
            >
              <Sparkles className="w-6 h-6" />
              <span>{entry.display}</span>
            </div>
          ) : (
            <p className="text-xs sm:text-sm font-bold text-slate-400">
              Tap each letter from left to right to blend
            </p>
          )}
        </div>

        {/* Replay & Restart Controls (Automatic blending happens on left-to-right tap) */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleReplayWord}
            aria-label="Replay complete word"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-sky-100 hover:bg-sky-200 active:scale-95 text-sky-900 font-extrabold text-base transition"
          >
            <Volume2 className="w-5 h-5" />
            <span>Hear Word</span>
          </button>

          <button
            type="button"
            onClick={handleResetWord}
            aria-label="Reset blending sequence"
            className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-extrabold text-sm transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Restart</span>
          </button>
        </div>
      </div>

      {/* Bottom Previous / Next Navigation */}
      <div className="w-full max-w-md flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => wordIdx > 0 && setWordIdx((i) => i - 1)}
          disabled={wordIdx === 0}
          className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-35 text-slate-700 font-extrabold text-base transition"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Previous</span>
        </button>

        {isLastWord ? (
          <button
            type="button"
            disabled={!allWordsDone}
            onClick={() => setShowGroupSummary(true)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-200 disabled:text-slate-400 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
          >
            <span>{allWordsDone ? completeButtonLabel : `Blend all ${words.length} words`}</span>
            {allWordsDone && <ArrowRight className="w-5 h-5" />}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setWordIdx((i) => i + 1)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-400 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
          >
            <span>Next Word</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};
