import type { Level2Unit, Level2VocabItem } from '../../data/level2Vocabulary';

export const L2_SESSION_SIZE = 5;

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getL2TotalSessions(unit: Level2Unit): number {
  return Math.max(1, Math.ceil(unit.items.length / L2_SESSION_SIZE));
}

export function getL2SessionItems(unit: Level2Unit, sessionIndex: number): Level2VocabItem[] {
  const total = getL2TotalSessions(unit);
  const safe = ((sessionIndex % total) + total) % total;
  const start = safe * L2_SESSION_SIZE;
  const slice = unit.items.slice(start, start + L2_SESSION_SIZE);
  if (slice.length >= L2_SESSION_SIZE || unit.items.length <= L2_SESSION_SIZE) return slice;
  const needed = Math.min(L2_SESSION_SIZE, unit.items.length) - slice.length;
  const earlier = unit.items.slice(0, start);
  return [...slice, ...shuffle(earlier).slice(0, needed)];
}

export function getL2CumulativeItems(unit: Level2Unit, throughGroupIdx: number): Level2VocabItem[] {
  const end = Math.min(unit.items.length, (throughGroupIdx + 1) * L2_SESSION_SIZE);
  return unit.items.slice(0, end);
}

function pickDistractors(pool: Level2VocabItem[], excludeId: string, count: number): Level2VocabItem[] {
  return shuffle(pool.filter((i) => i.id !== excludeId)).slice(0, count);
}

export interface L2FindRound {
  target: Level2VocabItem;
  choices: Level2VocabItem[]; // Always 4 randomized picture options when unit has >= 4 items
}

/**
 * Activity 2 – Listen and Find: 5 rounds covering all 5 words, 4 randomized picture options each.
 */
export function generateL2FindRounds(unit: Level2Unit, sessionIndex: number): L2FindRound[] {
  const focus = getL2SessionItems(unit, sessionIndex);
  const pool = unit.items.length >= 4 ? unit.items : focus;
  return shuffle(focus).map((target) => {
    const distractors = pickDistractors(pool, target.id, Math.min(3, pool.length - 1));
    return {
      target,
      choices: shuffle([target, ...distractors]),
    };
  });
}

export interface L2WordMatchBoard {
  pictures: Level2VocabItem[];
  words: Level2VocabItem[];
}

/**
 * Activity 3 – Word and Picture Matching: 5 pictures ↔ 5 shuffled vocabulary words.
 */
export function generateL2WordMatchBoard(unit: Level2Unit, sessionIndex: number): L2WordMatchBoard {
  const focus = getL2SessionItems(unit, sessionIndex);
  return {
    pictures: shuffle(focus),
    words: shuffle(focus),
  };
}

export interface L2MemoryCard {
  uid: string;
  itemId: string;
  kind: 'picture' | 'word';
  item: Level2VocabItem;
}

/**
 * Activity 4 – Memory Card Matching: 4 pairs (8 cards: 4 picture cards + 4 written word cards).
 * Rotates the selected 4 words using `rotationOffset` so the 5th word is always included!
 */
export function generateL2MemoryDeck(
  unit: Level2Unit,
  sessionIndex: number,
  rotationOffset = 0
): L2MemoryCard[] {
  const focus = getL2SessionItems(unit, sessionIndex);
  let selected: Level2VocabItem[];
  if (focus.length <= 4) {
    selected = focus;
  } else {
    const start = rotationOffset % focus.length;
    selected = [0, 1, 2, 3].map((i) => focus[(start + i) % focus.length]);
  }
  const deck: L2MemoryCard[] = [];
  for (const item of selected) {
    deck.push({ uid: `${item.id}-pic`, itemId: item.id, kind: 'picture', item });
    deck.push({ uid: `${item.id}-word`, itemId: item.id, kind: 'word', item });
  }
  return shuffle(deck);
}

export interface L2MissingLetterRound {
  item: Level2VocabItem;
  displayChars: Array<{ char: string; isBlank: boolean }>;
  missingLetter: string;
  options: string[]; // 3 randomized uppercase letter options
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/**
 * Activity 5 – Missing Letter Challenge: picks one clear interior letter to blank out (e.g. L _ O N)
 * with 3 randomized uppercase letter choices.
 */
export function buildMissingLetterRound(item: Level2VocabItem): L2MissingLetterRound {
  const upper = item.name.toUpperCase();
  // Find eligible A-Z interior indices (avoid spaces, hyphens, or first letter when possible)
  const candidates: number[] = [];
  for (let i = 0; i < upper.length; i++) {
    const ch = upper[i];
    if (ch >= 'A' && ch <= 'Z') {
      candidates.push(i);
    }
  }
  const interior = candidates.filter((i) => i > 0 && i < upper.length - 1);
  const pickPool = interior.length > 0 ? interior : candidates;
  const blankIdx = pickPool[Math.floor(Math.random() * pickPool.length)] ?? 0;
  const missingLetter = upper[blankIdx] || 'A';

  const displayChars = Array.from(upper).map((char, idx) => ({
    char,
    isBlank: idx === blankIdx,
  }));

  // Pick 2 distinct wrong uppercase letters
  const wrongPool = Array.from(ALPHABET).filter((l) => l !== missingLetter);
  const distractors = shuffle(wrongPool).slice(0, 2);

  return {
    item,
    displayChars,
    missingLetter,
    options: shuffle([missingLetter, ...distractors]),
  };
}

export function generateL2MissingLetterRounds(
  unit: Level2Unit,
  sessionIndex: number
): L2MissingLetterRound[] {
  const focus = getL2SessionItems(unit, sessionIndex);
  return shuffle(focus).map((item) => buildMissingLetterRound(item));
}

export type L2RevisionQuestion =
  | { kind: 'find'; round: L2FindRound }
  | { kind: 'spell'; round: L2MissingLetterRound };

/**
 * Cumulative Revision (after Groups 2, 4, and 6): short varied mix of Listen & Find + Missing Letter.
 */
export function generateL2RevisionQuestions(
  unit: Level2Unit,
  throughGroupIdx: number,
  maxQuestions = 6
): L2RevisionQuestion[] {
  const pool = getL2CumulativeItems(unit, throughGroupIdx);
  const selected = shuffle(pool).slice(0, Math.min(maxQuestions, pool.length));
  return selected.map((target, idx) => {
    if (idx % 2 === 0) {
      const distractors = pickDistractors(pool, target.id, Math.min(3, pool.length - 1));
      return {
        kind: 'find',
        round: { target, choices: shuffle([target, ...distractors]) },
      };
    }
    return {
      kind: 'spell',
      round: buildMissingLetterRound(target),
    };
  });
}
