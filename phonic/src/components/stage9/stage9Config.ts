import type { AlphabetLetterConfig } from '../stage2/stage2Config';
import { COMPLETE_LETTER_TRACING_DATA } from '../tracing/letterTracingData';

export type Stage9GraphemeId = 'ai' | 'ee' | 'igh' | 'oa' | 'oo';

export interface Stage9GraphemeConfig extends AlphabetLetterConfig {
  id: Stage9GraphemeId;
  shortAudio?: string;
  shortSound?: string;
  shortExampleWord?: string;
  exampleWord: string;
  narration: string[];
  traceLetters: (keyof typeof COMPLETE_LETTER_TRACING_DATA)[];
}

export const STAGE9_ORDER: Stage9GraphemeId[] = ['ai', 'ee', 'igh', 'oa', 'oo'];

export const STAGE9_INTRO_NARRATION = [
  'Welcome to Vowel Teams!',
  'Sometimes two or more letters work together to make one vowel sound.',
  'AI makes /eɪ/, EE makes /iː/, IGH makes /aɪ/, OA makes /əʊ/, and OO can make two different sounds: Long OO (/uː/) and Short OO (/ʊ/).',
];

export const STAGE9_GRAPHEME_CONFIGS: Record<Stage9GraphemeId, Stage9GraphemeConfig> = {
  ai: {
    id: 'ai',
    letter: 'ai',
    upper: 'AI',
    sound: '/eɪ/',
    audio: 'ai',
    distractors: ['ee', 'oa'],
    extraDistractors: ['igh', 'oo'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.a.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.a.upperForm.strokes,
    traceLetters: ['a', 'i'],
    exampleWord: 'RAIN',
    narration: ['A and I work together to make the long A sound /eɪ/.', 'AI is in RAIN!'],
  },
  ee: {
    id: 'ee',
    letter: 'ee',
    upper: 'EE',
    sound: '/iː/',
    audio: 'ee',
    distractors: ['ai', 'oa'],
    extraDistractors: ['igh', 'oo'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.e.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.e.upperForm.strokes,
    traceLetters: ['e', 'e'],
    exampleWord: 'FEET',
    narration: ['Two E letters work together to make the long E sound /iː/.', 'EE is in FEET!'],
  },
  igh: {
    id: 'igh',
    letter: 'igh',
    upper: 'IGH',
    sound: '/aɪ/',
    audio: 'igh',
    distractors: ['ai', 'oa'],
    extraDistractors: ['ee', 'oo'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.i.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.i.upperForm.strokes,
    traceLetters: ['i', 'g', 'h'],
    exampleWord: 'NIGHT',
    narration: ['I, G and H work together as one team to make the long I sound /aɪ/.', 'IGH is in NIGHT!'],
  },
  oa: {
    id: 'oa',
    letter: 'oa',
    upper: 'OA',
    sound: '/əʊ/',
    audio: 'oa',
    distractors: ['ai', 'ee'],
    extraDistractors: ['igh', 'oo'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.o.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.o.upperForm.strokes,
    traceLetters: ['o', 'a'],
    exampleWord: 'BOAT',
    narration: ['O and A work together to make the long O sound /əʊ/.', 'OA is in BOAT!'],
  },
  oo: {
    id: 'oo',
    letter: 'oo',
    upper: 'OO',
    sound: '/uː/ or /ʊ/',
    audio: 'oo-long',
    shortAudio: 'oo-short',
    shortSound: '/ʊ/',
    shortExampleWord: 'BOOK',
    distractors: ['oa', 'ee'],
    extraDistractors: ['ai', 'igh'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.o.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.o.upperForm.strokes,
    traceLetters: ['o', 'o'],
    exampleWord: 'MOON',
    narration: [
      'OO can make two different vowel sounds:',
      'Long OO (/uː/) as in MOON, and Short OO (/ʊ/) as in BOOK.',
    ],
  },
};
