import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';

export const Stage16WelcomeLevel: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const cards = [
    { word: 'KNEE', silent: 'K', note: 'K is silent in KNEE', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/knee.mp3' },
    { word: 'WRITE', silent: 'W', note: 'W is silent in WRITE', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/write.mp3' },
    { word: 'LAMB', silent: 'B', note: 'B is silent in LAMB', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/lamb.mp3' },
    { word: 'WALK', silent: 'L', note: 'L is silent in WALK', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/walk.mp3' },
    { word: 'LISTEN', silent: 'T', note: 'T is silent in LISTEN', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/listen.mp3' },
  ];
  const [active, setActive] = useState('KNEE');

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-teal-100 text-teal-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 16 · Level 1 of 30
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Silent Letters</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          Welcome, Silent Letter Detectives!
        </h1>
        <p className="text-slate-600 font-bold max-w-xl mx-auto text-sm sm:text-base">
          Some English words have letters that we can see, but we do not pronounce them. Tap each word to hear it!
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {cards.map((c) => (
            <button
              key={c.word}
              type="button"
              onClick={() => {
                setActive(c.word);
                audioEngine.speakWordAsset(c.url, c.word);
              }}
              className={`rounded-2xl border-2 p-3 transition ${
                active === c.word ? 'border-teal-500 bg-teal-50 shadow-md scale-[1.03]' : 'border-slate-200 bg-white hover:border-teal-300'
              }`}
            >
              <div className="font-display text-xl font-extrabold text-slate-900">
                {c.word.split('').map((ch, i) => (
                  <span key={i} className={ch === c.silent ? 'text-amber-600 underline decoration-2' : ''}>
                    {ch}
                  </span>
                ))}
              </div>
              <div className="text-[11px] font-bold text-teal-700 mt-1">{c.note}</div>
              <Volume2 className="w-4 h-4 text-teal-600 mx-auto mt-1.5" />
            </button>
          ))}
        </div>

        <div className="flex justify-end">
          <button type="button" onClick={onComplete} className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md">
            <span>Discover Silent Letters</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const Stage16DiscoverSilentLetters: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const examples = [
    { word: 'KNEE', parts: ['K', 'N', 'EE'], silent: 'K', note: 'The K is written, but we do not pronounce it. We say NEE.', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/knee.mp3' },
    { word: 'WRITE', parts: ['W', 'R', 'I', 'T', 'E'], silent: 'W', note: 'The W is written, but we start with /r/.', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/write.mp3' },
    { word: 'LAMB', parts: ['L', 'A', 'M', 'B'], silent: 'B', note: 'The final B is written, but we do not pronounce it.', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/lamb.mp3' },
    { word: 'WALK', parts: ['W', 'A', 'L', 'K'], silent: 'L', note: 'The L is written, but it is silent in WALK.', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/walk.mp3' },
  ];
  const [selected, setSelected] = useState(examples[0]);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-teal-100 text-teal-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 16 · Level 2 of 30
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6 text-center">
        <h1 className="font-display text-3xl font-extrabold text-slate-900">
          Discover Silent Letters
        </h1>
        <p className="text-sm sm:text-base font-bold text-slate-600 max-w-xl mx-auto">
          See how written letters can stay quiet while the rest of the word is spoken!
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
                selected.word === ex.word ? 'bg-teal-600 border-teal-700 text-white shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-teal-300'
              }`}
            >
              {ex.word}
            </button>
          ))}
        </div>

        <div className="rounded-3xl bg-teal-50/70 border-2 border-teal-200 p-6 space-y-4">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {selected.parts.map((part, i) => {
              const isSilent = part === selected.silent;
              return (
                <span
                  key={i}
                  className={`px-4 py-3 rounded-2xl border-2 font-display text-3xl sm:text-4xl font-extrabold ${
                    isSilent ? 'bg-amber-300 border-amber-500 text-slate-900 shadow-sm' : 'bg-white border-slate-200 text-slate-800'
                  }`}
                >
                  {part}
                </span>
              );
            })}
          </div>
          <p className="text-sm font-bold text-slate-700">{selected.note}</p>
          <button type="button" onClick={() => audioEngine.speakWordAsset(selected.url, selected.word)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-slate-900 text-white font-extrabold text-sm">
            <Volume2 className="w-4 h-4" />
            <span>Hear {selected.word}</span>
          </button>
        </div>

        <div className="flex justify-end">
          <button type="button" onClick={onComplete} className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md">
            <span>Start Silent K</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
