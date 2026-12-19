import type { Stage6VowelId } from '../../store/AppContext';
import type { AlphabetLetterConfig } from '../stage2/stage2Config';
import { COMPLETE_LETTER_TRACING_DATA } from '../tracing/letterTracingData';

export interface Stage6GraphemeConfig extends AlphabetLetterConfig {
  id: Stage6VowelId;
  narration: string[];
  exampleWord: string;
  traceLetters: [
    keyof typeof COMPLETE_LETTER_TRACING_DATA,
    keyof typeof COMPLETE_LETTER_TRACING_DATA,
  ];
}

export const STAGE6_ORDER: Stage6VowelId[] = ['ff', 'll', 'ss', 'zz', 'ck'];

export const STAGE6_INTRO_NARRATION = [
  'Welcome to Double Trouble!',
  'Sometimes two letters work together to make one sound.',
  'FF makes the /f/ sound. LL makes the /l/ sound. SS makes the /s/ sound. ZZ makes the /z/ sound. CK makes the /k/ sound.',
  "Two letters can work together to make one sound. Let's explore!",
];

export const STAGE6_GRAPHEME_CONFIGS: Record<Stage6VowelId, Stage6GraphemeConfig> = {
  ff: {
    id: 'ff',
    letter: 'ff',
    upper: 'FF',
    sound: '/f/',
    audio: 'ff',
    distractors: ['ll', 'ss'],
    extraDistractors: ['zz', 'ck'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.f.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.f.upperForm.strokes,
    traceLetters: ['f', 'f'],
    exampleWord: 'PUFF',
    narration: [
      'Two F letters work together.',
      'FF makes one /f/ sound.',
      'FF is in PUFF!',
    ],
  },
  ll: {
    id: 'll',
    letter: 'll',
    upper: 'LL',
    sound: '/l/',
    audio: 'll',
    distractors: ['ff', 'ss'],
    extraDistractors: ['zz', 'ck'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.l.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.l.upperForm.strokes,
    traceLetters: ['l', 'l'],
    exampleWord: 'BELL',
    narration: [
      'Two L letters work together.',
      'LL makes one /l/ sound.',
      'LL is in BELL!',
    ],
  },
  ss: {
    id: 'ss',
    letter: 'ss',
    upper: 'SS',
    sound: '/s/',
    audio: 'ss',
    distractors: ['ff', 'zz'],
    extraDistractors: ['ll', 'ck'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.s.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.s.upperForm.strokes,
    traceLetters: ['s', 's'],
    exampleWord: 'KISS',
    narration: [
      'Two S letters work together.',
      'SS makes one /s/ sound.',
      'SS is in KISS!',
    ],
  },
  zz: {
    id: 'zz',
    letter: 'zz',
    upper: 'ZZ',
    sound: '/z/',
    audio: 'zz',
    distractors: ['ss', 'll'],
    extraDistractors: ['ff', 'ck'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.z.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.z.upperForm.strokes,
    traceLetters: ['z', 'z'],
    exampleWord: 'BUZZ',
    narration: [
      'Two Z letters work together.',
      'ZZ makes one /z/ sound.',
      'ZZ is in BUZZ!',
    ],
  },
  ck: {
    id: 'ck',
    letter: 'ck',
    upper: 'CK',
    sound: '/k/',
    audio: 'ck',
    distractors: ['ff', 'll'],
    extraDistractors: ['ss', 'zz'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.c.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.c.upperForm.strokes,
    traceLetters: ['c', 'k'],
    exampleWord: 'DUCK',
    narration: [
      'C and K work together.',
      'CK makes one /k/ sound.',
      'CK is in DUCK!',
    ],
  },
};
