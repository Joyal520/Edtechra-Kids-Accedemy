import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';

export interface Stage11QuizQuestion {
  id: string;
  category: 'A-E' | 'E-E' | 'I-E' | 'O-E' | 'U-E' | 'UE' | 'EW' | 'CONTRAST';
  prompt: string;
  targetWord: string;
  audioUrl: string;
  options: string[];
}

export const STAGE11_CONTRAST_QUESTIONS: Stage11QuizQuestion[] = [
  { id: 's11-c1', category: 'CONTRAST', prompt: 'Short Vowel or Magic E?', targetWord: 'CAP', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cap.mp3', options: ['CAP', 'CAPE'] },
  { id: 's11-c2', category: 'CONTRAST', prompt: 'Short Vowel or Magic E?', targetWord: 'CAPE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cape.mp3', options: ['CAP', 'CAPE'] },
  { id: 's11-c3', category: 'CONTRAST', prompt: 'Short Vowel or Magic E?', targetWord: 'KIT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/kit.mp3', options: ['KIT', 'KITE'] },
  { id: 's11-c4', category: 'CONTRAST', prompt: 'Short Vowel or Magic E?', targetWord: 'KITE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/kite.mp3', options: ['KIT', 'KITE'] },
  { id: 's11-c5', category: 'CONTRAST', prompt: 'Short Vowel or Magic E?', targetWord: 'HOP', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hop.mp3', options: ['HOP', 'HOPE'] },
  { id: 's11-c6', category: 'CONTRAST', prompt: 'Short Vowel or Magic E?', targetWord: 'HOPE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hope.mp3', options: ['HOP', 'HOPE'] },
  { id: 's11-c7', category: 'CONTRAST', prompt: 'Short Vowel or Magic E?', targetWord: 'CUB', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cub.mp3', options: ['CUB', 'CUBE'] },
  { id: 's11-c8', category: 'CONTRAST', prompt: 'Short Vowel or Magic E?', targetWord: 'CUBE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cube.mp3', options: ['CUB', 'CUBE'] },
  { id: 's11-c9', category: 'CONTRAST', prompt: 'Short Vowel or Magic E?', targetWord: 'TUB', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/tub.mp3', options: ['TUB', 'TUBE'] },
  { id: 's11-c10', category: 'CONTRAST', prompt: 'Short Vowel or Magic E?', targetWord: 'TUBE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/tube.mp3', options: ['TUB', 'TUBE'] },
];

export const STAGE11_REVISION_QUESTIONS: Stage11QuizQuestion[] = [
  { id: 's11-r1', category: 'A-E', prompt: 'Listen and tap the A-E word', targetWord: 'CAKE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cake.mp3', options: ['CAKE', 'MAKE', 'BIKE', 'HOME'] },
  { id: 's11-r2', category: 'A-E', prompt: 'Listen and tap the A-E word', targetWord: 'SNAKE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/snake.mp3', options: ['SNAKE', 'BRAVE', 'STONE', 'SLIDE'] },
  { id: 's11-r3', category: 'E-E', prompt: 'Listen and tap the E-E word', targetWord: 'THESE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/these.mp3', options: ['THESE', 'THEME', 'WHITE', 'SHINE'] },
  { id: 's11-r4', category: 'E-E', prompt: 'Listen and tap the E-E word', targetWord: 'COMPLETE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/complete.mp3', options: ['COMPLETE', 'PETE', 'FLUTE', 'STONE'] },
  { id: 's11-r5', category: 'I-E', prompt: 'Listen and tap the I-E word', targetWord: 'BIKE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bike.mp3', options: ['BIKE', 'TIME', 'CAKE', 'BONE'] },
  { id: 's11-r6', category: 'I-E', prompt: 'Listen and tap the I-E word', targetWord: 'WHITE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/white.mp3', options: ['WHITE', 'FIVE', 'DROVE', 'BRAVE'] },
  { id: 's11-r7', category: 'O-E', prompt: 'Listen and tap the O-E word', targetWord: 'HOME', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/home.mp3', options: ['HOME', 'BONE', 'CUBE', 'NAME'] },
  { id: 's11-r8', category: 'O-E', prompt: 'Listen and tap the O-E word', targetWord: 'STONE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/stone.mp3', options: ['STONE', 'NOSE', 'SHINE', 'SNAKE'] },
  { id: 's11-r9', category: 'U-E', prompt: 'Listen and tap the U-E word', targetWord: 'CUBE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cube.mp3', options: ['CUBE', 'TUNE', 'BLUE', 'HOME'] },
  { id: 's11-r10', category: 'U-E', prompt: 'Listen and tap the U-E word', targetWord: 'FLUTE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/flute.mp3', options: ['FLUTE', 'HUGE', 'TRUE', 'FLEW'] },
  { id: 's11-r11', category: 'UE', prompt: 'Listen and tap the UE word', targetWord: 'BLUE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/blue.mp3', options: ['BLUE', 'GLUE', 'NEW', 'CUBE'] },
  { id: 's11-r12', category: 'UE', prompt: 'Listen and tap the UE word', targetWord: 'CLUE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/clue.mp3', options: ['CLUE', 'TRUE', 'GREW', 'TUNE'] },
  { id: 's11-r13', category: 'EW', prompt: 'Listen and tap the EW word', targetWord: 'NEW', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/new.mp3', options: ['NEW', 'FLEW', 'CUE', 'TUNE'] },
  { id: 's11-r14', category: 'EW', prompt: 'Listen and tap the EW word', targetWord: 'CHEW', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/chew.mp3', options: ['CHEW', 'GREW', 'BLUE', 'HUGE'] },
];

/**
 * Exact 20-question Mastery distribution:
 * 3 A-E + 2 E-E + 3 I-E + 2 O-E + 2 U-E + 2 UE + 2 EW + 4 Short vs Magic E = 20
 */
export const STAGE11_MASTERY_QUESTIONS: Stage11QuizQuestion[] = [
  // 3 A-E
  { id: 's11-m1', category: 'A-E', prompt: 'Tap the word you hear', targetWord: 'CAKE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cake.mp3', options: ['CAKE', 'MAKE', 'BIKE', 'HOME'] },
  { id: 's11-m2', category: 'A-E', prompt: 'Tap the word you hear', targetWord: 'SNAKE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/snake.mp3', options: ['SNAKE', 'NAME', 'SLIDE', 'STONE'] },
  { id: 's11-m3', category: 'A-E', prompt: 'Tap the word you hear', targetWord: 'BRAVE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/brave.mp3', options: ['BRAVE', 'GAME', 'DROVE', 'FLUTE'] },
  // 2 E-E
  { id: 's11-m4', category: 'E-E', prompt: 'Tap the word you hear', targetWord: 'THESE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/these.mp3', options: ['THESE', 'THEME', 'WHITE', 'SHINE'] },
  { id: 's11-m5', category: 'E-E', prompt: 'Tap the word you hear', targetWord: 'COMPLETE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/complete.mp3', options: ['COMPLETE', 'PETE', 'THESE', 'THEME'] },
  // 3 I-E
  { id: 's11-m6', category: 'I-E', prompt: 'Tap the word you hear', targetWord: 'BIKE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bike.mp3', options: ['BIKE', 'TIME', 'CAKE', 'BONE'] },
  { id: 's11-m7', category: 'I-E', prompt: 'Tap the word you hear', targetWord: 'WHITE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/white.mp3', options: ['WHITE', 'FIVE', 'THEME', 'STONE'] },
  { id: 's11-m8', category: 'I-E', prompt: 'Tap the word you hear', targetWord: 'SLIDE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/slide.mp3', options: ['SLIDE', 'SHINE', 'SNAKE', 'DROVE'] },
  // 2 O-E
  { id: 's11-m9', category: 'O-E', prompt: 'Tap the word you hear', targetWord: 'HOME', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/home.mp3', options: ['HOME', 'BONE', 'NOSE', 'CUBE'] },
  { id: 's11-m10', category: 'O-E', prompt: 'Tap the word you hear', targetWord: 'STONE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/stone.mp3', options: ['STONE', 'DROVE', 'SNAKE', 'FLUTE'] },
  // 2 U-E
  { id: 's11-m11', category: 'U-E', prompt: 'Tap the word you hear', targetWord: 'CUBE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cube.mp3', options: ['CUBE', 'TUNE', 'HOME', 'BLUE'] },
  { id: 's11-m12', category: 'U-E', prompt: 'Tap the word you hear', targetWord: 'FLUTE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/flute.mp3', options: ['FLUTE', 'RUDE', 'HUGE', 'TRUE'] },
  // 2 UE
  { id: 's11-m13', category: 'UE', prompt: 'Tap the word you hear', targetWord: 'BLUE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/blue.mp3', options: ['BLUE', 'GLUE', 'CLUE', 'NEW'] },
  { id: 's11-m14', category: 'UE', prompt: 'Tap the word you hear', targetWord: 'TRUE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/true.mp3', options: ['TRUE', 'CUE', 'FLEW', 'GREW'] },
  // 2 EW
  { id: 's11-m15', category: 'EW', prompt: 'Tap the word you hear', targetWord: 'NEW', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/new.mp3', options: ['NEW', 'FLEW', 'BLUE', 'TUNE'] },
  { id: 's11-m16', category: 'EW', prompt: 'Tap the word you hear', targetWord: 'CHEW', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/chew.mp3', options: ['CHEW', 'GREW', 'CLUE', 'CUBE'] },
  // 4 Short vs Magic E
  { id: 's11-m17', category: 'CONTRAST', prompt: 'Short Vowel or Magic E?', targetWord: 'CAPE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cape.mp3', options: ['CAP', 'CAPE'] },
  { id: 's11-m18', category: 'CONTRAST', prompt: 'Short Vowel or Magic E?', targetWord: 'KIT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/kit.mp3', options: ['KIT', 'KITE'] },
  { id: 's11-m19', category: 'CONTRAST', prompt: 'Short Vowel or Magic E?', targetWord: 'HOPE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hope.mp3', options: ['HOP', 'HOPE'] },
  { id: 's11-m20', category: 'CONTRAST', prompt: 'Short Vowel or Magic E?', targetWord: 'TUBE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/tube.mp3', options: ['TUB', 'TUBE'] },
];

interface Stage11QuizRunnerProps {
  title: string;
  badge: string;
  questions: Stage11QuizQuestion[];
  onWeakWord: (word: string) => void;
  onComplete: (weakWords: string[]) => void;
  onBack: () => void;
}

const Stage11QuizRunner: React.FC<Stage11QuizRunnerProps> = ({
  title,
  badge,
  questions,
  onWeakWord,
  onComplete,
  onBack,
}) => {
  const [idx, setIdx] = useState(0);
  const [wrongOption, setWrongOption] = useState<string | null>(null);
  const [solved, setSolved] = useState(false);
  const [weakWords, setWeakWords] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const q = questions[idx];
  const progressPct = useMemo(
    () => Math.round(((idx + (solved ? 1 : 0)) / questions.length) * 100),
    [idx, solved, questions.length]
  );

  const playCurrentWord = () => {
    audioEngine.speakWordAsset(q.audioUrl, q.targetWord);
  };

  const handleSelect = (opt: string) => {
    if (solved) return;
    if (opt === q.targetWord) {
      setWrongOption(null);
      setSolved(true);
      audioEngine.playSfx('correct');
      setTimeout(() => {
        if (idx + 1 < questions.length) {
          setIdx((n) => n + 1);
          setSolved(false);
        } else {
          setFinished(true);
        }
      }, 850);
    } else {
      setWrongOption(opt);
      audioEngine.playSfx('tryAgain');
      onWeakWord(q.targetWord);
      setWeakWords((prev) =>
        prev.includes(q.targetWord) ? prev : [...prev, q.targetWord]
      );
      setTimeout(() => setWrongOption(null), 500);
    }
  };

  if (finished) {
    return (
      <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-sm p-8 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <Trophy className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-3xl font-extrabold text-slate-900">
            {title} Complete!
          </h2>
          <p className="text-slate-600 font-bold">
            You completed all {questions.length} questions!
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => {
              setIdx(0);
              setSolved(false);
              setFinished(false);
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 text-slate-800 font-extrabold hover:bg-slate-200 transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Practise Again</span>
          </button>
          <button
            type="button"
            onClick={() => onComplete(weakWords)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md transition"
          >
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
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-violet-100 text-violet-800 font-extrabold text-xs uppercase tracking-wider">
          {badge} · {idx + 1} / {questions.length}
        </span>
      </div>

      <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-violet-500 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{q.category === 'CONTRAST' ? 'Short Vowel vs Magic E' : q.category}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            {q.prompt}
          </h2>
        </div>

        <button
          type="button"
          onClick={playCurrentWord}
          className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-sky-600 text-white font-extrabold text-lg hover:bg-sky-700 shadow-md transition"
        >
          <Volume2 className="w-6 h-6" />
          <span>Play Word</span>
        </button>

        <div
          className={`grid gap-3 ${
            q.options.length === 2 ? 'grid-cols-2 max-w-md mx-auto' : 'grid-cols-2'
          }`}
        >
          {q.options.map((opt) => {
            const isCorrect = solved && opt === q.targetWord;
            const isWrong = wrongOption === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelect(opt)}
                className={`relative py-5 px-4 rounded-3xl border-4 font-display text-2xl sm:text-3xl font-extrabold transition-all ${
                  isCorrect
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105 shadow-md'
                    : isWrong
                      ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-violet-400 hover:bg-violet-50/40'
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

export const Stage11ContrastChallenge: React.FC<{
  onWeakWord: (word: string) => void;
  onComplete: (weakWords: string[]) => void;
  onBack: () => void;
}> = (props) => (
  <Stage11QuizRunner
    title="Magic E Contrast Challenge"
    badge="Stage 11 · Level 18"
    questions={STAGE11_CONTRAST_QUESTIONS}
    {...props}
  />
);

export const Stage11MagicERevision: React.FC<{
  onWeakWord: (word: string) => void;
  onComplete: (weakWords: string[]) => void;
  onBack: () => void;
}> = (props) => (
  <Stage11QuizRunner
    title="Magic E Revision"
    badge="Stage 11 · Level 20"
    questions={STAGE11_REVISION_QUESTIONS}
    {...props}
  />
);

export const Stage11MasteryAssessment: React.FC<{
  onWeakWord: (word: string) => void;
  onComplete: (weakWords: string[]) => void;
  onBack: () => void;
}> = (props) => (
  <Stage11QuizRunner
    title="Stage 11 Mastery"
    badge="Stage 11 · Level 21"
    questions={STAGE11_MASTERY_QUESTIONS}
    {...props}
  />
);
