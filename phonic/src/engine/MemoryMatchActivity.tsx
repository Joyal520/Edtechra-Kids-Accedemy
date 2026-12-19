import React, { useMemo, useState } from 'react';
import { audioEngine } from '../audio/audioEngine';
import { getWordVisual } from '../assets/wordVisuals';
import { BuddySpeech } from '../components/characters/BuddySpeech';

interface MemoryCard {
  id: string;
  pairId: string;
  kind: 'word' | 'picture';
  text: string;
  emoji?: string;
}

interface MemoryMatchActivityProps {
  words: string[];
  onComplete: (accuracyPct: number) => void;
}

export const MemoryMatchActivity: React.FC<MemoryMatchActivityProps> = ({ words, onComplete }) => {
  const cards = useMemo(() => {
    const selected = Array.from(new Set(words)).slice(0, 4);
    const deck: MemoryCard[] = [];
    selected.forEach((w, idx) => {
      const vis = getWordVisual(w);
      deck.push({ id: `w-${idx}`, pairId: w, kind: 'word', text: w });
      deck.push({ id: `p-${idx}`, pairId: w, kind: 'picture', text: w, emoji: vis.emoji });
    });
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }, [words]);

  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [turns, setTurns] = useState(0);
  const [locked, setLocked] = useState(false);

  const handleFlip = (card: MemoryCard) => {
    if (locked || flippedIds.includes(card.id) || matchedPairs.includes(card.pairId)) return;
    audioEngine.playSfx('tap');
    if (card.kind === 'word') audioEngine.speakWord(card.text);

    const next = [...flippedIds, card.id];
    setFlippedIds(next);

    if (next.length === 2) {
      setTurns((t) => t + 1);
      const [first, second] = next.map((id) => cards.find((c) => c.id === id)!);
      if (first.pairId === second.pairId) {
        audioEngine.playSfx('correct');
        const nextMatched = [...matchedPairs, first.pairId];
        setMatchedPairs(nextMatched);
        setFlippedIds([]);
        if (nextMatched.length === cards.length / 2) {
          audioEngine.playSfx('fanfare');
          const idealTurns = cards.length / 2;
          const acc = Math.max(65, Math.min(100, Math.round((idealTurns / Math.max(idealTurns, turns + 1)) * 100)));
          setTimeout(() => onComplete(acc), 700);
        }
      } else {
        setLocked(true);
        setTimeout(() => {
          setFlippedIds([]);
          setLocked(false);
        }, 850);
      }
    }
  };

  return (
    <div className="space-y-4">
      <BuddySpeech
        mood={matchedPairs.length === cards.length / 2 ? 'cheering' : 'happy'}
        message={
          matchedPairs.length === cards.length / 2
            ? 'You matched all the pairs!'
            : `Flip two cards to match each word with its picture! (${matchedPairs.length}/${cards.length / 2} pairs)`
        }
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {cards.map((card) => {
          const isOpen = flippedIds.includes(card.id) || matchedPairs.includes(card.pairId);
          const isMatched = matchedPairs.includes(card.pairId);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleFlip(card)}
              className={`btn-3d h-28 rounded-3xl border-2 flex flex-col items-center justify-center p-3 transition ${
                isMatched
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                  : isOpen
                    ? 'border-sky-400 bg-white text-slate-800 shadow-md'
                    : 'border-indigo-300 bg-gradient-to-br from-indigo-400 to-purple-500 text-white shadow-[0_4px_0_#4338CA]'
              }`}
            >
              {isOpen ? (
                card.kind === 'picture' ? (
                  <span className="text-4xl">{card.emoji}</span>
                ) : (
                  <span className="font-display text-xl font-bold">{card.text}</span>
                )
              ) : (
                <span className="font-display text-2xl font-bold">🦉?</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
