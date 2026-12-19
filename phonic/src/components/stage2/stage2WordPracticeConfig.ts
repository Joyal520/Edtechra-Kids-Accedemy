import type { Stage2WordGroupId } from '../../store/AppContext';

export interface ListenAndTapQuestion {
  id: string;
  targetWord: string;
  audioUrl: string;
  options: [string, string, string, string];
}

export interface MissingLetterQuestion {
  id: string;
  targetWord: string;
  /** Display template with '_' for the missing letter, e.g. 'M _ N' */
  template: string;
  missingLetter: string;
  options: [string, string, string] | [string, string, string, string];
  audioUrl: string;
}

export interface ListenAndSpellQuestion {
  id: string;
  targetWord: string;
  audioUrl: string;
}

export interface Stage2GroupPracticeConfig {
  groupId: Stage2WordGroupId;
  wordBank: string[];
  repeatedWithinActivityNotes: string[];
  listenAndTap: ListenAndTapQuestion[];
  missingLetter: MissingLetterQuestion[];
  listenAndSpell: ListenAndSpellQuestion[];
}

function audioFor(word: string): string {
  return `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${word.toLowerCase()}.mp3`;
}

function lt(
  groupId: Stage2WordGroupId,
  qIndex: number,
  targetWord: string,
  options: [string, string, string, string]
): ListenAndTapQuestion {
  return {
    id: `g${groupId}-lt-${qIndex}`,
    targetWord: targetWord.toUpperCase(),
    audioUrl: audioFor(targetWord),
    options: options.map((o) => o.toUpperCase()) as [string, string, string, string],
  };
}

function ml(
  groupId: Stage2WordGroupId,
  qIndex: number,
  targetWord: string,
  template: string,
  missingLetter: string,
  options: [string, string, string]
): MissingLetterQuestion {
  return {
    id: `g${groupId}-ml-${qIndex}`,
    targetWord: targetWord.toUpperCase(),
    template,
    missingLetter: missingLetter.toUpperCase(),
    options: options.map((o) => o.toUpperCase()) as [string, string, string],
    audioUrl: audioFor(targetWord),
  };
}

function ls(groupId: Stage2WordGroupId, qIndex: number, targetWord: string): ListenAndSpellQuestion {
  return {
    id: `g${groupId}-ls-${qIndex}`,
    targetWord: targetWord.toUpperCase(),
    audioUrl: audioFor(targetWord),
  };
}

export const STAGE2_WORD_PRACTICE: Record<Stage2WordGroupId, Stage2GroupPracticeConfig> = {
  1: {
    groupId: 1,
    wordBank: ['MAN', 'MAP', 'MAT', 'MAD'],
    repeatedWithinActivityNotes: ['MAN appears twice in Listen & Tap (Q1 & Q5)'],
    listenAndTap: [
      lt(1, 1, 'MAN', ['MAN', 'MAP', 'MAT', 'MAD']),
      lt(1, 2, 'MAP', ['MAN', 'MAP', 'MAT', 'MAD']),
      lt(1, 3, 'MAT', ['MAN', 'MAP', 'MAT', 'MAD']),
      lt(1, 4, 'MAD', ['MAN', 'MAP', 'MAT', 'MAD']),
      lt(1, 5, 'MAN', ['MAN', 'MAP', 'MAT', 'MAD']),
    ],
    missingLetter: [
      ml(1, 1, 'MAN', 'M _ N', 'A', ['A', 'G', 'D']),
      ml(1, 2, 'MAP', 'M A _', 'P', ['P', 'I', 'O']),
      ml(1, 3, 'MAT', '_ A T', 'M', ['M', 'G', 'I']),
      ml(1, 4, 'MAD', 'M _ D', 'A', ['A', 'G', 'P']),
      ml(1, 5, 'MAT', 'M A _', 'T', ['T', 'I', 'O']),
    ],
    listenAndSpell: [
      ls(1, 1, 'MAN'),
      ls(1, 2, 'MAP'),
      ls(1, 3, 'MAT'),
      ls(1, 4, 'MAD'),
      ls(1, 5, 'MAN'),
    ],
  },
  2: {
    groupId: 2,
    wordBank: ['DAD', 'GAP', 'GAS'],
    repeatedWithinActivityNotes: ['DAD and GAS repeat within Group 2 practice'],
    listenAndTap: [
      lt(2, 1, 'DAD', ['DAD', 'GAP', 'GAS', 'MAN']),
      lt(2, 2, 'GAP', ['DAD', 'GAP', 'GAS', 'MAP']),
      lt(2, 3, 'GAS', ['DAD', 'GAP', 'GAS', 'MAT']),
      lt(2, 4, 'DAD', ['DAD', 'GAP', 'GAS', 'MAD']),
      lt(2, 5, 'GAS', ['DAD', 'GAP', 'GAS', 'MAN']),
    ],
    missingLetter: [
      ml(2, 1, 'DAD', 'D A _', 'D', ['D', 'O', 'I']),
      ml(2, 2, 'GAP', 'G _ P', 'A', ['A', 'M', 'D']),
      ml(2, 3, 'GAS', '_ A S', 'G', ['G', 'D', 'O']),
      ml(2, 4, 'GAP', 'G A _', 'P', ['P', 'O', 'I']),
      ml(2, 5, 'DAD', '_ A D', 'D', ['D', 'O', 'I']),
    ],
    listenAndSpell: [
      ls(2, 1, 'DAD'),
      ls(2, 2, 'GAP'),
      ls(2, 3, 'GAS'),
      ls(2, 4, 'DAD'),
      ls(2, 5, 'GAS'),
    ],
  },
  3: {
    groupId: 3,
    wordBank: ['DID', 'DIM', 'DIP', 'DIG'],
    repeatedWithinActivityNotes: ['DID appears twice in Listen & Tap (Q1 & Q5)'],
    listenAndTap: [
      lt(3, 1, 'DID', ['DID', 'DIM', 'DIP', 'DIG']),
      lt(3, 2, 'DIM', ['DID', 'DIM', 'DIP', 'DIG']),
      lt(3, 3, 'DIP', ['DID', 'DIM', 'DIP', 'DIG']),
      lt(3, 4, 'DIG', ['DID', 'DIM', 'DIP', 'DIG']),
      lt(3, 5, 'DID', ['DID', 'DIM', 'DIP', 'DIG']),
    ],
    missingLetter: [
      ml(3, 1, 'DID', 'D I _', 'D', ['D', 'A', 'I']),
      ml(3, 2, 'DIM', 'D _ M', 'I', ['I', 'G', 'P']),
      ml(3, 3, 'DIP', '_ I P', 'D', ['D', 'G', 'A']),
      ml(3, 4, 'DIG', 'D I _', 'G', ['G', 'A', 'O']),
      ml(3, 5, 'DIP', 'D _ P', 'I', ['I', 'M', 'G']),
    ],
    listenAndSpell: [
      ls(3, 1, 'DID'),
      ls(3, 2, 'DIM'),
      ls(3, 3, 'DIP'),
      ls(3, 4, 'DIG'),
      ls(3, 5, 'DID'),
    ],
  },
  4: {
    groupId: 4,
    wordBank: ['DOG', 'DOT', 'GOT', 'MOP'],
    repeatedWithinActivityNotes: ['DOG appears twice in Listen & Tap (Q1 & Q5)'],
    listenAndTap: [
      lt(4, 1, 'DOG', ['DOG', 'DOT', 'GOT', 'MOP']),
      lt(4, 2, 'DOT', ['DOG', 'DOT', 'GOT', 'MOP']),
      lt(4, 3, 'GOT', ['DOG', 'DOT', 'GOT', 'MOP']),
      lt(4, 4, 'MOP', ['DOG', 'DOT', 'GOT', 'MOP']),
      lt(4, 5, 'DOG', ['DOG', 'DOT', 'GOT', 'MOP']),
    ],
    missingLetter: [
      ml(4, 1, 'DOG', 'D O _', 'G', ['G', 'A', 'I']),
      ml(4, 2, 'DOT', 'D _ T', 'O', ['O', 'M', 'G']),
      ml(4, 3, 'GOT', 'G O _', 'T', ['T', 'A', 'I']),
      ml(4, 4, 'MOP', 'M _ P', 'O', ['O', 'G', 'D']),
      ml(4, 5, 'DOG', '_ O G', 'D', ['D', 'A', 'I']),
    ],
    listenAndSpell: [
      ls(4, 1, 'DOG'),
      ls(4, 2, 'DOT'),
      ls(4, 3, 'GOT'),
      ls(4, 4, 'MOP'),
      ls(4, 5, 'DOG'),
    ],
  },
  5: {
    groupId: 5,
    wordBank: ['PIG', 'POT', 'TOP', 'NOD'],
    repeatedWithinActivityNotes: ['PIG appears twice in Listen & Tap (Q1 & Q5)'],
    listenAndTap: [
      lt(5, 1, 'PIG', ['PIG', 'POT', 'TOP', 'NOD']),
      lt(5, 2, 'POT', ['PIG', 'POT', 'TOP', 'NOD']),
      lt(5, 3, 'TOP', ['PIG', 'POT', 'TOP', 'NOD']),
      lt(5, 4, 'NOD', ['PIG', 'POT', 'TOP', 'NOD']),
      lt(5, 5, 'PIG', ['PIG', 'POT', 'TOP', 'NOD']),
    ],
    missingLetter: [
      ml(5, 1, 'PIG', 'P I _', 'G', ['G', 'A', 'O']),
      ml(5, 2, 'POT', 'P _ T', 'O', ['O', 'D', 'G']),
      ml(5, 3, 'TOP', 'T O _', 'P', ['P', 'A', 'I']),
      ml(5, 4, 'NOD', 'N O _', 'D', ['D', 'A', 'I']),
      ml(5, 5, 'PIG', '_ I G', 'P', ['P', 'A', 'O']),
    ],
    listenAndSpell: [
      ls(5, 1, 'PIG'),
      ls(5, 2, 'POT'),
      ls(5, 3, 'TOP'),
      ls(5, 4, 'NOD'),
      ls(5, 5, 'PIG'),
    ],
  },
  6: {
    groupId: 6,
    wordBank: ['NOT', 'ON', 'AND'],
    repeatedWithinActivityNotes: ['NOT and ON repeat within Group 6 practice'],
    listenAndTap: [
      lt(6, 1, 'NOT', ['NOT', 'ON', 'AND', 'DOG']),
      lt(6, 2, 'ON', ['NOT', 'ON', 'AND', 'DOT']),
      lt(6, 3, 'AND', ['NOT', 'ON', 'AND', 'MOP']),
      lt(6, 4, 'NOT', ['NOT', 'ON', 'AND', 'PIG']),
      lt(6, 5, 'ON', ['NOT', 'ON', 'AND', 'TOP']),
    ],
    missingLetter: [
      ml(6, 1, 'NOT', 'N O _', 'T', ['T', 'A', 'I']),
      ml(6, 2, 'ON', 'O _', 'N', ['N', 'A', 'I']),
      ml(6, 3, 'AND', 'A N _', 'D', ['D', 'A', 'O']),
      ml(6, 4, 'ON', '_ N', 'O', ['O', 'M', 'D']),
      ml(6, 5, 'AND', 'A _ D', 'N', ['N', 'G', 'P']),
    ],
    listenAndSpell: [
      ls(6, 1, 'NOT'),
      ls(6, 2, 'ON'),
      ls(6, 3, 'AND'),
      ls(6, 4, 'NOT'),
      ls(6, 5, 'ON'),
    ],
  },
};

export function shuffleOptions<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
