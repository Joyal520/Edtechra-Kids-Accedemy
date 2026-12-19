import React, { useEffect, useRef, useState } from 'react';
import { AudioButton, ActivityCard, FeedbackPanel, InstructionPanel } from '../components/ui';
import { audioEngine } from '../audio/audioEngine';
import { getWordVisual } from '../assets/wordVisuals';
import { computeAdaptiveDirective } from '../adaptive/adaptiveEngine';
import type { AdaptiveItemEvent } from '../store/AppContext';
import type { ActivityCompletionPayload, AudioChoiceConfig } from './types';

interface AudioChoiceEngineProps {
  config: AudioChoiceConfig;
  unitBestAccuracy?: number;
  onComplete: (payload: ActivityCompletionPayload) => void;
}

export const AudioChoiceEngine: React.FC<AudioChoiceEngineProps> = ({
  config,
  unitBestAccuracy,
  onComplete,
}) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'retry'>('idle');
  const [consecutiveMisses, setConsecutiveMisses] = useState(0);
  const [streak, setStreak] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [slowMode, setSlowMode] = useState(false);

  const itemStartRef = useRef<number>(Date.now());
  const eventsRef = useRef<AdaptiveItemEvent[]>([]);
  const totalAttemptsRef = useRef(0);

  useEffect(() => {
    return audioEngine.subscribeSpeaking((sp) => setIsSpeaking(sp));
  }, []);

  useEffect(() => {
    itemStartRef.current = Date.now();
  }, [idx]);

  const item = config.items[idx];
  if (!item) return null;

  const directive = computeAdaptiveDirective(unitBestAccuracy, consecutiveMisses, streak);
  const effectiveSlow = slowMode || directive.slowAudio;

  const displayedOptions = item.options
    .map((opt, origIdx) => ({ opt, origIdx }))
    .filter((entry, pos) => {
      if (directive.difficulty !== 'supported' || item.options.length <= 2) return true;
      return entry.origIdx === item.correctIndex || pos < Math.max(2, directive.distractorCount);
    });

  const playClue = () => {
    if (item.mode === 'same-different' && item.secondarySpeakTarget) {
      audioEngine.speak(`${item.speakTarget} ... ... ${item.secondarySpeakTarget}`, {
        rate: effectiveSlow ? 0.72 : 0.88,
        isInstruction: true,
      });
      return;
    }
    if (item.isPhoneme) {
      audioEngine.speakPhoneme(item.speakTarget, effectiveSlow);
    } else if (item.mode === 'vocab-listen' || item.mode === 'beginning-sound') {
      audioEngine.speakWord(item.speakTarget, effectiveSlow);
    } else {
      audioEngine.speak(item.speakTarget, {
        rate: effectiveSlow ? 0.72 : 0.9,
        isInstruction: true,
      });
    }
  };

  const handleChoose = (origIdx: number, optLabel: string) => {
    if (status === 'correct') return;
    const responseMs = Date.now() - itemStartRef.current;
    totalAttemptsRef.current += 1;
    setSelected(origIdx);

    const isCorrect = origIdx === item.correctIndex;
    eventsRef.current.push({
      target: item.targetKey,
      isCorrect,
      responseMs,
      confusedWith: isCorrect ? undefined : optLabel,
      isWord: !item.isPhoneme && item.mode !== 'syllable-count' && item.mode !== 'comprehension',
    });

    if (isCorrect) {
      setStatus('correct');
      setConsecutiveMisses(0);
      setStreak((s) => s + 1);
      audioEngine.playSfx('correct');

      setTimeout(() => {
        if (idx + 1 < config.items.length) {
          setIdx((i) => i + 1);
          setSelected(null);
          setStatus('idle');
        } else {
          const allEv = eventsRef.current;
          const correctCount = allEv.filter((e) => e.isCorrect).length;
          const firstTryCorrect = config.items.filter((q) => {
            const firstEv = allEv.find((e) => e.target === q.targetKey);
            return firstEv?.isCorrect;
          }).length;
          const acc = Math.max(
            50,
            Math.round((firstTryCorrect / Math.max(1, config.items.length)) * 100)
          );
          const avgMs = Math.round(
            allEv.reduce((s, e) => s + e.responseMs, 0) / Math.max(1, allEv.length)
          );
          onComplete({
            activityType: `audio-choice-${item.mode}`,
            accuracy: Math.min(100, Math.max(acc, Math.round((correctCount / allEv.length) * 100))),
            attempts: totalAttemptsRef.current,
            avgResponseMs: avgMs,
            events: allEv,
          });
        }
      }, 800);
    } else {
      setStatus('retry');
      setStreak(0);
      setConsecutiveMisses((m) => m + 1);
      audioEngine.playSfx('tryAgain');
    }
  };

  return (
    <div className="space-y-4">
      <InstructionPanel
        objective={config.learningObjective ?? 'Listen carefully and select the matching answer'}
        instruction={item.prompt}
        speechText={item.prompt}
      />

      <ActivityCard className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded-lg border border-[#E2DDD5] bg-[#FAF8F5] px-3 py-1 text-xs font-bold text-[#475569]">
              Question {idx + 1} of {config.items.length}
            </span>
            {directive.difficulty === 'supported' && (
              <span className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-1 text-[11px] font-semibold text-[#B45309]">
                Guided Support Active
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <AudioButton
              variant="slow"
              label={effectiveSlow ? 'Slow On' : 'Slow'}
              active={effectiveSlow}
              onClick={() => setSlowMode((s) => !s)}
            />
            <AudioButton
              variant="repeat"
              label="Repeat"
              onClick={() => audioEngine.speakInstruction(item.prompt)}
            />
            <AudioButton
              variant="phoneme"
              label="Hear Target"
              active={isSpeaking}
              onClick={playClue}
            />
          </div>
        </div>

        {/* Calm sound-wave indicator */}
        <div className="flex items-center justify-center gap-1.5 h-5" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((bar) => (
            <span
              key={bar}
              className={`w-1.5 rounded-full transition-all ${
                isSpeaking ? 'bg-[#0F766E] animate-wave-bar' : 'bg-[#E2DDD5]'
              }`}
              style={{
                height: isSpeaking ? `${8 + ((bar * 5) % 12)}px` : '5px',
                animationDelay: `${bar * 0.1}s`,
              }}
            />
          ))}
        </div>

        {status === 'correct' && (
          <FeedbackPanel tone="success" message="Correct! Good listening." />
        )}
        {status === 'retry' && (
          <FeedbackPanel tone="retry" message="Try again." hint={item.hint} />
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {displayedOptions.map(({ opt, origIdx }) => {
            const vis = opt.showPicture || directive.showVisualCue ? getWordVisual(opt.label) : null;
            const isChosen = selected === origIdx;
            const isCorrectBtn = status === 'correct' && origIdx === item.correctIndex;
            const isWrongBtn = status === 'retry' && isChosen;

            return (
              <button
                key={`${opt.label}-${origIdx}`}
                type="button"
                onClick={() => handleChoose(origIdx, opt.label)}
                className={`btn-calm min-h-[64px] flex items-center gap-3.5 rounded-xl border p-4 text-left transition ${
                  isCorrectBtn
                    ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D] animate-pop-in'
                    : isWrongBtn
                      ? 'border-[#B45309] bg-[#FFFBEB] text-[#14213D] animate-shake-gentle'
                      : 'border-[#CBD5E1] bg-white text-[#14213D] hover:border-[#0F766E] hover:bg-[#F0FDFA]/50'
                }`}
              >
                {vis && opt.showPicture && (
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] text-2xl"
                    aria-hidden="true"
                  >
                    {vis.emoji}
                  </span>
                )}
                <div className="min-w-0">
                  <div className="font-phonics text-xl font-bold leading-snug">{opt.label}</div>
                  {opt.sublabel && (
                    <div className="text-xs font-medium text-[#475569]">{opt.sublabel}</div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </ActivityCard>
    </div>
  );
};
