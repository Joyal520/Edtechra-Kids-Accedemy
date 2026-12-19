import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import {
  STAGE16_LEVEL25_MIXED_SILENT,
  STAGE16_LEVEL26_LISTEN_CHOOSE,
  STAGE16_LEVEL27_BUILD_WORDS,
  STAGE16_READING_PASSAGES,
} from './stage16ActivitiesData';
import { STAGE16_GROUPS } from './stage16Config';
import { shuffleOptions } from '../stage2/stage2WordPracticeConfig';

// Level 25: Find the Silent Letter (Mixed)
export const Stage16MixedFindSilentLevel: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  const q = STAGE16_LEVEL25_MIXED_SILENT[idx];

  const pick = (opt: string) => {
    if (solved) return;
    if (opt === q.silentLetter) {
      setSolved(true);
      setWrong(null);
      audioEngine.playSfx('correct');
      setTimeout(() => {
        if (idx + 1 < STAGE16_LEVEL25_MIXED_SILENT.length) {
          setIdx((n) => n + 1);
          setSolved(false);
        } else {
          onComplete();
        }
      }, 850);
    } else {
      setWrong(opt);
      audioEngine.playSfx('tryAgain');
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
        <span className="px-4 py-1.5 rounded-full bg-teal-100 text-teal-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 16 · Level 25 · {idx + 1} / 5
        </span>
      </div>
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Which letter is silent in {q.word}?
        </h2>
        <button type="button" onClick={() => audioEngine.speakWordAsset(q.audioUrl, q.word)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-sky-600 text-white font-extrabold">
          <Volume2 className="w-5 h-5" />
          <span>Play {q.word}</span>
        </button>
        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {q.options.map((opt) => {
            const isCorrect = solved && opt === q.silentLetter;
            const isWrong = wrong === opt;
            return (
              <button key={opt} type="button" onClick={() => pick(opt)} className={`relative py-4 px-4 rounded-3xl border-4 font-display text-2xl font-extrabold transition ${isCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105' : isWrong ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake' : 'border-slate-200 bg-white text-slate-800 hover:border-teal-400'}`}>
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

// Level 26: Listen and Choose
export const Stage16ListenChooseLevel: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  const q = STAGE16_LEVEL26_LISTEN_CHOOSE[idx];
  const opts = useMemo(() => shuffleOptions([...q.options]), [q.id]);

  const pick = (opt: string) => {
    if (solved) return;
    if (opt === q.targetWord) {
      setSolved(true);
      setWrong(null);
      audioEngine.playSfx('correct');
      setTimeout(() => {
        if (idx + 1 < STAGE16_LEVEL26_LISTEN_CHOOSE.length) {
          setIdx((n) => n + 1);
          setSolved(false);
        } else {
          onComplete();
        }
      }, 850);
    } else {
      setWrong(opt);
      audioEngine.playSfx('tryAgain');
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
        <span className="px-4 py-1.5 rounded-full bg-teal-100 text-teal-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 16 · Level 26 · {idx + 1} / 5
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
              <button key={opt} type="button" onClick={() => pick(opt)} className={`relative py-5 px-3 rounded-3xl border-4 font-display text-2xl font-extrabold transition ${isCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105' : isWrong ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake' : 'border-slate-200 bg-white text-slate-800 hover:border-sky-400'}`}>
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

// Level 27: Build the Word
export const Stage16BuildWordLevel: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState(false);

  const q = STAGE16_LEVEL27_BUILD_WORDS[idx];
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
      setTimeout(() => setWrong(false), 450);
      return;
    }
    setPicked(next);
    audioEngine.playSfx('tap');
    if (next.length === q.tiles.length) {
      setSolved(true);
      audioEngine.playSfx('correct');
      audioEngine.speakWordAsset(q.audioUrl, q.word);
      setTimeout(() => {
        if (idx + 1 < STAGE16_LEVEL27_BUILD_WORDS.length) {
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
        <span className="px-4 py-1.5 rounded-full bg-teal-100 text-teal-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 16 · Level 27 · {idx + 1} / 5
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Build the Word (Keep the Silent Letter!)
        </h2>
        <button type="button" onClick={() => audioEngine.speakWordAsset(q.audioUrl, q.word)} className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-sky-600 text-white font-extrabold shadow-md">
          <Volume2 className="w-5 h-5" />
          <span>Play Word</span>
        </button>

        <div className={`flex flex-wrap items-center justify-center gap-2 p-4 rounded-2xl border-2 border-dashed ${solved ? 'border-emerald-400 bg-emerald-50' : wrong ? 'border-rose-400 bg-rose-50 animate-shake' : 'border-slate-300 bg-slate-50'}`}>
          {q.tiles.map((_, pos) => (
            <span key={pos} className="relative min-w-[46px] h-14 px-2.5 rounded-xl bg-white border border-slate-200 font-display text-2xl font-extrabold text-slate-900 flex items-center justify-center">
              {pos === 0 && <AnswerConfetti active={solved} />}
              {picked[pos] !== undefined ? q.tiles[picked[pos]] : '_'}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {shuffledIndices.map((tileIdx) => {
            const used = picked.includes(tileIdx);
            return (
              <button
                key={tileIdx}
                type="button"
                disabled={used}
                onClick={() => handleTile(tileIdx)}
                className={`px-4 py-3 rounded-2xl border-2 font-display text-2xl font-extrabold transition ${
                  used ? 'bg-slate-100 border-slate-200 text-slate-300' : 'bg-white border-teal-300 text-teal-900 hover:bg-teal-50 shadow-sm'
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

// Level 28: Silent Letter Reading
export const Stage16ReadingLevel: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const [pIdx, setPIdx] = useState(0);
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const passage = STAGE16_READING_PASSAGES[pIdx];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-teal-100 text-teal-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 16 · Level 28 · Passage {pIdx + 1} / {STAGE16_READING_PASSAGES.length}
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-1">
          <h1 className="font-display text-3xl font-extrabold text-slate-900">{passage.title}</h1>
          <p className="text-sm font-bold text-slate-600">
            Tap any highlighted silent-letter word to hear it and see its silent letter!
          </p>
        </div>

        <div className="space-y-3 rounded-3xl bg-teal-50/50 border-2 border-teal-100 p-5">
          {passage.sentences.map((sentence, sIdx) => (
            <div key={sIdx} className="flex flex-wrap items-center gap-2">
              {sentence.split(' ').map((raw, wIdx) => {
                const clean = raw.replace(/[^a-zA-Z]/g, '').toUpperCase();
                const note = passage.silentWords[clean];
                return (
                  <button
                    key={wIdx}
                    type="button"
                    onClick={() => {
                      setActiveNote(note ?? null);
                      audioEngine.speakWordAsset(`https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${clean.toLowerCase()}.mp3`, clean);
                    }}
                    className={`px-3 py-1.5 rounded-xl font-display text-xl sm:text-2xl font-extrabold transition ${
                      note ? 'bg-amber-200/80 text-amber-950 hover:bg-amber-300' : 'bg-white text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {raw}
                  </button>
                );
              })}
              <button type="button" onClick={() => audioEngine.speak(sentence)} aria-label="Play sentence" className="ml-auto p-2 rounded-full bg-white border border-slate-200 text-sky-700 hover:bg-sky-50">
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {activeNote && (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-center text-sm font-bold text-amber-950">
            {activeNote}
          </div>
        )}

        <div className="flex items-center justify-between">
          <button type="button" onClick={() => audioEngine.speak(passage.sentences.join(' '))} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-sky-600 text-white font-extrabold text-sm">
            <Volume2 className="w-4 h-4" />
            <span>Read Whole Story</span>
          </button>
          {pIdx + 1 < STAGE16_READING_PASSAGES.length ? (
            <button type="button" onClick={() => { setPIdx((n) => n + 1); setActiveNote(null); }} className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-teal-600 text-white font-extrabold text-sm">
              <span>Next Passage</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button type="button" onClick={onComplete} className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold text-sm">
              <span>Continue to Revision</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Level 29: Silent Letter Revision
export const Stage16RevisionLevel: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => (
  <div className="max-w-3xl mx-auto space-y-6">
    <div className="flex items-center justify-between gap-3">
      <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm">
        <ArrowLeft className="w-4 h-4" />
        <span>Roadmap</span>
      </button>
      <span className="px-4 py-1.5 rounded-full bg-teal-100 text-teal-800 font-extrabold text-xs uppercase tracking-wider">
        Stage 16 · Level 29 of 30
      </span>
    </div>

    <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="font-display text-3xl font-extrabold text-slate-900">
          Silent Letter Revision
        </h1>
        <p className="text-sm font-bold text-slate-600">
          Tap any silent-letter group card to hear an example before Stage 16 Mastery!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {STAGE16_GROUPS.map((g) => {
          const ex = g.words[0];
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => audioEngine.speakWordAsset(ex.audioUrl, ex.word)}
              className="rounded-2xl border-2 border-slate-200 bg-slate-50/70 hover:border-teal-400 p-4 text-left transition"
            >
              <div className="font-display text-lg font-extrabold text-teal-900 flex items-center justify-between">
                <span>
                  {g.silentLetterLabel} — {ex.word}
                </span>
                <Volume2 className="w-4 h-4 text-teal-600" />
              </div>
              <p className="text-xs font-bold text-slate-600 mt-1">{g.ruleNote}</p>
            </button>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button type="button" onClick={onComplete} className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md">
          <span>Start Stage 16 Mastery</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
);

// Level 30: Stage 16 Mastery
export const STAGE16_MASTERY_QUESTIONS = [
  { id: 's16-m1', prompt: 'Listen and tap the silent-K word', target: 'KNIFE', options: ['KNIFE', 'WRITE', 'LAMB', 'WALK'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/knife.mp3' },
  { id: 's16-m2', prompt: 'Listen and tap the silent-W word', target: 'ANSWER', options: ['ANSWER', 'LISTEN', 'HONEST', 'ISLAND'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/answer.mp3' },
  { id: 's16-m3', prompt: 'Listen and tap the silent-G word', target: 'DESIGN', options: ['DESIGN', 'AUTUMN', 'PSALM', 'MUSCLE'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/design.mp3' },
  { id: 's16-m4', prompt: 'Listen and tap the silent-B word', target: 'CLIMB', options: ['CLIMB', 'COMB', 'CALM', 'COLUMN'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/climb.mp3' },
  { id: 's16-m5', prompt: 'Listen and tap the silent-L word', target: 'COULD', options: ['COULD', 'WOULD', 'SHOULD', 'WALK'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/could.mp3' },
  { id: 's16-m6', prompt: 'Listen and tap the silent-H word', target: 'HONOUR', options: ['HONOUR', 'HOUR', 'HONEST', 'HEIR'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/honour.mp3' },
  { id: 's16-m7', prompt: 'Listen and tap the silent-T word', target: 'CASTLE', options: ['CASTLE', 'WHISTLE', 'LISTEN', 'CHRISTMAS'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/castle.mp3' },
  { id: 's16-m8', prompt: 'Listen and tap the silent-N word', target: 'AUTUMN', options: ['AUTUMN', 'COLUMN', 'SOLEMN', 'HYMN'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/autumn.mp3' },
  { id: 's16-m9', prompt: 'Listen and tap the silent-S word', target: 'ISLAND', options: ['ISLAND', 'AISLE', 'SCISSORS', 'SCENT'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/island.mp3' },
  { id: 's16-m10', prompt: 'Listen and tap the silent-D word', target: 'WEDNESDAY', options: ['WEDNESDAY', 'HANDSOME', 'HANDKERCHIEF', 'PSALM'], url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/wednesday.mp3' },
];

export const Stage16MasteryAssessment: React.FC<{
  onComplete: (words: string[]) => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const q = STAGE16_MASTERY_QUESTIONS[idx];
  const opts = useMemo(() => shuffleOptions([...q.options]), [q.id]);

  const pick = (opt: string) => {
    if (solved) return;
    if (opt === q.target) {
      setSolved(true);
      setWrong(null);
      audioEngine.playSfx('correct');
      setTimeout(() => {
        if (idx + 1 < STAGE16_MASTERY_QUESTIONS.length) {
          setIdx((n) => n + 1);
          setSolved(false);
        } else {
          setFinished(true);
        }
      }, 850);
    } else {
      setWrong(opt);
      audioEngine.playSfx('tryAgain');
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
          Stage 16 Mastery Complete!
        </h2>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button type="button" onClick={() => { setIdx(0); setSolved(false); setFinished(false); }} className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 text-slate-800 font-extrabold">
            <RotateCcw className="w-4 h-4" />
            <span>Practise Again</span>
          </button>
          <button type="button" onClick={() => onComplete(STAGE16_MASTERY_QUESTIONS.map((x) => x.target))} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold shadow-md">
            <CheckCircle2 className="w-4 h-4" />
            <span>Finish Stage 16</span>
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
        <span className="px-4 py-1.5 rounded-full bg-teal-100 text-teal-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 16 · Level 30 · {idx + 1} / {STAGE16_MASTERY_QUESTIONS.length}
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          {q.prompt}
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
              <button key={opt} type="button" onClick={() => pick(opt)} className={`relative py-5 px-3 rounded-3xl border-4 font-display text-xl sm:text-2xl font-extrabold transition ${isCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105' : isWrong ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake' : 'border-slate-200 bg-white text-slate-800 hover:border-teal-400'}`}>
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
