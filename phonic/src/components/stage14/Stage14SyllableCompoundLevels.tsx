import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import {
  STAGE14_COMPOUND_WORDS,
  STAGE14_SYLLABLE_WORDS,
} from './stage14Config';

export const Stage14SyllableDetectives: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const words = STAGE14_SYLLABLE_WORDS.slice(0, 6);
  const [idx, setIdx] = useState(0);
  const [activeSyl, setActiveSyl] = useState<number | null>(null);
  const current = words[idx];

  const handleTapSyl = (sIdx: number) => {
    setActiveSyl(sIdx);
    audioEngine.playSfx('tap');
    audioEngine.speakWordAsset(current.audioUrl, current.word);
    setTimeout(() => setActiveSyl(null), 500);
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
          Stage 14 · Level 3 · {idx + 1} / {words.length}
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <div className="space-y-1">
          <h1 className="font-display text-3xl font-extrabold text-slate-900">
            Syllable Detectives
          </h1>
          <p className="text-sm font-bold text-slate-600">
            Tap each syllable beat in {current.word} ({current.count}{' '}
            {current.count === 1 ? 'syllable' : 'syllables'}).
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {current.syllables.map((syl, sIdx) => (
            <button
              key={`${current.word}-${sIdx}`}
              type="button"
              onClick={() => handleTapSyl(sIdx)}
              className={`px-5 py-4 rounded-3xl border-4 font-display text-3xl sm:text-4xl font-extrabold transition-all ${
                activeSyl === sIdx
                  ? 'border-indigo-500 bg-indigo-500 text-white scale-110 shadow-lg'
                  : 'border-indigo-200 bg-indigo-50 text-indigo-900 hover:border-indigo-400'
              }`}
            >
              {syl}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => audioEngine.speakWordAsset(current.audioUrl, current.word)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-sky-600 text-white font-extrabold hover:bg-sky-700 shadow-md transition"
        >
          <Volume2 className="w-5 h-5" />
          <span>Hear {current.word}</span>
        </button>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => setIdx((n) => Math.max(0, n - 1))}
            className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm disabled:opacity-40"
          >
            Previous
          </button>
          {idx + 1 < words.length ? (
            <button
              type="button"
              onClick={() => setIdx((n) => n + 1)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-indigo-600 text-white font-extrabold text-sm hover:bg-indigo-700"
            >
              <span>Next Word</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-emerald-600 text-white font-extrabold text-sm hover:bg-emerald-700"
            >
              <span>Continue to Level 4</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const Stage14CountSyllables: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const questions = useMemo(() => STAGE14_SYLLABLE_WORDS.slice(0, 5), []);
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrongOpt, setWrongOpt] = useState<number | null>(null);
  const q = questions[idx];

  const handlePick = (count: number) => {
    if (solved) return;
    if (count === q.count) {
      setSolved(true);
      setWrongOpt(null);
      audioEngine.playSfx('correct');
      setTimeout(() => {
        if (idx + 1 < questions.length) {
          setIdx((n) => n + 1);
          setSolved(false);
        } else {
          onComplete();
        }
      }, 850);
    } else {
      setWrongOpt(count);
      audioEngine.playSfx('tryAgain');
      setTimeout(() => setWrongOpt(null), 500);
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
          Stage 14 · Level 4 · {idx + 1} / {questions.length}
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          How many syllables in {q.word}?
        </h2>

        <button
          type="button"
          onClick={() => audioEngine.speakWordAsset(q.audioUrl, q.word)}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 text-white font-extrabold hover:bg-sky-700 shadow-md"
        >
          <Volume2 className="w-5 h-5" />
          <span>Play {q.word}</span>
        </button>

        <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
          {[1, 2, 3].map((n) => {
            const isCorrect = solved && n === q.count;
            const isWrong = wrongOpt === n;
            return (
              <button
                key={n}
                type="button"
                onClick={() => handlePick(n)}
                className={`relative py-5 px-3 rounded-3xl border-4 font-display text-lg sm:text-xl font-extrabold transition ${
                  isCorrect
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105'
                    : isWrong
                      ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-400'
                }`}
              >
                <AnswerConfetti active={isCorrect} />
                {n} {n === 1 ? 'syllable' : 'syllables'}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const Stage14BreakWord: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const questions = useMemo(
    () => [
      STAGE14_SYLLABLE_WORDS[0], // RABBIT
      STAGE14_SYLLABLE_WORDS[1], // PICNIC
      STAGE14_SYLLABLE_WORDS[8], // BANANA
      STAGE14_SYLLABLE_WORDS[9], // COMPUTER
      STAGE14_SYLLABLE_WORDS[11], // BUTTERFLY
    ],
    []
  );
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState(false);

  const q = questions[idx];
  const shuffledIndices = useMemo(() => {
    const arr = q.syllables.map((_, i) => i);
    return arr.length > 1 ? [...arr.slice(1), arr[0]] : arr;
  }, [q]);

  const handlePickTile = (tileIdx: number) => {
    if (solved || picked.includes(tileIdx)) return;
    const next = [...picked, tileIdx];
    const targetPos = next.length - 1;
    if (q.syllables[tileIdx] !== q.syllables[targetPos]) {
      setWrong(true);
      audioEngine.playSfx('tryAgain');
      setTimeout(() => setWrong(false), 450);
      return;
    }
    setPicked(next);
    audioEngine.playSfx('tap');
    if (next.length === q.syllables.length) {
      setSolved(true);
      audioEngine.playSfx('correct');
      audioEngine.speakWordAsset(q.audioUrl, q.word);
      setTimeout(() => {
        if (idx + 1 < questions.length) {
          setIdx((n) => n + 1);
          setPicked([]);
          setSolved(false);
        } else {
          onComplete();
        }
      }, 950);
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
          Stage 14 · Level 5 · {idx + 1} / {questions.length}
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Break {q.word} into Syllables
          </h2>
          <p className="text-sm font-bold text-slate-600">
            Tap the syllable tiles in spoken order!
          </p>
        </div>

        <div
          className={`flex flex-wrap items-center justify-center gap-2 min-h-[60px] p-3 rounded-2xl border-2 border-dashed ${
            solved
              ? 'border-emerald-400 bg-emerald-50'
              : wrong
                ? 'border-rose-400 bg-rose-50 animate-shake'
                : 'border-slate-300 bg-slate-50'
          }`}
        >
          {q.syllables.map((_, pos) => (
            <span
              key={pos}
              className="relative min-w-[80px] h-12 px-3 rounded-xl bg-white border border-slate-200 font-display text-xl font-extrabold text-slate-900 flex items-center justify-center"
            >
              {pos === 0 && <AnswerConfetti active={solved} />}
              {picked[pos] !== undefined ? q.syllables[picked[pos]] : '___'}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {shuffledIndices.map((tileIdx) => {
            const used = picked.includes(tileIdx);
            return (
              <button
                key={tileIdx}
                type="button"
                disabled={used}
                onClick={() => handlePickTile(tileIdx)}
                className={`px-5 py-3 rounded-2xl border-2 font-display text-2xl font-extrabold transition ${
                  used
                    ? 'bg-slate-100 border-slate-200 text-slate-300'
                    : 'bg-white border-indigo-300 text-indigo-900 hover:bg-indigo-50 shadow-sm'
                }`}
              >
                {q.syllables[tileIdx]}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const Stage14CompoundBuilders: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const items = STAGE14_COMPOUND_WORDS.slice(0, 5);
  const [idx, setIdx] = useState(0);
  const [joined, setJoined] = useState(false);
  const item = items[idx];

  const handleJoin = () => {
    setJoined(true);
    audioEngine.playSfx('correct');
    audioEngine.speakWordAsset(item.audioUrl, item.compound);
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
          Stage 14 · Level 6 · {idx + 1} / {items.length}
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h1 className="font-display text-3xl font-extrabold text-slate-900">
          Compound Word Builders
        </h1>
        <p className="text-sm font-bold text-slate-600">
          {item.first} and {item.second} join together to make a compound word!
        </p>

        <div className="flex items-center justify-center gap-3 flex-wrap">
          <span className="px-5 py-4 rounded-2xl bg-sky-100 border-2 border-sky-300 font-display text-2xl sm:text-3xl font-extrabold text-sky-900">
            {item.first}
          </span>
          <span className="font-display text-2xl font-extrabold text-slate-400">+</span>
          <span className="px-5 py-4 rounded-2xl bg-amber-100 border-2 border-amber-300 font-display text-2xl sm:text-3xl font-extrabold text-amber-900">
            {item.second}
          </span>
          {joined && (
            <>
              <span className="font-display text-2xl font-extrabold text-emerald-500">=</span>
              <span className="relative px-6 py-4 rounded-2xl bg-emerald-500 text-white font-display text-3xl font-extrabold shadow-md">
                <AnswerConfetti active={joined} />
                {item.compound}
              </span>
            </>
          )}
        </div>

        <div className="flex justify-center gap-3">
          {!joined ? (
            <button
              type="button"
              onClick={handleJoin}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 text-white font-extrabold hover:bg-indigo-700 shadow-md"
            >
              <Sparkles className="w-5 h-5" />
              <span>Join Words</span>
            </button>
          ) : idx + 1 < items.length ? (
            <button
              type="button"
              onClick={() => {
                setIdx((n) => n + 1);
                setJoined(false);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md"
            >
              <span>Next Compound Word</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md"
            >
              <span>Continue to Level 7</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const Stage14FindHiddenWords: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const items = STAGE14_COMPOUND_WORDS.slice(5, 10);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [wrongWord, setWrongWord] = useState<string | null>(null);

  const item = items[idx];
  const options = useMemo(
    () => [item.second, 'CAT', item.first, 'DOG'].sort(),
    [item]
  );

  const handlePick = (w: string) => {
    if (solved) return;
    if (w !== item.first && w !== item.second) {
      setWrongWord(w);
      audioEngine.playSfx('tryAgain');
      setTimeout(() => setWrongWord(null), 500);
      return;
    }
    if (picked.includes(w)) return;
    const next = [...picked, w];
    setPicked(next);
    audioEngine.playSfx('tap');
    if (next.length === 2) {
      setSolved(true);
      audioEngine.playSfx('correct');
      audioEngine.speakWordAsset(item.audioUrl, item.compound);
      setTimeout(() => {
        if (idx + 1 < items.length) {
          setIdx((n) => n + 1);
          setPicked([]);
          setSolved(false);
        } else {
          onComplete();
        }
      }, 900);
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
          Stage 14 · Level 7 · {idx + 1} / {items.length}
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Find the Two Hidden Words in {item.compound}
        </h2>
        <div className="relative inline-block px-6 py-3 rounded-2xl bg-indigo-50 border-2 border-indigo-200 font-display text-3xl font-extrabold text-indigo-900">
          <AnswerConfetti active={solved} />
          {item.compound}
        </div>
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {options.map((opt) => {
            const isPicked = picked.includes(opt);
            const isWrong = wrongWord === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handlePick(opt)}
                className={`py-4 px-4 rounded-2xl border-2 font-display text-2xl font-extrabold transition ${
                  isPicked
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                    : isWrong
                      ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-400'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {isPicked && <Check className="w-4 h-4" />}
                  {opt}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
