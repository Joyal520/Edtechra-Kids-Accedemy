export interface Stage11ContrastPair {
  id: string;
  shortWord: string;
  shortGraphemes: [string, string, string];
  shortVowelLabel: string;
  magicWord: string;
  magicStem: [string, string, string];
  magicSplitLabel: string;
  splitDigraph: 'A-E' | 'I-E' | 'O-E' | 'U-E';
  longVowelLabel: string;
  shortAudioUrl: string;
  magicAudioUrl: string;
}

export interface Stage11SplitDigraphConfig {
  id: 'A-E' | 'E-E' | 'I-E' | 'O-E' | 'U-E';
  graphemeKey: 'a_e' | 'e_e' | 'i_e' | 'o_e' | 'u_e';
  soundKey: 'ai' | 'ee' | 'igh' | 'oa' | 'oo';
  upper: string;
  lower: string;
  soundLabel: string;
  exampleWord: string;
  exampleGraphemes: string[];
  exampleAudioUrl: string;
  description: string;
  color: string;
  bgClass: string;
  borderClass: string;
}

export interface Stage11AdditionalPatternConfig {
  id: 'UE' | 'EW';
  graphemeKey: 'ue' | 'ew';
  isSplitDigraph: false;
  label: string;
  soundLabel: string;
  exampleWord: string;
  exampleAudioUrl: string;
  description: string;
}

export const STAGE11_CONTRAST_PAIRS: Stage11ContrastPair[] = [
  {
    id: 'cap-cape',
    shortWord: 'CAP',
    shortGraphemes: ['c', 'a', 'p'],
    shortVowelLabel: 'Short A',
    magicWord: 'CAPE',
    magicStem: ['c', 'a', 'p'],
    magicSplitLabel: 'A-E',
    splitDigraph: 'A-E',
    longVowelLabel: 'Long A',
    shortAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cap.mp3',
    magicAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cape.mp3',
  },
  {
    id: 'kit-kite',
    shortWord: 'KIT',
    shortGraphemes: ['k', 'i', 't'],
    shortVowelLabel: 'Short I',
    magicWord: 'KITE',
    magicStem: ['k', 'i', 't'],
    magicSplitLabel: 'I-E',
    splitDigraph: 'I-E',
    longVowelLabel: 'Long I',
    shortAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/kit.mp3',
    magicAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/kite.mp3',
  },
  {
    id: 'hop-hope',
    shortWord: 'HOP',
    shortGraphemes: ['h', 'o', 'p'],
    shortVowelLabel: 'Short O',
    magicWord: 'HOPE',
    magicStem: ['h', 'o', 'p'],
    magicSplitLabel: 'O-E',
    splitDigraph: 'O-E',
    longVowelLabel: 'Long O',
    shortAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hop.mp3',
    magicAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hope.mp3',
  },
  {
    id: 'cub-cube',
    shortWord: 'CUB',
    shortGraphemes: ['c', 'u', 'b'],
    shortVowelLabel: 'Short U',
    magicWord: 'CUBE',
    magicStem: ['c', 'u', 'b'],
    magicSplitLabel: 'U-E',
    splitDigraph: 'U-E',
    longVowelLabel: 'Long U',
    shortAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cub.mp3',
    magicAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cube.mp3',
  },
  {
    id: 'tub-tube',
    shortWord: 'TUB',
    shortGraphemes: ['t', 'u', 'b'],
    shortVowelLabel: 'Short U',
    magicWord: 'TUBE',
    magicStem: ['t', 'u', 'b'],
    magicSplitLabel: 'U-E',
    splitDigraph: 'U-E',
    longVowelLabel: 'Long U',
    shortAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/tub.mp3',
    magicAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/tube.mp3',
  },
];

export const STAGE11_SPLIT_DIGRAPHS: Stage11SplitDigraphConfig[] = [
  {
    id: 'A-E',
    graphemeKey: 'a_e',
    soundKey: 'ai',
    upper: 'A-E',
    lower: 'a_e',
    soundLabel: 'Long A',
    exampleWord: 'CAKE',
    exampleGraphemes: ['c', 'a_e', 'k'],
    exampleAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cake.mp3',
    description: 'A and E work together across a consonant to make the long A sound.',
    color: '#D97706',
    bgClass: 'bg-amber-50',
    borderClass: 'border-amber-300',
  },
  {
    id: 'E-E',
    graphemeKey: 'e_e',
    soundKey: 'ee',
    upper: 'E-E',
    lower: 'e_e',
    soundLabel: 'Long E',
    exampleWord: 'THEME',
    exampleGraphemes: ['th', 'e_e', 'm'],
    exampleAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/theme.mp3',
    description: 'E and E work together across a consonant to make the long E sound.',
    color: '#059669',
    bgClass: 'bg-emerald-50',
    borderClass: 'border-emerald-300',
  },
  {
    id: 'I-E',
    graphemeKey: 'i_e',
    soundKey: 'igh',
    upper: 'I-E',
    lower: 'i_e',
    soundLabel: 'Long I',
    exampleWord: 'BIKE',
    exampleGraphemes: ['b', 'i_e', 'k'],
    exampleAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bike.mp3',
    description: 'I and E work together across a consonant to make the long I sound.',
    color: '#2563EB',
    bgClass: 'bg-blue-50',
    borderClass: 'border-blue-300',
  },
  {
    id: 'O-E',
    graphemeKey: 'o_e',
    soundKey: 'oa',
    upper: 'O-E',
    lower: 'o_e',
    soundLabel: 'Long O',
    exampleWord: 'HOME',
    exampleGraphemes: ['h', 'o_e', 'm'],
    exampleAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/home.mp3',
    description: 'O and E work together across a consonant to make the long O sound.',
    color: '#E11D48',
    bgClass: 'bg-rose-50',
    borderClass: 'border-rose-300',
  },
  {
    id: 'U-E',
    graphemeKey: 'u_e',
    soundKey: 'oo',
    upper: 'U-E',
    lower: 'u_e',
    soundLabel: 'Long U',
    exampleWord: 'CUBE',
    exampleGraphemes: ['c', 'u_e', 'b'],
    exampleAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cube.mp3',
    description: 'U and E work together across a consonant to make the long U sound.',
    color: '#7C3AED',
    bgClass: 'bg-violet-50',
    borderClass: 'border-violet-300',
  },
];

export const STAGE11_TRACING_ORDER: string[] = STAGE11_SPLIT_DIGRAPHS.map((d) => d.id);

export const STAGE11_ADDITIONAL_PATTERNS: Stage11AdditionalPatternConfig[] = [
  {
    id: 'UE',
    graphemeKey: 'ue',
    isSplitDigraph: false,
    label: 'UE Vowel Pattern',
    soundLabel: 'Long U / OO',
    exampleWord: 'BLUE',
    exampleAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/blue.mp3',
    description: 'U and E sit side by side as a vowel pattern (not separated by a consonant).',
  },
  {
    id: 'EW',
    graphemeKey: 'ew',
    isSplitDigraph: false,
    label: 'EW Vowel Pattern',
    soundLabel: 'Long U / OO',
    exampleWord: 'NEW',
    exampleAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/new.mp3',
    description: 'E and W sit side by side as a vowel pattern (not a split digraph).',
  },
];
