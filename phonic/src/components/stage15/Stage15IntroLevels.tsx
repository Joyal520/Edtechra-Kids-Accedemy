import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';

export const Stage15WelcomeLevel: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const cards = [
    { word: 'THE', note: 'TH + unstressed E', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/the.mp3' },
    { word: 'SAID', note: 'S + tricky AI + D', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/said.mp3' },
    { word: 'WAS', note: 'W + tricky A + S', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/was.mp3' },
    { word: 'YOU', note: 'Tricky OU spelling', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/you.mp3' },
  ];
  const [active, setActive] = useState('THE');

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
        <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 15 · Level 1 of 26
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Tricky Words</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          Welcome, Word Detectives!
        </h1>
        <p className="text-slate-600 font-bold max-w-xl mx-auto text-sm sm:text-base">
          Some very common English words have a tricky spelling part. Some parts are easy to sound out, while other parts need special attention!
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {cards.map((c) => (
            <button
              key={c.word}
              type="button"
              onClick={() => {
                setActive(c.word);
                audioEngine.speakWordAsset(c.url, c.word);
              }}
              className={`rounded-2xl border-2 p-4 transition ${
                active === c.word
                  ? 'border-rose-500 bg-rose-50 shadow-md scale-[1.03]'
                  : 'border-slate-200 bg-white hover:border-rose-300'
              }`}
            >
              <div className="font-display text-3xl font-extrabold text-slate-900">
                {c.word}
              </div>
              <div className="text-xs font-bold text-rose-700 mt-1">{c.note}</div>
              <Volume2 className="w-4 h-4 text-rose-600 mx-auto mt-2" />
            </button>
          ))}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md"
          >
            <span>Discover Tricky Words</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const Stage15DiscoverTrickyWords: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const examples = [
    {
      word: 'SAID',
      parts: ['S', 'AI', 'D'],
      tricky: 'AI',
      note: 'We know S and D! But AI makes a short /e/ sound in SAID.',
      url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/said.mp3',
    },
    {
      word: 'WAS',
      parts: ['W', 'A', 'S'],
      tricky: 'A',
      note: 'In WAS, the letter A makes an /o/ sound and S makes /z/.',
      url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/was.mp3',
    },
    {
      word: 'THE',
      parts: ['TH', 'E'],
      tricky: 'E',
      note: 'TH makes its sound; listen to the whole word THE.',
      url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/the.mp3',
    },
    {
      word: 'YOU',
      parts: ['YOU'],
      tricky: 'YOU',
      note: 'Remember YOU as a whole word!',
      url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/you.mp3',
    },
  ];
  const [selected, setSelected] = useState(examples[0]);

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
        <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 15 · Level 2 of 26
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6 text-center">
        <h1 className="font-display text-3xl font-extrabold text-slate-900">
          Discover Tricky Words
        </h1>
        <p className="text-sm sm:text-base font-bold text-slate-600 max-w-xl mx-auto">
          Spot the regular parts we already know, and highlight the tricky part to remember!
        </p>

        <div className="flex flex-wrap justify-center gap-2">
          {examples.map((ex) => (
            <button
              key={ex.word}
              type="button"
              onClick={() => {
                setSelected(ex);
                audioEngine.speakWordAsset(ex.url, ex.word);
              }}
              className={`px-5 py-2.5 rounded-full font-display text-lg font-extrabold border-2 transition ${
                selected.word === ex.word
                  ? 'bg-rose-600 border-rose-700 text-white shadow-sm'
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-rose-300'
              }`}
            >
              {ex.word}
            </button>
          ))}
        </div>

        <div className="rounded-3xl bg-rose-50/70 border-2 border-rose-200 p-6 space-y-4">
          <div className="flex items-center justify-center gap-2.5 flex-wrap">
            {selected.parts.map((part, i) => {
              const isTricky = part === selected.tricky;
              return (
                <span
                  key={i}
                  className={`px-5 py-3 rounded-2xl border-2 font-display text-4xl font-extrabold ${
                    isTricky
                      ? 'bg-amber-300 border-amber-500 text-slate-900 shadow-sm'
                      : 'bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  {part}
                </span>
              );
            })}
          </div>
          <p className="text-sm font-bold text-slate-700">{selected.note}</p>
          <button
            type="button"
            onClick={() => audioEngine.speakWordAsset(selected.url, selected.word)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-slate-900 text-white font-extrabold text-sm"
          >
            <Volume2 className="w-4 h-4" />
            <span>Hear {selected.word}</span>
          </button>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md"
          >
            <span>Start Tricky Words Group 1</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
