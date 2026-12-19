import type { Stage3WordGroupId } from '../../store/AppContext';
import type { Stage2WordEntry } from '../stage2/stage2WordGroups';
import type { Stage2PictureQuestion } from '../stage2/stage2PictureData';
import type {
  ListenAndSpellQuestion,
  ListenAndTapQuestion,
  MissingLetterQuestion,
} from '../stage2/stage2WordPracticeConfig';

export interface WordTransformationStep {
  id: string;
  fromWord: string;
  toWord: string;
  changeIndex: number;
  targetLetter: string;
  options: [string, string, string];
  audioUrl: string;
  toAudioUrl: string;
}

export const STAGE3_GROUP4_TRANSFORMATIONS: WordTransformationStep[] = [];

export interface Stage3WordGroupConfig {
  id: Stage3WordGroupId;
  title: string;
  subtitle?: string;
  words: Stage2WordEntry[];
  listenAndTap: ListenAndTapQuestion[];
  missingLetter: MissingLetterQuestion[];
  listenAndSpell: ListenAndSpellQuestion[];
  lookListenLearn?: Stage2PictureQuestion[];
}

export interface Stage3GroupPracticeConfig {
  groupId: Stage3WordGroupId;
  wordBank: string[];
  listenAndTap: ListenAndTapQuestion[];
  missingLetter: MissingLetterQuestion[];
}

const STAGE1_SET = new Set(['s', 'a', 't', 'p', 'i', 'n']);
const STAGE3_CUMULATIVE_SET = new Set([
  's', 'a', 't', 'p', 'i', 'n', 'm', 'd', 'g', 'o', 'c', 'k', 'e', 'u',
]);

function makeEntry(
  groupId: Stage3WordGroupId,
  index: number,
  word: string,
  narration: string
): Stage2WordEntry {
  const clean = word.toLowerCase();
  const graphemes = clean.split('');
  return {
    entryId: `s3-g${groupId}-${index + 1}-${clean}`,
    word: clean,
    display: clean.toUpperCase(),
    graphemes,
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${clean}.mp3`,
    narration,
    stage1Sounds: graphemes.filter((g) => STAGE1_SET.has(g)),
    unintroducedSounds: graphemes.filter((g) => !STAGE3_CUMULATIVE_SET.has(g)),
  };
}

export const STAGE3_WORD_GROUPS: Stage3WordGroupConfig[] = [
  {
    id: 1,
    title: 'Meet My Words – Group 1',
    words: [
      makeEntry(1, 0, 'cat', 'Listen carefully. C – A – T. Cat! Can you say cat?'),
      makeEntry(1, 1, 'can', 'Listen. C – A – N. Can!'),
      makeEntry(1, 2, 'cap', 'Listen. C – A – P. Cap!'),
      makeEntry(1, 3, 'cab', 'Listen. C – A – B. Cab!'),
    ],
    listenAndTap: [],
    missingLetter: [],
    listenAndSpell: [],
  },
  {
    id: 2,
    title: 'Meet My Words – Group 2',
    words: [
      makeEntry(2, 0, 'kit', 'K – I – T. Kit!'),
      makeEntry(2, 1, 'kid', 'K – I – D. Kid!'),
      makeEntry(2, 2, 'keg', 'K – E – G. Keg!'),
      makeEntry(2, 3, 'ken', 'K – E – N. Ken!'),
    ],
    listenAndTap: [],
    missingLetter: [],
    listenAndSpell: [],
  },
  {
    id: 3,
    title: 'Meet My Words – Group 3',
    words: [
      makeEntry(3, 0, 'pet', 'P – E – T. Pet!'),
      makeEntry(3, 1, 'pen', 'P – E – N. Pen!'),
      makeEntry(3, 2, 'ten', 'T – E – N. Ten!'),
      makeEntry(3, 3, 'net', 'N – E – T. Net!'),
    ],
    listenAndTap: [],
    missingLetter: [],
    listenAndSpell: [],
  },
  {
    id: 4,
    title: 'Meet My Words – Group 4',
    words: [
      makeEntry(4, 0, 'cup', 'C – U – P. Cup!'),
      makeEntry(4, 1, 'cut', 'C – U – T. Cut!'),
      makeEntry(4, 2, 'cub', 'C – U – B. Cub!'),
      makeEntry(4, 3, 'bug', 'B – U – G. Bug!'),
    ],
    listenAndTap: [],
    missingLetter: [],
    listenAndSpell: [],
  },
  {
    id: 5,
    title: 'Meet My Words – Group 5',
    words: [
      makeEntry(5, 0, 'sun', 'S – U – N. Sun!'),
      makeEntry(5, 1, 'run', 'R – U – N. Run!'),
      makeEntry(5, 2, 'fun', 'F – U – N. Fun!'),
      makeEntry(5, 3, 'gum', 'G – U – M. Gum!'),
    ],
    listenAndTap: [],
    missingLetter: [],
    listenAndSpell: [],
  },
  {
    id: 6,
    title: 'Meet My Words – Group 6',
    words: [
      makeEntry(6, 0, 'men', 'M – E – N. Men!'),
      makeEntry(6, 1, 'met', 'M – E – T. Met!'),
      makeEntry(6, 2, 'mud', 'M – U – D. Mud!'),
      makeEntry(6, 3, 'nut', 'N – U – T. Nut!'),
    ],
    listenAndTap: [],
    missingLetter: [],
    listenAndSpell: [],
  },
];

export const STAGE3_ALL_WORDS: string[] = STAGE3_WORD_GROUPS.flatMap((g) =>
  g.words.map((w) => w.word)
);

export function getStage3WordGroup(groupId: Stage3WordGroupId): Stage3WordGroupConfig {
  return STAGE3_WORD_GROUPS.find((g) => g.id === groupId) ?? STAGE3_WORD_GROUPS[0];
}

function audioFor(word: string): string {
  return `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${word.toLowerCase()}.mp3`;
}

function lt(
  groupId: Stage3WordGroupId,
  qIndex: number,
  targetWord: string,
  options: [string, string, string, string]
): ListenAndTapQuestion {
  return {
    id: `s3-g${groupId}-lt-${qIndex}`,
    targetWord: targetWord.toUpperCase(),
    audioUrl: audioFor(targetWord),
    options: options.map((o) => o.toUpperCase()) as [string, string, string, string],
  };
}

function ml(
  groupId: Stage3WordGroupId,
  qIndex: number,
  targetWord: string,
  template: string,
  missingLetter: string,
  options: [string, string, string]
): MissingLetterQuestion {
  return {
    id: `s3-g${groupId}-ml-${qIndex}`,
    targetWord: targetWord.toUpperCase(),
    template,
    missingLetter: missingLetter.toUpperCase(),
    options: options.map((o) => o.toUpperCase()) as [string, string, string],
    audioUrl: audioFor(targetWord),
  };
}

export const STAGE3_WORD_PRACTICE: Record<Stage3WordGroupId, Stage3GroupPracticeConfig> = {
  1: {
    groupId: 1,
    wordBank: ['CAT', 'CAN', 'CAP', 'CAB'],
    listenAndTap: [
      lt(1, 1, 'CAT', ['CAT', 'CAP', 'CAN', 'CAB']),
      lt(1, 2, 'CAN', ['CAT', 'CAN', 'CAB', 'CAP']),
      lt(1, 3, 'CAP', ['CAN', 'CAP', 'CAT', 'CAB']),
      lt(1, 4, 'CAB', ['CAB', 'CAT', 'CAP', 'CAN']),
      lt(1, 5, 'CAT', ['CAP', 'CAN', 'CAT', 'CAB']),
    ],
    missingLetter: [
      ml(1, 1, 'CAT', 'C _ T', 'A', ['A', 'K', 'E']),
      ml(1, 2, 'CAN', 'C A _', 'N', ['N', 'E', 'U']),
      ml(1, 3, 'CAP', '_ A P', 'C', ['C', 'E', 'U']),
      ml(1, 4, 'CAB', 'C A _', 'B', ['B', 'E', 'U']),
      ml(1, 5, 'CAT', 'C _ T', 'A', ['A', 'K', 'E']),
    ],
  },
  2: {
    groupId: 2,
    wordBank: ['KIT', 'KID', 'KEG', 'KEN'],
    listenAndTap: [
      lt(2, 1, 'KIT', ['KID', 'KIT', 'KEG', 'KEN']),
      lt(2, 2, 'KID', ['KEN', 'KEG', 'KID', 'KIT']),
      lt(2, 3, 'KEG', ['KIT', 'KEG', 'KEN', 'KID']),
      lt(2, 4, 'KEN', ['KID', 'KEN', 'KIT', 'KEG']),
      lt(2, 5, 'KIT', ['KEG', 'KID', 'KIT', 'KEN']),
    ],
    missingLetter: [
      ml(2, 1, 'KIT', 'K _ T', 'I', ['I', 'C', 'G']),
      ml(2, 2, 'KID', 'K I _', 'D', ['D', 'E', 'U']),
      ml(2, 3, 'KEG', 'K _ G', 'E', ['E', 'U', 'A']),
      ml(2, 4, 'KEN', 'K E _', 'N', ['N', 'U', 'A']),
      ml(2, 5, 'KIT', '_ I T', 'K', ['K', 'U', 'E']),
    ],
  },
  3: {
    groupId: 3,
    wordBank: ['PET', 'PEN', 'TEN', 'NET'],
    listenAndTap: [
      lt(3, 1, 'PET', ['PET', 'PEN', 'TEN', 'NET']),
      lt(3, 2, 'PEN', ['NET', 'PEN', 'PET', 'TEN']),
      lt(3, 3, 'TEN', ['PET', 'TEN', 'NET', 'PEN']),
      lt(3, 4, 'NET', ['PEN', 'PET', 'NET', 'TEN']),
      lt(3, 5, 'PET', ['TEN', 'NET', 'PET', 'PEN']),
    ],
    missingLetter: [
      ml(3, 1, 'PET', 'P _ T', 'E', ['E', 'K', 'C']),
      ml(3, 2, 'PEN', 'P E _', 'N', ['N', 'U', 'O']),
      ml(3, 3, 'TEN', 'T _ N', 'E', ['E', 'K', 'C']),
      ml(3, 4, 'NET', 'N E _', 'T', ['T', 'U', 'A']),
      ml(3, 5, 'PET', '_ E T', 'P', ['P', 'C', 'U']),
    ],
  },
  4: {
    groupId: 4,
    wordBank: ['CUP', 'CUT', 'CUB', 'BUG'],
    listenAndTap: [
      lt(4, 1, 'CUP', ['CUP', 'CUT', 'CUB', 'BUG']),
      lt(4, 2, 'CUT', ['BUG', 'CUP', 'CUT', 'CUB']),
      lt(4, 3, 'CUB', ['CUT', 'CUB', 'BUG', 'CUP']),
      lt(4, 4, 'BUG', ['CUB', 'BUG', 'CUP', 'CUT']),
      lt(4, 5, 'CUP', ['BUG', 'CUT', 'CUP', 'CUB']),
    ],
    missingLetter: [
      ml(4, 1, 'CUP', 'C _ P', 'U', ['U', 'E', 'I']),
      ml(4, 2, 'CUT', 'C U _', 'T', ['T', 'A', 'I']),
      ml(4, 3, 'CUB', '_ U B', 'C', ['C', 'E', 'I']),
      ml(4, 4, 'BUG', 'B _ G', 'U', ['U', 'K', 'C']),
      ml(4, 5, 'CUT', 'C _ T', 'U', ['U', 'K', 'E']),
    ],
  },
  5: {
    groupId: 5,
    wordBank: ['SUN', 'RUN', 'FUN', 'GUM'],
    listenAndTap: [
      lt(5, 1, 'SUN', ['SUN', 'RUN', 'FUN', 'GUM']),
      lt(5, 2, 'RUN', ['FUN', 'GUM', 'RUN', 'SUN']),
      lt(5, 3, 'FUN', ['RUN', 'FUN', 'SUN', 'GUM']),
      lt(5, 4, 'GUM', ['GUM', 'SUN', 'FUN', 'RUN']),
      lt(5, 5, 'SUN', ['FUN', 'RUN', 'SUN', 'GUM']),
    ],
    missingLetter: [
      ml(5, 1, 'SUN', 'S _ N', 'U', ['U', 'K', 'C']),
      ml(5, 2, 'RUN', 'R U _', 'N', ['N', 'A', 'I']),
      ml(5, 3, 'FUN', 'F _ N', 'U', ['U', 'K', 'C']),
      ml(5, 4, 'GUM', 'G _ M', 'U', ['U', 'K', 'C']),
      ml(5, 5, 'SUN', '_ U N', 'S', ['S', 'K', 'E']),
    ],
  },
  6: {
    groupId: 6,
    wordBank: ['MEN', 'MET', 'MUD', 'NUT'],
    listenAndTap: [
      lt(6, 1, 'MEN', ['MEN', 'MET', 'MUD', 'NUT']),
      lt(6, 2, 'MET', ['NUT', 'MEN', 'MET', 'MUD']),
      lt(6, 3, 'MUD', ['MET', 'MUD', 'NUT', 'MEN']),
      lt(6, 4, 'NUT', ['MUD', 'NUT', 'MEN', 'MET']),
      lt(6, 5, 'MEN', ['NUT', 'MUD', 'MEN', 'MET']),
    ],
    missingLetter: [
      ml(6, 1, 'MEN', 'M _ N', 'E', ['E', 'K', 'C']),
      ml(6, 2, 'MET', 'M E _', 'T', ['T', 'U', 'A']),
      ml(6, 3, 'MUD', 'M _ D', 'U', ['U', 'K', 'C']),
      ml(6, 4, 'NUT', 'N _ T', 'U', ['U', 'K', 'C']),
      ml(6, 5, 'MEN', '_ E N', 'M', ['M', 'E', 'U']),
    ],
  },
};
