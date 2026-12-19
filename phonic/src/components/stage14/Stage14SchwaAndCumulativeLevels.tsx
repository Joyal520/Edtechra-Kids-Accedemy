import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import { STAGE14_SCHWA_WORDS } from './stage14Config';

export const Stage14DiscoverSchwa: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const core = STAGE14_SCHWA_WORDS.slice(0, 3); // ABOUT, ANIMAL, PENCIL
  const [selected, setSelected] = useState(core[0]);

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
          Stage 14 · Level 23 of 30
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>The Schwa Sound /ə/</span>
        </div>
        <h1 className="font-display text-3xl font-extrabold text-slate-900">
          Discover the Schwa
        </h1>
        <p className="text-slate-600 font-bold max-w-xl mx-auto text-sm sm:text-base">
          Sometimes a vowel makes a very soft, unstressed sound called the schwa. Different vowel letters can represent this soft sound!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {core.map((item) => {
            const active = selected.word === item.word;
            return (
              <button
                key={item.word}
                type="button"
                onClick={() => {
                  setSelected(item);
                  audioEngine.speakWordAsset(item.audioUrl, item.word);
                }}
                className={`rounded-2xl border-2 p-4 transition ${
                  active
                    ? 'border-indigo-500 bg-indigo-50 shadow-md scale-[1.03]'
                    : 'border-slate-200 bg-white hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center justify-center gap-1 font-display text-xl font-extrabold">
                  {item.syllables.map((s, sIdx) => (
                    <span
                      key={sIdx}
                      className={`px-2 py-0.5 rounded-lg ${
                        sIdx === item.unstressedIndex
                          ? 'bg-amber-200 text-amber-950'
                          : 'bg-slate-100 text-slate-800'
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="text-xs font-extrabold text-indigo-700 mt-2">
                  Weak vowel: {item.weakVowel}
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-sm font-bold text-amber-950">
          {selected.note}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md"
          >
            <span>Hear the Hidden Vowel</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const Stage14HearHiddenVowel: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const words = STAGE14_SCHWA_WORDS.slice(0, 5); // ABOUT, ANIMAL, PENCIL, SOFA, BANANA
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrongIdx, setWrongIdx] = useState<number | null>(null);
  const current = words[idx];

  const handleTapSyl = (sIdx: number) => {
    if (solved) return;
    if (sIdx === current.unstressedIndex) {
      setSolved(true);
      setWrongIdx(null);
      audioEngine.playSfx('correct');
      setTimeout(() => {
        if (idx + 1 < words.length) {
          setIdx((n) => n + 1);
          setSolved(false);
        } else {
          onComplete();
        }
      }, 900);
    } else {
      setWrongIdx(sIdx);
      audioEngine.playSfx('tryAgain');
      setTimeout(() => setWrongIdx(null), 500);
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
          Stage 14 · Level 24 · {idx + 1} / {words.length}
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          Tap the Unstressed Syllable with the Soft Vowel in {current.word}
        </h2>

        <button
          type="button"
          onClick={() => audioEngine.speakWordAsset(current.audioUrl, current.word)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-sky-600 text-white font-extrabold hover:bg-sky-700 shadow-md"
        >
          <Volume2 className="w-5 h-5" />
          <span>Play {current.word}</span>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {current.syllables.map((syl, sIdx) => {
            const isCorrect = solved && sIdx === current.unstressedIndex;
            const isWrong = wrongIdx === sIdx;
            return (
              <button
                key={sIdx}
                type="button"
                onClick={() => handleTapSyl(sIdx)}
                className={`relative px-6 py-4 rounded-3xl border-4 font-display text-3xl font-extrabold transition ${
                  isCorrect
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105'
                    : isWrong
                      ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-400'
                }`}
              >
                <AnswerConfetti active={isCorrect} />
                {syl}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export interface Stage14QuizQuestion {
  id: string;
  section: string;
  prompt: string;
  target: string;
  audioUrl?: string;
  word?: string;
  options: string[];
}

export const STAGE14_SCHWA_QUESTIONS: Stage14QuizQuestion[] = [
  { id: 's14-sw1', section: 'Schwa', prompt: 'Which letter makes the soft schwa in ABOUT?', target: 'A', word: 'ABOUT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/about.mp3', options: ['A', 'O', 'U', 'E'] },
  { id: 's14-sw2', section: 'Schwa', prompt: 'Which syllable is unstressed in PENCIL?', target: 'CIL', word: 'PENCIL', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/pencil.mp3', options: ['PEN', 'CIL'] },
  { id: 's14-sw3', section: 'Schwa', prompt: 'Which letter makes the soft schwa at the end of SOFA?', target: 'A', word: 'SOFA', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sofa.mp3', options: ['O', 'A', 'E', 'I'] },
  { id: 's14-sw4', section: 'Schwa', prompt: 'Which syllable is unstressed in SUPPORT?', target: 'SUP', word: 'SUPPORT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/support.mp3', options: ['SUP', 'PORT'] },
  { id: 's14-sw5', section: 'Schwa', prompt: 'Which syllable is unstressed in TODAY?', target: 'TO', word: 'TODAY', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/today.mp3', options: ['TO', 'DAY'] },
];

export const STAGE14_WORD_BUILDING_QUESTIONS: Stage14QuizQuestion[] = [
  { id: 's14-wb1', section: 'Word Building', prompt: 'UN + HAPPY = ?', target: 'UNHAPPY', word: 'UNHAPPY', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/unhappy.mp3', options: ['UNHAPPY', 'REHAPPY', 'DISHAPPY', 'HAPPYUN'] },
  { id: 's14-wb2', section: 'Word Building', prompt: 'HELP + FUL = ?', target: 'HELPFUL', word: 'HELPFUL', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/helpful.mp3', options: ['HELPFUL', 'HELPLESS', 'HELPING', 'HELPNESS'] },
  { id: 's14-wb3', section: 'Word Building', prompt: 'CARE + LESS = ?', target: 'CARELESS', word: 'CARELESS', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/careless.mp3', options: ['CARELESS', 'CAREFUL', 'CARING', 'CAREMENT'] },
  { id: 's14-wb4', section: 'Word Building', prompt: 'HOP + ING = ?', target: 'HOPPING', word: 'HOPPING', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hopping.mp3', options: ['HOPPING', 'HOPING', 'HOPPENG', 'HOPED'] },
  { id: 's14-wb5', section: 'Word Building', prompt: 'HOPE + ING = ?', target: 'HOPING', word: 'HOPING', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hoping.mp3', options: ['HOPING', 'HOPPING', 'HOPEING', 'HOPELESS'] },
  { id: 's14-wb6', section: 'Word Building', prompt: 'HAPPY + ER = ?', target: 'HAPPIER', word: 'HAPPIER', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/happier.mp3', options: ['HAPPIER', 'HAPPYER', 'HAPPER', 'UNHAPPY'] },
];

export const STAGE14_DETECTIVE_CHALLENGE_QUESTIONS: Stage14QuizQuestion[] = [
  { id: 's14-dc1', section: 'Syllables', prompt: 'How many syllables in ELEPHANT?', target: '3', word: 'ELEPHANT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/elephant.mp3', options: ['1', '2', '3'] },
  { id: 's14-dc2', section: 'Compound Words', prompt: 'Which is a compound word?', target: 'TOOTHBRUSH', word: 'TOOTHBRUSH', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/toothbrush.mp3', options: ['TOOTHBRUSH', 'UNHAPPY', 'HOPPING', 'BANANA'] },
  { id: 's14-dc3', section: 'Prefixes', prompt: 'RE + PLAY means:', target: 'Play again', word: 'REPLAY', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/replay.mp3', options: ['Play again', 'Not play', 'Play wrongly', 'Before play'] },
  { id: 's14-dc4', section: 'Suffixes', prompt: 'KIND + NESS = ?', target: 'KINDNESS', word: 'KINDNESS', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/kindness.mp3', options: ['KINDNESS', 'KINDLY', 'UNKIND', 'KINDER'] },
  { id: 's14-dc5', section: 'Spelling Rules', prompt: 'MAKE + ING = ?', target: 'MAKING', word: 'MAKING', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/making.mp3', options: ['MAKING', 'MAKEING', 'MAKKING', 'MAKES'] },
  { id: 's14-dc6', section: 'Schwa', prompt: 'Which word has a soft schwa at the start?', target: 'ABOUT', word: 'ABOUT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/about.mp3', options: ['ABOUT', 'CAT', 'DOG', 'SUN'] },
];

export const STAGE14_MASTERY_QUESTIONS: Stage14QuizQuestion[] = [
  { id: 's14-m1', section: 'Syllables', prompt: 'Which splits UNDERGROUND correctly?', target: 'UN-DER-GROUND', word: 'UNDERGROUND', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/underground.mp3', options: ['UN-DER-GROUND', 'UNDER-GRO-UND', 'U-NDER-GROUND'] },
  { id: 's14-m2', section: 'Compound Words', prompt: 'STAR + FISH = ?', target: 'STARFISH', word: 'STARFISH', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/starfish.mp3', options: ['STARFISH', 'FISHSTAR', 'STARING', 'RESTAR'] },
  { id: 's14-m3', section: 'Prefixes', prompt: 'Which prefix means "wrongly"?', target: 'MIS-', options: ['MIS-', 'PRE-', 'RE-', 'UN-'] },
  { id: 's14-m4', section: 'Prefixes', prompt: 'Which prefix means "before"?', target: 'PRE-', options: ['PRE-', 'DIS-', 'UN-', 'MIS-'] },
  { id: 's14-m5', section: 'Suffixes', prompt: 'Which suffix means "without"?', target: '-LESS', options: ['-LESS', '-FUL', '-NESS', '-ING'] },
  { id: 's14-m6', section: 'Suffixes', prompt: 'ENJOY + MENT = ?', target: 'ENJOYMENT', word: 'ENJOYMENT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/enjoyment.mp3', options: ['ENJOYMENT', 'ENJOYNESS', 'ENJOYFUL', 'ENJOYING'] },
  { id: 's14-m7', section: 'Spelling Rules', prompt: 'BIG + ER = ?', target: 'BIGGER', word: 'BIGGER', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bigger.mp3', options: ['BIGGER', 'BIGER', 'BIGGEST', 'BIGLY'] },
  { id: 's14-m8', section: 'Spelling Rules', prompt: 'BABY + ES = ?', target: 'BABIES', word: 'BABIES', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/babies.mp3', options: ['BABIES', 'BABYS', 'BABYING', 'BABES'] },
  { id: 's14-m9', section: 'Spelling Rules', prompt: 'PLAY + ING = ?', target: 'PLAYING', word: 'PLAYING', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/playing.mp3', options: ['PLAYING', 'PLAIING', 'PLAING', 'PLAYED'] },
  { id: 's14-m10', section: 'Schwa', prompt: 'In TEACHER, which part has the soft schwa in British English?', target: 'CHER', word: 'TEACHER', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/teacher.mp3', options: ['TEA', 'CHER'] },
];

const Stage14QuizRunner: React.FC<{
  title: string;
  badge: string;
  questions: Stage14QuizQuestion[];
  onWeakWord: (word: string) => void;
  onComplete: (weakWords: string[]) => void;
  onBack: () => void;
}> = ({ title, badge, questions, onWeakWord, onComplete, onBack }) => {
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

  const handleSelect = (opt: string) => {
    if (solved) return;
    if (opt === q.target) {
      setWrongOption(null);
      setSolved(true);
      audioEngine.playSfx('correct');
      if (q.audioUrl && q.word) {
        audioEngine.speakWordAsset(q.audioUrl, q.word);
      }
      setTimeout(() => {
        if (idx + 1 < questions.length) {
          setIdx((n) => n + 1);
          setSolved(false);
        } else {
          setFinished(true);
        }
      }, 900);
    } else {
      setWrongOption(opt);
      audioEngine.playSfx('tryAgain');
      if (q.word) {
        onWeakWord(q.word);
        setWeakWords((prev) => (prev.includes(q.word!) ? prev : [...prev, q.word!]));
      }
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
        <span className="px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-800 font-extrabold text-xs uppercase tracking-wider">
          {badge} · {idx + 1} / {questions.length}
        </span>
      </div>

      <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-indigo-500 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <div className="space-y-1">
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 font-extrabold text-xs">
            {q.section}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            {q.prompt}
          </h2>
        </div>

        {q.audioUrl && q.word && (
          <button
            type="button"
            onClick={() => audioEngine.speakWordAsset(q.audioUrl!, q.word!)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-sky-600 text-white font-extrabold hover:bg-sky-700 shadow-md transition"
          >
            <Volume2 className="w-5 h-5" />
            <span>Play {q.word}</span>
          </button>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {q.options.map((opt) => {
            const isCorrect = solved && opt === q.target;
            const isWrong = wrongOption === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelect(opt)}
                className={`relative py-4 px-4 rounded-3xl border-4 font-display text-xl sm:text-2xl font-extrabold transition-all ${
                  isCorrect
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105 shadow-md'
                    : isWrong
                      ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40'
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

export const Stage14SchwaDetectives: React.FC<{
  onWeakWord: (word: string) => void;
  onComplete: (weakWords: string[]) => void;
  onBack: () => void;
}> = (p) => (
  <Stage14QuizRunner
    title="Schwa Detectives"
    badge="Stage 14 · Level 25"
    questions={STAGE14_SCHWA_QUESTIONS}
    {...p}
  />
);

export const Stage14WordBuildingChallenge: React.FC<{
  onWeakWord: (word: string) => void;
  onComplete: (weakWords: string[]) => void;
  onBack: () => void;
}> = (p) => (
  <Stage14QuizRunner
    title="Word Building Challenge"
    badge="Stage 14 · Level 26"
    questions={STAGE14_WORD_BUILDING_QUESTIONS}
    {...p}
  />
);

export const Stage14WordStructureRevision: React.FC<{
  onComplete: () => void;
  onBack: () => void;
}> = ({ onComplete, onBack }) => {
  const summaries = [
    { title: 'Syllables', body: 'Spoken word beats: RAB-BIT (2), UN-DER-GROUND (3).', word: 'RABBIT', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/rabbit.mp3' },
    { title: 'Compound Words', body: 'Two words join: SUN + SET = SUNSET, RAIN + BOW = RAINBOW.', word: 'RAINBOW', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/rainbow.mp3' },
    { title: 'Prefixes', body: 'UN- (not), RE- (again), DIS- (opposite), MIS- (wrongly), PRE- (before).', word: 'UNHAPPY', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/unhappy.mp3' },
    { title: 'Suffixes', body: '-S, -ES, -ING, -ED, -ER, -EST, -FUL, -LESS, -LY, -MENT, -NESS.', word: 'KINDNESS', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/kindness.mp3' },
    { title: 'Double Consonant', body: 'HOP + ING → HOPPING, RUN + ING → RUNNING.', word: 'HOPPING', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hopping.mp3' },
    { title: 'Drop Silent E', body: 'HOPE + ING → HOPING, MAKE + ING → MAKING.', word: 'HOPING', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hoping.mp3' },
    { title: 'Change Y to I', body: 'HAPPY + ER → HAPPIER (but PLAY + ING → PLAYING).', word: 'HAPPIER', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/happier.mp3' },
    { title: 'The Schwa', body: 'Soft unstressed vowel in ABOUT, ANIMAL, PENCIL.', word: 'ABOUT', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/about.mp3' },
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
          Stage 14 · Level 28 of 30
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="font-display text-3xl font-extrabold text-slate-900">
            Word Structure Revision
          </h1>
          <p className="text-sm font-bold text-slate-600">
            Tap any card to review and hear an example before the final challenges!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {summaries.map((s) => (
            <button
              key={s.title}
              type="button"
              onClick={() => audioEngine.speakWordAsset(s.url, s.word)}
              className="rounded-2xl border-2 border-slate-200 bg-slate-50/70 hover:border-indigo-400 p-4 text-left transition"
            >
              <div className="font-display text-lg font-extrabold text-indigo-900 flex items-center justify-between">
                <span>{s.title}</span>
                <Volume2 className="w-4 h-4 text-indigo-600" />
              </div>
              <p className="text-xs font-bold text-slate-600 mt-1">{s.body}</p>
            </button>
          ))}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md"
          >
            <span>Start Word Detective Challenge</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const Stage14WordDetectiveChallenge: React.FC<{
  onWeakWord: (word: string) => void;
  onComplete: (weakWords: string[]) => void;
  onBack: () => void;
}> = (p) => (
  <Stage14QuizRunner
    title="Word Detective Challenge"
    badge="Stage 14 · Level 29"
    questions={STAGE14_DETECTIVE_CHALLENGE_QUESTIONS}
    {...p}
  />
);

export const Stage14MasteryAssessment: React.FC<{
  onWeakWord: (word: string) => void;
  onComplete: (weakWords: string[]) => void;
  onBack: () => void;
}> = (p) => (
  <Stage14QuizRunner
    title="Stage 14 Mastery"
    badge="Stage 14 · Level 30"
    questions={STAGE14_MASTERY_QUESTIONS}
    {...p}
  />
);
