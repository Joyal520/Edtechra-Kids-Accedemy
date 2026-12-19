import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import { STAGE12_SAME_SPELLING_COMPARISONS } from './stage12Config';

export interface Stage12QuizQuestion {
  id: string;
  soundGroup: string;
  prompt: string;
  targetWord: string;
  audioUrl: string;
  options: [string, string, string, string];
}

export const STAGE12_REVISION_QUESTIONS: Stage12QuizQuestion[] = [
  { id: 's12-r1', soundGroup: '/ai/', prompt: 'Tap the /ai/ word you hear', targetWord: 'EIGHT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/eight.mp3', options: ['EIGHT', 'THEY', 'BREAK', 'RAIN'] },
  { id: 's12-r2', soundGroup: '/ee/', prompt: 'Tap the /ee/ word you hear', targetWord: 'FIELD', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/field.mp3', options: ['FIELD', 'FEET', 'KEY', 'EAT'] },
  { id: 's12-r3', soundGroup: '/igh/', prompt: 'Tap the /igh/ word you hear', targetWord: 'PIE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/pie.mp3', options: ['PIE', 'MY', 'BIKE', 'FIND'] },
  { id: 's12-r4', soundGroup: '/oa/', prompt: 'Tap the /oa/ word you hear', targetWord: 'SNOW', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/snow.mp3', options: ['SNOW', 'BOAT', 'TOE', 'HOME'] },
  { id: 's12-r5', soundGroup: 'Long /oo/', prompt: 'Tap the /oo/ word you hear', targetWord: 'SOUP', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/soup.mp3', options: ['SOUP', 'MOON', 'BLUE', 'NEW'] },
  { id: 's12-r6', soundGroup: '/ow/', prompt: 'Tap the /ow/ word you hear', targetWord: 'OUT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/out.mp3', options: ['OUT', 'COW', 'SNOW', 'BOAT'] },
  { id: 's12-r7', soundGroup: '/or/', prompt: 'Tap the /or/ word you hear', targetWord: 'HAUL', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/haul.mp3', options: ['HAUL', 'FORK', 'DOOR', 'FOUR'] },
  { id: 's12-r8', soundGroup: '/ur/', prompt: 'Tap the /ur/ word you hear', targetWord: 'LEARN', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/learn.mp3', options: ['LEARN', 'TURN', 'GIRL', 'WORD'] },
  { id: 's12-r9', soundGroup: '/air/', prompt: 'Tap the /air/ word you hear', targetWord: 'BEAR', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bear.mp3', options: ['BEAR', 'HAIR', 'CARE', 'THERE'] },
  { id: 's12-r10', soundGroup: '/ear/', prompt: 'Tap the /ear/ word you hear', targetWord: 'DEER', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/deer.mp3', options: ['DEER', 'HEAR', 'HERE', 'BEAR'] },
  { id: 's12-r11', soundGroup: '/oi/', prompt: 'Tap the /oi/ word you hear', targetWord: 'BOY', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/boy.mp3', options: ['BOY', 'COIN', 'TOY', 'SOIL'] },
];

export const STAGE12_MASTERY_QUESTIONS: Stage12QuizQuestion[] = [
  { id: 's12-m1', soundGroup: '/ai/', prompt: 'Which word has the /ai/ sound?', targetWord: 'BREAK', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/break.mp3', options: ['BREAK', 'EAT', 'BREAD', 'FEET'] },
  { id: 's12-m2', soundGroup: '/ai/', prompt: 'Listen and tap the /ai/ word', targetWord: 'THEY', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/they.mp3', options: ['THEY', 'DAY', 'EIGHT', 'RAIN'] },
  { id: 's12-m3', soundGroup: '/ee/', prompt: 'Listen and tap the /ee/ word', targetWord: 'HAPPY', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/happy.mp3', options: ['HAPPY', 'MY', 'KEY', 'FIELD'] },
  { id: 's12-m4', soundGroup: '/igh/', prompt: 'Listen and tap the /igh/ word', targetWord: 'FIND', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/find.mp3', options: ['FIND', 'NIGHT', 'PIE', 'BIKE'] },
  { id: 's12-m5', soundGroup: '/oa/', prompt: 'Listen and tap the /oa/ word', targetWord: 'TOE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/toe.mp3', options: ['TOE', 'SNOW', 'NO', 'HOME'] },
  { id: 's12-m6', soundGroup: 'Long /oo/', prompt: 'Listen and tap the /oo/ word', targetWord: 'RUDE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/rude.mp3', options: ['RUDE', 'BLUE', 'SOUP', 'MOON'] },
  { id: 's12-m7', soundGroup: '/ow/', prompt: 'Which word has the /ow/ sound?', targetWord: 'COW', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cow.mp3', options: ['COW', 'SNOW', 'BOAT', 'TOE'] },
  { id: 's12-m8', soundGroup: '/or/', prompt: 'Listen and tap the /or/ word', targetWord: 'DOOR', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/door.mp3', options: ['DOOR', 'MORE', 'FOUR', 'SAW'] },
  { id: 's12-m9', soundGroup: '/ur/', prompt: 'Listen and tap the /ur/ word', targetWord: 'WORD', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/word.mp3', options: ['WORD', 'FORK', 'GIRL', 'HER'] },
  { id: 's12-m10', soundGroup: '/air/', prompt: 'Listen and tap the /air/ word', targetWord: 'THERE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/there.mp3', options: ['THERE', 'HERE', 'CARE', 'HAIR'] },
  { id: 's12-m11', soundGroup: '/ear/', prompt: 'Listen and tap the /ear/ word', targetWord: 'HERE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/here.mp3', options: ['HERE', 'THERE', 'HEAR', 'DEER'] },
  { id: 's12-m12', soundGroup: '/oi/', prompt: 'Listen and tap the /oi/ word', targetWord: 'COIN', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/coin.mp3', options: ['COIN', 'BOY', 'COW', 'OUT'] },
];

export const Stage12SpecialComparisonChallenge: React.FC = () => {
  const [selectedWord, setSelectedWord] = useState<string>('EAT');
  const active =
    STAGE12_SAME_SPELLING_COMPARISONS.find((c) => c.word === selectedWord) ??
    STAGE12_SAME_SPELLING_COMPARISONS[0];

  return (
    <div className="rounded-3xl bg-amber-50/80 border-2 border-amber-200 p-5 space-y-4">
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Special Spelling Comparison</span>
        </div>
        <h3 className="font-display text-xl font-extrabold text-slate-900">
          Same Spelling, Different Sounds!
        </h3>
        <p className="text-xs sm:text-sm font-bold text-slate-600">
          Tap any word below to hear how EA, OW, Y, or IE can make different sounds.
        </p>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
        {STAGE12_SAME_SPELLING_COMPARISONS.map((item) => {
          const isSelected = item.word === active.word;
          return (
            <button
              key={item.word}
              type="button"
              onClick={() => {
                setSelectedWord(item.word);
                audioEngine.speakWordAsset(item.audioUrl, item.word);
              }}
              className={`rounded-2xl border-2 p-2.5 text-center transition ${
                isSelected
                  ? 'border-amber-500 bg-white shadow-md scale-[1.03]'
                  : 'border-amber-200 bg-white/80 hover:border-amber-400'
              }`}
            >
              <div className="text-[10px] font-extrabold text-amber-700 uppercase">
                {item.spelling}
              </div>
              <div className="font-display text-base font-extrabold text-slate-900">
                {item.word}
              </div>
              <div className="text-[11px] font-bold text-slate-500">{item.soundLabel}</div>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-white border border-amber-200 p-3 text-center text-sm font-bold text-slate-700">
        {active.note}
      </div>
    </div>
  );
};

interface QuizProps {
  title: string;
  badge: string;
  questions: Stage12QuizQuestion[];
  showComparison?: boolean;
  onWeakWord: (word: string) => void;
  onComplete: (weakWords: string[]) => void;
  onBack: () => void;
}

const Stage12QuizRunner: React.FC<QuizProps> = ({
  title,
  badge,
  questions,
  showComparison,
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
        <span className="px-4 py-1.5 rounded-full bg-sky-100 text-sky-800 font-extrabold text-xs uppercase tracking-wider">
          {badge} · {idx + 1} / {questions.length}
        </span>
      </div>

      {showComparison && <Stage12SpecialComparisonChallenge />}

      <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-sky-500 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <div className="space-y-1">
          <span className="inline-block px-3 py-1 rounded-full bg-sky-50 text-sky-800 font-extrabold text-xs">
            Sound Group: {q.soundGroup}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            {q.prompt}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => audioEngine.speakWordAsset(q.audioUrl, q.targetWord)}
          className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-sky-600 text-white font-extrabold text-lg hover:bg-sky-700 shadow-md transition"
        >
          <Volume2 className="w-6 h-6" />
          <span>Play Word</span>
        </button>

        <div className="grid grid-cols-2 gap-3">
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
                      : 'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/40'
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

export const Stage12RevisionView: React.FC<{
  onWeakWord: (word: string) => void;
  onComplete: (weakWords: string[]) => void;
  onBack: () => void;
}> = (props) => (
  <Stage12QuizRunner
    title="Alternative Spelling Revision"
    badge="Stage 12 · Level 26"
    questions={STAGE12_REVISION_QUESTIONS}
    showComparison
    {...props}
  />
);

export const Stage12MasteryAssessment: React.FC<{
  onWeakWord: (word: string) => void;
  onComplete: (weakWords: string[]) => void;
  onBack: () => void;
}> = (props) => (
  <Stage12QuizRunner
    title="Stage 12 Mastery"
    badge="Stage 12 · Level 27"
    questions={STAGE12_MASTERY_QUESTIONS}
    {...props}
  />
);
