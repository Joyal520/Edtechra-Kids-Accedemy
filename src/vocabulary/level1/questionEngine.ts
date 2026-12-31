import type { Level1Unit, Level1VocabItem } from '../../data/level1Vocabulary';
import { getWeakItemIds } from './progressStore';

export const SESSION_SIZE = 5;

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getTotalSessions(unit: Level1Unit): number {
  return Math.max(1, Math.ceil(unit.items.length / SESSION_SIZE));
}

export function getSessionItems(unit: Level1Unit, sessionIndex: number): Level1VocabItem[] {
  const total = getTotalSessions(unit);
  const safeIdx = ((sessionIndex % total) + total) % total;
  const start = safeIdx * SESSION_SIZE;
  const slice = unit.items.slice(start, start + SESSION_SIZE);
  if (slice.length >= SESSION_SIZE || unit.items.length <= SESSION_SIZE) return slice;
  // Pad final short group with earlier reinforcement words from the same unit
  const needed = Math.min(SESSION_SIZE, unit.items.length) - slice.length;
  const earlier = unit.items.slice(0, start);
  return [...slice, ...shuffle(earlier).slice(0, needed)];
}

export function getCumulativeItemsThroughGroup(unit: Level1Unit, groupIndex: number): Level1VocabItem[] {
  const end = Math.min(unit.items.length, (groupIndex + 1) * SESSION_SIZE);
  return unit.items.slice(0, end);
}

function pickDistractors(pool: Level1VocabItem[], excludeId: string, count: number): Level1VocabItem[] {
  return shuffle(pool.filter((i) => i.id !== excludeId)).slice(0, count);
}

export interface ChoiceRound {
  target: Level1VocabItem;
  choices: Level1VocabItem[];
}

/**
 * Stage 2: Listen and Find — ALWAYS 3 randomized options, covering all 5 words in the group.
 */
export function generateListenAndFindRounds(
  unit: Level1Unit,
  sessionIndex: number
): ChoiceRound[] {
  const focus = getSessionItems(unit, sessionIndex);
  const pool = unit.items.length >= 3 ? unit.items : focus;
  const ordered = shuffle(focus);

  return ordered.map((target) => {
    const distractors = pickDistractors(pool, target.id, Math.min(2, pool.length - 1));
    return {
      target,
      choices: shuffle([target, ...distractors]),
    };
  });
}

export interface MatchBoardRound {
  audioItems: Level1VocabItem[];
  pictureItems: Level1VocabItem[];
}

/**
 * Stage 3: Listen and Match — 4 audio cards ↔ 4 picture cards.
 * Round 1: words 1–4.
 * Round 2: guarantees word 5 is included alongside 3 reinforcement words from the group!
 */
export function generateListenAndMatchRounds(
  unit: Level1Unit,
  sessionIndex: number
): MatchBoardRound[] {
  const focus = getSessionItems(unit, sessionIndex);
  if (focus.length <= 4) {
    return [
      {
        audioItems: shuffle(focus),
        pictureItems: shuffle(focus),
      },
    ];
  }
  const round1 = focus.slice(0, 4);
  const fifth = focus[4];
  const others = shuffle(focus.slice(0, 4)).slice(0, 3);
  const round2 = [fifth, ...others];

  return [
    { audioItems: shuffle(round1), pictureItems: shuffle(round1) },
    { audioItems: shuffle(round2), pictureItems: shuffle(round2) },
  ];
}

export interface MemoryCard {
  uid: string;
  itemId: string;
  kind: 'audio' | 'picture';
  item: Level1VocabItem;
}

/**
 * Stage 4: Flip Card Memory Game — 5 pairs (10 face-down cards: 5 audio + 5 picture).
 */
export function generateFlipMemoryDeck(
  unit: Level1Unit,
  sessionIndex: number
): MemoryCard[] {
  const focus = getSessionItems(unit, sessionIndex);
  const deck: MemoryCard[] = [];
  for (const item of focus) {
    deck.push({ uid: `${item.id}-audio`, itemId: item.id, kind: 'audio', item });
    deck.push({ uid: `${item.id}-pic`, itemId: item.id, kind: 'picture', item });
  }
  return shuffle(deck);
}

/**
 * Stage 5: Cumulative Group Review (after every 2 groups).
 * Prioritizes weak words (struggled/needs_review) so spaced repetition happens automatically.
 */
export function generateGroupReviewRounds(
  unit: Level1Unit,
  throughGroupIndex: number,
  maxRounds = 6
): ChoiceRound[] {
  const pool = getCumulativeItemsThroughGroup(unit, throughGroupIndex);
  const weakIds = new Set(getWeakItemIds(unit.id, pool.map((i) => i.id)));
  const weakItems = pool.filter((i) => weakIds.has(i.id));
  const restItems = shuffle(pool.filter((i) => !weakIds.has(i.id)));
  const targets = [...shuffle(weakItems), ...restItems].slice(0, Math.min(maxRounds, pool.length));

  return targets.map((target) => {
    const distractors = pickDistractors(pool, target.id, Math.min(2, pool.length - 1));
    return {
      target,
      choices: shuffle([target, ...distractors]),
    };
  });
}

/**
 * Stage 6: Unit Completion Assessment (10-word cumulative mixed recognition check).
 */
export function generateUnitCompleteRounds(
  unit: Level1Unit,
  maxRounds = 10
): ChoiceRound[] {
  const pool = unit.items;
  const weakIds = new Set(getWeakItemIds(unit.id, pool.map((i) => i.id)));
  const weakItems = pool.filter((i) => weakIds.has(i.id));
  const restItems = shuffle(pool.filter((i) => !weakIds.has(i.id)));
  const targets = [...shuffle(weakItems), ...restItems].slice(0, Math.min(maxRounds, pool.length));

  return targets.map((target) => {
    const distractors = pickDistractors(pool, target.id, Math.min(2, pool.length - 1));
    return {
      target,
      choices: shuffle([target, ...distractors]),
    };
  });
}
