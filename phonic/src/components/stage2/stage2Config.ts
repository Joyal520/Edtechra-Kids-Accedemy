import type { Stage2LetterId } from '../../store/AppContext';
import { COMPLETE_LETTER_TRACING_DATA } from '../tracing/letterTracingData';

export interface TracePoint {
  x: number;
  y: number;
}

export interface AlphabetLetterConfig {
  id: string;
  letter: string;
  upper: string;
  sound: string;
  audio: string;
  distractors: string[];
  extraDistractors: string[];
  tracingStrokes: TracePoint[][];
  upperTracingStrokes?: TracePoint[][];
}

export interface Stage2LetterConfig extends AlphabetLetterConfig {
  id: Stage2LetterId;
  narration: string[];
  examples: { word: string; imageUrl: string; audioUrl: string }[];
}

export const STAGE2_ORDER: Stage2LetterId[] = ['m', 'd', 'g', 'o'];

export const STAGE2_CUMULATIVE_SOUNDS = [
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
] as const;

export const STAGE2_LETTER_CONFIGS: Record<Stage2LetterId, Stage2LetterConfig> = {
  m: {
    id: 'm',
    letter: 'm',
    upper: 'M',
    sound: '/m/',
    audio: 'm',
    distractors: ['n', 's'],
    extraDistractors: ['d', 'p', 't'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.m.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.m.upperForm.strokes,
    narration: [
      'Hello, little learner!',
      'Today, we are going to discover a new sound.',
      'This is the letter M.',
      'M makes the sound /m/.',
      'Listen carefully. Can you say /m/?',
    ],
    examples: [
      { word: 'MAN', imageUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/man.png', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/man.mp3' },
      { word: 'MAP', imageUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/map.png', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/map.mp3' },
      { word: 'MAT', imageUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/mat.png', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/mat.mp3' },
    ],
  },
  d: {
    id: 'd',
    letter: 'd',
    upper: 'D',
    sound: '/d/',
    audio: 'd',
    distractors: ['m', 'p'],
    extraDistractors: ['g', 't', 'n'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.d.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.d.upperForm.strokes,
    narration: [
      'Wonderful!',
      "Now let's meet another letter.",
      'This is the letter D.',
      'D makes the sound /d/.',
      'Listen carefully. Can you say /d/?',
    ],
    examples: [
      { word: 'DAD', imageUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/dad.png', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/dad.mp3' },
      { word: 'DOG', imageUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/dog.png', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/dog.mp3' },
      { word: 'DOT', imageUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/dot.png', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/dot.mp3' },
    ],
  },
  g: {
    id: 'g',
    letter: 'g',
    upper: 'G',
    sound: '/g/',
    audio: 'g',
    distractors: ['d', 'o'],
    extraDistractors: ['m', 'a', 's'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.g.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.g.upperForm.strokes,
    narration: [
      'Here comes another sound!',
      'This is the letter G.',
      'G makes the hard sound /g/.',
      'Listen carefully. Can you say /g/?',
    ],
    examples: [
      { word: 'GAP', imageUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/gap.png', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/gap.mp3' },
      { word: 'GAS', imageUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/gas.png', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/gas.mp3' },
      { word: 'GOT', imageUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/got.png', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/got.mp3' },
    ],
  },
  o: {
    id: 'o',
    letter: 'o',
    upper: 'O',
    sound: '/ɒ/',
    audio: 'o',
    distractors: ['a', 'i'],
    extraDistractors: ['g', 'd', 'm'],
    tracingStrokes: COMPLETE_LETTER_TRACING_DATA.o.lowerForm.strokes,
    upperTracingStrokes: COMPLETE_LETTER_TRACING_DATA.o.upperForm.strokes,
    narration: [
      "Let's discover our final new sound.",
      'This is the letter O.',
      'O makes the short sound /ɒ/.',
      'Listen carefully. Can you say /ɒ/?',
    ],
    examples: [
      { word: 'DOG', imageUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/dog.png', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/dog.mp3' },
      { word: 'DOT', imageUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/dot.png', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/dot.mp3' },
      { word: 'MOP', imageUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/mop.png', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/mop.mp3' },
    ],
  },
};
