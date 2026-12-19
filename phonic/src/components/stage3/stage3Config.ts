import type { Stage3LetterId } from '../../store/AppContext';
import type { AlphabetLetterConfig } from '../stage2/stage2Config';
import { COMPLETE_LETTER_TRACING_DATA } from '../tracing/letterTracingData';

export interface Stage3LetterConfig extends AlphabetLetterConfig {
  id: Stage3LetterId;
  narration: string[];
  exampleWord: string;
}

export const STAGE3_ORDER: Stage3LetterId[] = ['c', 'k', 'e', 'u'];

export const STAGE3_CUMULATIVE_SOUNDS = [
  's',
  'a',
  't',
  'p',
  'i',
  'n',
  'm',
  'd',
  'g',
  'o',
  'c',
  'k',
  'e',
  'u',
] as const;

export const STAGE3_LETTER_CONFIGS: Record<Stage3LetterId, Stage3LetterConfig> = {
  c: {
    id: 'c',
    letter: 'c',
    upper: 'C',
    sound: '/k/',
    audio: 'k', // C and K share the pure /k/ phoneme recording
    distractors: ['e', 'u'],
    extraDistractors: ['m', 'd', 'g'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.c.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.c.upperForm.strokes,
    exampleWord: 'CAT',
    narration: [
      'Meet the letter C.',
      'C makes the /k/ sound.',
      'C says /k/, /k/, /k/.',
      'C is for cat!',
    ],
  },
  k: {
    id: 'k',
    letter: 'k',
    upper: 'K',
    sound: '/k/',
    audio: 'k',
    distractors: ['e', 'u'],
    extraDistractors: ['g', 'd', 't'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.k.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.k.upperForm.strokes,
    exampleWord: 'KID',
    narration: [
      'Meet the letter K.',
      'K makes the /k/ sound.',
      'K says /k/, /k/, /k/.',
      'K is for kid!',
    ],
  },
  e: {
    id: 'e',
    letter: 'e',
    upper: 'E',
    sound: '/e/',
    audio: 'e',
    distractors: ['c', 'u'],
    extraDistractors: ['a', 'i', 'o'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.e.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.e.upperForm.strokes,
    exampleWord: 'EGG',
    narration: [
      'Meet the letter E.',
      'E makes the /e/ sound.',
      'E says /e/, /e/, /e/.',
      'E is for egg!',
    ],
  },
  u: {
    id: 'u',
    letter: 'u',
    upper: 'U',
    sound: '/ʌ/',
    audio: 'u',
    distractors: ['c', 'e'],
    extraDistractors: ['a', 'o', 'n'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.u.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.u.upperForm.strokes,
    exampleWord: 'CUP',
    narration: [
      'Meet the letter U.',
      'U makes the /ʌ/ sound.',
      'U says /ʌ/, /ʌ/, /ʌ/.',
      'U is in cup!',
    ],
  },
};
