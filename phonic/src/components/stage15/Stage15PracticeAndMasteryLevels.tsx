import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import {
  STAGE15_BUILD_WORDS,
  STAGE15_LEVEL19_TRICKY_PARTS,
  STAGE15_LISTEN_CHOOSE_QUESTIONS,
  STAGE15_READING_PASSAGES,
  STAGE15_SENTENCE_QUESTIONS,
} from './stage15ActivitiesData';
import { shuffleOptions } from '../stage2/stage2WordPracticeConfig';

// Level 19: Find the Tricky Part
export const Stage15FindTrickyPartLevel: React.FC<{
  onWordOutcome: (word: string, correct: boolean) => void;
  onComplete: () => void;
  onBack: () => void;
}> = ({ onWordOutcome, onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  const q = STAGE15_LEVEL19_TRICKY_PARTS[idx];

  const pick = (opt: string) => {
    if (solved) return;
    if (opt === q.correctPart) {
      setSolved(true);
      setWrong(null);
      audioEngine.playSfx('correct');
      onWordOutcome(q.word, true);
      setTimeout(() => {
        if (idx + 1 < STAGE15_LEVEL19_TRICKY_PARTS.length) {
          setIdx((n) => n + 1);
          setSolved(false);
        } else {
          onComplete();
        }
      }, 850);
    } else {
      setWrong(opt);
      audioEngine.playSfx('tryAgain');
      onWordOutcome(q.word, false);
      setTimeout(() => setWrong(null), 500);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 15 · Level 19 · {idx + 1} / 5
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Which part is tricky in {q.word}?
        </h2>
        <button type="button" onClick={() => audioEngine.speakWordAsset(q.audioUrl, q.word)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-sky-600 text-white font-extrabold">
          <Volume2 className="w-5 h-5" />
          <span>Play {q.word}</span>
        </button>
        <div className="flex items-center justify-center gap-2">
          {q.parts.map((p, i) => (
            <span key={i} className="px-4 py-2 rounded-2xl bg-slate-100 border border-slate-200 font-display text-3xl font-extrabold text-slate-900">
              {p}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {q.options.map((opt) => {
            const isCorrect = solved && opt === q.correctPart;
            const isWrong = wrong === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => pick(opt)}
                className={`relative py-4 px-3 rounded-3xl border-4 font-display text-xl font-extrabold transition ${
                  isCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105' : isWrong ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake' : 'border-slate-200 bg-white text-slate-800 hover:border-rose-400'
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

// Level 20: Build the Word
export const Stage15BuildWordLevel: React.FC<{
  onWordOutcome: (word: string, correct: boolean) => void;
  onComplete: () => void;
  onBack: () => void;
}> = ({ onWordOutcome, onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState(false);

  const q = STAGE15_BUILD_WORDS[idx];
  const shuffledIndices = useMemo(() => {
    const arr = q.tiles.map((_, i) => i);
    return arr.length > 1 ? [...arr.slice(1), arr[0]] : arr;
  }, [q.id]);

  const handleTile = (tileIdx: number) => {
    if (solved || picked.includes(tileIdx)) return;
    const next = [...picked, tileIdx];
    const targetPos = next.length - 1;
    if (q.tiles[tileIdx] !== q.tiles[targetPos]) {
      setWrong(true);
      audioEngine.playSfx('tryAgain');
      onWordOutcome(q.word, false);
      setTimeout(() => setWrong(false), 450);
      return;
    }
    setPicked(next);
    audioEngine.playSfx('tap');
    if (next.length === q.tiles.length) {
      setSolved(true);
      audioEngine.playSfx('correct');
      onWordOutcome(q.word, true);
      audioEngine.speakWordAsset(q.audioUrl, q.word);
      setTimeout(() => {
        if (idx + 1 < STAGE15_BUILD_WORDS.length) {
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
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 15 · Level 20 · {idx + 1} / 5
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Build the Word You Hear
        </h2>
        <button type="button" onClick={() => audioEngine.speakWordAsset(q.audioUrl, q.word)} className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-sky-600 text-white font-extrabold shadow-md">
          <Volume2 className="w-5 h-5" />
          <span>Play Word</span>
        </button>

        <div className={`flex flex-wrap items-center justify-center gap-2 p-4 rounded-2xl border-2 border-dashed ${solved ? 'border-emerald-400 bg-emerald-50' : wrong ? 'border-rose-400 bg-rose-50 animate-shake' : 'border-slate-300 bg-slate-50'}`}>
          {q.tiles.map((_, pos) => (
            <span key={pos} className="relative min-w-[56px] h-14 px-3 rounded-xl bg-white border border-slate-200 font-display text-2xl font-extrabold text-slate-900 flex items-center justify-center">
              {pos === 0 && <AnswerConfetti active={solved} />}
              {picked[pos] !== undefined ? q.tiles[picked[pos]] : '_'}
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
                onClick={() => handleTile(tileIdx)}
                className={`px-5 py-3 rounded-2xl border-2 font-display text-2xl font-extrabold transition ${
                  used ? 'bg-slate-100 border-slate-200 text-slate-300' : 'bg-white border-rose-300 text-rose-900 hover:bg-rose-50 shadow-sm'
                }`}
              >
                {q.tiles[tileIdx]}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Level 21: Listen and Choose
export const Stage15ListenChooseLevel: React.FC<{
  onWordOutcome: (word: string, correct: boolean) => void;
  onComplete: () => void;
  onBack: () => void;
}> = ({ onWordOutcome, onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  const q = STAGE15_LISTEN_CHOOSE_QUESTIONS[idx];
  const opts = useMemo(() => shuffleOptions([...q.options]), [q.id]);

  const pick = (opt: string) => {
    if (solved) return;
    if (opt === q.targetWord) {
      setSolved(true);
      setWrong(null);
      audioEngine.playSfx('correct');
      onWordOutcome(q.targetWord, true);
      setTimeout(() => {
        if (idx + 1 < STAGE15_LISTEN_CHOOSE_QUESTIONS.length) {
          setIdx((n) => n + 1);
          setSolved(false);
        } else {
          onComplete();
        }
      }, 850);
    } else {
      setWrong(opt);
      audioEngine.playSfx('tryAgain');
      onWordOutcome(q.targetWord, false);
      setTimeout(() => setWrong(null), 500);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 15 · Level 21 · {idx + 1} / 5
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Listen and Choose the Correct Spelling
        </h2>
        <button type="button" onClick={() => audioEngine.speakWordAsset(q.audioUrl, q.targetWord)} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 text-white font-extrabold shadow-md">
          <Volume2 className="w-5 h-5" />
          <span>Play Word</span>
        </button>
        <div className="grid grid-cols-2 gap-3">
          {opts.map((opt) => {
            const isCorrect = solved && opt === q.targetWord;
            const isWrong = wrong === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => pick(opt)}
                className={`relative py-5 px-4 rounded-3xl border-4 font-display text-2xl font-extrabold transition ${
                  isCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105' : isWrong ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake' : 'border-slate-200 bg-white text-slate-800 hover:border-sky-400'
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

// Level 22: Complete the Sentence
export const Stage15CompleteSentenceLevel: React.FC<{
  onWordOutcome: (word: string, correct: boolean) => void;
  onComplete: () => void;
  onBack: () => void;
}> = ({ onWordOutcome, onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  const q = STAGE15_SENTENCE_QUESTIONS[idx];

  const pick = (opt: string) => {
    if (solved) return;
    if (opt === q.target) {
      setSolved(true);
      setWrong(null);
      audioEngine.playSfx('correct');
      onWordOutcome(q.target, true);
      audioEngine.speak(`${q.sentenceBefore} ${q.target} ${q.sentenceAfter}`.trim());
      setTimeout(() => {
        if (idx + 1 < STAGE15_SENTENCE_QUESTIONS.length) {
          setIdx((n) => n + 1);
          setSolved(false);
        } else {
          onComplete();
        }
      }, 950);
    } else {
      setWrong(opt);
      audioEngine.playSfx('tryAgain');
      onWordOutcome(q.target, false);
      setTimeout(() => setWrong(null), 500);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 15 · Level 22 · {idx + 1} / 5
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Complete the Sentence
        </h2>
        <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-5 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          {q.sentenceBefore}{' '}
          <span className="inline-block min-w-[76px] px-3 py-0.5 rounded-xl bg-white border-2 border-sky-300 text-sky-700">
            {solved ? q.target : '___'}
          </span>{' '}
          {q.sentenceAfter}
        </div>
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {q.options.map((opt) => {
            const isCorrect = solved && opt === q.target;
            const isWrong = wrong === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => pick(opt)}
                className={`relative py-4 px-4 rounded-3xl border-4 font-display text-2xl font-extrabold transition ${
                  isCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105' : isWrong ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake' : 'border-slate-200 bg-white text-slate-800 hover:border-sky-400'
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

// Level 23: Tricky Words Reading
export const Stage15ReadingLevel: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const [pIdx, setPIdx] = useState(0);
  const [tappedWord, setTappedWord] = useState<string | null>(null);
  const passage = STAGE15_READING_PASSAGES[pIdx];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 15 · Level 23 · Passage {pIdx + 1} / {STAGE15_READING_PASSAGES.length}
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-1">
          <h1 className="font-display text-3xl font-extrabold text-slate-900">
            {passage.title}
          </h1>
          <p className="text-sm font-bold text-slate-600">
            Tap any word to hear it! Gold words are Tricky Words.
          </p>
        </div>

        <div className="space-y-3 rounded-3xl bg-amber-50/50 border-2 border-amber-100 p-5">
          {passage.sentences.map((sentence, sIdx) => (
            <div key={sIdx} className="flex flex-wrap items-center gap-2">
              {sentence.split(' ').map((raw, wIdx) => {
                const clean = raw.replace(/[^a-zA-Z]/g, '').toUpperCase();
                const isTricky = passage.trickyWords.includes(clean);
                const isActive = tappedWord === `${sIdx}-${wIdx}`;
                return (
                  <button
                    key={wIdx}
                    type="button"
                    onClick={() => {
                      setTappedWord(`${sIdx}-${wIdx}`);
                      audioEngine.speakWordAsset(`https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${clean.toLowerCase()}.mp3`, clean);
                    }}
                    className={`px-3 py-1.5 rounded-xl font-display text-xl sm:text-2xl font-extrabold transition ${
                      isActive
                        ? 'bg-sky-600 text-white scale-105'
                        : isTricky
                          ? 'bg-amber-200/80 text-amber-950 hover:bg-amber-300'
                          : 'bg-white text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {raw}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => audioEngine.speak(sentence)}
                aria-label="Play sentence"
                className="ml-auto p-2 rounded-full bg-white border border-slate-200 text-sky-700 hover:bg-sky-50"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => audioEngine.speak(passage.sentences.join(' '))}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-sky-600 text-white font-extrabold text-sm"
          >
            <Volume2 className="w-4 h-4" />
            <span>Read Whole Story</span>
          </button>

          {pIdx + 1 < STAGE15_READING_PASSAGES.length ? (
            <button
              type="button"
              onClick={() => {
                setPIdx((n) => n + 1);
                setTappedWord(null);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-rose-600 text-white font-extrabold text-sm"
            >
              <span>Next Story</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold text-sm"
            >
              <span>Continue to Spelling</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Level 24: Tricky Words Spelling
export const Stage15SpellingLevel: React.FC<{
  onWordOutcome: (word: string, correct: boolean) => void;
  onComplete: () => void;
  onBack: () => void;
}> = ({ onWordOutcome, onComplete, onBack }) => {
  const words = ['THEY', 'SAID', 'WAS', 'COULD', 'WHERE'];
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState(false);
  const target = words[idx];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (solved) return;
    if (input.trim().toUpperCase() === target) {
      setSolved(true);
      setWrong(false);
      audioEngine.playSfx('correct');
      onWordOutcome(target, true);
      setTimeout(() => {
        if (idx + 1 < words.length) {
          setIdx((n) => n + 1);
          setInput('');
          setSolved(false);
        } else {
          onComplete();
        }
      }, 850);
    } else {
      setWrong(true);
      audioEngine.playSfx('tryAgain');
      onWordOutcome(target, false);
      setTimeout(() => setWrong(false), 500);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 15 · Level 24 · {idx + 1} / 5
        </span>
      </div>

      <form onSubmit={handleSubmit} className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Listen and Spell the Tricky Word
        </h2>
        <button
          type="button"
          onClick={() => audioEngine.speakWordAsset(`https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${target.toLowerCase()}.mp3`, target)}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 text-white font-extrabold shadow-md"
        >
          <Volume2 className="w-5 h-5" />
          <span>Play Word</span>
        </button>

        <div className="relative max-w-xs mx-auto">
          <AnswerConfetti active={solved} />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value.toUpperCase())}
            placeholder="Type here..."
            className={`w-full text-center font-display text-3xl font-extrabold uppercase tracking-widest py-4 px-4 rounded-2xl border-4 outline-none transition ${
              solved ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : wrong ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake' : 'border-slate-200 focus:border-rose-400'
            }`}
          />
        </div>

        <button type="submit" className="px-8 py-3 rounded-2xl bg-rose-600 text-white font-extrabold hover:bg-rose-700 shadow-md">
          Check Spelling
        </button>
      </form>
    </div>
  );
};

// Levels 25 & 26: Revision & Mastery
const STAGE15_CUMULATIVE_QUESTIONS = [
  { id: 'c1', target: 'SAID', options: ['SAID', 'SAD', 'SIDE', 'SAIL'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/said.mp3' },
  { id: 'c2', target: 'WAS', options: ['WAS', 'SAW', 'HAS', 'AS'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/was.mp3' },
  { id: 'c3', target: 'THEY', options: ['THEY', 'THE', 'THERE', 'THEIR'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/they.mp3' },
  { id: 'c4', target: 'COULD', options: ['COULD', 'WOULD', 'SHOULD', 'COME'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/could.mp3' },
  { id: 'c5', target: 'WHERE', options: ['WHERE', 'WERE', 'WHEN', 'WHO'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/where.mp3' },
  { id: 'c6', target: 'ONE', options: ['ONE', 'ON', 'NO', 'SO'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/one.mp3' },
  { id: 'c7', target: 'SOME', options: ['SOME', 'COME', 'SO', 'TO'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/some.mp3' },
  { id: 'c8', target: 'THEIR', options: ['THEIR', 'THERE', 'THEY', 'HER'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/their.mp3' },
];

export const Stage15CumulativeLevel: React.FC<{
  levelNumber: 25 | 26;
  title: string;
  onWordOutcome: (word: string, correct: boolean) => void;
  onComplete: (words: string[]) => void;
  onBack: () => void;
}> = ({ levelNumber, title, onWordOutcome, onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const q = STAGE15_CUMULATIVE_QUESTIONS[idx];
  const opts = useMemo(() => shuffleOptions([...q.options]), [q.id]);

  const pick = (opt: string) => {
    if (solved) return;
    if (opt === q.target) {
      setSolved(true);
      setWrong(null);
      audioEngine.playSfx('correct');
      onWordOutcome(q.target, true);
      setTimeout(() => {
        if (idx + 1 < STAGE15_CUMULATIVE_QUESTIONS.length) {
          setIdx((n) => n + 1);
          setSolved(false);
        } else {
          setFinished(true);
        }
      }, 850);
    } else {
      setWrong(opt);
      audioEngine.playSfx('tryAgain');
      onWordOutcome(q.target, false);
      setTimeout(() => setWrong(null), 500);
    }
  };

  if (finished) {
    return (
      <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-sm p-8 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <Trophy className="w-10 h-10" />
        </div>
        <h2 className="font-display text-3xl font-extrabold text-slate-900">
          {title} Complete!
        </h2>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button type="button" onClick={() => { setIdx(0); setSolved(false); setFinished(false); }} className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 text-slate-800 font-extrabold">
            <RotateCcw className="w-4 h-4" />
            <span>Practise Again</span>
          </button>
          <button type="button" onClick={() => onComplete(STAGE15_CUMULATIVE_QUESTIONS.map((x) => x.target))} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold shadow-md">
            <CheckCircle2 className="w-4 h-4" />
            <span>Continue</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 15 · Level {levelNumber} · {idx + 1} / {STAGE15_CUMULATIVE_QUESTIONS.length}
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          {title}: Listen and Tap
        </h2>
        <button type="button" onClick={() => audioEngine.speakWordAsset(q.url, q.target)} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 text-white font-extrabold shadow-md">
          <Volume2 className="w-5 h-5" />
          <span>Play Word</span>
        </button>
        <div className="grid grid-cols-2 gap-3">
          {opts.map((opt) => {
            const isCorrect = solved && opt === q.target;
            const isWrong = wrong === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => pick(opt)}
                className={`relative py-5 px-4 rounded-3xl border-4 font-display text-2xl font-extrabold transition ${
                  isCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105' : isWrong ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake' : 'border-slate-200 bg-white text-slate-800 hover:border-rose-400'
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
