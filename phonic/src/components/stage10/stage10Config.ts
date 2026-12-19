import type { AlphabetLetterConfig } from '../stage2/stage2Config';
import { COMPLETE_LETTER_TRACING_DATA } from '../tracing/letterTracingData';

export type Stage10GraphemeId = 'ar' | 'or' | 'ur' | 'er' | 'ow' | 'oi' | 'ear' | 'air' | 'ure';

export type Stage10UnitId = '10A' | '10B' | '10C' | '10D' | '10E';

export interface Stage10UnitMeta {
  id: Stage10UnitId;
  title: string;
  graphemes: Stage10GraphemeId[];
  levels: number[];
}

export const STAGE10_UNITS: Stage10UnitMeta[] = [
  { id: '10A', title: 'R-Controlled Vowels 1', graphemes: ['ar', 'or'], levels: [3, 4, 5, 6] },
  { id: '10B', title: 'R-Controlled Vowels 2', graphemes: ['ur', 'er'], levels: [7, 8, 9, 10] },
  { id: '10C', title: 'Diphthongs', graphemes: ['ow', 'oi'], levels: [11, 12, 13, 14] },
  { id: '10D', title: 'More Vowel Patterns', graphemes: ['ear', 'air'], levels: [15, 16, 17, 18] },
  { id: '10E', title: 'URE and Mixed Revision', graphemes: ['ure'], levels: [19, 20, 21, 22, 23, 24, 25] },
];

export interface Stage10GraphemeConfig extends AlphabetLetterConfig {
  id: Stage10GraphemeId;
  unitId: Stage10UnitId;
  focusLabel: string;
  exampleWord: string;
  narration: string[];
  traceLetters: (keyof typeof COMPLETE_LETTER_TRACING_DATA)[];
}

export const STAGE10_ORDER: Stage10GraphemeId[] = [
  'ar', 'or', 'ur', 'er', 'ow', 'oi', 'ear', 'air', 'ure',
];

export const STAGE10_INTRO_NARRATION = [
  'Welcome to Vowel Teams 2!',
  'Some vowel sounds work with the letter R, while others glide from one sound to another.',
  'Let’s explore AR, OR, UR, ER, OW, OI, EAR, AIR, and URE!',
];

export const STAGE10_GRAPHEME_CONFIGS: Record<Stage10GraphemeId, Stage10GraphemeConfig> = {
  ar: {
    id: 'ar',
    unitId: '10A',
    focusLabel: 'R-Controlled Vowel',
    letter: 'ar',
    upper: 'AR',
    sound: '/ɑː/',
    audio: 'ar',
    distractors: ['or', 'ur'],
    extraDistractors: ['ow', 'oi'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.a.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.a.upperForm.strokes,
    traceLetters: ['a', 'r'],
    exampleWord: 'CAR',
    narration: ['A and R work together to make /ɑː/ as in CAR.'],
  },
  or: {
    id: 'or',
    unitId: '10A',
    focusLabel: 'R-Controlled Vowel',
    letter: 'or',
    upper: 'OR',
    sound: '/ɔː/',
    audio: 'or',
    distractors: ['ar', 'ur'],
    extraDistractors: ['ow', 'oi'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.o.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.o.upperForm.strokes,
    traceLetters: ['o', 'r'],
    exampleWord: 'FORK',
    narration: ['O and R work together to make /ɔː/ as in FORK.'],
  },
  ur: {
    id: 'ur',
    unitId: '10B',
    focusLabel: 'R-Controlled Vowel',
    letter: 'ur',
    upper: 'UR',
    sound: '/ɜː/',
    audio: 'ur',
    distractors: ['ar', 'or'],
    extraDistractors: ['er', 'oi'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.u.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.u.upperForm.strokes,
    traceLetters: ['u', 'r'],
    exampleWord: 'TURN',
    narration: ['U and R work together to make /ɜː/ as in TURN.'],
  },
  er: {
    id: 'er',
    unitId: '10B',
    focusLabel: 'R-Controlled Vowel',
    letter: 'er',
    upper: 'ER',
    sound: '/ə/',
    audio: 'er',
    distractors: ['ar', 'or'],
    extraDistractors: ['ow', 'oi'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.e.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.e.upperForm.strokes,
    traceLetters: ['e', 'r'],
    exampleWord: 'LETTER',
    narration: ['E and R work together at the end of words like LETTER.'],
  },
  ow: {
    id: 'ow',
    unitId: '10C',
    focusLabel: 'Diphthong /aʊ/',
    letter: 'ow',
    upper: 'OW',
    sound: '/aʊ/',
    audio: 'ow',
    distractors: ['oi', 'ar'],
    extraDistractors: ['or', 'ur'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.o.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.o.upperForm.strokes,
    traceLetters: ['o', 'w'],
    exampleWord: 'COW',
    narration: ['O and W glide together to make /aʊ/ as in COW.'],
  },
  oi: {
    id: 'oi',
    unitId: '10C',
    focusLabel: 'Diphthong /ɔɪ/',
    letter: 'oi',
    upper: 'OI',
    sound: '/ɔɪ/',
    audio: 'oi',
    distractors: ['ow', 'ar'],
    extraDistractors: ['ur', 'er'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.o.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.o.upperForm.strokes,
    traceLetters: ['o', 'i'],
    exampleWord: 'COIN',
    narration: ['O and I glide together to make /ɔɪ/ as in COIN.'],
  },
  ear: {
    id: 'ear',
    unitId: '10D',
    focusLabel: 'Vowel Pattern',
    letter: 'ear',
    upper: 'EAR',
    sound: '/ɪə/',
    audio: 'ear',
    distractors: ['air', 'ure'],
    extraDistractors: ['ar', 'oi'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.e.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.e.upperForm.strokes,
    traceLetters: ['e', 'a', 'r'],
    exampleWord: 'EAR',
    narration: ['E, A, and R work together to make /ɪə/ as in EAR.'],
  },
  air: {
    id: 'air',
    unitId: '10D',
    focusLabel: 'Vowel Pattern',
    letter: 'air',
    upper: 'AIR',
    sound: '/eə/',
    audio: 'air',
    distractors: ['ear', 'ure'],
    extraDistractors: ['or', 'oi'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.a.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.a.upperForm.strokes,
    traceLetters: ['a', 'i', 'r'],
    exampleWord: 'HAIR',
    narration: ['A, I, and R work together to make /eə/ as in HAIR.'],
  },
  ure: {
    id: 'ure',
    unitId: '10E',
    focusLabel: 'Vowel Pattern',
    letter: 'ure',
    upper: 'URE',
    sound: '/ʊə/ or /ɔː/',
    audio: 'ure',
    distractors: ['ear', 'air'],
    extraDistractors: ['oi', 'ar'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.u.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.u.upperForm.strokes,
    traceLetters: ['u', 'r', 'e'],
    exampleWord: 'SURE',
    narration: ['U, R, and E work together in SURE, PURE, and CURE.'],
  },
};
