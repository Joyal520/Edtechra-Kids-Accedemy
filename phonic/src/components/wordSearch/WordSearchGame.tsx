import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Lock,
  RotateCcw,
  Search,
  Star,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import {
  useApp,
  type WordSearchLevelId,
  type WordSearchProgress,
} from '../../store/AppContext';
import { BuddyOwl } from '../characters/BuddyOwl';
import { ConfettiBurst } from '../ui/ConfettiBurst';
import {
  WORD_SEARCH_LEVELS,
  generateWordSearchPuzzle,
  type WordSearchLevelConfig,
} from './wordSearchConfig';

interface WordSearchGameProps {
  initialLevel?: WordSearchLevelId;
  progress?: WordSearchProgress;
  unlockAll?: boolean;
  onWordFound: (
    levelId: WordSearchLevelId,
    word: string,
    totalWordsInLevel: number,
    starsOnComplete?: number
  ) => void;
  onBack: () => void;
}

const FOUND_PALETTE = [
  'bg-amber-300 border-amber-500 text-[#172554]',
  'bg-violet-300 border-violet-500 text-[#172554]',
  'bg-sky-300 border-sky-500 text-[#172554]',
  'bg-pink-300 border-pink-500 text-[#172554]',
  'bg-emerald-300 border-emerald-500 text-[#172554]',
  'bg-orange-300 border-orange-500 text-[#172554]',
  'bg-teal-300 border-teal-500 text-[#172554]',
  'bg-indigo-300 border-indigo-500 text-[#172554]',
  'bg-lime-300 border-lime-500 text-[#172554]',
  'bg-rose-300 border-rose-500 text-[#172554]',
];

export const WordSearchGame: React.FC<WordSearchGameProps> = ({
  initialLevel = 1,
  progress,
  unlockAll = false,
  onWordFound,
  onBack,
}) => {
  const { settings, toggleSetting } = useApp();
  const [activeLevel, setActiveLevel] = useState<WordSearchLevelId>(initialLevel);
  const [puzzleSeed, setPuzzleSeed] = useState<number>(1);
  const [statusMsg, setStatusMsg] = useState<string>('Drag across letters to find each word!');
  const [justFoundWord, setJustFoundWord] = useState<string | null>(null);
  const [wrongFlash, setWrongFlash] = useState<boolean>(false);
  const [attempts, setAttempts] = useState<number>(0);

  const levelCfg: WordSearchLevelConfig = WORD_SEARCH_LEVELS[activeLevel - 1];
  const puzzle = useMemo(
    () => generateWordSearchPuzzle(levelCfg, activeLevel * 9973 + puzzleSeed),
    [levelCfg, activeLevel, puzzleSeed]
  );

  const foundWords = progress?.foundWordsByLevel?.[activeLevel] ?? [];
  const levelCompleted = foundWords.length >= levelCfg.words.length;
  const allFiveCompleted = (progress?.completedLevels?.length ?? 0) >= 5;

  // Map cell "r,c" -> color class for already-found words
  const cellColorMap = useMemo(() => {
    const map = new Map<string, string>();
    foundWords.forEach((w, idx) => {
      const p = puzzle.placements[w];
      if (!p) return;
      const cls = FOUND_PALETTE[idx % FOUND_PALETTE.length];
      p.cells.forEach(({ r, c }) => {
        map.set(`${r},${c}`, cls);
      });
    });
    return map;
  }, [foundWords, puzzle]);

  // Refs for zero-React-re-render dragging
  const gridRef = useRef<HTMLDivElement | null>(null);
  const cellRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const gridRectRef = useRef<DOMRect | null>(null);
  const draggingRef = useRef<boolean>(false);
  const startCellRef = useRef<{ r: number; c: number } | null>(null);
  const selectedCellsRef = useRef<{ r: number; c: number }[]>([]);
  const rafRef = useRef<number | null>(null);

  const setCellRef = useCallback((r: number, c: number, el: HTMLDivElement | null) => {
    const key = `${r},${c}`;
    if (el) cellRefs.current.set(key, el);
    else cellRefs.current.delete(key);
  }, []);

  const syncSelectionDom = useCallback((cells: { r: number; c: number }[]) => {
    const activeSet = new Set(cells.map((p) => `${p.r},${p.c}`));
    cellRefs.current.forEach((el, key) => {
      el.dataset.selecting = activeSet.has(key) ? 'true' : 'false';
    });
  }, []);

  const flushSelection = useCallback(() => {
    rafRef.current = null;
    syncSelectionDom(selectedCellsRef.current);
  }, [syncSelectionDom]);

  const scheduleFlush = useCallback(() => {
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(flushSelection);
    }
  }, [flushSelection]);

  const cellFromClientPos = (clientX: number, clientY: number): { r: number; c: number } | null => {
    const rect = gridRectRef.current;
    if (!rect) return null;
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) return null;
    const N = puzzle.gridSize;
    const c = Math.min(N - 1, Math.max(0, Math.floor((x / rect.width) * N)));
    const r = Math.min(N - 1, Math.max(0, Math.floor((y / rect.height) * N)));
    return { r, c };
  };

  const computeLineCells = (
    start: { r: number; c: number },
    end: { r: number; c: number }
  ): { r: number; c: number }[] => {
    const dr = end.r - start.r;
    const dc = end.c - start.c;
    const cells: { r: number; c: number }[] = [];
    // Only allow Left->Right (dc >= 0) or Top->Bottom (dr >= 0)
    if (Math.abs(dc) >= Math.abs(dr)) {
      const endC = Math.max(start.c, end.c);
      for (let c = start.c; c <= endC; c++) {
        cells.push({ r: start.r, c });
      }
    } else {
      const endR = Math.max(start.r, end.r);
      for (let r = start.r; r <= endR; r++) {
        cells.push({ r, c: start.c });
      }
    }
    return cells;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!gridRef.current) return;
    gridRectRef.current = gridRef.current.getBoundingClientRect();
    const cell = cellFromClientPos(e.clientX, e.clientY);
    if (!cell) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    startCellRef.current = cell;
    selectedCellsRef.current = [cell];
    syncSelectionDom([cell]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !startCellRef.current) return;
    const cell = cellFromClientPos(e.clientX, e.clientY);
    if (!cell) return;
    selectedCellsRef.current = computeLineCells(startCellRef.current, cell);
    scheduleFlush();
  };

  const finishDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const cells = selectedCellsRef.current;
    const word = cells.map(({ r, c }) => puzzle.grid[r][c]).join('');
    selectedCellsRef.current = [];
    startCellRef.current = null;
    syncSelectionDom([]);

    if (word.length < 2) return;

    const matchEntry = levelCfg.words.find((w) => w.word === word);
    if (matchEntry && !foundWords.includes(word)) {
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      const willComplete = foundWords.length + 1 >= levelCfg.words.length;
      const accuracy = Math.round(((foundWords.length + 1) / Math.max(1, nextAttempts)) * 100);
      const stars = accuracy >= 80 ? 3 : accuracy >= 55 ? 2 : 1;

      setJustFoundWord(word);
      setStatusMsg(`Great! You found ${word}!`);
      audioEngine.playSfx('correct');
      window.setTimeout(() => {
        audioEngine.stopSpeech();
        audioEngine.speakWordAsset(matchEntry.audioUrl, matchEntry.word);
      }, 180);

      onWordFound(levelCfg.id, word, levelCfg.words.length, willComplete ? stars : undefined);
    } else if (matchEntry && foundWords.includes(word)) {
      setStatusMsg(`You already found ${word}!`);
    } else {
      setAttempts((a) => a + 1);
      setWrongFlash(true);
      setStatusMsg('Keep looking! Drag left-to-right or top-to-bottom.');
      window.setTimeout(() => setWrongFlash(false), 360);
    }
  };

  const isLevelUnlocked = (lvl: WordSearchLevelId) => {
    if (unlockAll || lvl === 1) return true;
    const prev = (lvl - 1) as WordSearchLevelId;
    return (
      Boolean(progress?.completedLevels?.includes(prev)) ||
      (progress?.foundWordsByLevel?.[prev]?.length ?? 0) >= WORD_SEARCH_LEVELS[prev - 1].words.length
    );
  };

  const totalStars = Object.values(progress?.starsByLevel ?? {}).reduce<number>(
    (sum, s) => sum + (s ?? 0),
    0
  );
  const currentStars = progress?.starsByLevel?.[activeLevel] ?? 0;

  const gridTextSize =
    levelCfg.gridSize <= 6
      ? 'text-xl sm:text-2xl'
      : levelCfg.gridSize <= 8
        ? 'text-lg sm:text-xl'
        : levelCfg.gridSize <= 10
          ? 'text-sm sm:text-lg'
          : levelCfg.gridSize <= 12
            ? 'text-xs sm:text-base'
            : 'text-[11px] sm:text-sm';

  return (
    <div className="relative min-h-[calc(100vh-8rem)] rounded-[2rem] overflow-hidden border border-white/70 shadow-md word-connect-bg flex flex-col justify-between p-3 sm:p-5 gap-3 sm:gap-4">
      <ConfettiBurst active={levelCompleted && justFoundWord !== null} />

      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 z-10">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to Stage 9"
            className="w-11 h-11 rounded-full bg-[#FFFBEB] border-2 border-amber-200 flex items-center justify-center text-[#78350F] active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFFBEB]/95 border-2 border-amber-200">
            <BuddyOwl size={32} />
            <span className="font-display text-xs font-extrabold text-[#1E3A8A]">
              EdTechra Phonics
            </span>
          </div>
        </div>

        <div className="text-center px-5 py-2 rounded-2xl bg-[#FFFBEB]/95 border-2 border-amber-300 shadow-sm">
          <div className="font-display text-xl sm:text-2xl font-extrabold text-[#1E3A8A] leading-tight">
            Word Search
          </div>
          <div className="text-[11px] sm:text-xs font-extrabold text-amber-800">
            Find the Hidden Words · {levelCfg.subtitle}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFFBEB]/95 border-2 border-amber-200 font-display font-extrabold text-sm text-[#78350F]">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span>{totalStars}</span>
          </div>
          <button
            type="button"
            onClick={() => toggleSetting('soundEnabled')}
            aria-label="Toggle sound"
            className="w-11 h-11 rounded-full bg-[#FFFBEB] border-2 border-amber-200 flex items-center justify-center text-[#78350F] active:scale-95 transition-transform"
          >
            {settings.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Main 3-Column Game Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-center z-10 my-auto">
        {/* Left Panel — Level, Stars, Progress + Owl Mascot */}
        <div className="lg:col-span-3 flex lg:flex-col items-center justify-between gap-3">
          <div className="w-full rounded-3xl bg-[#FFFBEB]/95 border-2 border-amber-200 p-4 text-center space-y-2 shadow-sm">
            <div className="inline-block px-3 py-1 rounded-full bg-amber-400 text-[#1E3A8A] font-display text-sm font-extrabold">
              LEVEL {activeLevel}
            </div>
            <div className="text-xs font-extrabold text-slate-600">{levelCfg.title}</div>
            <div className="flex items-center justify-center gap-1">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`w-6 h-6 ${
                    s <= currentStars
                      ? 'fill-amber-400 text-amber-500'
                      : 'fill-slate-200 text-slate-300'
                  }`}
                />
              ))}
            </div>
            <div className="text-sm font-extrabold text-[#1E3A8A]">
              Find {levelCfg.words.length} Words
            </div>
            <div className="w-full h-3 rounded-full bg-amber-100 overflow-hidden border border-amber-200">
              <div
                className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${(foundWords.length / levelCfg.words.length) * 100}%` }}
              />
            </div>
            <div className="font-display text-sm font-extrabold text-[#78350F]">
              {foundWords.length} / {levelCfg.words.length}
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-center gap-1">
            <BuddyOwl size={84} mood={levelCompleted ? 'cheering' : 'happy'} />
            <span className="px-3 py-1 rounded-full bg-white/90 text-xs font-extrabold text-[#1E3A8A] shadow-sm text-center">
              {statusMsg}
            </span>
          </div>
        </div>

        {/* Center — Letter Grid */}
        <div className="lg:col-span-6 flex flex-col items-center gap-2">
          <div
            className={`w-full max-w-[460px] rounded-[1.75rem] bg-[#FFFBEB]/95 border-4 border-violet-400 p-2.5 sm:p-4 shadow-md transition-transform ${
              wrongFlash ? 'scale-[0.98]' : ''
            }`}
          >
            <div
              ref={gridRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              className="grid gap-1 sm:gap-1.5 touch-none select-none"
              style={{
                gridTemplateColumns: `repeat(${puzzle.gridSize}, minmax(0, 1fr))`,
              }}
            >
              {puzzle.grid.map((row, r) =>
                row.map((letter, c) => {
                  const foundCls = cellColorMap.get(`${r},${c}`);
                  return (
                    <div
                      key={`${r}-${c}`}
                      ref={(el) => setCellRef(r, c, el)}
                      data-selecting="false"
                      className={`aspect-square rounded-xl border-2 font-display font-extrabold flex items-center justify-center transition-colors duration-100 pointer-events-none ${gridTextSize} ${
                        foundCls
                          ? foundCls
                          : 'bg-white border-slate-200 text-[#172554]'
                      } data-[selecting=true]:bg-amber-400 data-[selecting=true]:border-amber-600 data-[selecting=true]:text-[#1E3A8A] data-[selecting=true]:scale-105`}
                    >
                      {letter}
                    </div>
                  );
                })
              )}
            </div>
          </div>
          <div className="lg:hidden px-3 py-1 rounded-full bg-white/90 text-xs font-extrabold text-[#1E3A8A] text-center">
            {statusMsg}
          </div>
        </div>

        {/* Right Panel — Find These Words */}
        <div className="lg:col-span-3 rounded-3xl bg-[#FFFBEB]/95 border-2 border-amber-200 p-3.5 sm:p-4 space-y-2.5 shadow-sm">
          <div className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-600 text-white font-display text-sm font-extrabold shadow-sm">
            <Search className="w-4 h-4" />
            <span>Find These Words</span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
            {levelCfg.words.map((entry) => {
              const isFound = foundWords.includes(entry.word);
              return (
                <button
                  key={entry.word}
                  type="button"
                  onClick={() => {
                    audioEngine.stopSpeech();
                    audioEngine.speakWordAsset(entry.audioUrl, entry.word);
                  }}
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-2xl border-2 transition active:scale-95 ${
                    isFound
                      ? 'bg-emerald-100 border-emerald-400 text-emerald-900'
                      : 'bg-white border-amber-100 hover:border-amber-300 text-[#172554]'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xl shrink-0" aria-hidden="true">
                      {entry.emoji}
                    </span>
                    <span
                      className={`font-display text-sm sm:text-base font-extrabold truncate ${
                        isFound ? 'line-through opacity-80' : ''
                      }`}
                    >
                      {entry.word}
                    </span>
                  </div>
                  {isFound ? (
                    <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  ) : (
                    <Volume2 className="w-4 h-4 text-sky-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Level Completion Banner */}
      {levelCompleted && (
        <div className="z-10 rounded-3xl bg-[#FFFBEB]/95 border-2 border-emerald-400 p-4 flex flex-wrap items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <div className="font-display text-lg font-extrabold text-[#172554]">
                {activeLevel === 5 && allFiveCompleted
                  ? '🏆 Phonics Word Search Champion!'
                  : `Level ${activeLevel} Complete!`}
              </div>
              <div className="text-xs font-bold text-slate-600">
                Found {foundWords.length}/{levelCfg.words.length} words · Total Score:{' '}
                {progress?.totalScore ?? 0} pts
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPuzzleSeed((s) => s + 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white border border-slate-200 text-slate-700 font-extrabold text-xs sm:text-sm hover:bg-slate-50"
            >
              <RotateCcw className="w-4 h-4" />
              <span>New Grid</span>
            </button>
            {activeLevel < 5 && (
              <button
                type="button"
                onClick={() => {
                  setActiveLevel((activeLevel + 1) as WordSearchLevelId);
                  setJustFoundWord(null);
                  setAttempts(0);
                  setStatusMsg('Drag across letters to find each word!');
                }}
                className="px-5 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-extrabold text-sm shadow-sm"
              >
                Next Level →
              </button>
            )}
          </div>
        </div>
      )}

      {/* Bottom 5-Level Selector */}
      <div className="z-10 flex items-center justify-center gap-2 flex-wrap">
        <button
          type="button"
          disabled={activeLevel === 1}
          onClick={() => setActiveLevel((activeLevel - 1) as WordSearchLevelId)}
          aria-label="Previous level"
          className="w-10 h-10 rounded-full bg-[#FFFBEB] border-2 border-amber-200 disabled:opacity-45 flex items-center justify-center text-[#78350F]"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {WORD_SEARCH_LEVELS.map((lvl) => {
          const unlocked = isLevelUnlocked(lvl.id);
          const stars = progress?.starsByLevel?.[lvl.id] ?? 0;
          const isCurrent = activeLevel === lvl.id;
          return (
            <button
              key={lvl.id}
              type="button"
              disabled={!unlocked}
              onClick={() => {
                setActiveLevel(lvl.id);
                setJustFoundWord(null);
                setAttempts(0);
                setStatusMsg('Drag across letters to find each word!');
              }}
              className={`px-3.5 py-2 rounded-2xl border-2 font-display text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition ${
                isCurrent
                  ? 'bg-amber-400 border-amber-600 text-[#1E3A8A] shadow-sm'
                  : unlocked
                    ? 'bg-[#4D7C0F]/90 border-[#3F6212] text-white hover:bg-[#3F6212]'
                    : 'bg-[#4D7C0F]/60 border-[#3F6212]/60 text-white/75 cursor-not-allowed'
              }`}
            >
              {!unlocked && <Lock className="w-3.5 h-3.5" />}
              <span>Level {lvl.id}</span>
              {stars > 0 && <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />}
            </button>
          );
        })}

        <button
          type="button"
          disabled={activeLevel === 5 || !isLevelUnlocked((activeLevel + 1) as WordSearchLevelId)}
          onClick={() => setActiveLevel((activeLevel + 1) as WordSearchLevelId)}
          aria-label="Next level"
          className="w-10 h-10 rounded-full bg-[#FFFBEB] border-2 border-amber-200 disabled:opacity-45 flex items-center justify-center text-[#78350F]"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
