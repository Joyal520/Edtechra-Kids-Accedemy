import React, { useMemo, useRef, useState } from 'react';
import { Rocket } from 'lucide-react';
import { ActivityCard, AudioButton, FeedbackPanel, InstructionPanel, ProgressBar } from '../components/ui';
import { audioEngine } from '../audio/audioEngine';
import { PopTheBalloonActivity } from '../engine/PopTheBalloonActivity';
import { FeedTheMonsterActivity } from '../engine/FeedTheMonsterActivity';
import type { AdaptiveItemEvent } from '../store/AppContext';
import type { ActivityCompletionPayload, GameWorldConfig } from './types';

interface GameWorldEngineProps {
  config: GameWorldConfig;
  onComplete: (payload: ActivityCompletionPayload) => void;
}

export const GameWorldEngine: React.FC<GameWorldEngineProps> = ({ config, onComplete }) => {
  const startRef = useRef(Date.now());
  const eventsRef = useRef<AdaptiveItemEvent[]>([]);

  const items = useMemo(
    () => Array.from(new Map(config.items.map((it) => [it.label, it])).values()).slice(0, 6),
    [config.items]
  );
  const [roundIdx, setRoundIdx] = useState(0);
  const [altitude, setAltitude] = useState(0);
  const [feedback, setFeedback] = useState<{ tone: 'info' | 'success' | 'retry'; msg: string }>({
    tone: 'info',
    msg: 'Listen to the target sound or word and select the matching tile.',
  });

  const wrapLegacyComplete = (acc: number, typeLabel: string) => {
    onComplete({
      activityType: typeLabel,
      accuracy: acc,
      attempts: Math.max(1, config.items.length),
      avgResponseMs: 2200,
      events: config.items.slice(0, 4).map((it) => ({
        target: it.label,
        isCorrect: acc >= 70,
        responseMs: 2200,
        isWord: !it.isPhoneme,
      })),
    });
  };

  if (config.kind === 'pop-balloon') {
    return (
      <PopTheBalloonActivity
        title={config.title}
        items={config.items}
        onComplete={(acc) => wrapLegacyComplete(acc, 'game-pop-balloon')}
      />
    );
  }

  if (config.kind === 'feed-monster') {
    return (
      <FeedTheMonsterActivity
        words={config.items.map((i) => i.label)}
        onComplete={(acc) => wrapLegacyComplete(acc, 'game-feed-monster')}
      />
    );
  }

  const rounds = Math.min(5, items.length);
  const target = items[roundIdx];
  if (!target) return null;

  const speakCurrent = () => {
    if (target.isPhoneme) audioEngine.speakPhoneme(target.label);
    else audioEngine.speakWord(target.label);
  };

  const handleFuelTap = (picked: string) => {
    const isCorrect = picked === target.label;
    eventsRef.current.push({
      target: target.label,
      isCorrect,
      responseMs: Date.now() - startRef.current,
      confusedWith: isCorrect ? undefined : picked,
      isWord: !target.isPhoneme,
    });
    startRef.current = Date.now();

    if (isCorrect) {
      audioEngine.playSfx('whoosh');
      const nextAlt = Math.round(((roundIdx + 1) / rounds) * 100);
      setAltitude(nextAlt);
      setFeedback({ tone: 'success', msg: `Correct — "${picked}" selected.` });

      setTimeout(() => {
        if (roundIdx + 1 < rounds) {
          setRoundIdx((r) => r + 1);
          setFeedback({ tone: 'info', msg: 'Tap Hear Target for the next round.' });
        } else {
          audioEngine.playSfx('fanfare');
          const evs = eventsRef.current;
          const acc = Math.max(
            60,
            Math.round((evs.filter((e) => e.isCorrect).length / Math.max(1, evs.length)) * 100)
          );
          const avgMs = Math.round(evs.reduce((s, e) => s + e.responseMs, 0) / Math.max(1, evs.length));
          onComplete({
            activityType: config.kind === 'mixed-boss' ? 'game-mixed-boss' : 'game-word-rocket',
            accuracy: acc,
            attempts: evs.length,
            avgResponseMs: avgMs,
            events: evs,
          });
        }
      }, 700);
    } else {
      audioEngine.playSfx('tryAgain');
      setFeedback({
        tone: 'retry',
        msg: `That card says "${picked}". Listen again for "${target.label}".`,
      });
    }
  };

  return (
    <div className="space-y-4">
      <InstructionPanel
        objective={config.learningObjective ?? 'Recognize taught sounds and words quickly and accurately'}
        instruction={feedback.msg}
        speechText={target.label}
      />

      {feedback.tone !== 'info' && <FeedbackPanel tone={feedback.tone} message={feedback.msg} />}

      <ActivityCard className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
              {config.kind === 'mixed-boss' ? 'Adaptive Review Check' : 'Focused Recognition Challenge'}
            </div>
            <h3 className="font-display text-lg font-bold text-[#14213D]">{config.title}</h3>
          </div>
          <AudioButton
            variant="phoneme"
            label={`Hear Target: ${target.label}`}
            onClick={speakCurrent}
          />
        </div>

        <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-[#475569]">
            <span className="inline-flex items-center gap-1 text-[#0F766E]">
              <Rocket className="h-3.5 w-3.5" /> Mission Progress
            </span>
            <span>
              Round {roundIdx + 1} of {rounds}
            </span>
          </div>
          <ProgressBar value={altitude} />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {items.map((it) => (
            <button
              key={it.label}
              type="button"
              onClick={() => handleFuelTap(it.label)}
              className="btn-calm min-h-[60px] rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 font-phonics text-2xl font-bold text-[#14213D] hover:border-[#0F766E] hover:bg-[#F0FDFA]"
            >
              {it.label}
            </button>
          ))}
        </div>
      </ActivityCard>
    </div>
  );
};
