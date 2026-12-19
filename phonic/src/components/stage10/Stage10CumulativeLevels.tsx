import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import { ListenAndTapActivity } from '../stage2/ListenAndTapActivity';
import { MissingLetterActivity } from '../stage2/MissingLetterActivity';
import { STAGE10_ALL_WORDS, STAGE10_WORD_PRACTICE } from './stage10WordGroups';

interface Stage10LevelProps {
  onWeakWord?: (word: string) => void;
  onComplete: (words: string[]) => void;
  onBack: () => void;
}

/**
 * Level 22 – R-Controlled Revision (AR, OR, UR, ER)
 */
export const Stage10RControlledRevision: React.FC<Stage10LevelProps> = ({
  onWeakWord,
  onComplete,
  onBack,
}) => {
  const [phase, setPhase] = useState<'listen' | 'missing'>('listen');

  const listenQuestions = useMemo(
    () => [
      { id: 's10-rc-1', targetWord: 'shark', options: ['car', 'shark', 'fork', 'turn'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/shark.mp3' },
      { id: 's10-rc-2', targetWord: 'storm', options: ['corn', 'storm', 'horse', 'burn'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/storm.mp3' },
      { id: 's10-rc-3', targetWord: 'nurse', options: ['turn', 'hurt', 'nurse', 'water'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/nurse.mp3' },
      { id: 's10-rc-4', targetWord: 'farmer', options: ['letter', 'farmer', 'sister', 'after'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/farmer.mp3' },
      { id: 's10-rc-5', targetWord: 'finger', options: ['water', 'finger', 'number', 'under'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/finger.mp3' },
    ],
    []
  );

  const missingQuestions = useMemo(
    () => [
      STAGE10_WORD_PRACTICE[1].missingLetter[1], // FARM -> AR
      STAGE10_WORD_PRACTICE[2].missingLetter[0], // FORK -> OR
      STAGE10_WORD_PRACTICE[3].missingLetter[0], // TURN -> UR
      STAGE10_WORD_PRACTICE[4].missingLetter[0], // LETTER -> ER
    ],
    []
  );

  if (phase === 'listen') {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="flex items-center justify-between rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Roadmap</span>
          </button>
          <span className="px-3.5 py-1 rounded-full bg-rose-50 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
            Stage 10 · Level 22 of 25 · R-Controlled Revision
          </span>
        </div>
        <ListenAndTapActivity
          groupId={1}
          stageLabel="Stage 10 · Level 22 of 25 · AR, OR, UR, ER"
          questions={listenQuestions}
          onQuestionResult={(o) => {
            if (o.retries > 0 && onWeakWord) onWeakWord(o.targetWord);
          }}
          onComplete={() => setPhase('missing')}
        />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-3.5 py-1 rounded-full bg-rose-50 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 10 · Level 22 of 25 · Missing Pattern
        </span>
      </div>
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8">
        <MissingLetterActivity
          groupId={1}
          questions={missingQuestions}
          onQuestionResult={(o) => {
            if (o.retries > 0 && onWeakWord) onWeakWord(o.targetWord);
          }}
          onComplete={() => onComplete(['shark', 'storm', 'nurse', 'farmer', 'finger'])}
        />
      </div>
    </div>
  );
};

/**
 * Level 23 – Diphthong Challenge (OW vs OI)
 */
export const Stage10DiphthongChallenge: React.FC<Stage10LevelProps> = ({
  onWeakWord,
  onComplete,
  onBack,
}) => {
  const questions = useMemo(
    () => [
      { id: 's10-dp-1', targetWord: 'cow', options: ['cow', 'coin', 'boil', 'oil'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cow.mp3' },
      { id: 's10-dp-2', targetWord: 'coin', options: ['town', 'coin', 'down', 'owl'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/coin.mp3' },
      { id: 's10-dp-3', targetWord: 'brown', options: ['boil', 'soil', 'brown', 'join'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/brown.mp3' },
      { id: 's10-dp-4', targetWord: 'point', options: ['now', 'how', 'point', 'owl'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/point.mp3' },
      { id: 's10-dp-5', targetWord: 'join', options: ['town', 'down', 'join', 'cow'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/join.mp3' },
    ],
    []
  );

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-3.5 py-1 rounded-full bg-rose-50 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 10 · Level 23 of 25 · Diphthong Challenge (OW &amp; OI)
        </span>
      </div>
      <ListenAndTapActivity
        groupId={5}
        stageLabel="Stage 10 · Level 23 of 25 · OW vs OI"
        questions={questions}
        onQuestionResult={(o) => {
          if (o.retries > 0 && onWeakWord) onWeakWord(o.targetWord);
        }}
        onComplete={() => onComplete(questions.map((q) => q.targetWord))}
      />
    </div>
  );
};

/**
 * Level 24 – Vowel Pattern Revision (EAR, AIR, URE)
 */
export const Stage10VowelPatternRevision: React.FC<Stage10LevelProps> = ({
  onWeakWord,
  onComplete,
  onBack,
}) => {
  const [phase, setPhase] = useState<'listen' | 'missing'>('listen');

  const listenQuestions = useMemo(
    () => [
      { id: 's10-vp-1', targetWord: 'hear', options: ['ear', 'hear', 'hair', 'sure'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hear.mp3' },
      { id: 's10-vp-2', targetWord: 'chair', options: ['near', 'chair', 'stair', 'pure'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/chair.mp3' },
      { id: 's10-vp-3', targetWord: 'sure', options: ['sure', 'pure', 'cure', 'fair'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sure.mp3' },
      { id: 's10-vp-4', targetWord: 'pure', options: ['year', 'dear', 'pure', 'air'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/pure.mp3' },
      { id: 's10-vp-5', targetWord: 'cure', options: ['hair', 'cure', 'sure', 'hear'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cure.mp3' },
    ],
    []
  );

  const missingQuestions = useMemo(
    () => [
      STAGE10_WORD_PRACTICE[7].missingLetter[2], // NEAR -> EAR
      STAGE10_WORD_PRACTICE[8].missingLetter[3], // CHAIR -> AIR
      STAGE10_WORD_PRACTICE[9].missingLetter[0], // SURE -> URE
      STAGE10_WORD_PRACTICE[9].missingLetter[1], // PURE -> URE
      STAGE10_WORD_PRACTICE[9].missingLetter[2], // CURE -> URE
    ],
    []
  );

  if (phase === 'listen') {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="flex items-center justify-between rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Roadmap</span>
          </button>
          <span className="px-3.5 py-1 rounded-full bg-rose-50 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
            Stage 10 · Level 24 of 25 · EAR, AIR &amp; URE
          </span>
        </div>
        <ListenAndTapActivity
          groupId={7}
          stageLabel="Stage 10 · Level 24 of 25 · EAR, AIR & URE"
          questions={listenQuestions}
          onQuestionResult={(o) => {
            if (o.retries > 0 && onWeakWord) onWeakWord(o.targetWord);
          }}
          onComplete={() => setPhase('missing')}
        />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-3.5 py-1 rounded-full bg-rose-50 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 10 · Level 24 of 25 · Missing Pattern
        </span>
      </div>
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8">
        <MissingLetterActivity
          groupId={7}
          questions={missingQuestions}
          onQuestionResult={(o) => {
            if (o.retries > 0 && onWeakWord) onWeakWord(o.targetWord);
          }}
          onComplete={() => onComplete(['hear', 'chair', 'sure', 'pure', 'cure'])}
        />
      </div>
    </div>
  );
};

interface MasteryQ {
  id: string;
  skill: 'ar' | 'or' | 'ur' | 'er' | 'ow' | 'oi' | 'ear' | 'air' | 'ure';
  kind: 'word' | 'missing';
  prompt: string;
  word: string;
  pattern?: string;
  answer: string;
  options: string[];
}

export const STAGE10_MASTERY_QUESTIONS: MasteryQ[] = [
  // 2 AR
  { id: 'm1', skill: 'ar', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'car', answer: 'CAR', options: ['CAR', 'FARM', 'PARK', 'FORK'] },
  { id: 'm2', skill: 'ar', kind: 'missing', prompt: 'Choose the missing vowel pattern:', word: 'shark', pattern: 'SH_K', answer: 'AR', options: ['AR', 'OI', 'URE'] },
  // 2 OR
  { id: 'm3', skill: 'or', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'horse', answer: 'HORSE', options: ['FORK', 'CORN', 'HORSE', 'NURSE'] },
  { id: 'm4', skill: 'or', kind: 'missing', prompt: 'Choose the missing vowel pattern:', word: 'sport', pattern: 'SP_T', answer: 'OR', options: ['OR', 'OW', 'URE'] },
  // 2 UR
  { id: 'm5', skill: 'ur', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'purse', answer: 'PURSE', options: ['TURN', 'BURN', 'HURT', 'PURSE'] },
  { id: 'm6', skill: 'ur', kind: 'missing', prompt: 'Choose the missing vowel pattern:', word: 'curl', pattern: 'C_L', answer: 'UR', options: ['UR', 'OI', 'AIR'] },
  // 2 ER
  { id: 'm7', skill: 'er', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'water', answer: 'WATER', options: ['LETTER', 'WATER', 'SISTER', 'UNDER'] },
  { id: 'm8', skill: 'er', kind: 'missing', prompt: 'Choose the missing vowel pattern:', word: 'farmer', pattern: 'FARM_', answer: 'ER', options: ['ER', 'OI', 'URE'] },
  // 2 OW
  { id: 'm9', skill: 'ow', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'town', answer: 'TOWN', options: ['COW', 'DOWN', 'TOWN', 'COIN'] },
  { id: 'm10', skill: 'ow', kind: 'missing', prompt: 'Choose the missing vowel pattern:', word: 'brown', pattern: 'BR_N', answer: 'OW', options: ['OW', 'OI', 'URE'] },
  // 2 OI
  { id: 'm11', skill: 'oi', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'boil', answer: 'BOIL', options: ['COIN', 'BOIL', 'SOIL', 'OWL'] },
  { id: 'm12', skill: 'oi', kind: 'missing', prompt: 'Choose the missing vowel pattern:', word: 'point', pattern: 'P_NT', answer: 'OI', options: ['OI', 'UR', 'URE'] },
  // 2 EAR
  { id: 'm13', skill: 'ear', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'year', answer: 'YEAR', options: ['EAR', 'HEAR', 'NEAR', 'YEAR'] },
  { id: 'm14', skill: 'ear', kind: 'missing', prompt: 'Choose the missing vowel pattern:', word: 'dear', pattern: 'D_', answer: 'EAR', options: ['EAR', 'OI', 'URE'] },
  // 2 AIR
  { id: 'm15', skill: 'air', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'stair', answer: 'STAIR', options: ['AIR', 'HAIR', 'FAIR', 'STAIR'] },
  { id: 'm16', skill: 'air', kind: 'missing', prompt: 'Choose the missing vowel pattern:', word: 'chair', pattern: 'CH_', answer: 'AIR', options: ['AIR', 'OI', 'URE'] },
  // 2 URE
  { id: 'm17', skill: 'ure', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'sure', answer: 'SURE', options: ['SURE', 'PURE', 'CURE', 'FAIR'] },
  { id: 'm18', skill: 'ure', kind: 'missing', prompt: 'Choose the missing vowel pattern:', word: 'cure', pattern: 'C_', answer: 'URE', options: ['URE', 'OI', 'AR'] },
];

/**
 * Level 25 – Stage 10 Mastery (18 Questions: 2 each of AR, OR, UR, ER, OW, OI, EAR, AIR, URE)
 */
export const Stage10MasteryAssessment: React.FC<Stage10LevelProps> = ({
  onWeakWord,
  onComplete,
  onBack,
}) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [firstTryCount, setFirstTryCount] = useState(0);
  const [hadWrong, setHadWrong] = useState(false);
  const [finished, setFinished] = useState(false);

  const q = STAGE10_MASTERY_QUESTIONS[idx];

  useEffect(() => {
    if (finished || !q) return;
    const t = setTimeout(() => audioEngine.speakWord(q.word, false), 200);
    return () => clearTimeout(t);
  }, [idx, finished, q]);

  if (finished) {
    const pct = Math.round((firstTryCount / STAGE10_MASTERY_QUESTIONS.length) * 100);
    return (
      <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-lg p-8 text-center space-y-5">
        <div className="mx-auto w-20 h-20 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
          <Trophy className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-black text-slate-900">Vowel Teams 2 Mastered!</h2>
        <p className="text-base font-semibold text-slate-600">
          You completed all {STAGE10_MASTERY_QUESTIONS.length} questions across Units 10A–10E!
          First-try accuracy: <span className="font-black text-emerald-700">{pct}%</span> · {STAGE10_ALL_WORDS.length} Stage 10 words unlocked!
        </p>
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => onComplete(STAGE10_ALL_WORDS.map((w) => w.word))}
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

        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Stage 10 · Level 25 of 25 · Mastery ({idx + 1}/{STAGE10_MASTERY_QUESTIONS.length})</span>
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
        <h2 className="text-2xl font-black text-slate-900">{q.prompt}</h2>

        {q.kind === 'missing' && q.pattern && (
          <div className="inline-flex items-center justify-center px-8 py-4 rounded-3xl bg-rose-50 border-2 border-rose-200 font-display text-5xl font-black tracking-widest text-slate-900">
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

        <div className={`grid gap-4 max-w-lg mx-auto ${q.options.length === 4 ? 'grid-cols-2' : 'grid-cols-3'}`}>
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
                      if (idx + 1 < STAGE10_MASTERY_QUESTIONS.length) {
                        setIdx((i) => i + 1);
                      } else {
                        setFinished(true);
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
                      : 'bg-slate-50 border-slate-200 hover:border-rose-300 text-slate-900'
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
