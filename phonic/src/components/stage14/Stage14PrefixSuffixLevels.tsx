import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import {
  STAGE14_PREFIXES,
  STAGE14_SUFFIXES,
  type Stage14PrefixItem,
  type Stage14SuffixItem,
} from './stage14Config';

const PrefixShowcase: React.FC<{
  levelNumber: number;
  title: string;
  subtitle: string;
  items: Stage14PrefixItem[];
  nextLabel: string;
  onComplete: () => void;
  onBack: () => void;
}> = ({ levelNumber, title, subtitle, items, nextLabel, onComplete, onBack }) => {
  const [selectedPrefix, setSelectedPrefix] = useState(items[0].prefix);
  const current = items.find((i) => i.prefix === selectedPrefix) ?? items[0];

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
          <p className="text-sm sm:text-base font-bold text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {items.map((item) => (
            <button
              key={item.prefix}
              type="button"
              onClick={() => setSelectedPrefix(item.prefix)}
              className={`px-4 py-2 rounded-full font-display text-base font-extrabold border-2 transition ${
                current.prefix === item.prefix
                  ? 'bg-indigo-600 border-indigo-700 text-white shadow-sm'
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-indigo-300'
              }`}
            >
              {item.prefix}
            </button>
          ))}
        </div>

        <div className="rounded-3xl bg-indigo-50/70 border-2 border-indigo-200 p-5 space-y-4 text-center">
          <div className="inline-block px-4 py-1 rounded-full bg-white text-indigo-900 font-extrabold text-sm border border-indigo-200">
            {current.prefix} means: {current.meaning}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {current.examples.map((ex) => (
              <button
                key={ex.result}
                type="button"
                onClick={() => audioEngine.speakWordAsset(ex.audioUrl, ex.result)}
                className="rounded-2xl bg-white border border-indigo-200 p-4 text-center hover:border-indigo-400 transition"
              >
                <div className="text-xs font-extrabold text-slate-500">
                  {current.prefix.replace('-', '')} + {ex.base}
                </div>
                <div className="font-display text-2xl font-extrabold text-indigo-900 mt-1 flex items-center justify-center gap-2">
                  <span>{ex.result}</span>
                  <Volume2 className="w-4 h-4 text-indigo-600" />
                </div>
                <div className="text-xs font-bold text-slate-600 mt-1">{ex.sentence}</div>
              </button>
            ))}
          </div>
        </div>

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

export const Stage14PrefixPower: React.FC<{ onComplete: () => void; onBack: () => void }> = ({
  onComplete,
  onBack,
}) => (
  <PrefixShowcase
    levelNumber={8}
    title="Prefix Power"
    subtitle="A prefix is added to the beginning of a word to change its meaning."
    items={STAGE14_PREFIXES}
    nextLabel="Meet UN-, RE- and DIS-"
    onComplete={onComplete}
    onBack={onBack}
  />
);

export const Stage14PrefixGroup1: React.FC<{ onComplete: () => void; onBack: () => void }> = ({
  onComplete,
  onBack,
}) => (
  <PrefixShowcase
    levelNumber={9}
    title="Meet UN-, RE- and DIS-"
    subtitle="Tap each prefix to see how it changes the base word."
    items={STAGE14_PREFIXES.slice(0, 3)}
    nextLabel="Meet MIS- and PRE-"
    onComplete={onComplete}
    onBack={onBack}
  />
);

export const Stage14PrefixGroup2: React.FC<{ onComplete: () => void; onBack: () => void }> = ({
  onComplete,
  onBack,
}) => (
  <PrefixShowcase
    levelNumber={10}
    title="Meet MIS- and PRE-"
    subtitle="MIS- means wrongly; PRE- means before."
    items={STAGE14_PREFIXES.slice(3, 5)}
    nextLabel="Start Prefix Activities"
    onComplete={onComplete}
    onBack={onBack}
  />
);

export const Stage14PrefixActivities: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const questions = [
    { id: 'p1', prompt: 'Which prefix means "not or opposite"?', target: 'UN-', options: ['UN-', 'RE-', 'PRE-', 'MIS-'], word: 'UNHAPPY', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/unhappy.mp3' },
    { id: 'p2', prompt: 'Which prefix means "again"?', target: 'RE-', options: ['RE-', 'UN-', 'DIS-', 'MIS-'], word: 'REPLAY', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/replay.mp3' },
    { id: 'p3', prompt: 'Build the word meaning "not like": ___ + LIKE', target: 'DIS-', options: ['DIS-', 'RE-', 'PRE-', 'MIS-'], word: 'DISLIKE', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/dislike.mp3' },
    { id: 'p4', prompt: 'Build the word meaning "read wrongly": ___ + READ', target: 'MIS-', options: ['MIS-', 'PRE-', 'UN-', 'DIS-'], word: 'MISREAD', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/misread.mp3' },
    { id: 'p5', prompt: 'Build the word meaning "look before": ___ + VIEW', target: 'PRE-', options: ['PRE-', 'RE-', 'UN-', 'MIS-'], word: 'PREVIEW', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/preview.mp3' },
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
      audioEngine.speakWordAsset(q.url, q.word);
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
          Stage 14 · Level 11 · {idx + 1} / {questions.length}
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          {q.prompt}
        </h2>
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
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

const SuffixShowcase: React.FC<{
  levelNumber: number;
  title: string;
  subtitle: string;
  items: Stage14SuffixItem[];
  nextLabel: string;
  onComplete: () => void;
  onBack: () => void;
}> = ({ levelNumber, title, subtitle, items, nextLabel, onComplete, onBack }) => {
  const [selectedSuffix, setSelectedSuffix] = useState(items[0].suffix);
  const current = items.find((i) => i.suffix === selectedSuffix) ?? items[0];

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
          <p className="text-sm sm:text-base font-bold text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {items.map((item) => (
            <button
              key={item.suffix}
              type="button"
              onClick={() => setSelectedSuffix(item.suffix)}
              className={`px-4 py-2 rounded-full font-display text-base font-extrabold border-2 transition ${
                current.suffix === item.suffix
                  ? 'bg-violet-600 border-violet-700 text-white shadow-sm'
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-violet-300'
              }`}
            >
              {item.suffix}
            </button>
          ))}
        </div>

        <div className="rounded-3xl bg-violet-50/70 border-2 border-violet-200 p-5 space-y-4 text-center">
          <div className="inline-block px-4 py-1 rounded-full bg-white text-violet-900 font-extrabold text-sm border border-violet-200">
            {current.suffix}: {current.meaning}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {current.examples.map((ex) => (
              <button
                key={ex.result}
                type="button"
                onClick={() => audioEngine.speakWordAsset(ex.audioUrl, ex.result)}
                className="rounded-2xl bg-white border border-violet-200 p-4 text-center hover:border-violet-400 transition"
              >
                <div className="text-xs font-extrabold text-slate-500">
                  {ex.base} + {current.suffix.replace('-', '')}
                </div>
                <div className="font-display text-2xl font-extrabold text-violet-900 mt-1 flex items-center justify-center gap-2">
                  <span>{ex.result}</span>
                  <Volume2 className="w-4 h-4 text-violet-600" />
                </div>
                <div className="text-xs font-bold text-slate-600 mt-1">{ex.sentence}</div>
              </button>
            ))}
          </div>
        </div>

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

export const Stage14SuffixPower: React.FC<{ onComplete: () => void; onBack: () => void }> = (p) => (
  <SuffixShowcase
    levelNumber={12}
    title="Suffix Power"
    subtitle="Words can grow! Suffixes are added to the end of a word."
    items={STAGE14_SUFFIXES.slice(6, 11)}
    nextLabel="Meet -S, -ES and -ING"
    {...p}
  />
);

export const Stage14SuffixGroup1: React.FC<{ onComplete: () => void; onBack: () => void }> = (p) => (
  <SuffixShowcase
    levelNumber={13}
    title="Meet -S, -ES and -ING"
    subtitle="Plurals and ongoing actions!"
    items={STAGE14_SUFFIXES.slice(0, 3)}
    nextLabel="Meet -ED, -ER and -EST"
    {...p}
  />
);

export const Stage14SuffixGroup2: React.FC<{ onComplete: () => void; onBack: () => void }> = (p) => (
  <SuffixShowcase
    levelNumber={14}
    title="Meet -ED, -ER and -EST"
    subtitle="Past actions, people, and comparisons!"
    items={STAGE14_SUFFIXES.slice(3, 6)}
    nextLabel="Meet -FUL, -LESS and -LY"
    {...p}
  />
);

export const Stage14SuffixGroup3: React.FC<{ onComplete: () => void; onBack: () => void }> = (p) => (
  <SuffixShowcase
    levelNumber={15}
    title="Meet -FUL, -LESS and -LY"
    subtitle="Full of, without, and in a way!"
    items={STAGE14_SUFFIXES.slice(6, 9)}
    nextLabel="Meet -MENT and -NESS"
    {...p}
  />
);

export const Stage14SuffixGroup4: React.FC<{ onComplete: () => void; onBack: () => void }> = (p) => (
  <SuffixShowcase
    levelNumber={16}
    title="Meet -MENT and -NESS"
    subtitle="Feelings, states, and qualities!"
    items={STAGE14_SUFFIXES.slice(9, 11)}
    nextLabel="Start Suffix Activities"
    {...p}
  />
);

export const Stage14SuffixActivities: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const questions = [
    { id: 's1', prompt: 'Build the word meaning "full of help": HELP + ___', target: '-FUL', options: ['-FUL', '-LESS', '-LY', '-ED'], word: 'HELPFUL', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/helpful.mp3' },
    { id: 's2', prompt: 'Build the word meaning "without care": CARE + ___', target: '-LESS', options: ['-LESS', '-FUL', '-NESS', '-S'], word: 'CARELESS', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/careless.mp3' },
    { id: 's3', prompt: 'Build the word meaning "in a quick way": QUICK + ___', target: '-LY', options: ['-LY', '-ING', '-ED', '-MENT'], word: 'QUICKLY', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/quickly.mp3' },
    { id: 's4', prompt: 'Build the word meaning "quality of being kind": KIND + ___', target: '-NESS', options: ['-NESS', '-MENT', '-ER', '-ES'], word: 'KINDNESS', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/kindness.mp3' },
    { id: 's5', prompt: 'Build the word meaning "happening right now": JUMP + ___', target: '-ING', options: ['-ING', '-ED', '-EST', '-LESS'], word: 'JUMPING', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/jumping.mp3' },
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
      audioEngine.speakWordAsset(q.url, q.word);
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
          Stage 14 · Level 17 · {idx + 1} / {questions.length}
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          {q.prompt}
        </h2>
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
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
                      : 'border-slate-200 bg-white text-slate-800 hover:border-violet-400'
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
