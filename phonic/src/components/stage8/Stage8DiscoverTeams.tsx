import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import type { Stage8PatternId } from '../../store/AppContext';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import {
  STAGE8_GRAPHEME_CONFIGS,
  STAGE8_INTRO_NARRATION,
  STAGE8_ORDER,
} from './stage8Config';

interface Stage8DiscoverTeamsProps {
  completedSounds: Stage8PatternId[];
  onSoundDiscovered: (sound: Stage8PatternId) => void;
  onComplete: () => void;
  onBack: () => void;
}

function playTeamPhoneme(key: string, onEnd?: () => void) {
  if (key === 'th_unvoiced' || key === 'th_voiced') {
    audioEngine.speakWordAsset(`https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/sounds/${key}.mp3`, key, { slow: false, onEnd });
    return;
  }
  audioEngine.speakPhoneme(key, false, onEnd);
}

function renderHighlightedWord(word: string, target: string) {
  const upperWord = word.toUpperCase();
  const upperTarget = target.toUpperCase();
  const idx = upperWord.indexOf(upperTarget);
  if (idx < 0) return <span>{upperWord}</span>;
  return (
    <span className="inline-flex items-baseline gap-0.5">
      {upperWord.slice(0, idx) && <span>{upperWord.slice(0, idx)}</span>}
      <span className="px-2 py-0.5 rounded-xl bg-violet-100 text-violet-800 border-2 border-violet-300">
        {upperWord.slice(idx, idx + upperTarget.length)}
      </span>
      {upperWord.slice(idx + upperTarget.length) && (
        <span>{upperWord.slice(idx + upperTarget.length)}</span>
      )}
    </span>
  );
}

export const Stage8DiscoverTeams: React.FC<Stage8DiscoverTeamsProps> = ({
  completedSounds,
  onSoundDiscovered,
  onComplete,
  onBack,
}) => {
  const [sectionIdx, setSectionIdx] = useState<number>(() => {
    const firstTodo = STAGE8_ORDER.findIndex((s) => !completedSounds.includes(s));
    return firstTodo >= 0 ? firstTodo : 0;
  });
  const [phase, setPhase] = useState<'discover' | 'identify' | 'mixed'>('discover');
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [activeSeqIdx, setActiveSeqIdx] = useState<number | null>(null);
  const [mixedIdx, setMixedIdx] = useState(0);
  const [showIntroTip, setShowIntroTip] = useState(true);
  const tokenRef = useRef(0);

  const currentId = STAGE8_ORDER[sectionIdx];
  const cfg = STAGE8_GRAPHEME_CONFIGS[currentId];

  const playSequence = (seq: string[]) => {
    const token = ++tokenRef.current;
    if (seq.length <= 1) {
      setActiveSeqIdx(0);
      playTeamPhoneme(seq[0], () => {
        if (tokenRef.current === token) setActiveSeqIdx(null);
      });
      return;
    }
    setActiveSeqIdx(0);
    playTeamPhoneme(seq[0], () => {
      if (tokenRef.current !== token) return;
      setTimeout(() => {
        if (tokenRef.current !== token) return;
        setActiveSeqIdx(1);
        playTeamPhoneme(seq[1], () => {
          if (tokenRef.current === token) setActiveSeqIdx(null);
        });
      }, 120);
    });
  };

  const identifyOptions = useMemo(() => {
    const all = [cfg.upper, ...cfg.distractors.slice(0, 2).map((d) => d.toUpperCase())];
    return Array.from(new Set(all)).sort((a, b) => a.localeCompare(b));
  }, [cfg]);

  const mixedQuestions = useMemo(
    () =>
      STAGE8_ORDER.map((id, i) => {
        const c = STAGE8_GRAPHEME_CONFIGS[id];
        const d1 = STAGE8_GRAPHEME_CONFIGS[STAGE8_ORDER[(i + 1) % STAGE8_ORDER.length]].upper;
        const d2 = STAGE8_GRAPHEME_CONFIGS[STAGE8_ORDER[(i + 3) % STAGE8_ORDER.length]].upper;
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
        tokenRef.current += 1;
      };
    }
    const q = mixedQuestions[mixedIdx];
    if (q) {
      const t = setTimeout(() => playSequence(q.seq), 180);
      return () => {
        clearTimeout(t);
        tokenRef.current += 1;
      };
    }
  }, [phase, sectionIdx, mixedIdx, cfg.phonemeSequence, mixedQuestions]);

  const handleCardSelect = (id: Stage8PatternId) => {
    const idx = STAGE8_ORDER.indexOf(id);
    if (idx >= 0) {
      setSectionIdx(idx);
      setPhase('discover');
      setPicked(null);
      setFeedback('none');
      playSequence(STAGE8_GRAPHEME_CONFIGS[id].phonemeSequence);
    }
  };

  const handleIdentifyPick = (opt: string) => {
    if (feedback === 'correct') return;
    setPicked(opt);
    if (opt === cfg.upper) {
      setFeedback('correct');
      audioEngine.playSfx('correct');
      onSoundDiscovered(currentId);
      setTimeout(() => {
        setPicked(null);
        setFeedback('none');
        if (sectionIdx + 1 < STAGE8_ORDER.length) {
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

  const handleMixedPick = (opt: string) => {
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
  };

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

        <span className="px-3.5 py-1 rounded-full bg-violet-50 text-violet-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 8 · Level 1 of 21 · Special Sound Teams
        </span>

        <span className="text-xs font-extrabold text-slate-500">
          {phase === 'mixed'
            ? `Mix ${mixedIdx + 1} / ${mixedQuestions.length}`
            : `Team ${sectionIdx + 1} / ${STAGE8_ORDER.length}`}
        </span>
      </div>

      {/* Six grapheme cards */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {STAGE8_ORDER.map((id, idx) => {
          const item = STAGE8_GRAPHEME_CONFIGS[id];
          const done = completedSounds.includes(id);
          const active = phase !== 'mixed' && idx === sectionIdx;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleCardSelect(id)}
              className={`rounded-2xl py-2.5 px-2 text-center font-black transition border-2 ${
                active
                  ? 'bg-violet-600 text-white border-violet-700 shadow-md scale-[1.03]'
                  : done
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-violet-300'
              }`}
            >
              <div className="text-lg leading-tight">{item.upper}</div>
              <div className={`text-[10px] font-bold ${active ? 'text-violet-100' : 'text-slate-400'}`}>
                {item.sound}
              </div>
            </button>
          );
        })}
      </div>

      {showIntroTip && phase === 'discover' && sectionIdx === 0 && (
        <div className="rounded-3xl bg-violet-50 border border-violet-200 p-4 flex items-start justify-between gap-3">
          <div className="space-y-1 text-sm text-violet-950 font-semibold leading-relaxed">
            <p className="font-extrabold">{STAGE8_INTRO_NARRATION[0]}</p>
            <p>{STAGE8_INTRO_NARRATION[1]}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowIntroTip(false)}
            className="text-xs font-extrabold text-violet-700 px-2.5 py-1 rounded-xl bg-white border border-violet-200 shrink-0"
          >
            Got it
          </button>
        </div>
      )}

      {phase === 'discover' && (
        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-md p-6 md:p-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50 text-violet-700 text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>
              {currentId === 'nk'
                ? 'Two-Sound Sequence: /ŋ/ + /k/'
                : currentId === 'th'
                  ? 'Unvoiced /θ/ & Voiced /ð/'
                  : 'Two Letters · One Sound'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => playSequence(cfg.phonemeSequence)}
            className="mx-auto block w-44 h-36 rounded-3xl bg-gradient-to-br from-violet-50 to-fuchsia-50 border-4 border-violet-300 shadow-sm hover:scale-105 active:scale-95 transition flex flex-col items-center justify-center gap-1"
          >
            <span className="text-5xl font-black tracking-wide text-slate-900">{cfg.upper}</span>
            <span className="text-lg font-extrabold text-slate-500">{cfg.letter}</span>
          </button>

          {currentId === 'nk' && (
            <div className="flex items-center justify-center gap-3">
              {['/ŋ/', '/k/'].map((sym, i) => (
                <span
                  key={sym}
                  className={`px-4 py-2 rounded-2xl border-2 font-black text-lg transition ${
                    activeSeqIdx === i
                      ? 'bg-amber-300 border-amber-500 text-slate-900 scale-105'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  {sym}
                </span>
              ))}
            </div>
          )}

          <div className="space-y-2">
            <p className="text-2xl font-black text-violet-700">{cfg.sound}</p>
            <p className="text-base font-semibold text-slate-600 max-w-md mx-auto whitespace-pre-line">
              {cfg.narration.join('\n')}
            </p>
          </div>

          {currentId === 'th' ? (
            <div className="grid sm:grid-cols-2 gap-3 max-w-lg mx-auto">
              <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                  1. Unvoiced TH (/θ/)
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => playTeamPhoneme('th_unvoiced')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 text-slate-900 font-black text-sm"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>/θ/</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => audioEngine.speakWord('thin', false)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-sky-200 text-slate-800 font-black text-sm"
                  >
                    {renderHighlightedWord('THIN', 'TH')}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-fuchsia-50 border border-fuchsia-200 p-4 space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-fuchsia-700">
                  2. Voiced TH (/ð/)
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => playTeamPhoneme('th_voiced')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 text-slate-900 font-black text-sm"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>/ð/</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => audioEngine.speakWord('this', false)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-fuchsia-200 text-slate-800 font-black text-sm"
                  >
                    {renderHighlightedWord('THIS', 'TH')}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => playSequence(cfg.phonemeSequence)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-black shadow-sm"
              >
                <Volume2 className="w-5 h-5" />
                <span>Listen {cfg.sound}</span>
              </button>

              <button
                type="button"
                onClick={() => audioEngine.speakWord(cfg.exampleWord.toLowerCase(), false)}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black"
              >
                <Volume2 className="w-5 h-5 text-violet-600" />
                {renderHighlightedWord(cfg.exampleWord, cfg.upper)}
              </button>
            </div>
          )}

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setPhase('identify')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-black text-base shadow-md"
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
            Which sound team makes {cfg.sound}?
          </h2>
          <button
            type="button"
            onClick={() => playSequence(cfg.phonemeSequence)}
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
                  onClick={() => handleIdentifyPick(opt)}
                  className={`relative py-6 rounded-3xl border-4 text-3xl font-black transition ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105'
                      : isWrong
                        ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                        : 'bg-slate-50 hover:bg-violet-50 border-slate-200 hover:border-violet-300 text-slate-900'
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
            <span>Mixed Sound Team Check</span>
          </div>
          <h2 className="text-2xl font-black text-slate-900">
            Listen and tap the matching sound team!
          </h2>
          <button
            type="button"
            onClick={() => playSequence(mixedQuestions[mixedIdx].seq)}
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
                  onClick={() => handleMixedPick(opt)}
                  className={`relative py-6 rounded-3xl border-4 text-3xl font-black transition ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-700 scale-105'
                      : isWrong
                        ? 'bg-rose-50 border-rose-400 text-rose-700 animate-shake'
                        : 'bg-slate-50 hover:bg-violet-50 border-slate-200 hover:border-violet-300 text-slate-900'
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
