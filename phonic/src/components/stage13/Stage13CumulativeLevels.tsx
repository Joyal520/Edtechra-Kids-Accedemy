import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import { STAGE13_SAME_SPELLING_COMPARISONS } from './stage13Config';

export interface Stage13QuizQuestion {
  id: string;
  soundGroup: string;
  prompt: string;
  targetWord: string;
  audioUrl: string;
  options: [string, string, string, string];
}

export const STAGE13_REVISION_QUESTIONS: Stage13QuizQuestion[] = [
  { id: 's13-r1', soundGroup: '/j/', prompt: 'Tap the /j/ word you hear', targetWord: 'BRIDGE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bridge.mp3', options: ['BRIDGE', 'GIANT', 'AGE', 'JAM'] },
  { id: 's13-r2', soundGroup: '/s/', prompt: 'Tap the /s/ word you hear', targetWord: 'CITY', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/city.mp3', options: ['CITY', 'FACE', 'MISS', 'SUN'] },
  { id: 's13-r3', soundGroup: '/f/', prompt: 'Tap the /f/ word you hear', targetWord: 'PHONE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/phone.mp3', options: ['PHONE', 'FAN', 'KNEE', 'WRAP'] },
  { id: 's13-r4', soundGroup: '/n/', prompt: 'Tap the /n/ word with a silent letter', targetWord: 'KNEE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/knee.mp3', options: ['KNEE', 'GNAT', 'NET', 'LAMB'] },
  { id: 's13-r5', soundGroup: '/r/', prompt: 'Tap the /r/ word with a silent W', targetWord: 'WRAP', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/wrap.mp3', options: ['WRAP', 'RED', 'KNEE', 'LAMB'] },
  { id: 's13-r6', soundGroup: '/m/', prompt: 'Tap the /m/ word with a silent B', targetWord: 'LAMB', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/lamb.mp3', options: ['LAMB', 'MAN', 'WRAP', 'GNAT'] },
  { id: 's13-r7', soundGroup: '/k/', prompt: 'Tap the /k/ word you hear', targetWord: 'SCHOOL', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/school.mp3', options: ['SCHOOL', 'CHEQUE', 'DUCK', 'CHIP'] },
  { id: 's13-r8', soundGroup: '/ch/', prompt: 'Tap the /ch/ word you hear', targetWord: 'PICTURE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/picture.mp3', options: ['PICTURE', 'CATCH', 'CHIP', 'MISSION'] },
  { id: 's13-r9', soundGroup: '/sh/', prompt: 'Tap the /sh/ word you hear', targetWord: 'STATION', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/station.mp3', options: ['STATION', 'SPECIAL', 'MISSION', 'SHIP'] },
  { id: 's13-r10', soundGroup: '/zh/', prompt: 'Tap the /zh/ word you hear', targetWord: 'TREASURE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/treasure.mp3', options: ['TREASURE', 'VISION', 'PICTURE', 'SPECIAL'] },
  { id: 's13-r11', soundGroup: '/z/', prompt: 'Tap the /z/ word you hear', targetWord: 'CHEESE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cheese.mp3', options: ['CHEESE', 'SNEEZE', 'DOGS', 'ZIP'] },
  { id: 's13-r12', soundGroup: '/l/', prompt: 'Tap the /l/ word you hear', targetWord: 'ANIMAL', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/animal.mp3', options: ['ANIMAL', 'TABLE', 'LEG', 'LAMB'] },
];

export const STAGE13_MASTERY_QUESTIONS: Stage13QuizQuestion[] = [
  { id: 's13-m1', soundGroup: '/j/', prompt: 'Listen and tap the /j/ word', targetWord: 'GIANT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/giant.mp3', options: ['GIANT', 'JAM', 'AGE', 'BRIDGE'] },
  { id: 's13-m2', soundGroup: '/s/', prompt: 'Which word has C making /s/?', targetWord: 'CITY', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/city.mp3', options: ['CITY', 'CAT', 'KIT', 'FACE'] },
  { id: 's13-m3', soundGroup: '/f/', prompt: 'Listen and tap the PH word', targetWord: 'PHONE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/phone.mp3', options: ['PHONE', 'FAN', 'FACE', 'FISH'] },
  { id: 's13-m4', soundGroup: '/n/', prompt: 'Tap the silent-G word', targetWord: 'GNAT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/gnat.mp3', options: ['GNAT', 'KNEE', 'NET', 'LAMB'] },
  { id: 's13-m5', soundGroup: '/r/', prompt: 'Tap the silent-W word', targetWord: 'WRAP', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/wrap.mp3', options: ['WRAP', 'RED', 'KNEE', 'LAMB'] },
  { id: 's13-m6', soundGroup: '/m/', prompt: 'Tap the silent-B word', targetWord: 'LAMB', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/lamb.mp3', options: ['LAMB', 'MAN', 'TABLE', 'ANIMAL'] },
  { id: 's13-m7', soundGroup: '/k/', prompt: 'Which word has CH making /k/?', targetWord: 'SCHOOL', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/school.mp3', options: ['SCHOOL', 'CHIP', 'CATCH', 'CHEQUE'] },
  { id: 's13-m8', soundGroup: '/ch/', prompt: 'Listen and tap the word', targetWord: 'CATCH', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/catch.mp3', options: ['CATCH', 'PICTURE', 'CHIP', 'DUCK'] },
  { id: 's13-m9', soundGroup: '/sh/', prompt: 'Listen and tap the word', targetWord: 'SPECIAL', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/special.mp3', options: ['SPECIAL', 'STATION', 'MISSION', 'SHIP'] },
  { id: 's13-m10', soundGroup: '/zh/', prompt: 'Listen and tap the /zh/ word', targetWord: 'VISION', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/vision.mp3', options: ['VISION', 'TREASURE', 'MISSION', 'STATION'] },
  { id: 's13-m11', soundGroup: '/z/', prompt: 'Which word has S making /z/?', targetWord: 'DOGS', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/dogs.mp3', options: ['DOGS', 'SUN', 'CHEESE', 'SNEEZE'] },
  { id: 's13-m12', soundGroup: '/l/', prompt: 'Listen and tap the /l/ word', targetWord: 'TABLE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/table.mp3', options: ['TABLE', 'ANIMAL', 'LEG', 'BRIDGE'] },
];

export const Stage13SpecialSoundComparison: React.FC = () => {
  const [selectedWord, setSelectedWord] = useState<string>('CAT');
  const active =
    STAGE13_SAME_SPELLING_COMPARISONS.find((c) => c.word === selectedWord) ??
    STAGE13_SAME_SPELLING_COMPARISONS[0];

  return (
    <div className="rounded-3xl bg-amber-50/80 border-2 border-amber-200 p-5 space-y-4">
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Special Sound Comparison</span>
        </div>
        <h3 className="font-display text-xl font-extrabold text-slate-900">
          Same Letters, Different Consonant Sounds!
        </h3>
        <p className="text-xs sm:text-sm font-bold text-slate-600">
          Tap each word to hear how C, CH, and S can make different sounds.
        </p>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {STAGE13_SAME_SPELLING_COMPARISONS.map((item) => {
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
              <div className="font-display text-sm sm:text-base font-extrabold text-slate-900">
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
  questions: Stage13QuizQuestion[];
  showComparison?: boolean;
  onWeakWord: (word: string) => void;
  onComplete: (weakWords: string[]) => void;
  onBack: () => void;
}

const Stage13QuizRunner: React.FC<QuizProps> = ({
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
        <span className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs uppercase tracking-wider">
          {badge} · {idx + 1} / {questions.length}
        </span>
      </div>

      {showComparison && <Stage13SpecialSoundComparison />}

      <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-emerald-500 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
        <div className="space-y-1">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 font-extrabold text-xs">
            Consonant Group: {q.soundGroup}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            {q.prompt}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => audioEngine.speakWordAsset(q.audioUrl, q.targetWord)}
          className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-emerald-600 text-white font-extrabold text-lg hover:bg-emerald-700 shadow-md transition"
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
                      : 'border-slate-200 bg-white text-slate-800 hover:border-emerald-400 hover:bg-emerald-50/40'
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

export const Stage13RevisionView: React.FC<{
  onWeakWord: (word: string) => void;
  onComplete: (weakWords: string[]) => void;
  onBack: () => void;
}> = (props) => (
  <Stage13QuizRunner
    title="Alternative Consonant Revision"
    badge="Stage 13 · Level 28"
    questions={STAGE13_REVISION_QUESTIONS}
    showComparison
    {...props}
  />
);

export const Stage13MasteryAssessment: React.FC<{
  onWeakWord: (word: string) => void;
  onComplete: (weakWords: string[]) => void;
  onBack: () => void;
}> = (props) => (
  <Stage13QuizRunner
    title="Stage 13 Mastery"
    badge="Stage 13 · Level 29"
    questions={STAGE13_MASTERY_QUESTIONS}
    {...props}
  />
);
