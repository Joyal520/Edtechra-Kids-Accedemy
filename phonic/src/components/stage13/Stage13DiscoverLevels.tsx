import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import {
  STAGE13_CONSONANT_FAMILIES,
  type Stage13ConsonantCard,
  type Stage13ConsonantFamilyConfig,
} from './stage13Config';

export const Stage13DiscoverAlternativeConsonants: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const [activeJWord, setActiveJWord] = useState<'JAM' | 'GIANT' | 'AGE' | 'BRIDGE'>('JAM');

  const jExamples: { word: 'JAM' | 'GIANT' | 'AGE' | 'BRIDGE'; grapheme: string; url: string }[] = [
    { word: 'JAM', grapheme: 'J', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/jam.mp3' },
    { word: 'GIANT', grapheme: 'G', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/giant.mp3' },
    { word: 'AGE', grapheme: 'GE', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/age.mp3' },
    { word: 'BRIDGE', grapheme: 'DGE', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bridge.mp3' },
  ];

  const pairs = [
    { label: '/s/', a: { w: 'SUN', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sun.mp3' }, b: { w: 'CITY', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/city.mp3' } },
    { label: '/f/', a: { w: 'FAN', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/fan.mp3' }, b: { w: 'PHONE', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/phone.mp3' } },
    { label: '/n/', a: { w: 'NET', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/net.mp3' }, b: { w: 'KNEE', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/knee.mp3' } },
    { label: '/r/', a: { w: 'RED', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/red.mp3' }, b: { w: 'WRAP', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/wrap.mp3' } },
  ];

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
        <span className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 13 · Level 1 of 29
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Alternative Consonant Spellings</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            Discover Alternative Consonant Spellings
          </h1>
          <p className="text-slate-600 font-bold max-w-xl mx-auto text-sm sm:text-base">
            One consonant sound can have different spellings! Listen to JAM and GIANT—they both start with /j/.
          </p>
        </div>

        <div className="rounded-3xl bg-emerald-50/80 border-2 border-emerald-200 p-5 space-y-4">
          <h2 className="font-display text-xl font-extrabold text-emerald-950 text-center">
            Same /j/ Sound: J · G · GE · DGE
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {jExamples.map((item) => {
              const selected = activeJWord === item.word;
              return (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => {
                    setActiveJWord(item.word);
                    audioEngine.speakWordAsset(item.url, item.word, {
                      onEnd: () => audioEngine.speakPhoneme('j'),
                    });
                  }}
                  className={`rounded-2xl border-2 p-3 text-center transition ${
                    selected
                      ? 'border-emerald-500 bg-white shadow-md scale-[1.03]'
                      : 'border-emerald-200 bg-white/80 hover:border-emerald-400'
                  }`}
                >
                  <div className="font-display text-xl font-extrabold text-slate-900">
                    {item.word}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                    <Volume2 className="w-3 h-3" />
                    <span>{item.grapheme}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {pairs.map((p) => (
            <div
              key={p.label}
              className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-center justify-between gap-2"
            >
              <span className="px-2.5 py-1 rounded-full bg-sky-100 text-sky-800 font-extrabold text-xs">
                {p.label}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => audioEngine.speakWordAsset(p.a.url, p.a.w)}
                  className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 font-display font-extrabold text-sm text-slate-800 hover:border-sky-400"
                >
                  {p.a.w}
                </button>
                <span className="text-slate-400 font-bold">·</span>
                <button
                  type="button"
                  onClick={() => audioEngine.speakWordAsset(p.b.url, p.b.w)}
                  className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 font-display font-extrabold text-sm text-slate-800 hover:border-sky-400"
                >
                  {p.b.w}
                </button>
              </div>
            </div>
          ))}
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

export const Stage13OneSoundManySpellings: React.FC<{
  exploredSounds: string[];
  onSoundExplored: (soundLabel: string) => void;
  onComplete: () => void;
  onBack: () => void;
}> = ({ exploredSounds, onSoundExplored, onComplete, onBack }) => {
  const [selectedFamily, setSelectedFamily] = useState<Stage13ConsonantFamilyConfig>(
    STAGE13_CONSONANT_FAMILIES[6] // /k/ default as featured example
  );
  const [activeCard, setActiveCard] = useState<Stage13ConsonantCard>(
    STAGE13_CONSONANT_FAMILIES[6].cards[0]
  );

  const handleSelectFamily = (fam: Stage13ConsonantFamilyConfig) => {
    setSelectedFamily(fam);
    setActiveCard(fam.cards[0]);
    audioEngine.speakPhoneme(fam.soundKey);
  };

  const handleTapCard = (card: Stage13ConsonantCard) => {
    setActiveCard(card);
    audioEngine.playSfx('tap');
    audioEngine.speakWordAsset(card.audioUrl, card.exampleWord, {
      onEnd: () => {
        audioEngine.speakPhoneme(selectedFamily.soundKey, false, () => {
          onSoundExplored(selectedFamily.soundLabel);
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
        <span className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 13 · Level 2 of 29
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            One Sound, Many Spellings
          </h1>
          <p className="text-slate-600 font-bold text-sm sm:text-base">
            Select a consonant sound, then tap each spelling card to hear it in a word.
          </p>
        </div>

        {/* Scrollable Sound Selector on Mobile */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar sm:flex-wrap sm:justify-center">
          {STAGE13_CONSONANT_FAMILIES.map((fam) => {
            const done = exploredSounds.includes(fam.soundLabel);
            const active = selectedFamily.soundLabel === fam.soundLabel;
            return (
              <button
                key={fam.soundLabel}
                type="button"
                onClick={() => handleSelectFamily(fam)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-display font-extrabold text-sm border-2 transition ${
                  active
                    ? 'bg-emerald-600 border-emerald-700 text-white shadow-sm'
                    : done
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-300'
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

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {selectedFamily.cards.map((card) => {
            const isSelected = activeCard.grapheme === card.grapheme && activeCard.exampleWord === card.exampleWord;
            return (
              <button
                key={`${card.grapheme}-${card.exampleWord}`}
                type="button"
                onClick={() => handleTapCard(card)}
                className={`rounded-3xl border-2 p-4 text-center transition-all ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50 shadow-md scale-[1.03]'
                    : 'border-slate-200 bg-white hover:border-emerald-300'
                }`}
              >
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-700">
                  {card.grapheme}
                </div>
                <div className="font-display text-lg font-extrabold text-slate-900 mt-1">
                  {card.exampleWord}
                </div>
                {card.silentNote && (
                  <span className="mt-1 inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                    {card.silentNote}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs font-extrabold text-slate-500">
            {exploredSounds.length} / {STAGE13_CONSONANT_FAMILIES.length} sounds explored
          </span>
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md transition"
          >
            <span>Start /j/ Spellings</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
