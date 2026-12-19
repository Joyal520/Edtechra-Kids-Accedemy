import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import type { Stage2LetterId } from '../../store/AppContext';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import {
  STAGE2_CUMULATIVE_SOUNDS,
  STAGE2_LETTER_CONFIGS,
  STAGE2_ORDER,
} from './stage2Config';

interface Stage2DiscoverSoundsProps {
  completedLetters: Stage2LetterId[];
  onSoundDiscovered: (letter: Stage2LetterId) => void;
  onComplete: () => void;
  onBack: () => void;
}

const SOUND_DISCOVERY_PROMPTS: Record<string, string> = {
  s: 'S',
  a: 'A',
  t: 'T',
  p: 'P',
  i: 'I',
  n: 'N',
  m: 'M',
  d: 'D',
  g: 'G',
  o: 'O',
};

export const Stage2DiscoverSounds: React.FC<Stage2DiscoverSoundsProps> = ({
  completedLetters,
  onSoundDiscovered,
  onComplete,
  onBack,
}) => {
  const [sectionIdx, setSectionIdx] = useState<number>(() => {
    const firstTodo = STAGE2_ORDER.findIndex((l) => !completedLetters.includes(l));
    return firstTodo >= 0 ? firstTodo : 0;
  });
  const [phase, setPhase] = useState<'discover' | 'identify' | 'mixed'>('discover');
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [mixedIdx, setMixedIdx] = useState(0);

  const currentId = STAGE2_ORDER[sectionIdx];
  const cfg = STAGE2_LETTER_CONFIGS[currentId];

  const identifyOptions = useMemo(() => {
    const all = [cfg.upper, ...cfg.distractors.slice(0, 2).map((d) => d.toUpperCase())];
    return [...all].sort((a, b) => a.localeCompare(b));
  }, [cfg]);

  const mixedQuestions = useMemo(() => {
    const pool = [...STAGE2_CUMULATIVE_SOUNDS];
    return pool.map((target, idx) => {
      const d1 = pool[(idx + 3) % pool.length];
      const d2 = pool[(idx + 7) % pool.length];
      const opts = [target.toUpperCase(), d1.toUpperCase(), d2.toUpperCase()].sort((a, b) =>
        a.localeCompare(b)
      );
      return {
        target,
        targetUpper: target.toUpperCase(),
        options: opts,
      };
    });
  }, []);

  useEffect(() => {
    if (phase === 'discover') {
      const t = setTimeout(() => audioEngine.speakPhoneme(cfg.audio), 180);
      return () => {
        clearTimeout(t);
        audioEngine.stopSpeech();
      };
    }
    if (phase === 'identify') {
      const t = setTimeout(() => audioEngine.speakPhoneme(cfg.audio), 180);
      return () => {
        clearTimeout(t);
        audioEngine.stopSpeech();
      };
    }
    const q = mixedQuestions[mixedIdx];
    if (q) {
      const t = setTimeout(() => audioEngine.speakPhoneme(q.target), 180);
      return () => {
        clearTimeout(t);
        audioEngine.stopSpeech();
      };
    }
  }, [phase, sectionIdx, mixedIdx, cfg.audio, mixedQuestions]);

  const handleIdentifyPick = (opt: string) => {
    if (feedback === 'correct') return;
    setPicked(opt);
    if (opt === cfg.upper) {
      setFeedback('correct');
      audioEngine.playSfx('correct');
      onSoundDiscovered(currentId);
    } else {
      setFeedback('wrong');
      audioEngine.playSfx('tryAgain');
    }
  };

  const handleNextAfterIdentify = () => {
    setPicked(null);
    setFeedback('none');
    if (sectionIdx + 1 < STAGE2_ORDER.length) {
      setSectionIdx((i) => i + 1);
      setPhase('discover');
    } else {
      setMixedIdx(0);
      setPhase('mixed');
    }
  };

  const handleMixedPick = (opt: string) => {
    if (feedback === 'correct') return;
    const q = mixedQuestions[mixedIdx];
    setPicked(opt);
    if (opt === q.targetUpper) {
      setFeedback('correct');
      audioEngine.playSfx('correct');
    } else {
      setFeedback('wrong');
      audioEngine.playSfx('tryAgain');
    }
  };

  const handleMixedNext = () => {
    setPicked(null);
    setFeedback('none');
    if (mixedIdx + 1 < mixedQuestions.length) {
      setMixedIdx((i) => i + 1);
    } else {
      onComplete();
    }
  };

  if (phase === 'mixed') {
    const q = mixedQuestions[mixedIdx];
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
            Stage 2 · Level 1 · Sound Check ({mixedIdx + 1}/{mixedQuestions.length})
          </span>
        </div>

        <div className="text-center space-y-3">
          <p className="text-base sm:text-lg font-extrabold text-slate-700">
            Listen to the sound and tap the matching letter!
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
                onClick={() => handleMixedPick(opt)}
                className={`relative h-28 rounded-3xl border-4 font-display text-4xl font-extrabold flex flex-col items-center justify-center transition-all ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105 shadow-md'
                    : isWrong
                      ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                      : 'bg-white border-slate-200 hover:border-sky-300 text-slate-900 shadow-sm active:scale-95'
                }`}
              >
                {isCorrect && <AnswerConfetti active={isCorrect} />}
                <span>{opt}</span>
                <span className="text-lg font-bold text-slate-400">
                  {SOUND_DISCOVERY_PROMPTS[opt.toLowerCase()] ? opt.toLowerCase() : ''}
                </span>
              </button>
            );
          })}
        </div>

        {feedback === 'correct' && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={handleMixedNext}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-base shadow-sm active:scale-95 transition"
            >
              <span>
                {mixedIdx + 1 < mixedQuestions.length ? 'Next Sound' : 'Continue to Tracing'}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-5 sm:p-8 max-w-2xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>

        <div className="flex items-center gap-1.5">
          {STAGE2_ORDER.map((id, idx) => {
            const done = completedLetters.includes(id);
            const active = idx === sectionIdx;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setSectionIdx(idx);
                  setPhase('discover');
                  setPicked(null);
                  setFeedback('none');
                }}
                className={`w-9 h-9 rounded-full font-display font-extrabold text-sm flex items-center justify-center transition ${
                  active
                    ? 'bg-sky-500 text-white ring-2 ring-sky-200'
                    : done
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-600'
                }`}
              >
                {id.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>

      {phase === 'discover' ? (
        <div className="flex flex-col items-center text-center gap-5">
          <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-700 font-extrabold text-xs uppercase tracking-wider">
            Section {sectionIdx + 1} of 4 · Meet {cfg.upper} ({cfg.sound})
          </span>

          {/* Large Animated Uppercase & Lowercase Letter */}
          <button
            type="button"
            onClick={() => audioEngine.speakPhoneme(cfg.audio)}
            className="group relative flex items-center gap-4 px-10 py-6 rounded-3xl bg-gradient-to-b from-sky-50 to-white border-4 border-sky-200 hover:border-sky-400 shadow-sm active:scale-95 transition"
          >
            <span className="font-display text-7xl sm:text-8xl font-extrabold text-sky-600 group-hover:scale-105 transition">
              {cfg.upper}
            </span>
            <span className="font-display text-6xl sm:text-7xl font-extrabold text-amber-500 group-hover:scale-105 transition">
              {cfg.letter}
            </span>
            <span className="ml-2 w-12 h-12 rounded-2xl bg-amber-400 text-slate-900 flex items-center justify-center shadow-sm">
              <Volume2 className="w-6 h-6" />
            </span>
          </button>

          <div className="space-y-1 max-w-md">
            {cfg.narration.map((line, i) => (
              <p
                key={i}
                className={
                  i === 3
                    ? 'text-lg font-extrabold text-sky-700'
                    : 'text-sm sm:text-base font-bold text-slate-600'
                }
              >
                {line}
              </p>
            ))}
          </div>

          {/* 3 Visual Examples */}
          <div className="w-full grid grid-cols-3 gap-3 pt-2">
            {cfg.examples.map((ex) => (
              <button
                key={ex.word}
                type="button"
                onClick={() => audioEngine.speakWordAsset(ex.audioUrl, ex.word)}
                className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 transition active:scale-95"
              >
                <div className="w-20 h-20 rounded-2xl bg-white border border-slate-100 overflow-hidden flex items-center justify-center p-1">
                  <img src={ex.imageUrl} alt={ex.word} className="w-full h-full object-contain" />
                </div>
                <span className="font-display font-extrabold text-base text-slate-900 inline-flex items-center gap-1">
                  <span>{ex.word}</span>
                  <Volume2 className="w-3.5 h-3.5 text-sky-500" />
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setPicked(null);
              setFeedback('none');
              setPhase('identify');
            }}
            className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-base shadow-sm active:scale-95 transition"
          >
            <Sparkles className="w-5 h-5" />
            <span>Tap the Letter {cfg.upper}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center gap-5 py-2">
          <span className="px-3.5 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs uppercase tracking-wider">
            Find the Sound {cfg.sound}
          </span>
          <button
            type="button"
            onClick={() => audioEngine.speakPhoneme(cfg.audio)}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold text-base shadow-sm active:scale-95 transition"
          >
            <Volume2 className="w-5 h-5" />
            <span>Hear Sound Again</span>
          </button>

          <div className="grid grid-cols-3 gap-4 w-full max-w-md">
            {identifyOptions.map((opt) => {
              const isSel = picked === opt;
              const isCorrect = isSel && feedback === 'correct';
              const isWrong = isSel && feedback === 'wrong';
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleIdentifyPick(opt)}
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
            <button
              type="button"
              onClick={handleNextAfterIdentify}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-base shadow-sm active:scale-95 transition"
            >
              <Check className="w-5 h-5" />
              <span>
                {sectionIdx + 1 < STAGE2_ORDER.length
                  ? `Meet Next Sound (${STAGE2_ORDER[sectionIdx + 1].toUpperCase()})`
                  : 'Final Sound Check'}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
