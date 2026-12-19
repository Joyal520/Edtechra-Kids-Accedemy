import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Play, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import {
  STAGE7_FINAL_BLENDS,
  STAGE7_INITIAL_BLENDS,
  STAGE7_INTRO_NARRATION,
  STAGE7_LEVEL2_EXAMPLES,
  type Stage7BlendItem,
} from './stage7Config';

interface Stage7DiscoverBlendsProps {
  onComplete: () => void;
  onBack: () => void;
}

/**
 * Level 1 – Discover Consonant Blends:
 * Introduces 16 initial blends and 9 final blends, ensuring each consonant in a
 * blend keeps its own individual tile and phoneme sound.
 */
export const Stage7DiscoverBlends: React.FC<Stage7DiscoverBlendsProps> = ({
  onComplete,
  onBack,
}) => {
  const [tab, setTab] = useState<'initial' | 'final'>('initial');
  const [selected, setSelected] = useState<Stage7BlendItem>(STAGE7_INITIAL_BLENDS[0]);
  const [activeTileIdx, setActiveTileIdx] = useState<number | null>(null);
  const [isBlending, setIsBlending] = useState(false);
  const [exploredIds, setExploredIds] = useState<string[]>([STAGE7_INITIAL_BLENDS[0].id]);
  const [phase, setPhase] = useState<'explore' | 'check'>('explore');
  const [checkIdx, setCheckIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const tokenRef = useRef(0);

  const list = tab === 'initial' ? STAGE7_INITIAL_BLENDS : STAGE7_FINAL_BLENDS;

  const markExplored = (id: string) => {
    setExploredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const playSingleLetter = (letter: string, idx: number) => {
    tokenRef.current += 1;
    setIsBlending(false);
    setActiveTileIdx(idx);
    const key = letter.toLowerCase() === 'c' ? 'k' : letter.toLowerCase();
    audioEngine.speakPhoneme(key, false, () => {
      setActiveTileIdx(null);
    });
  };

  const playBlendSequence = (item: Stage7BlendItem) => {
    const token = ++tokenRef.current;
    setIsBlending(true);
    markExplored(item.id);

    const step = (idx: number) => {
      if (tokenRef.current !== token) return;
      if (idx >= item.wordLetters.length) {
        setActiveTileIdx(null);
        audioEngine.speakWord(item.exampleWord.toLowerCase(), false, () => {
          if (tokenRef.current === token) setIsBlending(false);
        });
        return;
      }
      setActiveTileIdx(idx);
      const ch = item.wordLetters[idx].toLowerCase();
      const phoneme = ch === 'c' ? 'k' : ch;
      audioEngine.speakPhoneme(phoneme, false, () => {
        setTimeout(() => step(idx + 1), 110);
      });
    };

    step(0);
  };

  useEffect(() => {
    return () => {
      tokenRef.current += 1;
    };
  }, []);

  const checkQuestions = useMemo(
    () => [
      { word: 'stop', prompt: 'Tap the FIRST sound in STOP:', answer: 'S', options: ['S', 'T', 'P'] },
      { word: 'stop', prompt: 'Tap the SECOND sound in STOP:', answer: 'T', options: ['S', 'T', 'O'] },
      { word: 'frog', prompt: 'Tap the SECOND sound in FROG:', answer: 'R', options: ['F', 'R', 'G'] },
      { word: 'hand', prompt: 'Tap the LAST sound in HAND:', answer: 'D', options: ['N', 'D', 'H'] },
    ],
    []
  );

  useEffect(() => {
    if (phase === 'check' && checkQuestions[checkIdx]) {
      const t = setTimeout(() => audioEngine.speakWord(checkQuestions[checkIdx].word, false), 180);
      return () => clearTimeout(t);
    }
  }, [phase, checkIdx, checkQuestions]);

  if (phase === 'check') {
    const q = checkQuestions[checkIdx];
    return (
      <div className="max-w-2xl mx-auto space-y-5">
        <div className="flex items-center justify-between rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
          <button
            type="button"
            onClick={() => setPhase('explore')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blends</span>
          </button>
          <span className="px-3.5 py-1 rounded-full bg-orange-50 text-orange-800 font-extrabold text-xs uppercase tracking-wider">
            Stage 7 · Level 1 · Blend Sound Check ({checkIdx + 1}/{checkQuestions.length})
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
            <span>Play {q.word.toUpperCase()}</span>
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
                    if (opt === q.answer) {
                      setFeedback('correct');
                      audioEngine.playSfx('correct');
                      setTimeout(() => {
                        setPicked(null);
                        setFeedback('none');
                        if (checkIdx + 1 < checkQuestions.length) {
                          setCheckIdx((i) => i + 1);
                        } else {
                          onComplete();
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
                  className={`relative h-24 rounded-3xl border-4 font-display text-4xl font-black flex items-center justify-center transition ${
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
  }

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

        <span className="px-3.5 py-1 rounded-full bg-orange-50 text-orange-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 7 · Level 1 of 26 · Discover Consonant Blends
        </span>

        <span className="text-xs font-extrabold text-slate-500">
          {exploredIds.length} / {STAGE7_INITIAL_BLENDS.length + STAGE7_FINAL_BLENDS.length} Blends
        </span>
      </div>

      <div className="rounded-3xl bg-orange-50 border border-orange-200 p-4 space-y-1 text-sm text-orange-950 font-semibold">
        <p className="font-extrabold">{STAGE7_INTRO_NARRATION[0]}</p>
        <p>{STAGE7_INTRO_NARRATION[1]} {STAGE7_INTRO_NARRATION[2]}</p>
      </div>

      {/* Initial vs Final Blends switcher */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => {
            setTab('initial');
            setSelected(STAGE7_INITIAL_BLENDS[0]);
            markExplored(STAGE7_INITIAL_BLENDS[0].id);
          }}
          className={`flex-1 py-3 rounded-2xl font-black text-sm transition border-2 ${
            tab === 'initial'
              ? 'bg-orange-500 text-white border-orange-600 shadow-sm'
              : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
          }`}
        >
          Initial Blends (16)
        </button>
        <button
          type="button"
          onClick={() => {
            setTab('final');
            setSelected(STAGE7_FINAL_BLENDS[0]);
            markExplored(STAGE7_FINAL_BLENDS[0].id);
          }}
          className={`flex-1 py-3 rounded-2xl font-black text-sm transition border-2 ${
            tab === 'final'
              ? 'bg-orange-500 text-white border-orange-600 shadow-sm'
              : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
          }`}
        >
          Final Blends (9)
        </button>
      </div>

      {/* Blend selector grid */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {list.map((item) => {
          const isSel = selected.id === item.id;
          const isSeen = exploredIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelected(item);
                markExplored(item.id);
                setActiveTileIdx(null);
              }}
              className={`py-2.5 rounded-2xl font-black text-sm border-2 transition ${
                isSel
                  ? 'bg-orange-500 text-white border-orange-600 shadow-sm scale-[1.03]'
                  : isSeen
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300'
              }`}
            >
              {item.blend}
            </button>
          );
        })}
      </div>

      {/* Interactive word card: each consonant individually tappable */}
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 text-orange-700 text-xs font-extrabold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Tap each letter to hear its own sound</span>
        </div>

        <div className="flex items-center justify-center gap-2.5 sm:gap-4 flex-wrap">
          {selected.wordLetters.map((ch, idx) => {
            const active = activeTileIdx === idx;
            return (
              <button
                key={`${selected.id}-${idx}`}
                type="button"
                onClick={() => playSingleLetter(ch, idx)}
                className={`w-16 h-20 sm:w-20 sm:h-24 rounded-3xl border-4 font-display text-4xl sm:text-5xl font-black transition-all flex items-center justify-center ${
                  active
                    ? 'bg-amber-300 border-amber-500 text-slate-900 scale-110 shadow-lg'
                    : 'bg-slate-50 border-slate-200 hover:border-orange-400 text-slate-900'
                }`}
              >
                {ch}
              </button>
            );
          })}
        </div>

        <p className="text-sm font-bold text-slate-500">
          {selected.letters[0]} and {selected.letters[1]} keep their own sounds in{' '}
          <span className="text-slate-900 font-black">{selected.exampleWord}</span>.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            disabled={isBlending}
            onClick={() => playBlendSequence(selected)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-slate-900 font-black shadow-sm"
          >
            <Play className="w-5 h-5" />
            <span>Blend &amp; Hear {selected.exampleWord}</span>
          </button>

          <button
            type="button"
            onClick={() => audioEngine.speakWord(selected.exampleWord.toLowerCase(), false)}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black"
          >
            <Volume2 className="w-5 h-5 text-orange-600" />
            <span>Word Audio</span>
          </button>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              setCheckIdx(0);
              setPhase('check');
            }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black shadow-md"
          >
            <Check className="w-5 h-5" />
            <span>Continue to Quick Check</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * Level 2 – Let's Blend Sounds:
 * Guided blending for STOP (CCVC), FROG (CCVC), HAND (CVCC), PLANT (CCVCC).
 */
export const Stage7LetsBlendSounds: React.FC<Stage7DiscoverBlendsProps> = ({
  onComplete,
  onBack,
}) => {
  const [idx, setIdx] = useState(0);
  const [activeTileIdx, setActiveTileIdx] = useState<number | null>(null);
  const [blended, setBlended] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const tokenRef = useRef(0);

  const item = STAGE7_LEVEL2_EXAMPLES[idx];

  const runBlend = (ex: typeof item) => {
    const token = ++tokenRef.current;
    setIsAnimating(true);
    setBlended(false);
    setActiveTileIdx(null);

    const step = (i: number) => {
      if (tokenRef.current !== token) return;
      if (i >= ex.phonemes.length) {
        setActiveTileIdx(null);
        setBlended(true);
        audioEngine.speakWord(ex.word, false, () => {
          if (tokenRef.current === token) setIsAnimating(false);
        });
        return;
      }
      setActiveTileIdx(i);
      audioEngine.speakPhoneme(ex.phonemes[i], false, () => {
        setTimeout(() => step(i + 1), 110);
      });
    };

    step(0);
  };

  useEffect(() => {
    const t = setTimeout(() => runBlend(item), 220);
    return () => {
      clearTimeout(t);
      tokenRef.current += 1;
    };
  }, [idx]);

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

        <span className="px-3.5 py-1 rounded-full bg-orange-50 text-orange-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 7 · Level 2 of 26 · Let&apos;s Blend Sounds ({idx + 1}/{STAGE7_LEVEL2_EXAMPLES.length})
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
        <span className="inline-block px-3.5 py-1 rounded-full bg-slate-100 text-slate-600 font-extrabold text-xs uppercase tracking-wider">
          {item.structure} Blending
        </span>

        <div
          className={`flex items-center justify-center transition-all duration-500 ${
            blended ? 'gap-1' : 'gap-3 sm:gap-4'
          }`}
        >
          {item.letters.map((ch, i) => {
            const active = activeTileIdx === i;
            return (
              <div
                key={`${item.word}-${i}`}
                className={`w-14 h-20 sm:w-18 sm:h-24 rounded-2xl border-4 font-display text-3xl sm:text-5xl font-black flex items-center justify-center transition-all ${
                  active
                    ? 'bg-amber-300 border-amber-500 text-slate-900 scale-110 shadow-lg'
                    : blended
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                      : 'bg-slate-50 border-slate-200 text-slate-900'
                }`}
              >
                {ch}
              </div>
            );
          })}
        </div>

        {blended && (
          <div className="font-display text-4xl font-black tracking-wide text-emerald-700">
            {item.word.toUpperCase()}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            disabled={isAnimating}
            onClick={() => runBlend(item)}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-slate-900 font-black shadow-sm"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Replay Blend</span>
          </button>

          <button
            type="button"
            onClick={() => audioEngine.speakWord(item.word, false)}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black"
          >
            <Volume2 className="w-5 h-5 text-orange-600" />
            <span>Say {item.word.toUpperCase()}</span>
          </button>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              if (idx + 1 < STAGE7_LEVEL2_EXAMPLES.length) {
                setIdx((i) => i + 1);
              } else {
                onComplete();
              }
            }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black shadow-md"
          >
            <span>
              {idx + 1 < STAGE7_LEVEL2_EXAMPLES.length
                ? `Next: ${STAGE7_LEVEL2_EXAMPLES[idx + 1].word.toUpperCase()}`
                : 'Start Level 3: CCVC Group 1'}
            </span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
