import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import {
  STAGE10_GRAPHEME_CONFIGS,
  STAGE10_INTRO_NARRATION,
  STAGE10_ORDER,
  type Stage10GraphemeId,
} from './stage10Config';

interface Stage10DiscoverPatternsProps {
  completedSounds: Stage10GraphemeId[];
  onSoundDiscovered: (sound: Stage10GraphemeId) => void;
  onComplete: () => void;
  onBack: () => void;
}

export const Stage10DiscoverPatterns: React.FC<Stage10DiscoverPatternsProps> = ({
  completedSounds,
  onSoundDiscovered,
  onComplete,
  onBack,
}) => {
  const [sectionIdx, setSectionIdx] = useState<number>(() => {
    const firstTodo = STAGE10_ORDER.findIndex((s) => !completedSounds.includes(s));
    return firstTodo >= 0 ? firstTodo : 0;
  });
  const [phase, setPhase] = useState<'discover' | 'identify' | 'mixed'>('discover');
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [mixedIdx, setMixedIdx] = useState(0);

  const currentId = STAGE10_ORDER[sectionIdx];
  const cfg = STAGE10_GRAPHEME_CONFIGS[currentId];

  const identifyOptions = useMemo(() => {
    const all = [cfg.upper, ...cfg.distractors.slice(0, 2).map((d) => d.toUpperCase())];
    return Array.from(new Set(all)).sort((a, b) => a.localeCompare(b));
  }, [cfg]);

  const mixedQuestions = useMemo(
    () =>
      STAGE10_ORDER.map((id, i) => {
        const c = STAGE10_GRAPHEME_CONFIGS[id];
        const d1 = STAGE10_GRAPHEME_CONFIGS[STAGE10_ORDER[(i + 2) % STAGE10_ORDER.length]].upper;
        const d2 = STAGE10_GRAPHEME_CONFIGS[STAGE10_ORDER[(i + 5) % STAGE10_ORDER.length]].upper;
        return {
          id,
          upper: c.upper,
          audio: c.audio,
          options: Array.from(new Set([c.upper, d1, d2])).sort((a, b) => a.localeCompare(b)),
        };
      }),
    []
  );

  useEffect(() => {
    if (phase === 'discover' || phase === 'identify') {
      const t = setTimeout(() => audioEngine.speakPhoneme(cfg.audio, false), 180);
      return () => clearTimeout(t);
    }
    const q = mixedQuestions[mixedIdx];
    if (q) {
      const t = setTimeout(() => audioEngine.speakPhoneme(q.audio, false), 180);
      return () => clearTimeout(t);
    }
  }, [phase, sectionIdx, mixedIdx, cfg.audio, mixedQuestions]);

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

        <span className="px-3.5 py-1 rounded-full bg-rose-50 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 10 · Level 1 of 25 · Discover New Vowel Patterns
        </span>

        <span className="text-xs font-extrabold text-slate-500">
          {phase === 'mixed'
            ? `Mix ${mixedIdx + 1} / ${mixedQuestions.length}`
            : `Pattern ${sectionIdx + 1} / ${STAGE10_ORDER.length}`}
        </span>
      </div>

      {/* 9 pattern cards */}
      <div className="grid grid-cols-3 sm:grid-cols-9 gap-2">
        {STAGE10_ORDER.map((id, idx) => {
          const item = STAGE10_GRAPHEME_CONFIGS[id];
          const done = completedSounds.includes(id);
          const active = phase !== 'mixed' && idx === sectionIdx;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setSectionIdx(idx);
                setPhase('discover');
                setPicked(null);
                setFeedback('none');
                audioEngine.speakPhoneme(item.audio, false);
              }}
              className={`rounded-2xl py-2.5 px-1.5 text-center font-black transition border-2 ${
                active
                  ? 'bg-rose-600 text-white border-rose-700 shadow-md scale-[1.03]'
                  : done
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-rose-300'
              }`}
            >
              <div className="text-base leading-tight">{item.upper}</div>
              <div className={`text-[10px] font-bold ${active ? 'text-rose-100' : 'text-slate-400'}`}>
                {item.unitId}
              </div>
            </button>
          );
        })}
      </div>

      {phase === 'discover' && sectionIdx === 0 && (
        <div className="rounded-3xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-950 font-semibold">
          <span className="font-extrabold">{STAGE10_INTRO_NARRATION[0]}</span>{' '}
          {STAGE10_INTRO_NARRATION[1]}
        </div>
      )}

      {phase === 'discover' && (
        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 text-rose-700 text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Unit {cfg.unitId} · {cfg.focusLabel}</span>
          </div>

          <button
            type="button"
            onClick={() => audioEngine.speakPhoneme(cfg.audio, false)}
            className="mx-auto block w-44 h-36 rounded-3xl bg-gradient-to-br from-rose-50 to-amber-50 border-4 border-rose-300 shadow-sm hover:scale-105 transition flex flex-col items-center justify-center gap-1"
          >
            <span className="text-5xl font-black tracking-wide text-slate-900">{cfg.upper}</span>
            <span className="text-lg font-extrabold text-slate-500">{cfg.letter}</span>
          </button>

          <p className="text-base font-semibold text-slate-600 max-w-md mx-auto">
            {cfg.narration.join(' ')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => audioEngine.speakPhoneme(cfg.audio, false)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-black shadow-sm"
            >
              <Volume2 className="w-5 h-5" />
              <span>Listen {cfg.sound}</span>
            </button>
            <button
              type="button"
              onClick={() => audioEngine.speakWord(cfg.exampleWord.toLowerCase(), false)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black"
            >
              <Volume2 className="w-5 h-5 text-rose-600" />
              <span>{cfg.exampleWord}</span>
            </button>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setPhase('identify')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-black shadow-md"
            >
              <span>Try Quick Check</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {phase === 'identify' && (
        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
          <h2 className="text-2xl font-black text-slate-900">
            Which vowel pattern makes {cfg.sound}?
          </h2>
          <button
            type="button"
            onClick={() => audioEngine.speakPhoneme(cfg.audio, false)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-black shadow-sm"
          >
            <Volume2 className="w-5 h-5" />
            <span>Play Sound</span>
          </button>
          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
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
                      setTimeout(() => {
                        setPicked(null);
                        setFeedback('none');
                        if (sectionIdx + 1 < STAGE10_ORDER.length) {
                          setSectionIdx((i) => i + 1);
                          setPhase('discover');
                        } else {
                          setMixedIdx(0);
                          setPhase('mixed');
                        }
                      }, 850);
                    } else {
                      setFeedback('wrong');
                      audioEngine.playSfx('tryAgain');
                      setTimeout(() => {
                        setPicked(null);
                        setFeedback('none');
                      }, 600);
                    }
                  }}
                  className={`relative py-6 rounded-3xl border-4 text-3xl font-black transition ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105'
                      : isWrong
                        ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                        : 'bg-slate-50 hover:bg-rose-50 border-slate-200 hover:border-rose-300 text-slate-900'
                  }`}
                >
                  {isCorrect && <AnswerConfetti active={isCorrect} />}
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {phase === 'mixed' && mixedQuestions[mixedIdx] && (
        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold uppercase tracking-wider">
            <Check className="w-4 h-4" />
            <span>Mixed Vowel Pattern Check</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900">
            Listen and tap the matching vowel pattern!
          </h2>
          <button
            type="button"
            onClick={() => audioEngine.speakPhoneme(mixedQuestions[mixedIdx].audio, false)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-black shadow-sm"
          >
            <Volume2 className="w-5 h-5" />
            <span>Play Sound</span>
          </button>
          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
            {mixedQuestions[mixedIdx].options.map((opt) => {
              const isSel = picked === opt;
              const isCorrect = isSel && feedback === 'correct';
              const isWrong = isSel && feedback === 'wrong';
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    const q = mixedQuestions[mixedIdx];
                    if (!q || feedback === 'correct') return;
                    setPicked(opt);
                    if (opt === q.upper) {
                      setFeedback('correct');
                      audioEngine.playSfx('correct');
                      setTimeout(() => {
                        setPicked(null);
                        setFeedback('none');
                        if (mixedIdx + 1 < mixedQuestions.length) {
                          setMixedIdx((m) => m + 1);
                        } else {
                          onComplete();
                        }
                      }, 850);
                    } else {
                      setFeedback('wrong');
                      audioEngine.playSfx('tryAgain');
                      setTimeout(() => {
                        setPicked(null);
                        setFeedback('none');
                      }, 600);
                    }
                  }}
                  className={`relative py-6 rounded-3xl border-4 text-3xl font-black transition ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105'
                      : isWrong
                        ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                        : 'bg-slate-50 hover:bg-rose-50 border-slate-200 hover:border-rose-300 text-slate-900'
                  }`}
                >
                  {isCorrect && <AnswerConfetti active={isCorrect} />}
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
