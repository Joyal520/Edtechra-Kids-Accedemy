import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import {
  STAGE12_SAME_SPELLING_COMPARISONS,
  STAGE12_SOUND_FAMILIES,
  type Stage12SoundFamilyConfig,
  type Stage12SpellingCard,
} from './stage12Config';

interface Stage12DiscoverProps {
  onComplete: () => void;
  onBack: () => void;
}

export const Stage12DiscoverAlternativeSpellings: React.FC<Stage12DiscoverProps> = ({
  onComplete,
  onBack,
}) => {
  const [activeAiWord, setActiveAiWord] = useState<'RAIN' | 'DAY' | 'CAKE'>('RAIN');
  const [activeEaWord, setActiveEaWord] = useState<'EAT' | 'BREAK' | 'BREAD'>('EAT');

  const aiItems: { word: 'RAIN' | 'DAY' | 'CAKE'; grapheme: string; url: string }[] = [
    { word: 'RAIN', grapheme: 'AI', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/rain.mp3' },
    { word: 'DAY', grapheme: 'AY', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/day.mp3' },
    { word: 'CAKE', grapheme: 'A-E', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cake.mp3' },
  ];

  const eaItems = STAGE12_SAME_SPELLING_COMPARISONS.filter((c) => c.spelling === 'EA');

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
        <span className="px-4 py-1.5 rounded-full bg-sky-100 text-sky-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 12 · Level 1 of 27
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Alternative Spellings</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            Discover Alternative Spellings
          </h1>
          <p className="text-slate-600 font-bold max-w-xl mx-auto text-sm sm:text-base">
            One sound can have many spellings—and the same spelling can sometimes make different sounds!
          </p>
        </div>

        {/* Direction A: Same Sound (/ai/) */}
        <div className="rounded-3xl bg-sky-50/80 border-2 border-sky-200 p-5 space-y-4">
          <div className="text-center">
            <h2 className="font-display text-xl font-extrabold text-sky-950">
              Same /ai/ Sound, Different Spellings
            </h2>
            <p className="text-xs sm:text-sm font-bold text-sky-800">
              Tap each word to hear the same /ai/ sound written as AI, AY, or A-E.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {aiItems.map((item) => {
              const selected = activeAiWord === item.word;
              return (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => {
                    setActiveAiWord(item.word);
                    audioEngine.speakWordAsset(item.url, item.word, {
                      onEnd: () => audioEngine.speakPhoneme('ai'),
                    });
                  }}
                  className={`rounded-2xl border-2 p-4 text-center transition ${
                    selected
                      ? 'border-sky-500 bg-white shadow-md scale-[1.03]'
                      : 'border-sky-200 bg-white/80 hover:border-sky-400'
                  }`}
                >
                  <div className="font-display text-2xl font-extrabold text-slate-900">
                    {item.word}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-xs font-extrabold">
                    <Volume2 className="w-3 h-3" />
                    <span>{item.grapheme}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Direction B: Same Spelling (EA), Different Sounds */}
        <div className="rounded-3xl bg-amber-50/80 border-2 border-amber-200 p-5 space-y-4">
          <div className="text-center">
            <h2 className="font-display text-xl font-extrabold text-amber-950">
              Same EA Spelling, Different Sounds
            </h2>
            <p className="text-xs sm:text-sm font-bold text-amber-800">
              Look at EA! Listen carefully to how EA sounds in EAT, BREAK, and BREAD.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {eaItems.map((item) => {
              const selected = activeEaWord === item.word;
              return (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => {
                    setActiveEaWord(item.word as 'EAT' | 'BREAK' | 'BREAD');
                    audioEngine.speakWordAsset(item.audioUrl, item.word);
                  }}
                  className={`rounded-2xl border-2 p-4 text-center transition ${
                    selected
                      ? 'border-amber-500 bg-white shadow-md scale-[1.03]'
                      : 'border-amber-200 bg-white/80 hover:border-amber-400'
                  }`}
                >
                  <div className="font-display text-2xl font-extrabold text-slate-900">
                    {item.word}
                  </div>
                  <div className="mt-1 text-xs font-extrabold text-amber-700">
                    EA → {item.soundLabel}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md transition"
          >
            <span>Continue to Level 2</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface Stage12OneSoundProps {
  exploredSounds: string[];
  onSoundExplored: (soundKey: string) => void;
  onComplete: () => void;
  onBack: () => void;
}

export const Stage12OneSoundManySpellings: React.FC<Stage12OneSoundProps> = ({
  exploredSounds,
  onSoundExplored,
  onComplete,
  onBack,
}) => {
  const [selectedFamily, setSelectedFamily] = useState<Stage12SoundFamilyConfig>(
    STAGE12_SOUND_FAMILIES[0]
  );
  const [activeCard, setActiveCard] = useState<Stage12SpellingCard>(
    STAGE12_SOUND_FAMILIES[0].cards[0]
  );

  const handleSelectFamily = (fam: Stage12SoundFamilyConfig) => {
    setSelectedFamily(fam);
    setActiveCard(fam.cards[0]);
    audioEngine.speakPhoneme(fam.soundKey);
  };

  const handleTapCard = (card: Stage12SpellingCard) => {
    setActiveCard(card);
    audioEngine.playSfx('tap');
    audioEngine.speakWordAsset(card.audioUrl, card.exampleWord, {
      onEnd: () => {
        audioEngine.speakPhoneme(selectedFamily.soundKey, false, () => {
          onSoundExplored(selectedFamily.soundKey);
        });
      },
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
        <span className="px-4 py-1.5 rounded-full bg-sky-100 text-sky-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 12 · Level 2 of 27
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            One Sound, Many Spellings
          </h1>
          <p className="text-slate-600 font-bold text-sm sm:text-base">
            Choose a sound, then tap each spelling card to hear it in a word.
          </p>
        </div>

        {/* Sound Family Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {STAGE12_SOUND_FAMILIES.map((fam) => {
            const done = exploredSounds.includes(fam.soundKey);
            const active = selectedFamily.soundKey === fam.soundKey;
            return (
              <button
                key={fam.soundKey}
                type="button"
                onClick={() => handleSelectFamily(fam)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-display font-extrabold text-sm border-2 transition ${
                  active
                    ? 'bg-sky-600 border-sky-700 text-white shadow-sm'
                    : done
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-300'
                }`}
              >
                <span>{fam.soundLabel}</span>
                {done && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </button>
            );
          })}
        </div>

        <p className="text-center text-sm font-bold text-slate-600">
          {selectedFamily.description}
        </p>

        {/* Spelling Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {selectedFamily.cards.map((card) => {
            const isSelected = activeCard.grapheme === card.grapheme;
            return (
              <button
                key={card.grapheme}
                type="button"
                onClick={() => handleTapCard(card)}
                className={`rounded-3xl border-2 p-4 text-center transition-all ${
                  isSelected
                    ? 'border-sky-500 bg-sky-50 shadow-md scale-[1.03]'
                    : 'border-slate-200 bg-white hover:border-sky-300'
                }`}
              >
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-sky-700">
                  {card.grapheme}
                </div>
                <div className="font-display text-lg font-extrabold text-slate-900 mt-1">
                  {card.exampleWord}
                </div>
                {card.isSplitDigraph && (
                  <span className="mt-1 inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">
                    Split Digraph
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs font-extrabold text-slate-500">
            {exploredSounds.length} / {STAGE12_SOUND_FAMILIES.length} sounds explored
          </span>
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md transition"
          >
            <span>Start /ai/ Spellings</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
