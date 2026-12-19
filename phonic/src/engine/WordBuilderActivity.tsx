import React, { useMemo, useState } from 'react';
import { RotateCcw, Volume2 } from 'lucide-react';
import { audioEngine } from '../audio/audioEngine';
import { getWordVisual } from '../assets/wordVisuals';
import { BuddySpeech } from '../components/characters/BuddySpeech';

export interface WordBuildChallenge {
  word: string;
  parts: string[];
  prompt?: string;
}

interface WordBuilderActivityProps {
  challenges: WordBuildChallenge[];
  onComplete: (accuracyPct: number) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const DECOY_LETTERS = ['s', 'a', 't', 'p', 'n', 'm', 'e', 'i', 'o', 'r', 'b', 'k'];

export const WordBuilderActivity: React.FC<WordBuilderActivityProps> = ({ challenges, onComplete }) => {
  const [index, setIndex] = useState(0);
  const [filled, setFilled] = useState<(string | null)[]>([]);
  const [feedback, setFeedback] = useState<{ type: 'none' | 'good' | 'retry'; msg: string }>({
    type: 'none',
    msg: 'Tap the sound tiles in order to spell the word!',
  });
  const [mistakes, setMistakes] = useState(0);
  const [completed, setCompleted] = useState(false);

  const current = challenges[index] ?? challenges[0];

  const tileBank = useMemo(() => {
    if (!current) return [];
    const extras: string[] = [];
    for (const d of DECOY_LETTERS) {
      if (!current.parts.includes(d) && extras.length < 3) {
        extras.push(d);
      }
    }
    return shuffle([...current.parts, ...extras]).map((val, idx) => ({ id: `${idx}-${val}`, val }));
  }, [current]);

  const [usedTileIds, setUsedTileIds] = useState<string[]>([]);

  if (!current) return null;
  const visual = getWordVisual(current.word);

  // Sync slots length when index changes
  const slots: (string | null)[] = Array.from({ length: current.parts.length }, (_, i) => filled[i] ?? null);

  const handlePickTile = (tile: { id: string; val: string }) => {
    if (usedTileIds.includes(tile.id) || completed) return;
    const nextEmpty = slots.findIndex((s) => s === null);
    if (nextEmpty === -1) return;

    audioEngine.speakPhoneme(tile.val);
    const nextSlots = [...slots];
    nextSlots[nextEmpty] = tile.val;
    setFilled(nextSlots);
    setUsedTileIds([...usedTileIds, tile.id]);

    // Check when all boxes are filled
    if (nextSlots.every((s) => s !== null)) {
      const built = nextSlots.join('').toLowerCase();
      if (built === current.word.toLowerCase()) {
        audioEngine.playSfx('correct');
        audioEngine.speakWord(current.word);
        setFeedback({ type: 'none', msg: '' });
        setTimeout(() => {
          if (index + 1 < challenges.length) {
            setIndex((i) => i + 1);
            setFilled([]);
            setUsedTileIds([]);
            setFeedback({ type: 'none', msg: 'Listen and build the next word!' });
          } else {
            setCompleted(true);
            const acc = Math.max(55, Math.round(100 - mistakes * 10));
            onComplete(acc);
          }
        }, 1100);
      } else {
        audioEngine.playSfx('tryAgain');
        setMistakes((m) => m + 1);
        setFeedback({
          type: 'retry',
          msg: `Almost! Let's listen carefully to "${current.word}" and try again.`,
        });
      }
    }
  };

  const handleResetWord = () => {
    setFilled([]);
    setUsedTileIds([]);
    setFeedback({ type: 'none', msg: 'Tap the sound tiles in order!' });
    audioEngine.speakWord(current.word, true);
  };

  return (
    <div className="space-y-4">
      <BuddySpeech
        mood={feedback.type === 'good' ? 'cheering' : feedback.type === 'retry' ? 'encouraging' : 'happy'}
        tone={feedback.type === 'good' ? 'success' : feedback.type === 'retry' ? 'encourage' : 'info'}
        message={feedback.msg}
        speechText={current.word}
      />

      <div className="rounded-3xl bg-white border-2 border-slate-200 p-5 text-center shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-600">
            Box {index + 1} / {challenges.length}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => audioEngine.speakWord(current.word)}
              className="flex items-center gap-1 rounded-2xl bg-sky-50 border border-sky-200 px-3 py-1.5 text-xs font-bold text-sky-700"
            >
              <Volume2 className="h-4 w-4" /> Hear Word
            </button>
            <button
              type="button"
              onClick={handleResetWord}
              className="flex items-center gap-1 rounded-2xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        {/* Picture hint */}
        <div className="my-3 flex flex-col items-center">
          <div
            className={`flex h-20 w-20 items-center justify-center rounded-3xl border-2 text-5xl shadow-sm ${visual.bgClass} ${visual.borderClass}`}
          >
            {visual.emoji}
          </div>
          {current.prompt && (
            <p className="mt-2 text-sm font-bold text-slate-600">{current.prompt}</p>
          )}
        </div>

        {/* Elkonin Sound Boxes */}
        <div className="my-5 flex flex-wrap justify-center gap-2.5">
          {slots.map((val, idx) => (
            <div
              key={idx}
              className={`flex h-16 min-w-[60px] px-3 items-center justify-center rounded-2xl border-3 font-display text-2xl font-bold transition ${
                val
                  ? feedback.type === 'good'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : feedback.type === 'retry'
                      ? 'border-amber-400 bg-amber-50 text-amber-800'
                      : 'border-sky-400 bg-sky-50 text-sky-800'
                  : 'border-dashed border-slate-300 bg-slate-50 text-slate-400'
              }`}
            >
              {val ?? '?'}
            </div>
          ))}
        </div>

        {/* Tile Bank */}
        <div className="flex flex-wrap justify-center gap-2.5">
          {tileBank.map((tile) => {
            const used = usedTileIds.includes(tile.id);
            return (
              <button
                key={tile.id}
                type="button"
                disabled={used}
                onClick={() => handlePickTile(tile)}
                className={`btn-3d min-w-[58px] rounded-2xl border-2 px-4 py-3 font-display text-xl font-bold transition ${
                  used
                    ? 'border-slate-200 bg-slate-100 text-slate-300 cursor-not-allowed'
                    : 'border-amber-300 bg-amber-50 text-slate-800 shadow-[0_3px_0_#F59E0B] hover:bg-amber-100'
                }`}
              >
                {tile.val}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
