import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { useApp } from '../../store/AppContext';
import { ConfettiBurst } from '../ui/ConfettiBurst';
import {
  STAGE5_POEMS,
  STAGE5_POEM_WORD_AUDIO,
  type Stage5Poem,
  type Stage5PoemLine,
  type Stage5PoemWordTiming,
} from './stage5PoemData';

interface Stage5PoemReaderProps {
  level: number;
  stageLabel?: string;
  poemData?: Omit<Stage5Poem, 'level'> & { level: number };
  wordAudioMap?: Record<string, string>;
  completed: boolean;
  onComplete: () => void;
  onNextLevel?: () => void;
  onBackToRoadmap: () => void;
}

export const Stage5PoemReader: React.FC<Stage5PoemReaderProps> = ({
  level,
  stageLabel = 'Stage 5',
  poemData,
  wordAudioMap = STAGE5_POEM_WORD_AUDIO,
  completed,
  onComplete,
  onNextLevel,
  onBackToRoadmap,
}) => {
  const { settings } = useApp();
  const poem = poemData ?? STAGE5_POEMS[level as 5 | 6 | 7];

  const [speedMode, setSpeedMode] = useState<'normal' | 'slow'>('slow');
  const [playState, setPlayState] = useState<'idle' | 'playing' | 'paused' | 'finished'>('idle');
  const [activeLineIdx, setActiveLineIdx] = useState<number>(0);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(0);
  const [completedLines, setCompletedLines] = useState<number[]>([]);
  const [singleLineOnly, setSingleLineOnly] = useState(false);
  const [tappedWordKey, setTappedWordKey] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const pauseTimerRef = useRef<number | null>(null);
  const playTokenRef = useRef(0);

  const stopAll = useCallback((resetVisuals = true) => {
    playTokenRef.current += 1;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (resetVisuals) {
      setPlayState('idle');
      setCurrentTimeSec(0);
      setTappedWordKey(null);
    }
  }, []);

  useEffect(() => {
    stopAll(true);
    setActiveLineIdx(0);
    setCompletedLines([]);
    setSingleLineOnly(false);
    setTappedWordKey(null);
    return () => {
      stopAll(false);
      audioEngine.stopSpeech();
    };
  }, [level, stopAll]);

  const startRafLoop = useCallback((token: number) => {
    const tick = () => {
      if (token !== playTokenRef.current || !audioRef.current) return;
      setCurrentTimeSec(audioRef.current.currentTime);
      if (!audioRef.current.paused && !audioRef.current.ended) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const playLineAt = useCallback(
    (lineIdx: number, mode: 'normal' | 'slow', onlyThisLine = false) => {
      stopAll(false);
      audioEngine.stopSpeech();

      if (!settings.soundEnabled) {
        if (!onlyThisLine) {
          setCompletedLines([0, 1, 2, 3]);
          setPlayState('finished');
          onComplete();
        }
        return;
      }

      const line: Stage5PoemLine = poem.lines[lineIdx];
      const url = mode === 'slow' ? line.slowAudioUrl : line.normalAudioUrl;
      const token = ++playTokenRef.current;

      setActiveLineIdx(lineIdx);
      setCurrentTimeSec(0);
      setSingleLineOnly(onlyThisLine);
      setPlayState('playing');

      const audio = new Audio(url);
      audio.volume = settings.volume;
      audioRef.current = audio;

      audio.addEventListener('ended', () => {
        if (token !== playTokenRef.current) return;
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
        audioRef.current = null;
        setCompletedLines((prev) => (prev.includes(lineIdx) ? prev : [...prev, lineIdx]));

        if (onlyThisLine) {
          setPlayState('idle');
          setCurrentTimeSec(0);
          return;
        }

        if (lineIdx + 1 < poem.lines.length) {
          // Longer natural pause between lines in Beginner mode
          const gapMs = mode === 'slow' ? 850 : 500;
          pauseTimerRef.current = window.setTimeout(() => {
            if (token !== playTokenRef.current) return;
            playLineAt(lineIdx + 1, mode, false);
          }, gapMs);
        } else {
          setPlayState('finished');
          setCurrentTimeSec(0);
          audioEngine.playSfx('fanfare');
          onComplete();
        }
      });

      audio.addEventListener('error', () => {
        if (token !== playTokenRef.current) return;
        stopAll(true);
      });

      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (token === playTokenRef.current) {
            startRafLoop(token);
          }
        }).catch(() => {
          if (token === playTokenRef.current) {
            stopAll(true);
          }
        });
      } else {
        startRafLoop(token);
      }
    },
    [onComplete, poem.lines, settings.soundEnabled, settings.volume, startRafLoop, stopAll]
  );

  const handlePlayPoem = () => {
    setCompletedLines([]);
    playLineAt(0, speedMode, false);
  };

  const handlePause = () => {
    if (playState !== 'playing') return;
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setPlayState('paused');
  };

  const handleResume = () => {
    if (playState !== 'paused') return;
    const token = playTokenRef.current;
    if (audioRef.current) {
      setPlayState('playing');
      audioRef.current.play().then(() => {
        if (token === playTokenRef.current) startRafLoop(token);
      }).catch(() => stopAll(true));
    } else {
      // Paused during inter-line pause: advance to next line
      const nextIdx = activeLineIdx + 1;
      if (nextIdx < poem.lines.length) {
        playLineAt(nextIdx, speedMode, false);
      }
    }
  };

  const handleReplayCurrentLine = () => {
    playLineAt(activeLineIdx, speedMode, true);
  };

  const handleSpeedChange = (nextSpeed: 'normal' | 'slow') => {
    if (nextSpeed === speedMode) return;
    setSpeedMode(nextSpeed);
    if (playState === 'playing' || playState === 'paused') {
      playLineAt(activeLineIdx, nextSpeed, singleLineOnly);
    }
  };

  const handleTapWord = (lineIdx: number, word: Stage5PoemWordTiming) => {
    stopAll(true);
    audioEngine.stopSpeech();

    const key = `${lineIdx}-${word.id}`;
    setTappedWordKey(key);

    const url = wordAudioMap[word.clean] ?? '';
    audioEngine.speakWordAsset(url, word.clean || word.text, {
      onEnd: () => {
        setTappedWordKey((curr) => (curr === key ? null : curr));
      },
    });
  };

  const renderWord = (
    word: Stage5PoemWordTiming,
    lineIdx: number,
    isLineActive: boolean,
    isLineDone: boolean
  ) => {
    const key = `${lineIdx}-${word.id}`;
    const isWordTapped = tappedWordKey === key;
    const isWordActive =
      isLineActive &&
      (playState === 'playing' || playState === 'paused') &&
      currentTimeSec >= word.startSec &&
      currentTimeSec <= word.endSec + 0.04;

    const isWordDone =
      isLineDone ||
      (isLineActive &&
        (playState === 'playing' || playState === 'paused') &&
        currentTimeSec > word.endSec + 0.04);

    if (!isWordActive) {
      return (
        <button
          key={key}
          type="button"
          onClick={() => handleTapWord(lineIdx, word)}
          aria-label={`Hear word ${word.clean || word.text}`}
          className={`inline-block px-2 py-0.5 rounded-xl transition-all duration-150 cursor-pointer active:scale-95 ${
            isWordTapped
              ? 'bg-sky-200 text-sky-950 ring-2 ring-sky-400 scale-105 shadow-sm'
              : isWordDone
                ? 'text-slate-700 hover:bg-amber-100/70'
                : 'text-slate-900 hover:bg-amber-100/70'
          }`}
        >
          {word.text}
        </button>
      );
    }

    // Progressive letter-by-letter highlight within the active word
    let letterCursor = 0;
    return (
      <button
        key={key}
        type="button"
        onClick={() => handleTapWord(lineIdx, word)}
        aria-label={`Hear word ${word.clean || word.text}`}
        className="inline-block px-2 py-0.5 rounded-xl bg-amber-300/90 text-slate-950 shadow-sm scale-[1.04] transition-transform duration-150 cursor-pointer"
      >
        {word.text.split('').map((ch, cIdx) => {
          const isAlpha = /[a-zA-Z]/.test(ch);
          const timing = isAlpha ? word.letters[letterCursor++] : undefined;
          const isLit = timing ? currentTimeSec >= timing.startSec : true;
          return (
            <span
              key={cIdx}
              className={`transition-colors duration-75 ${
                isLit ? 'text-amber-950 font-extrabold' : 'text-amber-900/50'
              }`}
            >
              {ch}
            </span>
          );
        })}
      </button>
    );
  };

  return (
    <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-5 sm:p-8 space-y-6">
      <ConfettiBurst active={playState === 'finished'} />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-2xl">
            {poem.emoji}
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-800">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{stageLabel} · Level {level} · Poem Reading</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#172554]">
              {poem.title}
            </h2>
          </div>
        </div>

        {(completed || playState === 'finished') && (
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
            <Check className="w-4 h-4 stroke-[3]" />
            <span>Completed</span>
          </span>
        )}
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50/80 border border-slate-200/70 p-3 sm:p-4">
        <div className="flex flex-wrap items-center gap-2">
          {playState === 'playing' ? (
            <button
              type="button"
              onClick={handlePause}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-sm shadow-sm transition active:scale-95"
            >
              <Pause className="w-4 h-4 fill-current" />
              <span>Pause</span>
            </button>
          ) : playState === 'paused' ? (
            <button
              type="button"
              onClick={handleResume}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#22C55E] hover:bg-emerald-500 text-white font-extrabold text-sm shadow-sm transition active:scale-95"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Resume</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePlayPoem}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#22C55E] hover:bg-emerald-500 text-white font-extrabold text-sm shadow-sm transition active:scale-95"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{playState === 'finished' ? 'Play Poem Again' : 'Play Poem'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handlePlayPoem}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 text-slate-700 font-extrabold text-sm transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Replay</span>
          </button>

          <button
            type="button"
            onClick={handleReplayCurrentLine}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-sky-50 border border-sky-200 hover:bg-sky-100 text-sky-900 font-extrabold text-sm transition"
          >
            <Volume2 className="w-4 h-4" />
            <span>Replay Line {activeLineIdx + 1}</span>
          </button>
        </div>

        {/* Speed Toggle */}
        <div className="inline-flex items-center rounded-xl bg-white border border-slate-200 p-1">
          <button
            type="button"
            onClick={() => handleSpeedChange('slow')}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
              speedMode === 'slow'
                ? 'bg-[#172554] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Beginner (Slow)
          </button>
          <button
            type="button"
            onClick={() => handleSpeedChange('normal')}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
              speedMode === 'normal'
                ? 'bg-[#172554] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Normal
          </button>
        </div>
      </div>

      <p className="text-xs sm:text-sm font-bold text-slate-500 text-center">
        Tip: Tap any word to hear it on its own, or press Play Poem to read along!
      </p>

      {/* Poem Lines */}
      <div className="space-y-3 max-w-2xl mx-auto py-2">
        {poem.lines.map((line, idx) => {
          const isLineActive =
            (playState === 'playing' || playState === 'paused') && activeLineIdx === idx;
          const isLineDone = completedLines.includes(idx) && !isLineActive;
          const words = speedMode === 'slow' ? line.slowWords : line.normalWords;

          return (
            <div
              key={line.lineNumber}
              className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 sm:px-6 py-4 transition-all duration-200 ${
                isLineActive
                  ? 'border-amber-400 bg-amber-50/70 shadow-sm'
                  : isLineDone
                    ? 'border-emerald-200/80 bg-emerald-50/30'
                    : 'border-slate-100 bg-slate-50/40'
              }`}
            >
              <p className="font-phonics text-2xl sm:text-3xl leading-relaxed tracking-wide flex flex-wrap items-center gap-x-1 gap-y-1">
                {words.map((w) => renderWord(w, idx, isLineActive, isLineDone))}
              </p>

              <button
                type="button"
                onClick={() => playLineAt(idx, speedMode, true)}
                aria-label={`Read line ${line.lineNumber}`}
                className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition ${
                  isLineActive
                    ? 'bg-amber-500 text-white'
                    : 'bg-white border border-slate-200 text-slate-500 hover:border-amber-400 hover:text-amber-700'
                }`}
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Completion Banner */}
      {playState === 'finished' && (
        <div className="rounded-3xl bg-gradient-to-r from-emerald-50 to-amber-50 border-2 border-emerald-200 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 animate-pop-in">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-emerald-950">
                Well done! You read and listened to the whole poem!
              </h3>
              <p className="text-xs sm:text-sm font-bold text-emerald-800">
                You can replay the poem anytime or continue your adventure.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handlePlayPoem}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white border border-emerald-300 text-emerald-900 font-extrabold text-sm hover:bg-emerald-50 transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Play Again</span>
            </button>

            {onNextLevel ? (
              <button
                type="button"
                onClick={onNextLevel}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#22C55E] hover:bg-emerald-500 text-white font-extrabold text-sm shadow-sm transition active:scale-95"
              >
                <span>Next: Level {level + 1}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onBackToRoadmap}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#22C55E] hover:bg-emerald-500 text-white font-extrabold text-sm shadow-sm transition active:scale-95"
              >
                <span>Back to Roadmap</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
