import type { Stage6WordGroupId } from '../../store/AppContext';
import type { Stage2WordEntry } from '../stage2/stage2WordGroups';
import type {
  ListenAndTapQuestion,
  MissingLetterQuestion,
} from '../stage2/stage2WordPracticeConfig';

export interface Stage6WordGroupConfig {
  id: Stage6WordGroupId;
  grapheme: 'FF' | 'LL' | 'SS' | 'ZZ' | 'CK';
  title: string;
  words: Stage2WordEntry[];
}

export interface Stage6GroupPracticeConfig {
  groupId: Stage6WordGroupId;
  wordBank: string[];
  listenAndTap: ListenAndTapQuestion[];
  missingLetter: MissingLetterQuestion[];
}

export const STAGE6_SPECIAL_WORD_NOTES: Record<string, string> = {
  full: 'Pronunciation note · "U" makes the short /ʊ/ sound in FULL',
};

const STAGE1_SET = new Set(['s', 'a', 't', 'p', 'i', 'n']);
const DOUBLE_GRAPHEMES = ['ff', 'll', 'ss', 'zz', 'ck'];

function splitStage6Graphemes(word: string): string[] {
  const clean = word.toLowerCase();
  const out: string[] = [];
  for (let i = 0; i < clean.length; i++) {
    const pair = clean.slice(i, i + 2);
    if (DOUBLE_GRAPHEMES.includes(pair)) {
      out.push(pair);
      i += 1;
    } else {
      out.push(clean[i]);
    }
  }
  return out;
}

function makeEntry(
  groupId: Stage6WordGroupId,
  index: number,
  word: string,
  narration: string
): Stage2WordEntry {
  const clean = word.toLowerCase();
  const graphemes = splitStage6Graphemes(clean);
  return {
    entryId: `s6-g${groupId}-${index + 1}-${clean}`,
    word: clean,
    display: clean.toUpperCase(),
    graphemes,
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${clean}.mp3`,
    narration,
    stage1Sounds: graphemes.filter((g) => STAGE1_SET.has(g)),
    unintroducedSounds: [],
  };
}

export const STAGE6_WORD_GROUPS: Stage6WordGroupConfig[] = [
  {
    id: 1,
    grapheme: 'FF',
    title: 'Meet FF',
    words: [
      makeEntry(1, 0, 'puff', 'P – U – FF. FF makes one /f/ sound. Puff!'),
      makeEntry(1, 1, 'huff', 'H – U – FF. Huff!'),
      makeEntry(1, 2, 'off', 'O – FF. Off!'),
      makeEntry(1, 3, 'cuff', 'C – U – FF. Cuff!'),
    ],
  },
  {
    id: 2,
    grapheme: 'LL',
    title: 'Meet LL',
    words: [
      makeEntry(2, 0, 'bell', 'B – E – LL. LL makes one /l/ sound. Bell!'),
      makeEntry(2, 1, 'hill', 'H – I – LL. Hill!'),
      makeEntry(2, 2, 'doll', 'D – O – LL. Doll!'),
      makeEntry(2, 3, 'full', 'F – U – LL. Full!'),
    ],
  },
  {
    id: 3,
    grapheme: 'SS',
    title: 'Meet SS',
    words: [
      makeEntry(3, 0, 'kiss', 'K – I – SS. SS makes one /s/ sound. Kiss!'),
      makeEntry(3, 1, 'miss', 'M – I – SS. Miss!'),
      makeEntry(3, 2, 'boss', 'B – O – SS. Boss!'),
      makeEntry(3, 3, 'mess', 'M – E – SS. Mess!'),
    ],
  },
  {
    id: 4,
    grapheme: 'ZZ',
    title: 'Meet ZZ',
    words: [
      makeEntry(4, 0, 'buzz', 'B – U – ZZ. ZZ makes one /z/ sound. Buzz!'),
      makeEntry(4, 1, 'fizz', 'F – I – ZZ. Fizz!'),
      makeEntry(4, 2, 'jazz', 'J – A – ZZ. Jazz!'),
      makeEntry(4, 3, 'fuzz', 'F – U – ZZ. Fuzz!'),
    ],
  },
  {
    id: 5,
    grapheme: 'CK',
    title: 'Meet CK',
    words: [
      makeEntry(5, 0, 'duck', 'D – U – CK. CK makes one /k/ sound. Duck!'),
      makeEntry(5, 1, 'neck', 'N – E – CK. Neck!'),
      makeEntry(5, 2, 'sock', 'S – O – CK. Sock!'),
      makeEntry(5, 3, 'lock', 'L – O – CK. Lock!'),
    ],
  },
];

export const STAGE6_ALL_WORDS: string[] = STAGE6_WORD_GROUPS.flatMap((g) =>
  g.words.map((w) => w.word)
);

export function getStage6WordGroup(groupId: Stage6WordGroupId): Stage6WordGroupConfig {
  return STAGE6_WORD_GROUPS.find((g) => g.id === groupId) ?? STAGE6_WORD_GROUPS[0];
}

function audioFor(word: string): string {
  return `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${word.toLowerCase()}.mp3`;
}

function lt(
  groupId: Stage6WordGroupId,
  qIndex: number,
  targetWord: string,
  options: [string, string, string, string]
): ListenAndTapQuestion {
  return {
    id: `s6-g${groupId}-lt-${qIndex}`,
    targetWord: targetWord.toUpperCase(),
    audioUrl: audioFor(targetWord),
    options: options.map((o) => o.toUpperCase()) as [string, string, string, string],
  };
}

function ml(
  groupId: Stage6WordGroupId,
  qIndex: number,
  targetWord: string,
  template: string,
  missingLetter: string,
  options: [string, string, string]
): MissingLetterQuestion {
  return {
    id: `s6-g${groupId}-ml-${qIndex}`,
    targetWord: targetWord.toUpperCase(),
    template,
    missingLetter: missingLetter.toUpperCase(),
    options: options.map((o) => o.toUpperCase()) as [string, string, string],
    audioUrl: audioFor(targetWord),
  };
}

export const STAGE6_WORD_PRACTICE: Record<Stage6WordGroupId, Stage6GroupPracticeConfig> = {
  1: {
    groupId: 1,
    wordBank: ['PUFF', 'HUFF', 'OFF', 'CUFF'],
    listenAndTap: [
      lt(1, 1, 'PUFF', ['PUFF', 'HUFF', 'OFF', 'CUFF']),
      lt(1, 2, 'HUFF', ['OFF', 'HUFF', 'CUFF', 'PUFF']),
      lt(1, 3, 'OFF', ['CUFF', 'PUFF', 'OFF', 'HUFF']),
      lt(1, 4, 'CUFF', ['HUFF', 'CUFF', 'PUFF', 'OFF']),
      lt(1, 5, 'PUFF', ['CUFF', 'OFF', 'PUFF', 'HUFF']),
    ],
    missingLetter: [
      ml(1, 1, 'PUFF', 'P U _', 'FF', ['FF', 'ZZ', 'DD']),
      ml(1, 2, 'HUFF', 'H U _', 'FF', ['FF', 'SS', 'ZZ']),
      ml(1, 3, 'OFF', 'O _', 'FF', ['FF', 'ZZ', 'CK']),
      ml(1, 4, 'CUFF', 'C U _', 'FF', ['FF', 'ZZ', 'DD']),
      ml(1, 5, 'PUFF', 'P U _', 'FF', ['FF', 'ZZ', 'DD']),
    ],
  },
  2: {
    groupId: 2,
    wordBank: ['BELL', 'HILL', 'DOLL', 'FULL'],
    listenAndTap: [
      lt(2, 1, 'BELL', ['BELL', 'HILL', 'DOLL', 'FULL']),
      lt(2, 2, 'HILL', ['DOLL', 'HILL', 'FULL', 'BELL']),
      lt(2, 3, 'DOLL', ['FULL', 'BELL', 'DOLL', 'HILL']),
      lt(2, 4, 'FULL', ['HILL', 'FULL', 'BELL', 'DOLL']),
      lt(2, 5, 'BELL', ['FULL', 'DOLL', 'BELL', 'HILL']),
    ],
    missingLetter: [
      ml(2, 1, 'BELL', 'B E _', 'LL', ['LL', 'FF', 'ZZ']),
      ml(2, 2, 'HILL', 'H I _', 'LL', ['LL', 'FF', 'ZZ']),
      ml(2, 3, 'DOLL', 'D O _', 'LL', ['LL', 'ZZ', 'QU']),
      ml(2, 4, 'FULL', 'F U _', 'LL', ['LL', 'DD', 'GG']),
      ml(2, 5, 'BELL', 'B E _', 'LL', ['LL', 'FF', 'ZZ']),
    ],
  },
  3: {
    groupId: 3,
    wordBank: ['KISS', 'MISS', 'BOSS', 'MESS'],
    listenAndTap: [
      lt(3, 1, 'KISS', ['KISS', 'MISS', 'BOSS', 'MESS']),
      lt(3, 2, 'MISS', ['BOSS', 'MISS', 'MESS', 'KISS']),
      lt(3, 3, 'BOSS', ['MESS', 'KISS', 'BOSS', 'MISS']),
      lt(3, 4, 'MESS', ['MISS', 'MESS', 'KISS', 'BOSS']),
      lt(3, 5, 'KISS', ['MESS', 'BOSS', 'KISS', 'MISS']),
    ],
    missingLetter: [
      ml(3, 1, 'KISS', 'K I _', 'SS', ['SS', 'FF', 'ZZ']),
      ml(3, 2, 'MISS', 'M I _', 'SS', ['SS', 'ZZ', 'DD']),
      ml(3, 3, 'BOSS', 'B O _', 'SS', ['SS', 'FF', 'ZZ']),
      ml(3, 4, 'MESS', 'M E _', 'SS', ['SS', 'FF', 'ZZ']),
      ml(3, 5, 'KISS', 'K I _', 'SS', ['SS', 'FF', 'ZZ']),
    ],
  },
  4: {
    groupId: 4,
    wordBank: ['BUZZ', 'FIZZ', 'JAZZ', 'FUZZ'],
    listenAndTap: [
      lt(4, 1, 'BUZZ', ['BUZZ', 'FIZZ', 'JAZZ', 'FUZZ']),
      lt(4, 2, 'FIZZ', ['JAZZ', 'FIZZ', 'FUZZ', 'BUZZ']),
      lt(4, 3, 'JAZZ', ['FUZZ', 'BUZZ', 'JAZZ', 'FIZZ']),
      lt(4, 4, 'FUZZ', ['FIZZ', 'FUZZ', 'BUZZ', 'JAZZ']),
      lt(4, 5, 'BUZZ', ['FUZZ', 'JAZZ', 'BUZZ', 'FIZZ']),
    ],
    missingLetter: [
      ml(4, 1, 'BUZZ', 'B U _', 'ZZ', ['ZZ', 'QU', 'DD']),
      ml(4, 2, 'FIZZ', 'F I _', 'ZZ', ['ZZ', 'SS', 'CK']),
      ml(4, 3, 'JAZZ', 'J A _', 'ZZ', ['ZZ', 'FF', 'LL']),
      ml(4, 4, 'FUZZ', 'F U _', 'ZZ', ['ZZ', 'QU', 'DD']),
      ml(4, 5, 'BUZZ', 'B U _', 'ZZ', ['ZZ', 'QU', 'DD']),
    ],
  },
  5: {
    groupId: 5,
    wordBank: ['DUCK', 'NECK', 'SOCK', 'LOCK'],
    listenAndTap: [
      lt(5, 1, 'DUCK', ['DUCK', 'NECK', 'SOCK', 'LOCK']),
      lt(5, 2, 'NECK', ['SOCK', 'NECK', 'LOCK', 'DUCK']),
      lt(5, 3, 'SOCK', ['LOCK', 'DUCK', 'SOCK', 'NECK']),
      lt(5, 4, 'LOCK', ['NECK', 'LOCK', 'DUCK', 'SOCK']),
      lt(5, 5, 'DUCK', ['LOCK', 'SOCK', 'DUCK', 'NECK']),
    ],
    missingLetter: [
      ml(5, 1, 'DUCK', 'D U _', 'CK', ['CK', 'SS', 'ZZ']),
      ml(5, 2, 'NECK', 'N E _', 'CK', ['CK', 'FF', 'ZZ']),
      ml(5, 3, 'SOCK', 'S O _', 'CK', ['CK', 'FF', 'ZZ']),
      ml(5, 4, 'LOCK', 'L O _', 'CK', ['CK', 'FF', 'ZZ']),
      ml(5, 5, 'DUCK', 'D U _', 'CK', ['CK', 'SS', 'ZZ']),
    ],
  },
};
