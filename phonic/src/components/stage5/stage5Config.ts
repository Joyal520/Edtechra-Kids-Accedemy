import type { Stage5SoundId } from '../../store/AppContext';
import type { AlphabetLetterConfig } from '../stage2/stage2Config';
import { COMPLETE_LETTER_TRACING_DATA } from '../tracing/letterTracingData';

export interface Stage5GraphemeConfig extends AlphabetLetterConfig {
  id: Stage5SoundId;
  /** Constituent pure phonemes played in sequence (e.g. X -> ['k','s'], QU -> ['k','w']) */
  phonemeSequence: string[];
  narration: string[];
  exampleWord: string;
}

export const STAGE5_ORDER: Stage5SoundId[] = ['j', 'v', 'w', 'y', 'z', 'x', 'qu'];

export const STAGE5_CUMULATIVE_ALPHABET = [
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm',
  'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
] as const;

export const STAGE5_GRAPHEME_CONFIGS: Record<Stage5SoundId, Stage5GraphemeConfig> = {
  j: {
    id: 'j',
    letter: 'j',
    upper: 'J',
    sound: '/dʒ/',
    audio: 'j',
    phonemeSequence: ['j'],
    distractors: ['v', 'z'],
    extraDistractors: ['w', 'y', 'x'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.j.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.j.upperForm.strokes,
    exampleWord: 'JAM',
    narration: [
      'Meet the letter J.',
      'J makes the /dʒ/ sound.',
      'J says /dʒ/, /dʒ/, /dʒ/.',
      'J is for jam!',
    ],
  },
  v: {
    id: 'v',
    letter: 'v',
    upper: 'V',
    sound: '/v/',
    audio: 'v',
    phonemeSequence: ['v'],
    distractors: ['w', 'z'],
    extraDistractors: ['j', 'y', 'f'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.v.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.v.upperForm.strokes,
    exampleWord: 'VAN',
    narration: [
      'Meet the letter V.',
      'V makes the /v/ sound.',
      'V says /v/, /v/, /v/.',
      'V is for van!',
    ],
  },
  w: {
    id: 'w',
    letter: 'w',
    upper: 'W',
    sound: '/w/',
    audio: 'w',
    phonemeSequence: ['w'],
    distractors: ['v', 'y'],
    extraDistractors: ['j', 'z', 'm'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.w.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.w.upperForm.strokes,
    exampleWord: 'WET',
    narration: [
      'Meet the letter W.',
      'W makes the /w/ sound.',
      'W says /w/, /w/, /w/.',
      'W is for wet!',
    ],
  },
  y: {
    id: 'y',
    letter: 'y',
    upper: 'Y',
    sound: '/j/',
    audio: 'y',
    phonemeSequence: ['y'],
    distractors: ['j', 'w'],
    extraDistractors: ['v', 'z', 'u'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.y.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.y.upperForm.strokes,
    exampleWord: 'YES',
    narration: [
      'Meet the letter Y.',
      'Y makes the /j/ sound.',
      'Y says /j/, /j/, /j/.',
      'Y is for yes!',
    ],
  },
  z: {
    id: 'z',
    letter: 'z',
    upper: 'Z',
    sound: '/z/',
    audio: 'z',
    phonemeSequence: ['z'],
    distractors: ['v', 'x'],
    extraDistractors: ['j', 'w', 's'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.z.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.z.upperForm.strokes,
    exampleWord: 'ZIP',
    narration: [
      'Meet the letter Z.',
      'Z makes the /z/ sound.',
      'Z says /z/, /z/, /z/.',
      'Z is for zip!',
    ],
  },
  x: {
    id: 'x',
    letter: 'x',
    upper: 'X',
    sound: '/k/ + /s/',
    audio: 'k',
    phonemeSequence: ['k', 's'],
    distractors: ['z', 'v'],
    extraDistractors: ['j', 'w', 'y'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.x.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.x.upperForm.strokes,
    exampleWord: 'BOX',
    narration: [
      'Meet the letter X.',
      'X can represent two sounds: /k/ and /s/.',
      'Listen carefully to the end of box!',
    ],
  },
  qu: {
    id: 'qu',
    letter: 'qu',
    upper: 'QU',
    sound: '/k/ + /w/',
    audio: 'k',
    phonemeSequence: ['k', 'w'],
    distractors: ['w', 'k'],
    extraDistractors: ['j', 'v', 'z'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.q.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.q.upperForm.strokes,
    exampleWord: 'QUIT',
    narration: [
      'Meet the letters Q and U.',
      'Together, QU represents two sounds: /k/ and /w/.',
      'Listen carefully!',
    ],
  },
};
