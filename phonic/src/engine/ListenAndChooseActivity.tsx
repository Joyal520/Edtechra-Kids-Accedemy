import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { AnswerConfetti } from '../components/ui/AnswerFeedback';
import { audioEngine } from '../audio/audioEngine';
import { getWordVisual } from '../assets/wordVisuals';
import { BuddySpeech } from '../components/characters/BuddySpeech';

export interface ListenChoiceQuestion {
  id: string;
  prompt: string;
  speakTarget: string;
  isPhoneme?: boolean;
  options: { label: string; sublabel?: string; showPicture?: boolean }[];
  correctIndex: number;
  hint: string;
}

interface ListenAndChooseActivityProps {
  questions: ListenChoiceQuestion[];
  onComplete: (accuracyPct: number) => void;
}

export const ListenAndChooseActivity: React.FC<ListenAndChooseActivityProps> = ({
  questions,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'retry'>('idle');
  const [mistakes, setMistakes] = useState(0);

  const q = questions[idx];
  if (!q) return null;

  const playTarget = () => {
    if (q.isPhoneme) audioEngine.speakPhoneme(q.speakTarget);
    else audioEngine.speak(q.speakTarget);
  };

  const handleChoose = (optIdx: number) => {
    if (status === 'correct') return;
    setSelected(optIdx);
    if (optIdx === q.correctIndex) {
      setStatus('correct');
      audioEngine.playSfx('correct');
      setTimeout(() => {
        if (idx + 1 < questions.length) {
          setIdx((i) => i + 1);
          setSelected(null);
          setStatus('idle');
        } else {
          const total = questions.length;
          const acc = Math.max(55, Math.round(((total - mistakes * 0.5) / total) * 100));
          onComplete(Math.min(100, acc));
        }
      }, 900);
    } else {
      setStatus('retry');
      setMistakes((m) => m + 1);
      audioEngine.playSfx('tryAgain');
    }
  };

  return (
    <div className="space-y-4">
      <BuddySpeech
        mood={status === 'correct' ? 'cheering' : status === 'retry' ? 'encouraging' : 'thinking'}
        tone={status === 'retry' ? 'encourage' : 'info'}
        message={
          status === 'retry'
            ? `Let's try again! ${q.hint}`
            : q.prompt
        }
        speechText={q.speakTarget}
      />

      <div className="rounded-3xl bg-white border-2 border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-600">
            Question {idx + 1} / {questions.length}
          </span>
          <button
            type="button"
            onClick={playTarget}
            className="btn-3d flex items-center gap-2 rounded-2xl bg-sky-500 px-4 py-2 font-display text-sm font-bold text-white shadow-[0_3px_0_#0284C7]"
          >
            <Volume2 className="h-4 w-4" /> Play Clue
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {q.options.map((opt, optIdx) => {
            const vis = opt.showPicture ? getWordVisual(opt.label) : null;
            const isChosen = selected === optIdx;
            const isCorrectBtn = status === 'correct' && optIdx === q.correctIndex;
            const isWrongBtn = status === 'retry' && isChosen;

            return (
              <button
                key={`${opt.label}-${optIdx}`}
                type="button"
                onClick={() => handleChoose(optIdx)}
                className={`relative btn-3d flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition ${
                  isCorrectBtn
                    ? 'animate-success-pop border-emerald-500 bg-emerald-50 shadow-[0_3px_0_#10B981]'
                    : isWrongBtn
                      ? 'animate-shake-gentle border-rose-500 bg-rose-50'
                      : 'border-slate-200 bg-slate-50 hover:border-sky-300 hover:bg-white shadow-[0_3px_0_#CBD5E1]'
                }`}
              >
                <AnswerConfetti active={isCorrectBtn} />
                {vis && (
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-2xl ${vis.bgClass} ${vis.borderClass}`}>
                    {vis.emoji}
                  </span>
                )}
                <div>
                  <div className="font-display text-xl font-bold text-slate-800">{opt.label}</div>
                  {opt.sublabel && <div className="text-xs font-bold text-slate-500">{opt.sublabel}</div>}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
