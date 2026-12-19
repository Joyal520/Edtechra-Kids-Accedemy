import React, { useState } from 'react';
import { Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../audio/audioEngine';
import { isMultiLetterPhoneme } from '../audio/phonemeMap';
import { getWordVisual } from '../assets/wordVisuals';
import type { BlendWordItem } from '../curriculum/types';

interface SoundButtonBlenderProps {
  items: BlendWordItem[];
  accentHex?: string;
  onWordBlended?: (word: string) => void;
}

export const SoundButtonBlender: React.FC<SoundButtonBlenderProps> = ({
  items,
  accentHex = '#1D8FE1',
  onWordBlended,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeSoundIdx, setActiveSoundIdx] = useState<number>(-1);
  const [blendedState, setBlendedState] = useState(false);

  const current = items[selectedIndex] ?? items[0];
  if (!current) return null;

  const visual = getWordVisual(current.word);

  const handleTapPhoneme = (idx: number) => {
    setBlendedState(false);
    setActiveSoundIdx(idx);
    audioEngine.speakPhoneme(current.phonemes[idx]);
  };

  const handleBlend = () => {
    setBlendedState(false);
    audioEngine.speakSequence(
      current.phonemes,
      current.word,
      (idx) => setActiveSoundIdx(idx),
      () => {
        setBlendedState(true);
        audioEngine.playSfx('correct');
        onWordBlended?.(current.word);
      }
    );
  };

  return (
    <div className="space-y-4">
      {/* Main interactive stage card */}
      <div className="rounded-3xl bg-white border-2 border-slate-200 p-5 sm:p-6 shadow-sm text-center">
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-600">
            Word {selectedIndex + 1} of {items.length}
          </span>
          <button
            type="button"
            onClick={() => audioEngine.speakWord(current.word, true)}
            className="flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-amber-800 hover:bg-amber-100"
          >
            <Volume2 className="h-3.5 w-3.5" /> Slow Sound
          </button>
        </div>

        {/* Sound Buttons Row */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 my-4">
          {current.phonemes.map((ph, idx) => {
            const multi = isMultiLetterPhoneme(ph);
            const active = activeSoundIdx === idx || blendedState;
            return (
              <button
                key={`${ph}-${idx}`}
                type="button"
                onClick={() => handleTapPhoneme(idx)}
                className={`group flex flex-col items-center rounded-2xl border-2 px-4 py-3 min-w-[64px] transition-all btn-3d ${
                  active
                    ? 'scale-105 border-sky-400 bg-sky-50 shadow-md'
                    : 'border-slate-200 bg-slate-50 hover:border-sky-300 hover:bg-white'
                }`}
              >
                <span className="font-display text-3xl sm:text-4xl font-bold text-slate-800">{ph}</span>
                {/* Dot for 1-letter phoneme, bar line for digraph/trigraph */}
                {multi ? (
                  <span
                    className="mt-2 h-2 w-10 rounded-full transition-colors"
                    style={{ backgroundColor: active ? accentHex : '#94A3B8' }}
                  />
                ) : (
                  <span
                    className="mt-2 h-3 w-3 rounded-full transition-colors"
                    style={{ backgroundColor: active ? accentHex : '#94A3B8' }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Blended Word Result */}
        {blendedState && (
          <div className="mx-auto mt-3 inline-flex items-center gap-3 rounded-2xl border-2 border-emerald-300 bg-emerald-50 px-5 py-2.5 animate-pop-in">
            <span className="text-3xl">{visual.emoji}</span>
            <span className="font-display text-2xl sm:text-3xl font-bold text-emerald-800">
              {current.word}
            </span>
          </div>
        )}

        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handleBlend}
            style={{ backgroundColor: accentHex }}
            className="btn-3d flex items-center gap-2 rounded-2xl px-6 py-3.5 font-display text-lg font-bold text-white shadow-[0_4px_0_rgba(15,23,42,0.2)] hover:brightness-105"
          >
            <Sparkles className="h-5 w-5" /> Tap & Blend!
          </button>
          <button
            type="button"
            onClick={() => {
              audioEngine.speakWord(current.word);
              setBlendedState(true);
              onWordBlended?.(current.word);
            }}
            className="btn-3d flex items-center gap-2 rounded-2xl bg-slate-100 border-2 border-slate-200 px-5 py-3.5 font-display text-base font-bold text-slate-700 hover:bg-slate-200"
          >
            <Volume2 className="h-5 w-5" /> Say Whole Word
          </button>
        </div>
      </div>

      {/* Word selector chips */}
      <div className="flex flex-wrap gap-2 justify-center">
        {items.map((item, idx) => (
          <button
            key={`${item.word}-${idx}`}
            type="button"
            onClick={() => {
              setSelectedIndex(idx);
              setActiveSoundIdx(-1);
              setBlendedState(false);
              audioEngine.playSfx('tap');
            }}
            className={`rounded-2xl px-3.5 py-2 font-display text-base font-semibold border-2 transition ${
              idx === selectedIndex
                ? 'border-sky-500 bg-sky-50 text-sky-800 shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
            }`}
          >
            {item.word}
          </button>
        ))}
      </div>
    </div>
  );
};
