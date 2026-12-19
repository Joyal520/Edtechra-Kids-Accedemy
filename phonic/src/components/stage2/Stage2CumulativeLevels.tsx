import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import { STAGE2_CUMULATIVE_SOUNDS } from './stage2Config';
import { STAGE2_ALL_WORDS, STAGE2_WORD_GROUPS } from './stage2WordGroups';
import { STAGE2_WORD_PRACTICE } from './stage2WordPracticeConfig';
import { ListenAndTapActivity } from './ListenAndTapActivity';
import { MissingLetterActivity } from './MissingLetterActivity';
import { Stage2WordLesson } from './Stage2WordLesson';
import { Stage2PictureAssessment } from './Stage2PictureAssessment';

interface Stage2RevisionProps {
  weakWords?: string[];
  onComplete: (words: string[]) => void;
  onBack: () => void;
}

export const Stage2GrowingSoundsRevision: React.FC<Stage2RevisionProps> = ({
  weakWords = [],
  onComplete,
  onBack,
}) => {
  const [phase, setPhase] = useState<'sounds' | 'listen' | 'missing' | 'blend'>('sounds');
  const [soundIdx, setSoundIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');

  const soundQuestions = useMemo(() => {
    const order = ['m', 'd', 'g', 'o', 's', 'a', 't', 'p', 'i', 'n'];
    return order.map((target, idx) => {
      const d1 = order[(idx + 2) % order.length];
      const d2 = order[(idx + 5) % order.length];
      return {
        target,
        targetUpper: target.toUpperCase(),
        options: [target.toUpperCase(), d1.toUpperCase(), d2.toUpperCase()].sort((a, b) =>
          a.localeCompare(b)
        ),
      };
    });
  }, []);

  const listenQuestions = useMemo(() => {
    const base = [
      STAGE2_WORD_PRACTICE[1].listenAndTap[0],
      STAGE2_WORD_PRACTICE[2].listenAndTap[1],
      STAGE2_WORD_PRACTICE[3].listenAndTap[3],
      STAGE2_WORD_PRACTICE[4].listenAndTap[0],
      STAGE2_WORD_PRACTICE[5].listenAndTap[0],
      STAGE2_WORD_PRACTICE[6].listenAndTap[2],
    ];
    const extraWeak = weakWords
      .map((w) =>
        Object.values(STAGE2_WORD_PRACTICE)
          .flatMap((g) => g.listenAndTap)
          .find((q) => q.targetWord.toLowerCase() === w.toLowerCase())
      )
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .slice(0, 2);
    return [...extraWeak, ...base].slice(0, 6).map((q, i) => ({
      ...q,
      id: `s2-rev-lt-${i + 1}-${q.targetWord}`,
    }));
  }, [weakWords]);

  const missingQuestions = useMemo(
    () =>
      [
        STAGE2_WORD_PRACTICE[1].missingLetter[0],
        STAGE2_WORD_PRACTICE[2].missingLetter[1],
        STAGE2_WORD_PRACTICE[3].missingLetter[3],
        STAGE2_WORD_PRACTICE[4].missingLetter[0],
        STAGE2_WORD_PRACTICE[5].missingLetter[2],
        STAGE2_WORD_PRACTICE[6].missingLetter[1],
      ].map((q, i) => ({
        ...q,
        id: `s2-rev-ml-${i + 1}-${q.targetWord}`,
      })),
    []
  );

  const blendWords = useMemo(() => {
    const picks = [
      STAGE2_WORD_GROUPS[0].words[0],
      STAGE2_WORD_GROUPS[1].words[0],
      STAGE2_WORD_GROUPS[2].words[3],
      STAGE2_WORD_GROUPS[3].words[0],
      STAGE2_WORD_GROUPS[4].words[0],
      STAGE2_WORD_GROUPS[5].words[2],
    ];
    return picks;
  }, []);

  useEffect(() => {
    if (phase !== 'sounds') return;
    const q = soundQuestions[soundIdx];
    const t = setTimeout(() => audioEngine.speakPhoneme(q.target), 180);
    return () => {
      clearTimeout(t);
      audioEngine.stopSpeech();
    };
  }, [phase, soundIdx, soundQuestions]);

  if (phase === 'sounds') {
    const q = soundQuestions[soundIdx];
    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-5 sm:p-8 max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Roadmap</span>
          </button>
          <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 font-extrabold text-xs uppercase tracking-wider">
            Stage 2 · Level 16 · Sound Revision ({soundIdx + 1}/{soundQuestions.length})
          </span>
        </div>

        <div className="text-center space-y-3">
          <p className="text-base sm:text-lg font-extrabold text-slate-700">
            Listen and tap the matching letter sound!
          </p>
          <button
            type="button"
            onClick={() => audioEngine.speakPhoneme(q.target)}
            className="inline-flex items-center gap-2.5 px-6 py-4 rounded-3xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold text-lg shadow-sm active:scale-95 transition"
          >
            <Volume2 className="w-6 h-6" />
            <span>Play Sound</span>
          </button>
        </div>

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
                  if (opt === q.targetUpper) {
                    setFeedback('correct');
                    audioEngine.playSfx('correct');
                  } else {
                    setFeedback('wrong');
                    audioEngine.playSfx('tryAgain');
                  }
                }}
                className={`relative h-28 rounded-3xl border-4 font-display text-5xl font-extrabold flex items-center justify-center transition-all ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105 shadow-md'
                    : isWrong
                      ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                      : 'bg-white border-slate-200 hover:border-sky-300 text-slate-900 shadow-sm active:scale-95'
                }`}
              >
                {isCorrect && <AnswerConfetti active={isCorrect} />}
                {opt}
              </button>
            );
          })}
        </div>

        {feedback === 'correct' && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                setPicked(null);
                setFeedback('none');
                if (soundIdx + 1 < soundQuestions.length) {
                  setSoundIdx((i) => i + 1);
                } else {
                  setPhase('listen');
                }
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-base shadow-sm active:scale-95 transition"
            >
              <span>
                {soundIdx + 1 < soundQuestions.length ? 'Next Sound' : 'Continue to Word Revision'}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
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
          <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 font-extrabold text-xs uppercase tracking-wider">
            Stage 2 · Level 16 · Mixed Listen &amp; Tap
          </span>
        </div>
        <ListenAndTapActivity
          groupId={1}
          stageLabel="Stage 2 · Level 16 · Revision"
          questions={listenQuestions}
          onQuestionResult={() => {}}
          onComplete={() => setPhase('missing')}
        />
      </div>
    );
  }

  if (phase === 'missing') {
    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8 max-w-2xl mx-auto space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Roadmap</span>
          </button>
          <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 font-extrabold text-xs uppercase tracking-wider">
            Stage 2 · Level 16 · Mixed Missing Letter
          </span>
        </div>
        <MissingLetterActivity
          groupId={1}
          questions={missingQuestions}
          onQuestionResult={() => {}}
          onComplete={() => setPhase('blend')}
        />
      </div>
    );
  }

  return (
    <Stage2WordLesson
      groupId={1}
      customWords={blendWords}
      badgeLabel="Stage 2 · Level 16 · Guided Blending Review"
      backButtonLabel="Roadmap"
      summaryBackLabel="Roadmap"
      completeButtonLabel="Complete Level 16"
      completedEntryIds={[]}
      onWordCompleted={() => {}}
      onStartPractice={() => onComplete(STAGE2_ALL_WORDS)}
      onBackToGroups={onBack}
    />
  );
};

interface Stage2MasteryProps {
  onComplete: (words: string[]) => void;
  onBack: () => void;
}

export const Stage2MasteryAssessment: React.FC<Stage2MasteryProps> = ({
  onComplete,
  onBack,
}) => {
  const [phase, setPhase] = useState<'sounds' | 'cases' | 'listen' | 'missing' | 'pictures'>('sounds');
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');

  const soundChecks = useMemo(() => {
    const order = ['m', 'd', 'g', 'o', ...STAGE2_CUMULATIVE_SOUNDS.slice(0, 4)];
    return order.map((target, i) => {
      const d1 = STAGE2_CUMULATIVE_SOUNDS[(i + 3) % STAGE2_CUMULATIVE_SOUNDS.length];
      const d2 = STAGE2_CUMULATIVE_SOUNDS[(i + 6) % STAGE2_CUMULATIVE_SOUNDS.length];
      return {
        target,
        targetUpper: target.toUpperCase(),
        options: Array.from(
          new Set([target.toUpperCase(), d1.toUpperCase(), d2.toUpperCase()])
        ).sort(),
      };
    });
  }, []);

  const caseChecks = useMemo(
    () => [
      { upper: 'M', target: 'm', options: ['m', 'd', 'g'] },
      { upper: 'D', target: 'd', options: ['g', 'd', 'o'] },
      { upper: 'G', target: 'g', options: ['m', 'o', 'g'] },
      { upper: 'O', target: 'o', options: ['o', 'd', 'm'] },
    ],
    []
  );

  const masteryListen = useMemo(
    () =>
      [
        STAGE2_WORD_PRACTICE[1].listenAndTap[1],
        STAGE2_WORD_PRACTICE[2].listenAndTap[0],
        STAGE2_WORD_PRACTICE[3].listenAndTap[2],
        STAGE2_WORD_PRACTICE[4].listenAndTap[0],
        STAGE2_WORD_PRACTICE[5].listenAndTap[1],
        STAGE2_WORD_PRACTICE[6].listenAndTap[0],
      ].map((q, i) => ({ ...q, id: `s2-m-lt-${i + 1}` })),
    []
  );

  const masteryMissing = useMemo(
    () =>
      [
        STAGE2_WORD_PRACTICE[1].missingLetter[0],
        STAGE2_WORD_PRACTICE[3].missingLetter[3],
        STAGE2_WORD_PRACTICE[4].missingLetter[0],
        STAGE2_WORD_PRACTICE[5].missingLetter[0],
        STAGE2_WORD_PRACTICE[6].missingLetter[2],
      ].map((q, i) => ({ ...q, id: `s2-m-ml-${i + 1}` })),
    []
  );

  useEffect(() => {
    if (phase !== 'sounds') return;
    const q = soundChecks[idx];
    if (!q) return;
    const t = setTimeout(() => audioEngine.speakPhoneme(q.target), 180);
    return () => {
      clearTimeout(t);
      audioEngine.stopSpeech();
    };
  }, [phase, idx, soundChecks]);

  if (phase === 'sounds') {
    const q = soundChecks[idx];
    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-5 sm:p-8 max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Roadmap</span>
          </button>
          <span className="px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-extrabold text-xs uppercase tracking-wider">
            Stage 2 · Level 17 · Mastery Sounds ({idx + 1}/{soundChecks.length})
          </span>
        </div>

        <div className="text-center space-y-3">
          <p className="text-base sm:text-lg font-extrabold text-slate-700">
            Listen carefully and tap the sound!
          </p>
          <button
            type="button"
            onClick={() => audioEngine.speakPhoneme(q.target)}
            className="inline-flex items-center gap-2.5 px-6 py-4 rounded-3xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold text-lg shadow-sm active:scale-95 transition"
          >
            <Volume2 className="w-6 h-6" />
            <span>Play Sound</span>
          </button>
        </div>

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
                  if (opt === q.targetUpper) {
                    setFeedback('correct');
                    audioEngine.playSfx('correct');
                  } else {
                    setFeedback('wrong');
                    audioEngine.playSfx('tryAgain');
                  }
                }}
                className={`relative h-28 rounded-3xl border-4 font-display text-5xl font-extrabold flex items-center justify-center transition-all ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105 shadow-md'
                    : isWrong
                      ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                      : 'bg-white border-slate-200 hover:border-sky-300 text-slate-900 shadow-sm active:scale-95'
                }`}
              >
                {isCorrect && <AnswerConfetti active={isCorrect} />}
                {opt}
              </button>
            );
          })}
        </div>

        {feedback === 'correct' && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                setPicked(null);
                setFeedback('none');
                if (idx + 1 < soundChecks.length) {
                  setIdx((i) => i + 1);
                } else {
                  setIdx(0);
                  setPhase('cases');
                }
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-base shadow-sm active:scale-95 transition"
            >
              <span>{idx + 1 < soundChecks.length ? 'Next Sound' : 'Match Letter Cases'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    );
  }

  if (phase === 'cases') {
    const q = caseChecks[idx];
    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-5 sm:p-8 max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Roadmap</span>
          </button>
          <span className="px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-extrabold text-xs uppercase tracking-wider">
            Stage 2 · Level 17 · Uppercase &amp; Lowercase ({idx + 1}/{caseChecks.length})
          </span>
        </div>

        <div className="text-center space-y-3">
          <p className="text-base sm:text-lg font-extrabold text-slate-700">
            Find the matching lowercase letter for:
          </p>
          <div className="inline-flex items-center justify-center w-28 h-28 rounded-3xl bg-sky-50 border-4 border-sky-200 font-display text-6xl font-extrabold text-sky-700">
            {q.upper}
          </div>
        </div>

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
                  if (opt === q.target) {
                    setFeedback('correct');
                    audioEngine.playSfx('correct');
                    audioEngine.speakPhoneme(opt);
                  } else {
                    setFeedback('wrong');
                    audioEngine.playSfx('tryAgain');
                  }
                }}
                className={`relative h-28 rounded-3xl border-4 font-display text-5xl font-extrabold flex items-center justify-center transition-all ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105 shadow-md'
                    : isWrong
                      ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                      : 'bg-white border-slate-200 hover:border-sky-300 text-slate-900 shadow-sm active:scale-95'
                }`}
              >
                {isCorrect && <AnswerConfetti active={isCorrect} />}
                {opt}
              </button>
            );
          })}
        </div>

        {feedback === 'correct' && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                setPicked(null);
                setFeedback('none');
                if (idx + 1 < caseChecks.length) {
                  setIdx((i) => i + 1);
                } else {
                  setPhase('listen');
                }
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-base shadow-sm active:scale-95 transition"
            >
              <span>{idx + 1 < caseChecks.length ? 'Next Letter' : 'Word Recognition'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    );
  }

  if (phase === 'listen') {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <ListenAndTapActivity
          groupId={1}
          stageLabel="Stage 2 · Level 17 · Mastery Words"
          questions={masteryListen}
          onQuestionResult={() => {}}
          onComplete={() => setPhase('missing')}
        />
      </div>
    );
  }

  if (phase === 'missing') {
    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-8 max-w-2xl mx-auto">
        <MissingLetterActivity
          groupId={1}
          questions={masteryMissing}
          onQuestionResult={() => {}}
          onComplete={() => setPhase('pictures')}
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="max-w-2xl mx-auto flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-800 font-extrabold text-xs uppercase">
        <Sparkles className="w-4 h-4" />
        <span>Final Step · Picture Check</span>
      </div>
      <Stage2PictureAssessment
        onQuestionResult={() => {}}
        onComplete={() => onComplete(STAGE2_ALL_WORDS)}
        onBackToRoadmap={() => onComplete(STAGE2_ALL_WORDS)}
      />
    </div>
  );
};
