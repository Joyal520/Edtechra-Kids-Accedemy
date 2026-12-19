import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import type { Stage5SoundId } from '../../store/AppContext';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import { STAGE5_GRAPHEME_CONFIGS, STAGE5_ORDER } from './stage5Config';

interface Stage5DiscoverRareLettersProps {
  completedSounds: Stage5SoundId[];
  onSoundDiscovered: (sound: Stage5SoundId) => void;
  onComplete: () => void;
  onBack: () => void;
}

export const Stage5DiscoverRareLetters: React.FC<Stage5DiscoverRareLettersProps> = ({
  completedSounds,
  onSoundDiscovered,
  onComplete,
  onBack,
}) => {
  const [sectionIdx, setSectionIdx] = useState<number>(() => {
    const firstTodo = STAGE5_ORDER.findIndex((s) => !completedSounds.includes(s));
    return firstTodo >= 0 ? firstTodo : 0;
  });
  const [phase, setPhase] = useState<'discover' | 'identify' | 'mixed'>('discover');
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [activeSubSoundIdx, setActiveSubSoundIdx] = useState<number | null>(null);
  const [mixedIdx, setMixedIdx] = useState(0);
  const seqTokenRef = useRef(0);

  const currentId = STAGE5_ORDER[sectionIdx];
  const cfg = STAGE5_GRAPHEME_CONFIGS[currentId];

  const playSequence = (seq: string[]) => {
    const token = ++seqTokenRef.current;
    if (seq.length <= 1) {
      setActiveSubSoundIdx(0);
      audioEngine.speakPhoneme(seq[0], false, () => {
        if (seqTokenRef.current === token) setActiveSubSoundIdx(null);
      });
      return;
    }
    setActiveSubSoundIdx(0);
    audioEngine.speakPhoneme(seq[0], false, () => {
      if (seqTokenRef.current !== token) return;
      setActiveSubSoundIdx(1);
      audioEngine.speakPhoneme(seq[1], false, () => {
        if (seqTokenRef.current === token) setActiveSubSoundIdx(null);
      });
    });
  };

  const identifyOptions = useMemo(() => {
    const all = [cfg.upper, ...cfg.distractors.slice(0, 2).map((d) => d.toUpperCase())];
    return Array.from(new Set(all)).sort((a, b) => a.localeCompare(b));
  }, [cfg]);

  const mixedQuestions = useMemo(
    () =>
      STAGE5_ORDER.map((id, i) => {
        const c = STAGE5_GRAPHEME_CONFIGS[id];
        const d1 = STAGE5_GRAPHEME_CONFIGS[STAGE5_ORDER[(i + 2) % STAGE5_ORDER.length]].upper;
        const d2 = STAGE5_GRAPHEME_CONFIGS[STAGE5_ORDER[(i + 5) % STAGE5_ORDER.length]].upper;
        return {
          id,
          upper: c.upper,
          seq: c.phonemeSequence,
          options: Array.from(new Set([c.upper, d1, d2])).sort((a, b) => a.localeCompare(b)),
        };
      }),
    []
  );

  useEffect(() => {
    if (phase === 'discover' || phase === 'identify') {
      const t = setTimeout(() => playSequence(cfg.phonemeSequence), 180);
      return () => {
        clearTimeout(t);
        seqTokenRef.current += 1;
        audioEngine.stopSpeech();
      };
    }
    const q = mixedQuestions[mixedIdx];
    if (q) {
      const t = setTimeout(() => playSequence(q.seq), 180);
      return () => {
        clearTimeout(t);
        seqTokenRef.current += 1;
        audioEngine.stopSpeech();
      };
    }
  }, [phase, sectionIdx, mixedIdx, cfg.phonemeSequence, mixedQuestions]);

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
          <span className="px-3.5 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs uppercase tracking-wider">
            Stage 5 · Level 1 · Rare Letter Check ({mixedIdx + 1}/{mixedQuestions.length})
          </span>
        </div>

        <div className="text-center space-y-3">
          <p className="text-base sm:text-lg font-extrabold text-slate-700">
            Listen carefully and tap the matching grapheme!
          </p>
          <button
            type="button"
            onClick={() => playSequence(q.seq)}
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
                  if (opt === q.upper) {
                    setFeedback('correct');
                    audioEngine.playSfx('correct');
                  } else {
                    setFeedback('wrong');
                    audioEngine.playSfx('tryAgain');
                  }
                }}
                className={`relative h-28 rounded-3xl border-4 font-display text-4xl font-extrabold flex flex-col items-center justify-center transition-all ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105 shadow-md'
                    : isWrong
                      ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                      : 'bg-white border-slate-200 hover:border-amber-300 text-slate-900 shadow-sm active:scale-95'
                }`}
              >
                {isCorrect && <AnswerConfetti active={isCorrect} />}
                <span>{opt}</span>
                <span className="text-lg font-bold text-slate-400">{opt.toLowerCase()}</span>
              </button>
            );
          })}
        </div>

        {feedback === 'correct' && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => {
                setPicked(null);
                setFeedback('none');
                if (mixedIdx + 1 < mixedQuestions.length) {
                  setMixedIdx((i) => i + 1);
                } else {
                  onComplete();
                }
              }}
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

        <div className="flex items-center gap-1.5 flex-wrap">
          {STAGE5_ORDER.map((id, idx) => {
            const done = completedSounds.includes(id);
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
                className={`min-w-[36px] h-9 px-2 rounded-full font-display font-extrabold text-sm flex items-center justify-center transition ${
                  active
                    ? 'bg-amber-500 text-white ring-2 ring-amber-200'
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
          <span className="px-3.5 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs uppercase tracking-wider">
            Section {sectionIdx + 1} of 7 · Meet {cfg.upper} ({cfg.sound})
          </span>

          <button
            type="button"
            onClick={() => playSequence(cfg.phonemeSequence)}
            className="group relative flex items-center gap-4 px-10 py-6 rounded-3xl bg-gradient-to-b from-amber-50 to-white border-4 border-amber-200 hover:border-amber-400 shadow-sm active:scale-95 transition"
          >
            <span className="font-display text-6xl sm:text-8xl font-extrabold text-amber-600 group-hover:scale-105 transition">
              {cfg.upper}
            </span>
            <span className="font-display text-5xl sm:text-7xl font-extrabold text-sky-600 group-hover:scale-105 transition">
              {cfg.letter}
            </span>
            <span className="ml-2 w-12 h-12 rounded-2xl bg-amber-400 text-slate-900 flex items-center justify-center shadow-sm">
              <Volume2 className="w-6 h-6" />
            </span>
          </button>

          {/* Two-sound animation pills for X (/k/ + /s/) and QU (/k/ + /w/) */}
          {cfg.phonemeSequence.length > 1 && (
            <div className="flex items-center gap-2">
              {cfg.phonemeSequence.map((ph, i) => (
                <span
                  key={`${ph}-${i}`}
                  className={`px-4 py-1.5 rounded-full font-extrabold text-sm border-2 transition-all ${
                    activeSubSoundIdx === i
                      ? 'bg-sky-500 border-sky-600 text-white scale-110 shadow'
                      : 'bg-sky-50 border-sky-200 text-sky-800'
                  }`}
                >
                  /{ph}/
                </span>
              ))}
            </div>
          )}

          <div className="space-y-1 max-w-md">
            {cfg.narration.map((line, i) => (
              <p
                key={i}
                className={
                  i === 1
                    ? 'text-lg font-extrabold text-amber-800'
                    : 'text-sm sm:text-base font-bold text-slate-600'
                }
              >
                {line}
              </p>
            ))}
          </div>

          <button
            type="button"
            onClick={() => playSequence(cfg.phonemeSequence)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
          >
            <Volume2 className="w-4 h-4" />
            <span>Repeat Sound ({cfg.exampleWord})</span>
          </button>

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
            <span>Tap {cfg.upper}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center gap-5 py-2">
          <span className="px-3.5 py-1 rounded-full bg-amber-50 text-amber-800 font-extrabold text-xs uppercase tracking-wider">
            Find {cfg.sound}
          </span>
          <button
            type="button"
            onClick={() => playSequence(cfg.phonemeSequence)}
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
                  onClick={() => {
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
                  }}
                  className={`relative h-28 rounded-3xl border-4 font-display text-4xl font-extrabold flex items-center justify-center transition-all ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105 shadow-md'
                      : isWrong
                        ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                        : 'bg-white border-slate-200 hover:border-amber-300 text-slate-900 shadow-sm active:scale-95'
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
              onClick={() => {
                setPicked(null);
                setFeedback('none');
                if (sectionIdx + 1 < STAGE5_ORDER.length) {
                  setSectionIdx((i) => i + 1);
                  setPhase('discover');
                } else {
                  setMixedIdx(0);
                  setPhase('mixed');
                }
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-base shadow-sm active:scale-95 transition"
            >
              <Check className="w-5 h-5" />
              <span>
                {sectionIdx + 1 < STAGE5_ORDER.length
                  ? `Meet Next (${STAGE5_ORDER[sectionIdx + 1].toUpperCase()})`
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
