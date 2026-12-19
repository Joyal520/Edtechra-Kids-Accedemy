import type { Stage4WordGroupId } from '../../store/AppContext';
import type { Stage2WordEntry } from '../stage2/stage2WordGroups';
import type { Stage2PictureQuestion } from '../stage2/stage2PictureData';
import type {
  ListenAndSpellQuestion,
  ListenAndTapQuestion,
  MissingLetterQuestion,
} from '../stage2/stage2WordPracticeConfig';

export interface Stage4WordGroupConfig {
  id: Stage4WordGroupId;
  title: string;
  subtitle?: string;
  words: Stage2WordEntry[];
  listenAndTap: ListenAndTapQuestion[];
  missingLetter: MissingLetterQuestion[];
  listenAndSpell: ListenAndSpellQuestion[];
  lookListenLearn?: Stage2PictureQuestion[];
}

export interface Stage4GroupPracticeConfig {
  groupId: Stage4WordGroupId;
  wordBank: string[];
  listenAndTap: ListenAndTapQuestion[];
  missingLetter: MissingLetterQuestion[];
}

const STAGE1_SET = new Set(['s', 'a', 't', 'p', 'i', 'n']);
const STAGE4_CUMULATIVE_SET = new Set([
  's', 'a', 't', 'p', 'i', 'n', 'm', 'd', 'g', 'o', 'c', 'k', 'e', 'u', 'r', 'h', 'b', 'f', 'l',
]);

function makeEntry(
  groupId: Stage4WordGroupId,
  index: number,
  word: string,
  narration: string
): Stage2WordEntry {
  const clean = word.toLowerCase();
  const graphemes = clean.split('');
  return {
    entryId: `s4-g${groupId}-${index + 1}-${clean}`,
    word: clean,
    display: clean.toUpperCase(),
    graphemes,
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${clean}.mp3`,
    narration,
    stage1Sounds: graphemes.filter((g) => STAGE1_SET.has(g)),
    unintroducedSounds: graphemes.filter((g) => !STAGE4_CUMULATIVE_SET.has(g)),
  };
}

export const STAGE4_WORD_GROUPS: Stage4WordGroupConfig[] = [
  {
    id: 1,
    title: 'Meet My Words – Group 1',
    words: [
      makeEntry(1, 0, 'ram', 'Listen carefully. R – A – M. Ram!'),
      makeEntry(1, 1, 'ran', 'R – A – N. Ran!'),
      makeEntry(1, 2, 'rat', 'R – A – T. Rat!'),
      makeEntry(1, 3, 'rip', 'R – I – P. Rip!'),
    ],
    listenAndTap: [],
    missingLetter: [],
    listenAndSpell: [],
  },
  {
    id: 2,
    title: 'Meet My Words – Group 2',
    words: [
      makeEntry(2, 0, 'hat', 'H – A – T. Hat!'),
      makeEntry(2, 1, 'ham', 'H – A – M. Ham!'),
      makeEntry(2, 2, 'hit', 'H – I – T. Hit!'),
      makeEntry(2, 3, 'hen', 'H – E – N. Hen!'),
    ],
    listenAndTap: [],
    missingLetter: [],
    listenAndSpell: [],
  },
  {
    id: 3,
    title: 'Meet My Words – Group 3',
    words: [
      makeEntry(3, 0, 'bat', 'B – A – T. Bat!'),
      makeEntry(3, 1, 'bag', 'B – A – G. Bag!'),
      makeEntry(3, 2, 'bed', 'B – E – D. Bed!'),
      makeEntry(3, 3, 'big', 'B – I – G. Big!'),
    ],
    listenAndTap: [],
    missingLetter: [],
    listenAndSpell: [],
  },
  {
    id: 4,
    title: 'Meet My Words – Group 4',
    words: [
      makeEntry(4, 0, 'fan', 'F – A – N. Fan!'),
      makeEntry(4, 1, 'fat', 'F – A – T. Fat!'),
      makeEntry(4, 2, 'fit', 'F – I – T. Fit!'),
      makeEntry(4, 3, 'fun', 'F – U – N. Fun!'),
    ],
    listenAndTap: [],
    missingLetter: [],
    listenAndSpell: [],
  },
  {
    id: 5,
    title: 'Meet My Words – Group 5',
    words: [
      makeEntry(5, 0, 'lap', 'L – A – P. Lap!'),
      makeEntry(5, 1, 'leg', 'L – E – G. Leg!'),
      makeEntry(5, 2, 'lip', 'L – I – P. Lip!'),
      makeEntry(5, 3, 'lot', 'L – O – T. Lot!'),
    ],
    listenAndTap: [],
    missingLetter: [],
    listenAndSpell: [],
  },
  {
    id: 6,
    title: 'Meet My Words – Group 6',
    words: [
      makeEntry(6, 0, 'red', 'R – E – D. Red!'),
      makeEntry(6, 1, 'rug', 'R – U – G. Rug!'),
      makeEntry(6, 2, 'rub', 'R – U – B. Rub!'),
      makeEntry(6, 3, 'log', 'L – O – G. Log!'),
    ],
    listenAndTap: [],
    missingLetter: [],
    listenAndSpell: [],
  },
];

export const STAGE4_ALL_WORDS: string[] = STAGE4_WORD_GROUPS.flatMap((g) =>
  g.words.map((w) => w.word)
);

export function getStage4WordGroup(groupId: Stage4WordGroupId): Stage4WordGroupConfig {
  return STAGE4_WORD_GROUPS.find((g) => g.id === groupId) ?? STAGE4_WORD_GROUPS[0];
}

function audioFor(word: string): string {
  return `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${word.toLowerCase()}.mp3`;
}

function lt(
  groupId: Stage4WordGroupId,
  qIndex: number,
  targetWord: string,
  options: [string, string, string, string]
): ListenAndTapQuestion {
  return {
    id: `s4-g${groupId}-lt-${qIndex}`,
    targetWord: targetWord.toUpperCase(),
    audioUrl: audioFor(targetWord),
    options: options.map((o) => o.toUpperCase()) as [string, string, string, string],
  };
}

function ml(
  groupId: Stage4WordGroupId,
  qIndex: number,
  targetWord: string,
  template: string,
  missingLetter: string,
  options: [string, string, string]
): MissingLetterQuestion {
  return {
    id: `s4-g${groupId}-ml-${qIndex}`,
    targetWord: targetWord.toUpperCase(),
    template,
    missingLetter: missingLetter.toUpperCase(),
    options: options.map((o) => o.toUpperCase()) as [string, string, string],
    audioUrl: audioFor(targetWord),
  };
}

export const STAGE4_WORD_PRACTICE: Record<Stage4WordGroupId, Stage4GroupPracticeConfig> = {
  1: {
    groupId: 1,
    wordBank: ['RAM', 'RAN', 'RAT', 'RIP'],
    listenAndTap: [
      lt(1, 1, 'RAM', ['RAM', 'RAN', 'RAT', 'RIP']),
      lt(1, 2, 'RAN', ['RAT', 'RAN', 'RIP', 'RAM']),
      lt(1, 3, 'RAT', ['RIP', 'RAM', 'RAT', 'RAN']),
      lt(1, 4, 'RIP', ['RAN', 'RIP', 'RAM', 'RAT']),
      lt(1, 5, 'RAM', ['RIP', 'RAT', 'RAM', 'RAN']),
    ],
    missingLetter: [
      ml(1, 1, 'RAM', 'R _ M', 'A', ['A', 'F', 'H']),
      ml(1, 2, 'RAN', 'R A _', 'N', ['N', 'E', 'U']),
      ml(1, 3, 'RAT', '_ A T', 'R', ['R', 'U', 'I']),
      ml(1, 4, 'RIP', 'R I _', 'P', ['P', 'F', 'H']),
      ml(1, 5, 'RAT', 'R _ T', 'A', ['A', 'L', 'B']),
    ],
  },
  2: {
    groupId: 2,
    wordBank: ['HAT', 'HAM', 'HIT', 'HEN'],
    listenAndTap: [
      lt(2, 1, 'HAT', ['HAT', 'HAM', 'HIT', 'HEN']),
      lt(2, 2, 'HAM', ['HIT', 'HEN', 'HAM', 'HAT']),
      lt(2, 3, 'HIT', ['HAM', 'HIT', 'HAT', 'HEN']),
      lt(2, 4, 'HEN', ['HEN', 'HAT', 'HAM', 'HIT']),
      lt(2, 5, 'HAT', ['HEN', 'HIT', 'HAT', 'HAM']),
    ],
    missingLetter: [
      ml(2, 1, 'HAT', 'H _ T', 'A', ['A', 'R', 'B']),
      ml(2, 2, 'HAM', 'H A _', 'M', ['M', 'F', 'L']),
      ml(2, 3, 'HIT', '_ I T', 'H', ['H', 'E', 'U']),
      ml(2, 4, 'HEN', 'H E _', 'N', ['N', 'F', 'L']),
      ml(2, 5, 'HIT', 'H _ T', 'I', ['I', 'R', 'B']),
    ],
  },
  3: {
    groupId: 3,
    wordBank: ['BAT', 'BAG', 'BED', 'BIG'],
    listenAndTap: [
      lt(3, 1, 'BAT', ['BAT', 'BAG', 'BED', 'BIG']),
      lt(3, 2, 'BAG', ['BED', 'BAG', 'BIG', 'BAT']),
      lt(3, 3, 'BED', ['BIG', 'BAT', 'BED', 'BAG']),
      lt(3, 4, 'BIG', ['BAG', 'BIG', 'BAT', 'BED']),
      lt(3, 5, 'BAT', ['BIG', 'BED', 'BAT', 'BAG']),
    ],
    missingLetter: [
      ml(3, 1, 'BAT', 'B _ T', 'A', ['A', 'R', 'H']),
      ml(3, 2, 'BAG', 'B A _', 'G', ['G', 'F', 'L']),
      ml(3, 3, 'BED', '_ E D', 'B', ['B', 'U', 'A']),
      ml(3, 4, 'BIG', 'B I _', 'G', ['G', 'E', 'U']),
      ml(3, 5, 'BED', 'B _ D', 'E', ['E', 'R', 'H']),
    ],
  },
  4: {
    groupId: 4,
    wordBank: ['FAN', 'FAT', 'FIT', 'FUN'],
    listenAndTap: [
      lt(4, 1, 'FAN', ['FAN', 'FAT', 'FIT', 'FUN']),
      lt(4, 2, 'FAT', ['FIT', 'FUN', 'FAT', 'FAN']),
      lt(4, 3, 'FIT', ['FAN', 'FIT', 'FUN', 'FAT']),
      lt(4, 4, 'FUN', ['FAT', 'FAN', 'FUN', 'FIT']),
      lt(4, 5, 'FAN', ['FUN', 'FIT', 'FAN', 'FAT']),
    ],
    missingLetter: [
      ml(4, 1, 'FAN', 'F _ N', 'A', ['A', 'R', 'H']),
      ml(4, 2, 'FAT', 'F A _', 'T', ['T', 'E', 'U']),
      ml(4, 3, 'FIT', '_ I T', 'F', ['F', 'E', 'U']),
      ml(4, 4, 'FUN', 'F U _', 'N', ['N', 'A', 'I']),
      ml(4, 5, 'FIT', 'F _ T', 'I', ['I', 'R', 'H']),
    ],
  },
  5: {
    groupId: 5,
    wordBank: ['LAP', 'LEG', 'LIP', 'LOT'],
    listenAndTap: [
      lt(5, 1, 'LAP', ['LAP', 'LEG', 'LIP', 'LOT']),
      lt(5, 2, 'LEG', ['LIP', 'LOT', 'LEG', 'LAP']),
      lt(5, 3, 'LIP', ['LAP', 'LIP', 'LOT', 'LEG']),
      lt(5, 4, 'LOT', ['LEG', 'LAP', 'LOT', 'LIP']),
      lt(5, 5, 'LAP', ['LOT', 'LIP', 'LAP', 'LEG']),
    ],
    missingLetter: [
      ml(5, 1, 'LAP', 'L _ P', 'A', ['A', 'R', 'H']),
      ml(5, 2, 'LEG', 'L E _', 'G', ['G', 'F', 'H']),
      ml(5, 3, 'LIP', '_ I P', 'L', ['L', 'A', 'E']),
      ml(5, 4, 'LOT', 'L O _', 'T', ['T', 'A', 'E']),
      ml(5, 5, 'LOT', 'L _ T', 'O', ['O', 'R', 'H']),
    ],
  },
  6: {
    groupId: 6,
    wordBank: ['RED', 'RUG', 'RUB', 'LOG'],
    listenAndTap: [
      lt(6, 1, 'RED', ['RED', 'RUG', 'RUB', 'LOG']),
      lt(6, 2, 'RUG', ['RUB', 'LOG', 'RUG', 'RED']),
      lt(6, 3, 'RUB', ['RED', 'RUB', 'LOG', 'RUG']),
      lt(6, 4, 'LOG', ['RUG', 'RED', 'LOG', 'RUB']),
      lt(6, 5, 'RED', ['LOG', 'RUB', 'RED', 'RUG']),
    ],
    missingLetter: [
      ml(6, 1, 'RED', 'R _ D', 'E', ['E', 'H', 'L']),
      ml(6, 2, 'RUG', 'R U _', 'G', ['G', 'F', 'H']),
      ml(6, 3, 'RUB', 'R U _', 'B', ['B', 'F', 'H']),
      ml(6, 4, 'LOG', 'L O _', 'G', ['G', 'F', 'H']),
      ml(6, 5, 'RED', '_ E D', 'R', ['R', 'A', 'U']),
    ],
  },
};
