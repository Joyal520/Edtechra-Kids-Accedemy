export interface Stage13ConsonantCard {
  grapheme: string;
  exampleWord: string;
  audioUrl: string;
  silentNote?: string;
}

export interface Stage13ConsonantFamilyConfig {
  groupId: number;
  soundLabel: string;
  soundKey: string;
  description: string;
  cards: Stage13ConsonantCard[];
}

export interface Stage13SameSpellingExample {
  spelling: string;
  word: string;
  soundLabel: string;
  audioUrl: string;
  note: string;
}

export const STAGE13_CONSONANT_FAMILIES: Stage13ConsonantFamilyConfig[] = [
  {
    groupId: 1,
    soundLabel: '/j/',
    soundKey: 'j',
    description: 'J, G, GE, and DGE can all make the /j/ sound.',
    cards: [
      { grapheme: 'J', exampleWord: 'JAM', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/jam.mp3' },
      { grapheme: 'G', exampleWord: 'GIANT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/giant.mp3' },
      { grapheme: 'GE', exampleWord: 'AGE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/age.mp3' },
      { grapheme: 'DGE', exampleWord: 'BRIDGE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bridge.mp3' },
    ],
  },
  {
    groupId: 2,
    soundLabel: '/s/',
    soundKey: 's',
    description: 'S, C, CE, and SS can all make the /s/ sound.',
    cards: [
      { grapheme: 'S', exampleWord: 'SUN', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sun.mp3' },
      { grapheme: 'C', exampleWord: 'CITY', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/city.mp3' },
      { grapheme: 'CE', exampleWord: 'FACE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/face.mp3' },
      { grapheme: 'SS', exampleWord: 'MISS', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/miss.mp3' },
    ],
  },
  {
    groupId: 3,
    soundLabel: '/f/',
    soundKey: 'f',
    description: 'F and PH both make the /f/ sound.',
    cards: [
      { grapheme: 'F', exampleWord: 'FAN', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/fan.mp3' },
      { grapheme: 'PH', exampleWord: 'PHONE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/phone.mp3' },
    ],
  },
  {
    groupId: 4,
    soundLabel: '/n/',
    soundKey: 'n',
    description: 'N, KN (silent K), and GN (silent G) make the /n/ sound.',
    cards: [
      { grapheme: 'N', exampleWord: 'NET', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/net.mp3' },
      { grapheme: 'KN', exampleWord: 'KNEE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/knee.mp3', silentNote: 'Silent K' },
      { grapheme: 'GN', exampleWord: 'GNAT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/gnat.mp3', silentNote: 'Silent G' },
    ],
  },
  {
    groupId: 5,
    soundLabel: '/r/',
    soundKey: 'r',
    description: 'R and WR (silent W) make the /r/ sound.',
    cards: [
      { grapheme: 'R', exampleWord: 'RED', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/red.mp3' },
      { grapheme: 'WR', exampleWord: 'WRAP', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/wrap.mp3', silentNote: 'Silent W' },
    ],
  },
  {
    groupId: 6,
    soundLabel: '/m/',
    soundKey: 'm',
    description: 'M and MB (silent B) make the /m/ sound.',
    cards: [
      { grapheme: 'M', exampleWord: 'MAN', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/man.mp3' },
      { grapheme: 'MB', exampleWord: 'LAMB', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/lamb.mp3', silentNote: 'Silent B' },
    ],
  },
  {
    groupId: 7,
    soundLabel: '/k/',
    soundKey: 'k',
    description: 'C, K, CK, CH, and QUE can all make the /k/ sound.',
    cards: [
      { grapheme: 'C', exampleWord: 'CAT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cat.mp3' },
      { grapheme: 'K', exampleWord: 'KIT', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/kit.mp3' },
      { grapheme: 'CK', exampleWord: 'DUCK', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/duck.mp3' },
      { grapheme: 'CH', exampleWord: 'SCHOOL', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/school.mp3' },
      { grapheme: 'QUE', exampleWord: 'CHEQUE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cheque.mp3' },
    ],
  },
  {
    groupId: 8,
    soundLabel: '/ch/',
    soundKey: 'ch',
    description: 'CH, TCH, and TURE in complete words represent /ch/.',
    cards: [
      { grapheme: 'CH', exampleWord: 'CHIP', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/chip.mp3' },
      { grapheme: 'TCH', exampleWord: 'CATCH', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/catch.mp3' },
      { grapheme: 'TURE', exampleWord: 'PICTURE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/picture.mp3' },
    ],
  },
  {
    groupId: 9,
    soundLabel: '/sh/',
    soundKey: 'sh',
    description: 'SH, TI, CI, and SSION represent /sh/ in these words.',
    cards: [
      { grapheme: 'SH', exampleWord: 'SHIP', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/ship.mp3' },
      { grapheme: 'TI', exampleWord: 'STATION', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/station.mp3' },
      { grapheme: 'CI', exampleWord: 'SPECIAL', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/special.mp3' },
      { grapheme: 'SSION', exampleWord: 'MISSION', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/mission.mp3' },
    ],
  },
  {
    groupId: 10,
    soundLabel: '/zh/',
    soundKey: 'z',
    description: 'SI and S make the soft /zh/ sound in VISION and TREASURE.',
    cards: [
      { grapheme: 'SI', exampleWord: 'VISION', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/vision.mp3' },
      { grapheme: 'S', exampleWord: 'TREASURE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/treasure.mp3' },
    ],
  },
  {
    groupId: 11,
    soundLabel: '/z/',
    soundKey: 'z',
    description: 'Z, S, SE, and ZE can all make the /z/ sound.',
    cards: [
      { grapheme: 'Z', exampleWord: 'ZIP', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/zip.mp3' },
      { grapheme: 'S', exampleWord: 'DOGS', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/dogs.mp3' },
      { grapheme: 'SE', exampleWord: 'CHEESE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cheese.mp3' },
      { grapheme: 'ZE', exampleWord: 'SNEEZE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sneeze.mp3' },
    ],
  },
  {
    groupId: 12,
    soundLabel: '/l/',
    soundKey: 'l',
    description: 'L, LE, and AL represent the /l/ sound in these words.',
    cards: [
      { grapheme: 'L', exampleWord: 'LEG', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/leg.mp3' },
      { grapheme: 'LE', exampleWord: 'TABLE', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/table.mp3' },
      { grapheme: 'AL', exampleWord: 'ANIMAL', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/animal.mp3' },
    ],
  },
];

export const STAGE13_SAME_SPELLING_COMPARISONS: Stage13SameSpellingExample[] = [
  { spelling: 'C', word: 'CAT', soundLabel: '/k/', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/cat.mp3', note: 'In CAT, C makes /k/.' },
  { spelling: 'C', word: 'CITY', soundLabel: '/s/', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/city.mp3', note: 'In CITY, C makes /s/.' },
  { spelling: 'CH', word: 'CHIP', soundLabel: '/ch/', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/chip.mp3', note: 'In CHIP, CH makes /ch/.' },
  { spelling: 'CH', word: 'SCHOOL', soundLabel: '/k/', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/school.mp3', note: 'In SCHOOL, CH makes /k/.' },
  { spelling: 'S', word: 'SUN', soundLabel: '/s/', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/sun.mp3', note: 'In SUN, S makes /s/.' },
  { spelling: 'S', word: 'DOGS', soundLabel: '/z/', audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/dogs.mp3', note: 'In DOGS, S makes /z/.' },
];
