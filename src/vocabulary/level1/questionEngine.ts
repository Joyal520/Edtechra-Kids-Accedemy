import type { Level1Unit, Level1VocabItem } from '../../data/level1Vocabulary';
import { getAdaptiveChoiceCount } from './progressStore';

export const SESSION_SIZE = 4;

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
  if (slice.length >= 3 || unit.items.length <= 3) return slice;
  // Pad last short group with reinforcement items from earlier in the unit
  const needed = Math.min(4, unit.items.length) - slice.length;
  const earlier = unit.items.slice(0, start);
  return [...slice, ...shuffle(earlier).slice(0, needed)];
}

export function getReinforcementPool(unit: Level1Unit, sessionIndex: number): Level1VocabItem[] {
  const current = getSessionItems(unit, sessionIndex);
  const currentIds = new Set(current.map((i) => i.id));
  const others = unit.items.filter((i) => !currentIds.has(i.id));
  return [...current, ...others.slice(0, 6)];
}

function pickDistinctTargets(pool: Level1VocabItem[], rounds = 5): Level1VocabItem[] {
  const result: Level1VocabItem[] = [];
  let bag = shuffle(pool);
  while (result.length < rounds) {
    if (bag.length === 0) {
      bag = shuffle(pool);
      // Avoid immediate repeat across bag boundary
      if (result.length > 0 && bag.length > 1 && bag[0].id === result[result.length - 1].id) {
        [bag[0], bag[1]] = [bag[1], bag[0]];
      }
    }
    const next = bag.shift();
    if (next) result.push(next);
  }
  return result;
}

function pickDistractors(pool: Level1VocabItem[], excludeId: string, count: number): Level1VocabItem[] {
  return shuffle(pool.filter((i) => i.id !== excludeId)).slice(0, count);
}

export interface ChoiceRound {
  target: Level1VocabItem;
  choices: Level1VocabItem[];
}

export function generateListenAndFindRounds(
  unit: Level1Unit,
  sessionIndex: number
): ChoiceRound[] {
  const focus = getSessionItems(unit, sessionIndex);
  const pool = getReinforcementPool(unit, sessionIndex);
  const targets = pickDistinctTargets(focus, 5);

  return targets.map((target, idx) => {
    const numChoices = Math.min(pool.length, getAdaptiveChoiceCount(unit.id, target.id, idx));
    const distractors = pickDistractors(pool, target.id, numChoices - 1);
    return {
      target,
      choices: shuffle([target, ...distractors]),
    };
  });
}

export function generateFixedChoiceRounds(
  unit: Level1Unit,
  sessionIndex: number,
  choiceCount = 3
): ChoiceRound[] {
  const focus = getSessionItems(unit, sessionIndex);
  const pool = getReinforcementPool(unit, sessionIndex);
  const targets = pickDistinctTargets(focus, 5);

  return targets.map((target) => {
    const distractors = pickDistractors(pool, target.id, Math.min(choiceCount - 1, pool.length - 1));
    return {
      target,
      choices: shuffle([target, ...distractors]),
    };
  });
}

export interface MemoryRound {
  sequence: Level1VocabItem[];
  shuffled: Level1VocabItem[];
  target: Level1VocabItem;
}

export function generateListenAndRememberRounds(
  unit: Level1Unit,
  sessionIndex: number
): MemoryRound[] {
  const focus = getSessionItems(unit, sessionIndex);
  const pool = getReinforcementPool(unit, sessionIndex);
  const targets = pickDistinctTargets(focus, 5);

  return targets.map((target, idx) => {
    const seqSize = idx <= 1 ? 2 : 3;
    const others = pickDistractors(pool, target.id, seqSize - 1);
    const sequence = shuffle([target, ...others]);
    let shuffled = shuffle(sequence);
    if (sequence.length > 1 && shuffled.every((x, i) => x.id === sequence[i].id)) {
      shuffled = [...sequence.slice(1), sequence[0]];
    }
    return { sequence, shuffled, target };
  });
}

export interface OddOneRound {
  oddItem: Level1VocabItem;
  choices: Level1VocabItem[];
}

export function generateOddOneRounds(
  unit: Level1Unit,
  sessionIndex: number,
  allItems: Level1VocabItem[]
): OddOneRound[] {
  const pool = getReinforcementPool(unit, sessionIndex);
  const outsidePool = allItems.filter(
    (item) => item.collectionId !== unit.collectionId && item.category !== unit.id
  );
  const fallbackOutside = outsidePool.length >= 5
    ? outsidePool
    : allItems.filter((item) => item.category !== unit.id);

  const oddTargets = pickDistinctTargets(fallbackOutside, 5);

  return oddTargets.map((oddItem) => {
    const sameCategory = shuffle(pool).slice(0, 3);
    return {
      oddItem,
      choices: shuffle([...sameCategory, oddItem]),
    };
  });
}

export type NaturalSoundKind = 'dog' | 'cat' | 'bird' | 'cow' | 'duck' | 'frog' | 'bee' | 'sheep';

export interface ChooseRound {
  target: Level1VocabItem;
  choices: Level1VocabItem[];
  mode: 'sound' | 'clue';
  soundKind?: NaturalSoundKind;
  clueText?: string;
}

const SOUND_MAP: Record<string, NaturalSoundKind> = {
  dog: 'dog',
  puppy: 'dog',
  cat: 'cat',
  kitten: 'cat',
  bird: 'bird',
  parrot: 'bird',
  sparrow: 'bird',
  robin: 'bird',
  owl: 'bird',
  cow: 'cow',
  calf: 'cow',
  duck: 'duck',
  duckling: 'duck',
  frog: 'frog',
  bee: 'bee',
  bumblebee: 'bee',
  sheep: 'sheep',
  lamb: 'sheep',
};

const CLUE_OVERRIDES: Record<string, string> = {
  apple: 'I am round, crunchy, and often red or green. What am I?',
  banana: 'I am yellow and curved. Monkeys love to eat me. What am I?',
  orange: 'I am round, juicy, and the same colour as my name. What am I?',
  sun: 'I shine brightly in the sky during the day and keep Earth warm. What am I?',
  moon: 'I glow gently in the night sky and change my shape. What am I?',
  rain: 'I fall as water drops from clouds when it is wet outside. What am I?',
  car: 'I have four wheels and take families on the road. What am I?',
  ball: 'I am round and you can bounce, roll, or kick me. What am I?',
  book: 'I have pages full of pictures and stories to read. What am I?',
};

function buildClueForItem(item: Level1VocabItem, unitTitle: string): string {
  if (CLUE_OVERRIDES[item.id]) return CLUE_OVERRIDES[item.id];
  const cleanUnit = unitTitle.toLowerCase();
  return `Listen carefully. I am a ${item.name.toLowerCase()} from ${cleanUnit}. Can you choose my picture?`;
}

export function generateListenAndChooseRounds(
  unit: Level1Unit,
  sessionIndex: number
): ChooseRound[] {
  const focus = getSessionItems(unit, sessionIndex);
  const pool = getReinforcementPool(unit, sessionIndex);
  const targets = pickDistinctTargets(focus, 5);

  return targets.map((target) => {
    const distractors = pickDistractors(pool, target.id, Math.min(3, pool.length - 1));
    const choices = shuffle([target, ...distractors]);
    const soundKind = SOUND_MAP[target.id];
    if (soundKind) {
      return {
        target,
        choices,
        mode: 'sound',
        soundKind,
      };
    }
    return {
      target,
      choices,
      mode: 'clue',
      clueText: buildClueForItem(target, unit.title),
    };
  });
}

export interface MissingPictureRound {
  initialFour: Level1VocabItem[];
  remainingThree: Level1VocabItem[];
  missingItem: Level1VocabItem;
  choices: Level1VocabItem[];
}

export function generateMissingPictureRounds(
  unit: Level1Unit,
  sessionIndex: number
): MissingPictureRound[] {
  const focus = getSessionItems(unit, sessionIndex);
  const pool = getReinforcementPool(unit, sessionIndex);
  const targets = pickDistinctTargets(focus, 5);

  return targets.map((missingItem) => {
    const others = pickDistractors(pool, missingItem.id, 3);
    const initialFour = shuffle([missingItem, ...others]);
    const remainingThree = shuffle(others);
    return {
      initialFour,
      remainingThree,
      missingItem,
      choices: shuffle([missingItem, ...others]),
    };
  });
}
