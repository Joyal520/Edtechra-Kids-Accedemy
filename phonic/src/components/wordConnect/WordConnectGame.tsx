import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Lock,
  Play,
  RotateCcw,
  Star,
  Volume2,
} from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import type { WordConnectLevelId, WordConnectProgress } from '../../store/AppContext';
import { ConfettiBurst } from '../ui/ConfettiBurst';
import { WORD_CONNECT_AUDIO, WORD_CONNECT_LEVELS } from './wordConnectConfig';

interface WordConnectGameProps {
  initialLevel?: WordConnectLevelId;
  progress?: WordConnectProgress;
  unlockAll?: boolean;
  onWordFound: (levelId: WordConnectLevelId, word: string, totalWordsInLevel: number) => void;
  onBack: () => void;
}

interface WheelNode {
  letter: string;
  x: number;
  y: number;
}

const WHEEL_SIZE = 280;
const WHEEL_CENTER = WHEEL_SIZE / 2;

export const WordConnectGame: React.FC<WordConnectGameProps> = ({
  initialLevel = 1,
  progress,
  unlockAll = false,
  onWordFound,
  onBack,
}) => {
  const [activeLevel, setActiveLevel] = useState<WordConnectLevelId>(initialLevel);
  const [statusMsg, setStatusMsg] = useState<string>('');
  const [justFoundWord, setJustFoundWord] = useState<string | null>(null);

  const levelCfg = WORD_CONNECT_LEVELS[activeLevel - 1];
  const foundWords = progress?.foundWordsByLevel?.[activeLevel] ?? [];
  const levelCompleted = foundWords.length >= levelCfg.words.length;

  // Refs for 100% zero-React-rerender pointer dragging
  const wheelRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<SVGPolylineElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wheelRectRef = useRef<DOMRect | null>(null);
  const selectedRef = useRef<number[]>([]);
  const draggingRef = useRef<boolean>(false);
  const pointerPosRef = useRef<{ x: number; y: number } | null>(null);
  const rafIdRef = useRef<number | null>(null);

  const nodes: WheelNode[] = useMemo(() => {
    const count = levelCfg.letters.length;
    const radius = count <= 6 ? 88 : count <= 11 ? 98 : 104;
    return levelCfg.letters.map((letter, idx) => {
      const angle = (idx / count) * Math.PI * 2 - Math.PI / 2;
      return {
        letter,
        x: WHEEL_CENTER + radius * Math.cos(angle),
        y: WHEEL_CENTER + radius * Math.sin(angle),
      };
    });
  }, [levelCfg.letters]);

  const tileSize = levelCfg.letters.length <= 6 ? 54 : levelCfg.letters.length <= 11 ? 44 : 40;
  const hitRadiusSq = (tileSize * 0.64) ** 2;

  const syncTileAttributes = useCallback((indices: number[]) => {
    const activeSet = new Set(indices);
    for (let i = 0; i < tileRefs.current.length; i++) {
      const el = tileRefs.current[i];
      if (el) {
        el.dataset.active = activeSet.has(i) ? 'true' : 'false';
      }
    }
  }, []);

  const flushVisuals = useCallback(() => {
    rafIdRef.current = null;
    const pts = selectedRef.current.map((i) => `${nodes[i].x},${nodes[i].y}`);
    const p = pointerPosRef.current;
    if (draggingRef.current && p && pts.length > 0) {
      pts.push(`${p.x},${p.y}`);
    }
    if (lineRef.current) {
      lineRef.current.setAttribute('points', pts.join(' '));
    }
    if (previewRef.current) {
      const word = selectedRef.current.map((i) => nodes[i].letter).join('');
      previewRef.current.textContent = word || 'Swipe letters to make a word';
    }
  }, [nodes]);

  const scheduleFlush = useCallback(() => {
    if (rafIdRef.current === null) {
      rafIdRef.current = requestAnimationFrame(flushVisuals);
    }
  }, [flushVisuals]);

  const clearDrag = useCallback(() => {
    draggingRef.current = false;
    pointerPosRef.current = null;
    selectedRef.current = [];
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    syncTileAttributes([]);
    flushVisuals();
  }, [flushVisuals, syncTileAttributes]);

  useEffect(() => {
    clearDrag();
    setStatusMsg('');
    setJustFoundWord(null);
    return () => {
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
      audioEngine.stopSpeech();
    };
  }, [activeLevel, clearDrag]);

  const toWheelCoords = (clientX: number, clientY: number) => {
    const rect = wheelRectRef.current;
    if (!rect) return null;
    return {
      x: ((clientX - rect.left) * WHEEL_SIZE) / rect.width,
      y: ((clientY - rect.top) * WHEEL_SIZE) / rect.height,
    };
  };

  const findHitNode = (wx: number, wy: number): number => {
    for (let i = 0; i < nodes.length; i++) {
      const dx = wx - nodes[i].x;
      const dy = wy - nodes[i].y;
      if (dx * dx + dy * dy <= hitRadiusSq) return i;
    }
    return -1;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!wheelRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    wheelRectRef.current = wheelRef.current.getBoundingClientRect();
    const coords = toWheelCoords(e.clientX, e.clientY);
    if (!coords) return;

    const hit = findHitNode(coords.x, coords.y);
    if (hit >= 0) {
      draggingRef.current = true;
      pointerPosRef.current = coords;
      selectedRef.current = [hit];
      syncTileAttributes([hit]);
      if (statusMsg) setStatusMsg('');
      flushVisuals();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const coords = toWheelCoords(e.clientX, e.clientY);
    if (!coords) return;

    pointerPosRef.current = coords;
    const hit = findHitNode(coords.x, coords.y);
    const sel = selectedRef.current;
    if (hit >= 0) {
      if (sel.length >= 2 && hit === sel[sel.length - 2]) {
        const next = sel.slice(0, -1);
        selectedRef.current = next;
        syncTileAttributes(next);
      } else if (!sel.includes(hit)) {
        const next = [...sel, hit];
        selectedRef.current = next;
        syncTileAttributes(next);
      }
    }
    scheduleFlush();
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    const formed = selectedRef.current.map((i) => nodes[i].letter).join('');
    clearDrag();

    if (formed.length < 2) return;

    if (levelCfg.words.includes(formed)) {
      if (foundWords.includes(formed)) {
        setStatusMsg(`${formed} is already found!`);
        audioEngine.speakWordAsset(WORD_CONNECT_AUDIO[formed] ?? '', formed);
        return;
      }
      audioEngine.playSfx('correct');
      setJustFoundWord(formed);
      setStatusMsg(`Great! ${formed}!`);
      onWordFound(activeLevel, formed, levelCfg.words.length);
      window.setTimeout(() => {
        audioEngine.speakWordAsset(WORD_CONNECT_AUDIO[formed] ?? '', formed);
      }, 160);
    } else {
      audioEngine.playSfx('tryAgain');
      setStatusMsg(`"${formed}" — Try again!`);
    }
  };

  const isLevelUnlocked = (lvl: WordConnectLevelId) => {
    if (unlockAll || lvl === 1) return true;
    const prev = (lvl - 1) as WordConnectLevelId;
    return (
      Boolean(progress?.completedLevels?.includes(prev)) ||
      (progress?.foundWordsByLevel?.[prev]?.length ?? 0) >= 5
    );
  };

  const totalStars = Object.values(progress?.starsByLevel ?? {}).reduce<number>(
    (sum, s) => sum + (s ?? 0),
    0
  );

  return (
    <div className="relative min-h-[calc(100vh-8rem)] rounded-[2rem] overflow-hidden border border-white/70 shadow-md word-connect-bg flex flex-col justify-between p-3 sm:p-6 gap-4">
      <ConfettiBurst active={levelCompleted && justFoundWord !== null} />

      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 z-10">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to Stage 8"
          className="w-11 h-11 rounded-full bg-[#FFFBEB] border-2 border-amber-200 flex items-center justify-center text-[#78350F] active:scale-95 transition-transform"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="text-center px-5 py-2 rounded-2xl bg-[#FFFBEB]/95 border-2 border-amber-300">
          <div className="font-display text-xl sm:text-2xl font-extrabold text-[#1E3A8A] leading-tight">
            Word Connect
          </div>
          <div className="text-[11px] sm:text-xs font-extrabold text-amber-800">
            Make Words From the Letters · {foundWords.length}/5
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFFBEB]/95 border-2 border-amber-200 font-display font-extrabold text-sm text-[#78350F]">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span>{totalStars}</span>
          </div>
          <button
            type="button"
            onClick={clearDrag}
            aria-label="Reset selection"
            className="w-11 h-11 rounded-full bg-[#FFFBEB] border-2 border-amber-200 flex items-center justify-center text-[#78350F] active:scale-95 transition-transform"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Game Area: 5 Word Rows with Clues + Circular Letter Wheel */}
      <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-5 max-w-4xl w-full mx-auto z-10">
        {/* 5 Numbered Word Rows */}
        <div className="md:col-span-6 rounded-3xl bg-white/90 border-2 border-white p-4 sm:p-5 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-extrabold text-[#1E3A8A] pb-1">
            <span>
              {levelCfg.title} · {levelCfg.subtitle}
            </span>
            <span className="text-emerald-700">{foundWords.length} / 5 Words</span>
          </div>

          {levelCfg.words.map((word, rowIdx) => {
            const isFound = foundWords.includes(word);
            const isFresh = justFoundWord === word;
            const clueIndices = levelCfg.clues[word] ?? [];
            return (
              <div
                key={word}
                className={`flex items-center gap-2 rounded-2xl p-1.5 ${
                  isFresh ? 'bg-emerald-50 ring-2 ring-emerald-400' : ''
                }`}
              >
                <span className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-xl bg-[#FEF3C7] border border-amber-300 font-display font-extrabold text-sm text-[#78350F] flex items-center justify-center">
                  {rowIdx + 1}
                </span>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {word.split('').map((ch, cIdx) => {
                    const isClue = clueIndices.includes(cIdx);
                    const showLetter = isFound || isClue;
                    return (
                      <span
                        key={`${word}-${cIdx}`}
                        className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl font-display text-lg sm:text-xl font-extrabold flex items-center justify-center border-2 ${
                          isFound
                            ? 'bg-[#16A34A] border-[#15803D] text-white'
                            : isClue
                              ? 'bg-[#FEF3C7] border-amber-400 text-[#78350F]'
                              : 'bg-[#4D7C0F]/85 border-[#3F6212] text-transparent select-none'
                        }`}
                      >
                        {showLetter ? ch : ''}
                      </span>
                    );
                  })}
                </div>

                {isFound && (
                  <button
                    type="button"
                    onClick={() => audioEngine.speakWordAsset(WORD_CONNECT_AUDIO[word] ?? '', word)}
                    aria-label={`Hear ${word}`}
                    className="ml-auto w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 hover:bg-emerald-200 flex items-center justify-center"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Circular Letter Wheel */}
        <div className="md:col-span-6 flex flex-col items-center gap-3">
          <div
            ref={previewRef}
            className="min-h-[38px] px-5 py-1.5 rounded-full bg-[#FFFBEB]/95 border-2 border-amber-300 font-display text-lg font-extrabold text-[#1E3A8A] tracking-widest flex items-center justify-center"
          >
            {statusMsg || 'Swipe letters to make a word'}
          </div>

          <div
            ref={wheelRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={clearDrag}
            style={{ width: WHEEL_SIZE, height: WHEEL_SIZE, touchAction: 'none' }}
            className="relative rounded-full bg-[#FFF9E6]/95 border-4 border-amber-200 select-none"
          >
            <svg
              width={WHEEL_SIZE}
              height={WHEEL_SIZE}
              viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`}
              className="absolute inset-0 pointer-events-none"
            >
              <polyline
                ref={lineRef}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.9"
              />
            </svg>

            {nodes.map((node, idx) => (
              <div
                key={`${activeLevel}-${idx}-${node.letter}`}
                ref={(el) => {
                  tileRefs.current[idx] = el;
                }}
                data-active="false"
                style={{
                  width: tileSize,
                  height: tileSize,
                  transform: `translate3d(${node.x - tileSize / 2}px, ${node.y - tileSize / 2}px, 0)`,
                  willChange: 'transform',
                }}
                className={`absolute top-0 left-0 rounded-full font-display font-extrabold flex items-center justify-center select-none pointer-events-none border-2 bg-[#7C3AED] border-[#5B21B6] text-white data-[active=true]:bg-amber-400 data-[active=true]:border-amber-600 data-[active=true]:text-[#1E3A8A] ${
                  tileSize >= 50 ? 'text-2xl' : 'text-lg'
                }`}
              >
                {node.letter}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Level Selector Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2 z-10">
        <button
          type="button"
          disabled={activeLevel <= 1}
          onClick={() => setActiveLevel((l) => Math.max(1, l - 1) as WordConnectLevelId)}
          aria-label="Previous level"
          className="w-10 h-10 rounded-full bg-[#FFFBEB] border-2 border-amber-200 disabled:opacity-45 flex items-center justify-center text-[#78350F]"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {WORD_CONNECT_LEVELS.map((lvl) => {
          const unlocked = isLevelUnlocked(lvl.id);
          const done =
            Boolean(progress?.completedLevels?.includes(lvl.id)) ||
            (progress?.foundWordsByLevel?.[lvl.id]?.length ?? 0) >= 5;
          const isCurrent = activeLevel === lvl.id;
          return (
            <button
              key={lvl.id}
              type="button"
              disabled={!unlocked}
              onClick={() => unlocked && setActiveLevel(lvl.id)}
              className={`px-3.5 py-2 rounded-2xl border-2 font-display text-xs sm:text-sm font-extrabold flex items-center gap-1.5 ${
                isCurrent
                  ? 'bg-amber-400 border-amber-600 text-[#1E3A8A]'
                  : done
                    ? 'bg-emerald-500 border-emerald-700 text-white'
                    : unlocked
                      ? 'bg-white/90 border-amber-200 text-[#1E3A8A]'
                      : 'bg-[#4D7C0F]/80 border-[#3F6212] text-white/80 cursor-not-allowed'
              }`}
            >
              <span>Level {lvl.id}</span>
              {!unlocked ? (
                <Lock className="w-3.5 h-3.5" />
              ) : done ? (
                <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              ) : null}
            </button>
          );
        })}

        <button
          type="button"
          disabled={activeLevel >= 5 || !isLevelUnlocked((activeLevel + 1) as WordConnectLevelId)}
          onClick={() => setActiveLevel((l) => Math.min(5, l + 1) as WordConnectLevelId)}
          aria-label="Next level"
          className="w-10 h-10 rounded-full bg-[#FFFBEB] border-2 border-amber-200 disabled:opacity-45 flex items-center justify-center text-[#78350F]"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {levelCompleted && activeLevel < 5 && (
          <button
            type="button"
            onClick={() => setActiveLevel((activeLevel + 1) as WordConnectLevelId)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-500 border-2 border-amber-600 text-[#1E3A8A] font-display font-extrabold text-sm active:scale-95"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Play Level {activeLevel + 1}</span>
          </button>
        )}
      </div>
    </div>
  );
};
