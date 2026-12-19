import type { Stage8WordGroupId } from '../../store/AppContext';
import type { Stage2WordEntry } from '../stage2/stage2WordGroups';
import type {
  ListenAndTapQuestion,
  MissingLetterQuestion,
} from '../stage2/stage2WordPracticeConfig';

export interface Stage8WordGroupConfig {
  id: Stage8WordGroupId;
  grapheme: 'SH' | 'CH' | 'TH' | 'NG' | 'NK' | 'WH';
  title: string;
  narration: string;
  words: Stage2WordEntry[];
}

export interface Stage8GroupPracticeConfig {
  groupId: Stage8WordGroupId;
  wordBank: string[];
  listenAndTap: ListenAndTapQuestion[];
  missingLetter: MissingLetterQuestion[];
}

export const STAGE8_SPECIAL_WORD_NOTES: Record<string, string> = {
  bath: 'British English note · In Southern British English, "A" in BATH is pronounced /ɑː/ (/bɑːθ/).',
  path: 'British English note · In Southern British English, "A" in PATH is pronounced /ɑː/ (/pɑːθ/).',
  ring: 'NG note · N and G make one smooth /ŋ/ sound with no extra /g/.',
  bank: 'NK note · NK represents two sounds in sequence: /ŋ/ followed by /k/.',
  when: 'British English note · WH is pronounced /w/ in modern British English.',
};

const STAGE1_SET = new Set(['s', 'a', 't', 'p', 'i', 'n']);
const DIGRAPHS = ['sh', 'ch', 'th', 'ng', 'nk', 'wh', 'll'];

function splitStage8Graphemes(word: string): string[] {
  const clean = word.toLowerCase();
  const out: string[] = [];
  for (let i = 0; i < clean.length; i++) {
    const pair = clean.slice(i, i + 2);
    if (DIGRAPHS.includes(pair)) {
      out.push(pair);
      i += 1;
    } else {
      out.push(clean[i]);
    }
  }
  return out;
}

function makeEntry(
  groupId: Stage8WordGroupId,
  word: string,
  narration: string
): Stage2WordEntry {
  const clean = word.toLowerCase();
  const graphemes = splitStage8Graphemes(clean);
  return {
    entryId: `s8-g${groupId}-${clean}`,
    word: clean,
    display: clean.toUpperCase(),
    graphemes,
    stage1Sounds: graphemes.filter((g) => STAGE1_SET.has(g)),
    unintroducedSounds: [],
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${clean}.mp3`,
    narration,
  };
}

export const STAGE8_TH_UNVOICED_WORDS: Stage2WordEntry[] = [
  makeEntry(3, 'thin', 'Unvoiced TH (/θ/): TH – I – N. Thin!'),
  makeEntry(3, 'thick', 'Unvoiced TH (/θ/): TH – I – CK. Thick!'),
  makeEntry(3, 'bath', 'Unvoiced TH (/θ/): B – A – TH. Bath!'),
  makeEntry(3, 'moth', 'Unvoiced TH (/θ/): M – O – TH. Moth!'),
  makeEntry(3, 'path', 'Unvoiced TH (/θ/): P – A – TH. Path!'),
  makeEntry(3, 'with', 'Unvoiced TH (/θ/): W – I – TH. With!'),
];

export const STAGE8_TH_VOICED_WORDS: Stage2WordEntry[] = [
  makeEntry(3, 'this', 'Voiced TH (/ð/): TH – I – S. This!'),
  makeEntry(3, 'that', 'Voiced TH (/ð/): TH – A – T. That!'),
  makeEntry(3, 'them', 'Voiced TH (/ð/): TH – E – M. Them!'),
  makeEntry(3, 'then', 'Voiced TH (/ð/): TH – E – N. Then!'),
];

export const STAGE8_WORD_GROUPS: Stage8WordGroupConfig[] = [
  {
    id: 1,
    grapheme: 'SH',
    title: 'Meet SH',
    narration: 'S and H work together to make one /ʃ/ sound.',
    words: [
      makeEntry(1, 'ship', 'SH – I – P. Ship!'),
      makeEntry(1, 'shop', 'SH – O – P. Shop!'),
      makeEntry(1, 'shed', 'SH – E – D. Shed!'),
      makeEntry(1, 'fish', 'F – I – SH. Fish!'),
      makeEntry(1, 'dish', 'D – I – SH. Dish!'),
      makeEntry(1, 'cash', 'C – A – SH. Cash!'),
      makeEntry(1, 'rush', 'R – U – SH. Rush!'),
      makeEntry(1, 'brush', 'B – R – U – SH. Brush!'),
      makeEntry(1, 'shell', 'SH – E – LL. Shell!'),
    ],
  },
  {
    id: 2,
    grapheme: 'CH',
    title: 'Meet CH',
    narration: 'C and H work together to make one /tʃ/ sound.',
    words: [
      makeEntry(2, 'chip', 'CH – I – P. Chip!'),
      makeEntry(2, 'chin', 'CH – I – N. Chin!'),
      makeEntry(2, 'chat', 'CH – A – T. Chat!'),
      makeEntry(2, 'chop', 'CH – O – P. Chop!'),
      makeEntry(2, 'much', 'M – U – CH. Much!'),
      makeEntry(2, 'such', 'S – U – CH. Such!'),
      makeEntry(2, 'rich', 'R – I – CH. Rich!'),
      makeEntry(2, 'lunch', 'L – U – N – CH. Lunch!'),
      makeEntry(2, 'bench', 'B – E – N – CH. Bench!'),
    ],
  },
  {
    id: 3,
    grapheme: 'TH',
    title: 'Meet TH',
    narration: 'TH makes unvoiced /θ/ (THIN) and voiced /ð/ (THIS).',
    words: [...STAGE8_TH_UNVOICED_WORDS, ...STAGE8_TH_VOICED_WORDS],
  },
  {
    id: 4,
    grapheme: 'NG',
    title: 'Meet NG',
    narration: 'N and G work together at the end to make /ŋ/ with no extra /g/.',
    words: [
      makeEntry(4, 'ring', 'R – I – NG. Ring!'),
      makeEntry(4, 'sing', 'S – I – NG. Sing!'),
      makeEntry(4, 'song', 'S – O – NG. Song!'),
      makeEntry(4, 'long', 'L – O – NG. Long!'),
      makeEntry(4, 'king', 'K – I – NG. King!'),
      makeEntry(4, 'hang', 'H – A – NG. Hang!'),
    ],
  },
  {
    id: 5,
    grapheme: 'NK',
    title: 'Meet NK',
    narration: 'NK represents /ŋ/ followed by /k/.',
    words: [
      makeEntry(5, 'bank', 'B – A – NK (/ŋ/ + /k/). Bank!'),
      makeEntry(5, 'pink', 'P – I – NK (/ŋ/ + /k/). Pink!'),
      makeEntry(5, 'think', 'TH – I – NK (/ŋ/ + /k/). Think!'),
      makeEntry(5, 'sink', 'S – I – NK (/ŋ/ + /k/). Sink!'),
      makeEntry(5, 'trunk', 'T – R – U – NK (/ŋ/ + /k/). Trunk!'),
      makeEntry(5, 'thank', 'TH – A – NK (/ŋ/ + /k/). Thank!'),
      makeEntry(5, 'drink', 'D – R – I – NK (/ŋ/ + /k/). Drink!'),
    ],
  },
  {
    id: 6,
    grapheme: 'WH',
    title: 'Meet WH',
    narration: 'W and H work together and sound like /w/ in modern British English.',
    words: [
      makeEntry(6, 'when', 'WH – E – N. When!'),
      makeEntry(6, 'whip', 'WH – I – P. Whip!'),
      makeEntry(6, 'which', 'WH – I – CH. Which!'),
    ],
  },
];

export const STAGE8_ALL_WORDS: Stage2WordEntry[] = STAGE8_WORD_GROUPS.flatMap((g) => g.words);

export function getStage8WordGroup(groupId: Stage8WordGroupId): Stage8WordGroupConfig {
  return STAGE8_WORD_GROUPS.find((g) => g.id === groupId) ?? STAGE8_WORD_GROUPS[0];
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

export const STAGE8_WORD_PRACTICE: Record<Stage8WordGroupId, Stage8GroupPracticeConfig> = {
  1: {
    groupId: 1,
    wordBank: ['ship', 'shop', 'shed', 'fish', 'dish'],
    listenAndTap: [
      lt('s8-g1-lt1', 'ship', ['ship', 'shop', 'shed', 'fish']),
      lt('s8-g1-lt2', 'shop', ['dish', 'shop', 'ship', 'shed']),
      lt('s8-g1-lt3', 'shed', ['fish', 'shed', 'dish', 'shop']),
      lt('s8-g1-lt4', 'fish', ['shop', 'ship', 'fish', 'dish']),
      lt('s8-g1-lt5', 'dish', ['shed', 'fish', 'shop', 'dish']),
    ],
    missingLetter: [
      ml('s8-g1-ml1', 'ship', '_IP', 'SH', ['SH', 'NG', 'NK']),
      ml('s8-g1-ml2', 'shop', '_OP', 'SH', ['SH', 'NG', 'NK']),
      ml('s8-g1-ml3', 'shed', '_ED', 'SH', ['SH', 'CH', 'NK']),
      ml('s8-g1-ml4', 'fish', 'FI_', 'SH', ['SH', 'CH', 'TH']),
      ml('s8-g1-ml5', 'dish', 'DI_', 'SH', ['SH', 'CH', 'TH']),
    ],
  },
  2: {
    groupId: 2,
    wordBank: ['chip', 'chin', 'chat', 'chop', 'much'],
    listenAndTap: [
      lt('s8-g2-lt1', 'chip', ['chip', 'chin', 'chat', 'chop']),
      lt('s8-g2-lt2', 'chin', ['much', 'chin', 'chip', 'chat']),
      lt('s8-g2-lt3', 'chat', ['chop', 'chat', 'much', 'chin']),
      lt('s8-g2-lt4', 'chop', ['chin', 'chip', 'chop', 'much']),
      lt('s8-g2-lt5', 'much', ['chat', 'much', 'chop', 'chip']),
    ],
    missingLetter: [
      ml('s8-g2-ml1', 'chip', '_IP', 'CH', ['CH', 'NG', 'NK']),
      ml('s8-g2-ml2', 'chin', '_IN', 'CH', ['CH', 'NG', 'NK']),
      ml('s8-g2-ml3', 'chat', '_AT', 'CH', ['CH', 'NG', 'NK']),
      ml('s8-g2-ml4', 'chop', '_OP', 'CH', ['CH', 'NG', 'NK']),
      ml('s8-g2-ml5', 'much', 'MU_', 'CH', ['CH', 'NG', 'NK']),
    ],
  },
  3: {
    groupId: 3,
    wordBank: ['thin', 'thick', 'bath', 'this', 'that'],
    listenAndTap: [
      lt('s8-g3-lt1', 'thin', ['thin', 'thick', 'bath', 'this']),
      lt('s8-g3-lt2', 'thick', ['that', 'thick', 'thin', 'bath']),
      lt('s8-g3-lt3', 'bath', ['this', 'bath', 'that', 'thin']),
      lt('s8-g3-lt4', 'this', ['thick', 'thin', 'this', 'that']),
      lt('s8-g3-lt5', 'that', ['bath', 'this', 'thick', 'that']),
    ],
    missingLetter: [
      ml('s8-g3-ml1', 'thin', '_IN', 'TH', ['TH', 'NG', 'NK']),
      ml('s8-g3-ml2', 'thick', '_ICK', 'TH', ['TH', 'NG', 'NK']),
      ml('s8-g3-ml3', 'bath', 'BA_', 'TH', ['TH', 'WH', 'CH']),
      ml('s8-g3-ml4', 'this', '_IS', 'TH', ['TH', 'NG', 'NK']),
      ml('s8-g3-ml5', 'that', '_AT', 'TH', ['TH', 'NG', 'NK']),
    ],
  },
  4: {
    groupId: 4,
    wordBank: ['ring', 'sing', 'song', 'long', 'king'],
    listenAndTap: [
      lt('s8-g4-lt1', 'ring', ['ring', 'sing', 'song', 'long']),
      lt('s8-g4-lt2', 'sing', ['king', 'sing', 'ring', 'song']),
      lt('s8-g4-lt3', 'song', ['long', 'song', 'king', 'ring']),
      lt('s8-g4-lt4', 'long', ['sing', 'ring', 'long', 'king']),
      lt('s8-g4-lt5', 'king', ['song', 'long', 'sing', 'king']),
    ],
    missingLetter: [
      ml('s8-g4-ml1', 'ring', 'RI_', 'NG', ['NG', 'WH', 'TH']),
      ml('s8-g4-ml2', 'sing', 'SI_', 'NG', ['NG', 'WH', 'TH']),
      ml('s8-g4-ml3', 'song', 'SO_', 'NG', ['NG', 'WH', 'TH']),
      ml('s8-g4-ml4', 'long', 'LO_', 'NG', ['NG', 'WH', 'SH']),
      ml('s8-g4-ml5', 'king', 'KI_', 'NG', ['NG', 'WH', 'TH']),
    ],
  },
  5: {
    groupId: 5,
    wordBank: ['bank', 'pink', 'think', 'sink', 'trunk'],
    listenAndTap: [
      lt('s8-g5-lt1', 'bank', ['bank', 'pink', 'think', 'sink']),
      lt('s8-g5-lt2', 'pink', ['trunk', 'pink', 'bank', 'think']),
      lt('s8-g5-lt3', 'think', ['sink', 'think', 'trunk', 'bank']),
      lt('s8-g5-lt4', 'sink', ['pink', 'bank', 'sink', 'trunk']),
      lt('s8-g5-lt5', 'trunk', ['think', 'sink', 'pink', 'trunk']),
    ],
    missingLetter: [
      ml('s8-g5-ml1', 'bank', 'BA_', 'NK', ['NK', 'WH', 'CH']),
      ml('s8-g5-ml2', 'pink', 'PI_', 'NK', ['NK', 'WH', 'CH']),
      ml('s8-g5-ml3', 'think', 'THI_', 'NK', ['NK', 'WH', 'CH']),
      ml('s8-g5-ml4', 'sink', 'SI_', 'NK', ['NK', 'WH', 'CH']),
      ml('s8-g5-ml5', 'trunk', 'TRU_', 'NK', ['NK', 'WH', 'CH']),
    ],
  },
  6: {
    groupId: 6,
    wordBank: ['when', 'whip', 'which'],
    listenAndTap: [
      lt('s8-g6-lt1', 'when', ['when', 'whip', 'which', 'ship']),
      lt('s8-g6-lt2', 'whip', ['whip', 'when', 'which', 'chip']),
      lt('s8-g6-lt3', 'which', ['which', 'whip', 'when', 'thin']),
      lt('s8-g6-lt4', 'when', ['when', 'which', 'whip', 'ring']),
      lt('s8-g6-lt5', 'whip', ['whip', 'which', 'when', 'bank']),
    ],
    missingLetter: [
      ml('s8-g6-ml1', 'when', '_EN', 'WH', ['WH', 'NG', 'NK']),
      ml('s8-g6-ml2', 'whip', '_IP', 'WH', ['WH', 'NG', 'NK']),
      ml('s8-g6-ml3', 'which', '_ICH', 'WH', ['WH', 'NG', 'NK']),
      ml('s8-g6-ml4', 'when', '_EN', 'WH', ['WH', 'NG', 'NK']),
      ml('s8-g6-ml5', 'whip', '_IP', 'WH', ['WH', 'NG', 'NK']),
    ],
  },
};
