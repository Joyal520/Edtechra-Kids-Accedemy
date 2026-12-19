export interface Stage12SpellingCard {
  grapheme: string;
  exampleWord: string;
  audioUrl: string;
  isSplitDigraph?: boolean;
}

export interface Stage12SoundFamilyConfig {
  groupId: number;
  soundLabel: string;
  soundKey: string;
  description: string;
  featuredInLevel2: boolean;
  cards: Stage12SpellingCard[];
}

export interface Stage12SameSpellingExample {
  spelling: string;
  word: string;
  soundLabel: string;
  soundKey: string;
  audioUrl: string;
  note: string;
}

export const STAGE12_SOUND_FAMILIES: Stage12SoundFamilyConfig[] = [
  {
    groupId: 1,
    soundLabel: '/ai/',
    soundKey: 'ai',
    description: 'Six different spellings that can make the /ai/ sound.',
    featuredInLevel2: true,
    cards: [
      { grapheme: 'AI', exampleWord: 'RAIN', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/rain.mp3' },
      { grapheme: 'AY', exampleWord: 'DAY', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/day.mp3' },
      { grapheme: 'A-E', exampleWord: 'CAKE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cake.mp3', isSplitDigraph: true },
      { grapheme: 'EY', exampleWord: 'THEY', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/they.mp3' },
      { grapheme: 'EIGH', exampleWord: 'EIGHT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/eight.mp3' },
      { grapheme: 'EA', exampleWord: 'BREAK', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/break.mp3' },
    ],
  },
  {
    groupId: 2,
    soundLabel: '/ee/',
    soundKey: 'ee',
    description: 'Six different spellings that can make the long /ee/ sound.',
    featuredInLevel2: true,
    cards: [
      { grapheme: 'EE', exampleWord: 'FEET', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/feet.mp3' },
      { grapheme: 'EA', exampleWord: 'EAT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/eat.mp3' },
      { grapheme: 'E', exampleWord: 'ME', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/me.mp3' },
      { grapheme: 'Y', exampleWord: 'HAPPY', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/happy.mp3' },
      { grapheme: 'EY', exampleWord: 'KEY', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/key.mp3' },
      { grapheme: 'IE', exampleWord: 'FIELD', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/field.mp3' },
    ],
  },
  {
    groupId: 3,
    soundLabel: '/igh/',
    soundKey: 'igh',
    description: 'Five different spellings that can make the /igh/ sound.',
    featuredInLevel2: true,
    cards: [
      { grapheme: 'IGH', exampleWord: 'NIGHT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/night.mp3' },
      { grapheme: 'IE', exampleWord: 'PIE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/pie.mp3' },
      { grapheme: 'Y', exampleWord: 'MY', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/my.mp3' },
      { grapheme: 'I-E', exampleWord: 'BIKE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bike.mp3', isSplitDigraph: true },
      { grapheme: 'I', exampleWord: 'FIND', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/find.mp3' },
    ],
  },
  {
    groupId: 4,
    soundLabel: '/oa/',
    soundKey: 'oa',
    description: 'Five different spellings that can make the long /oa/ sound.',
    featuredInLevel2: true,
    cards: [
      { grapheme: 'OA', exampleWord: 'BOAT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/boat.mp3' },
      { grapheme: 'OW', exampleWord: 'SNOW', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/snow.mp3' },
      { grapheme: 'O', exampleWord: 'NO', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/no.mp3' },
      { grapheme: 'OE', exampleWord: 'TOE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/toe.mp3' },
      { grapheme: 'O-E', exampleWord: 'HOME', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/home.mp3', isSplitDigraph: true },
    ],
  },
  {
    groupId: 5,
    soundLabel: 'Long /oo/',
    soundKey: 'oo',
    description: 'Five different spellings that can make the long /oo/ sound.',
    featuredInLevel2: true,
    cards: [
      { grapheme: 'OO', exampleWord: 'MOON', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/moon.mp3' },
      { grapheme: 'UE', exampleWord: 'BLUE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/blue.mp3' },
      { grapheme: 'EW', exampleWord: 'NEW', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/new.mp3' },
      { grapheme: 'U-E', exampleWord: 'RUDE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/rude.mp3', isSplitDigraph: true },
      { grapheme: 'OU', exampleWord: 'SOUP', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/soup.mp3' },
    ],
  },
];

export const STAGE12_SAME_SPELLING_COMPARISONS: Stage12SameSpellingExample[] = [
  { spelling: 'EA', word: 'EAT', soundLabel: '/ee/', soundKey: 'ee', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/eat.mp3', note: 'In EAT, EA makes /ee/.' },
  { spelling: 'EA', word: 'BREAK', soundLabel: '/ai/', soundKey: 'ai', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/break.mp3', note: 'In BREAK, EA makes /ai/.' },
  { spelling: 'EA', word: 'BREAD', soundLabel: '/e/', soundKey: 'e', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bread.mp3', note: 'In BREAD, EA makes short /e/.' },
  { spelling: 'OW', word: 'SNOW', soundLabel: '/oa/', soundKey: 'oa', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/snow.mp3', note: 'In SNOW, OW makes /oa/.' },
  { spelling: 'OW', word: 'COW', soundLabel: '/ow/', soundKey: 'ow', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cow.mp3', note: 'In COW, OW makes /ow/.' },
  { spelling: 'Y', word: 'HAPPY', soundLabel: '/ee/', soundKey: 'ee', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/happy.mp3', note: 'In HAPPY, Y makes /ee/.' },
  { spelling: 'Y', word: 'MY', soundLabel: '/igh/', soundKey: 'igh', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/my.mp3', note: 'In MY, Y makes /igh/.' },
  { spelling: 'IE', word: 'FIELD', soundLabel: '/ee/', soundKey: 'ee', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/field.mp3', note: 'In FIELD, IE makes /ee/.' },
  { spelling: 'IE', word: 'PIE', soundLabel: '/igh/', soundKey: 'igh', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/pie.mp3', note: 'In PIE, IE makes /igh/.' },
];
