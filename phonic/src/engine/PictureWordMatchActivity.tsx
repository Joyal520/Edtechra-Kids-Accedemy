import React, { useMemo, useState } from 'react';
import { Check, Volume2 } from 'lucide-react';
import { audioEngine } from '../audio/audioEngine';
import { getWordVisual } from '../assets/wordVisuals';
import { BuddySpeech } from '../components/characters/BuddySpeech';

interface PictureWordMatchActivityProps {
  words: string[];
  onComplete: (accuracyPct: number) => void;
}

export const PictureWordMatchActivity: React.FC<PictureWordMatchActivityProps> = ({
  words,
  onComplete,
}) => {
  const list = useMemo(() => Array.from(new Set(words)).slice(0, 4), [words]);
  const shuffledPics = useMemo(() => {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [list]);

  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState('Tap a word on the left, then tap its matching picture!');

  const handlePicTap = (picWord: string) => {
    if (!selectedWord || matched.includes(picWord)) return;
    if (selectedWord === picWord) {
      audioEngine.playSfx('correct');
      audioEngine.speakWord(picWord);
      const next = [...matched, picWord];
      setMatched(next);
      setSelectedWord(null);
      setFeedback('Tap a word, then tap its matching picture.');
      if (next.length === list.length) {
        const acc = Math.max(60, Math.round(100 - mistakes * 10));
        setTimeout(() => onComplete(acc), 700);
      }
    } else {
      audioEngine.playSfx('tryAgain');
      setMistakes((m) => m + 1);
      setFeedback(`Not quite! Tap "${selectedWord}" again and look closely at the picture.`);
    }
  };

  return (
    <div className="space-y-4">
      <BuddySpeech
        mood={matched.length === list.length ? 'cheering' : 'happy'}
        tone={matched.length === list.length ? 'success' : 'info'}
        message={feedback}
      />

      <div className="grid grid-cols-2 gap-4 rounded-3xl bg-white border-2 border-slate-200 p-4 shadow-sm">
        <div className="space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Words</div>
          {list.map((w) => {
            const isDone = matched.includes(w);
            const isSel = selectedWord === w;
            return (
              <button
                key={w}
                type="button"
                disabled={isDone}
                onClick={() => {
                  setSelectedWord(w);
                  audioEngine.speakWord(w);
                }}
                className={`btn-3d w-full flex items-center justify-between rounded-2xl border-2 px-4 py-3.5 font-display text-lg font-bold transition ${
                  isDone
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                    : isSel
                      ? 'border-sky-500 bg-sky-50 text-sky-800 shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-300'
                }`}
              >
                <span>{w}</span>
                {isDone ? <Check className="h-5 w-5 text-emerald-600" /> : <Volume2 className="h-4 w-4 text-sky-500" />}
              </button>
            );
          })}
        </div>

        <div className="space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Pictures</div>
          {shuffledPics.map((pw) => {
            const vis = getWordVisual(pw);
            const isDone = matched.includes(pw);
            return (
              <button
                key={pw}
                type="button"
                disabled={isDone}
                onClick={() => handlePicTap(pw)}
                className={`btn-3d w-full flex items-center justify-center rounded-2xl border-2 py-2.5 text-3xl transition ${
                  isDone
                    ? 'border-emerald-300 bg-emerald-50 opacity-65'
                    : `${vis.bgClass} ${vis.borderClass} hover:scale-[1.02]`
                }`}
                aria-label={`Picture for ${pw}`}
              >
                {vis.emoji}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
