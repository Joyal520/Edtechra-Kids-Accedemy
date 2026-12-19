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
  if (slice.length >= 4 || unit.items.length <= 4) return slice;
  const needed = Math.min(5, unit.items.length) - slice.length;
  const earlier = unit.items.slice(0, start);
  return [...slice, ...shuffle(earlier).slice(0, needed)];
}

export function pickTargets(pool: Level2VocabItem[], count: number): Level2VocabItem[] {
  const out: Level2VocabItem[] = [];
  let bag = shuffle(pool);
  while (out.length < count) {
    if (bag.length === 0) bag = shuffle(pool);
    const next = bag.shift();
    if (next) out.push(next);
  }
  return out;
}

export function pickDistractors(pool: Level2VocabItem[], excludeId: string, count: number): Level2VocabItem[] {
  return shuffle(pool.filter((i) => i.id !== excludeId)).slice(0, count);
}

export type L2QuestionKind =
  | 'identify'
  | 'meanings'
  | 'difference'
  | 'sentence'
  | 'think';

export interface L2Question {
  id: string;
  kind: L2QuestionKind;
  target: Level2VocabItem;
  prompt: string;
  spokenText: string;
  options: Array<{ id: string; label: string; image: string | null }>;
  correctId: string;
  sentenceWithBlank?: string;
  showImageInPrompt?: boolean;
}

function makeBlankSentence(item: Level2VocabItem): { display: string; full: string } {
  const wordRegex = new RegExp(`\\b${item.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
  if (wordRegex.test(item.example)) {
    return {
      display: item.example.replace(wordRegex, '______'),
      full: item.example,
    };
  }
  return {
    display: `This picture shows a ______.`,
    full: `This picture shows a ${item.name.toLowerCase()}.`,
  };
}

export function buildIdentifyQuestions(unit: Level2Unit, sessionIdx: number, count = 5): L2Question[] {
  const focus = getL2SessionItems(unit, sessionIdx);
  const pool = unit.items.length >= 4 ? unit.items : focus;
  return pickTargets(focus, count).map((target, idx) => {
    const distractors = pickDistractors(pool, target.id, Math.min(3, pool.length - 1));
    const choices = shuffle([target, ...distractors]);
    return {
      id: `id-${idx}-${target.id}`,
      kind: 'identify',
      target,
      prompt: target.clue,
      spokenText: target.clue,
      options: choices.map((c) => ({ id: c.id, label: c.name, image: c.image })),
      correctId: target.id,
      showImageInPrompt: false,
    };
  });
}

export function buildMeaningsQuestions(unit: Level2Unit, sessionIdx: number, count = 5): L2Question[] {
  const focus = getL2SessionItems(unit, sessionIdx);
  const pool = unit.items.length >= 3 ? unit.items : focus;
  return pickTargets(focus, count).map((target, idx) => {
    const distractors = pickDistractors(pool, target.id, Math.min(2, pool.length - 1));
    const choices = shuffle([target, ...distractors]);
    return {
      id: `mean-${idx}-${target.id}`,
      kind: 'meanings',
      target,
      prompt: `What does "${target.name}" mean?`,
      spokenText: `What does ${target.name} mean?`,
      options: choices.map((c) => ({ id: c.id, label: c.meaning, image: null })),
      correctId: target.id,
      showImageInPrompt: false,
    };
  });
}

export function buildDifferenceQuestions(
  unit: Level2Unit,
  sessionIdx: number,
  allItems: Level2VocabItem[],
  count = 5
): L2Question[] {
  const pool = getL2SessionItems(unit, sessionIdx).length >= 3 ? getL2SessionItems(unit, sessionIdx) : unit.items;
  const outside = allItems.filter(
    (item) => item.collectionId !== unit.collectionId && item.category !== unit.id && item.image
  );
  const fallbackOutside = outside.length >= count
    ? outside
    : allItems.filter((item) => item.category !== unit.id);

  return pickTargets(fallbackOutside, count).map((oddItem, idx) => {
    const same = shuffle(pool).slice(0, 3);
    const choices = shuffle([...same, oddItem]);
    return {
      id: `diff-${idx}-${oddItem.id}`,
      kind: 'difference',
      target: oddItem,
      prompt: 'Which one does not belong with the others?',
      spokenText: 'Which one does not belong with the others?',
      options: choices.map((c) => ({ id: c.id, label: c.name, image: c.image })),
      correctId: oddItem.id,
      showImageInPrompt: false,
    };
  });
}

export function buildSentenceQuestions(unit: Level2Unit, sessionIdx: number, count = 5): L2Question[] {
  const focus = getL2SessionItems(unit, sessionIdx);
  const pool = unit.items.length >= 3 ? unit.items : focus;
  return pickTargets(focus, count).map((target, idx) => {
    const distractors = pickDistractors(pool, target.id, Math.min(2, pool.length - 1));
    const choices = shuffle([target, ...distractors]);
    const { display, full } = makeBlankSentence(target);
    return {
      id: `sent-${idx}-${target.id}`,
      kind: 'sentence',
      target,
      prompt: 'Choose the missing word to complete the sentence.',
      spokenText: full,
      sentenceWithBlank: display,
      options: choices.map((c) => ({ id: c.id, label: c.name, image: null })),
      correctId: target.id,
      showImageInPrompt: true,
    };
  });
}

export function buildThinkQuestions(unit: Level2Unit, sessionIdx: number, count = 5): L2Question[] {
  const focus = getL2SessionItems(unit, sessionIdx);
  const pool = unit.items.length >= 4 ? unit.items : focus;
  return pickTargets(focus, count).map((target, idx) => {
    const distractors = pickDistractors(pool, target.id, Math.min(3, pool.length - 1));
    const choices = shuffle([target, ...distractors]);
    return {
      id: `think-${idx}-${target.id}`,
      kind: 'think',
      target,
      prompt: target.clue,
      spokenText: target.clue,
      options: choices.map((c) => ({ id: c.id, label: c.name, image: c.image })),
      correctId: target.id,
      showImageInPrompt: false,
    };
  });
}

export function buildMatchWordPictureRounds(
  unit: Level2Unit,
  _sessionIdx: number,
  rounds = 5
): Array<{ items: Level2VocabItem[] }> {
  const pool = unit.items;
  return Array.from({ length: rounds }).map((_, idx) => {
    const rotated = [...pool.slice(idx % pool.length), ...pool.slice(0, idx % pool.length)];
    return {
      items: shuffle(rotated.slice(0, Math.min(4, pool.length))),
    };
  });
}

export function buildChallengeQuestions(
  unit: Level2Unit,
  sessionIdx: number,
  allItems: Level2VocabItem[]
): L2Question[] {
  const a = buildIdentifyQuestions(unit, sessionIdx, 2);
  const b = buildMeaningsQuestions(unit, sessionIdx, 2);
  const c = buildDifferenceQuestions(unit, sessionIdx, allItems, 2);
  const d = buildSentenceQuestions(unit, sessionIdx, 2);
  const e = buildThinkQuestions(unit, sessionIdx, 2);
  return shuffle([...a, ...b, ...c, ...d, ...e]).slice(0, 10);
}
