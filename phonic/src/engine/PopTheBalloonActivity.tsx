import React, { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { ActivityCard, AudioButton, FeedbackPanel, InstructionPanel, ProgressBar } from '../components/ui';
import { audioEngine } from '../audio/audioEngine';

interface BalloonTarget {
  label: string;
  isPhoneme?: boolean;
}

interface PopTheBalloonActivityProps {
  items: BalloonTarget[];
  title?: string;
  onComplete: (accuracyPct: number) => void;
}

export const PopTheBalloonActivity: React.FC<PopTheBalloonActivityProps> = ({
  items,
  title = 'Sound & Word Check',
  onComplete,
}) => {
  const pool = useMemo(() => {
    const unique = Array.from(new Map(items.map((it) => [it.label, it])).values());
    return unique.slice(0, 6);
  }, [items]);

  const [roundIdx, setRoundIdx] = useState(0);
  const [matchedIndices, setMatchedIndices] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<{ tone: 'info' | 'success' | 'retry'; msg: string }>({
    tone: 'info',
    msg: 'Listen carefully and select the matching sound or word tile.',
  });

  const targets = useMemo(() => pool.slice(0, Math.min(5, pool.length)), [pool]);
  const currentTarget = targets[roundIdx];

  if (!currentTarget || pool.length === 0) return null;

  const speakCurrent = () => {
    if (currentTarget.isPhoneme) audioEngine.speakPhoneme(currentTarget.label);
    else audioEngine.speakWord(currentTarget.label);
  };

  const handleSelect = (idx: number, item: BalloonTarget) => {
    if (matchedIndices.includes(idx)) return;
    if (item.label === currentTarget.label) {
      audioEngine.playSfx('pop');
      setFeedback({ tone: 'success', msg: `Correct — "${item.label}".` });
      const nextMatched = [...matchedIndices, idx];
      setMatchedIndices(nextMatched);
      setTimeout(() => {
        if (roundIdx + 1 < targets.length) {
          setRoundIdx((r) => r + 1);
          setFeedback({ tone: 'info', msg: 'Tap Hear Target for the next item.' });
        } else {
          audioEngine.playSfx('fanfare');
          const acc = Math.max(60, Math.round(100 - mistakes * 10));
          onComplete(acc);
        }
      }, 650);
    } else {
      audioEngine.playSfx('tryAgain');
      setMistakes((m) => m + 1);
      setFeedback({
        tone: 'retry',
        msg: `That tile is "${item.label}". Listen carefully for "${currentTarget.label}".`,
      });
    }
  };

  return (
    <div className="space-y-4">
      <InstructionPanel
        objective="Match spoken sounds and words to print accurately"
        instruction={feedback.msg}
        speechText={currentTarget.label}
      />

      {feedback.tone !== 'info' && <FeedbackPanel tone={feedback.tone} message={feedback.msg} />}

      <ActivityCard className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-[#14213D]">{title}</h3>
            <p className="text-xs font-semibold text-[#475569]">
              Round {roundIdx + 1} of {targets.length}
            </p>
          </div>
          <AudioButton variant="phoneme" label="Hear Target" onClick={speakCurrent} />
        </div>

        <ProgressBar value={(matchedIndices.length / targets.length) * 100} />

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 py-1">
          {pool.map((item, idx) => {
            const isDone = matchedIndices.includes(idx);
            return (
              <button
                key={`${item.label}-${idx}`}
                type="button"
                disabled={isDone}
                onClick={() => handleSelect(idx, item)}
                className={`btn-calm min-h-[76px] flex items-center justify-center rounded-2xl border px-3 py-3 font-phonics text-2xl sm:text-3xl font-bold transition ${
                  isDone
                    ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D] opacity-70'
                    : 'border-[#CBD5E1] bg-white text-[#14213D] hover:border-[#0F766E] hover:bg-[#F0FDFA]'
                }`}
              >
                {isDone ? (
                  <span className="inline-flex items-center gap-1.5 text-base font-display">
                    <Check className="h-4 w-4" /> {item.label}
                  </span>
                ) : (
                  item.label
                )}
              </button>
            );
          })}
        </div>
      </ActivityCard>
    </div>
  );
};
