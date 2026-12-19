import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import { STAGE9_ALL_WORDS } from './stage9WordGroups';

interface Stage9LevelProps {
  onWeakWord?: (word: string) => void;
  onComplete: (words: string[]) => void;
  onBack: () => void;
}

/**
 * Level 16 – Vowel Team Revision (AI, EE, IGH, OA, OO Long, OO Short)
 */
export const Stage9VowelTeamRevision: React.FC<Stage9LevelProps> = ({ onComplete, onBack }) => {
  const cards = useMemo(
    () => [
      { id: 'ai', label: 'AI', sound: '/eɪ/', badge: 'Long A', color: 'bg-sky-50 border-sky-200 text-sky-900', word: 'rain', audio: 'ai' },
      { id: 'ee', label: 'EE', sound: '/iː/', badge: 'Long E', color: 'bg-emerald-50 border-emerald-200 text-emerald-900', word: 'feet', audio: 'ee' },
      { id: 'igh', label: 'IGH', sound: '/aɪ/', badge: 'Long I', color: 'bg-violet-50 border-violet-200 text-violet-900', word: 'night', audio: 'igh' },
      { id: 'oa', label: 'OA', sound: '/əʊ/', badge: 'Long O', color: 'bg-amber-50 border-amber-200 text-amber-900', word: 'boat', audio: 'oa' },
      { id: 'oo-long', label: 'OO', sound: '/uː/', badge: 'OO Long', color: 'bg-indigo-50 border-indigo-200 text-indigo-900', word: 'moon', audio: 'oo-long' },
      { id: 'oo-short', label: 'OO', sound: '/ʊ/', badge: 'OO Short', color: 'bg-rose-50 border-rose-200 text-rose-900', word: 'book', audio: 'oo-short' },
    ],
    []
  );
  const [seen, setSeen] = useState<string[]>([]);

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-3.5 py-1 rounded-full bg-teal-50 text-teal-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 9 · Level 16 of 19 · Vowel Team Revision
        </span>
        <span className="text-xs font-extrabold text-slate-500">{seen.length} / {cards.length} Checked</span>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => (
          <div key={c.id} className={`rounded-3xl border-2 p-5 space-y-3 ${c.color}`}>
            <div className="flex items-center justify-between">
              <span className="text-3xl font-black">{c.label}</span>
              <span className="px-2.5 py-1 rounded-full bg-white/80 text-[11px] font-extrabold uppercase">
                {c.badge}
              </span>
            </div>
            <div className="text-sm font-extrabold">{c.sound}</div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  audioEngine.speakPhoneme(c.audio, false);
                  setSeen((prev) => (prev.includes(c.id) ? prev : [...prev, c.id]));
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-amber-400 text-slate-900 font-black text-xs"
              >
                <Volume2 className="w-4 h-4" />
                <span>Sound</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  audioEngine.speakWord(c.word, false);
                  setSeen((prev) => (prev.includes(c.id) ? prev : [...prev, c.id]));
                }}
                className="flex-1 py-2 rounded-xl bg-white text-slate-900 font-black text-xs uppercase"
              >
                {c.word}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => onComplete(['rain', 'feet', 'night', 'boat', 'moon', 'book'])}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black shadow-md"
        >
          <span>Continue to Level 17: Long vs Short OO</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export const STAGE9_OO_COMPARISON_WORDS: { word: string; category: 'Long OO' | 'Short OO' }[] = [
  { word: 'moon', category: 'Long OO' },
  { word: 'book', category: 'Short OO' },
  { word: 'zoo', category: 'Long OO' },
  { word: 'look', category: 'Short OO' },
  { word: 'food', category: 'Long OO' },
  { word: 'good', category: 'Short OO' },
  { word: 'spoon', category: 'Long OO' },
  { word: 'wood', category: 'Short OO' },
  { word: 'broom', category: 'Long OO' },
  { word: 'foot', category: 'Short OO' },
  { word: 'roof', category: 'Long OO' },
  { word: 'cook', category: 'Short OO' },
];

/**
 * Level 17 – Long and Short OO Challenge (all 12 OO words)
 */
export const Stage9OOComparisonChallenge: React.FC<Stage9LevelProps> = ({
  onWeakWord,
  onComplete,
  onBack,
}) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const q = STAGE9_OO_COMPARISON_WORDS[idx];

  useEffect(() => {
    const t = setTimeout(() => audioEngine.speakWord(q.word, false), 180);
    return () => clearTimeout(t);
  }, [idx, q.word]);

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-3.5 py-1 rounded-full bg-teal-50 text-teal-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 9 · Level 17 of 19 · Long OO or Short OO? ({idx + 1}/12)
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
        <h2 className="text-2xl font-black text-slate-900">
          Listen to the word. Does it have Long OO or Short OO?
        </h2>

        <div className="inline-flex items-center justify-center px-8 py-4 rounded-3xl bg-teal-50 border-2 border-teal-200 font-display text-5xl font-black tracking-wide text-slate-900">
          {q.word.toUpperCase()}
        </div>

        <div>
          <button
            type="button"
            onClick={() => audioEngine.speakWord(q.word, false)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-black shadow-sm"
          >
            <Volume2 className="w-5 h-5" />
            <span>Play Word</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          {(['Long OO', 'Short OO'] as const).map((cat) => {
            const isSel = picked === cat;
            const isCorrect = isSel && feedback === 'correct';
            const isWrong = isSel && feedback === 'wrong';
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  if (feedback === 'correct') return;
                  setPicked(cat);
                  if (cat === q.category) {
                    setFeedback('correct');
                    audioEngine.playSfx('correct');
                    setTimeout(() => {
                      setPicked(null);
                      setFeedback('none');
                      if (idx + 1 < STAGE9_OO_COMPARISON_WORDS.length) {
                        setIdx((i) => i + 1);
                      } else {
                        onComplete(STAGE9_OO_COMPARISON_WORDS.map((w) => w.word));
                      }
                    }, 800);
                  } else {
                    setFeedback('wrong');
                    audioEngine.playSfx('tryAgain');
                    if (onWeakWord) onWeakWord(q.word);
                    setTimeout(() => {
                      setPicked(null);
                      setFeedback('none');
                    }, 600);
                  }
                }}
                className={`relative py-6 rounded-3xl border-4 font-display text-2xl font-black transition ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105'
                    : isWrong
                      ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                      : 'bg-slate-50 border-slate-200 hover:border-teal-300 text-slate-900'
                }`}
              >
                {isCorrect && <AnswerConfetti active={isCorrect} />}
                <div>{cat}</div>
                <div className="text-xs font-bold text-slate-500 mt-1">
                  {cat === 'Long OO' ? '/uː/ as in MOON' : '/ʊ/ as in BOOK'}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface QuizQ {
  id: string;
  skill: 'ai' | 'ee' | 'igh' | 'oa' | 'oo_long' | 'oo_short' | 'mixed';
  kind: 'word' | 'missing' | 'oo_type';
  prompt: string;
  word: string;
  pattern?: string;
  answer: string;
  options: string[];
}

export const STAGE9_MIXED_CHALLENGE_QUESTIONS: QuizQ[] = [
  { id: 'l18-1', skill: 'ai', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'rain', answer: 'RAIN', options: ['RAIN', 'TAIL', 'WAIT', 'SNAIL'] },
  { id: 'l18-2', skill: 'ai', kind: 'missing', prompt: 'Choose the missing vowel team:', word: 'paint', pattern: 'P_ NT', answer: 'AI', options: ['AI', 'EE', 'OA'] },
  { id: 'l18-3', skill: 'ee', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'green', answer: 'GREEN', options: ['FEET', 'TREE', 'GREEN', 'SLEEP'] },
  { id: 'l18-4', skill: 'ee', kind: 'missing', prompt: 'Choose the missing vowel team:', word: 'sleep', pattern: 'SL_P', answer: 'EE', options: ['EE', 'OA', 'IGH'] },
  { id: 'l18-5', skill: 'igh', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'night', answer: 'NIGHT', options: ['HIGH', 'NIGHT', 'LIGHT', 'RIGHT'] },
  { id: 'l18-6', skill: 'igh', kind: 'missing', prompt: 'Choose the missing vowel team:', word: 'light', pattern: 'L_T', answer: 'IGH', options: ['IGH', 'OA', 'UR'] },
  { id: 'l18-7', skill: 'oa', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'toast', answer: 'TOAST', options: ['BOAT', 'COAT', 'GOAT', 'TOAST'] },
  { id: 'l18-8', skill: 'oa', kind: 'missing', prompt: 'Choose the missing vowel team:', word: 'soap', pattern: 'S_P', answer: 'OA', options: ['OA', 'IGH', 'URE'] },
  { id: 'l18-9', skill: 'oo_long', kind: 'oo_type', prompt: 'Does SPOON have Long OO or Short OO?', word: 'spoon', answer: 'Long OO', options: ['Long OO', 'Short OO'] },
  { id: 'l18-10', skill: 'oo_short', kind: 'oo_type', prompt: 'Does GOOD have Long OO or Short OO?', word: 'good', answer: 'Short OO', options: ['Long OO', 'Short OO'] },
];

export const STAGE9_MASTERY_QUESTIONS: QuizQ[] = [
  // 2 AI
  { id: 'm1', skill: 'ai', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'snail', answer: 'SNAIL', options: ['RAIN', 'TAIL', 'WAIT', 'SNAIL'] },
  { id: 'm2', skill: 'ai', kind: 'missing', prompt: 'Choose the missing vowel team:', word: 'tail', pattern: 'T_IL', answer: 'AI', options: ['AI', 'OA', 'IGH'] },
  // 2 EE
  { id: 'm3', skill: 'ee', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'seem', answer: 'SEEM', options: ['SEE', 'FEET', 'TREE', 'SEEM'] },
  { id: 'm4', skill: 'ee', kind: 'missing', prompt: 'Choose the missing vowel team:', word: 'feet', pattern: 'F_T', answer: 'EE', options: ['EE', 'AI', 'IGH'] },
  // 2 IGH
  { id: 'm5', skill: 'igh', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'sigh', answer: 'SIGH', options: ['HIGH', 'SIGH', 'NIGHT', 'FIGHT'] },
  { id: 'm6', skill: 'igh', kind: 'missing', prompt: 'Choose the missing vowel team:', word: 'right', pattern: 'R_T', answer: 'IGH', options: ['IGH', 'AI', 'UR'] },
  // 2 OA
  { id: 'm7', skill: 'oa', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'road', answer: 'ROAD', options: ['BOAT', 'SOAP', 'COAT', 'ROAD'] },
  { id: 'm8', skill: 'oa', kind: 'missing', prompt: 'Choose the missing vowel team:', word: 'goat', pattern: 'G_T', answer: 'OA', options: ['OA', 'IGH', 'URE'] },
  // 3 OO Long
  { id: 'm9', skill: 'oo_long', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'moon', answer: 'MOON', options: ['MOON', 'ZOO', 'FOOD', 'BOOK'] },
  { id: 'm10', skill: 'oo_long', kind: 'oo_type', prompt: 'Does BROOM have Long OO or Short OO?', word: 'broom', answer: 'Long OO', options: ['Long OO', 'Short OO'] },
  { id: 'm11', skill: 'oo_long', kind: 'missing', prompt: 'Choose the missing vowel team:', word: 'roof', pattern: 'R_F', answer: 'OO', options: ['OO', 'IGH', 'OA'] },
  // 3 OO Short
  { id: 'm12', skill: 'oo_short', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'wood', answer: 'WOOD', options: ['BOOK', 'LOOK', 'WOOD', 'MOON'] },
  { id: 'm13', skill: 'oo_short', kind: 'oo_type', prompt: 'Does COOK have Long OO or Short OO?', word: 'cook', answer: 'Short OO', options: ['Long OO', 'Short OO'] },
  { id: 'm14', skill: 'oo_short', kind: 'missing', prompt: 'Choose the missing vowel team:', word: 'foot', pattern: 'F_T', answer: 'OO', options: ['OO', 'IGH', 'AI'] },
  // 1 Mixed
  { id: 'm15', skill: 'mixed', kind: 'word', prompt: 'Final check! Listen and tap the word:', word: 'spoon', answer: 'SPOON', options: ['SPOON', 'BROOM', 'TOAST', 'GREEN'] },
];

const Stage9QuizRunner: React.FC<{
  levelNumber: number;
  title: string;
  questions: QuizQ[];
  showCompletionScreen?: boolean;
  onWeakWord?: (word: string) => void;
  onComplete: (words: string[]) => void;
  onBack: () => void;
}> = ({ levelNumber, title, questions, showCompletionScreen = false, onWeakWord, onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [firstTryCount, setFirstTryCount] = useState(0);
  const [hadWrong, setHadWrong] = useState(false);
  const [finished, setFinished] = useState(false);

  const q = questions[idx];

  useEffect(() => {
    if (finished || !q) return;
    const t = setTimeout(() => audioEngine.speakWord(q.word, false), 200);
    return () => clearTimeout(t);
  }, [idx, finished, q]);

  if (finished) {
    const pct = Math.round((firstTryCount / questions.length) * 100);
    return (
      <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-lg p-8 text-center space-y-5">
        <div className="mx-auto w-20 h-20 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
          <Trophy className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-black text-slate-900">Vowel Teams 1 Mastered!</h2>
        <p className="text-base font-semibold text-slate-600">
          You completed all {questions.length} questions across AI, EE, IGH, OA, Long OO and Short OO!
          First-try accuracy: <span className="font-black text-emerald-700">{pct}%</span> · {STAGE9_ALL_WORDS.length} Stage 9 words unlocked!
        </p>
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => onComplete(STAGE9_ALL_WORDS.map((w) => w.word))}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black shadow-md"
          >
            <span>Back to Roadmap</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>

        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-50 text-teal-800 font-extrabold text-xs uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Stage 9 · Level {levelNumber} of 19 · {title} ({idx + 1}/{questions.length})</span>
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
        <h2 className="text-2xl font-black text-slate-900">{q.prompt}</h2>

        {q.kind === 'missing' && q.pattern && (
          <div className="inline-flex items-center justify-center px-8 py-4 rounded-3xl bg-teal-50 border-2 border-teal-200 font-display text-5xl font-black tracking-widest text-slate-900">
            {q.pattern}
          </div>
        )}

        <div>
          <button
            type="button"
            onClick={() => audioEngine.speakWord(q.word, false)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-black shadow-sm"
          >
            <Volume2 className="w-5 h-5" />
            <span>Play Word</span>
          </button>
        </div>

        <div className={`grid gap-4 max-w-lg mx-auto ${q.options.length === 4 || q.options.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
          {q.options.map((opt) => {
            const isSel = picked === opt;
            const isCorrect = isSel && feedback === 'correct';
            const isWrong = isSel && feedback === 'wrong';
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  if (feedback === 'correct') return;
                  setPicked(opt);
                  if (opt === q.answer) {
                    setFeedback('correct');
                    audioEngine.playSfx('correct');
                    if (!hadWrong) setFirstTryCount((c) => c + 1);
                    setTimeout(() => {
                      setPicked(null);
                      setFeedback('none');
                      setHadWrong(false);
                      if (idx + 1 < questions.length) {
                        setIdx((i) => i + 1);
                      } else if (showCompletionScreen) {
                        setFinished(true);
                      } else {
                        onComplete(questions.map((x) => x.word));
                      }
                    }, 800);
                  } else {
                    setFeedback('wrong');
                    setHadWrong(true);
                    audioEngine.playSfx('tryAgain');
                    if (onWeakWord) onWeakWord(q.word);
                    setTimeout(() => {
                      setPicked(null);
                      setFeedback('none');
                    }, 600);
                  }
                }}
                className={`relative py-5 rounded-3xl border-4 font-display text-2xl sm:text-3xl font-extrabold transition-all ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105'
                    : isWrong
                      ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                      : 'bg-slate-50 border-slate-200 hover:border-teal-300 text-slate-900'
                }`}
              >
                {isCorrect && <AnswerConfetti active={isCorrect} />}
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const Stage9MixedChallenge: React.FC<Stage9LevelProps> = (props) => (
  <Stage9QuizRunner
    levelNumber={18}
    title="Reading & Listening Challenge"
    questions={STAGE9_MIXED_CHALLENGE_QUESTIONS}
    {...props}
  />
);

export const Stage9MasteryAssessment: React.FC<Stage9LevelProps> = (props) => (
  <Stage9QuizRunner
    levelNumber={19}
    title="Stage 9 Mastery"
    questions={STAGE9_MASTERY_QUESTIONS}
    showCompletionScreen
    {...props}
  />
);
