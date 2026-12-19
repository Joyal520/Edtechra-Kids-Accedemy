import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Play,
  RotateCcw,
  Square,
  Trophy,
  Volume2,
} from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { useApp } from '../../store/AppContext';
import { ConfettiBurst } from '../ui/ConfettiBurst';
import {
  STAGE4_BUG_POEM,
  STAGE4_READING_GUIDANCE_STEPS,
  STAGE4_READING_SENTENCES,
  type Stage4ReadingWord,
} from './stage4ReadingData';

interface Stage4ReadingViewProps {
  mode: 'sentences' | 'poem';
  poem?: typeof STAGE4_BUG_POEM;
  poemLabel?: string;
  completed: boolean;
  readSentenceIds: string[];
  onSentenceRead: (sentenceId: string) => void;
  onComplete: () => void;
  onStartPoem?: () => void;
  onBackToRoadmap: () => void;
}

export const Stage4ReadingView: React.FC<Stage4ReadingViewProps> = ({
  mode,
  poem = STAGE4_BUG_POEM,
  poemLabel = 'Reading 2',
  completed,
  readSentenceIds,
  onSentenceRead,
  onComplete,
  onStartPoem,
  onBackToRoadmap,
}) => {
  const { settings } = useApp();
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [guidanceStep, setGuidanceStep] = useState<1 | 2 | 3 | 4>(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [slowMode, setSlowMode] = useState(false);
  const [activeWordId, setActiveWordId] = useState<string | null>(null);
  const [tappedWordId, setTappedWordId] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const playTokenRef = useRef(0);

  const stopPlayback = useCallback(() => {
    playTokenRef.current += 1;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setIsPlaying(false);
    setActiveWordId(null);
  }, []);

  useEffect(() => {
    stopPlayback();
    setTappedWordId(null);
    setShowSummary(false);
    setGuidanceStep(1);
    setSentenceIdx(0);
  }, [mode, stopPlayback]);

  useEffect(() => {
    return () => {
      stopPlayback();
      audioEngine.stopSpeech();
    };
  }, [stopPlayback]);

  const playSynchronizedAudio = (
    audioUrl: string,
    words: Stage4ReadingWord[],
    useFullTimings = false,
    onDone?: () => void
  ) => {
    stopPlayback();
    audioEngine.stopSpeech();

    if (!settings.soundEnabled) {
      onDone?.();
      return;
    }

    const token = ++playTokenRef.current;
    const audio = new Audio(audioUrl);
    audio.volume = settings.volume;
    audio.playbackRate = slowMode ? 0.8 : 1.0;
    audioRef.current = audio;
    setTappedWordId(null);
    setIsPlaying(true);

    const tick = () => {
      if (token !== playTokenRef.current || !audioRef.current) return;
      const t = audioRef.current.currentTime;
      const found = words.find((w) => {
        const s = useFullTimings ? (w.fullStartSec ?? w.startSec) : w.startSec;
        const e = useFullTimings ? (w.fullEndSec ?? w.endSec) : w.endSec;
        return t >= s && t < e;
      });
      setActiveWordId(found ? found.id : null);
      if (!audioRef.current.paused && !audioRef.current.ended) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    audio.addEventListener('ended', () => {
      if (token !== playTokenRef.current) return;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      audioRef.current = null;
      setIsPlaying(false);
      setActiveWordId(null);
      onDone?.();
    });

    audio.addEventListener('error', () => {
      if (token !== playTokenRef.current) return;
      stopPlayback();
    });

    audio
      .play()
      .then(() => {
        if (token === playTokenRef.current) {
          rafRef.current = requestAnimationFrame(tick);
        }
      })
      .catch(() => {
        stopPlayback();
      });
  };

  const handleTapWord = (word: Stage4ReadingWord) => {
    stopPlayback();
    setTappedWordId(word.id);
    if (guidanceStep < 3) setGuidanceStep(3);
    audioEngine.speakWordAsset(word.audioUrl, word.cleanWord, {
      slow: slowMode,
      onEnd: () => {
        setTappedWordId((cur) => (cur === word.id ? null : cur));
      },
    });
  };

  const renderWordButtons = (words: Stage4ReadingWord[]) => (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
      {words.map((w) => {
        const isSyncActive = activeWordId === w.id;
        const isTapActive = tappedWordId === w.id;
        return (
          <button
            key={w.id}
            type="button"
            onClick={() => handleTapWord(w)}
            aria-label={`Practise word ${w.cleanWord}`}
            className={`font-phonics rounded-2xl px-3.5 py-2 transition-all duration-150 select-none cursor-pointer ${
              mode === 'sentences'
                ? 'text-2xl sm:text-4xl font-bold'
                : 'text-xl sm:text-3xl font-bold'
            } ${
              isSyncActive
                ? 'bg-amber-300 text-[#172554] ring-2 ring-amber-400 scale-105 shadow-md'
                : isTapActive
                  ? 'bg-sky-200 text-[#172554] ring-2 ring-sky-400 scale-105 shadow-sm'
                  : 'bg-white/80 hover:bg-sky-50 text-[#172554] border border-slate-200/80 shadow-2xs'
            }`}
          >
            {w.word}
          </button>
        );
      })}
    </div>
  );

  const renderGuidanceBar = () => {
    const currentStep =
      STAGE4_READING_GUIDANCE_STEPS.find((s) => s.step === guidanceStep) ??
      STAGE4_READING_GUIDANCE_STEPS[0];

    return (
      <div className="w-full rounded-2xl bg-[#FFF9EC] border border-amber-200/80 p-3.5 sm:p-4 space-y-2.5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {STAGE4_READING_GUIDANCE_STEPS.map((s) => {
            const active = s.step === guidanceStep;
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => setGuidanceStep(s.step)}
                className={`rounded-xl px-2.5 py-2 text-left text-xs font-extrabold transition ${
                  active
                    ? 'bg-amber-400 text-[#172554] shadow-xs'
                    : 'bg-white/85 text-slate-600 hover:bg-white border border-amber-100'
                }`}
              >
                {s.title}
              </button>
            );
          })}
        </div>
        <p className="text-xs sm:text-sm font-bold text-amber-950 text-center">
          {currentStep.description}
        </p>
      </div>
    );
  };

  if (showSummary) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10 max-w-lg mx-auto flex flex-col items-center text-center gap-6">
        <ConfettiBurst active={celebrate} />
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm">
          <Trophy className="w-10 h-10" />
        </div>

        <div className="space-y-1.5">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase tracking-wider">
            {mode === 'sentences' ? 'Sentence Reading Completed' : 'Stage 4 Completed'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#172554]">
            {mode === 'sentences' ? 'GREAT READING!' : 'STAGE 4 MASTERED!'}
          </h2>
          <p className="text-sm sm:text-base font-bold text-slate-600">
            {mode === 'sentences'
              ? 'You read all 5 Stage 4 sentences! Next up: The Bug Poem.'
              : `You completed ${poem.title}!`}
          </p>
        </div>

        <div className="w-full flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => {
              setShowSummary(false);
              setSentenceIdx(0);
              setGuidanceStep(1);
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm sm:text-base transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Read Again</span>
          </button>

          {mode === 'sentences' && onStartPoem ? (
            <button
              type="button"
              onClick={onStartPoem}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#22C55E] hover:bg-emerald-500 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
            >
              <span>Start The Bug Poem</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onBackToRoadmap}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-[#22C55E] hover:bg-emerald-500 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
            >
              <span>Back to Roadmap</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  if (mode === 'sentences') {
    const current = STAGE4_READING_SENTENCES[sentenceIdx];
    const isLast = sentenceIdx === STAGE4_READING_SENTENCES.length - 1;

    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8 max-w-2xl mx-auto flex flex-col items-center gap-5">
        {/* Top Bar */}
        <div className="w-full flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              stopPlayback();
              onBackToRoadmap();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Roadmap</span>
          </button>

          <span className="px-3.5 py-1 rounded-full bg-teal-50 text-teal-800 font-extrabold text-xs uppercase tracking-wider">
            Reading 1 · Sentence Reading
          </span>

          <span className="text-xs font-extrabold text-slate-500 tabular-nums">
            {sentenceIdx + 1} / {STAGE4_READING_SENTENCES.length}
          </span>
        </div>

        {/* Progress Dots */}
        <div className="flex items-center gap-2">
          {STAGE4_READING_SENTENCES.map((s, idx) => {
            const done = readSentenceIds.includes(s.id);
            const currentDot = idx === sentenceIdx;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  stopPlayback();
                  setSentenceIdx(idx);
                }}
                aria-label={`Go to ${s.title}`}
                className={`h-2.5 rounded-full transition-all ${
                  currentDot
                    ? 'w-8 bg-teal-500'
                    : done
                      ? 'w-2.5 bg-emerald-400'
                      : 'w-2.5 bg-slate-200'
                }`}
              />
            );
          })}
        </div>

        {renderGuidanceBar()}

        {/* Interactive Sentence Card */}
        <div className="w-full rounded-3xl bg-sky-50/70 border-2 border-sky-100 p-6 sm:p-8 flex flex-col items-center gap-5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
            Tap any word to hear it · Press Listen for full sentence
          </div>

          {renderWordButtons(current.words)}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                if (isPlaying) {
                  stopPlayback();
                } else {
                  playSynchronizedAudio(current.audioUrl, current.words, false, () => {
                    onSentenceRead(current.id);
                  });
                }
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-[#172554] font-extrabold text-sm sm:text-base shadow-sm transition"
            >
              {isPlaying ? <Square className="w-4 h-4 fill-current" /> : <Volume2 className="w-5 h-5" />}
              <span>{isPlaying ? 'Stop' : 'Listen & Follow'}</span>
            </button>

            <button
              type="button"
              onClick={() => setSlowMode((s) => !s)}
              className={`px-4 py-3 rounded-full text-xs sm:text-sm font-extrabold border transition ${
                slowMode
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
              }`}
            >
              {slowMode ? 'Slow: ON (0.8×)' : 'Slow: OFF'}
            </button>
          </div>
        </div>

        {/* Navigation Footer */}
        <div className="w-full flex items-center justify-between gap-3 pt-1">
          <button
            type="button"
            disabled={sentenceIdx === 0}
            onClick={() => {
              stopPlayback();
              setSentenceIdx((i) => Math.max(0, i - 1));
            }}
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 font-bold text-sm transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {!isLast ? (
            <button
              type="button"
              onClick={() => {
                stopPlayback();
                onSentenceRead(current.id);
                setSentenceIdx((i) => i + 1);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#22C55E] hover:bg-emerald-500 active:scale-95 text-white font-extrabold text-sm sm:text-base shadow-sm transition"
            >
              <span>Next Sentence</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                stopPlayback();
                onSentenceRead(current.id);
                onComplete();
                setCelebrate(true);
                setShowSummary(true);
                audioEngine.playSfx('fanfare');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#22C55E] hover:bg-emerald-500 active:scale-95 text-white font-extrabold text-sm sm:text-base shadow-sm transition"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>{completed ? 'Finish Review' : 'Complete Sentence Reading'}</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  // MODE === 'poem' (Level 12 / Level 13)
  const allPoemWords = poem.lines.flatMap((l) => l.words);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8 max-w-2xl mx-auto flex flex-col items-center gap-5">
      {/* Top Bar */}
      <div className="w-full flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            stopPlayback();
            onBackToRoadmap();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>

        <span className="px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-extrabold text-xs uppercase tracking-wider">
          {poemLabel} · {poem.title}
        </span>

        <div className="w-16 text-right text-xs font-extrabold text-slate-500">4 Lines</div>
      </div>

      {renderGuidanceBar()}

      {/* Poem Controls */}
      <div className="w-full flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            if (isPlaying) {
              stopPlayback();
            } else {
              playSynchronizedAudio(poem.fullAudioUrl, allPoemWords, true);
            }
          }}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-[#172554] font-extrabold text-sm sm:text-base shadow-sm transition"
        >
          {isPlaying ? <Square className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
          <span>{isPlaying ? 'Stop Poem' : 'Play Full Poem'}</span>
        </button>

        <button
          type="button"
          onClick={() => setSlowMode((s) => !s)}
          className={`px-4 py-3 rounded-full text-xs sm:text-sm font-extrabold border transition ${
            slowMode
              ? 'bg-sky-600 text-white border-sky-600'
              : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-sky-300'
          }`}
        >
          {slowMode ? 'Slow: ON (0.8×)' : 'Slow: OFF'}
        </button>
      </div>

      {/* Poem Lines */}
      <div className="w-full rounded-3xl bg-emerald-50/60 border-2 border-emerald-100 p-4 sm:p-6 space-y-4">
        <div className="flex items-center justify-center gap-2 text-emerald-900">
          <BookOpen className="w-5 h-5" />
          <h2 className="font-display text-xl sm:text-2xl font-extrabold">{poem.title}</h2>
        </div>

        <div className="space-y-3">
          {poem.lines.map((line) => (
            <div
              key={line.id}
              className="rounded-2xl bg-white/85 border border-emerald-100 p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3"
            >
              <div className="flex-1">{renderWordButtons(line.words)}</div>
              <button
                type="button"
                onClick={() => playSynchronizedAudio(line.audioUrl, line.words, false)}
                aria-label={`Play ${line.title}`}
                className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-extrabold text-xs transition"
              >
                <Volume2 className="w-4 h-4" />
                <span>Play Line</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Complete Poem Button */}
      <button
        type="button"
        onClick={() => {
          stopPlayback();
          onComplete();
          setCelebrate(true);
          setShowSummary(true);
          audioEngine.playSfx('fanfare');
        }}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-[#22C55E] hover:bg-emerald-500 active:scale-95 text-white font-extrabold text-base shadow-sm transition"
      >
        <Check className="w-5 h-5 stroke-[3]" />
        <span>{completed ? 'Finish Reading Practice' : `Complete ${poem.title}`}</span>
      </button>
    </div>
  );
};
