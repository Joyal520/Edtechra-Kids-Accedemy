import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import { ListenAndTapActivity } from '../stage2/ListenAndTapActivity';
import { MissingLetterActivity } from '../stage2/MissingLetterActivity';
import { Stage2WordLesson } from '../stage2/Stage2WordLesson';
import { STAGE8_ALL_WORDS, STAGE8_WORD_GROUPS, STAGE8_WORD_PRACTICE } from './stage8WordGroups';

interface Stage8LevelProps {
  weakWords?: string[];
  onWeakWord?: (word: string) => void;
  onComplete: (words: string[]) => void;
  onBack: () => void;
}

function playSoundKey(key: string) {
  if (key === 'th_unvoiced' || key === 'th_voiced') {
    audioEngine.speakWordAsset(`https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/${key}.mp3`, key, { slow: false });
    return;
  }
  audioEngine.speakPhoneme(key, false);
}

/**
 * Level 16 – Digraph Revision:
 * Revises SH, CH, TH unvoiced, TH voiced, NG, NK, WH with visually distinct
 * TH badges and examples from every group.
 */
export const Stage8DigraphRevision: React.FC<Stage8LevelProps> = ({ onComplete, onBack }) => {
  const cards = useMemo(
    () => [
      { id: 'sh', label: 'SH', sound: '/ʃ/', badge: 'One Sound', color: 'bg-sky-50 border-sky-200 text-sky-900', word: 'ship', audioKey: 'sh' },
      { id: 'ch', label: 'CH', sound: '/tʃ/', badge: 'One Sound', color: 'bg-indigo-50 border-indigo-200 text-indigo-900', word: 'chip', audioKey: 'ch' },
      { id: 'th-u', label: 'TH', sound: '/θ/ Unvoiced', badge: 'Soft Air', color: 'bg-teal-50 border-teal-200 text-teal-900', word: 'thin', audioKey: 'th_unvoiced' },
      { id: 'th-v', label: 'TH', sound: '/ð/ Voiced', badge: 'Voice Vibrates', color: 'bg-fuchsia-50 border-fuchsia-200 text-fuchsia-900', word: 'this', audioKey: 'th_voiced' },
      { id: 'ng', label: 'NG', sound: '/ŋ/', badge: 'No Extra /g/', color: 'bg-amber-50 border-amber-200 text-amber-900', word: 'ring', audioKey: 'ng' },
      { id: 'nk', label: 'NK', sound: '/ŋ/ + /k/', badge: 'Two Sounds', color: 'bg-rose-50 border-rose-200 text-rose-900', word: 'bank', audioKey: 'ng' },
      { id: 'wh', label: 'WH', sound: '/w/', badge: 'British /w/', color: 'bg-violet-50 border-violet-200 text-violet-900', word: 'when', audioKey: 'w' },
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
        <span className="px-3.5 py-1 rounded-full bg-violet-50 text-violet-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 8 · Level 16 of 21 · Digraph Revision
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
                  playSoundKey(c.audioKey);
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
          onClick={() => onComplete(['ship', 'chip', 'thin', 'this', 'ring', 'bank', 'when'])}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black shadow-md"
        >
          <span>Continue to Level 17</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

/**
 * Level 17 – Sound Team Challenge (5 questions):
 * SHIP -> SH, CHIP -> CH, THIS -> TH (Voiced), RING -> NG, BANK -> NK
 */
export const Stage8SoundTeamChallenge: React.FC<Stage8LevelProps> = ({
  onWeakWord,
  onComplete,
  onBack,
}) => {
  const questions = useMemo(
    () => [
      { id: 'l17-q1', word: 'ship', prompt: 'Listen to SHIP. Tap the special sound team:', answer: 'SH', options: ['SH', 'CH', 'WH'] },
      { id: 'l17-q2', word: 'chip', prompt: 'Listen to CHIP. Tap the special sound team:', answer: 'CH', options: ['SH', 'CH', 'TH'] },
      { id: 'l17-q3', word: 'this', prompt: 'Listen to THIS. Tap the voiced sound team:', answer: 'TH (Voiced)', options: ['TH (Voiced)', 'TH (Unvoiced)', 'WH'] },
      { id: 'l17-q4', word: 'ring', prompt: 'Listen to RING. Tap the ending sound team:', answer: 'NG', options: ['NG', 'NK', 'SH'] },
      { id: 'l17-q5', word: 'bank', prompt: 'Listen to BANK. Tap the ending spelling:', answer: 'NK', options: ['NG', 'NK', 'CH'] },
    ],
    []
  );

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const q = questions[idx];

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
        <span className="px-3.5 py-1 rounded-full bg-violet-50 text-violet-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 8 · Level 17 of 21 · Sound Team Challenge ({idx + 1}/5)
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
        <h2 className="text-2xl font-black text-slate-900">{q.prompt}</h2>
        <button
          type="button"
          onClick={() => audioEngine.speakWord(q.word, false)}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-black shadow-sm"
        >
          <Volume2 className="w-5 h-5" />
          <span>Play Word</span>
        </button>

        <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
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
                        onComplete(questions.map((x) => x.word));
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
                className={`relative py-5 px-2 rounded-3xl border-4 font-display text-xl sm:text-2xl font-extrabold transition ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105'
                    : isWrong
                      ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                      : 'bg-slate-50 border-slate-200 hover:border-violet-300 text-slate-900'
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

/**
 * Level 18 – Special Sound Team Revision:
 * Cumulative revision across SH, CH, TH (voiced/unvoiced), NG, NK, WH.
 */
export const Stage8CumulativeRevision: React.FC<Stage8LevelProps> = ({
  weakWords = [],
  onComplete,
  onBack,
}) => {
  const [phase, setPhase] = useState<'blend' | 'listen' | 'missing'>('blend');

  const revisionWords = useMemo(() => {
    const allEntries = STAGE8_WORD_GROUPS.flatMap((g) => g.words);
    const prioritized = weakWords
      .map((w) => allEntries.find((e) => e.word === w.toLowerCase()))
      .filter((e): e is NonNullable<typeof e> => Boolean(e));
    const defaults = ['ship', 'chip', 'thin', 'this', 'ring', 'bank', 'when']
      .map((w) => allEntries.find((e) => e.word === w))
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
      { id: 's8-r1', targetWord: 'brush', options: ['brush', 'shell', 'lunch', 'bench'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/brush.mp3' },
      { id: 's8-r2', targetWord: 'lunch', options: ['rich', 'lunch', 'such', 'much'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/lunch.mp3' },
      { id: 's8-r3', targetWord: 'them', options: ['thin', 'them', 'bath', 'moth'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/them.mp3' },
      { id: 's8-r4', targetWord: 'sing', options: ['ring', 'sing', 'sink', 'pink'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sing.mp3' },
      { id: 's8-r5', targetWord: 'drink', options: ['thank', 'drink', 'trunk', 'when'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/drink.mp3' },
    ],
    []
  );

  const missingQuestions = useMemo(
    () => [
      STAGE8_WORD_PRACTICE[1].missingLetter[3], // FISH -> SH
      STAGE8_WORD_PRACTICE[2].missingLetter[4], // MUCH -> CH
      STAGE8_WORD_PRACTICE[3].missingLetter[2], // BATH -> TH
      STAGE8_WORD_PRACTICE[4].missingLetter[0], // RING -> NG
      STAGE8_WORD_PRACTICE[5].missingLetter[1], // PINK -> NK
    ],
    []
  );

  if (phase === 'blend') {
    return (
      <Stage2WordLesson
        groupId={1}
        customWords={revisionWords}
        badgeLabel="Stage 8 · Level 18 of 21 · Special Sound Team Revision"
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
          <span className="px-3.5 py-1 rounded-full bg-violet-50 text-violet-800 font-extrabold text-xs uppercase tracking-wider">
            Stage 8 · Level 18 of 21 · Mixed Revision
          </span>
        </div>
        <ListenAndTapActivity
          groupId={1}
          stageLabel="Stage 8 · Level 18 of 21 · Special Sound Team Revision"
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
        <span className="px-3.5 py-1 rounded-full bg-violet-50 text-violet-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 8 · Level 18 of 21 · Missing Sound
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

export const STAGE8_LISTENING_CHALLENGE_QUESTIONS = [
  { id: 'l19-1', skill: 'sh', targetWord: 'ship', options: ['ship', 'chip', 'thin', 'when'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/ship.mp3' },
  { id: 'l19-2', skill: 'sh', targetWord: 'shell', options: ['shed', 'shell', 'shop', 'cash'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/shell.mp3' },
  { id: 'l19-3', skill: 'ch', targetWord: 'chip', options: ['chip', 'chin', 'ship', 'whip'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/chip.mp3' },
  { id: 'l19-4', skill: 'ch', targetWord: 'bench', options: ['lunch', 'bench', 'brush', 'rich'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bench.mp3' },
  { id: 'l19-5', skill: 'th', targetWord: 'thin', options: ['thin', 'this', 'thick', 'then'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/thin.mp3' },
  { id: 'l19-6', skill: 'th', targetWord: 'that', options: ['path', 'bath', 'that', 'chat'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/that.mp3' },
  { id: 'l19-7', skill: 'ng', targetWord: 'song', options: ['ring', 'sing', 'song', 'long'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/song.mp3' },
  { id: 'l19-8', skill: 'nk', targetWord: 'bank', options: ['bank', 'pink', 'hang', 'king'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bank.mp3' },
  { id: 'l19-9', skill: 'nk', targetWord: 'think', options: ['sink', 'thank', 'think', 'drink'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/think.mp3' },
  { id: 'l19-10', skill: 'wh', targetWord: 'which', options: ['when', 'whip', 'which', 'with'] as [string, string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/which.mp3' },
];

/**
 * Level 19 – Listening Challenge (10 Questions: 2 SH, 2 CH, 2 TH, 1 NG, 2 NK, 1 WH)
 */
export const Stage8ListeningChallenge: React.FC<Stage8LevelProps> = ({
  onWeakWord,
  onComplete,
  onBack,
}) => (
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
      <span className="px-3.5 py-1 rounded-full bg-violet-50 text-violet-800 font-extrabold text-xs uppercase tracking-wider">
        Stage 8 · Level 19 of 21 · Listening Challenge (10 Questions)
      </span>
    </div>
    <ListenAndTapActivity
      groupId={1}
      stageLabel="Stage 8 · Level 19 of 21 · Listening Challenge"
      questions={STAGE8_LISTENING_CHALLENGE_QUESTIONS}
      onQuestionResult={(outcome) => {
        if (outcome.retries > 0 && onWeakWord) onWeakWord(outcome.targetWord);
      }}
      onComplete={() => onComplete(STAGE8_LISTENING_CHALLENGE_QUESTIONS.map((q) => q.targetWord))}
    />
  </div>
);

export const STAGE8_READING_CHALLENGE_QUESTIONS = [
  { id: 'l20-1', targetWord: 'cash', template: 'CA_', missingLetter: 'SH', options: ['SH', 'NG', 'WH'] as [string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cash.mp3' },
  { id: 'l20-2', targetWord: 'rush', template: 'RU_', missingLetter: 'SH', options: ['SH', 'NK', 'TH'] as [string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/rush.mp3' },
  { id: 'l20-3', targetWord: 'rich', template: 'RI_', missingLetter: 'CH', options: ['CH', 'WH', 'NK'] as [string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/rich.mp3' },
  { id: 'l20-4', targetWord: 'such', template: 'SU_', missingLetter: 'CH', options: ['CH', 'NG', 'WH'] as [string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/such.mp3' },
  { id: 'l20-5', targetWord: 'moth', template: 'MO_', missingLetter: 'TH', options: ['TH', 'NK', 'WH'] as [string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/moth.mp3' },
  { id: 'l20-6', targetWord: 'then', template: '_EN', missingLetter: 'TH', options: ['TH', 'NG', 'NK'] as [string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/then.mp3' },
  { id: 'l20-7', targetWord: 'long', template: 'LO_', missingLetter: 'NG', options: ['NG', 'WH', 'SH'] as [string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/long.mp3' },
  { id: 'l20-8', targetWord: 'hang', template: 'HA_', missingLetter: 'NG', options: ['NG', 'CH', 'WH'] as [string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hang.mp3' },
  { id: 'l20-9', targetWord: 'thank', template: 'THA_', missingLetter: 'NK', options: ['NK', 'WH', 'CH'] as [string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/thank.mp3' },
  { id: 'l20-10', targetWord: 'whip', template: '_IP', missingLetter: 'WH', options: ['WH', 'NG', 'NK'] as [string, string, string], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/whip.mp3' },
];

/**
 * Level 20 – Reading Challenge (10 Questions across initial/final digraphs,
 * voiced/unvoiced TH, NG, NK, WH)
 */
export const Stage8ReadingChallenge: React.FC<Stage8LevelProps> = ({
  onWeakWord,
  onComplete,
  onBack,
}) => (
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
      <span className="px-3.5 py-1 rounded-full bg-violet-50 text-violet-800 font-extrabold text-xs uppercase tracking-wider">
        Stage 8 · Level 20 of 21 · Reading Challenge (10 Questions)
      </span>
    </div>
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8">
      <MissingLetterActivity
        groupId={1}
        questions={STAGE8_READING_CHALLENGE_QUESTIONS}
        onQuestionResult={(outcome) => {
          if (outcome.retries > 0 && onWeakWord) onWeakWord(outcome.targetWord);
        }}
        onComplete={() => onComplete(STAGE8_READING_CHALLENGE_QUESTIONS.map((q) => q.targetWord))}
      />
    </div>
  </div>
);

interface MasteryQ {
  id: string;
  skill: 'sh' | 'ch' | 'th' | 'ng' | 'nk' | 'wh';
  kind: 'word' | 'missing';
  prompt: string;
  word: string;
  pattern?: string;
  answer: string;
  options: string[];
}

export const STAGE8_MASTERY_QUESTIONS: MasteryQ[] = [
  // 2 SH
  { id: 'm1', skill: 'sh', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'ship', answer: 'SHIP', options: ['SHIP', 'CHIP', 'THIN', 'WHIP'] },
  { id: 'm2', skill: 'sh', kind: 'missing', prompt: 'Choose the missing letters:', word: 'fish', pattern: 'FI_', answer: 'SH', options: ['SH', 'CH', 'TH'] },
  // 2 CH
  { id: 'm3', skill: 'ch', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'chop', answer: 'CHOP', options: ['SHOP', 'CHOP', 'SHIP', 'CHIP'] },
  { id: 'm4', skill: 'ch', kind: 'missing', prompt: 'Choose the missing letters:', word: 'much', pattern: 'MU_', answer: 'CH', options: ['CH', 'NG', 'NK'] },
  // 4 TH (2 unvoiced + 2 voiced)
  { id: 'm5', skill: 'th', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'thin', answer: 'THIN', options: ['THIN', 'THIS', 'CHIN', 'RING'] },
  { id: 'm6', skill: 'th', kind: 'missing', prompt: 'Choose the missing letters:', word: 'bath', pattern: 'BA_', answer: 'TH', options: ['TH', 'WH', 'CH'] },
  { id: 'm7', skill: 'th', kind: 'word', prompt: 'Listen to the voiced TH word:', word: 'this', answer: 'THIS', options: ['THIS', 'THIN', 'THAT', 'THEM'] },
  { id: 'm8', skill: 'th', kind: 'word', prompt: 'Listen to the voiced TH word:', word: 'then', answer: 'THEN', options: ['WHEN', 'THEN', 'THEM', 'THAT'] },
  // 2 NG
  { id: 'm9', skill: 'ng', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'ring', answer: 'RING', options: ['RING', 'SING', 'PINK', 'BANK'] },
  { id: 'm10', skill: 'ng', kind: 'missing', prompt: 'Choose the missing letters:', word: 'king', pattern: 'KI_', answer: 'NG', options: ['NG', 'WH', 'TH'] },
  // 3 NK
  { id: 'm11', skill: 'nk', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'bank', answer: 'BANK', options: ['BANK', 'PINK', 'SINK', 'RING'] },
  { id: 'm12', skill: 'nk', kind: 'missing', prompt: 'Choose the missing letters:', word: 'think', pattern: 'THI_', answer: 'NK', options: ['NK', 'WH', 'CH'] },
  { id: 'm13', skill: 'nk', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'drink', answer: 'DRINK', options: ['TRUNK', 'DRINK', 'THANK', 'THINK'] },
  // 2 WH
  { id: 'm14', skill: 'wh', kind: 'word', prompt: 'Listen carefully and tap the word:', word: 'when', answer: 'WHEN', options: ['WHEN', 'WHIP', 'WHICH', 'THEN'] },
  { id: 'm15', skill: 'wh', kind: 'missing', prompt: 'Choose the missing letters:', word: 'which', pattern: '_ICH', answer: 'WH', options: ['WH', 'NG', 'NK'] },
];

/**
 * Level 21 – Stage 8 Mastery:
 * 15-question final assessment (2 SH, 2 CH, 4 TH, 2 NG, 3 NK, 2 WH).
 */
export const Stage8MasteryAssessment: React.FC<Stage8LevelProps> = ({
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

  const q = STAGE8_MASTERY_QUESTIONS[idx];

  useEffect(() => {
    if (finished || !q) return;
    const t = setTimeout(() => audioEngine.speakWord(q.word, false), 200);
    return () => clearTimeout(t);
  }, [idx, finished, q]);

  if (finished) {
    const pct = Math.round((firstTryCount / STAGE8_MASTERY_QUESTIONS.length) * 100);
    return (
      <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-lg p-8 text-center space-y-5">
        <div className="mx-auto w-20 h-20 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
          <Trophy className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-black text-slate-900">Special Sound Teams Mastered!</h2>
        <p className="text-base font-semibold text-slate-600">
          You completed all {STAGE8_MASTERY_QUESTIONS.length} questions across SH, CH, TH, NG, NK and WH!
          First-try accuracy: <span className="font-black text-emerald-700">{pct}%</span> · {STAGE8_ALL_WORDS.length} Stage 8 words unlocked!
        </p>
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => onComplete(STAGE8_ALL_WORDS.map((w) => w.word))}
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
          <span>Stage 8 · Level 21 of 21 · Mastery ({idx + 1}/{STAGE8_MASTERY_QUESTIONS.length})</span>
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
        <h2 className="text-2xl font-black text-slate-900">{q.prompt}</h2>

        {q.kind === 'missing' && q.pattern && (
          <div className="inline-flex items-center justify-center px-8 py-4 rounded-3xl bg-violet-50 border-2 border-violet-200 font-display text-5xl font-black tracking-widest text-slate-900">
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
                      if (idx + 1 < STAGE8_MASTERY_QUESTIONS.length) {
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
                      : 'bg-slate-50 border-slate-200 hover:border-violet-300 text-slate-900'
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
