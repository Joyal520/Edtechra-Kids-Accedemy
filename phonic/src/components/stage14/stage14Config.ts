export interface Stage14SyllableWord {
  word: string;
  syllables: string[];
  count: 1 | 2 | 3;
  audioUrl: string;
}

export interface Stage14CompoundWord {
  first: string;
  second: string;
  compound: string;
  audioUrl: string;
}

export interface Stage14PrefixItem {
  prefix: 'UN-' | 'RE-' | 'DIS-' | 'MIS-' | 'PRE-';
  meaning: string;
  examples: {
    base: string;
    result: string;
    sentence: string;
    audioUrl: string;
  }[];
}

export interface Stage14SuffixItem {
  suffix: string;
  meaning: string;
  examples: {
    base: string;
    result: string;
    sentence: string;
    audioUrl: string;
  }[];
}

export interface Stage14SpellingRuleExample {
  rule: 'double' | 'drop-e' | 'y-to-i';
  base: string;
  ending: string;
  result: string;
  explanation: string;
  audioUrl: string;
}

export interface Stage14SchwaWord {
  word: string;
  syllables: string[];
  unstressedIndex: number;
  weakVowel: string;
  audioUrl: string;
  note: string;
}

export const STAGE14_SYLLABLE_WORDS: Stage14SyllableWord[] = [
  { word: 'RABBIT', syllables: ['RAB', 'BIT'], count: 2, audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/rabbit.mp3' },
  { word: 'PICNIC', syllables: ['PIC', 'NIC'], count: 2, audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/picnic.mp3' },
  { word: 'SUNSET', syllables: ['SUN', 'SET'], count: 2, audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sunset.mp3' },
  { word: 'UNDERGROUND', syllables: ['UN', 'DER', 'GROUND'], count: 3, audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/underground.mp3' },
  { word: 'CAT', syllables: ['CAT'], count: 1, audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cat.mp3' },
  { word: 'DOG', syllables: ['DOG'], count: 1, audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/dog.mp3' },
  { word: 'HAPPY', syllables: ['HAP', 'PY'], count: 2, audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/happy.mp3' },
  { word: 'TABLE', syllables: ['TA', 'BLE'], count: 2, audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/table.mp3' },
  { word: 'BANANA', syllables: ['BA', 'NA', 'NA'], count: 3, audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/banana.mp3' },
  { word: 'COMPUTER', syllables: ['COM', 'PU', 'TER'], count: 3, audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/computer.mp3' },
  { word: 'ELEPHANT', syllables: ['EL', 'E', 'PHANT'], count: 3, audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/elephant.mp3' },
  { word: 'BUTTERFLY', syllables: ['BUT', 'TER', 'FLY'], count: 3, audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/butterfly.mp3' },
];

export const STAGE14_COMPOUND_WORDS: Stage14CompoundWord[] = [
  { first: 'SUN', second: 'SET', compound: 'SUNSET', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sunset.mp3' },
  { first: 'RAIN', second: 'BOW', compound: 'RAINBOW', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/rainbow.mp3' },
  { first: 'FOOT', second: 'BALL', compound: 'FOOTBALL', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/football.mp3' },
  { first: 'CUP', second: 'CAKE', compound: 'CUPCAKE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cupcake.mp3' },
  { first: 'BED', second: 'ROOM', compound: 'BEDROOM', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bedroom.mp3' },
  { first: 'TOOTH', second: 'BRUSH', compound: 'TOOTHBRUSH', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/toothbrush.mp3' },
  { first: 'PLAY', second: 'GROUND', compound: 'PLAYGROUND', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/playground.mp3' },
  { first: 'BUTTER', second: 'FLY', compound: 'BUTTERFLY', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/butterfly.mp3' },
  { first: 'STAR', second: 'FISH', compound: 'STARFISH', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/starfish.mp3' },
  { first: 'NOTE', second: 'BOOK', compound: 'NOTEBOOK', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/notebook.mp3' },
];

export const STAGE14_PREFIXES: Stage14PrefixItem[] = [
  {
    prefix: 'UN-',
    meaning: 'Not or opposite',
    examples: [
      { base: 'HAPPY', result: 'UNHAPPY', sentence: 'UN + HAPPY means not happy.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/unhappy.mp3' },
      { base: 'KIND', result: 'UNKIND', sentence: 'UN + KIND means not kind.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/unkind.mp3' },
    ],
  },
  {
    prefix: 'RE-',
    meaning: 'Again',
    examples: [
      { base: 'PLAY', result: 'REPLAY', sentence: 'RE + PLAY means play again.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/replay.mp3' },
      { base: 'READ', result: 'REREAD', sentence: 'RE + READ means read again.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/reread.mp3' },
    ],
  },
  {
    prefix: 'DIS-',
    meaning: 'Not or opposite',
    examples: [
      { base: 'AGREE', result: 'DISAGREE', sentence: 'DIS + AGREE means not agree.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/disagree.mp3' },
      { base: 'LIKE', result: 'DISLIKE', sentence: 'DIS + LIKE means not like.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/dislike.mp3' },
    ],
  },
  {
    prefix: 'MIS-',
    meaning: 'Wrongly or badly',
    examples: [
      { base: 'READ', result: 'MISREAD', sentence: 'MIS + READ means read wrongly.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/misread.mp3' },
      { base: 'PLACE', result: 'MISPLACE', sentence: 'MIS + PLACE means put in the wrong place.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/misplace.mp3' },
    ],
  },
  {
    prefix: 'PRE-',
    meaning: 'Before',
    examples: [
      { base: 'VIEW', result: 'PREVIEW', sentence: 'PRE + VIEW means look before.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/preview.mp3' },
      { base: 'HEAT', result: 'PREHEAT', sentence: 'PRE + HEAT means warm up before.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/preheat.mp3' },
    ],
  },
];

export const STAGE14_SUFFIXES: Stage14SuffixItem[] = [
  {
    suffix: '-S',
    meaning: 'More than one or present action',
    examples: [
      { base: 'CAT', result: 'CATS', sentence: 'More than one cat.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cats.mp3' },
      { base: 'RUN', result: 'RUNS', sentence: 'She runs fast.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/runs.mp3' },
    ],
  },
  {
    suffix: '-ES',
    meaning: 'Plural or verb ending',
    examples: [
      { base: 'BOX', result: 'BOXES', sentence: 'More than one box.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/boxes.mp3' },
      { base: 'WISH', result: 'WISHES', sentence: 'More than one wish.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/wishes.mp3' },
    ],
  },
  {
    suffix: '-ING',
    meaning: 'Ongoing action',
    examples: [
      { base: 'JUMP', result: 'JUMPING', sentence: 'Happening right now.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/jumping.mp3' },
      { base: 'PLAY', result: 'PLAYING', sentence: 'Playing right now.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/playing.mp3' },
    ],
  },
  {
    suffix: '-ED',
    meaning: 'Past action',
    examples: [
      { base: 'JUMP', result: 'JUMPED', sentence: 'Happened in the past.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/jumped.mp3' },
      { base: 'PLAY', result: 'PLAYED', sentence: 'Played in the past.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/played.mp3' },
    ],
  },
  {
    suffix: '-ER',
    meaning: 'Person or comparison',
    examples: [
      { base: 'TEACH', result: 'TEACHER', sentence: 'A person who teaches.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/teacher.mp3' },
      { base: 'TALL', result: 'TALLER', sentence: 'More tall than another.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/taller.mp3' },
    ],
  },
  {
    suffix: '-EST',
    meaning: 'Highest degree',
    examples: [
      { base: 'TALL', result: 'TALLEST', sentence: 'The most tall of all.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/tallest.mp3' },
      { base: 'FAST', result: 'FASTEST', sentence: 'The most fast of all.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/fastest.mp3' },
    ],
  },
  {
    suffix: '-FUL',
    meaning: 'Full of',
    examples: [
      { base: 'HELP', result: 'HELPFUL', sentence: 'Full of help.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/helpful.mp3' },
      { base: 'CARE', result: 'CAREFUL', sentence: 'Full of care.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/careful.mp3' },
    ],
  },
  {
    suffix: '-LESS',
    meaning: 'Without',
    examples: [
      { base: 'HOPE', result: 'HOPELESS', sentence: 'Without hope.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hopeless.mp3' },
      { base: 'USE', result: 'USELESS', sentence: 'Without use.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/useless.mp3' },
    ],
  },
  {
    suffix: '-LY',
    meaning: 'In a particular way',
    examples: [
      { base: 'QUICK', result: 'QUICKLY', sentence: 'In a quick way.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/quickly.mp3' },
      { base: 'SLOW', result: 'SLOWLY', sentence: 'In a slow way.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/slowly.mp3' },
    ],
  },
  {
    suffix: '-MENT',
    meaning: 'State, result or action',
    examples: [
      { base: 'ENJOY', result: 'ENJOYMENT', sentence: 'The feeling of enjoying.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/enjoyment.mp3' },
      { base: 'PAY', result: 'PAYMENT', sentence: 'The action of paying.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/payment.mp3' },
    ],
  },
  {
    suffix: '-NESS',
    meaning: 'State or quality',
    examples: [
      { base: 'KIND', result: 'KINDNESS', sentence: 'The quality of being kind.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/kindness.mp3' },
      { base: 'SAD', result: 'SADNESS', sentence: 'The feeling of being sad.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sadness.mp3' },
    ],
  },
];

export const STAGE14_SPELLING_RULES: Stage14SpellingRuleExample[] = [
  { rule: 'double', base: 'HOP', ending: 'ING', result: 'HOPPING', explanation: 'Short vowel + single consonant → double P before -ING.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hopping.mp3' },
  { rule: 'double', base: 'RUN', ending: 'ING', result: 'RUNNING', explanation: 'Short vowel + single consonant → double N before -ING.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/running.mp3' },
  { rule: 'double', base: 'SIT', ending: 'ING', result: 'SITTING', explanation: 'Short vowel + single consonant → double T before -ING.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sitting.mp3' },
  { rule: 'double', base: 'BIG', ending: 'ER', result: 'BIGGER', explanation: 'Short vowel + single consonant → double G before -ER.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bigger.mp3' },
  { rule: 'double', base: 'HOT', ending: 'ER', result: 'HOTTER', explanation: 'Short vowel + single consonant → double T before -ER.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hotter.mp3' },
  { rule: 'drop-e', base: 'HOPE', ending: 'ING', result: 'HOPING', explanation: 'Drop silent E before adding -ING.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/hoping.mp3' },
  { rule: 'drop-e', base: 'MAKE', ending: 'ING', result: 'MAKING', explanation: 'Drop silent E before adding -ING.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/making.mp3' },
  { rule: 'drop-e', base: 'WRITE', ending: 'ING', result: 'WRITING', explanation: 'Drop silent E before adding -ING.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/writing.mp3' },
  { rule: 'drop-e', base: 'SMILE', ending: 'ING', result: 'SMILING', explanation: 'Drop silent E before adding -ING.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/smiling.mp3' },
  { rule: 'y-to-i', base: 'HAPPY', ending: 'ER', result: 'HAPPIER', explanation: 'Consonant + Y → change Y to I before -ER.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/happier.mp3' },
  { rule: 'y-to-i', base: 'HAPPY', ending: 'EST', result: 'HAPPIEST', explanation: 'Consonant + Y → change Y to I before -EST.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/happiest.mp3' },
  { rule: 'y-to-i', base: 'BABY', ending: 'ES', result: 'BABIES', explanation: 'Consonant + Y → change Y to I before -ES.', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/babies.mp3' },
];

export const STAGE14_SCHWA_WORDS: Stage14SchwaWord[] = [
  { word: 'ABOUT', syllables: ['A', 'BOUT'], unstressedIndex: 0, weakVowel: 'A', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/about.mp3', note: 'The first A in ABOUT is soft and unstressed (schwa).' },
  { word: 'ANIMAL', syllables: ['AN', 'I', 'MAL'], unstressedIndex: 2, weakVowel: 'A', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/animal.mp3', note: 'The unstressed final syllable MAL has a soft schwa vowel.' },
  { word: 'PENCIL', syllables: ['PEN', 'CIL'], unstressedIndex: 1, weakVowel: 'I', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/pencil.mp3', note: 'The final unstressed syllable CIL has a soft schwa sound.' },
  { word: 'SOFA', syllables: ['SO', 'FA'], unstressedIndex: 1, weakVowel: 'A', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sofa.mp3', note: 'The final A in SOFA is soft and unstressed.' },
  { word: 'BANANA', syllables: ['BA', 'NA', 'NA'], unstressedIndex: 0, weakVowel: 'A', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/banana.mp3', note: 'The unstressed syllables BA and NA use the soft schwa sound.' },
  { word: 'TEACHER', syllables: ['TEA', 'CHER'], unstressedIndex: 1, weakVowel: 'ER', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/teacher.mp3', note: 'In British English, the final -ER is a soft schwa.' },
  { word: 'SUPPORT', syllables: ['SUP', 'PORT'], unstressedIndex: 0, weakVowel: 'U', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/support.mp3', note: 'The first syllable SUP is unstressed and soft.' },
  { word: 'TODAY', syllables: ['TO', 'DAY'], unstressedIndex: 0, weakVowel: 'O', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/today.mp3', note: 'The first syllable TO is unstressed and soft.' },
];
