import type { Stage10WordGroupId } from '../../store/AppContext';
import type { Stage2WordEntry } from '../stage2/stage2WordGroups';
import type {
  ListenAndTapQuestion,
  MissingLetterQuestion,
} from '../stage2/stage2WordPracticeConfig';
import type { Stage10UnitId } from './stage10Config';

export interface Stage10WordGroupConfig {
  id: Stage10WordGroupId;
  unitId: Stage10UnitId;
  grapheme: 'AR' | 'OR' | 'UR' | 'ER' | 'OW' | 'OI' | 'EAR' | 'AIR' | 'URE';
  title: string;
  narration: string;
  words: Stage2WordEntry[];
}

export interface Stage10GroupPracticeConfig {
  groupId: Stage10WordGroupId;
  wordBank: string[];
  listenAndTap: ListenAndTapQuestion[];
  missingLetter: MissingLetterQuestion[];
}

export const STAGE10_SPECIAL_WORD_NOTES: Record<string, string> = {
  sure: 'British English note · In modern Southern British English, SURE is commonly pronounced /ʃɔː/, while PURE (/pjʊə/) and CURE (/kjʊə/) retain /ʊə/.',
  water: 'British English note · WATER has /ɔː/ in the first syllable and /ə/ (ER) in the second syllable.',
  ow: 'Unit 10C focus · OW is taught with the diphthong /aʊ/ pronunciation (COW, DOWN, TOWN, BROWN, OWL, NOW, HOW).',
};

const STAGE1_SET = new Set(['s', 'a', 't', 'p', 'i', 'n']);
const MULTI3 = ['ear', 'air', 'ure'];
const MULTI2 = ['ar', 'or', 'ur', 'er', 'ow', 'oi', 'sh', 'ch', 'ng', 'tt', 'se'];

function splitStage10Graphemes(word: string): string[] {
  const clean = word.toLowerCase();
  if (clean === 'letter') return ['l', 'e', 'tt', 'er'];
  if (clean === 'farmer') return ['f', 'ar', 'm', 'er'];
  if (clean === 'finger') return ['f', 'i', 'ng', 'er'];
  if (clean === 'chair') return ['ch', 'air'];
  if (clean === 'shark') return ['sh', 'ar', 'k'];
  if (clean === 'horse') return ['h', 'or', 'se'];
  if (clean === 'nurse') return ['n', 'ur', 'se'];
  if (clean === 'purse') return ['p', 'ur', 'se'];

  const out: string[] = [];
  for (let i = 0; i < clean.length; i++) {
    const tri = clean.slice(i, i + 3);
    if (MULTI3.includes(tri)) {
      out.push(tri);
      i += 2;
      continue;
    }
    const pair = clean.slice(i, i + 2);
    if (MULTI2.includes(pair)) {
      out.push(pair);
      i += 1;
    } else {
      out.push(clean[i]);
    }
  }
  return out;
}

function makeEntry(
  groupId: Stage10WordGroupId,
  word: string,
  narration: string
): Stage2WordEntry {
  const clean = word.toLowerCase();
  const graphemes = splitStage10Graphemes(clean);
  return {
    entryId: `s10-g${groupId}-${clean}`,
    word: clean,
    display: clean.toUpperCase(),
    graphemes,
    stage1Sounds: graphemes.filter((g) => STAGE1_SET.has(g)),
    unintroducedSounds: [],
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${clean}.mp3`,
    narration,
  };
}

export const STAGE10_WORD_GROUPS: Stage10WordGroupConfig[] = [
  {
    id: 1,
    unitId: '10A',
    grapheme: 'AR',
    title: 'Unit 10A · Meet AR',
    narration: 'A and R work together to make /ɑː/.',
    words: [
      makeEntry(1, 'car', 'C – AR. Car!'),
      makeEntry(1, 'farm', 'F – AR – M. Farm!'),
      makeEntry(1, 'park', 'P – AR – K. Park!'),
      makeEntry(1, 'shark', 'SH – AR – K. Shark!'),
      makeEntry(1, 'start', 'S – T – AR – T. Start!'),
    ],
  },
  {
    id: 2,
    unitId: '10A',
    grapheme: 'OR',
    title: 'Unit 10A · Meet OR',
    narration: 'O and R work together to make /ɔː/.',
    words: [
      makeEntry(2, 'fork', 'F – OR – K. Fork!'),
      makeEntry(2, 'corn', 'C – OR – N. Corn!'),
      makeEntry(2, 'storm', 'S – T – OR – M. Storm!'),
      makeEntry(2, 'horse', 'H – OR – SE. Horse!'),
      makeEntry(2, 'sport', 'S – P – OR – T. Sport!'),
    ],
  },
  {
    id: 3,
    unitId: '10B',
    grapheme: 'UR',
    title: 'Unit 10B · Meet UR',
    narration: 'U and R work together to make /ɜː/.',
    words: [
      makeEntry(3, 'turn', 'T – UR – N. Turn!'),
      makeEntry(3, 'burn', 'B – UR – N. Burn!'),
      makeEntry(3, 'hurt', 'H – UR – T. Hurt!'),
      makeEntry(3, 'nurse', 'N – UR – SE. Nurse!'),
      makeEntry(3, 'curl', 'C – UR – L. Curl!'),
      makeEntry(3, 'purse', 'P – UR – SE. Purse!'),
    ],
  },
  {
    id: 4,
    unitId: '10B',
    grapheme: 'ER',
    title: 'Unit 10B · Meet ER',
    narration: 'E and R work together at the end of these words.',
    words: [
      makeEntry(4, 'letter', 'L – E – TT – ER. Letter!'),
      makeEntry(4, 'farmer', 'F – AR – M – ER. Farmer!'),
      makeEntry(4, 'water', 'W – A – T – ER. Water!'),
      makeEntry(4, 'finger', 'F – I – NG – ER. Finger!'),
      makeEntry(4, 'number', 'N – U – M – B – ER. Number!'),
      makeEntry(4, 'sister', 'S – I – S – T – ER. Sister!'),
      makeEntry(4, 'under', 'U – N – D – ER. Under!'),
      makeEntry(4, 'after', 'A – F – T – ER. After!'),
    ],
  },
  {
    id: 5,
    unitId: '10C',
    grapheme: 'OW',
    title: 'Unit 10C · Meet OW',
    narration: 'OW glides smoothly to make /aʊ/ in these words.',
    words: [
      makeEntry(5, 'cow', 'C – OW. Cow!'),
      makeEntry(5, 'down', 'D – OW – N. Down!'),
      makeEntry(5, 'town', 'T – OW – N. Town!'),
      makeEntry(5, 'brown', 'B – R – OW – N. Brown!'),
      makeEntry(5, 'owl', 'OW – L. Owl!'),
      makeEntry(5, 'now', 'N – OW. Now!'),
      makeEntry(5, 'how', 'H – OW. How!'),
    ],
  },
  {
    id: 6,
    unitId: '10C',
    grapheme: 'OI',
    title: 'Unit 10C · Meet OI',
    narration: 'O and I glide together to make /ɔɪ/.',
    words: [
      makeEntry(6, 'coin', 'C – OI – N. Coin!'),
      makeEntry(6, 'boil', 'B – OI – L. Boil!'),
      makeEntry(6, 'soil', 'S – OI – L. Soil!'),
      makeEntry(6, 'oil', 'OI – L. Oil!'),
      makeEntry(6, 'point', 'P – OI – N – T. Point!'),
      makeEntry(6, 'join', 'J – OI – N. Join!'),
    ],
  },
  {
    id: 7,
    unitId: '10D',
    grapheme: 'EAR',
    title: 'Unit 10D · Meet EAR',
    narration: 'E, A, and R work together in EAR words.',
    words: [
      makeEntry(7, 'ear', 'EAR. Ear!'),
      makeEntry(7, 'hear', 'H – EAR. Hear!'),
      makeEntry(7, 'near', 'N – EAR. Near!'),
      makeEntry(7, 'dear', 'D – EAR. Dear!'),
      makeEntry(7, 'year', 'Y – EAR. Year!'),
    ],
  },
  {
    id: 8,
    unitId: '10D',
    grapheme: 'AIR',
    title: 'Unit 10D · Meet AIR',
    narration: 'A, I, and R work together to make /eə/.',
    words: [
      makeEntry(8, 'air', 'AIR. Air!'),
      makeEntry(8, 'hair', 'H – AIR. Hair!'),
      makeEntry(8, 'fair', 'F – AIR. Fair!'),
      makeEntry(8, 'chair', 'CH – AIR. Chair!'),
      makeEntry(8, 'stair', 'S – T – AIR. Stair!'),
    ],
  },
  {
    id: 9,
    unitId: '10E',
    grapheme: 'URE',
    title: 'Unit 10E · Meet URE',
    narration: 'Listen carefully to each URE word: SURE, PURE, and CURE.',
    words: [
      makeEntry(9, 'sure', 'S – URE. Sure!'),
      makeEntry(9, 'pure', 'P – URE. Pure!'),
      makeEntry(9, 'cure', 'C – URE. Cure!'),
    ],
  },
];

export const STAGE10_ALL_WORDS: Stage2WordEntry[] = STAGE10_WORD_GROUPS.flatMap((g) => g.words);

export function getStage10WordGroup(groupId: Stage10WordGroupId): Stage10WordGroupConfig {
  return STAGE10_WORD_GROUPS.find((g) => g.id === groupId) ?? STAGE10_WORD_GROUPS[0];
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

export const STAGE10_WORD_PRACTICE: Record<Stage10WordGroupId, Stage10GroupPracticeConfig> = {
  1: {
    groupId: 1,
    wordBank: ['car', 'farm', 'park', 'shark', 'start'],
    listenAndTap: [
      lt('s10-g1-lt1', 'car', ['car', 'farm', 'park', 'shark']),
      lt('s10-g1-lt2', 'farm', ['start', 'farm', 'car', 'park']),
      lt('s10-g1-lt3', 'park', ['shark', 'park', 'start', 'car']),
      lt('s10-g1-lt4', 'shark', ['farm', 'car', 'shark', 'start']),
      lt('s10-g1-lt5', 'start', ['park', 'shark', 'farm', 'start']),
    ],
    missingLetter: [
      ml('s10-g1-ml1', 'car', 'C_', 'AR', ['AR', 'OI', 'URE']),
      ml('s10-g1-ml2', 'farm', 'F_M', 'AR', ['AR', 'OI', 'URE']),
      ml('s10-g1-ml3', 'park', 'P_K', 'AR', ['AR', 'OI', 'URE']),
      ml('s10-g1-ml4', 'shark', 'SH_K', 'AR', ['AR', 'OI', 'URE']),
      ml('s10-g1-ml5', 'start', 'ST_T', 'AR', ['AR', 'OI', 'URE']),
    ],
  },
  2: {
    groupId: 2,
    wordBank: ['fork', 'corn', 'storm', 'horse', 'sport'],
    listenAndTap: [
      lt('s10-g2-lt1', 'fork', ['fork', 'corn', 'storm', 'horse']),
      lt('s10-g2-lt2', 'corn', ['sport', 'corn', 'fork', 'storm']),
      lt('s10-g2-lt3', 'storm', ['horse', 'storm', 'sport', 'fork']),
      lt('s10-g2-lt4', 'horse', ['corn', 'fork', 'horse', 'sport']),
      lt('s10-g2-lt5', 'sport', ['storm', 'horse', 'corn', 'sport']),
    ],
    missingLetter: [
      ml('s10-g2-ml1', 'fork', 'F_K', 'OR', ['OR', 'OW', 'URE']),
      ml('s10-g2-ml2', 'corn', 'C_N', 'OR', ['OR', 'URE', 'EAR']),
      ml('s10-g2-ml3', 'storm', 'ST_M', 'OR', ['OR', 'OW', 'URE']),
      ml('s10-g2-ml4', 'horse', 'H_SE', 'OR', ['OR', 'OW', 'URE']),
      ml('s10-g2-ml5', 'sport', 'SP_T', 'OR', ['OR', 'OW', 'URE']),
    ],
  },
  3: {
    groupId: 3,
    wordBank: ['turn', 'burn', 'hurt', 'nurse', 'curl'],
    listenAndTap: [
      lt('s10-g3-lt1', 'turn', ['turn', 'burn', 'hurt', 'nurse']),
      lt('s10-g3-lt2', 'burn', ['curl', 'burn', 'turn', 'hurt']),
      lt('s10-g3-lt3', 'hurt', ['nurse', 'hurt', 'curl', 'turn']),
      lt('s10-g3-lt4', 'nurse', ['burn', 'turn', 'nurse', 'curl']),
      lt('s10-g3-lt5', 'curl', ['hurt', 'nurse', 'burn', 'curl']),
    ],
    missingLetter: [
      ml('s10-g3-ml1', 'turn', 'T_N', 'UR', ['UR', 'OI', 'AIR']),
      ml('s10-g3-ml2', 'burn', 'B_N', 'UR', ['UR', 'OI', 'AIR']),
      ml('s10-g3-ml3', 'hurt', 'H_T', 'UR', ['UR', 'OI', 'AIR']),
      ml('s10-g3-ml4', 'nurse', 'N_SE', 'UR', ['UR', 'OI', 'AIR']),
      ml('s10-g3-ml5', 'curl', 'C_L', 'UR', ['UR', 'OI', 'AIR']),
    ],
  },
  4: {
    groupId: 4,
    wordBank: ['letter', 'farmer', 'water', 'finger', 'number'],
    listenAndTap: [
      lt('s10-g4-lt1', 'letter', ['letter', 'farmer', 'water', 'finger']),
      lt('s10-g4-lt2', 'farmer', ['number', 'farmer', 'letter', 'water']),
      lt('s10-g4-lt3', 'water', ['finger', 'water', 'number', 'letter']),
      lt('s10-g4-lt4', 'finger', ['farmer', 'letter', 'finger', 'number']),
      lt('s10-g4-lt5', 'number', ['water', 'finger', 'farmer', 'number']),
    ],
    missingLetter: [
      ml('s10-g4-ml1', 'letter', 'LETT_', 'ER', ['ER', 'OI', 'URE']),
      ml('s10-g4-ml2', 'farmer', 'FARM_', 'ER', ['ER', 'OI', 'URE']),
      ml('s10-g4-ml3', 'water', 'WAT_', 'ER', ['ER', 'OI', 'URE']),
      ml('s10-g4-ml4', 'finger', 'FING_', 'ER', ['ER', 'OI', 'URE']),
      ml('s10-g4-ml5', 'number', 'NUMB_', 'ER', ['ER', 'OI', 'URE']),
    ],
  },
  5: {
    groupId: 5,
    wordBank: ['cow', 'down', 'town', 'brown', 'owl'],
    listenAndTap: [
      lt('s10-g5-lt1', 'cow', ['cow', 'down', 'town', 'brown']),
      lt('s10-g5-lt2', 'down', ['owl', 'down', 'cow', 'town']),
      lt('s10-g5-lt3', 'town', ['brown', 'town', 'owl', 'cow']),
      lt('s10-g5-lt4', 'brown', ['down', 'cow', 'brown', 'owl']),
      lt('s10-g5-lt5', 'owl', ['town', 'brown', 'down', 'owl']),
    ],
    missingLetter: [
      ml('s10-g5-ml1', 'cow', 'C_', 'OW', ['OW', 'UR', 'OI']),
      ml('s10-g5-ml2', 'down', 'D_N', 'OW', ['OW', 'UR', 'OI']),
      ml('s10-g5-ml3', 'town', 'T_N', 'OW', ['OW', 'OI', 'URE']),
      ml('s10-g5-ml4', 'brown', 'BR_N', 'OW', ['OW', 'OI', 'URE']),
      ml('s10-g5-ml5', 'owl', '_L', 'OW', ['OW', 'AR', 'UR']),
    ],
  },
  6: {
    groupId: 6,
    wordBank: ['coin', 'boil', 'soil', 'oil', 'point'],
    listenAndTap: [
      lt('s10-g6-lt1', 'coin', ['coin', 'boil', 'soil', 'oil']),
      lt('s10-g6-lt2', 'boil', ['point', 'boil', 'coin', 'soil']),
      lt('s10-g6-lt3', 'soil', ['oil', 'soil', 'point', 'coin']),
      lt('s10-g6-lt4', 'oil', ['boil', 'coin', 'oil', 'point']),
      lt('s10-g6-lt5', 'point', ['soil', 'oil', 'boil', 'point']),
    ],
    missingLetter: [
      ml('s10-g6-ml1', 'coin', 'C_N', 'OI', ['OI', 'UR', 'URE']),
      ml('s10-g6-ml2', 'boil', 'B_L', 'OI', ['OI', 'UR', 'URE']),
      ml('s10-g6-ml3', 'soil', 'S_L', 'OI', ['OI', 'UR', 'URE']),
      ml('s10-g6-ml4', 'oil', '_L', 'OI', ['OI', 'EAR', 'URE']),
      ml('s10-g6-ml5', 'point', 'P_NT', 'OI', ['OI', 'UR', 'URE']),
    ],
  },
  7: {
    groupId: 7,
    wordBank: ['ear', 'hear', 'near', 'dear', 'year'],
    listenAndTap: [
      lt('s10-g7-lt1', 'ear', ['ear', 'hear', 'near', 'dear']),
      lt('s10-g7-lt2', 'hear', ['year', 'hear', 'ear', 'near']),
      lt('s10-g7-lt3', 'near', ['dear', 'near', 'year', 'ear']),
      lt('s10-g7-lt4', 'dear', ['hear', 'ear', 'dear', 'year']),
      lt('s10-g7-lt5', 'year', ['near', 'dear', 'hear', 'year']),
    ],
    missingLetter: [
      ml('s10-g7-ml1', 'ear', '_', 'EAR', ['EAR', 'OW', 'UR']),
      ml('s10-g7-ml2', 'hear', 'H_', 'EAR', ['EAR', 'OI', 'URE']),
      ml('s10-g7-ml3', 'near', 'N_', 'EAR', ['EAR', 'OI', 'URE']),
      ml('s10-g7-ml4', 'dear', 'D_', 'EAR', ['EAR', 'OI', 'URE']),
      ml('s10-g7-ml5', 'year', 'Y_', 'EAR', ['EAR', 'OI', 'URE']),
    ],
  },
  8: {
    groupId: 8,
    wordBank: ['air', 'hair', 'fair', 'chair', 'stair'],
    listenAndTap: [
      lt('s10-g8-lt1', 'air', ['air', 'hair', 'fair', 'chair']),
      lt('s10-g8-lt2', 'hair', ['stair', 'hair', 'air', 'fair']),
      lt('s10-g8-lt3', 'fair', ['chair', 'fair', 'stair', 'air']),
      lt('s10-g8-lt4', 'chair', ['hair', 'air', 'chair', 'stair']),
      lt('s10-g8-lt5', 'stair', ['fair', 'chair', 'hair', 'stair']),
    ],
    missingLetter: [
      ml('s10-g8-ml1', 'air', '_', 'AIR', ['AIR', 'OW', 'UR']),
      ml('s10-g8-ml2', 'hair', 'H_', 'AIR', ['AIR', 'OI', 'URE']),
      ml('s10-g8-ml3', 'fair', 'F_', 'AIR', ['AIR', 'OI', 'URE']),
      ml('s10-g8-ml4', 'chair', 'CH_', 'AIR', ['AIR', 'OI', 'URE']),
      ml('s10-g8-ml5', 'stair', 'ST_', 'AIR', ['AIR', 'OI', 'URE']),
    ],
  },
  9: {
    groupId: 9,
    wordBank: ['sure', 'pure', 'cure'],
    listenAndTap: [
      lt('s10-g9-lt1', 'sure', ['sure', 'pure', 'cure', 'car']),
      lt('s10-g9-lt2', 'pure', ['pure', 'sure', 'cure', 'fork']),
      lt('s10-g9-lt3', 'cure', ['cure', 'pure', 'sure', 'turn']),
      lt('s10-g9-lt4', 'sure', ['sure', 'cure', 'pure', 'coin']),
      lt('s10-g9-lt5', 'pure', ['pure', 'sure', 'cure', 'hair']),
    ],
    missingLetter: [
      ml('s10-g9-ml1', 'sure', 'S_', 'URE', ['URE', 'OI', 'AR']),
      ml('s10-g9-ml2', 'pure', 'P_', 'URE', ['URE', 'OI', 'AR']),
      ml('s10-g9-ml3', 'cure', 'C_', 'URE', ['URE', 'OI', 'AR']),
      ml('s10-g9-ml4', 'sure', 'S_', 'URE', ['URE', 'OI', 'ER']),
      ml('s10-g9-ml5', 'pure', 'P_', 'URE', ['URE', 'OI', 'ER']),
    ],
  },
};
