import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Puzzle, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import type { SatpinStepId } from '../../store/AppContext';
import {
  SATPIN_ALL_WORDS,
  SATPIN_GROUP1_WORDS,
  SATPIN_GROUP2_WORDS,
  SATPIN_GROUP3_WORDS,
  SATPIN_GROUP4_WORDS,
  SATPIN_GROUP5_WORDS,
  SATPIN_GROUP6_WORDS,
  SATPIN_ROADMAP_STEPS,
  SATPIN_SPECIAL_WORD_NOTES,
  makeSatpinMissingLetterItems,
  makeSatpinVisualItems,
  makeSatpinWordEntries,
} from './satpinData';
import { Stage2WordLesson } from '../stage2/Stage2WordLesson';
import { ListenAndTapBackground, ListenAndTapShell } from '../lessons/ListenAndTapShell';
import { LookListenLearnActivity } from '../stage2/LookListenLearnActivity';
import { MissingLetterActivity } from '../stage2/MissingLetterActivity';
import { AnswerConfetti } from '../ui/AnswerFeedback';

interface SatpinLevelPlayerProps {
  step: Exclude<SatpinStepId, 'letters' | 'tracing'>;
  levelNumber: number;
  completedWordIds: string[];
  onWordCompleted: (entryId: string, word: string) => void;
  onOptionalComplete: (activityKey: string, words: string[]) => void;
  onCompleteLevel: (words: string[]) => void;
  onBack: () => void;
}

interface ListenQuestion {
  target: string;
  options: string[];
}

function buildListenQuestions(
  primaryWords: readonly string[],
  revisionWords: readonly string[],
  distractorPool: readonly string[],
  startWithTwoOptions: boolean
): ListenQuestion[] {
  const sequence = [...primaryWords, ...revisionWords];
  return sequence.map((raw, idx) => {
    const target = raw.toUpperCase();
    const count = startWithTwoOptions && idx < 2 ? 2 : 3;
    const pool = Array.from(
      new Set(distractorPool.map((w) => w.toUpperCase()).filter((w) => w !== target))
    );
    const picked: string[] = [];
    for (let i = 0; i < pool.length && picked.length < count - 1; i++) {
      picked.push(pool[(idx + i) % pool.length]);
    }
    const opts = [target, ...picked];
    // Deterministic rotation so target position varies cleanly
    const shift = idx % opts.length;
    const rotated = [...opts.slice(shift), ...opts.slice(0, shift)];
    return { target, options: rotated };
  });
}

const SATPIN_LETTERS_POOL = ['S', 'A', 'T', 'P', 'I', 'N'];

const OptionalTileBuilder: React.FC<{
  words: readonly string[];
  title: string;
  onDone: () => void;
  onBack: () => void;
}> = ({ words, title, onDone, onBack }) => {
  const [idx, setIdx] = useState(0);
  const [slots, setSlots] = useState<{ ch: string; tileIdx: number }[]>([]);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');

  const word = words[idx].toUpperCase();
  const letters = word.split('');

  const tiles = useMemo(() => {
    const extra = SATPIN_LETTERS_POOL.filter((l) => !letters.includes(l)).slice(0, 2);
    const combined = [...letters, ...extra];
    const shift = idx % combined.length;
    return [...combined.slice(shift), ...combined.slice(0, shift)];
  }, [word, idx]);

  const handleTapTile = (ch: string, tileIdx: number) => {
    if (feedback === 'correct') return;
    if (slots.some((s) => s.tileIdx === tileIdx)) return;
    if (slots.length >= letters.length) return;

    audioEngine.playSfx('pop');
    audioEngine.speakPhoneme(ch.toLowerCase());
    const next = [...slots, { ch, tileIdx }];
    setSlots(next);

    if (next.length === letters.length) {
      const built = next.map((s) => s.ch).join('');
      if (built === word) {
        setFeedback('correct');
        audioEngine.playSfx('correct');
        setTimeout(() => audioEngine.speakWord(word.toLowerCase()), 200);
      } else {
        setFeedback('wrong');
        audioEngine.playSfx('tryAgain');
        setTimeout(() => {
          setSlots([]);
          setFeedback('none');
        }, 700);
      }
    }
  };

  const handleNext = () => {
    if (idx + 1 < words.length) {
      setIdx((i) => i + 1);
      setSlots([]);
      setFeedback('none');
    } else {
      onDone();
    }
  };

  return (
    <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-5 sm:p-8 max-w-xl mx-auto flex flex-col items-center gap-6">
      <div className="w-full flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        <span className="px-3.5 py-1 rounded-full bg-violet-50 text-violet-700 font-extrabold text-xs uppercase tracking-wider">
          Optional · {title}
        </span>
        <span className="text-xs font-extrabold text-slate-500">
          {idx + 1} / {words.length}
        </span>
      </div>

      <button
        type="button"
        onClick={() => audioEngine.speakWord(word.toLowerCase())}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold text-base shadow-sm transition active:scale-95"
      >
        <Volume2 className="w-5 h-5" />
        <span>Play Word</span>
      </button>

      <div className="relative flex items-center justify-center gap-2.5">
        <AnswerConfetti active={feedback === 'correct'} />
        {letters.map((_, sIdx) => {
          const filled = slots[sIdx];
          return (
            <button
              key={sIdx}
              type="button"
              onClick={() =>
                filled &&
                feedback !== 'correct' &&
                setSlots((prev) => prev.filter((_, i) => i !== sIdx))
              }
              className={`w-16 h-20 rounded-2xl border-4 font-display text-4xl font-extrabold flex items-center justify-center transition ${
                feedback === 'correct'
                  ? 'animate-success-pop border-emerald-500 bg-emerald-50 text-emerald-700'
                  : feedback === 'wrong'
                    ? 'animate-shake-gentle border-rose-500 bg-rose-50 text-rose-700'
                    : filled
                      ? 'border-sky-500 bg-sky-50 text-sky-900'
                      : 'border-dashed border-slate-300 bg-slate-50 text-slate-300'
              }`}
            >
              {filled ? filled.ch : '_'}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {tiles.map((ch, tIdx) => {
          const used = slots.some((s) => s.tileIdx === tIdx);
          return (
            <button
              key={`${ch}-${tIdx}`}
              type="button"
              disabled={used || feedback === 'correct'}
              onClick={() => handleTapTile(ch, tIdx)}
              className={`w-14 h-14 rounded-2xl border-2 font-display text-2xl font-extrabold transition active:scale-95 ${
                used
                  ? 'border-slate-200 bg-slate-100 text-slate-300 cursor-not-allowed'
                  : 'border-slate-200 bg-white hover:border-sky-400 text-slate-900 shadow-sm'
              }`}
            >
              {ch}
            </button>
          );
        })}
      </div>

      {feedback === 'correct' && (
        <button
          type="button"
          onClick={handleNext}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#22C55E] hover:bg-emerald-500 text-white font-extrabold text-base shadow-sm transition active:scale-95"
        >
          <span>{idx + 1 < words.length ? 'Next Word' : 'Done'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export const SatpinLevelPlayer: React.FC<SatpinLevelPlayerProps> = ({
  step,
  levelNumber,
  completedWordIds,
  onWordCompleted,
  onOptionalComplete,
  onCompleteLevel,
  onBack,
}) => {
  const [optionalMode, setOptionalMode] = useState<'none' | 'build' | 'missing'>('none');

  // --- MEET / BLEND LEVELS (L3, L6, L9, L11, L13) ---
  if (
    step === 'g1-meet' ||
    step === 'g2-meet' ||
    step === 'g3-blend' ||
    step === 'g4-blend' ||
    step === 'g5-blend'
  ) {
    const wordsByStep: Record<typeof step, string[]> = {
      'g1-meet': [...SATPIN_GROUP1_WORDS],
      'g2-meet': [...SATPIN_GROUP2_WORDS],
      'g3-blend': [...SATPIN_GROUP3_WORDS],
      'g4-blend': [...SATPIN_GROUP4_WORDS, 'sat', 'tap'],
      'g5-blend': [...SATPIN_GROUP5_WORDS, 'sit', 'nap'],
    };
    const entries = makeSatpinWordEntries(`s1-${step}`, wordsByStep[step]);
    return (
      <Stage2WordLesson
        groupId={1}
        customWords={entries}
        specialWordNotes={step === 'g2-meet' ? SATPIN_SPECIAL_WORD_NOTES : undefined}
        badgeLabel={`Stage 1 · Level ${levelNumber} of ${SATPIN_ROADMAP_STEPS.length}`}
        backButtonLabel="Roadmap"
        summaryBackLabel="Roadmap"
        completeButtonLabel={`Complete Level ${levelNumber}`}
        completedEntryIds={completedWordIds}
        onWordCompleted={(id, w) => onWordCompleted(id, w)}
        onStartPractice={() => onCompleteLevel(wordsByStep[step])}
        onBackToGroups={onBack}
      />
    );
  }

  // --- OPTIONAL MODES (Build the Word / Missing Letter — never blocks progression) ---
  if (optionalMode === 'build') {
    const buildWords =
      step === 'g3-recognise'
        ? SATPIN_GROUP3_WORDS
        : step === 'g4-recognise'
          ? SATPIN_GROUP4_WORDS
          : step === 'g5-recognise'
            ? (['sit', 'pin', 'pan', 'tap', 'tin'] as const)
            : step === 'g6-revision'
              ? SATPIN_GROUP6_WORDS
              : ['sat', 'pin', 'tap', 'sit'];
    return (
      <OptionalTileBuilder
        words={buildWords}
        title="Build the Word"
        onDone={() => {
          onOptionalComplete(`${step}-build`, [...buildWords]);
          setOptionalMode('none');
        }}
        onBack={() => setOptionalMode('none')}
      />
    );
  }

  if (optionalMode === 'missing') {
    const specsByStep =
      step === 'g5-recognise'
        ? [
            { word: 'sit', template: 'S _ T', missing: 'I', options: ['I', 'B', 'C'] as [string, string, string] },
            { word: 'pin', template: 'P _ N', missing: 'I', options: ['I', 'B', 'C'] as [string, string, string] },
            { word: 'pan', template: 'P _ N', missing: 'A', options: ['A', 'B', 'C'] as [string, string, string] },
            { word: 'tap', template: 'T _ P', missing: 'A', options: ['A', 'B', 'C'] as [string, string, string] },
            { word: 'tin', template: 'T _ N', missing: 'I', options: ['I', 'B', 'C'] as [string, string, string] },
          ]
        : [
            { word: 'tan', template: 'T _ N', missing: 'A', options: ['A', 'B', 'C'] as [string, string, string] },
            { word: 'tin', template: 'T _ N', missing: 'I', options: ['I', 'B', 'C'] as [string, string, string] },
            { word: 'sin', template: 'S _ N', missing: 'I', options: ['I', 'B', 'C'] as [string, string, string] },
            { word: 'nit', template: 'N _ T', missing: 'I', options: ['I', 'B', 'C'] as [string, string, string] },
          ];
    const items = makeSatpinMissingLetterItems(step, specsByStep);
    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8 max-w-xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setOptionalMode('none')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <span className="px-3 py-1 rounded-full bg-violet-50 text-violet-700 font-extrabold text-xs uppercase">
            Optional · Missing Letter
          </span>
        </div>
        <MissingLetterActivity
          groupId={1}
          questions={items}
          onQuestionResult={() => {}}
          onComplete={() => {
            onOptionalComplete(`${step}-missing`, items.map((i) => i.targetWord.toLowerCase()));
            setOptionalMode('none');
          }}
        />
      </div>
    );
  }

  // --- LISTEN & RECOGNISE LEVELS (L4, L7, L10, L12) ---
  if (
    step === 'g1-recognise' ||
    step === 'g2-recognise' ||
    step === 'g3-recognise' ||
    step === 'g4-recognise'
  ) {
    return (
      <ListenRecogniseLevel
        step={step}
        levelNumber={levelNumber}
        onOpenOptionalBuild={() => setOptionalMode('build')}
        onCompleteLevel={onCompleteLevel}
        onBack={onBack}
      />
    );
  }

  // --- VISUAL RECOGNITION LEVEL (Level 12: sit, pin, pan, tap, tin) ---
  if (step === 'g5-recognise') {
    return (
      <VisualRecognitionLevel
        levelNumber={levelNumber}
        onOpenOptionalMissing={() => setOptionalMode('missing')}
        onOpenOptionalBuild={() => setOptionalMode('build')}
        onCompleteLevel={onCompleteLevel}
        onBack={onBack}
      />
    );
  }

  // --- LEVEL 15: GROUP 6 FINAL REVISION (TAN, TIN, SIN, NIT + MIXED REVIEW) ---
  if (step === 'g6-revision') {
    return (
      <Group6RevisionLevel
        completedWordIds={completedWordIds}
        onWordCompleted={onWordCompleted}
        onOpenOptionalMissing={() => setOptionalMode('missing')}
        onOpenOptionalBuild={() => setOptionalMode('build')}
        onCompleteLevel={onCompleteLevel}
        onBack={onBack}
      />
    );
  }

  // --- LEVEL 16: SATPIN MASTERY (GENTLE MIXED REVIEW — NO TIMERS, NO NEW WORDS) ---
  return (
    <SatpinMasteryLevel
      onOpenOptionalBuild={() => setOptionalMode('build')}
      onCompleteLevel={onCompleteLevel}
      onBack={onBack}
    />
  );
};

interface ListenRecogniseLevelProps {
  step: 'g1-recognise' | 'g2-recognise' | 'g3-recognise' | 'g4-recognise';
  levelNumber: number;
  onOpenOptionalBuild: () => void;
  onCompleteLevel: (words: string[]) => void;
  onBack: () => void;
}

const ListenRecogniseLevel: React.FC<ListenRecogniseLevelProps> = ({
  step,
  levelNumber,
  onOpenOptionalBuild,
  onCompleteLevel,
  onBack,
}) => {
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [attempts, setAttempts] = useState(0);

  const questions = useMemo(() => {
    if (step === 'g1-recognise') {
      return buildListenQuestions(SATPIN_GROUP1_WORDS, [], SATPIN_GROUP1_WORDS, true);
    }
    if (step === 'g2-recognise') {
      return buildListenQuestions(
        SATPIN_GROUP2_WORDS,
        [],
        SATPIN_GROUP2_WORDS,
        true
      );
    }
    if (step === 'g3-recognise') {
      return buildListenQuestions(SATPIN_GROUP3_WORDS, [], SATPIN_GROUP3_WORDS, false);
    }
    return buildListenQuestions(
      SATPIN_GROUP4_WORDS,
      ['sat', 'tap'],
      [...SATPIN_GROUP4_WORDS, ...SATPIN_GROUP3_WORDS],
      false
    );
  }, [step]);

  const currentQ = questions[qIdx];
  const hasOptionalBuild = step === 'g3-recognise' || step === 'g4-recognise';

  useEffect(() => {
    const timer = setTimeout(() => {
      audioEngine.speakWord(currentQ.target.toLowerCase());
    }, 180);
    return () => {
      clearTimeout(timer);
      audioEngine.stopSpeech();
    };
  }, [qIdx, currentQ.target]);

  const handlePick = (opt: string) => {
    if (feedback === 'correct') return;
    setSelectedOpt(opt);
    setAttempts((a) => a + 1);
    if (opt === currentQ.target) {
      setFeedback('correct');
      audioEngine.playSfx('correct');
      audioEngine.speakWord(currentQ.target.toLowerCase());
    } else {
      setFeedback('wrong');
      audioEngine.playSfx('tryAgain');
    }
  };

  const handleNext = () => {
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1);
      setSelectedOpt(null);
      setFeedback('none');
      setAttempts(0);
    } else {
      onCompleteLevel(questions.map((q) => q.target.toLowerCase()));
    }
  };

  return (
    <>
      <ListenAndTapBackground />
      <div className="relative z-10 min-h-[calc(100vh-5rem)] flex flex-col items-center justify-between gap-4 py-2">
        <div className="w-full max-w-[660px] flex items-center justify-between gap-3 rounded-3xl bg-white/80 backdrop-blur-md border border-white/90 shadow-sm px-3.5 py-2.5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white/90 hover:bg-white text-[#172554] font-bold text-sm transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Roadmap</span>
          </button>
          {hasOptionalBuild && (
            <button
              type="button"
              onClick={onOpenOptionalBuild}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-violet-50 hover:bg-violet-100 text-violet-700 font-bold text-xs sm:text-sm transition"
            >
              <Puzzle className="w-4 h-4" />
              <span>Optional: Build Word</span>
            </button>
          )}
        </div>

        <ListenAndTapShell
          stageLabel={`Stage 1 · Level ${levelNumber} of ${SATPIN_ROADMAP_STEPS.length}`}
          questionIndex={qIdx}
          totalQuestions={questions.length}
          options={currentQ.options}
          selectedOption={selectedOpt}
          targetWord={currentQ.target}
          feedback={feedback}
          attempts={attempts}
          onPlayWord={() => audioEngine.speakWord(currentQ.target.toLowerCase())}
          onPickOption={handlePick}
          onNext={handleNext}
          nextLabel={qIdx === questions.length - 1 ? `Complete Level ${levelNumber}` : 'Next Word'}
        />
      </div>
    </>
  );
};

interface VisualRecognitionLevelProps {
  levelNumber: number;
  onOpenOptionalMissing: () => void;
  onOpenOptionalBuild: () => void;
  onCompleteLevel: (words: string[]) => void;
  onBack: () => void;
}

const VisualRecognitionLevel: React.FC<VisualRecognitionLevelProps> = ({
  levelNumber,
  onOpenOptionalMissing,
  onOpenOptionalBuild,
  onCompleteLevel,
  onBack,
}) => {
  const items = useMemo(
    () =>
      makeSatpinVisualItems(
        5,
        ['sit', 'pin', 'pan', 'tap', 'tin'],
        ['sit', 'pin', 'pan', 'tap', 'tin']
      ),
    []
  );

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8 max-w-2xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 font-extrabold text-xs uppercase tracking-wider">
          Stage 1 · Level {levelNumber} of {SATPIN_ROADMAP_STEPS.length}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenOptionalMissing}
            className="px-3 py-1.5 rounded-full bg-violet-50 hover:bg-violet-100 text-violet-700 font-bold text-xs transition"
          >
            Optional: Missing Letter
          </button>
          <button
            type="button"
            onClick={onOpenOptionalBuild}
            className="px-3 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs transition"
          >
            Optional: Build
          </button>
        </div>
      </div>

      <LookListenLearnActivity
        groupId={1}
        customItems={items}
        onQuestionResult={() => {}}
        onComplete={() => onCompleteLevel(items.map((i) => i.word.toLowerCase()))}
        onDone={() => onCompleteLevel(items.map((i) => i.word.toLowerCase()))}
      />
    </div>
  );
};

interface Group6RevisionLevelProps {
  completedWordIds: string[];
  onWordCompleted: (wordId: string, word: string) => void;
  onOpenOptionalMissing: () => void;
  onOpenOptionalBuild: () => void;
  onCompleteLevel: (words: string[]) => void;
  onBack: () => void;
}

const Group6RevisionLevel: React.FC<Group6RevisionLevelProps> = ({
  completedWordIds,
  onWordCompleted,
  onOpenOptionalMissing,
  onOpenOptionalBuild,
  onCompleteLevel,
  onBack,
}) => {
  const [subPhase, setSubPhase] = useState<'part1' | 'part2'>('part1');
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [attempts, setAttempts] = useState(0);

  const revQuestions = useMemo(
    () =>
      buildListenQuestions(
        SATPIN_GROUP6_WORDS,
        ['at', 'sat', 'sit', 'pan'],
        SATPIN_ALL_WORDS,
        false
      ),
    []
  );

  useEffect(() => {
    if (subPhase !== 'part2') return;
    const target = revQuestions[qIdx]?.target;
    if (!target) return;
    const timer = setTimeout(() => {
      audioEngine.speakWord(target.toLowerCase());
    }, 180);
    return () => {
      clearTimeout(timer);
      audioEngine.stopSpeech();
    };
  }, [subPhase, qIdx, revQuestions]);

  if (subPhase === 'part1') {
    const entries = makeSatpinWordEntries('s1-g6', SATPIN_GROUP6_WORDS);
    return (
      <Stage2WordLesson
        groupId={1}
        customWords={entries}
        badgeLabel="Stage 1 · Level 13 · Group 6 Blending"
        backButtonLabel="Roadmap"
        summaryBackLabel="Roadmap"
        completeButtonLabel="Continue to Mixed Revision"
        completedEntryIds={completedWordIds}
        onWordCompleted={(id, w) => onWordCompleted(id, w)}
        onStartPractice={() => {
          setQIdx(0);
          setSelectedOpt(null);
          setFeedback('none');
          setSubPhase('part2');
        }}
        onBackToGroups={onBack}
      />
    );
  }

  const currentQ = revQuestions[qIdx];

  return (
    <>
      <ListenAndTapBackground />
      <div className="relative z-10 min-h-[calc(100vh-5rem)] flex flex-col items-center justify-between gap-4 py-2">
        <div className="w-full max-w-[660px] flex items-center justify-between gap-3 rounded-3xl bg-white/80 backdrop-blur-md border border-white/90 shadow-sm px-3.5 py-2.5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white/90 hover:bg-white text-[#172554] font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Roadmap</span>
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenOptionalMissing}
              className="px-3 py-1.5 rounded-full bg-violet-50 hover:bg-violet-100 text-violet-700 font-bold text-xs"
            >
              Optional: Missing Letter
            </button>
            <button
              type="button"
              onClick={onOpenOptionalBuild}
              className="px-3 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs"
            >
              Optional: Build
            </button>
          </div>
        </div>

        <ListenAndTapShell
          stageLabel="Stage 1 · Level 13 · Final Revision"
          questionIndex={qIdx}
          totalQuestions={revQuestions.length}
          options={currentQ.options}
          selectedOption={selectedOpt}
          targetWord={currentQ.target}
          feedback={feedback}
          attempts={attempts}
          onPlayWord={() => audioEngine.speakWord(currentQ.target.toLowerCase())}
          onPickOption={(opt) => {
            if (feedback === 'correct') return;
            setSelectedOpt(opt);
            setAttempts((a) => a + 1);
            if (opt === currentQ.target) {
              setFeedback('correct');
              audioEngine.playSfx('correct');
              audioEngine.speakWord(currentQ.target.toLowerCase());
            } else {
              setFeedback('wrong');
              audioEngine.playSfx('tryAgain');
            }
          }}
          onNext={() => {
            if (qIdx + 1 < revQuestions.length) {
              setQIdx((i) => i + 1);
              setSelectedOpt(null);
              setFeedback('none');
              setAttempts(0);
            } else {
              onCompleteLevel([...SATPIN_GROUP6_WORDS]);
            }
          }}
          nextLabel={qIdx === revQuestions.length - 1 ? 'Complete Level 13' : 'Next Word'}
        />
      </div>
    </>
  );
};

interface SatpinMasteryLevelProps {
  onOpenOptionalBuild: () => void;
  onCompleteLevel: (words: string[]) => void;
  onBack: () => void;
}

const SatpinMasteryLevel: React.FC<SatpinMasteryLevelProps> = ({
  onOpenOptionalBuild,
  onCompleteLevel,
  onBack,
}) => {
  const [subPhase, setSubPhase] = useState<'part1' | 'part2'>('part1');
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [attempts, setAttempts] = useState(0);

  const masteryListen = useMemo(
    () =>
      buildListenQuestions(
        ['at', 'as', 'sat', 'sip', 'pan', 'tin'],
        [],
        SATPIN_ALL_WORDS,
        false
      ),
    []
  );
  const masteryVisuals = useMemo(
    () =>
      makeSatpinVisualItems(
        6,
        ['in', 'tap', 'sit', 'pin', 'tan', 'nit'],
        SATPIN_ALL_WORDS
      ),
    []
  );

  useEffect(() => {
    if (subPhase !== 'part1') return;
    const target = masteryListen[qIdx]?.target;
    if (!target) return;
    const timer = setTimeout(() => {
      audioEngine.speakWord(target.toLowerCase());
    }, 180);
    return () => {
      clearTimeout(timer);
      audioEngine.stopSpeech();
    };
  }, [subPhase, qIdx, masteryListen]);

  if (subPhase === 'part1') {
    const currentQ = masteryListen[qIdx];
    return (
      <>
        <ListenAndTapBackground />
        <div className="relative z-10 min-h-[calc(100vh-5rem)] flex flex-col items-center justify-between gap-4 py-2">
          <div className="w-full max-w-[660px] flex items-center justify-between gap-3 rounded-3xl bg-white/80 backdrop-blur-md border border-white/90 shadow-sm px-3.5 py-2.5">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white/90 hover:bg-white text-[#172554] font-bold text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Roadmap</span>
            </button>
            <button
              type="button"
              onClick={onOpenOptionalBuild}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-violet-50 hover:bg-violet-100 text-violet-700 font-bold text-xs sm:text-sm"
            >
              <Sparkles className="w-4 h-4" />
              <span>Optional: Tile Spelling</span>
            </button>
          </div>

          <ListenAndTapShell
            stageLabel="Stage 1 · Level 14 · SATPIN Mastery"
            questionIndex={qIdx}
            totalQuestions={masteryListen.length}
            options={currentQ.options}
            selectedOption={selectedOpt}
            targetWord={currentQ.target}
            feedback={feedback}
            attempts={attempts}
            onPlayWord={() => audioEngine.speakWord(currentQ.target.toLowerCase())}
            onPickOption={(opt) => {
              if (feedback === 'correct') return;
              setSelectedOpt(opt);
              setAttempts((a) => a + 1);
              if (opt === currentQ.target) {
                setFeedback('correct');
                audioEngine.playSfx('correct');
                audioEngine.speakWord(currentQ.target.toLowerCase());
              } else {
                setFeedback('wrong');
                audioEngine.playSfx('tryAgain');
              }
            }}
            onNext={() => {
              if (qIdx + 1 < masteryListen.length) {
                setQIdx((i) => i + 1);
                setSelectedOpt(null);
                setFeedback('none');
                setAttempts(0);
              } else {
                setSubPhase('part2');
              }
            }}
            nextLabel={qIdx === masteryListen.length - 1 ? 'Continue to Visual Match' : 'Next Word'}
          />
        </div>
      </>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8 max-w-2xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs uppercase tracking-wider">
          <Check className="w-3.5 h-3.5" />
          <span>Stage 1 · Level 14 · SATPIN Mastery</span>
        </span>
        <button
          type="button"
          onClick={onOpenOptionalBuild}
          className="px-3 py-1.5 rounded-full bg-violet-50 hover:bg-violet-100 text-violet-700 font-bold text-xs"
        >
          Optional: Tile Spelling
        </button>
      </div>

      <LookListenLearnActivity
        groupId={1}
        customItems={masteryVisuals}
        onQuestionResult={() => {}}
        onComplete={() => onCompleteLevel(SATPIN_ALL_WORDS)}
        onDone={() => onCompleteLevel(SATPIN_ALL_WORDS)}
      />
    </div>
  );
};
