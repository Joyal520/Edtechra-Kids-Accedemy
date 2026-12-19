import type { Stage9WordGroupId } from '../../store/AppContext';
import type { Stage2WordEntry } from '../stage2/stage2WordGroups';
import type {
  ListenAndTapQuestion,
  MissingLetterQuestion,
} from '../stage2/stage2WordPracticeConfig';

export interface Stage9WordGroupConfig {
  id: Stage9WordGroupId;
  grapheme: 'AI' | 'EE' | 'IGH' | 'OA' | 'OO Long' | 'OO Short';
  title: string;
  narration: string;
  words: Stage2WordEntry[];
}

export interface Stage9GroupPracticeConfig {
  groupId: Stage9WordGroupId;
  wordBank: string[];
  listenAndTap: ListenAndTapQuestion[];
  missingLetter: MissingLetterQuestion[];
}

export const STAGE9_SPECIAL_WORD_NOTES: Record<string, string> = {
  moon: 'OO Long note · OO makes the long /uː/ sound in MOON, ZOO, FOOD, SPOON, BROOM, ROOF.',
  book: 'OO Short note · OO makes the short /ʊ/ sound in BOOK, LOOK, GOOD, WOOD, FOOT, COOK.',
  roof: 'British English note · ROOF is taught here with Long OO (/ruːf/).',
};

const STAGE1_SET = new Set(['s', 'a', 't', 'p', 'i', 'n']);
const MULTI = ['igh', 'ai', 'ee', 'oa', 'oo'];

function splitStage9Graphemes(word: string): string[] {
  const clean = word.toLowerCase();
  const out: string[] = [];
  for (let i = 0; i < clean.length; i++) {
    const tri = clean.slice(i, i + 3);
    if (MULTI.includes(tri)) {
      out.push(tri);
      i += 2;
      continue;
    }
    const pair = clean.slice(i, i + 2);
    if (MULTI.includes(pair)) {
      out.push(pair);
      i += 1;
    } else {
      out.push(clean[i]);
    }
  }
  return out;
}

function makeEntry(
  groupId: Stage9WordGroupId,
  word: string,
  narration: string
): Stage2WordEntry {
  const clean = word.toLowerCase();
  const graphemes = splitStage9Graphemes(clean);
  return {
    entryId: `s9-g${groupId}-${clean}`,
    word: clean,
    display: clean.toUpperCase(),
    graphemes,
    stage1Sounds: graphemes.filter((g) => STAGE1_SET.has(g)),
    unintroducedSounds: [],
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${clean}.mp3`,
    narration,
  };
}

export const STAGE9_WORD_GROUPS: Stage9WordGroupConfig[] = [
  {
    id: 1,
    grapheme: 'AI',
    title: 'Meet AI',
    narration: 'A and I work together to make the long A sound /eɪ/.',
    words: [
      makeEntry(1, 'rain', 'R – AI – N. Rain!'),
      makeEntry(1, 'tail', 'T – AI – L. Tail!'),
      makeEntry(1, 'wait', 'W – AI – T. Wait!'),
      makeEntry(1, 'paint', 'P – AI – N – T. Paint!'),
      makeEntry(1, 'snail', 'S – N – AI – L. Snail!'),
    ],
  },
  {
    id: 2,
    grapheme: 'EE',
    title: 'Meet EE',
    narration: 'Two E letters work together to make the long E sound /iː/.',
    words: [
      makeEntry(2, 'feet', 'F – EE – T. Feet!'),
      makeEntry(2, 'see', 'S – EE. See!'),
      makeEntry(2, 'tree', 'T – R – EE. Tree!'),
      makeEntry(2, 'green', 'G – R – EE – N. Green!'),
      makeEntry(2, 'sleep', 'S – L – EE – P. Sleep!'),
      makeEntry(2, 'seem', 'S – EE – M. Seem!'),
    ],
  },
  {
    id: 3,
    grapheme: 'IGH',
    title: 'Meet IGH',
    narration: 'I, G and H work together as one grapheme for /aɪ/.',
    words: [
      makeEntry(3, 'high', 'H – IGH. High!'),
      makeEntry(3, 'night', 'N – IGH – T. Night!'),
      makeEntry(3, 'light', 'L – IGH – T. Light!'),
      makeEntry(3, 'right', 'R – IGH – T. Right!'),
      makeEntry(3, 'fight', 'F – IGH – T. Fight!'),
      makeEntry(3, 'sigh', 'S – IGH. Sigh!'),
    ],
  },
  {
    id: 4,
    grapheme: 'OA',
    title: 'Meet OA',
    narration: 'O and A work together to make the long O sound /əʊ/.',
    words: [
      makeEntry(4, 'boat', 'B – OA – T. Boat!'),
      makeEntry(4, 'soap', 'S – OA – P. Soap!'),
      makeEntry(4, 'coat', 'C – OA – T. Coat!'),
      makeEntry(4, 'road', 'R – OA – D. Road!'),
      makeEntry(4, 'goat', 'G – OA – T. Goat!'),
      makeEntry(4, 'toast', 'T – OA – S – T. Toast!'),
    ],
  },
  {
    id: 5,
    grapheme: 'OO Long',
    title: 'Meet OO Long',
    narration: 'OO makes the long /uː/ sound in these words.',
    words: [
      makeEntry(5, 'moon', 'Long OO (/uː/): M – OO – N. Moon!'),
      makeEntry(5, 'zoo', 'Long OO (/uː/): Z – OO. Zoo!'),
      makeEntry(5, 'food', 'Long OO (/uː/): F – OO – D. Food!'),
      makeEntry(5, 'spoon', 'Long OO (/uː/): S – P – OO – N. Spoon!'),
      makeEntry(5, 'broom', 'Long OO (/uː/): B – R – OO – M. Broom!'),
      makeEntry(5, 'roof', 'Long OO (/uː/): R – OO – F. Roof!'),
    ],
  },
  {
    id: 6,
    grapheme: 'OO Short',
    title: 'Meet OO Short',
    narration: 'OO makes the short /ʊ/ sound in these words.',
    words: [
      makeEntry(6, 'book', 'Short OO (/ʊ/): B – OO – K. Book!'),
      makeEntry(6, 'look', 'Short OO (/ʊ/): L – OO – K. Look!'),
      makeEntry(6, 'good', 'Short OO (/ʊ/): G – OO – D. Good!'),
      makeEntry(6, 'wood', 'Short OO (/ʊ/): W – OO – D. Wood!'),
      makeEntry(6, 'foot', 'Short OO (/ʊ/): F – OO – T. Foot!'),
      makeEntry(6, 'cook', 'Short OO (/ʊ/): C – OO – K. Cook!'),
    ],
  },
];

export const STAGE9_ALL_WORDS: Stage2WordEntry[] = STAGE9_WORD_GROUPS.flatMap((g) => g.words);

export function getStage9WordGroup(groupId: Stage9WordGroupId): Stage9WordGroupConfig {
  return STAGE9_WORD_GROUPS.find((g) => g.id === groupId) ?? STAGE9_WORD_GROUPS[0];
}

function lt(
  id: string,
  targetWord: string,
  options: [string, string, string, string]
): ListenAndTapQuestion {
  return {
    id,
    targetWord: targetWord.toLowerCase(),
    options: options.map((o) => o.toLowerCase()) as [string, string, string, string],
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${targetWord.toLowerCase()}.mp3`,
  };
}

function ml(
  id: string,
  targetWord: string,
  template: string,
  missingLetter: string,
  options: [string, string, string]
): MissingLetterQuestion {
  return {
    id,
    targetWord: targetWord.toLowerCase(),
    template: template.toUpperCase(),
    missingLetter: missingLetter.toUpperCase(),
    options: options.map((o) => o.toUpperCase()) as [string, string, string],
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${targetWord.toLowerCase()}.mp3`,
  };
}

export const STAGE9_WORD_PRACTICE: Record<Stage9WordGroupId, Stage9GroupPracticeConfig> = {
  1: {
    groupId: 1,
    wordBank: ['rain', 'tail', 'wait', 'paint', 'snail'],
    listenAndTap: [
      lt('s9-g1-lt1', 'rain', ['rain', 'tail', 'wait', 'paint']),
      lt('s9-g1-lt2', 'tail', ['snail', 'tail', 'rain', 'wait']),
      lt('s9-g1-lt3', 'wait', ['paint', 'wait', 'snail', 'rain']),
      lt('s9-g1-lt4', 'paint', ['tail', 'rain', 'paint', 'snail']),
      lt('s9-g1-lt5', 'snail', ['wait', 'paint', 'tail', 'snail']),
    ],
    missingLetter: [
      ml('s9-g1-ml1', 'rain', 'R_N', 'AI', ['AI', 'EE', 'IGH']),
      ml('s9-g1-ml2', 'tail', 'T_IL', 'AI', ['AI', 'OA', 'IGH']),
      ml('s9-g1-ml3', 'wait', 'W_IT', 'AI', ['AI', 'EE', 'OA']),
      ml('s9-g1-ml4', 'paint', 'P_ NT', 'AI', ['AI', 'EE', 'OA']),
      ml('s9-g1-ml5', 'snail', 'SN_IL', 'AI', ['AI', 'EE', 'OA']),
    ],
  },
  2: {
    groupId: 2,
    wordBank: ['feet', 'see', 'tree', 'green', 'sleep'],
    listenAndTap: [
      lt('s9-g2-lt1', 'feet', ['feet', 'see', 'tree', 'green']),
      lt('s9-g2-lt2', 'see', ['sleep', 'see', 'feet', 'tree']),
      lt('s9-g2-lt3', 'tree', ['green', 'tree', 'sleep', 'feet']),
      lt('s9-g2-lt4', 'green', ['see', 'feet', 'green', 'sleep']),
      lt('s9-g2-lt5', 'sleep', ['tree', 'green', 'see', 'sleep']),
    ],
    missingLetter: [
      ml('s9-g2-ml1', 'feet', 'F_T', 'EE', ['EE', 'AI', 'IGH']),
      ml('s9-g2-ml2', 'see', 'S_', 'EE', ['EE', 'AI', 'UR']),
      ml('s9-g2-ml3', 'tree', 'TR_', 'EE', ['EE', 'IGH', 'OA']),
      ml('s9-g2-ml4', 'green', 'GR_N', 'EE', ['EE', 'IGH', 'UR']),
      ml('s9-g2-ml5', 'sleep', 'SL_P', 'EE', ['EE', 'OA', 'IGH']),
    ],
  },
  3: {
    groupId: 3,
    wordBank: ['high', 'night', 'light', 'right', 'fight'],
    listenAndTap: [
      lt('s9-g3-lt1', 'high', ['high', 'night', 'light', 'right']),
      lt('s9-g3-lt2', 'night', ['fight', 'night', 'high', 'light']),
      lt('s9-g3-lt3', 'light', ['right', 'light', 'fight', 'high']),
      lt('s9-g3-lt4', 'right', ['night', 'high', 'right', 'fight']),
      lt('s9-g3-lt5', 'fight', ['light', 'right', 'night', 'fight']),
    ],
    missingLetter: [
      ml('s9-g3-ml1', 'high', 'H_', 'IGH', ['IGH', 'OA', 'UR']),
      ml('s9-g3-ml2', 'night', 'N_T', 'IGH', ['IGH', 'OA', 'UR']),
      ml('s9-g3-ml3', 'light', 'L_T', 'IGH', ['IGH', 'OA', 'UR']),
      ml('s9-g3-ml4', 'right', 'R_T', 'IGH', ['IGH', 'AI', 'UR']),
      ml('s9-g3-ml5', 'fight', 'F_T', 'IGH', ['IGH', 'OA', 'UR']),
    ],
  },
  4: {
    groupId: 4,
    wordBank: ['boat', 'soap', 'coat', 'road', 'goat'],
    listenAndTap: [
      lt('s9-g4-lt1', 'boat', ['boat', 'soap', 'coat', 'road']),
      lt('s9-g4-lt2', 'soap', ['goat', 'soap', 'boat', 'coat']),
      lt('s9-g4-lt3', 'coat', ['road', 'coat', 'goat', 'boat']),
      lt('s9-g4-lt4', 'road', ['soap', 'boat', 'road', 'goat']),
      lt('s9-g4-lt5', 'goat', ['coat', 'road', 'soap', 'goat']),
    ],
    missingLetter: [
      ml('s9-g4-ml1', 'boat', 'B_T', 'OA', ['OA', 'EAR', 'URE']),
      ml('s9-g4-ml2', 'soap', 'S_P', 'OA', ['OA', 'IGH', 'URE']),
      ml('s9-g4-ml3', 'coat', 'C_T', 'OA', ['OA', 'IGH', 'URE']),
      ml('s9-g4-ml4', 'road', 'R_D', 'OA', ['OA', 'IGH', 'URE']),
      ml('s9-g4-ml5', 'goat', 'G_T', 'OA', ['OA', 'IGH', 'URE']),
    ],
  },
  5: {
    groupId: 5,
    wordBank: ['moon', 'zoo', 'food', 'spoon', 'broom'],
    listenAndTap: [
      lt('s9-g5-lt1', 'moon', ['moon', 'zoo', 'food', 'spoon']),
      lt('s9-g5-lt2', 'zoo', ['broom', 'zoo', 'moon', 'food']),
      lt('s9-g5-lt3', 'food', ['spoon', 'food', 'broom', 'moon']),
      lt('s9-g5-lt4', 'spoon', ['zoo', 'moon', 'spoon', 'broom']),
      lt('s9-g5-lt5', 'broom', ['food', 'spoon', 'zoo', 'broom']),
    ],
    missingLetter: [
      ml('s9-g5-ml1', 'moon', 'M_N', 'OO', ['OO', 'IGH', 'URE']),
      ml('s9-g5-ml2', 'zoo', 'Z_', 'OO', ['OO', 'IGH', 'OA']),
      ml('s9-g5-ml3', 'food', 'F_D', 'OO', ['OO', 'IGH', 'OA']),
      ml('s9-g5-ml4', 'spoon', 'SP_N', 'OO', ['OO', 'IGH', 'OA']),
      ml('s9-g5-ml5', 'broom', 'BR_M', 'OO', ['OO', 'IGH', 'OA']),
    ],
  },
  6: {
    groupId: 6,
    wordBank: ['book', 'look', 'good', 'wood', 'foot'],
    listenAndTap: [
      lt('s9-g6-lt1', 'book', ['book', 'look', 'good', 'wood']),
      lt('s9-g6-lt2', 'look', ['foot', 'look', 'book', 'good']),
      lt('s9-g6-lt3', 'good', ['wood', 'good', 'foot', 'book']),
      lt('s9-g6-lt4', 'wood', ['look', 'book', 'wood', 'foot']),
      lt('s9-g6-lt5', 'foot', ['good', 'wood', 'look', 'foot']),
    ],
    missingLetter: [
      ml('s9-g6-ml1', 'book', 'B_K', 'OO', ['OO', 'AI', 'IGH']),
      ml('s9-g6-ml2', 'look', 'L_K', 'OO', ['OO', 'AI', 'IGH']),
      ml('s9-g6-ml3', 'good', 'G_D', 'OO', ['OO', 'IGH', 'AI']),
      ml('s9-g6-ml4', 'wood', 'W_D', 'OO', ['OO', 'IGH', 'AI']),
      ml('s9-g6-ml5', 'foot', 'F_T', 'OO', ['OO', 'IGH', 'AI']),
    ],
  },
};
