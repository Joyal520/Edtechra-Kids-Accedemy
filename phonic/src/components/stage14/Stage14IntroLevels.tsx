import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';

export const Stage14WelcomeLevel: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const [selected, setSelected] = useState<'RABBIT' | 'SUNSET' | 'UNHAPPY' | 'HOPPING'>('RABBIT');

  const cards: {
    word: 'RABBIT' | 'SUNSET' | 'UNHAPPY' | 'HOPPING';
    parts: string[];
    tag: string;
    url: string;
  }[] = [
    { word: 'RABBIT', parts: ['RAB', 'BIT'], tag: '2 Syllables', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/rabbit.mp3' },
    { word: 'SUNSET', parts: ['SUN', 'SET'], tag: 'Compound Word', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sunset.mp3' },
    { word: 'UNHAPPY', parts: ['UN', 'HAPPY'], tag: 'Prefix + Base', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/unhappy.mp3' },
    { word: 'HOPPING', parts: ['HOP', 'P', 'ING'], tag: 'Double + Suffix', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hopping.mp3' },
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
        <span className="px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 14 · Level 1 of 30
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Word Detective</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            Welcome, Word Detective!
          </h1>
          <p className="text-slate-600 font-bold max-w-xl mx-auto text-sm sm:text-base">
            Words have different parts! Some have smaller beats, some join together, and some grow when we add letters.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {cards.map((c) => {
            const active = selected === c.word;
            return (
              <button
                key={c.word}
                type="button"
                onClick={() => {
                  setSelected(c.word);
                  audioEngine.speakWordAsset(c.url, c.word);
                }}
                className={`rounded-3xl border-2 p-4 text-center transition-all ${
                  active
                    ? 'border-indigo-500 bg-indigo-50/70 shadow-md scale-[1.02]'
                    : 'border-slate-200 bg-white hover:border-indigo-300'
                }`}
              >
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
                  {c.tag}
                </div>
                <div className="font-display text-2xl font-extrabold text-slate-900 mt-1 flex items-center justify-center gap-1.5">
                  {c.parts.map((part, i) => (
                    <span
                      key={i}
                      className={`px-2.5 py-1 rounded-xl ${
                        i === 0 ? 'bg-sky-100 text-sky-900' : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {part}
                    </span>
                  ))}
                </div>
                <div className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-slate-600">
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{c.word}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md transition"
          >
            <span>Discover Word Structure</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const Stage14DiscoverStructureLevel: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const topics = [
    { title: '1. Syllables', ex: 'RAB-BIT (2 beats)', word: 'RABBIT', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/rabbit.mp3' },
    { title: '2. Compound Words', ex: 'SUN + SET = SUNSET', word: 'SUNSET', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sunset.mp3' },
    { title: '3. Prefixes', ex: 'UN + HAPPY = UNHAPPY', word: 'UNHAPPY', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/unhappy.mp3' },
    { title: '4. Suffixes', ex: 'HELP + FUL = HELPFUL', word: 'HELPFUL', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/helpful.mp3' },
    { title: '5. Spelling Rules', ex: 'HOPE + ING = HOPING', word: 'HOPING', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hoping.mp3' },
    { title: '6. The Schwa', ex: 'A-BOUT (soft vowel)', word: 'ABOUT', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/about.mp3' },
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
        <span className="px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 14 · Level 2 of 30
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            Discover Word Structure
          </h1>
          <p className="text-slate-600 font-bold text-sm sm:text-base">
            Tap any Detective Clue below to hear an example of how words are built.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {topics.map((t) => (
            <button
              key={t.title}
              type="button"
              onClick={() => audioEngine.speakWordAsset(t.url, t.word)}
              className="rounded-2xl border-2 border-slate-200 bg-slate-50/70 hover:border-indigo-400 hover:bg-indigo-50/50 p-4 text-left transition"
            >
              <div className="font-display text-lg font-extrabold text-indigo-900">
                {t.title}
              </div>
              <div className="text-sm font-bold text-slate-600 mt-1 flex items-center justify-between">
                <span>{t.ex}</span>
                <Volume2 className="w-4 h-4 text-indigo-600 shrink-0" />
              </div>
            </button>
          ))}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md transition"
          >
            <span>Start Syllable Detectives</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
