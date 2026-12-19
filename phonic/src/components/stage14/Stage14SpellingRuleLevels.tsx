import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import { STAGE14_SPELLING_RULES } from './stage14Config';

export const Stage14SpellingRuleDetectives: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const examples = [
    { label: 'Double Consonant', text: 'HOP → HOPPING', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hopping.mp3', word: 'HOPPING' },
    { label: 'Drop Silent E', text: 'HOPE → HOPING', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hoping.mp3', word: 'HOPING' },
    { label: 'Change Y to I', text: 'HAPPY → HAPPIER', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/happier.mp3', word: 'HAPPIER' },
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
          Stage 14 · Level 18 of 30
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Three Spelling Rules</span>
        </div>
        <h1 className="font-display text-3xl font-extrabold text-slate-900">
          Spelling Rule Detectives
        </h1>
        <p className="text-slate-600 font-bold max-w-xl mx-auto text-sm sm:text-base">
          When we add endings to words, sometimes the spelling changes! Tap each rule example to hear it.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {examples.map((ex) => (
            <button
              key={ex.word}
              type="button"
              onClick={() => audioEngine.speakWordAsset(ex.url, ex.word)}
              className="rounded-2xl border-2 border-indigo-200 bg-indigo-50/70 p-4 hover:border-indigo-400 transition"
            >
              <div className="text-xs font-extrabold uppercase text-indigo-700">{ex.label}</div>
              <div className="font-display text-xl font-extrabold text-slate-900 mt-1">
                {ex.text}
              </div>
              <Volume2 className="w-4 h-4 text-indigo-600 mx-auto mt-2" />
            </button>
          ))}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md"
          >
            <span>Start Rule 1</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const RuleLesson: React.FC<{
  levelNumber: number;
  title: string;
  description: string;
  rule: 'double' | 'drop-e' | 'y-to-i';
  extraNote?: string;
  nextLabel: string;
  onComplete: () => void;
  onBack: () => void;
}> = ({ levelNumber, title, description, rule, extraNote, nextLabel, onComplete, onBack }) => {
  const examples = STAGE14_SPELLING_RULES.filter((r) => r.rule === rule);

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
          Stage 14 · Level {levelNumber} of 30
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="font-display text-3xl font-extrabold text-slate-900">{title}</h1>
          <p className="text-sm sm:text-base font-bold text-slate-600 max-w-xl mx-auto">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {examples.map((ex) => (
            <button
              key={ex.result}
              type="button"
              onClick={() => audioEngine.speakWordAsset(ex.audioUrl, ex.result)}
              className="rounded-2xl border-2 border-slate-200 bg-slate-50/70 hover:border-indigo-400 p-4 text-left transition"
            >
              <div className="font-display text-xl font-extrabold text-indigo-900 flex items-center justify-between">
                <span>
                  {ex.base} + {ex.ending} → {ex.result}
                </span>
                <Volume2 className="w-4 h-4 text-indigo-600 shrink-0" />
              </div>
              <div className="text-xs font-bold text-slate-600 mt-1">{ex.explanation}</div>
            </button>
          ))}
        </div>

        {extraNote && (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-center text-sm font-bold text-amber-900">
            {extraNote}
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md"
          >
            <span>{nextLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const Stage14DoubleConsonantLesson: React.FC<{ onComplete: () => void; onBack: () => void }> = (p) => (
  <RuleLesson
    levelNumber={19}
    title="Double the Final Consonant"
    description="For suitable short words ending in consonant-vowel-consonant, we double the final consonant before adding a vowel ending."
    rule="double"
    nextLabel="Rule 2: Drop Silent E"
    {...p}
  />
);

export const Stage14DropSilentELesson: React.FC<{ onComplete: () => void; onBack: () => void }> = (p) => (
  <RuleLesson
    levelNumber={20}
    title="Drop the Silent E"
    description="When a suitable word ends in silent E, we drop the E before adding an ending that starts with a vowel."
    rule="drop-e"
    nextLabel="Rule 3: Change Y to I"
    {...p}
  />
);

export const Stage14ChangeYToILesson: React.FC<{ onComplete: () => void; onBack: () => void }> = (p) => (
  <RuleLesson
    levelNumber={21}
    title="Change Y to I"
    description="For suitable words ending in consonant + Y, change Y to I before adding endings like -ER, -EST, or -ES."
    rule="y-to-i"
    extraNote="Watch out! In PLAY → PLAYING, the Y stays unchanged because it follows a vowel and -ING starts with I."
    nextLabel="Start Spelling Rule Challenge"
    {...p}
  />
);

export const Stage14SpellingRuleChallenge: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const questions = [
    { id: 'sr1', prompt: 'HOP + ING', target: 'HOPPING', options: ['HOPING', 'HOPPING', 'HOPPENG'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hopping.mp3' },
    { id: 'sr2', prompt: 'HOPE + ING', target: 'HOPING', options: ['HOPING', 'HOPPING', 'HOPEING'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hoping.mp3' },
    { id: 'sr3', prompt: 'HAPPY + ER', target: 'HAPPIER', options: ['HAPPIER', 'HAPPYER', 'HAPPER'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/happier.mp3' },
    { id: 'sr4', prompt: 'RUN + ING', target: 'RUNNING', options: ['RUNNING', 'RUNING', 'RUNNENG'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/running.mp3' },
    { id: 'sr5', prompt: 'PLAY + ING', target: 'PLAYING', options: ['PLAYING', 'PLAIING', 'PLAYYING'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/playing.mp3' },
  ];
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  const q = questions[idx];

  const pick = (opt: string) => {
    if (solved) return;
    if (opt === q.target) {
      setSolved(true);
      setWrong(null);
      audioEngine.playSfx('correct');
      audioEngine.speakWordAsset(q.url, q.target);
      setTimeout(() => {
        if (idx + 1 < questions.length) {
          setIdx((n) => n + 1);
          setSolved(false);
        } else {
          onComplete();
        }
      }, 900);
    } else {
      setWrong(opt);
      audioEngine.playSfx('tryAgain');
      setTimeout(() => setWrong(null), 500);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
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
          Stage 14 · Level 22 · {idx + 1} / {questions.length}
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h2 className="font-display text-3xl font-extrabold text-slate-900">
          {q.prompt} = ?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-lg mx-auto">
          {q.options.map((opt) => {
            const isCorrect = solved && opt === q.target;
            const isWrong = wrong === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => pick(opt)}
                className={`relative py-5 px-4 rounded-3xl border-4 font-display text-2xl font-extrabold transition ${
                  isCorrect
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105'
                    : isWrong
                      ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-400'
                }`}
              >
                <AnswerConfetti active={isCorrect} />
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
