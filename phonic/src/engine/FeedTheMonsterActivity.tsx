import React, { useMemo, useState } from 'react';
import { ActivityCard, AudioButton, FeedbackPanel, InstructionPanel, ProgressBar } from '../components/ui';
import { audioEngine } from '../audio/audioEngine';

interface FeedTheMonsterActivityProps {
  words: string[];
  onComplete: (accuracyPct: number) => void;
}

export const FeedTheMonsterActivity: React.FC<FeedTheMonsterActivityProps> = ({ words, onComplete }) => {
  const snackPool = useMemo(() => Array.from(new Set(words)).slice(0, 6), [words]);
  const [idx, setIdx] = useState(0);
  const [fedCount, setFedCount] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<{ tone: 'info' | 'success' | 'retry'; msg: string }>({
    tone: 'info',
    msg: 'Listen to the target word and select the matching word card.',
  });

  const target = snackPool[idx];
  if (!target) return null;

  const handleFeed = (word: string) => {
    if (word === target) {
      audioEngine.playSfx('correct');
      audioEngine.speakWord(word);
      setFeedback({ tone: 'success', msg: `Correct — "${word}".` });
      setFedCount((c) => c + 1);
      setTimeout(() => {
        if (idx + 1 < snackPool.length) {
          setIdx((i) => i + 1);
          setFeedback({ tone: 'info', msg: 'Listen and select the next target word.' });
        } else {
          audioEngine.playSfx('fanfare');
          onComplete(Math.max(60, Math.round(100 - mistakes * 10)));
        }
      }, 650);
    } else {
      audioEngine.playSfx('tryAgain');
      setMistakes((m) => m + 1);
      setFeedback({
        tone: 'retry',
        msg: `That word says "${word}". Listen again for "${target}".`,
      });
    }
  };

  return (
    <div className="space-y-4">
      <InstructionPanel
        objective="Decode and select the requested target word"
        instruction={feedback.msg}
        speechText={target}
      />

      {feedback.tone !== 'info' && <FeedbackPanel tone={feedback.tone} message={feedback.msg} />}

      <ActivityCard className="space-y-5 text-center">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold text-[#475569]">
            Words Read: {fedCount} / {snackPool.length}
          </span>
          <AudioButton variant="word" label={`Hear Word: ${target}`} onClick={() => audioEngine.speakWord(target)} />
        </div>

        <ProgressBar value={(fedCount / snackPool.length) * 100} />

        <div className="inline-flex flex-col items-center rounded-2xl border border-[#E2DDD5] bg-[#FAF8F5] px-8 py-4">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
            Target Word
          </span>
          <span className="font-phonics text-3xl sm:text-4xl font-bold text-[#14213D] mt-0.5">
            {target}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {snackPool.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => handleFeed(w)}
              className="btn-calm min-h-[58px] rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 font-phonics text-xl font-bold text-[#14213D] hover:border-[#0F766E] hover:bg-[#F0FDFA]"
            >
              {w}
            </button>
          ))}
        </div>
      </ActivityCard>
    </div>
  );
};
