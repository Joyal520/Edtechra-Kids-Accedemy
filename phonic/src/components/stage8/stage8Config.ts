import type { Stage8PatternId } from '../../store/AppContext';
import type { AlphabetLetterConfig } from '../stage2/stage2Config';
import { COMPLETE_LETTER_TRACING_DATA } from '../tracing/letterTracingData';

export interface Stage8GraphemeConfig extends AlphabetLetterConfig {
  id: Stage8PatternId;
  phonemeSequence: string[];
  voicedAudio?: string;
  voicedExampleWord?: string;
  exampleWord: string;
  narration: string[];
  traceLetters: [
    keyof typeof COMPLETE_LETTER_TRACING_DATA,
    keyof typeof COMPLETE_LETTER_TRACING_DATA,
  ];
}

export const STAGE8_ORDER: Stage8PatternId[] = ['sh', 'ch', 'th', 'ng', 'nk', 'wh'];

export const STAGE8_INTRO_NARRATION = [
  'Welcome to Special Sound Teams!',
  'Sometimes two letters work together to make one sound.',
  'S and H make /ʃ/. C and H make /tʃ/. T and H make two sounds: unvoiced /θ/ and voiced /ð/.',
  'N and G make /ŋ/. N and K make /ŋ/ + /k/. W and H make /w/.',
];

export const STAGE8_GRAPHEME_CONFIGS: Record<Stage8PatternId, Stage8GraphemeConfig> = {
  sh: {
    id: 'sh',
    letter: 'sh',
    upper: 'SH',
    sound: '/ʃ/',
    audio: 'sh',
    phonemeSequence: ['sh'],
    distractors: ['ch', 'th'],
    extraDistractors: ['ng', 'wh'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.s.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.s.upperForm.strokes,
    traceLetters: ['s', 'h'],
    exampleWord: 'SHIP',
    narration: [
      'S and H work together.',
      'They make one /ʃ/ sound.',
      'SH is in SHIP!',
    ],
  },
  ch: {
    id: 'ch',
    letter: 'ch',
    upper: 'CH',
    sound: '/tʃ/',
    audio: 'ch',
    phonemeSequence: ['ch'],
    distractors: ['sh', 'th'],
    extraDistractors: ['ng', 'nk'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.c.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.c.upperForm.strokes,
    traceLetters: ['c', 'h'],
    exampleWord: 'CHIP',
    narration: [
      'C and H work together.',
      'They make one /tʃ/ sound.',
      'CH is in CHIP!',
    ],
  },
  th: {
    id: 'th',
    letter: 'th',
    upper: 'TH',
    sound: '/θ/ or /ð/',
    audio: 'th_unvoiced',
    voicedAudio: 'th_voiced',
    phonemeSequence: ['th_unvoiced'],
    distractors: ['sh', 'ch'],
    extraDistractors: ['wh', 'ng'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.t.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.t.upperForm.strokes,
    traceLetters: ['t', 'h'],
    exampleWord: 'THIN',
    voicedExampleWord: 'THIS',
    narration: [
      'T and H work together to make two sounds:',
      'Unvoiced /θ/ as in THIN, and voiced /ð/ as in THIS.',
    ],
  },
  ng: {
    id: 'ng',
    letter: 'ng',
    upper: 'NG',
    sound: '/ŋ/',
    audio: 'ng',
    phonemeSequence: ['ng'],
    distractors: ['nk', 'sh'],
    extraDistractors: ['ch', 'th'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.n.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.n.upperForm.strokes,
    traceLetters: ['n', 'g'],
    exampleWord: 'RING',
    narration: [
      'N and G work together at the end of words.',
      'They make one smooth /ŋ/ sound without an extra /g/.',
      'NG is in RING!',
    ],
  },
  nk: {
    id: 'nk',
    letter: 'nk',
    upper: 'NK',
    sound: '/ŋ/ + /k/',
    audio: 'ng',
    phonemeSequence: ['ng', 'k'],
    distractors: ['ng', 'ch'],
    extraDistractors: ['sh', 'wh'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.n.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.n.upperForm.strokes,
    traceLetters: ['n', 'k'],
    exampleWord: 'BANK',
    narration: [
      'N and K work together in words like BANK.',
      'You hear /ŋ/ followed by /k/.',
    ],
  },
  wh: {
    id: 'wh',
    letter: 'wh',
    upper: 'WH',
    sound: '/w/',
    audio: 'w',
    phonemeSequence: ['w'],
    distractors: ['sh', 'th'],
    extraDistractors: ['ch', 'ng'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.w.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.w.upperForm.strokes,
    traceLetters: ['w', 'h'],
    exampleWord: 'WHEN',
    narration: [
      'W and H work together at the start of words like WHEN.',
      'In modern British English, WH sounds like /w/.',
    ],
  },
};
