import type { WordConnectLevelId } from '../../store/AppContext';

export interface WordConnectLevelConfig {
  id: WordConnectLevelId;
  title: string;
  subtitle: string;
  words: string[];
  letters: string[];
  clues: Record<string, number[]>;
}

function uniqueLettersForWords(words: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const w of words) {
    for (const ch of w.toUpperCase()) {
      if (!seen.has(ch)) {
        seen.add(ch);
        out.push(ch);
      }
    }
  }
  return out;
}

export const WORD_CONNECT_LEVELS: WordConnectLevelConfig[] = [
  {
    id: 1,
    title: 'Level 1',
    subtitle: 'SATPIN',
    words: ['PIN', 'SAT', 'TAP', 'SIT', 'PAN'],
    letters: uniqueLettersForWords(['PIN', 'SAT', 'TAP', 'SIT', 'PAN']),
    clues: {
      PIN: [0],      // P _ _
      SAT: [1],      // _ A _
      TAP: [2],      // _ _ P
      SIT: [0],      // S _ _
      PAN: [1, 2],   // _ A N
    },
  },
  {
    id: 2,
    title: 'Level 2',
    subtitle: 'Basic CVC',
    words: ['CAT', 'HEN', 'DOG', 'SUN', 'BED'],
    letters: uniqueLettersForWords(['CAT', 'HEN', 'DOG', 'SUN', 'BED']),
    clues: {
      CAT: [0, 2],   // C _ T
      HEN: [1],      // _ E _
      DOG: [0],      // D _ _
      SUN: [2],      // _ _ N
      BED: [0, 2],   // B _ D
    },
  },
  {
    id: 3,
    title: 'Level 3',
    subtitle: 'Growing Words',
    words: ['FISH', 'LAMP', 'HAND', 'FROG', 'FLAG'],
    letters: uniqueLettersForWords(['FISH', 'LAMP', 'HAND', 'FROG', 'FLAG']),
    clues: {
      FISH: [0, 3],  // F _ _ H
      LAMP: [1, 3],  // _ A _ P
      HAND: [0, 2],  // H _ N _
      FROG: [0, 1],  // F R _ _
      FLAG: [2, 3],  // _ _ A G
    },
  },
  {
    id: 4,
    title: 'Level 4',
    subtitle: 'Sound Teams',
    words: ['SHIP', 'CHAT', 'RAIN', 'BOAT', 'COIN'],
    letters: uniqueLettersForWords(['SHIP', 'CHAT', 'RAIN', 'BOAT', 'COIN']),
    clues: {
      SHIP: [0, 2],  // S _ I _
      CHAT: [1, 3],  // _ H _ T
      RAIN: [0, 3],  // R _ _ N
      BOAT: [1, 2],  // _ O A _
      COIN: [0, 2],  // C _ I _
    },
  },
  {
    id: 5,
    title: 'Level 5',
    subtitle: 'Magic E',
    words: ['CAKE', 'BIKE', 'HOME', 'CUBE', 'TAPE'],
    letters: uniqueLettersForWords(['CAKE', 'BIKE', 'HOME', 'CUBE', 'TAPE']),
    clues: {
      CAKE: [0, 1, 3], // C A _ E
      BIKE: [0, 3],    // B _ _ E
      HOME: [1, 3],    // _ O _ E
      CUBE: [0, 2],    // C _ B _
      TAPE: [0, 1, 3], // T A _ E
    },
  },
];

export const WORD_CONNECT_AUDIO: Record<string, string> = {
  PIN: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/stage2-words/pin.mp3',
  SAT: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/stage2-words/sat.mp3',
  TAP: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/stage2-words/tap.mp3',
  SIT: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-5/poems/words/sit.mp3',
  PAN: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/stage2-words/pan.mp3',
  CAT: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-5/poems/words/cat.mp3',
  HEN: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/stage2-words/hen.mp3',
  DOG: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/dog.mp3',
  SUN: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sun.mp3',
  BED: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bed.mp3',
  FISH: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-5/poems/words/fish.mp3',
  LAMP: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/word-connect/lamp.mp3',
  HAND: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/word-connect/hand.mp3',
  FROG: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/word-connect/frog.mp3',
  FLAG: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/audio/group-5/flag.mp3',
  SHIP: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-5/poems/words/ship.mp3',
  CHAT: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-5/words/chat.mp3',
  RAIN: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/rain.mp3',
  BOAT: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/boat.mp3',
  COIN: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/coin.mp3',
  CAKE: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-8/words/cake.mp3',
  BIKE: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-8/words/bike.mp3',
  HOME: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-5/poems/words/home.mp3',
  CUBE: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-8/words/cube.mp3',
  TAPE: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-8/words/tape.mp3',
};
