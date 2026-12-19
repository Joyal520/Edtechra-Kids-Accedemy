import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import {
  STAGE11_CONTRAST_PAIRS,
  STAGE11_SPLIT_DIGRAPHS,
  type Stage11ContrastPair,
  type Stage11SplitDigraphConfig,
} from './stage11Config';

interface Stage11DiscoverMagicEProps {
  completedPairs: string[];
  onPairExplored: (pairId: string) => void;
  onComplete: () => void;
  onBack: () => void;
}

export const Stage11DiscoverMagicE: React.FC<Stage11DiscoverMagicEProps> = ({
  completedPairs,
  onPairExplored,
  onComplete,
  onBack,
}) => {
  const [selectedPair, setSelectedPair] = useState<Stage11ContrastPair>(
    STAGE11_CONTRAST_PAIRS[0]
  );
  const [phase, setPhase] = useState<'short' | 'magic'>('short');

  const handlePlayPair = (pair: Stage11ContrastPair) => {
    setSelectedPair(pair);
    setPhase('short');
    audioEngine.playSfx('tap');
    audioEngine.speakWordAsset(pair.shortAudioUrl, pair.shortWord, {
      onEnd: () => {
        setTimeout(() => {
          setPhase('magic');
          audioEngine.playSfx('sparkle' as any);
          audioEngine.speakWordAsset(pair.magicAudioUrl, pair.magicWord, {
            onEnd: () => {
              onPairExplored(pair.id);
            },
          });
        }, 450);
      },
    });
  };

  const allExplored = STAGE11_CONTRAST_PAIRS.every((p) =>
    completedPairs.includes(p.id)
  );

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-violet-100 text-violet-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 11 · Level 1 of 21
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Magic E Silent Rule</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            Discover Magic E
          </h1>
          <p className="text-slate-600 font-bold max-w-xl mx-auto text-sm sm:text-base">
            Magic E sits quietly at the end of a word. It does not make its own sound,
            but it changes the vowel before it!
          </p>
        </div>

        {/* Contrast Pair Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {STAGE11_CONTRAST_PAIRS.map((pair) => {
            const done = completedPairs.includes(pair.id);
            const active = selectedPair.id === pair.id;
            return (
              <button
                key={pair.id}
                type="button"
                onClick={() => handlePlayPair(pair)}
                className={`relative rounded-2xl border-2 p-3 text-center transition-all ${
                  active
                    ? 'border-violet-500 bg-violet-50 shadow-md scale-[1.03]'
                    : done
                      ? 'border-emerald-300 bg-emerald-50/60 hover:bg-emerald-50'
                      : 'border-slate-200 bg-white hover:border-violet-300'
                }`}
              >
                {done && (
                  <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                )}
                <div className="font-display text-sm font-extrabold text-slate-500">
                  {pair.shortWord}
                </div>
                <div className="font-display text-lg font-extrabold text-violet-700">
                  → {pair.magicWord}
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Transformation Stage */}
        <div className="rounded-3xl bg-gradient-to-br from-violet-50 via-white to-amber-50 border-2 border-violet-100 p-6 sm:p-8 text-center space-y-5">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <span className="w-16 h-20 sm:w-20 sm:h-24 rounded-2xl bg-white border-2 border-slate-200 shadow-sm flex items-center justify-center font-display text-4xl sm:text-5xl font-extrabold text-slate-800">
              {selectedPair.shortGraphemes[0].toUpperCase()}
            </span>

            <span
              className={`w-16 h-20 sm:w-20 sm:h-24 rounded-2xl border-2 shadow-sm flex items-center justify-center font-display text-4xl sm:text-5xl font-extrabold transition-all duration-300 ${
                phase === 'magic'
                  ? 'bg-amber-400 border-amber-500 text-slate-900 scale-110 ring-4 ring-amber-200'
                  : 'bg-sky-100 border-sky-300 text-sky-900'
              }`}
            >
              {selectedPair.shortGraphemes[1].toUpperCase()}
            </span>

            <span className="w-16 h-20 sm:w-20 sm:h-24 rounded-2xl bg-white border-2 border-slate-200 shadow-sm flex items-center justify-center font-display text-4xl sm:text-5xl font-extrabold text-slate-800">
              {selectedPair.shortGraphemes[2].toUpperCase()}
            </span>

            <span
              className={`w-16 h-20 sm:w-20 sm:h-24 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center font-display text-4xl sm:text-5xl font-extrabold transition-all duration-500 ${
                phase === 'magic'
                  ? 'bg-violet-600 border-violet-700 text-white scale-110 shadow-lg opacity-100'
                  : 'bg-slate-100 border-slate-300 text-slate-300 opacity-50 scale-90'
              }`}
            >
              <span>E</span>
              <span className="text-[10px] font-sans font-extrabold uppercase tracking-wider opacity-90">
                silent
              </span>
            </span>
          </div>

          <div className="space-y-1">
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {phase === 'short' ? (
                <span>
                  {selectedPair.shortWord}{' '}
                  <span className="text-sky-600 text-lg sm:text-xl">
                    ({selectedPair.shortVowelLabel})
                  </span>
                </span>
              ) : (
                <span>
                  {selectedPair.magicWord}{' '}
                  <span className="text-violet-600 text-lg sm:text-xl">
                    ({selectedPair.longVowelLabel} · {selectedPair.splitDigraph})
                  </span>
                </span>
              )}
            </div>
            <p className="text-sm font-bold text-slate-600">
              Tap a pair above or press Hear Transformation to listen to both words.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handlePlayPair(selectedPair)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-violet-600 text-white font-extrabold text-base hover:bg-violet-700 shadow-md transition"
            >
              <Volume2 className="w-5 h-5" />
              <span>Hear {selectedPair.shortWord} → {selectedPair.magicWord}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs font-extrabold text-slate-500">
            {completedPairs.length} / {STAGE11_CONTRAST_PAIRS.length} pairs explored
          </span>
          <button
            type="button"
            onClick={onComplete}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-extrabold text-sm sm:text-base transition ${
              allExplored
                ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-md'
                : 'bg-sky-600 text-white hover:bg-sky-700 shadow-sm'
            }`}
          >
            <span>Continue to Split Digraphs</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface Stage11MeetSplitDigraphsProps {
  exploredDigraphs: string[];
  onDigraphExplored: (id: string) => void;
  onComplete: () => void;
  onBack: () => void;
}

export const Stage11MeetSplitDigraphs: React.FC<Stage11MeetSplitDigraphsProps> = ({
  exploredDigraphs,
  onDigraphExplored,
  onComplete,
  onBack,
}) => {
  const [selected, setSelected] = useState<Stage11SplitDigraphConfig>(
    STAGE11_SPLIT_DIGRAPHS[0]
  );

  const handleTapCard = (cfg: Stage11SplitDigraphConfig) => {
    setSelected(cfg);
    audioEngine.playSfx('tap');
    audioEngine.speakPhoneme(cfg.soundKey, false, () => {
      setTimeout(() => {
        audioEngine.speakWordAsset(cfg.exampleAudioUrl, cfg.exampleWord, {
          onEnd: () => {
            onDigraphExplored(cfg.id);
          },
        });
      }, 250);
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-violet-100 text-violet-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 11 · Level 2 of 21
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            Meet the Split Digraphs
          </h1>
          <p className="text-slate-600 font-bold max-w-xl mx-auto text-sm sm:text-base">
            These five vowel teams are split by a consonant, yet they work together to
            make one long vowel sound!
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {STAGE11_SPLIT_DIGRAPHS.map((cfg) => {
            const done = exploredDigraphs.includes(cfg.id);
            const active = selected.id === cfg.id;
            return (
              <button
                key={cfg.id}
                type="button"
                onClick={() => handleTapCard(cfg)}
                className={`relative rounded-3xl border-2 p-4 text-center transition-all ${
                  active
                    ? `${cfg.bgClass} ${cfg.borderClass} ring-4 ring-violet-100 scale-[1.03] shadow-md`
                    : 'bg-white border-slate-200 hover:border-violet-300'
                }`}
              >
                {done && (
                  <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                )}
                <div
                  className="font-display text-3xl font-extrabold"
                  style={{ color: cfg.color }}
                >
                  {cfg.upper}
                </div>
                <div className="text-xs font-extrabold text-slate-600 mt-1">
                  {cfg.soundLabel}
                </div>
              </button>
            );
          })}
        </div>

        <div className={`rounded-3xl border-2 ${selected.borderClass} ${selected.bgClass} p-6 text-center space-y-3`}>
          <div className="font-display text-4xl font-extrabold text-slate-900">
            {selected.exampleWord}
          </div>
          <p className="text-sm sm:text-base font-bold text-slate-700 max-w-md mx-auto">
            {selected.description}
          </p>
          <button
            type="button"
            onClick={() => handleTapCard(selected)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-slate-900 text-white font-extrabold text-sm hover:bg-slate-800 transition"
          >
            <Volume2 className="w-4 h-4" />
            <span>Hear {selected.upper} in {selected.exampleWord}</span>
          </button>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs font-extrabold text-slate-500">
            {exploredDigraphs.length} / {STAGE11_SPLIT_DIGRAPHS.length} split digraphs heard
          </span>
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold text-sm sm:text-base hover:bg-emerald-700 shadow-md transition"
          >
            <span>Continue to Tracing</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
