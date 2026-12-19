import type { Stage7WordGroupId } from '../../store/AppContext';
import type { Stage2WordEntry } from '../stage2/stage2WordGroups';
import type {
  ListenAndTapQuestion,
  MissingLetterQuestion,
} from '../stage2/stage2WordPracticeConfig';

export interface Stage7WordGroupConfig {
  id: Stage7WordGroupId;
  title: string;
  category: 'ccvc' | 'cvcc' | 'ccvcc' | 'suffix_s' | 'suffix_es' | 'suffix_ing';
  narration: string;
  words: Stage2WordEntry[];
}

export interface Stage7GroupPracticeConfig {
  groupId: Stage7WordGroupId;
  wordBank: string[];
  listenAndTap: ListenAndTapQuestion[];
  missingLetter: MissingLetterQuestion[];
}

export const STAGE7_SPECIAL_WORD_NOTES: Record<string, string> = {
  plant: 'British English note · In Southern British English, "A" in PLANT is pronounced /ɑː/ (/plɑːnt/).',
  dogs: 'Suffix -s note · Written -s is pronounced /z/ after voiced /g/ in DOGS.',
  boxes: 'Suffix -es note · Adds an extra syllable /ɪz/ at the end of BOXES.',
  kisses: 'Suffix -es note · Adds an extra syllable /ɪz/ at the end of KISSES.',
};

const STAGE1_SET = new Set(['s', 'a', 't', 'p', 'i', 'n']);

function splitStage7Graphemes(word: string): string[] {
  const clean = word.toLowerCase();
  if (clean === 'kicks') return ['k', 'i', 'ck', 's'];
  if (clean === 'boxes') return ['b', 'o', 'x', 'es'];
  if (clean === 'kisses') return ['k', 'i', 'ss', 'es'];
  if (clean === 'jumping') return ['j', 'u', 'm', 'p', 'ing'];
  if (clean === 'helping') return ['h', 'e', 'l', 'p', 'ing'];
  return clean.split('');
}

function makeEntry(
  groupId: Stage7WordGroupId,
  word: string,
  narration: string
): Stage2WordEntry {
  const clean = word.toLowerCase();
  const graphemes = splitStage7Graphemes(clean);
  return {
    entryId: `s7-g${groupId}-${clean}`,
    word: clean,
    display: clean.toUpperCase(),
    graphemes,
    stage1Sounds: graphemes.filter((g) => STAGE1_SET.has(g)),
    unintroducedSounds: [],
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${clean}.mp3`,
    narration,
  };
}

export const STAGE7_WORD_GROUPS: Stage7WordGroupConfig[] = [
  {
    id: 1,
    title: 'CCVC – Group 1',
    category: 'ccvc',
    narration: 'Two consonants at the beginning! Each consonant keeps its own sound.',
    words: [
      makeEntry(1, 'stop', 'S says /s/. T says /t/. Blend: STOP!'),
      makeEntry(1, 'step', 'S – T – E – P. Step!'),
      makeEntry(1, 'spin', 'S – P – I – N. Spin!'),
      makeEntry(1, 'snap', 'S – N – A – P. Snap!'),
      makeEntry(1, 'skip', 'S – K – I – P. Skip!'),
      makeEntry(1, 'swim', 'S – W – I – M. Swim!'),
    ],
  },
  {
    id: 2,
    title: 'CCVC – Group 2',
    category: 'ccvc',
    narration: 'Listen to both starting consonants and blend them smoothly.',
    words: [
      makeEntry(2, 'frog', 'F says /f/. R says /r/. Blend: FROG!'),
      makeEntry(2, 'grip', 'G – R – I – P. Grip!'),
      makeEntry(2, 'drum', 'D – R – U – M. Drum!'),
      makeEntry(2, 'clap', 'C – L – A – P. Clap!'),
      makeEntry(2, 'flag', 'F – L – A – G. Flag!'),
      makeEntry(2, 'plan', 'P – L – A – N. Plan!'),
    ],
  },
  {
    id: 3,
    title: 'CCVC – Group 3',
    category: 'ccvc',
    narration: 'Listen carefully to the first two sounds. They are different sounds.',
    words: [
      makeEntry(3, 'slip', 'S – L – I – P. Slip!'),
      makeEntry(3, 'trip', 'T – R – I – P. Trip!'),
      makeEntry(3, 'crab', 'C – R – A – B. Crab!'),
      makeEntry(3, 'twin', 'T – W – I – N. Twin!'),
      makeEntry(3, 'glad', 'G – L – A – D. Glad!'),
    ],
  },
  {
    id: 4,
    title: 'CVCC – Group 1',
    category: 'cvcc',
    narration: 'Two consonants at the end! Both final consonants keep their own sounds.',
    words: [
      makeEntry(4, 'hand', 'H – A – N – D. Hand!'),
      makeEntry(4, 'milk', 'M – I – L – K. Milk!'),
      makeEntry(4, 'tent', 'T – E – N – T. Tent!'),
      makeEntry(4, 'jump', 'J – U – M – P. Jump!'),
      makeEntry(4, 'nest', 'N – E – S – T. Nest!'),
      makeEntry(4, 'lamp', 'L – A – M – P. Lamp!'),
    ],
  },
  {
    id: 5,
    title: 'CVCC – Group 2',
    category: 'cvcc',
    narration: 'Hear both final consonant sounds separately, then blend!',
    words: [
      makeEntry(5, 'belt', 'B – E – L – T. Belt!'),
      makeEntry(5, 'gift', 'G – I – F – T. Gift!'),
      makeEntry(5, 'help', 'H – E – L – P. Help!'),
      makeEntry(5, 'sand', 'S – A – N – D. Sand!'),
      makeEntry(5, 'desk', 'D – E – S – K. Desk!'),
      makeEntry(5, 'tusk', 'T – U – S – K. Tusk!'),
    ],
  },
  {
    id: 6,
    title: 'CCVCC – Group 1',
    category: 'ccvcc',
    narration: 'Two consonants at the start and two consonants at the end!',
    words: [
      makeEntry(6, 'plant', 'P – L – A – N – T. Plant!'),
      makeEntry(6, 'stamp', 'S – T – A – M – P. Stamp!'),
      makeEntry(6, 'blend', 'B – L – E – N – D. Blend!'),
      makeEntry(6, 'crisp', 'C – R – I – S – P. Crisp!'),
      makeEntry(6, 'trust', 'T – R – U – S – T. Trust!'),
    ],
  },
  {
    id: 7,
    title: 'CCVCC – Group 2',
    category: 'ccvcc',
    narration: 'Hear all five sounds individually, then blend smoothly!',
    words: [
      makeEntry(7, 'stand', 'S – T – A – N – D. Stand!'),
      makeEntry(7, 'clamp', 'C – L – A – M – P. Clamp!'),
      makeEntry(7, 'frost', 'F – R – O – S – T. Frost!'),
      makeEntry(7, 'grunt', 'G – R – U – N – T. Grunt!'),
    ],
  },
  {
    id: 8,
    title: 'Suffix -s',
    category: 'suffix_s',
    narration: 'Add -s to the end of a base word!',
    words: [
      makeEntry(8, 'cats', 'CAT + S = CATS!'),
      makeEntry(8, 'dogs', 'DOG + S = DOGS!'),
      makeEntry(8, 'kicks', 'KICK + S = KICKS!'),
      makeEntry(8, 'tents', 'TENT + S = TENTS!'),
      makeEntry(8, 'jumps', 'JUMP + S = JUMPS!'),
    ],
  },
  {
    id: 9,
    title: 'Suffix -es',
    category: 'suffix_es',
    narration: 'Add -es to the end of a base word!',
    words: [
      makeEntry(9, 'boxes', 'BOX + ES = BOXES!'),
      makeEntry(9, 'kisses', 'KISS + ES = KISSES!'),
    ],
  },
  {
    id: 10,
    title: 'Suffix -ing',
    category: 'suffix_ing',
    narration: 'Add -ing to the end of a base word!',
    words: [
      makeEntry(10, 'jumping', 'JUMP + ING = JUMPING!'),
      makeEntry(10, 'helping', 'HELP + ING = HELPING!'),
    ],
  },
];

export const STAGE7_ALL_WORDS: Stage2WordEntry[] = STAGE7_WORD_GROUPS.flatMap((g) => g.words);

export function getStage7WordGroup(groupId: Stage7WordGroupId): Stage7WordGroupConfig {
  return STAGE7_WORD_GROUPS.find((g) => g.id === groupId) ?? STAGE7_WORD_GROUPS[0];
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

export const STAGE7_WORD_PRACTICE: Record<Stage7WordGroupId, Stage7GroupPracticeConfig> = {
  1: {
    groupId: 1,
    wordBank: ['stop', 'step', 'spin', 'snap', 'skip', 'swim'],
    listenAndTap: [
      lt('s7-g1-lt1', 'stop', ['stop', 'step', 'spin', 'snap']),
      lt('s7-g1-lt2', 'step', ['step', 'skip', 'stop', 'swim']),
      lt('s7-g1-lt3', 'spin', ['snap', 'spin', 'swim', 'stop']),
      lt('s7-g1-lt4', 'snap', ['skip', 'stop', 'snap', 'step']),
      lt('s7-g1-lt5', 'skip', ['swim', 'step', 'spin', 'skip']),
    ],
    missingLetter: [
      ml('s7-g1-ml1', 'stop', '_TOP', 'S', ['S', 'P', 'G']),
      ml('s7-g1-ml2', 'step', 'S_EP', 'T', ['T', 'K', 'M']),
      ml('s7-g1-ml3', 'spin', 'SP_N', 'I', ['I', 'E', 'O']),
      ml('s7-g1-ml4', 'snap', '_NAP', 'S', ['S', 'T', 'P']),
      ml('s7-g1-ml5', 'skip', 'SK_P', 'I', ['I', 'E', 'A']),
    ],
  },
  2: {
    groupId: 2,
    wordBank: ['frog', 'grip', 'drum', 'clap', 'flag', 'plan'],
    listenAndTap: [
      lt('s7-g2-lt1', 'frog', ['frog', 'grip', 'drum', 'clap']),
      lt('s7-g2-lt2', 'grip', ['flag', 'grip', 'plan', 'frog']),
      lt('s7-g2-lt3', 'drum', ['clap', 'frog', 'drum', 'flag']),
      lt('s7-g2-lt4', 'clap', ['plan', 'clap', 'grip', 'drum']),
      lt('s7-g2-lt5', 'flag', ['frog', 'drum', 'plan', 'flag']),
    ],
    missingLetter: [
      ml('s7-g2-ml1', 'frog', '_ROG', 'F', ['F', 'P', 'B']),
      ml('s7-g2-ml2', 'grip', 'G_IP', 'R', ['R', 'M', 'N']),
      ml('s7-g2-ml3', 'drum', 'DR_M', 'U', ['U', 'I', 'O']),
      ml('s7-g2-ml4', 'clap', '_LAP', 'C', ['C', 'P', 'T']),
      ml('s7-g2-ml5', 'flag', 'FL_G', 'A', ['A', 'I', 'U']),
    ],
  },
  3: {
    groupId: 3,
    wordBank: ['slip', 'trip', 'crab', 'twin', 'glad'],
    listenAndTap: [
      lt('s7-g3-lt1', 'slip', ['slip', 'trip', 'crab', 'twin']),
      lt('s7-g3-lt2', 'trip', ['glad', 'trip', 'slip', 'crab']),
      lt('s7-g3-lt3', 'crab', ['twin', 'crab', 'glad', 'slip']),
      lt('s7-g3-lt4', 'twin', ['trip', 'slip', 'twin', 'glad']),
      lt('s7-g3-lt5', 'glad', ['crab', 'twin', 'trip', 'glad']),
    ],
    missingLetter: [
      ml('s7-g3-ml1', 'slip', 'S_IP', 'L', ['L', 'R', 'D']),
      ml('s7-g3-ml2', 'trip', 'T_IP', 'R', ['R', 'M', 'N']),
      ml('s7-g3-ml3', 'crab', '_RAB', 'C', ['C', 'P', 'S']),
      ml('s7-g3-ml4', 'twin', 'TW_N', 'I', ['I', 'E', 'O']),
      ml('s7-g3-ml5', 'glad', 'G_AD', 'L', ['L', 'M', 'N']),
    ],
  },
  4: {
    groupId: 4,
    wordBank: ['hand', 'milk', 'tent', 'jump', 'nest', 'lamp'],
    listenAndTap: [
      lt('s7-g4-lt1', 'hand', ['hand', 'milk', 'tent', 'jump']),
      lt('s7-g4-lt2', 'milk', ['nest', 'milk', 'lamp', 'hand']),
      lt('s7-g4-lt3', 'tent', ['jump', 'hand', 'tent', 'nest']),
      lt('s7-g4-lt4', 'jump', ['lamp', 'jump', 'milk', 'tent']),
      lt('s7-g4-lt5', 'nest', ['hand', 'tent', 'lamp', 'nest']),
    ],
    missingLetter: [
      ml('s7-g4-ml1', 'hand', 'HA_D', 'N', ['N', 'M', 'P']),
      ml('s7-g4-ml2', 'milk', 'MI_K', 'L', ['L', 'D', 'B']),
      ml('s7-g4-ml3', 'tent', 'TE_T', 'N', ['N', 'M', 'P']),
      ml('s7-g4-ml4', 'jump', 'JU_P', 'M', ['M', 'N', 'D']),
      ml('s7-g4-ml5', 'nest', 'NE_T', 'S', ['S', 'P', 'G']),
    ],
  },
  5: {
    groupId: 5,
    wordBank: ['belt', 'gift', 'help', 'sand', 'desk', 'tusk'],
    listenAndTap: [
      lt('s7-g5-lt1', 'belt', ['belt', 'gift', 'help', 'sand']),
      lt('s7-g5-lt2', 'gift', ['desk', 'gift', 'tusk', 'belt']),
      lt('s7-g5-lt3', 'help', ['sand', 'belt', 'help', 'desk']),
      lt('s7-g5-lt4', 'sand', ['tusk', 'sand', 'gift', 'help']),
      lt('s7-g5-lt5', 'desk', ['belt', 'help', 'tusk', 'desk']),
    ],
    missingLetter: [
      ml('s7-g5-ml1', 'belt', 'BE_T', 'L', ['L', 'M', 'G']),
      ml('s7-g5-ml2', 'gift', 'GI_T', 'F', ['F', 'D', 'B']),
      ml('s7-g5-ml3', 'help', 'HE_P', 'L', ['L', 'N', 'D']),
      ml('s7-g5-ml4', 'sand', 'SA_D', 'N', ['N', 'M', 'T']),
      ml('s7-g5-ml5', 'desk', 'DE_K', 'S', ['S', 'M', 'N']),
    ],
  },
  6: {
    groupId: 6,
    wordBank: ['plant', 'stamp', 'blend', 'crisp', 'trust'],
    listenAndTap: [
      lt('s7-g6-lt1', 'plant', ['plant', 'stamp', 'blend', 'crisp']),
      lt('s7-g6-lt2', 'stamp', ['trust', 'stamp', 'plant', 'blend']),
      lt('s7-g6-lt3', 'blend', ['crisp', 'blend', 'trust', 'plant']),
      lt('s7-g6-lt4', 'crisp', ['stamp', 'plant', 'crisp', 'trust']),
      lt('s7-g6-lt5', 'trust', ['blend', 'crisp', 'stamp', 'trust']),
    ],
    missingLetter: [
      ml('s7-g6-ml1', 'plant', 'P_ANT', 'L', ['L', 'M', 'N']),
      ml('s7-g6-ml2', 'stamp', 'STA_P', 'M', ['M', 'N', 'D']),
      ml('s7-g6-ml3', 'blend', 'BLE_D', 'N', ['N', 'P', 'T']),
      ml('s7-g6-ml4', 'crisp', 'CRI_P', 'S', ['S', 'N', 'M']),
      ml('s7-g6-ml5', 'trust', 'TRU_T', 'S', ['S', 'M', 'N']),
    ],
  },
  7: {
    groupId: 7,
    wordBank: ['stand', 'clamp', 'frost', 'grunt'],
    listenAndTap: [
      lt('s7-g7-lt1', 'stand', ['stand', 'clamp', 'frost', 'grunt']),
      lt('s7-g7-lt2', 'clamp', ['grunt', 'clamp', 'stand', 'frost']),
      lt('s7-g7-lt3', 'frost', ['stand', 'frost', 'grunt', 'clamp']),
      lt('s7-g7-lt4', 'grunt', ['clamp', 'stand', 'frost', 'grunt']),
      lt('s7-g7-lt5', 'stand', ['frost', 'grunt', 'stand', 'clamp']),
    ],
    missingLetter: [
      ml('s7-g7-ml1', 'stand', 'STA_D', 'N', ['N', 'M', 'P']),
      ml('s7-g7-ml2', 'clamp', 'CLA_P', 'M', ['M', 'N', 'D']),
      ml('s7-g7-ml3', 'frost', 'FRO_T', 'S', ['S', 'M', 'P']),
      ml('s7-g7-ml4', 'grunt', 'GRU_T', 'N', ['N', 'M', 'P']),
      ml('s7-g7-ml5', 'stand', '_TAND', 'S', ['S', 'P', 'M']),
    ],
  },
  8: {
    groupId: 8,
    wordBank: ['cats', 'dogs', 'kicks', 'tents', 'jumps'],
    listenAndTap: [
      lt('s7-g8-lt1', 'cats', ['cats', 'dogs', 'kicks', 'tents']),
      lt('s7-g8-lt2', 'dogs', ['jumps', 'dogs', 'cats', 'kicks']),
      lt('s7-g8-lt3', 'kicks', ['tents', 'kicks', 'jumps', 'dogs']),
      lt('s7-g8-lt4', 'tents', ['cats', 'jumps', 'tents', 'kicks']),
      lt('s7-g8-lt5', 'jumps', ['dogs', 'tents', 'cats', 'jumps']),
    ],
    missingLetter: [
      ml('s7-g8-ml1', 'cats', 'CAT_', 'S', ['S', 'ES', 'ING']),
      ml('s7-g8-ml2', 'dogs', 'DOG_', 'S', ['S', 'ES', 'ING']),
      ml('s7-g8-ml3', 'kicks', 'KICK_', 'S', ['S', 'ES', 'ING']),
      ml('s7-g8-ml4', 'tents', 'TENT_', 'S', ['S', 'ES', 'ING']),
      ml('s7-g8-ml5', 'jumps', 'JUMP_', 'S', ['S', 'ES', 'ING']),
    ],
  },
  9: {
    groupId: 9,
    wordBank: ['boxes', 'kisses'],
    listenAndTap: [
      lt('s7-g9-lt1', 'boxes', ['boxes', 'kisses', 'cats', 'dogs']),
      lt('s7-g9-lt2', 'kisses', ['kisses', 'boxes', 'tents', 'jumps']),
      lt('s7-g9-lt3', 'boxes', ['kicks', 'boxes', 'kisses', 'cats']),
      lt('s7-g9-lt4', 'kisses', ['dogs', 'kisses', 'boxes', 'kicks']),
      lt('s7-g9-lt5', 'boxes', ['boxes', 'tents', 'kisses', 'jumps']),
    ],
    missingLetter: [
      ml('s7-g9-ml1', 'boxes', 'BOX_', 'ES', ['ES', 'S', 'ING']),
      ml('s7-g9-ml2', 'kisses', 'KISS_', 'ES', ['ES', 'S', 'ING']),
      ml('s7-g9-ml3', 'boxes', 'BOX_', 'ES', ['ES', 'S', 'ING']),
      ml('s7-g9-ml4', 'kisses', 'KISS_', 'ES', ['ES', 'S', 'ING']),
      ml('s7-g9-ml5', 'boxes', 'BOX_', 'ES', ['ES', 'S', 'ING']),
    ],
  },
  10: {
    groupId: 10,
    wordBank: ['jumping', 'helping'],
    listenAndTap: [
      lt('s7-g10-lt1', 'jumping', ['jumping', 'helping', 'jumps', 'cats']),
      lt('s7-g10-lt2', 'helping', ['helping', 'jumping', 'boxes', 'kisses']),
      lt('s7-g10-lt3', 'jumping', ['dogs', 'jumping', 'helping', 'tents']),
      lt('s7-g10-lt4', 'helping', ['kicks', 'helping', 'jumping', 'jumps']),
      lt('s7-g10-lt5', 'jumping', ['jumping', 'boxes', 'helping', 'cats']),
    ],
    missingLetter: [
      ml('s7-g10-ml1', 'jumping', 'JUMP_', 'ING', ['ING', 'S', 'ES']),
      ml('s7-g10-ml2', 'helping', 'HELP_', 'ING', ['ING', 'S', 'ES']),
      ml('s7-g10-ml3', 'jumping', 'JUMP_', 'ING', ['ING', 'S', 'ES']),
      ml('s7-g10-ml4', 'helping', 'HELP_', 'ING', ['ING', 'S', 'ES']),
      ml('s7-g10-ml5', 'jumping', 'JUMP_', 'ING', ['ING', 'S', 'ES']),
    ],
  },
};
