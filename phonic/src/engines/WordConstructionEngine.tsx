import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, Layers, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import {
  ActivityCard,
  AudioButton,
  FeedbackPanel,
  InstructionPanel,
  PrimaryButton,
  SecondaryButton,
} from '../components/ui';
import { audioEngine } from '../audio/audioEngine';
import { isMultiLetterPhoneme } from '../audio/phonemeMap';
import { getWordVisual } from '../assets/wordVisuals';
import type { AdaptiveItemEvent } from '../store/AppContext';
import type { ActivityCompletionPayload, WordConstructionConfig } from './types';

interface WordConstructionEngineProps {
  config: WordConstructionConfig;
  onComplete?: (payload: ActivityCompletionPayload) => void;
}

const DEFAULT_TAUGHT_FALLBACK = ['s', 'a', 't', 'p'];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const WordConstructionEngine: React.FC<WordConstructionEngineProps> = ({
  config,
  onComplete,
}) => {
  const startRef = useRef(Date.now());
  const eventsRef = useRef<AdaptiveItemEvent[]>([]);

  // --- SOUND-SLIDE BLENDING STATE ---
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [sliderVal, setSliderVal] = useState(0);
  const [activeSoundIdx, setActiveSoundIdx] = useState(-1);
  const [blendedDone, setBlendedDone] = useState(false);

  // --- SOUND-BOXES SPELLING STATE ---
  const [filled, setFilled] = useState<(string | null)[]>([]);
  const [usedTileIds, setUsedTileIds] = useState<string[]>([]);
  const [boxMsg, setBoxMsg] = useState<{ tone: 'info' | 'success' | 'retry'; msg: string }>({
    tone: 'info',
    msg: 'Tap each sound tile in order to spell the word.',
  });

  // --- WORD-LADDER STATE ---
  const [ladderIdx, setLadderIdx] = useState(0);

  const current = config.items[selectedIdx] ?? config.items[0];
  const decoyPool =
    config.allowedDecoys && config.allowedDecoys.length > 0
      ? config.allowedDecoys
      : DEFAULT_TAUGHT_FALLBACK;

  const tileBank = useMemo(() => {
    if (!current) return [];
    const singleDecoys = decoyPool.filter((d) => !current.phonemes.includes(d) && d.length <= 3);
    const extras = singleDecoys.slice(0, 3);
    return shuffle([...current.phonemes, ...extras]).map((val, i) => ({ id: `${i}-${val}`, val }));
  }, [current, decoyPool]);

  if (!current && config.mode !== 'word-ladder') return null;

  // =========================================================
  // MODE 1: FOCUSED SOUND-BUTTONS & SOUND-SLIDE BLENDING
  // Modeled on The Phonics App's crisp orthography-first stage
  // =========================================================
  if (config.mode === 'sound-slide' && current) {
    const visual = getWordVisual(current.word);
    const len = Math.max(1, current.phonemes.length);

    const handleSliderChange = (nextVal: number) => {
      setSliderVal(nextVal);
      if (nextVal >= 88) {
        if (!blendedDone) {
          setActiveSoundIdx(-1);
          setBlendedDone(true);
          audioEngine.playSfx('slide');
          audioEngine.speakWord(current.word);
          eventsRef.current.push({
            target: current.word,
            isCorrect: true,
            responseMs: Date.now() - startRef.current,
            isWord: true,
          });
        }
        return;
      }
      setBlendedDone(false);
      const stepIdx = Math.min(len - 1, Math.floor((nextVal / 88) * len));
      if (stepIdx !== activeSoundIdx && nextVal > 4) {
        setActiveSoundIdx(stepIdx);
        audioEngine.speakPhoneme(current.phonemes[stepIdx]);
      }
    };

    const handleTapBlendBtn = () => {
      setBlendedDone(false);
      setSliderVal(12);
      audioEngine.speakSequence(
        current.phonemes,
        current.word,
        (step) => {
          setActiveSoundIdx(step);
          if (step >= 0) {
            setSliderVal(Math.round(((step + 0.5) / len) * 84));
          }
        },
        () => {
          setSliderVal(100);
          setBlendedDone(true);
          audioEngine.playSfx('correct');
          eventsRef.current.push({
            target: current.word,
            isCorrect: true,
            responseMs: Date.now() - startRef.current,
            isWord: true,
          });
        }
      );
    };

    const handleTapSegmentBtn = () => {
      setBlendedDone(false);
      setSliderVal(0);
      audioEngine.speakSegmentation(
        current.phonemes,
        (step) => setActiveSoundIdx(step),
        () => setActiveSoundIdx(-1)
      );
    };

    return (
      <div className="space-y-4">
        <ActivityCard className="text-center space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-lg border border-[#E2DDD5] bg-[#FAF8F5] px-3 py-1 text-xs font-bold text-[#475569]">
              Word {selectedIdx + 1} of {config.items.length}
            </span>
            <AudioButton
              variant="slow"
              label="Slow Word"
              onClick={() => audioEngine.speakWord(current.word, true)}
            />
          </div>

          {/* Primary Play Whole Word Icon (The Phonics App pattern) */}
          <div className="flex justify-center">
            <AudioButton
              variant="word"
              label={`Hear Whole Word: ${current.word}`}
              onClick={() => {
                audioEngine.speakWord(current.word);
                setSliderVal(100);
                setBlendedDone(true);
              }}
            />
          </div>

          {/* Crisp Single-Story Letters + Circular Sound Dots / Digraph Bars */}
          <div
            className={`flex flex-wrap items-center justify-center py-3 transition-all duration-300 ${
              blendedDone ? 'gap-2 animate-slide-merge' : 'gap-4 sm:gap-6'
            }`}
          >
            {current.phonemes.map((ph, idx) => {
              const multi = isMultiLetterPhoneme(ph);
              const active = activeSoundIdx === idx || blendedDone;
              return (
                <button
                  key={`${ph}-${idx}`}
                  type="button"
                  onClick={() => {
                    setBlendedDone(false);
                    setActiveSoundIdx(idx);
                    audioEngine.speakPhoneme(ph, false, () => {
                      setActiveSoundIdx(-1);
                    });
                  }}
                  aria-label={`Sound ${ph}`}
                  className="btn-calm flex flex-col items-center rounded-xl px-3 py-2 focus-visible:outline-[#0F766E]"
                >
                  <span
                    className={`font-phonics text-5xl sm:text-6xl font-bold leading-none transition-colors ${
                      active ? 'text-[#0F766E]' : 'text-[#14213D]'
                    }`}
                  >
                    {ph}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`mt-3 transition-colors ${
                      multi ? 'h-2.5 w-11 rounded-full' : 'h-4 w-4 rounded-full'
                    } ${active ? 'bg-[#0F766E]' : 'bg-[#14213D]'}`}
                  />
                </button>
              );
            })}
          </div>

          {/* Smooth Sound Slider */}
          <div className="mx-auto max-w-sm rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] px-4 py-3">
            <div className="flex justify-between text-[11px] font-bold text-[#475569] mb-1.5">
              <span>Slide across to blend</span>
              <span className="text-[#0F766E]">{blendedDone ? 'Blended' : 'Slide right'}</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={sliderVal}
              onChange={(e) => handleSliderChange(Number(e.target.value))}
              aria-label="Slide sounds together to blend"
              className="w-full h-2.5 accent-[#0F766E] cursor-pointer"
            />
          </div>

          {blendedDone && (
            <div className="mx-auto inline-flex items-center gap-3 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-5 py-2.5 animate-pop-in">
              <span className="text-2xl" aria-hidden="true">
                {visual.emoji}
              </span>
              <span className="font-phonics text-2xl font-bold text-[#15803D]">{current.word}</span>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-2.5">
            <PrimaryButton onClick={handleTapBlendBtn}>
              <Sparkles className="h-4 w-4" /> Blend Sounds
            </PrimaryButton>
            <SecondaryButton onClick={handleTapSegmentBtn}>
              <Layers className="h-4 w-4" /> Segment Sounds
            </SecondaryButton>
          </div>
        </ActivityCard>

        {/* Word Chips */}
        <div className="flex flex-wrap gap-2 justify-center">
          {config.items.map((item, idx) => (
            <button
              key={`${item.word}-${idx}`}
              type="button"
              onClick={() => {
                setSelectedIdx(idx);
                setSliderVal(0);
                setActiveSoundIdx(-1);
                setBlendedDone(false);
                startRef.current = Date.now();
                audioEngine.playSfx('tap');
              }}
              className={`min-h-[42px] rounded-xl border px-4 py-1.5 font-phonics text-base font-bold transition ${
                idx === selectedIdx
                  ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                  : 'border-[#CBD5E1] bg-white text-[#14213D] hover:border-[#0F766E]/60'
              }`}
            >
              {item.word}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // =========================================================
  // MODE 2: WORD-LADDER (CHANGE ONE SOUND)
  // =========================================================
  if (config.mode === 'word-ladder') {
    const chain = config.chainWords ?? [];
    if (!chain.length) return null;

    const currentWord = chain[ladderIdx];
    const nextWord = chain[ladderIdx + 1];

    const diffLetter = (a: string, b: string) => {
      for (let i = 0; i < Math.max(a.length, b.length); i++) {
        if (a[i] !== b[i]) return b[i] ?? '';
      }
      return '';
    };

    const targetDiff = nextWord ? diffLetter(currentWord, nextWord) : '';
    const safeDecoys = decoyPool.filter((d) => d !== targetDiff && d.length === 1);
    const ladderChoices = nextWord ? shuffle([targetDiff || nextWord[0], ...safeDecoys.slice(0, 2)]) : [];

    const handleStepLadder = (picked: string) => {
      if (!nextWord) return;
      const ok = picked === targetDiff;
      eventsRef.current.push({
        target: nextWord,
        isCorrect: ok,
        responseMs: Date.now() - startRef.current,
        confusedWith: ok ? undefined : picked,
        isWord: true,
      });
      startRef.current = Date.now();
      if (ok) {
        audioEngine.playSfx('correct');
        audioEngine.speakWord(nextWord);
        if (ladderIdx + 1 < chain.length - 1) {
          setLadderIdx((i) => i + 1);
        } else {
          setLadderIdx(chain.length - 1);
          const evs = eventsRef.current;
          const acc = Math.max(
            60,
            Math.round((evs.filter((e) => e.isCorrect).length / Math.max(1, evs.length)) * 100)
          );
          onComplete?.({
            activityType: 'word-ladder',
            accuracy: acc,
            attempts: evs.length,
            avgResponseMs: Math.round(evs.reduce((s, e) => s + e.responseMs, 0) / Math.max(1, evs.length)),
            events: evs,
          });
        }
      } else {
        audioEngine.playSfx('tryAgain');
      }
    };

    return (
      <ActivityCard className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-[#14213D]">
            Word Ladder — Change One Sound
          </h3>
          <span className="text-xs font-bold text-[#0F766E]">
            Step {ladderIdx + 1} of {chain.length}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {chain.map((w, idx) => (
            <React.Fragment key={`${w}-${idx}`}>
              <button
                type="button"
                onClick={() => audioEngine.speakWord(w)}
                className={`rounded-xl border px-4 py-2 font-phonics text-lg font-bold transition ${
                  idx === ladderIdx
                    ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                    : idx < ladderIdx
                      ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]'
                      : 'border-[#E2DDD5] bg-[#FAF8F5] text-[#475569]'
                }`}
              >
                {w}
              </button>
              {idx < chain.length - 1 && <ArrowRight className="h-4 w-4 text-[#94A3B8]" />}
            </React.Fragment>
          ))}
        </div>

        {nextWord ? (
          <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm font-semibold text-[#14213D]">
              Change one sound in <span className="font-phonics underline">{currentWord}</span> to make{' '}
              <button
                type="button"
                onClick={() => audioEngine.speakWord(nextWord)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 font-phonics text-[#0F766E]"
              >
                <Volume2 className="h-3.5 w-3.5" /> {nextWord}
              </button>
            </div>
            <div className="flex gap-2">
              {ladderChoices.map((ch, i) => (
                <button
                  key={`${ch}-${i}`}
                  type="button"
                  onClick={() => handleStepLadder(ch)}
                  className="btn-calm min-w-[48px] min-h-[44px] rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 font-phonics text-lg font-bold text-[#14213D] hover:border-[#0F766E] hover:bg-[#F0FDFA]"
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <FeedbackPanel tone="success" message="Word ladder completed!" />
        )}
      </ActivityCard>
    );
  }

  // =========================================================
  // MODE 3: SOUND-BOXES (ELKONIN SEGMENTING & SPELLING)
  // =========================================================
  const slots: (string | null)[] = Array.from(
    { length: current.phonemes.length },
    (_, i) => filled[i] ?? null
  );
  const visual = getWordVisual(current.word);

  const handlePickTile = (tile: { id: string; val: string }) => {
    if (usedTileIds.includes(tile.id)) return;
    const nextEmpty = slots.findIndex((s) => s === null);
    if (nextEmpty === -1) return;

    audioEngine.speakPhoneme(tile.val);
    const nextSlots = [...slots];
    nextSlots[nextEmpty] = tile.val;
    setFilled(nextSlots);
    setUsedTileIds([...usedTileIds, tile.id]);

    if (nextSlots.every((s) => s !== null)) {
      const built = nextSlots.join('').toLowerCase();
      const isCorrect = built === current.word.toLowerCase();
      eventsRef.current.push({
        target: current.word,
        isCorrect,
        responseMs: Date.now() - startRef.current,
        confusedWith: isCorrect ? undefined : built,
        isWord: true,
      });
      startRef.current = Date.now();

      if (isCorrect) {
        audioEngine.playSfx('correct');
        audioEngine.speakWord(current.word);
        setBoxMsg({ tone: 'success', msg: `Correct — "${current.word}".` });
        setTimeout(() => {
          if (selectedIdx + 1 < config.items.length) {
            setSelectedIdx((i) => i + 1);
            setFilled([]);
            setUsedTileIds([]);
            setBoxMsg({ tone: 'info', msg: 'Listen carefully and place one sound in each box.' });
          } else {
            const evs = eventsRef.current;
            const acc = Math.max(
              55,
              Math.round((evs.filter((e) => e.isCorrect).length / Math.max(1, evs.length)) * 100)
            );
            onComplete?.({
              activityType: 'word-construction-boxes',
              accuracy: acc,
              attempts: evs.length,
              avgResponseMs: Math.round(evs.reduce((s, e) => s + e.responseMs, 0) / Math.max(1, evs.length)),
              events: evs,
            });
          }
        }, 900);
      } else {
        audioEngine.playSfx('tryAgain');
        setBoxMsg({
          tone: 'retry',
          msg: `Listen closely to "${current.word}", tap Reset, and place one sound in each box.`,
        });
      }
    }
  };

  return (
    <div className="space-y-4">
      <InstructionPanel
        objective={config.learningObjective ?? 'Segment spoken words into Elkonin sound boxes'}
        instruction={boxMsg.msg}
        speechText={current.word}
      />

      {boxMsg.tone !== 'info' && <FeedbackPanel tone={boxMsg.tone} message={boxMsg.msg} />}

      <ActivityCard className="text-center space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-lg border border-[#E2DDD5] bg-[#FAF8F5] px-3 py-1 text-xs font-bold text-[#475569]">
            Word {selectedIdx + 1} of {config.items.length}
          </span>
          <div className="flex gap-2">
            <AudioButton
              variant="word"
              label="Hear Word"
              onClick={() => audioEngine.speakWord(current.word)}
            />
            <button
              type="button"
              onClick={() => {
                setFilled([]);
                setUsedTileIds([]);
                setBoxMsg({ tone: 'info', msg: 'Place one sound in each box from left to right.' });
                audioEngine.speakWord(current.word, true);
              }}
              className="flex min-h-[40px] items-center gap-1 rounded-xl border border-[#CBD5E1] bg-white px-3 text-xs font-semibold text-[#475569]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div
            className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E2DDD5] bg-[#FAF8F5] text-4xl"
            aria-hidden="true"
          >
            {visual.emoji}
          </div>
          {current.prompt && (
            <p className="mt-2 text-sm font-semibold text-[#475569]">{current.prompt}</p>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-2.5 py-2">
          {slots.map((val, idx) => (
            <div
              key={idx}
              className={`flex h-16 min-w-[60px] px-3 items-center justify-center rounded-xl border-2 font-phonics text-2xl font-bold transition ${
                val
                  ? boxMsg.tone === 'success'
                    ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D] animate-pop-in'
                    : boxMsg.tone === 'retry'
                      ? 'border-[#B45309] bg-[#FFFBEB] text-[#B45309]'
                      : 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                  : 'border-dashed border-[#CBD5E1] bg-[#FAF8F5] text-[#94A3B8]'
              }`}
            >
              {val ?? '_'}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2.5">
          {tileBank.map((tile) => {
            const used = usedTileIds.includes(tile.id);
            return (
              <button
                key={tile.id}
                type="button"
                disabled={used}
                onClick={() => handlePickTile(tile)}
                className={`btn-calm min-w-[58px] min-h-[50px] rounded-xl border px-4 py-2.5 font-phonics text-xl font-bold transition ${
                  used
                    ? 'border-[#E2DDD5] bg-[#F3EFE9] text-[#94A3B8] cursor-not-allowed'
                    : 'border-[#CBD5E1] bg-white text-[#14213D] hover:border-[#0F766E] hover:bg-[#F0FDFA]'
                }`}
              >
                {tile.val}
              </button>
            );
          })}
        </div>
      </ActivityCard>
    </div>
  );
};
