import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import type { Stage6VowelId } from '../../store/AppContext';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import {
  STAGE6_GRAPHEME_CONFIGS,
  STAGE6_INTRO_NARRATION,
  STAGE6_ORDER,
} from './stage6Config';

interface Stage6DiscoverDoubleLettersProps {
  completedSounds: Stage6VowelId[];
  onSoundDiscovered: (sound: Stage6VowelId) => void;
  onComplete: () => void;
  onBack: () => void;
}

function renderHighlightedExampleWord(word: string, target: string) {
  const upperWord = word.toUpperCase();
  const upperTarget = target.toUpperCase();
  const idx = upperWord.indexOf(upperTarget);
  if (idx < 0) {
    return <span>{upperWord}</span>;
  }
  const before = upperWord.slice(0, idx);
  const match = upperWord.slice(idx, idx + upperTarget.length);
  const after = upperWord.slice(idx + upperTarget.length);
  return (
    <span className="inline-flex items-baseline gap-0.5">
      {before && <span>{before}</span>}
      <span className="px-2 py-0.5 rounded-xl bg-sky-100 text-sky-800 border-2 border-sky-300">
        {match}
      </span>
      {after && <span>{after}</span>}
    </span>
  );
}

export const Stage6DiscoverDoubleLetters: React.FC<Stage6DiscoverDoubleLettersProps> = ({
  completedSounds,
  onSoundDiscovered,
  onComplete,
  onBack,
}) => {
  const [sectionIdx, setSectionIdx] = useState<number>(() => {
    const firstTodo = STAGE6_ORDER.findIndex((s) => !completedSounds.includes(s));
    return firstTodo >= 0 ? firstTodo : 0;
  });
  const [phase, setPhase] = useState<'discover' | 'identify' | 'mixed'>('discover');
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [mixedIdx, setMixedIdx] = useState(0);
  const [showIntroTip, setShowIntroTip] = useState(true);

  const currentId = STAGE6_ORDER[sectionIdx];
  const cfg = STAGE6_GRAPHEME_CONFIGS[currentId];

  const playOneSound = (phonemeKey: string) => {
    audioEngine.speakPhoneme(phonemeKey, false);
  };

  const identifyOptions = useMemo(() => {
    const all = [cfg.upper, ...cfg.distractors.slice(0, 2).map((d) => d.toUpperCase())];
    return Array.from(new Set(all)).sort((a, b) => a.localeCompare(b));
  }, [cfg]);

  const mixedQuestions = useMemo(
    () =>
      STAGE6_ORDER.map((id, i) => {
        const c = STAGE6_GRAPHEME_CONFIGS[id];
        const d1 = STAGE6_GRAPHEME_CONFIGS[STAGE6_ORDER[(i + 1) % STAGE6_ORDER.length]].upper;
        const d2 = STAGE6_GRAPHEME_CONFIGS[STAGE6_ORDER[(i + 3) % STAGE6_ORDER.length]].upper;
        return {
          id,
          upper: c.upper,
          phonemeKey: c.audio,
          phonemeDisplay: c.sound,
          options: Array.from(new Set([c.upper, d1, d2])).sort((a, b) => a.localeCompare(b)),
        };
      }),
    []
  );

  useEffect(() => {
    if (phase === 'discover' || phase === 'identify') {
      const t = setTimeout(() => playOneSound(cfg.audio), 180);
      return () => clearTimeout(t);
    }
    const currentMix = mixedQuestions[mixedIdx];
    if (currentMix) {
      const t = setTimeout(() => playOneSound(currentMix.phonemeKey), 180);
      return () => clearTimeout(t);
    }
  }, [phase, sectionIdx, mixedIdx, cfg.audio, mixedQuestions]);

  const handleCardSelect = (id: Stage6VowelId) => {
    const idx = STAGE6_ORDER.indexOf(id);
    if (idx >= 0) {
      setSectionIdx(idx);
      setPhase('discover');
      setPicked(null);
      setFeedback('none');
      playOneSound(STAGE6_GRAPHEME_CONFIGS[id].audio);
    }
  };

  const handleIdentifyPick = (option: string) => {
    if (feedback === 'correct') return;
    setPicked(option);
    if (option === cfg.upper) {
      setFeedback('correct');
      audioEngine.playSfx('correct');
      onSoundDiscovered(currentId);
      setTimeout(() => {
        setPicked(null);
        setFeedback('none');
        if (sectionIdx + 1 < STAGE6_ORDER.length) {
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
  };

  const handleMixedPick = (option: string) => {
    const q = mixedQuestions[mixedIdx];
    if (!q || feedback === 'correct') return;
    setPicked(option);
    if (option === q.upper) {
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
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>

        <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 6 · Level 1 of 17 · Discover Double Letters
        </span>

        <span className="text-xs font-extrabold text-slate-500">
          {phase === 'mixed'
            ? `Mix ${mixedIdx + 1} / ${mixedQuestions.length}`
            : `Sound ${sectionIdx + 1} / ${STAGE6_ORDER.length}`}
        </span>
      </div>

      {/* Interactive 5-grapheme bar */}
      <div className="grid grid-cols-5 gap-2">
        {STAGE6_ORDER.map((id, idx) => {
          const item = STAGE6_GRAPHEME_CONFIGS[id];
          const done = completedSounds.includes(id);
          const active = phase !== 'mixed' && idx === sectionIdx;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleCardSelect(id)}
              className={`rounded-2xl py-2.5 px-2 text-center font-black transition border-2 ${
                active
                  ? 'bg-sky-500 text-white border-sky-600 shadow-md scale-[1.03]'
                  : done
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
              }`}
            >
              <div className="text-lg leading-tight">{item.upper}</div>
              <div className={`text-[11px] font-bold ${active ? 'text-sky-100' : 'text-slate-400'}`}>
                {item.sound}
              </div>
            </button>
          );
        })}
      </div>

      {showIntroTip && phase === 'discover' && sectionIdx === 0 && (
        <div className="rounded-3xl bg-sky-50 border border-sky-200 p-4 flex items-start justify-between gap-3">
          <div className="space-y-1 text-sm text-sky-900 font-semibold leading-relaxed">
            <p className="font-extrabold text-sky-950">{STAGE6_INTRO_NARRATION[0]}</p>
            <p>{STAGE6_INTRO_NARRATION[1]}</p>
            <p className="text-xs text-sky-700">
              Two letters work together to represent one consonant sound — never two separate sounds.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowIntroTip(false)}
            className="text-xs font-extrabold text-sky-700 px-2.5 py-1 rounded-xl bg-white border border-sky-200 shrink-0"
          >
            Got it
          </button>
        </div>
      )}

      {phase === 'discover' && (
        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 text-sky-700 text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Double-Letter Grapheme · One Sound</span>
          </div>

          <button
            type="button"
            onClick={() => playOneSound(cfg.audio)}
            className="mx-auto block w-44 h-36 rounded-3xl bg-gradient-to-br from-sky-50 to-indigo-50 border-4 border-sky-300 shadow-sm hover:scale-105 active:scale-95 transition flex flex-col items-center justify-center gap-1"
            aria-label={`Play ${cfg.upper} sound ${cfg.sound}`}
          >
            <span className="text-5xl font-black tracking-wide text-slate-900">
              {cfg.upper}
            </span>
            <span className="text-lg font-extrabold text-slate-500">{cfg.letter}</span>
          </button>

          <div className="space-y-2">
            <p className="text-2xl font-black text-sky-700">{cfg.sound}</p>
            <p className="text-base font-semibold text-slate-600 max-w-md mx-auto whitespace-pre-line">
              {cfg.narration.join('\n')}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => playOneSound(cfg.audio)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-black shadow-sm"
            >
              <Volume2 className="w-5 h-5" />
              <span>Listen {cfg.sound}</span>
            </button>

            <button
              type="button"
              onClick={() => audioEngine.speakWord(cfg.exampleWord.toLowerCase(), false)}
              className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black"
            >
              <Volume2 className="w-5 h-5 text-sky-600" />
              {renderHighlightedExampleWord(cfg.exampleWord, cfg.upper)}
            </button>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setPhase('identify')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-black text-base shadow-md"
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
            Which letters make the {cfg.sound} sound?
          </h2>

          <button
            type="button"
            onClick={() => playOneSound(cfg.audio)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-black shadow-sm"
          >
            <Volume2 className="w-5 h-5" />
            <span>Play Sound</span>
          </button>

          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
            {identifyOptions.map((opt) => {
              const isCorrect = feedback === 'correct' && picked === opt;
              const isWrong = feedback === 'wrong' && picked === opt;
              return (
                <div key={opt} className="relative">
                  {isCorrect && <AnswerConfetti active={isCorrect} />}
                  <button
                    type="button"
                    onClick={() => handleIdentifyPick(opt)}
                    className={`w-full py-6 rounded-3xl border-4 text-3xl font-black transition ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105'
                        : isWrong
                          ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                          : 'bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-sky-300 text-slate-900'
                    }`}
                  >
                    {opt}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {phase === 'mixed' && mixedQuestions[mixedIdx] && (
        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold uppercase tracking-wider">
            <Check className="w-4 h-4" />
            <span>Mixed Double-Letter Check</span>
          </div>

          <h2 className="text-2xl font-black text-slate-900">
            Listen and tap the matching letters!
          </h2>

          <button
            type="button"
            onClick={() => playOneSound(mixedQuestions[mixedIdx].phonemeKey)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-black shadow-sm"
          >
            <Volume2 className="w-5 h-5" />
            <span>Play Sound</span>
          </button>

          <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
            {mixedQuestions[mixedIdx].options.map((opt) => {
              const isCorrect = feedback === 'correct' && picked === opt;
              const isWrong = feedback === 'wrong' && picked === opt;
              return (
                <div key={opt} className="relative">
                  {isCorrect && <AnswerConfetti active={isCorrect} />}
                  <button
                    type="button"
                    onClick={() => handleMixedPick(opt)}
                    className={`w-full py-6 rounded-3xl border-4 text-3xl font-black transition ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105'
                        : isWrong
                          ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                          : 'bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-sky-300 text-slate-900'
                    }`}
                  >
                    {opt}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
