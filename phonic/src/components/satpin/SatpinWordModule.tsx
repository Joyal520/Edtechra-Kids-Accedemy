import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, RotateCcw, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { FOUR_LETTER_WORDS, THREE_LETTER_WORDS, TWO_LETTER_WORDS } from './satpinData';
import { ListenAndTapBackground, ListenAndTapShell } from '../lessons/ListenAndTapShell';
import { AnswerConfetti } from '../ui/AnswerFeedback';

type ActivityKind = 'listen' | 'recognize' | 'build' | 'blend';

interface SatpinRound {
  word: string;
  activity: ActivityKind;
  choices: string[];
  tiles: string[];
}

interface SatpinWordModuleProps {
  mode: 'two-letter' | 'three-letter' | 'four-letter';
  activityFilter?: 'listen' | 'build' | 'blend';
  levelNumber?: number;
  onReviewWords?: () => void;
  onComplete: (learnedWords: string[]) => void;
  onBack: () => void;
}

const SATPIN_POOL = ['s', 'a', 't', 'p', 'i', 'n'];

function pickDistractors(target: string, pool: string[], count: number): string[] {
  const others = pool.filter((w) => w !== target);
  const seed = target.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const rotated = [...others.slice(seed % Math.max(1, others.length)), ...others.slice(0, seed % Math.max(1, others.length))];
  return rotated.slice(0, count);
}

function shuffleWithSeed<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let seed = seedStr.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 7);
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 31 + 17) % 10007;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const SatpinWordModule: React.FC<SatpinWordModuleProps> = ({
  mode,
  activityFilter,
  levelNumber,
  onReviewWords,
  onComplete,
  onBack,
}) => {
  const rounds = useMemo<SatpinRound[]>(() => {
    const words =
      mode === 'two-letter'
        ? TWO_LETTER_WORDS
        : mode === 'three-letter'
          ? THREE_LETTER_WORDS
          : FOUR_LETTER_WORDS;

    if (mode === 'two-letter') {
      const listenRounds = words.slice(0, 4).map((word) => ({
        word,
        activity: 'listen' as const,
        choices: shuffleWithSeed([word, ...pickDistractors(word, words, 2)], word),
        tiles: [],
      }));
      const recognizeRounds = words.slice(2, 6).map((word) => ({
        word,
        activity: 'recognize' as const,
        choices: shuffleWithSeed([word, ...pickDistractors(word, words, 2)], `${word}-rec`),
        tiles: [],
      }));
      return [...listenRounds, ...recognizeRounds];
    }

    // 3-letter & 4-letter levels cycle cleanly through Listen, Build, and Blend
    // covering 9 rich rounds across the module words
    const listenWords = words.slice(0, 3);
    const buildWords = words.slice(3, 6);
    const blendWords = words.slice(6, 9);

    const makeBuildTiles = (w: string) => {
      const letters = w.split('');
      const extra = SATPIN_POOL.filter((l) => !letters.includes(l)).slice(0, 2);
      const fallback = extra.length < 2 ? ['s', 'a'].slice(0, 2 - extra.length) : [];
      return shuffleWithSeed([...letters, ...extra, ...fallback], `${w}-build`);
    };

    const allRounds: SatpinRound[] = [
      ...listenWords.map((word) => ({
        word,
        activity: 'listen' as const,
        choices: shuffleWithSeed([word, ...pickDistractors(word, words, 2)], word),
        tiles: [],
      })),
      ...buildWords.map((word) => ({
        word,
        activity: 'build' as const,
        choices: [],
        tiles: makeBuildTiles(word),
      })),
      ...blendWords.map((word) => ({
        word,
        activity: 'blend' as const,
        choices: [],
        tiles: word.split(''),
      })),
    ];
    if (activityFilter) {
      return allRounds.filter((r) => r.activity === activityFilter);
    }
    return allRounds;
  }, [mode, activityFilter]);

  const [roundIdx, setRoundIdx] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [builtSlots, setBuiltSlots] = useState<{ letter: string; tileIdx: number }[]>([]);
  const [blendActiveIdx, setBlendActiveIdx] = useState<number>(-1);
  const [blendMerged, setBlendMerged] = useState<boolean>(false);

  const round = rounds[roundIdx];
  const letters = round.word.split('');

  useEffect(() => {
    setFeedback('none');
    setSelectedChoice(null);
    setBuiltSlots([]);
    setBlendActiveIdx(-1);
    setBlendMerged(false);

    if (round.activity === 'listen' || round.activity === 'recognize' || round.activity === 'build') {
      const timer = setTimeout(() => audioEngine.speakWord(round.word), 180);
      return () => {
        clearTimeout(timer);
        audioEngine.stopSpeech();
      };
    }
    return () => {
      audioEngine.stopSpeech();
    };
  }, [roundIdx, round.activity, round.word]);

  const handleListenPick = (choice: string) => {
    if (feedback === 'correct') return;
    setSelectedChoice(choice);
    if (choice === round.word) {
      setFeedback('correct');
      audioEngine.playSfx('correct');
      audioEngine.speakWord(round.word);
    } else {
      setFeedback('wrong');
      audioEngine.playSfx('tryAgain');
      setTimeout(() => audioEngine.speakWord(round.word), 250);
    }
  };

  const handleTileTap = (letter: string, tileIdx: number) => {
    if (feedback === 'correct') return;
    if (builtSlots.some((s) => s.tileIdx === tileIdx)) return;
    if (builtSlots.length >= letters.length) return;

    audioEngine.playSfx('pop');
    audioEngine.speakPhoneme(letter);
    const nextSlots = [...builtSlots, { letter, tileIdx }];
    setBuiltSlots(nextSlots);

    if (nextSlots.length === letters.length) {
      const candidate = nextSlots.map((s) => s.letter).join('');
      if (candidate === round.word) {
        setFeedback('correct');
        audioEngine.playSfx('correct');
        setTimeout(() => audioEngine.speakWord(round.word), 260);
      } else {
        setFeedback('wrong');
        audioEngine.playSfx('tryAgain');
        setTimeout(() => {
          setBuiltSlots([]);
          setFeedback('none');
          audioEngine.speakWord(round.word);
        }, 900);
      }
    }
  };

  const handleRemoveSlot = (slotIdx: number) => {
    if (feedback === 'correct') return;
    setBuiltSlots((prev) => prev.filter((_, idx) => idx !== slotIdx));
    setFeedback('none');
  };

  const handleBlendPlay = () => {
    setBlendMerged(false);
    setBlendActiveIdx(0);
    audioEngine.speakSequence(
      letters,
      round.word,
      (idx: number) => {
        setBlendActiveIdx(idx);
      },
      () => {
        setBlendActiveIdx(-1);
        setBlendMerged(true);
        setFeedback('correct');
        audioEngine.playSfx('fanfare');
      }
    );
  };

  const handleNext = () => {
    if (roundIdx + 1 < rounds.length) {
      setRoundIdx((i) => i + 1);
    } else {
      audioEngine.playEncouragement('activityComplete');
      const uniqueWords = Array.from(new Set(rounds.map((r) => r.word)));
      onComplete(uniqueWords);
    }
  };

  const activityTitle =
    round.activity === 'listen' || round.activity === 'recognize'
      ? 'Listen & Tap'
      : round.activity === 'build'
        ? 'Build the Word'
        : 'Blend the Sounds';

  const isLast = roundIdx === rounds.length - 1;
  const satpinLevelNum = levelNumber ?? (mode === 'two-letter' ? 5 : mode === 'three-letter' ? 7 : 11);
  const isListenMode = round.activity === 'listen' || round.activity === 'recognize';

  if (isListenMode) {
    return (
      <>
        <ListenAndTapBackground />
        <div className="relative z-10 min-h-[calc(100vh-5rem)] flex flex-col items-center justify-between gap-4 py-2">
          {/* Compact Translucent Top Controls */}
          <div className="w-full max-w-[660px] flex items-center justify-between gap-3 rounded-3xl bg-white/80 backdrop-blur-md border border-white/90 shadow-sm px-3.5 py-2.5">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white/90 hover:bg-white text-[#172554] font-bold text-sm transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Map</span>
            </button>

            {onReviewWords && (
              <button
                type="button"
                onClick={onReviewWords}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-sky-50 hover:bg-sky-100 text-[#0B5ED7] font-bold text-xs sm:text-sm transition cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Words</span>
              </button>
            )}
          </div>

          <div className="w-full my-auto">
            <ListenAndTapShell
              stageLabel={`Stage 1 · Level ${satpinLevelNum} of 6`}
              questionIndex={roundIdx}
              totalQuestions={rounds.length}
              options={round.choices}
              selectedOption={selectedChoice}
              targetWord={round.word}
              feedback={feedback}
              onPlayWord={() => audioEngine.speakWord(round.word)}
              onPickOption={handleListenPick}
              onNext={handleNext}
              nextLabel={isLast ? 'Finish!' : 'Next'}
            />
          </div>
        </div>
      </>
    );
  }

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

        {/* Simple visual progress bar */}
        <div className="flex-1 max-w-xs h-3 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-300"
            style={{ width: `${((roundIdx + (feedback === 'correct' ? 1 : 0)) / rounds.length) * 100}%` }}
          />
        </div>

        <div className="flex items-center gap-2">
          {onReviewWords && (
            <button
              type="button"
              onClick={onReviewWords}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-xs transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Words</span>
            </button>
          )}
          <span className="text-sm font-extrabold text-slate-500 tabular-nums">
            {roundIdx + 1}/{rounds.length}
          </span>
        </div>
      </div>

      {/* Main Activity Area */}
      <div className="w-full max-w-lg flex flex-col items-center gap-6 my-auto">
        <span className="px-4 py-1 rounded-full bg-sky-50 text-sky-700 font-extrabold text-xs uppercase tracking-wider">
          {activityTitle}
        </span>

        {/* Activity A: Listen & Tap (audio-only target; never visually reveal the answer) */}
        {(round.activity === 'listen' || round.activity === 'recognize') && (
          <>
            <div className="flex flex-col items-center gap-3 text-center">
              <p className="font-display text-lg sm:text-xl font-extrabold text-slate-800">
                Listen carefully!
              </p>
              <button
                type="button"
                onClick={() => audioEngine.speakWord(round.word)}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-900 font-extrabold text-base shadow-md transition"
                aria-label="Replay word sound"
              >
                <Volume2 className="w-6 h-6" />
                <span>Play Word</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full">
              {round.choices.map((choice) => {
                const isSelected = selectedChoice === choice;
                const isRight = feedback === 'correct' && choice === round.word;
                const isWrong = feedback === 'wrong' && isSelected;
                return (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => handleListenPick(choice)}
                    className={`relative min-h-[88px] sm:min-h-[104px] rounded-3xl border-4 font-display text-3xl sm:text-4xl font-extrabold tracking-wide transition active:scale-95 ${
                      isRight
                        ? 'animate-success-pop border-emerald-500 bg-emerald-50 text-emerald-700 scale-105 shadow-md'
                        : isWrong
                          ? 'animate-shake-gentle border-rose-500 bg-rose-50 text-rose-700'
                          : 'border-slate-200 bg-white hover:border-sky-400 hover:bg-sky-50/40 text-slate-800 shadow-sm'
                    }`}
                  >
                    <AnswerConfetti active={isRight} />
                    {choice}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* Activity B: Build the Word */}
        {round.activity === 'build' && (
          <>
            <button
              type="button"
              onClick={() => audioEngine.speakWord(round.word)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-900 font-extrabold text-base shadow-md transition"
            >
              <Volume2 className="w-5 h-5" />
              <span>SOUND</span>
            </button>

            {/* Word Slots */}
            <div className="relative flex items-center justify-center gap-2.5 sm:gap-3">
              <AnswerConfetti active={feedback === 'correct'} />
              {letters.map((_, idx) => {
                const filled = builtSlots[idx];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => filled && handleRemoveSlot(idx)}
                    className={`w-16 h-20 sm:w-20 sm:h-24 rounded-2xl border-4 font-display text-4xl sm:text-5xl font-extrabold flex items-center justify-center transition ${
                      feedback === 'correct'
                        ? 'animate-success-pop border-emerald-500 bg-emerald-50 text-emerald-700'
                        : feedback === 'wrong'
                          ? 'animate-shake-gentle border-rose-500 bg-rose-50 text-rose-700'
                          : filled
                            ? 'border-sky-500 bg-sky-50 text-sky-800'
                            : 'border-dashed border-slate-300 bg-slate-50 text-slate-300'
                    }`}
                  >
                    {filled ? filled.letter : ''}
                  </button>
                );
              })}
              {builtSlots.length > 0 && feedback !== 'correct' && (
                <button
                  type="button"
                  onClick={() => setBuiltSlots([])}
                  aria-label="Clear letters"
                  className="ml-1 w-11 h-11 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Letter Tiles */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {round.tiles.map((letter, idx) => {
                const isUsed = builtSlots.some((s) => s.tileIdx === idx);
                return (
                  <button
                    key={`${letter}-${idx}`}
                    type="button"
                    disabled={isUsed || feedback === 'correct'}
                    onClick={() => handleTileTap(letter, idx)}
                    className={`w-14 h-16 sm:w-16 sm:h-18 rounded-2xl border-2 font-display text-3xl font-extrabold transition active:scale-95 ${
                      isUsed
                        ? 'border-slate-100 bg-slate-100 text-slate-300'
                        : 'border-slate-200 bg-white hover:border-sky-400 hover:bg-sky-50 text-slate-800 shadow-sm'
                    }`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* Activity C: Blend the Sounds */}
        {round.activity === 'blend' && (
          <>
            <div
              className={`flex items-center justify-center transition-all duration-500 ${
                blendMerged ? 'gap-0.5 scale-110' : 'gap-3 sm:gap-5'
              }`}
            >
              {letters.map((ch, idx) => {
                const isActive = blendActiveIdx === idx;
                return (
                  <React.Fragment key={`${ch}-${idx}`}>
                    <button
                      type="button"
                      onClick={() => audioEngine.speakPhoneme(ch)}
                      className={`w-16 h-20 sm:w-20 sm:h-24 rounded-2xl border-4 font-display text-4xl sm:text-5xl font-extrabold uppercase flex items-center justify-center transition-all duration-300 ${
                        blendMerged
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : isActive
                            ? 'border-amber-400 bg-amber-50 text-amber-900 scale-110 shadow-lg'
                            : 'border-sky-200 bg-white text-slate-800 shadow-sm hover:border-sky-400'
                      }`}
                    >
                      {ch}
                    </button>
                    {!blendMerged && idx < letters.length - 1 && (
                      <span className="text-slate-300 font-extrabold text-xl">→</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {blendMerged && (
              <div className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-wider text-emerald-600 animate-bounce">
                {round.word}
              </div>
            )}

            <button
              type="button"
              onClick={handleBlendPlay}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-900 font-extrabold text-lg shadow-md transition"
            >
              <Volume2 className="w-6 h-6" />
              <span>{blendMerged ? 'Hear Again' : 'Blend Sounds'}</span>
            </button>
          </>
        )}

        {/* Feedback */}
        <div className="relative h-10 flex items-center justify-center">
          {round.activity === 'blend' && <AnswerConfetti active={feedback === 'correct'} />}
          {feedback === 'wrong' && (
            <span className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-base">
              Try again! 🔊
            </span>
          )}
        </div>
      </div>

      {/* Bottom Next Button */}
      <div className="w-full max-w-md flex justify-end">
        <button
          type="button"
          onClick={handleNext}
          disabled={feedback !== 'correct'}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-200 disabled:text-slate-400 text-white font-extrabold text-lg shadow-sm transition active:scale-95"
        >
          <span>{isLast ? 'Finish! 🎉' : 'Next →'}</span>
          {!isLast && <ArrowRight className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
};
