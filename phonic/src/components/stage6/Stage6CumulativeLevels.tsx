import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import { STAGE6_GRAPHEME_CONFIGS, STAGE6_ORDER } from './stage6Config';
import {
  STAGE6_ALL_WORDS,
  STAGE6_WORD_GROUPS,
  STAGE6_WORD_PRACTICE,
} from './stage6WordGroups';
import { ListenAndTapActivity } from '../stage2/ListenAndTapActivity';
import { MissingLetterActivity } from '../stage2/MissingLetterActivity';
import { Stage2WordLesson } from '../stage2/Stage2WordLesson';

interface Stage6RevisionProps {
  weakWords?: string[];
  onComplete: (words: string[]) => void;
  onBack: () => void;
}

/**
 * Level 13 – Double Letter Revision:
 * Revises all five graphemes (FF, LL, SS, ZZ, CK) and practises reading a mixed
 * 10-word collection (PUFF, BELL, KISS, BUZZ, DUCK, HILL, MISS, LOCK, FIZZ, CUFF).
 */
export const Stage6DoubleLetterRevision: React.FC<Stage6RevisionProps> = ({
  onComplete,
  onBack,
}) => {
  const [phase, setPhase] = useState<'sounds' | 'listen' | 'missing'>('sounds');
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');

  const soundChecks = useMemo(
    () =>
      STAGE6_ORDER.map((id, i) => {
        const cfg = STAGE6_GRAPHEME_CONFIGS[id];
        const d1 = STAGE6_GRAPHEME_CONFIGS[STAGE6_ORDER[(i + 1) % STAGE6_ORDER.length]].upper;
        const d2 = STAGE6_GRAPHEME_CONFIGS[STAGE6_ORDER[(i + 3) % STAGE6_ORDER.length]].upper;
        return {
          id,
          upper: cfg.upper,
          phonemeKey: cfg.audio,
          phonemeDisplay: cfg.sound,
          options: Array.from(new Set([cfg.upper, d1, d2])).sort((a, b) => a.localeCompare(b)),
        };
      }),
    []
  );

  const mixedListenQuestions = useMemo(
    () => [
      { id: 'l13-q1', targetWord: 'puff', options: ['puff', 'bell', 'kiss', 'duck'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/puff.mp3' },
      { id: 'l13-q2', targetWord: 'bell', options: ['hill', 'bell', 'fuzz', 'lock'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bell.mp3' },
      { id: 'l13-q3', targetWord: 'kiss', options: ['miss', 'kiss', 'buzz', 'cuff'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/kiss.mp3' },
      { id: 'l13-q4', targetWord: 'buzz', options: ['buzz', 'fizz', 'puff', 'duck'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/buzz.mp3' },
      { id: 'l13-q5', targetWord: 'duck', options: ['lock', 'duck', 'bell', 'kiss'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/duck.mp3' },
      { id: 'l13-q6', targetWord: 'hill', options: ['hill', 'miss', 'puff', 'fizz'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hill.mp3' },
      { id: 'l13-q7', targetWord: 'miss', options: ['kiss', 'miss', 'lock', 'cuff'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/miss.mp3' },
      { id: 'l13-q8', targetWord: 'lock', options: ['duck', 'lock', 'bell', 'buzz'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/lock.mp3' },
      { id: 'l13-q9', targetWord: 'fizz', options: ['fizz', 'hill', 'cuff', 'kiss'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/fizz.mp3' },
      { id: 'l13-q10', targetWord: 'cuff', options: ['puff', 'cuff', 'miss', 'lock'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cuff.mp3' },
    ],
    []
  );

  const mixedMissingQuestions = useMemo(
    () => [
      STAGE6_WORD_PRACTICE[1].missingLetter[0], // PUFF -> FF
      STAGE6_WORD_PRACTICE[2].missingLetter[0], // BELL -> LL
      STAGE6_WORD_PRACTICE[3].missingLetter[0], // KISS -> SS
      STAGE6_WORD_PRACTICE[4].missingLetter[0], // BUZZ -> ZZ
      STAGE6_WORD_PRACTICE[5].missingLetter[0], // DUCK -> CK
    ],
    []
  );

  useEffect(() => {
    if (phase === 'sounds') {
      const q = soundChecks[idx];
      if (!q) return;
      const t = setTimeout(() => audioEngine.speakPhoneme(q.phonemeKey, false), 180);
      return () => clearTimeout(t);
    }
  }, [phase, idx, soundChecks]);

  if (phase === 'sounds') {
    const q = soundChecks[idx];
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
          <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-800 font-extrabold text-xs uppercase tracking-wider">
            Stage 6 · Level 13 of 17 · Double Letter Revision ({idx + 1}/{soundChecks.length})
          </span>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
          <h2 className="text-2xl font-black text-slate-900">
            Tap the double letters for {q.phonemeDisplay}
          </h2>
          <button
            type="button"
            onClick={() => audioEngine.speakPhoneme(q.phonemeKey, false)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-black shadow-sm"
          >
            <Volume2 className="w-5 h-5" />
            <span>Play Sound</span>
          </button>

          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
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
                    if (opt === q.upper) {
                      setFeedback('correct');
                      audioEngine.playSfx('correct');
                      setTimeout(() => {
                        setPicked(null);
                        setFeedback('none');
                        if (idx + 1 < soundChecks.length) {
                          setIdx((i) => i + 1);
                        } else {
                          setPhase('listen');
                        }
                      }, 800);
                    } else {
                      setFeedback('wrong');
                      audioEngine.playSfx('tryAgain');
                      setTimeout(() => {
                        setPicked(null);
                        setFeedback('none');
                      }, 600);
                    }
                  }}
                  className={`relative h-24 rounded-3xl border-4 font-display text-3xl font-extrabold flex items-center justify-center transition-all ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105'
                      : isWrong
                        ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                        : 'bg-white border-slate-200 hover:border-sky-300 text-slate-900'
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
          <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-800 font-extrabold text-xs uppercase tracking-wider">
            Stage 6 · Level 13 of 17 · Mixed Words
          </span>
        </div>
        <ListenAndTapActivity
          groupId={1}
          stageLabel="Stage 6 · Level 13 of 17 · Double Letter Revision"
          questions={mixedListenQuestions}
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
        <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 6 · Level 13 of 17 · Missing Sound
        </span>
      </div>
      <MissingLetterActivity
        groupId={1}
        questions={mixedMissingQuestions}
        onQuestionResult={() => {}}
        onComplete={() => onComplete(['puff', 'bell', 'kiss', 'buzz', 'duck', 'hill', 'miss', 'lock', 'fizz', 'cuff'])}
      />
    </div>
  );
};

interface Stage6ChallengeProps {
  onComplete: (words: string[]) => void;
  onWeakWord?: (word: string) => void;
  onBack: () => void;
}

/**
 * Level 14 – Sound and Spelling Challenge:
 * 5 audio-assisted mixed grapheme questions with FF, LL, SS, ZZ, CK tiles.
 */
export const Stage6SoundSpellingChallenge: React.FC<Stage6ChallengeProps> = ({
  onComplete,
  onWeakWord,
  onBack,
}) => {
  const questions = useMemo(
    () => [
      { id: 's6-c1', targetWord: 'huff', template: 'HU_', missingLetter: 'FF', options: ['FF', 'LL', 'SS'] as [string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/huff.mp3' },
      { id: 's6-c2', targetWord: 'doll', template: 'DO_', missingLetter: 'LL', options: ['LL', 'ZZ', 'CK'] as [string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/doll.mp3' },
      { id: 's6-c3', targetWord: 'boss', template: 'BO_', missingLetter: 'SS', options: ['SS', 'FF', 'LL'] as [string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/boss.mp3' },
      { id: 's6-c4', targetWord: 'jazz', template: 'JA_', missingLetter: 'ZZ', options: ['ZZ', 'SS', 'CK'] as [string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/jazz.mp3' },
      { id: 's6-c5', targetWord: 'sock', template: 'SO_', missingLetter: 'CK', options: ['CK', 'LL', 'FF'] as [string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sock.mp3' },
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
        <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 6 · Level 14 of 17 · Sound &amp; Spelling Challenge
        </span>
      </div>
      <MissingLetterActivity
        groupId={1}
        questions={questions}
        onQuestionResult={(outcome) => {
          if (outcome.retries > 0 && onWeakWord) {
            onWeakWord(outcome.targetWord);
          }
        }}
        onComplete={() => onComplete(questions.map((q) => q.targetWord))}
      />
    </div>
  );
};

/**
 * Level 16 – Double Trouble Revision:
 * Cumulative mixed revision across all five double-letter graphemes and weak words.
 */
export const Stage6DoubleTroubleRevision: React.FC<Stage6RevisionProps> = ({
  weakWords = [],
  onComplete,
  onBack,
}) => {
  const [phase, setPhase] = useState<'blend' | 'listen' | 'missing'>('blend');

  const revisionWords = useMemo(() => {
    const allEntries = Object.values(STAGE6_WORD_GROUPS).flatMap((g) => g.words);
    const prioritized = weakWords
      .map((w) => allEntries.find((e) => e.word.toLowerCase() === w.toLowerCase()))
      .filter((e): e is NonNullable<typeof e> => Boolean(e));
    const defaults = ['puff', 'bell', 'kiss', 'buzz', 'duck', 'full', 'mess', 'lock']
      .map((w) => allEntries.find((e) => e.word === w))
      .filter((e): e is NonNullable<typeof e> => Boolean(e));
    const merged = [...prioritized, ...defaults];
    const seen = new Set<string>();
    return merged.filter((e) => {
      if (seen.has(e.word)) return false;
      seen.add(e.word);
      return true;
    }).slice(0, 6);
  }, [weakWords]);

  const listenQuestions = useMemo(
    () => [
      { id: 's6-r1', targetWord: 'off', options: ['off', 'puff', 'cuff', 'huff'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/off.mp3' },
      { id: 's6-r2', targetWord: 'full', options: ['bell', 'hill', 'doll', 'full'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/full.mp3' },
      { id: 's6-r3', targetWord: 'mess', options: ['kiss', 'miss', 'boss', 'mess'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/mess.mp3' },
      { id: 's6-r4', targetWord: 'fizz', options: ['buzz', 'fizz', 'jazz', 'fuzz'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/fizz.mp3' },
      { id: 's6-r5', targetWord: 'neck', options: ['duck', 'neck', 'sock', 'lock'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/neck.mp3' },
    ],
    []
  );

  const missingQuestions = useMemo(
    () => [
      STAGE6_WORD_PRACTICE[1].missingLetter[2], // OFF -> FF
      STAGE6_WORD_PRACTICE[2].missingLetter[3], // FULL -> LL
      STAGE6_WORD_PRACTICE[3].missingLetter[3], // MESS -> SS
      STAGE6_WORD_PRACTICE[4].missingLetter[2], // JAZZ -> ZZ
      STAGE6_WORD_PRACTICE[5].missingLetter[3], // LOCK -> CK
    ],
    []
  );

  if (phase === 'blend') {
    return (
      <Stage2WordLesson
        groupId={1}
        customWords={revisionWords}
        badgeLabel="Stage 6 · Level 16 of 17 · Double Trouble Revision"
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
          <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-800 font-extrabold text-xs uppercase tracking-wider">
            Stage 6 · Level 16 of 17 · Double Trouble Revision
          </span>
        </div>
        <ListenAndTapActivity
          groupId={1}
          stageLabel="Stage 6 · Level 16 of 17 · Double Trouble Revision"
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
        <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 6 · Level 16 of 17 · Missing Sound
        </span>
      </div>
      <MissingLetterActivity
        groupId={1}
        questions={missingQuestions}
        onQuestionResult={() => {}}
        onComplete={() => onComplete(revisionWords.map((w) => w.word))}
      />
    </div>
  );
};

interface Stage6MasteryProps {
  onWeakWord?: (word: string) => void;
  onComplete: () => void;
  onBack: () => void;
}

type MasteryQuestion =
  | {
      kind: 'sound';
      id: string;
      prompt: string;
      phonemeKey: string;
      answer: string;
      options: string[];
    }
  | {
      kind: 'word';
      id: string;
      prompt: string;
      word: string;
      answer: string;
      options: string[];
    }
  | {
      kind: 'missing';
      id: string;
      prompt: string;
      word: string;
      pattern: string;
      answer: string;
      options: string[];
    };

/**
 * Level 17 – Stage 6 Mastery:
 * 10-question untimed final assessment across listening, reading,
 * grapheme recognition, missing sound, and word recognition.
 */
export const Stage6MasteryAssessment: React.FC<Stage6MasteryProps> = ({
  onWeakWord,
  onComplete,
  onBack,
}) => {
  const questions: MasteryQuestion[] = useMemo(
    () => [
      { kind: 'sound', id: 'm1', prompt: 'Listen and choose the matching double letters:', phonemeKey: 'f', answer: 'FF', options: ['FF', 'LL', 'SS'] },
      { kind: 'word', id: 'm2', prompt: 'Listen carefully and tap the word:', word: 'puff', answer: 'PUFF', options: ['PUFF', 'HUFF', 'CUFF', 'OFF'] },
      { kind: 'missing', id: 'm3', prompt: 'Choose the missing letters:', word: 'bell', pattern: 'BE_', answer: 'LL', options: ['LL', 'FF', 'SS'] },
      { kind: 'sound', id: 'm4', prompt: 'Listen and choose the matching double letters:', phonemeKey: 'z', answer: 'ZZ', options: ['ZZ', 'SS', 'CK'] },
      { kind: 'word', id: 'm5', prompt: 'Listen carefully and tap the word:', word: 'kiss', answer: 'KISS', options: ['KISS', 'MISS', 'BOSS', 'MESS'] },
      { kind: 'missing', id: 'm6', prompt: 'Choose the missing letters:', word: 'duck', pattern: 'DU_', answer: 'CK', options: ['CK', 'LL', 'ZZ'] },
      { kind: 'word', id: 'm7', prompt: 'Listen carefully and tap the word:', word: 'buzz', answer: 'BUZZ', options: ['BUZZ', 'FIZZ', 'JAZZ', 'FUZZ'] },
      { kind: 'missing', id: 'm8', prompt: 'Choose the missing letters:', word: 'cuff', pattern: 'CU_', answer: 'FF', options: ['FF', 'CK', 'SS'] },
      { kind: 'word', id: 'm9', prompt: 'Listen carefully and tap the word:', word: 'lock', answer: 'LOCK', options: ['DUCK', 'NECK', 'SOCK', 'LOCK'] },
      { kind: 'word', id: 'm10', prompt: 'Final check! Listen and tap the word:', word: 'hill', answer: 'HILL', options: ['BELL', 'HILL', 'DOLL', 'FULL'] },
    ],
    []
  );

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [finished, setFinished] = useState(false);

  const q = questions[idx];

  const playQuestionAudio = (item: MasteryQuestion) => {
    if (item.kind === 'sound') {
      audioEngine.speakPhoneme(item.phonemeKey, false);
    } else {
      audioEngine.speakWord(item.word, false);
    }
  };

  useEffect(() => {
    if (finished || !q) return;
    const t = setTimeout(() => playQuestionAudio(q), 200);
    return () => clearTimeout(t);
  }, [idx, finished, q]);

  if (finished) {
    return (
      <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-lg p-8 text-center space-y-5">
        <div className="mx-auto w-20 h-20 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
          <Trophy className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-black text-slate-900">Stage 6 Complete!</h2>
        <p className="text-base font-semibold text-slate-600">
          Amazing work! You mastered FF, LL, SS, ZZ and CK and all {STAGE6_ALL_WORDS.length} Double Trouble words!
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onComplete}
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
          <span>Stage 6 · Level 17 of 17 · Mastery ({idx + 1}/{questions.length})</span>
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
        <h2 className="text-2xl font-black text-slate-900">{q.prompt}</h2>

        {q.kind === 'missing' && (
          <div className="inline-flex items-center justify-center px-8 py-4 rounded-3xl bg-sky-50 border-2 border-sky-200 font-display text-5xl font-black tracking-widest text-slate-900">
            {q.pattern}
          </div>
        )}

        <div>
          <button
            type="button"
            onClick={() => playQuestionAudio(q)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-black shadow-sm"
          >
            <Volume2 className="w-5 h-5" />
            <span>{q.kind === 'sound' ? 'Play Sound' : 'Play Word'}</span>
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
                    setTimeout(() => {
                      setPicked(null);
                      setFeedback('none');
                      if (idx + 1 < questions.length) {
                        setIdx((i) => i + 1);
                      } else {
                        setFinished(true);
                      }
                    }, 800);
                  } else {
                    setFeedback('wrong');
                    audioEngine.playSfx('tryAgain');
                    if (q.kind !== 'sound' && onWeakWord) {
                      onWeakWord(q.word);
                    }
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
                      : 'bg-slate-50 border-slate-200 hover:border-sky-300 text-slate-900'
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
