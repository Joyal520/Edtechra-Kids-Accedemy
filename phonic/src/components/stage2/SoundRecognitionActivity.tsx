import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import type { AlphabetLetterConfig } from './stage2Config';

interface SoundRecognitionActivityProps {
  config: AlphabetLetterConfig;
  onComplete: (stats: { attempts: number; accuracy: number; timeSpentMs: number }) => void;
}

interface QuestionItem {
  target: string;
  choices: string[]; // display choices
}

function buildRandomizedQuestions(config: AlphabetLetterConfig): QuestionItem[] {
  const upperTarget = config.upper;
  const lowerTarget = config.letter;
  const u1 = config.distractors.map((d) => d.toUpperCase());
  const u2 = config.extraDistractors.map((d) => d.toUpperCase());
  const l1 = config.distractors.map((d) => d.toLowerCase());
  const l2 = config.extraDistractors.map((d) => d.toLowerCase());

  // Q1: Uppercase recognition, Q2: Lowercase recognition, Q3: Uppercase or Lowercase
  const specs: { target: string; pair: [string, string] }[] = [
    { target: upperTarget, pair: [u1[0] ?? 'M', u1[1] ?? 'S'] },
    { target: lowerTarget, pair: [l1[0] ?? 'm', l2[0] ?? 't'] },
    { target: upperTarget, pair: [u2[1] ?? 'A', u1[1] ?? 'S'] },
  ];

  // Randomize target index across 0, 1, 2 so target appears in all 3 positions
  const targetPositions = [0, 1, 2];
  for (let i = targetPositions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [targetPositions[i], targetPositions[j]] = [targetPositions[j], targetPositions[i]];
  }

  return specs.map(({ target, pair: [distA, distB] }, idx) => {
    const pos = targetPositions[idx];
    const others = Math.random() > 0.5 ? [distA, distB] : [distB, distA];
    const choices = [...others];
    choices.splice(pos, 0, target);
    return { target, choices };
  });
}

export const SoundRecognitionActivity: React.FC<SoundRecognitionActivityProps> = ({
  config,
  onComplete,
}) => {
  const questions = useMemo(() => buildRandomizedQuestions(config), [config]);
  const [qIdx, setQIdx] = useState(0);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [wrongChoices, setWrongChoices] = useState<string[]>([]);

  const attemptsRef = useRef(0);
  const correctRef = useRef(0);
  const startTimeRef = useRef(Date.now());

  useEffect(() => {
    setQIdx(0);
    setStatus('idle');
    setWrongChoices([]);
    attemptsRef.current = 0;
    correctRef.current = 0;
    startTimeRef.current = Date.now();
  }, [config.id]);

  useEffect(() => {
    setStatus('idle');
    setWrongChoices([]);
    const timer = window.setTimeout(() => {
      audioEngine.speakPhoneme(config.audio);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [qIdx, config.audio]);

  const currentQ = questions[qIdx];

  const handlePick = (choice: string) => {
    if (status === 'correct') return;
    attemptsRef.current += 1;

    if (choice === currentQ.target) {
      correctRef.current += 1;
      setStatus('correct');
      audioEngine.playSfx('correct');
      audioEngine.playEncouragement('correct', { delayMs: 260 });
    } else {
      setStatus('wrong');
      setWrongChoices((prev) => (prev.includes(choice) ? prev : [...prev, choice]));
      audioEngine.playSfx('tryAgain');
      window.setTimeout(() => {
        audioEngine.speakPhoneme(config.audio);
      }, 260);
    }
  };

  const handleNext = () => {
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1);
    } else {
      const attempts = Math.max(1, attemptsRef.current);
      const accuracy = Math.round((correctRef.current / attempts) * 100);
      onComplete({
        attempts,
        accuracy,
        timeSpentMs: Date.now() - startTimeRef.current,
      });
    }
  };

  const isLast = qIdx === questions.length - 1;

  return (
    <div className="flex flex-col items-center justify-between min-h-[420px] py-4 px-4 gap-6">
      {/* Question Counter */}
      <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
        Question {qIdx + 1} of {questions.length}
      </div>

      {/* Sound Button & Question */}
      <div className="flex flex-col items-center gap-4 text-center">
        <button
          type="button"
          onClick={() => audioEngine.speakPhoneme(config.audio)}
          aria-label="Play letter sound"
          className="w-24 h-24 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-900 shadow-lg flex items-center justify-center transition"
        >
          <Volume2 className="w-11 h-11" />
        </button>

        <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-800">
          Which letter makes this sound?
        </h2>
      </div>

      {/* Three Randomized Choices */}
      <div className="grid grid-cols-3 gap-3 sm:gap-5 w-full max-w-md">
        {currentQ.choices.map((choice) => {
          const isRight = status === 'correct' && choice === currentQ.target;
          const isTriedWrong = wrongChoices.includes(choice);
          return (
            <button
              key={choice}
              type="button"
              onClick={() => handlePick(choice)}
              className={`relative min-h-[96px] sm:min-h-[112px] rounded-3xl border-4 font-display text-4xl sm:text-5xl font-extrabold transition active:scale-95 ${
                isRight
                  ? 'animate-success-pop border-emerald-500 bg-emerald-50 text-emerald-700 scale-105 shadow-md'
                  : isTriedWrong
                    ? 'animate-shake-gentle border-rose-500 bg-rose-50 text-rose-700'
                    : 'border-slate-200 bg-white hover:border-sky-400 hover:bg-sky-50/40 text-slate-900 shadow-sm'
              }`}
            >
              <AnswerConfetti active={isRight} />
              {choice}
            </button>
          );
        })}
      </div>

      {/* Gentle Feedback */}
      <div className="relative min-h-[40px] flex items-center justify-center">
        {status === 'wrong' && (
          <span className="px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 font-bold text-sm text-center">
            Listen carefully and try again.
          </span>
        )}
      </div>

      {/* Next Button */}
      <div className="w-full max-w-xs">
        <button
          type="button"
          disabled={status !== 'correct'}
          onClick={handleNext}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-200 disabled:text-slate-400 text-white font-extrabold text-lg shadow-sm transition active:scale-95"
        >
          <span>{isLast ? 'Finish Letter' : 'Next'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
