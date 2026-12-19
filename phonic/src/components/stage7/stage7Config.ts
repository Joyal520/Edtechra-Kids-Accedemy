export type Stage7BlendType = 'initial' | 'final';

export interface Stage7BlendItem {
  id: string;
  blend: string;
  letters: [string, string];
  type: Stage7BlendType;
  exampleWord: string;
  wordLetters: string[];
}

export const STAGE7_INTRO_NARRATION = [
  'Welcome to Blend Builders!',
  'Sometimes two or more consonants come together in a word.',
  'But each consonant keeps its own sound.',
  'S says /s/. T says /t/. When we blend them, we hear /s/ and /t/ together.',
  'Look at STOP: /s/, /t/, /o/, /p/ → STOP!',
];

export const STAGE7_INITIAL_BLENDS: Stage7BlendItem[] = [
  { id: 'init-st', blend: 'ST', letters: ['S', 'T'], type: 'initial', exampleWord: 'STOP', wordLetters: ['S', 'T', 'O', 'P'] },
  { id: 'init-sp', blend: 'SP', letters: ['S', 'P'], type: 'initial', exampleWord: 'SPIN', wordLetters: ['S', 'P', 'I', 'N'] },
  { id: 'init-sn', blend: 'SN', letters: ['S', 'N'], type: 'initial', exampleWord: 'SNAP', wordLetters: ['S', 'N', 'A', 'P'] },
  { id: 'init-sk', blend: 'SK', letters: ['S', 'K'], type: 'initial', exampleWord: 'SKIP', wordLetters: ['S', 'K', 'I', 'P'] },
  { id: 'init-sw', blend: 'SW', letters: ['S', 'W'], type: 'initial', exampleWord: 'SWIM', wordLetters: ['S', 'W', 'I', 'M'] },
  { id: 'init-fr', blend: 'FR', letters: ['F', 'R'], type: 'initial', exampleWord: 'FROG', wordLetters: ['F', 'R', 'O', 'G'] },
  { id: 'init-gr', blend: 'GR', letters: ['G', 'R'], type: 'initial', exampleWord: 'GRIP', wordLetters: ['G', 'R', 'I', 'P'] },
  { id: 'init-dr', blend: 'DR', letters: ['D', 'R'], type: 'initial', exampleWord: 'DRUM', wordLetters: ['D', 'R', 'U', 'M'] },
  { id: 'init-cl', blend: 'CL', letters: ['C', 'L'], type: 'initial', exampleWord: 'CLAP', wordLetters: ['C', 'L', 'A', 'P'] },
  { id: 'init-fl', blend: 'FL', letters: ['F', 'L'], type: 'initial', exampleWord: 'FLAG', wordLetters: ['F', 'L', 'A', 'G'] },
  { id: 'init-pl', blend: 'PL', letters: ['P', 'L'], type: 'initial', exampleWord: 'PLAN', wordLetters: ['P', 'L', 'A', 'N'] },
  { id: 'init-sl', blend: 'SL', letters: ['S', 'L'], type: 'initial', exampleWord: 'SLIP', wordLetters: ['S', 'L', 'I', 'P'] },
  { id: 'init-tr', blend: 'TR', letters: ['T', 'R'], type: 'initial', exampleWord: 'TRIP', wordLetters: ['T', 'R', 'I', 'P'] },
  { id: 'init-cr', blend: 'CR', letters: ['C', 'R'], type: 'initial', exampleWord: 'CRAB', wordLetters: ['C', 'R', 'A', 'B'] },
  { id: 'init-tw', blend: 'TW', letters: ['T', 'W'], type: 'initial', exampleWord: 'TWIN', wordLetters: ['T', 'W', 'I', 'N'] },
  { id: 'init-gl', blend: 'GL', letters: ['G', 'L'], type: 'initial', exampleWord: 'GLAD', wordLetters: ['G', 'L', 'A', 'D'] },
];

export const STAGE7_FINAL_BLENDS: Stage7BlendItem[] = [
  { id: 'fin-nd', blend: 'ND', letters: ['N', 'D'], type: 'final', exampleWord: 'HAND', wordLetters: ['H', 'A', 'N', 'D'] },
  { id: 'fin-lk', blend: 'LK', letters: ['L', 'K'], type: 'final', exampleWord: 'MILK', wordLetters: ['M', 'I', 'L', 'K'] },
  { id: 'fin-nt', blend: 'NT', letters: ['N', 'T'], type: 'final', exampleWord: 'TENT', wordLetters: ['T', 'E', 'N', 'T'] },
  { id: 'fin-mp', blend: 'MP', letters: ['M', 'P'], type: 'final', exampleWord: 'JUMP', wordLetters: ['J', 'U', 'M', 'P'] },
  { id: 'fin-st', blend: 'ST', letters: ['S', 'T'], type: 'final', exampleWord: 'NEST', wordLetters: ['N', 'E', 'S', 'T'] },
  { id: 'fin-lp', blend: 'LP', letters: ['L', 'P'], type: 'final', exampleWord: 'HELP', wordLetters: ['H', 'E', 'L', 'P'] },
  { id: 'fin-ft', blend: 'FT', letters: ['F', 'T'], type: 'final', exampleWord: 'GIFT', wordLetters: ['G', 'I', 'F', 'T'] },
  { id: 'fin-lt', blend: 'LT', letters: ['L', 'T'], type: 'final', exampleWord: 'BELT', wordLetters: ['B', 'E', 'L', 'T'] },
  { id: 'fin-sk', blend: 'SK', letters: ['S', 'K'], type: 'final', exampleWord: 'DESK', wordLetters: ['D', 'E', 'S', 'K'] },
];

export interface Stage7BlendExample {
  word: string;
  letters: string[];
  phonemes: string[];
  structure: 'CCVC' | 'CVCC' | 'CCVCC';
}

export const STAGE7_LEVEL2_EXAMPLES: Stage7BlendExample[] = [
  { word: 'stop', letters: ['S', 'T', 'O', 'P'], phonemes: ['s', 't', 'o', 'p'], structure: 'CCVC' },
  { word: 'frog', letters: ['F', 'R', 'O', 'G'], phonemes: ['f', 'r', 'o', 'g'], structure: 'CCVC' },
  { word: 'hand', letters: ['H', 'A', 'N', 'D'], phonemes: ['h', 'a', 'n', 'd'], structure: 'CVCC' },
  { word: 'plant', letters: ['P', 'L', 'A', 'N', 'T'], phonemes: ['p', 'l', 'a', 'n', 't'], structure: 'CCVCC' },
];

export interface Stage7SuffixExample {
  baseWord: string;
  suffix: '-s' | '-es' | '-ing';
  completeWord: string;
  note?: string;
}

export const STAGE7_SUFFIX_EXAMPLES: Stage7SuffixExample[] = [
  { baseWord: 'CAT', suffix: '-s', completeWord: 'CATS', note: 'Ends with /s/' },
  { baseWord: 'DOG', suffix: '-s', completeWord: 'DOGS', note: 'Written -s, pronounced /z/' },
  { baseWord: 'KICK', suffix: '-s', completeWord: 'KICKS', note: 'Ends with /s/' },
  { baseWord: 'TENT', suffix: '-s', completeWord: 'TENTS', note: 'Ends with /s/' },
  { baseWord: 'JUMP', suffix: '-s', completeWord: 'JUMPS', note: 'Ends with /s/' },
  { baseWord: 'BOX', suffix: '-es', completeWord: 'BOXES', note: 'Adds an extra syllable /ɪz/' },
  { baseWord: 'KISS', suffix: '-es', completeWord: 'KISSES', note: 'Adds an extra syllable /ɪz/' },
  { baseWord: 'JUMP', suffix: '-ing', completeWord: 'JUMPING', note: 'Base word + -ing' },
  { baseWord: 'HELP', suffix: '-ing', completeWord: 'HELPING', note: 'Base word + -ing' },
];
