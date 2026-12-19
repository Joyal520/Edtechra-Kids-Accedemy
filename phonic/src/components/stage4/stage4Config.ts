import type { Stage4SoundId } from '../../store/AppContext';
import type { AlphabetLetterConfig } from '../stage2/stage2Config';
import { COMPLETE_LETTER_TRACING_DATA } from '../tracing/letterTracingData';

export interface Stage4SoundConfig extends AlphabetLetterConfig {
  id: Stage4SoundId;
  narration: string[];
  exampleWord: string;
}

export const STAGE4_ORDER: Stage4SoundId[] = ['r', 'h', 'b', 'f', 'l'];

export const STAGE4_CUMULATIVE_SOUNDS = [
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
  'r',
  'h',
  'b',
  'f',
  'l',
] as const;

export const STAGE4_SOUND_CONFIGS: Record<Stage4SoundId, Stage4SoundConfig> = {
  r: {
    id: 'r',
    letter: 'r',
    upper: 'R',
    sound: '/r/',
    audio: 'r',
    distractors: ['h', 'l'],
    extraDistractors: ['b', 'f', 'm'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.r.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.r.upperForm.strokes,
    exampleWord: 'RAT',
    narration: [
      'Meet the letter R.',
      'R makes the /r/ sound.',
      'R says /r/, /r/, /r/.',
      'R is for rat!',
    ],
  },
  h: {
    id: 'h',
    letter: 'h',
    upper: 'H',
    sound: '/h/',
    audio: 'h',
    distractors: ['b', 'f'],
    extraDistractors: ['r', 'l', 'n'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.h.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.h.upperForm.strokes,
    exampleWord: 'HAT',
    narration: [
      'Meet the letter H.',
      'H makes the /h/ sound.',
      'H says /h/, /h/, /h/.',
      'H is for hat!',
    ],
  },
  b: {
    id: 'b',
    letter: 'b',
    upper: 'B',
    sound: '/b/',
    audio: 'b',
    distractors: ['d', 'p'],
    extraDistractors: ['h', 'f', 'l'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.b.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.b.upperForm.strokes,
    exampleWord: 'BAT',
    narration: [
      'Meet the letter B.',
      'B makes the /b/ sound.',
      'B says /b/, /b/, /b/.',
      'B is for bat!',
    ],
  },
  f: {
    id: 'f',
    letter: 'f',
    upper: 'F',
    sound: '/f/',
    audio: 'f',
    distractors: ['h', 'l'],
    extraDistractors: ['r', 'b', 's'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.f.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.f.upperForm.strokes,
    exampleWord: 'FAN',
    narration: [
      'Meet the letter F.',
      'F makes the /f/ sound.',
      'F says /f/, /f/, /f/.',
      'F is for fan!',
    ],
  },
  l: {
    id: 'l',
    letter: 'l',
    upper: 'L',
    sound: '/l/',
    audio: 'l',
    distractors: ['r', 'f'],
    extraDistractors: ['h', 'b', 't'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.l.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.l.upperForm.strokes,
    exampleWord: 'LEG',
    narration: [
      'Meet the letter L.',
      'L makes the /l/ sound.',
      'L says /l/, /l/, /l/.',
      'L is for leg!',
    ],
  },
};
