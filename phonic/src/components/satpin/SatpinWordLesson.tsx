import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { FOUR_LETTER_WORDS, THREE_LETTER_WORDS, TWO_LETTER_WORDS } from './satpinData';

interface SatpinWordLessonProps {
  mode: 'two-letter' | 'three-letter' | 'four-letter';
  onCompleteLesson: (learnedWords: string[]) => void;
  onBack: () => void;
}

const LETTER_ACCENTS = [
  { active: 'bg-sky-500 border-sky-600 text-white', settled: 'bg-sky-50 border-sky-400 text-sky-900' },
  { active: 'bg-amber-400 border-amber-500 text-slate-900', settled: 'bg-amber-50 border-amber-400 text-amber-900' },
  { active: 'bg-emerald-500 border-emerald-600 text-white', settled: 'bg-emerald-50 border-emerald-400 text-emerald-900' },
  { active: 'bg-violet-500 border-violet-600 text-white', settled: 'bg-violet-50 border-violet-400 text-violet-900' },
];

export const SatpinWordLesson: React.FC<SatpinWordLessonProps> = ({
  mode,
  onCompleteLesson,
  onBack,
}) => {
  const words = useMemo(() => {
    if (mode === 'two-letter') return TWO_LETTER_WORDS;
    if (mode === 'three-letter') return THREE_LETTER_WORDS;
    return FOUR_LETTER_WORDS;
  }, [mode]);

  const [wordIdx, setWordIdx] = useState(0);
  const [activeLetterIdx, setActiveLetterIdx] = useState<number | null>(null);
  const [seqProgress, setSeqProgress] = useState<number>(0);
  const [highlightedIndices, setHighlightedIndices] = useState<number[]>([]);
  const [isBlended, setIsBlended] = useState<boolean>(false);
  const [isBlendingSequence, setIsBlendingSequence] = useState<boolean>(false);
  const [wordCelebrated, setWordCelebrated] = useState<boolean>(false);

  const actionTokenRef = useRef(0);
  const word = words[wordIdx];
  const letters = word.toUpperCase().split('');

  // Reset per-word state when switching words
  useEffect(() => {
    actionTokenRef.current += 1;
    audioEngine.stopSpeech();
    setActiveLetterIdx(null);
    setSeqProgress(0);
    setHighlightedIndices([]);
    setIsBlended(false);
    setIsBlendingSequence(false);
    setWordCelebrated(false);
  }, [wordIdx]);

  // Progressive blend chunks for 4-letter words (e.g. S+N -> SN, SN+A -> SNA, SNA+P -> SNAP)
  const fourLetterSteps = useMemo(() => {
    if (mode !== 'four-letter' || letters.length !== 4) return [];
    const [a, b, c, d] = letters;
    return [
      { left: a, right: b, joined: `${a}${b}`, stepThreshold: 2 },
      { left: `${a}${b}`, right: c, joined: `${a}${b}${c}`, stepThreshold: 3 },
      { left: `${a}${b}${c}`, right: d, joined: word.toUpperCase(), stepThreshold: 4 },
    ];
  }, [letters, mode, word]);

  const triggerCompleteBlend = (token: number) => {
    if (token !== actionTokenRef.current) return;
    setActiveLetterIdx(null);
    setIsBlended(true);
    setWordCelebrated(true);
    audioEngine.speakWord(word, false, () => {
      if (token !== actionTokenRef.current) return;
      audioEngine.playSfx('fanfare');
      setIsBlendingSequence(false);
    });
  };

  const handleLetterTap = (idx: number) => {
    const token = ++actionTokenRef.current;
    setIsBlendingSequence(false);
    setIsBlended(false);
    setWordCelebrated(false);
    setActiveLetterIdx(idx);
    audioEngine.playSfx('pop');

    // Determine sequential left-to-right progress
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

    const isCompletingSequence = nextSeq === letters.length;

    audioEngine.speakPhoneme(letters[idx].toLowerCase(), false, () => {
      if (token !== actionTokenRef.current) return;
      setActiveLetterIdx(null);
      if (isCompletingSequence) {
        // Play complete blended word ONLY after the final letter sound finishes
        triggerCompleteBlend(token);
      }
    });
  };

  const handleBlendButton = () => {
    const token = ++actionTokenRef.current;
    setIsBlended(false);
    setWordCelebrated(false);
    setIsBlendingSequence(true);
    setSeqProgress(0);
    setHighlightedIndices([]);

    audioEngine.speakSequence(
      letters.map((l) => l.toLowerCase()),
      word,
      (idx) => {
        if (token !== actionTokenRef.current) return;
        setActiveLetterIdx(idx);
        setSeqProgress(idx + 1);
        setHighlightedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
      },
      () => {
        if (token !== actionTokenRef.current) return;
        setActiveLetterIdx(null);
        setIsBlended(true);
        setWordCelebrated(true);
        setIsBlendingSequence(false);
        audioEngine.playSfx('fanfare');
      }
    );
  };

  const handleReplayWord = () => {
    const token = ++actionTokenRef.current;
    setIsBlendingSequence(false);
    setIsBlended(true);
    setWordCelebrated(true);
    audioEngine.speakWord(word, false, () => {
      if (token !== actionTokenRef.current) return;
    });
  };

  const handleResetWord = () => {
    actionTokenRef.current += 1;
    audioEngine.stopSpeech();
    setActiveLetterIdx(null);
    setSeqProgress(0);
    setHighlightedIndices([]);
    setIsBlended(false);
    setIsBlendingSequence(false);
    setWordCelebrated(false);
  };

  const isLastWord = wordIdx === words.length - 1;
  const levelLabel =
    mode === 'two-letter'
      ? 'Level 2 · Learn Words'
      : mode === 'three-letter'
        ? 'Level 3 · Learn Words'
        : 'Level 4 · Learn Blends';

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8 flex flex-col items-center justify-between gap-6">
      {/* Top Bar */}
      <div className="w-full max-w-xl flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Map</span>
        </button>

        <div className="flex-1 max-w-xs h-3 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-sky-500 rounded-full transition-all duration-300"
            style={{ width: `${((wordIdx + 1) / words.length) * 100}%` }}
          />
        </div>

        <span className="text-xs sm:text-sm font-extrabold text-slate-600 tabular-nums whitespace-nowrap">
          Word {wordIdx + 1} of {words.length}
        </span>
      </div>

      {/* Main Word Teaching Canvas */}
      <div className="w-full max-w-xl flex flex-col items-center gap-6 my-auto">
        <span className="px-4 py-1 rounded-full bg-sky-50 text-sky-700 font-extrabold text-xs uppercase tracking-wider">
          {levelLabel}
        </span>

        {/* Interactive Letter Tiles */}
        <div
          className={`flex items-center justify-center transition-all duration-500 ${
            isBlended ? 'gap-0.5 sm:gap-1' : 'gap-3 sm:gap-5'
          }`}
        >
          {letters.map((ch, idx) => {
            const isActive = activeLetterIdx === idx;
            const isHighlighted = highlightedIndices.includes(idx) || idx < seqProgress;
            const accent = LETTER_ACCENTS[idx % LETTER_ACCENTS.length];

            return (
              <button
                key={`${word}-${idx}`}
                type="button"
                onClick={() => handleLetterTap(idx)}
                aria-label={`Letter ${ch}`}
                className={`min-w-[66px] h-24 sm:min-w-[92px] sm:h-28 px-3 rounded-3xl border-4 font-display text-5xl sm:text-6xl font-extrabold flex items-center justify-center transition-all duration-300 select-none ${
                  isBlended
                    ? 'border-emerald-400 bg-emerald-50 text-emerald-700 scale-105 shadow-md'
                    : isActive
                      ? `${accent.active} scale-115 -translate-y-2 shadow-xl ring-4 ring-amber-200`
                      : isHighlighted
                        ? `${accent.settled} shadow-sm`
                        : 'border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50/40 text-slate-900 shadow-sm active:scale-95'
                }`}
              >
                {ch}
              </button>
            );
          })}
        </div>

        {/* Level 4 Progressive Blend Scaffolding (no artificial vowels) */}
        {mode === 'four-letter' && fourLetterSteps.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {fourLetterSteps.map((step, i) => {
              const reached = isBlended || seqProgress >= step.stepThreshold;
              return (
                <div
                  key={i}
                  className={`px-3 py-1.5 rounded-2xl border text-xs sm:text-sm font-extrabold tracking-wide transition-all ${
                    reached
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 scale-105'
                      : 'border-slate-200 bg-slate-50 text-slate-400'
                  }`}
                >
                  {step.left} + {step.right} → <span className="text-slate-900">{step.joined}</span>
                </div>
              );
            })}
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
              <span>{word.toUpperCase()}</span>
            </div>
          ) : (
            <p className="text-xs sm:text-sm font-bold text-slate-400">
              Tap each letter left to right
            </p>
          )}
        </div>

        {/* Audio Controls: Blend Sounds + Hear Word + Reset */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleBlendButton}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-900 font-extrabold text-base shadow-md transition"
          >
            <Volume2 className="w-5 h-5" />
            <span>{isBlendingSequence ? 'Blending...' : 'Blend Sounds'}</span>
          </button>

          <button
            type="button"
            onClick={handleReplayWord}
            aria-label="Replay complete word"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-sky-100 hover:bg-sky-200 active:scale-95 text-sky-900 font-extrabold text-base transition"
          >
            <Volume2 className="w-5 h-5" />
            <span>Hear Word</span>
          </button>

          <button
            type="button"
            onClick={handleResetWord}
            aria-label="Reset word letters"
            className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom Previous / Next Navigation (never auto-advances) */}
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
            onClick={() => onCompleteLesson(words)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
          >
            <span>Start Activities! 🎯</span>
            <ArrowRight className="w-5 h-5" />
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
