import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  EyeOff,
  Pause,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  X,
} from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { useApp } from '../../store/AppContext';
import { ConfettiBurst } from '../ui/ConfettiBurst';
import type { ReadingMaterial } from './readingAdventuresData';
import {
  READING_ADVENTURE_AUDIO,
  READING_ADVENTURE_WORD_AUDIO,
  type ReadingAdventureWordTiming,
} from './readingAdventuresAudio';

interface ReadingPassagePlayerProps {
  material: ReadingMaterial;
  completed: boolean;
  onComplete: (materialId: string, score: number) => void;
  onBackToLibrary: () => void;
}

export const ReadingPassagePlayer: React.FC<ReadingPassagePlayerProps> = ({
  material,
  completed,
  onComplete,
  onBackToLibrary,
}) => {
  const { settings } = useApp();

  const [independentMode, setIndependentMode] = useState(false);
  const [speedMode, setSpeedMode] = useState<'slow' | 'normal'>('slow');
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [activeWordIdx, setActiveWordIdx] = useState<number>(-1);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(0);
  const [tappedWordKey, setTappedWordKey] = useState<string | null>(null);
  const [completedLines, setCompletedLines] = useState<number[]>([]);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [isPausedAll, setIsPausedAll] = useState(false);
  const [isPlayingLine, setIsPlayingLine] = useState(false);
  const [isPlayingQuestion, setIsPlayingQuestion] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showAudit, setShowAudit] = useState(false);

  // Comprehension quiz state
  const [qIdx, setQIdx] = useState(0);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const tokenRef = useRef(0);
  const wordTimerRef = useRef<number | null>(null);
  const pauseTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const materialAudio = READING_ADVENTURE_AUDIO[material.id];

  const clearTimers = useCallback(() => {
    if (wordTimerRef.current !== null) {
      window.clearInterval(wordTimerRef.current);
      wordTimerRef.current = null;
    }
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const stopAudio = useCallback(() => {
    tokenRef.current += 1;
    clearTimers();
    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } catch {
        // ignore audio reset errors
      }
      audioRef.current = null;
    }
    audioEngine.stopSpeech();
    setIsPlayingAll(false);
    setIsPausedAll(false);
    setIsPlayingLine(false);
    setIsPlayingQuestion(false);
    setActiveWordIdx(-1);
    setCurrentTimeSec(0);
    setTappedWordKey(null);
  }, [clearTimers]);

  useEffect(() => {
    stopAudio();
    setActiveLineIdx(0);
    setCompletedLines([]);
    setShowQuiz(false);
    setQIdx(0);
    setPickedOpt(null);
    setQuizCorrectCount(0);
    setQuizDone(false);
    return () => {
      stopAudio();
    };
  }, [material.id, stopAudio]);

  const startRafLoop = useCallback((token: number) => {
    const tick = () => {
      if (token !== tokenRef.current || !audioRef.current) return;
      setCurrentTimeSec(audioRef.current.currentTime);
      if (!audioRef.current.paused && !audioRef.current.ended) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const speakLineFallback = useCallback(
    (lineIdx: number, mode: 'slow' | 'normal', token: number, onFinishLine?: () => void) => {
      if (token !== tokenRef.current) return;
      const line = material.lines[lineIdx];
      const words = line.split(/\s+/);
      const rate = mode === 'slow' ? 0.72 : 0.94;
      const msPerWord = mode === 'slow' ? 560 : 390;

      setActiveLineIdx(lineIdx);
      setActiveWordIdx(0);
      clearTimers();

      let w = 0;
      wordTimerRef.current = window.setInterval(() => {
        if (token !== tokenRef.current) {
          clearTimers();
          return;
        }
        w += 1;
        if (w < words.length) {
          setActiveWordIdx(w);
        } else {
          clearTimers();
        }
      }, msPerWord);

      audioEngine.speak(line, {
        rate,
        pitch: 1.04,
        interrupt: true,
        onEnd: () => {
          clearTimers();
          if (token !== tokenRef.current) return;
          setActiveWordIdx(-1);
          setCompletedLines((prev) => (prev.includes(lineIdx) ? prev : [...prev, lineIdx]));
          onFinishLine?.();
        },
      });
    },
    [clearTimers, material.lines]
  );

  const speakLineWithFollowAlong = useCallback(
    (lineIdx: number, mode: 'slow' | 'normal', token: number, onFinishLine?: () => void) => {
      if (token !== tokenRef.current) return;

      if (!settings.soundEnabled) {
        setActiveLineIdx(lineIdx);
        setCompletedLines((prev) => (prev.includes(lineIdx) ? prev : [...prev, lineIdx]));
        onFinishLine?.();
        return;
      }

      const lineAudio = materialAudio?.lines?.[lineIdx];
      const url = mode === 'slow' ? lineAudio?.slowAudioUrl : lineAudio?.normalAudioUrl;

      if (!url || typeof Audio === 'undefined') {
        speakLineFallback(lineIdx, mode, token, onFinishLine);
        return;
      }

      clearTimers();
      audioEngine.stopSpeech();
      setActiveLineIdx(lineIdx);
      setActiveWordIdx(-1);
      setCurrentTimeSec(0);
      setTappedWordKey(null);

      const audio = new Audio(url);
      audio.volume = settings.volume;
      audioRef.current = audio;

      audio.addEventListener('ended', () => {
        if (token !== tokenRef.current) return;
        clearTimers();
        audioRef.current = null;
        setCurrentTimeSec(0);
        setCompletedLines((prev) => (prev.includes(lineIdx) ? prev : [...prev, lineIdx]));
        onFinishLine?.();
      });

      audio.addEventListener('error', () => {
        if (token !== tokenRef.current) return;
        clearTimers();
        audioRef.current = null;
        speakLineFallback(lineIdx, mode, token, onFinishLine);
      });

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (token === tokenRef.current) {
              startRafLoop(token);
            }
          })
          .catch(() => {
            if (token === tokenRef.current) {
              audioRef.current = null;
              speakLineFallback(lineIdx, mode, token, onFinishLine);
            }
          });
      } else {
        startRafLoop(token);
      }
    },
    [clearTimers, materialAudio, settings.soundEnabled, settings.volume, speakLineFallback, startRafLoop]
  );

  const startStoryFrom = useCallback(
    (startIdx: number, mode: 'slow' | 'normal') => {
      stopAudio();
      const token = ++tokenRef.current;
      setIsPlayingAll(true);
      setIsPausedAll(false);

      const playNext = (idx: number) => {
        if (token !== tokenRef.current) return;
        if (idx >= material.lines.length) {
          setIsPlayingAll(false);
          setIsPausedAll(false);
          setActiveWordIdx(-1);
          setCurrentTimeSec(0);
          audioEngine.playSfx('fanfare');
          return;
        }
        speakLineWithFollowAlong(idx, mode, token, () => {
          if (token !== tokenRef.current) return;
          if (idx + 1 >= material.lines.length) {
            playNext(idx + 1);
            return;
          }
          const gapMs = mode === 'slow' ? 750 : 420;
          pauseTimerRef.current = window.setTimeout(() => {
            if (token !== tokenRef.current) return;
            playNext(idx + 1);
          }, gapMs);
        });
      };

      playNext(startIdx);
    },
    [material.lines.length, speakLineWithFollowAlong, stopAudio]
  );

  const handlePlayAll = () => {
    if (isPlayingAll && !isPausedAll) {
      // Pause active story playback
      clearTimers();
      if (audioRef.current) {
        audioRef.current.pause();
      } else {
        audioEngine.stopSpeech();
      }
      setIsPausedAll(true);
      return;
    }

    if (isPlayingAll && isPausedAll) {
      // Resume story playback
      const token = tokenRef.current;
      if (audioRef.current) {
        setIsPausedAll(false);
        audioRef.current
          .play()
          .then(() => {
            if (token === tokenRef.current) startRafLoop(token);
          })
          .catch(() => startStoryFrom(activeLineIdx, speedMode));
      } else {
        startStoryFrom(activeLineIdx, speedMode);
      }
      return;
    }

    const startIdx = activeLineIdx >= material.lines.length - 1 && completedLines.length > 0 ? 0 : activeLineIdx;
    startStoryFrom(startIdx, speedMode);
  };

  const handlePlaySentence = (lineIdx: number, modeOverride?: 'slow' | 'normal') => {
    const mode = modeOverride ?? speedMode;
    stopAudio();
    const token = ++tokenRef.current;
    setIsPlayingLine(true);
    speakLineWithFollowAlong(lineIdx, mode, token, () => {
      if (token === tokenRef.current) {
        setIsPlayingLine(false);
      }
    });
  };

  const handleToggleSpeed = () => {
    const nextSpeed: 'slow' | 'normal' = speedMode === 'slow' ? 'normal' : 'slow';
    setSpeedMode(nextSpeed);
    if (isPlayingAll && !isPausedAll) {
      startStoryFrom(activeLineIdx, nextSpeed);
    } else if (isPlayingLine) {
      handlePlaySentence(activeLineIdx, nextSpeed);
    }
  };

  const handleTapWord = (rawWord: string, lineIdx: number, wIdx: number) => {
    if (independentMode) return;
    stopAudio();
    setActiveLineIdx(lineIdx);
    const clean = rawWord
      .toLowerCase()
      .replace(/[^a-z']/g, '')
      .replace(/^'+|'+$/g, '');
    if (!clean) return;

    const key = `${lineIdx}-${wIdx}`;
    setTappedWordKey(key);

    const wordUrl = READING_ADVENTURE_WORD_AUDIO[clean] ?? '';
    audioEngine.speakWordAsset(wordUrl, clean, {
      slow: speedMode === 'slow',
      onEnd: () => {
        setTappedWordKey((curr) => (curr === key ? null : curr));
      },
    });
  };

  const currentQuestion = material.questions[qIdx];

  const playQuestionPrompt = useCallback(
    (questionIndex: number) => {
      const q = material.questions[questionIndex];
      if (!q || !settings.soundEnabled) return;
      stopAudio();
      const token = ++tokenRef.current;
      setIsPlayingQuestion(true);
      const qUrl = materialAudio?.questionAudioUrls?.[q.id];
      if (qUrl) {
        audioEngine.playAssetUrl(qUrl, {
          label: q.prompt,
          onEnd: () => {
            if (token === tokenRef.current) setIsPlayingQuestion(false);
          },
          onError: () => {
            audioEngine.speak(q.prompt, {
              rate: 0.9,
              onEnd: () => {
                if (token === tokenRef.current) setIsPlayingQuestion(false);
              },
            });
          },
        });
      } else {
        audioEngine.speak(q.prompt, {
          rate: 0.9,
          onEnd: () => {
            if (token === tokenRef.current) setIsPlayingQuestion(false);
          },
        });
      }
    },
    [material.questions, materialAudio, settings.soundEnabled, stopAudio]
  );

  useEffect(() => {
    if (showQuiz && !quizDone && !independentMode) {
      playQuestionPrompt(qIdx);
    }
  }, [showQuiz, quizDone, qIdx, independentMode, playQuestionPrompt]);

  const handleAnswer = (optIdx: number) => {
    if (pickedOpt !== null) return;
    stopAudio();
    setPickedOpt(optIdx);
    if (optIdx === currentQuestion.correctIndex) {
      audioEngine.playSfx('correct');
      audioEngine.playEncouragement('correct', { delayMs: 180, cooldownMs: 2500 });
      setQuizCorrectCount((c) => c + 1);
    } else {
      audioEngine.playSfx('tryAgain');
    }
  };

  const handleNextQuestion = () => {
    stopAudio();
    if (qIdx + 1 < material.questions.length) {
      setQIdx((i) => i + 1);
      setPickedOpt(null);
    } else {
      const finalScore = Math.round((quizCorrectCount / material.questions.length) * 100);
      onComplete(material.id, finalScore);
      setQuizDone(true);
      audioEngine.playSfx('fanfare');
      audioEngine.playEncouragement('activityComplete', { delayMs: 260 });
    }
  };

  const renderSynchronizedWord = (
    wordTiming: ReadingAdventureWordTiming,
    lIdx: number,
    wIdx: number,
    isCurrentLine: boolean
  ) => {
    const key = `${lIdx}-${wIdx}`;
    const isTapped = !independentMode && tappedWordKey === key;
    const isAudioPlaying = (isPlayingAll && !isPausedAll) || isPlayingLine;

    const isTimedActive =
      !independentMode &&
      isCurrentLine &&
      isAudioPlaying &&
      audioRef.current !== null &&
      currentTimeSec >= wordTiming.startSec &&
      currentTimeSec <= wordTiming.endSec + 0.04;

    const isFallbackActive =
      !independentMode &&
      isCurrentLine &&
      isAudioPlaying &&
      audioRef.current === null &&
      activeWordIdx === wIdx;

    const isLit = isTimedActive || isFallbackActive;

    if (isTimedActive && wordTiming.letters.length > 0) {
      let letterCursor = 0;
      return (
        <button
          key={`${material.id}-${lIdx}-${wIdx}`}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleTapWord(wordTiming.text, lIdx, wIdx);
          }}
          className="px-1.5 py-0.5 rounded-lg bg-amber-300 text-[#172554] scale-105 shadow-sm transition cursor-pointer"
        >
          {wordTiming.text.split('').map((ch, cIdx) => {
            const isAlpha = /[a-zA-Z]/.test(ch);
            const timing = isAlpha ? wordTiming.letters[letterCursor++] : undefined;
            const charLit = timing ? currentTimeSec >= timing.startSec : true;
            return (
              <span
                key={cIdx}
                className={`transition-colors duration-75 ${
                  charLit ? 'text-[#172554] font-extrabold' : 'text-amber-900/55'
                }`}
              >
                {ch}
              </span>
            );
          })}
        </button>
      );
    }

    return (
      <button
        key={`${material.id}-${lIdx}-${wIdx}`}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleTapWord(wordTiming.text, lIdx, wIdx);
        }}
        className={`px-1.5 py-0.5 rounded-lg transition ${
          isLit
            ? 'bg-amber-300 text-[#172554] scale-105 shadow-sm'
            : isTapped
              ? 'bg-sky-200 text-sky-950 ring-2 ring-sky-400 scale-105 shadow-sm'
              : independentMode
                ? 'cursor-default'
                : 'hover:bg-teal-100 cursor-pointer'
        }`}
      >
        {wordTiming.text}
      </button>
    );
  };

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={() => {
            stopAudio();
            onBackToLibrary();
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Library</span>
        </button>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-900 text-xs font-extrabold">
            Level {material.level} · {material.kind === 'story' ? '10-Line Story' : '5-Line Passage'}
          </span>
          {completed && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>Completed</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (!independentMode) stopAudio();
              setIndependentMode((v) => !v);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold transition ${
              independentMode
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {independentMode ? <EyeOff className="w-3.5 h-3.5" /> : <BookOpen className="w-3.5 h-3.5" />}
            <span>{independentMode ? 'Independent Mode' : 'Read Independently'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAudit(true)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold transition"
            title="Content Administrator Phonics Audit"
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Admin Audit</span>
          </button>
        </div>
      </div>

      {/* Storybook Banner */}
      <div
        className={`rounded-3xl bg-gradient-to-br ${material.accentGradient} border border-slate-200/80 shadow-sm p-5 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-4`}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/90 border border-white shadow-sm flex items-center justify-center text-4xl sm:text-5xl shrink-0"
            aria-hidden="true"
          >
            {material.emoji}
          </div>
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              {material.theme}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#172554]">
              {material.title}
            </h2>
            <div className="text-xs font-bold text-slate-600 mt-0.5">
              Line {activeLineIdx + 1} of {material.lines.length} ·{' '}
              {material.questions.length} Comprehension Questions
            </div>
          </div>
        </div>

        {!independentMode && !showQuiz && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleToggleSpeed}
              className={`px-3.5 py-2 rounded-2xl text-xs font-extrabold border transition ${
                speedMode === 'slow'
                  ? 'bg-amber-100 border-amber-300 text-amber-900'
                  : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              {speedMode === 'slow' ? '🐢 Slow Reading' : '🐇 Normal Speed'}
            </button>

            <button
              type="button"
              onClick={handlePlayAll}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-sm shadow-sm transition active:scale-95"
            >
              {isPlayingAll && !isPausedAll ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Pause</span>
                </>
              ) : isPlayingAll && isPausedAll ? (
                <>
                  <Play className="w-4 h-4" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Read Story</span>
                </>
              )}
            </button>

            {(isPlayingAll || completedLines.length > 0) && (
              <button
                type="button"
                onClick={() => {
                  setCompletedLines([]);
                  startStoryFrom(0, speedMode);
                }}
                aria-label="Replay Story from Start"
                title="Replay Story from Start"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-white/90 hover:bg-white border border-slate-200 text-slate-700 font-extrabold text-xs transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Reader vs Comprehension Quiz */}
      {!showQuiz ? (
        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-5 sm:p-8 space-y-5">
          {/* Sentence Navigation Bar */}
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
            <button
              type="button"
              disabled={activeLineIdx === 0}
              onClick={() => {
                stopAudio();
                setActiveLineIdx((i) => Math.max(0, i - 1));
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 disabled:opacity-40 text-slate-700 text-xs font-extrabold"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev Line</span>
            </button>

            <div className="w-32 sm:w-48 h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-teal-500 transition-all duration-300"
                style={{ width: `${((activeLineIdx + 1) / material.lines.length) * 100}%` }}
              />
            </div>

            <button
              type="button"
              disabled={activeLineIdx === material.lines.length - 1}
              onClick={() => {
                stopAudio();
                setActiveLineIdx((i) => Math.min(material.lines.length - 1, i + 1));
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 disabled:opacity-40 text-slate-700 text-xs font-extrabold"
            >
              <span>Next Line</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {!independentMode && (
            <p className="text-xs font-bold text-slate-500">
              Tip: Press <span className="text-teal-700">Read Story</span> to listen along, tap the speaker on any sentence, or tap any word to hear it!
            </p>
          )}

          {/* Storybook Lines */}
          <div className="space-y-3">
            {material.lines.map((line, lIdx) => {
              const isCurrentLine = lIdx === activeLineIdx;
              const isDoneLine = completedLines.includes(lIdx) && !isCurrentLine;
              const lineAudio = materialAudio?.lines?.[lIdx];
              const timedWords: ReadingAdventureWordTiming[] =
                (speedMode === 'slow' ? lineAudio?.slowWords : lineAudio?.normalWords) ??
                line.split(/\s+/).map((w, idx) => ({
                  id: `w-${idx + 1}`,
                  text: w,
                  clean: w.toLowerCase().replace(/[^a-z']/g, ''),
                  startSec: 0,
                  endSec: 0,
                  letters: [],
                }));

              return (
                <div
                  key={`${material.id}-line-${lIdx}`}
                  onClick={() => setActiveLineIdx(lIdx)}
                  className={`rounded-2xl p-3.5 sm:p-4 border-2 flex items-center justify-between gap-3 transition ${
                    isCurrentLine
                      ? 'bg-teal-50/70 border-teal-300'
                      : isDoneLine
                        ? 'bg-emerald-50/35 border-emerald-200/70'
                        : 'bg-slate-50/50 border-transparent hover:border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 font-display text-xl sm:text-2xl font-extrabold text-[#172554] leading-relaxed">
                    {timedWords.map((wt, wIdx) =>
                      renderSynchronizedWord(wt, lIdx, wIdx, isCurrentLine)
                    )}
                  </div>

                  {!independentMode && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePlaySentence(lIdx);
                      }}
                      aria-label={`Read line ${lIdx + 1}`}
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition ${
                        isCurrentLine && (isPlayingLine || (isPlayingAll && !isPausedAll))
                          ? 'bg-teal-600 text-white'
                          : 'bg-white border border-slate-200 text-teal-700 hover:bg-teal-50'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => {
                stopAudio();
                setShowQuiz(true);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 text-[#172554] font-display font-extrabold text-sm sm:text-base shadow-sm transition active:scale-95"
            >
              <span>Answer Questions ({material.questions.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : quizDone ? (
        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-10 text-center space-y-5">
          <ConfettiBurst active />
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <Trophy className="w-10 h-10" />
          </div>
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase">
              Reading Complete!
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#172554]">
              Great Reading & Understanding!
            </h3>
            <p className="text-sm font-bold text-slate-600">
              You answered {quizCorrectCount} out of {material.questions.length} questions
              correctly.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                stopAudio();
                setShowQuiz(false);
                setQuizDone(false);
                setQIdx(0);
                setPickedOpt(null);
                setQuizCorrectCount(0);
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-sm"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Read Again</span>
            </button>
            <button
              type="button"
              onClick={() => {
                stopAudio();
                onBackToLibrary();
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-sm shadow-sm"
            >
              <span>Back to Reading Library</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-5 sm:p-8 space-y-5 max-w-xl mx-auto">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold uppercase">
              Comprehension · {currentQuestion.type}
            </span>
            <span className="text-xs font-extrabold text-slate-500">
              Question {qIdx + 1} / {material.questions.length}
            </span>
          </div>

          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#172554]">
              {currentQuestion.prompt}
            </h3>
            {!independentMode && (
              <button
                type="button"
                onClick={() => playQuestionPrompt(qIdx)}
                aria-label="Listen to question"
                title="Listen to question"
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition ${
                  isPlayingQuestion
                    ? 'bg-teal-600 text-white'
                    : 'bg-teal-50 border border-teal-200 text-teal-700 hover:bg-teal-100'
                }`}
              >
                <Volume2 className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, oIdx) => {
              const isPicked = pickedOpt === oIdx;
              const isCorrect = oIdx === currentQuestion.correctIndex;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={pickedOpt !== null}
                  onClick={() => handleAnswer(oIdx)}
                  className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 font-bold text-base transition ${
                    pickedOpt !== null && isCorrect
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                      : isPicked && !isCorrect
                        ? 'border-rose-400 bg-rose-50 text-rose-800'
                        : 'border-slate-200 bg-white text-[#172554] hover:border-teal-400'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {pickedOpt !== null && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-sm shadow-sm"
              >
                <span>
                  {qIdx + 1 < material.questions.length ? 'Next Question' : 'Finish Quiz'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Admin Phonics Audit Modal */}
      {showAudit && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl max-w-3xl w-full max-h-[82vh] flex flex-col overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <div className="text-xs font-extrabold uppercase text-teal-700">
                  Content Administrator Phonics Audit
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#172554]">
                  {material.title} · Level {material.level} ({material.audit.length} unique words)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAudit(false)}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-auto p-4 sm:p-5">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3">Word</th>
                    <th className="py-2 pr-3">Pattern</th>
                    <th className="py-2 pr-3">Stage</th>
                    <th className="py-2 pr-3">Status</th>
                    <th className="py-2">Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {material.audit.map((entry) => (
                    <tr key={entry.word} className="border-b border-slate-100">
                      <td className="py-2 pr-3 font-extrabold text-[#172554]">{entry.word}</td>
                      <td className="py-2 pr-3 font-semibold text-slate-700">{entry.pattern}</td>
                      <td className="py-2 pr-3">Stage {entry.stageIntroduced}</td>
                      <td className="py-2 pr-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                            entry.trickyWordStatus
                              ? 'bg-amber-100 text-amber-900'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {entry.decodableStatus}
                        </span>
                      </td>
                      <td className="py-2 text-slate-600">{entry.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
