import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import { ListenAndTapActivity } from '../stage2/ListenAndTapActivity';
import { MissingLetterActivity } from '../stage2/MissingLetterActivity';
import { Stage2WordLesson } from '../stage2/Stage2WordLesson';
import { STAGE7_ALL_WORDS, STAGE7_WORD_GROUPS, STAGE7_WORD_PRACTICE } from './stage7WordGroups';

interface Stage7CumulativeProps {
  weakWords?: string[];
  onWeakWord?: (word: string) => void;
  onComplete: (words: string[]) => void;
  onBack: () => void;
}

/**
 * Level 24 – Blend Builders Revision:
 * Revises CCVC, CVCC and CCVCC words via guided blending, Listen & Tap, and Missing Sound.
 */
export const Stage7BlendRevision: React.FC<Stage7CumulativeProps> = ({
  weakWords = [],
  onComplete,
  onBack,
}) => {
  const [phase, setPhase] = useState<'blend' | 'listen' | 'missing'>('blend');

  const revisionWords = useMemo(() => {
    const blendEntries = STAGE7_WORD_GROUPS.filter((g) => g.id <= 7).flatMap((g) => g.words);
    const prioritized = weakWords
      .map((w) => blendEntries.find((e) => e.word === w.toLowerCase()))
      .filter((e): e is NonNullable<typeof e> => Boolean(e));
    const defaults = ['stop', 'frog', 'slip', 'hand', 'milk', 'plant', 'frost']
      .map((w) => blendEntries.find((e) => e.word === w))
      .filter((e): e is NonNullable<typeof e> => Boolean(e));
    const merged = [...prioritized, ...defaults];
    const seen = new Set<string>();
    return merged
      .filter((e) => {
        if (seen.has(e.word)) return false;
        seen.add(e.word);
        return true;
      })
      .slice(0, 6);
  }, [weakWords]);

  const listenQuestions = useMemo(
    () => [
      { id: 's7-r1', targetWord: 'stop', options: ['stop', 'step', 'frog', 'hand'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/stop.mp3' },
      { id: 's7-r2', targetWord: 'frog', options: ['crab', 'frog', 'drum', 'lamp'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/frog.mp3' },
      { id: 's7-r3', targetWord: 'milk', options: ['hand', 'milk', 'tent', 'desk'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/milk.mp3' },
      { id: 's7-r4', targetWord: 'plant', options: ['stamp', 'plant', 'blend', 'frost'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/plant.mp3' },
      { id: 's7-r5', targetWord: 'crisp', options: ['trust', 'stand', 'crisp', 'clamp'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/crisp.mp3' },
    ],
    []
  );

  const missingQuestions = useMemo(
    () => [
      STAGE7_WORD_PRACTICE[1].missingLetter[0], // _TOP -> S
      STAGE7_WORD_PRACTICE[2].missingLetter[0], // _ROG -> F
      STAGE7_WORD_PRACTICE[4].missingLetter[0], // HA_D -> N
      STAGE7_WORD_PRACTICE[6].missingLetter[0], // P_ANT -> L
      STAGE7_WORD_PRACTICE[7].missingLetter[2], // FRO_T -> S
    ],
    []
  );

  if (phase === 'blend') {
    return (
      <Stage2WordLesson
        groupId={1}
        customWords={revisionWords}
        badgeLabel="Stage 7 · Level 24 of 26 · Blend Builders Revision"
        completeButtonLabel="Continue to Listen & Tap"
        backButtonLabel="Roadmap"
        summaryBackLabel="Roadmap"
        completedEntryIds={[]}
        onWordCompleted={() => {}}
        onStartPractice={() => setPhase('listen')}
        onBackToGroups={onBack}
      />
    );
  }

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
          <span className="px-3.5 py-1 rounded-full bg-orange-50 text-orange-800 font-extrabold text-xs uppercase tracking-wider">
            Stage 7 · Level 24 of 26 · Mixed Blend Recognition
          </span>
        </div>
        <ListenAndTapActivity
          groupId={1}
          stageLabel="Stage 7 · Level 24 of 26 · Blend Builders Revision"
          questions={listenQuestions}
          onQuestionResult={() => {}}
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
        <span className="px-3.5 py-1 rounded-full bg-orange-50 text-orange-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 7 · Level 24 of 26 · Missing Sound
        </span>
      </div>
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8">
        <MissingLetterActivity
          groupId={1}
          questions={missingQuestions}
          onQuestionResult={() => {}}
          onComplete={() => onComplete(revisionWords.map((w) => w.word))}
        />
      </div>
    </div>
  );
};

/**
 * Level 25 – Suffix Challenge:
 * Practises -s, -es and -ing (CAT->CATS, BOX->BOXES, JUMP->JUMPING, HELP->HELPING).
 */
export const Stage7SuffixChallenge: React.FC<Stage7CumulativeProps> = ({
  onWeakWord,
  onComplete,
  onBack,
}) => {
  const [phase, setPhase] = useState<'listen' | 'missing'>('listen');

  const listenQuestions = useMemo(
    () => [
      { id: 's7-suf-lt1', targetWord: 'cats', options: ['cats', 'dogs', 'boxes', 'jumping'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cats.mp3' },
      { id: 's7-suf-lt2', targetWord: 'dogs', options: ['kicks', 'dogs', 'kisses', 'helping'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/dogs.mp3' },
      { id: 's7-suf-lt3', targetWord: 'boxes', options: ['tents', 'boxes', 'jumps', 'cats'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/boxes.mp3' },
      { id: 's7-suf-lt4', targetWord: 'kisses', options: ['kicks', 'kisses', 'helping', 'dogs'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/kisses.mp3' },
      { id: 's7-suf-lt5', targetWord: 'jumping', options: ['jumps', 'jumping', 'helping', 'boxes'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/jumping.mp3' },
    ],
    []
  );

  const missingQuestions = useMemo(
    () => [
      STAGE7_WORD_PRACTICE[8].missingLetter[0], // CAT_ -> S
      STAGE7_WORD_PRACTICE[9].missingLetter[0], // BOX_ -> ES
      STAGE7_WORD_PRACTICE[10].missingLetter[0], // JUMP_ -> ING
      STAGE7_WORD_PRACTICE[9].missingLetter[1], // KISS_ -> ES
      STAGE7_WORD_PRACTICE[10].missingLetter[1], // HELP_ -> ING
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
          <span className="px-3.5 py-1 rounded-full bg-orange-50 text-orange-800 font-extrabold text-xs uppercase tracking-wider">
            Stage 7 · Level 25 of 26 · Suffix Challenge
          </span>
        </div>
        <ListenAndTapActivity
          groupId={8}
          stageLabel="Stage 7 · Level 25 of 26 · Suffix Challenge"
          questions={listenQuestions}
          onQuestionResult={(outcome) => {
            if (outcome.retries > 0 && onWeakWord) onWeakWord(outcome.targetWord);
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
        <span className="px-3.5 py-1 rounded-full bg-orange-50 text-orange-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 7 · Level 25 of 26 · Complete the Suffix
        </span>
      </div>
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8">
        <MissingLetterActivity
          groupId={8}
          questions={missingQuestions}
          onQuestionResult={(outcome) => {
            if (outcome.retries > 0 && onWeakWord) onWeakWord(outcome.targetWord);
          }}
          onComplete={() => onComplete(['cats', 'dogs', 'boxes', 'kisses', 'jumping', 'helping'])}
        />
      </div>
    </div>
  );
};

interface MasteryQ {
  id: string;
  skill: 'initial' | 'final' | 'ccvcc' | 'suffix_s' | 'suffix_es' | 'suffix_ing';
  kind: 'word' | 'missing';
  prompt: string;
  word: string;
  pattern?: string;
  answer: string;
  options: string[];
}

export const STAGE7_MASTERY_QUESTIONS: MasteryQ[] = [
  // 3 Initial blends
  { id: 'm1', skill: 'initial', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'stop', answer: 'STOP', options: ['STOP', 'STEP', 'SPIN', 'SNAP'] },
  { id: 'm2', skill: 'initial', kind: 'missing', prompt: 'Choose the missing consonant:', word: 'frog', pattern: '_ROG', answer: 'F', options: ['F', 'P', 'B'] },
  { id: 'm3', skill: 'initial', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'crab', answer: 'CRAB', options: ['SLIP', 'TRIP', 'CRAB', 'TWIN'] },
  // 3 Final blends
  { id: 'm4', skill: 'final', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'hand', answer: 'HAND', options: ['HAND', 'MILK', 'TENT', 'LAMP'] },
  { id: 'm5', skill: 'final', kind: 'missing', prompt: 'Choose the missing consonant:', word: 'belt', pattern: 'BE_T', answer: 'L', options: ['L', 'M', 'G'] },
  { id: 'm6', skill: 'final', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'desk', answer: 'DESK', options: ['BELT', 'GIFT', 'HELP', 'DESK'] },
  // 3 CCVCC
  { id: 'm7', skill: 'ccvcc', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'plant', answer: 'PLANT', options: ['PLANT', 'STAMP', 'BLEND', 'CRISP'] },
  { id: 'm8', skill: 'ccvcc', kind: 'missing', prompt: 'Choose the missing consonant:', word: 'frost', pattern: 'FRO_T', answer: 'S', options: ['S', 'M', 'P'] },
  { id: 'm9', skill: 'ccvcc', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'stand', answer: 'STAND', options: ['STAND', 'CLAMP', 'FROST', 'GRUNT'] },
  // 2 Suffix -s
  { id: 'm10', skill: 'suffix_s', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'cats', answer: 'CATS', options: ['CATS', 'DOGS', 'KICKS', 'TENTS'] },
  { id: 'm11', skill: 'suffix_s', kind: 'missing', prompt: 'Choose the missing suffix:', word: 'dogs', pattern: 'DOG_', answer: 'S', options: ['S', 'ES', 'ING'] },
  // 2 Suffix -es
  { id: 'm12', skill: 'suffix_es', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'boxes', answer: 'BOXES', options: ['BOXES', 'KISSES', 'CATS', 'JUMPS'] },
  { id: 'm13', skill: 'suffix_es', kind: 'missing', prompt: 'Choose the missing suffix:', word: 'kisses', pattern: 'KISS_', answer: 'ES', options: ['ES', 'S', 'ING'] },
  // 2 Suffix -ing
  { id: 'm14', skill: 'suffix_ing', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'jumping', answer: 'JUMPING', options: ['JUMPING', 'HELPING', 'JUMPS', 'TENTS'] },
  { id: 'm15', skill: 'suffix_ing', kind: 'missing', prompt: 'Choose the missing suffix:', word: 'helping', pattern: 'HELP_', answer: 'ING', options: ['ING', 'S', 'ES'] },
];

/**
 * Level 26 – Stage 7 Mastery:
 * 15-question untimed final assessment across initial blends (3), final blends (3),
 * CCVCC (3), -s (2), -es (2), and -ing (2).
 */
export const Stage7MasteryAssessment: React.FC<{
  onWeakWord?: (word: string) => void;
  onComplete: (words: string[]) => void;
  onBack: () => void;
}> = ({ onWeakWord, onComplete, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [firstTryCorrectCount, setFirstTryCorrectCount] = useState(0);
  const [hadWrongOnCurrent, setHadWrongOnCurrent] = useState(false);
  const [finished, setFinished] = useState(false);

  const q = STAGE7_MASTERY_QUESTIONS[idx];

  useEffect(() => {
    if (finished || !q) return;
    const t = setTimeout(() => audioEngine.speakWord(q.word, false), 200);
    return () => clearTimeout(t);
  }, [idx, finished, q]);

  if (finished) {
    const scorePct = Math.round((firstTryCorrectCount / STAGE7_MASTERY_QUESTIONS.length) * 100);
    return (
      <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-lg p-8 text-center space-y-5">
        <div className="mx-auto w-20 h-20 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
          <Trophy className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-black text-slate-900">Blend Builders Mastered!</h2>
        <p className="text-base font-semibold text-slate-600">
          You completed all {STAGE7_MASTERY_QUESTIONS.length} questions across consonant blends and suffixes!
          First-try accuracy: <span className="font-black text-emerald-700">{scorePct}%</span> · {STAGE7_ALL_WORDS.length} Stage 7 words unlocked!
        </p>
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => onComplete(STAGE7_ALL_WORDS.map((w) => w.word))}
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
          <span>Stage 7 · Level 26 of 26 · Mastery ({idx + 1}/{STAGE7_MASTERY_QUESTIONS.length})</span>
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
        <h2 className="text-2xl font-black text-slate-900">{q.prompt}</h2>

        {q.kind === 'missing' && q.pattern && (
          <div className="inline-flex items-center justify-center px-8 py-4 rounded-3xl bg-orange-50 border-2 border-orange-200 font-display text-5xl font-black tracking-widest text-slate-900">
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
                    if (!hadWrongOnCurrent) {
                      setFirstTryCorrectCount((c) => c + 1);
                    }
                    setTimeout(() => {
                      setPicked(null);
                      setFeedback('none');
                      setHadWrongOnCurrent(false);
                      if (idx + 1 < STAGE7_MASTERY_QUESTIONS.length) {
                        setIdx((i) => i + 1);
                      } else {
                        setFinished(true);
                      }
                    }, 800);
                  } else {
                    setFeedback('wrong');
                    setHadWrongOnCurrent(true);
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
                      : 'bg-slate-50 border-slate-200 hover:border-orange-300 text-slate-900'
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
