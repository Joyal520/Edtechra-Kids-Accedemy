import React, { useMemo, useRef, useState } from 'react';
import { Check, Volume2 } from 'lucide-react';
import { ActivityCard, FeedbackPanel, InstructionPanel } from '../components/ui';
import { audioEngine } from '../audio/audioEngine';
import { getWordVisual } from '../assets/wordVisuals';
import type { AdaptiveItemEvent } from '../store/AppContext';
import type { ActivityCompletionPayload, MatchingConfig } from './types';

interface MatchingEngineProps {
  config: MatchingConfig;
  onComplete: (payload: ActivityCompletionPayload) => void;
}

interface FlipCard {
  uid: string;
  pairId: string;
  side: 'left' | 'right';
  label: string;
  emoji?: string;
}

export const MatchingEngine: React.FC<MatchingEngineProps> = ({ config, onComplete }) => {
  const startRef = useRef(Date.now());
  const eventsRef = useRef<AdaptiveItemEvent[]>([]);

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ tone: 'info' | 'success' | 'retry'; msg: string }>({
    tone: 'info',
    msg: 'Tap a card on the left, then tap its matching partner on the right.',
  });

  const shuffledRight = useMemo(() => {
    const arr = [...config.pairs];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [config.pairs]);

  const flipDeck: FlipCard[] = useMemo(() => {
    const deck: FlipCard[] = [];
    config.pairs.slice(0, 4).forEach((p) => {
      deck.push({ uid: `L-${p.id}`, pairId: p.id, side: 'left', label: p.leftLabel });
      deck.push({
        uid: `R-${p.id}`,
        pairId: p.id,
        side: 'right',
        label: p.rightLabel,
        emoji: p.rightEmoji ?? getWordVisual(p.rightLabel).emoji,
      });
    });
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }, [config.pairs]);

  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [locked, setLocked] = useState(false);

  const emitDone = () => {
    const evs = eventsRef.current;
    const total = Math.max(1, evs.length);
    const correctCount = evs.filter((e) => e.isCorrect).length;
    const acc = Math.max(55, Math.round((correctCount / total) * 100));
    const avgMs = Math.round(evs.reduce((s, e) => s + e.responseMs, 0) / total);
    audioEngine.playSfx('fanfare');
    onComplete({
      activityType: `matching-${config.mode}`,
      accuracy: acc,
      attempts: total,
      avgResponseMs: avgMs,
      events: evs,
    });
  };

  const handleTapRight = (pairId: string, rightLabel: string) => {
    if (!selectedLeft || matchedIds.includes(pairId)) return;
    const isCorrect = selectedLeft === pairId;
    const leftPair = config.pairs.find((p) => p.id === selectedLeft);
    eventsRef.current.push({
      target: leftPair?.leftLabel ?? selectedLeft,
      isCorrect,
      responseMs: Date.now() - startRef.current,
      confusedWith: isCorrect ? undefined : rightLabel,
      isWord: config.mode === 'word-picture' || config.mode === 'rhyme-pairs',
    });
    startRef.current = Date.now();

    if (isCorrect) {
      audioEngine.playSfx('correct');
      audioEngine.speakWord(rightLabel);
      const next = [...matchedIds, pairId];
      setMatchedIds(next);
      setSelectedLeft(null);
      setFeedback({
        tone: 'success',
        msg: `Matched "${leftPair?.leftLabel}" with "${rightLabel}".`,
      });
      if (next.length === config.pairs.length) {
        setTimeout(emitDone, 650);
      }
    } else {
      audioEngine.playSfx('tryAgain');
      setFeedback({
        tone: 'retry',
        msg: `Not quite. Listen to "${leftPair?.leftLabel}" again and try another partner.`,
      });
    }
  };

  const handleFlipCard = (card: FlipCard) => {
    if (locked || flippedUids.includes(card.uid) || matchedIds.includes(card.pairId)) return;
    audioEngine.playSfx('flip');
    audioEngine.speakWord(card.label);
    const next = [...flippedUids, card.uid];
    setFlippedUids(next);

    if (next.length === 2) {
      const [first, second] = next.map((u) => flipDeck.find((c) => c.uid === u)!);
      const isMatch = first.pairId === second.pairId;
      eventsRef.current.push({
        target: first.label,
        isCorrect: isMatch,
        responseMs: Date.now() - startRef.current,
        confusedWith: isMatch ? undefined : second.label,
        isWord: true,
      });
      startRef.current = Date.now();

      if (isMatch) {
        audioEngine.playSfx('correct');
        const nextMatched = [...matchedIds, first.pairId];
        setMatchedIds(nextMatched);
        setFlippedUids([]);
        if (nextMatched.length === flipDeck.length / 2) {
          setTimeout(emitDone, 650);
        }
      } else {
        setLocked(true);
        setTimeout(() => {
          setFlippedUids([]);
          setLocked(false);
        }, 800);
      }
    }
  };

  if (config.mode === 'memory-flip') {
    return (
      <div className="space-y-4">
        <InstructionPanel
          objective={config.learningObjective ?? 'Match each word with its picture pair'}
          instruction={
            matchedIds.length === flipDeck.length / 2
              ? 'All pairs matched!'
              : `Turn over two cards to find matching pairs (${matchedIds.length} of ${flipDeck.length / 2} matched).`
          }
        />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {flipDeck.map((card) => {
            const open = flippedUids.includes(card.uid) || matchedIds.includes(card.pairId);
            const done = matchedIds.includes(card.pairId);
            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => handleFlipCard(card)}
                aria-label={open ? card.label : 'Hidden memory card'}
                className={`btn-calm h-28 rounded-2xl border flex flex-col items-center justify-center p-3 transition ${
                  done
                    ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D]'
                    : open
                      ? 'border-[#0F766E] bg-white text-[#14213D] shadow-sm animate-pop-in'
                      : 'border-[#14213D] bg-[#14213D] text-white hover:bg-[#1E293B]'
                }`}
              >
                {open ? (
                  card.side === 'right' && card.emoji ? (
                    <span className="text-4xl">{card.emoji}</span>
                  ) : (
                    <span className="font-phonics text-xl font-bold">{card.label}</span>
                  )
                ) : (
                  <span className="font-display text-xl font-bold text-[#99F6E4]">?</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <InstructionPanel
        objective={config.learningObjective ?? config.title}
        instruction={feedback.msg}
      />

      {feedback.tone !== 'info' && <FeedbackPanel tone={feedback.tone} message={feedback.msg} />}

      <ActivityCard className="grid grid-cols-2 gap-4">
        <div className="space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-wider text-[#475569]">1. Select</div>
          {config.pairs.map((p) => {
            const done = matchedIds.includes(p.id);
            const sel = selectedLeft === p.id;
            return (
              <button
                key={p.id}
                type="button"
                disabled={done}
                aria-pressed={sel}
                onClick={() => {
                  setSelectedLeft(p.id);
                  if (p.isPhoneme) audioEngine.speakPhoneme(p.speakLeft ?? p.leftLabel);
                  else audioEngine.speakWord(p.speakLeft ?? p.leftLabel);
                }}
                className={`btn-calm w-full min-h-[56px] flex items-center justify-between rounded-xl border px-4 py-3 font-phonics text-lg font-bold transition ${
                  done
                    ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]'
                    : sel
                      ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E] ring-2 ring-[#0F766E]/20'
                      : 'border-[#CBD5E1] bg-white text-[#14213D] hover:border-[#0F766E]'
                }`}
              >
                <span>{p.leftLabel}</span>
                {done ? (
                  <Check className="h-5 w-5 text-[#15803D]" />
                ) : (
                  <Volume2 className="h-4 w-4 text-[#0F766E]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-wider text-[#475569]">2. Match</div>
          {shuffledRight.map((p) => {
            const done = matchedIds.includes(p.id);
            const vis = getWordVisual(p.rightLabel);
            return (
              <button
                key={p.id}
                type="button"
                disabled={done}
                onClick={() => handleTapRight(p.id, p.rightLabel)}
                aria-label={p.rightLabel}
                className={`btn-calm w-full min-h-[56px] flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 font-phonics text-lg font-bold transition ${
                  done
                    ? 'border-[#BBF7D0] bg-[#F0FDF4] opacity-70'
                    : 'border-[#CBD5E1] bg-[#FAF8F5] text-[#14213D] hover:border-[#0F766E] hover:bg-white'
                }`}
              >
                {config.mode === 'word-picture' ? (
                  <span className="text-3xl">{p.rightEmoji ?? vis.emoji}</span>
                ) : (
                  <span>{p.rightLabel}</span>
                )}
              </button>
            );
          })}
        </div>
      </ActivityCard>
    </div>
  );
};
