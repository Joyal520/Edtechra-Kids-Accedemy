export type TrickyWordClassification =
  | 'decodable'
  | 'partially-tricky'
  | 'not-yet-decodable';

export interface TrickyWordCollectionEntry {
  word: string;
  group: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
  classification: TrickyWordClassification;
  parts: string[];
  trickyPart: string | null;
  note: string;
  audioUrl: string;
}

export const STAGE15_CORE_GROUPS: {
  groupId: number;
  title: string;
  words: Omit<TrickyWordCollectionEntry, 'group' | 'difficulty' | 'audioUrl'>[];
}[] = [
  {
    groupId: 1,
    title: 'First Tricky Words',
    words: [
      { word: 'THE', classification: 'partially-tricky', parts: ['TH', 'E'], trickyPart: 'E', note: 'TH makes its sound; the E is unstressed in THE.' },
      { word: 'I', classification: 'partially-tricky', parts: ['I'], trickyPart: 'I', note: 'The word I uses the long /igh/ sound.' },
      { word: 'IS', classification: 'partially-tricky', parts: ['I', 'S'], trickyPart: 'S', note: 'In IS, the S makes a /z/ sound.' },
      { word: 'TO', classification: 'partially-tricky', parts: ['T', 'O'], trickyPart: 'O', note: 'T makes /t/; the O makes a /oo/ sound in TO.' },
      { word: 'NO', classification: 'decodable', parts: ['N', 'O'], trickyPart: null, note: 'N makes /n/ and final O makes /oa/.' },
    ],
  },
  {
    groupId: 2,
    title: 'Everyday Words',
    words: [
      { word: 'GO', classification: 'decodable', parts: ['G', 'O'], trickyPart: null, note: 'G makes /g/ and final O makes /oa/.' },
      { word: 'INTO', classification: 'partially-tricky', parts: ['IN', 'T', 'O'], trickyPart: 'O', note: 'IN and T are regular; final O makes /oo/ like TO.' },
      { word: 'HE', classification: 'decodable', parts: ['H', 'E'], trickyPart: null, note: 'H makes /h/ and final E makes /ee/.' },
      { word: 'SHE', classification: 'decodable', parts: ['SH', 'E'], trickyPart: null, note: 'SH makes /sh/ and final E makes /ee/.' },
      { word: 'WE', classification: 'decodable', parts: ['W', 'E'], trickyPart: null, note: 'W makes /w/ and final E makes /ee/.' },
    ],
  },
  {
    groupId: 3,
    title: 'People and Actions',
    words: [
      { word: 'ME', classification: 'decodable', parts: ['M', 'E'], trickyPart: null, note: 'M makes /m/ and final E makes /ee/.' },
      { word: 'BE', classification: 'decodable', parts: ['B', 'E'], trickyPart: null, note: 'B makes /b/ and final E makes /ee/.' },
      { word: 'WAS', classification: 'partially-tricky', parts: ['W', 'A', 'S'], trickyPart: 'A', note: 'In WAS, the A makes an /o/ sound and S makes /z/.' },
      { word: 'YOU', classification: 'not-yet-decodable', parts: ['Y', 'OU'], trickyPart: 'OU', note: 'OU makes the long /oo/ sound in YOU.' },
      { word: 'THEY', classification: 'partially-tricky', parts: ['TH', 'EY'], trickyPart: 'EY', note: 'TH is regular; EY makes the /ai/ sound in THEY.' },
    ],
  },
  {
    groupId: 4,
    title: 'Common Words',
    words: [
      { word: 'ALL', classification: 'partially-tricky', parts: ['A', 'LL'], trickyPart: 'A', note: 'In ALL, A before LL makes an /or/ sound.' },
      { word: 'ARE', classification: 'partially-tricky', parts: ['ARE'], trickyPart: 'ARE', note: 'In British English, ARE sounds like /ar/.' },
      { word: 'MY', classification: 'decodable', parts: ['M', 'Y'], trickyPart: null, note: 'M makes /m/ and Y makes /igh/.' },
      { word: 'HER', classification: 'decodable', parts: ['H', 'ER'], trickyPart: null, note: 'H makes /h/ and ER makes /ur/.' },
      { word: 'SAID', classification: 'partially-tricky', parts: ['S', 'AI', 'D'], trickyPart: 'AI', note: 'S and D are regular; AI makes short /e/ in SAID.' },
    ],
  },
  {
    groupId: 5,
    title: 'More Everyday Words',
    words: [
      { word: 'HAVE', classification: 'partially-tricky', parts: ['H', 'A', 'VE'], trickyPart: 'VE', note: 'The E is silent and the A stays short in HAVE.' },
      { word: 'LIKE', classification: 'decodable', parts: ['L', 'I_E', 'K'], trickyPart: null, note: 'I-E split digraph makes /igh/ with silent E.' },
      { word: 'SOME', classification: 'partially-tricky', parts: ['S', 'O', 'ME'], trickyPart: 'O', note: 'In SOME, O makes /u/ and final E is silent.' },
      { word: 'COME', classification: 'partially-tricky', parts: ['C', 'O', 'ME'], trickyPart: 'O', note: 'In COME, O makes /u/ and final E is silent.' },
      { word: 'WERE', classification: 'not-yet-decodable', parts: ['W', 'ERE'], trickyPart: 'ERE', note: 'ERE makes /ur/ in British English in WERE.' },
    ],
  },
  {
    groupId: 6,
    title: 'Useful Reading Words',
    words: [
      { word: 'THERE', classification: 'decodable', parts: ['TH', 'ERE'], trickyPart: null, note: 'TH makes /th/ and ERE makes /air/.' },
      { word: 'LITTLE', classification: 'partially-tricky', parts: ['L', 'I', 'TT', 'LE'], trickyPart: 'LE', note: 'Double T keeps the vowel short; LE makes /l/.' },
      { word: 'ONE', classification: 'not-yet-decodable', parts: ['ONE'], trickyPart: 'ONE', note: 'ONE starts with a /w/ sound even though there is no W.' },
      { word: 'DO', classification: 'partially-tricky', parts: ['D', 'O'], trickyPart: 'O', note: 'D makes /d/; O makes long /oo/ in DO.' },
      { word: 'SO', classification: 'decodable', parts: ['S', 'O'], trickyPart: null, note: 'S makes /s/ and final O makes /oa/.' },
    ],
  },
  {
    groupId: 7,
    title: 'Question Words',
    words: [
      { word: 'WHAT', classification: 'partially-tricky', parts: ['WH', 'A', 'T'], trickyPart: 'A', note: 'In WHAT, A makes an /o/ sound.' },
      { word: 'WHEN', classification: 'decodable', parts: ['WH', 'E', 'N'], trickyPart: null, note: 'WH makes /w/, E makes /e/, N makes /n/.' },
      { word: 'WHERE', classification: 'partially-tricky', parts: ['WH', 'ERE'], trickyPart: 'ERE', note: 'WH makes /w/ and ERE makes /air/.' },
      { word: 'WHO', classification: 'not-yet-decodable', parts: ['WH', 'O'], trickyPart: 'WH', note: 'In WHO, W is silent and O makes long /oo/.' },
      { word: 'WHY', classification: 'decodable', parts: ['WH', 'Y'], trickyPart: null, note: 'WH makes /w/ and Y makes /igh/.' },
    ],
  },
  {
    groupId: 8,
    title: 'Advanced Everyday Words',
    words: [
      { word: 'COULD', classification: 'partially-tricky', parts: ['C', 'OUL', 'D'], trickyPart: 'OUL', note: 'The L is silent in COULD.' },
      { word: 'WOULD', classification: 'partially-tricky', parts: ['W', 'OUL', 'D'], trickyPart: 'OUL', note: 'The L is silent in WOULD.' },
      { word: 'SHOULD', classification: 'partially-tricky', parts: ['SH', 'OUL', 'D'], trickyPart: 'OUL', note: 'The L is silent in SHOULD.' },
      { word: 'YOUR', classification: 'partially-tricky', parts: ['Y', 'OUR'], trickyPart: 'OUR', note: 'In YOUR, OUR makes the /or/ sound.' },
      { word: 'THEIR', classification: 'partially-tricky', parts: ['TH', 'EIR'], trickyPart: 'EIR', note: 'TH is regular; EIR makes /air/ in THEIR.' },
    ],
  },
];

// Additional 260 unique Dolch & Fry high-frequency words (Groups 9–60, 5 words each -> 300 total)
const EXTRA_DOLCH_FRY_WORDS: { w: string; c: TrickyWordClassification; tricky?: string }[] = [
  // Group 9–12: Early high-frequency decodable & partially tricky
  { w: 'A', c: 'partially-tricky', tricky: 'A' }, { w: 'AND', c: 'decodable' }, { w: 'IN', c: 'decodable' }, { w: 'IT', c: 'decodable' }, { w: 'OF', c: 'partially-tricky', tricky: 'F' },
  { w: 'THAT', c: 'decodable' }, { w: 'FOR', c: 'decodable' }, { w: 'ON', c: 'decodable' }, { w: 'WITH', c: 'decodable' }, { w: 'AS', c: 'partially-tricky', tricky: 'S' },
  { w: 'AT', c: 'decodable' }, { w: 'THIS', c: 'decodable' }, { w: 'BUT', c: 'decodable' }, { w: 'HIS', c: 'partially-tricky', tricky: 'S' }, { w: 'BY', c: 'decodable' },
  { w: 'FROM', c: 'partially-tricky', tricky: 'O' }, { w: 'OR', c: 'decodable' }, { w: 'AN', c: 'decodable' }, { w: 'WILL', c: 'decodable' }, { w: 'NOT', c: 'decodable' },
  // Group 13–16
  { w: 'CAN', c: 'decodable' }, { w: 'HAD', c: 'decodable' }, { w: 'HAS', c: 'partially-tricky', tricky: 'S' }, { w: 'UP', c: 'decodable' }, { w: 'OUT', c: 'decodable' },
  { w: 'IF', c: 'decodable' }, { w: 'ABOUT', c: 'partially-tricky', tricky: 'A' }, { w: 'MANY', c: 'partially-tricky', tricky: 'A' }, { w: 'THEN', c: 'decodable' }, { w: 'THEM', c: 'decodable' },
  { w: 'THESE', c: 'decodable' }, { w: 'WOULDNT', c: 'not-yet-decodable', tricky: 'OUL' }, { w: 'MAKE', c: 'decodable' }, { w: 'HIM', c: 'decodable' }, { w: 'TIME', c: 'decodable' },
  { w: 'LOOK', c: 'decodable' }, { w: 'TWO', c: 'not-yet-decodable', tricky: 'W' }, { w: 'MORE', c: 'decodable' }, { w: 'WRITE', c: 'decodable' }, { w: 'SEE', c: 'decodable' },
  // Group 17–20
  { w: 'NUMBER', c: 'decodable' }, { w: 'WAY', c: 'decodable' }, { w: 'PEOPLE', c: 'not-yet-decodable', tricky: 'EO' }, { w: 'THAN', c: 'decodable' }, { w: 'FIRST', c: 'decodable' },
  { w: 'WATER', c: 'partially-tricky', tricky: 'A' }, { w: 'BEEN', c: 'partially-tricky', tricky: 'EE' }, { w: 'CALL', c: 'partially-tricky', tricky: 'A' }, { w: 'OIL', c: 'decodable' }, { w: 'NOW', c: 'decodable' },
  { w: 'FIND', c: 'decodable' }, { w: 'LONG', c: 'decodable' }, { w: 'DOWN', c: 'decodable' }, { w: 'DAY', c: 'decodable' }, { w: 'DID', c: 'decodable' },
  { w: 'GET', c: 'decodable' }, { w: 'MADE', c: 'decodable' }, { w: 'MAY', c: 'decodable' }, { w: 'PART', c: 'decodable' }, { w: 'OVER', c: 'decodable' },
  // Group 21–24
  { w: 'NEW', c: 'decodable' }, { w: 'SOUND', c: 'decodable' }, { w: 'TAKE', c: 'decodable' }, { w: 'ONLY', c: 'partially-tricky', tricky: 'O' }, { w: 'WORK', c: 'partially-tricky', tricky: 'OR' },
  { w: 'KNOW', c: 'decodable' }, { w: 'PLACE', c: 'decodable' }, { w: 'YEAR', c: 'decodable' }, { w: 'LIVE', c: 'partially-tricky', tricky: 'VE' }, { w: 'BACK', c: 'decodable' },
  { w: 'GIVE', c: 'partially-tricky', tricky: 'VE' }, { w: 'MOST', c: 'partially-tricky', tricky: 'O' }, { w: 'VERY', c: 'partially-tricky', tricky: 'E' }, { w: 'AFTER', c: 'decodable' }, { w: 'THING', c: 'decodable' },
  { w: 'OUR', c: 'decodable' }, { w: 'JUST', c: 'decodable' }, { w: 'NAME', c: 'decodable' }, { w: 'GOOD', c: 'decodable' }, { w: 'MAN', c: 'decodable' },
  // Group 25–28
  { w: 'THINK', c: 'decodable' }, { w: 'SAY', c: 'decodable' }, { w: 'GREAT', c: 'partially-tricky', tricky: 'EA' }, { w: 'HELP', c: 'decodable' }, { w: 'THROUGH', c: 'not-yet-decodable', tricky: 'OUGH' },
  { w: 'MUCH', c: 'decodable' }, { w: 'BEFORE', c: 'decodable' }, { w: 'LINE', c: 'decodable' }, { w: 'RIGHT', c: 'decodable' }, { w: 'TOO', c: 'decodable' },
  { w: 'MEAN', c: 'decodable' }, { w: 'OLD', c: 'partially-tricky', tricky: 'O' }, { w: 'ANY', c: 'partially-tricky', tricky: 'A' }, { w: 'SAME', c: 'decodable' }, { w: 'TELL', c: 'decodable' },
  { w: 'BOY', c: 'decodable' }, { w: 'FOLLOW', c: 'decodable' }, { w: 'CAME', c: 'decodable' }, { w: 'WANT', c: 'partially-tricky', tricky: 'A' }, { w: 'SHOW', c: 'decodable' },
  // Group 29–32
  { w: 'ALSO', c: 'partially-tricky', tricky: 'A' }, { w: 'AROUND', c: 'partially-tricky', tricky: 'A' }, { w: 'FORM', c: 'decodable' }, { w: 'THREE', c: 'decodable' }, { w: 'SMALL', c: 'partially-tricky', tricky: 'A' },
  { w: 'SET', c: 'decodable' }, { w: 'PUT', c: 'partially-tricky', tricky: 'U' }, { w: 'END', c: 'decodable' }, { w: 'DOES', c: 'not-yet-decodable', tricky: 'OE' }, { w: 'ANOTHER', c: 'partially-tricky', tricky: 'O' },
  { w: 'WELL', c: 'decodable' }, { w: 'LARGE', c: 'decodable' }, { w: 'MUST', c: 'decodable' }, { w: 'BIG', c: 'decodable' }, { w: 'EVEN', c: 'decodable' },
  { w: 'SUCH', c: 'decodable' }, { w: 'BECAUSE', c: 'not-yet-decodable', tricky: 'AU' }, { w: 'TURN', c: 'decodable' }, { w: 'HERE', c: 'decodable' }, { w: 'ASK', c: 'decodable' },
  // Group 33–36
  { w: 'WENT', c: 'decodable' }, { w: 'MEN', c: 'decodable' }, { w: 'READ', c: 'decodable' }, { w: 'NEED', c: 'decodable' }, { w: 'LAND', c: 'decodable' },
  { w: 'DIFFERENT', c: 'decodable' }, { w: 'HOME', c: 'decodable' }, { w: 'US', c: 'decodable' }, { w: 'MOVE', c: 'partially-tricky', tricky: 'O' }, { w: 'TRY', c: 'decodable' },
  { w: 'KIND', c: 'decodable' }, { w: 'HAND', c: 'decodable' }, { w: 'PICTURE', c: 'decodable' }, { w: 'AGAIN', c: 'partially-tricky', tricky: 'AI' }, { w: 'CHANGE', c: 'decodable' },
  { w: 'OFF', c: 'decodable' }, { w: 'PLAY', c: 'decodable' }, { w: 'SPELL', c: 'decodable' }, { w: 'AIR', c: 'decodable' }, { w: 'AWAY', c: 'partially-tricky', tricky: 'A' },
  // Group 37–40
  { w: 'ANIMAL', c: 'decodable' }, { w: 'HOUSE', c: 'decodable' }, { w: 'POINT', c: 'decodable' }, { w: 'PAGE', c: 'decodable' }, { w: 'LETTER', c: 'decodable' },
  { w: 'MOTHER', c: 'partially-tricky', tricky: 'O' }, { w: 'ANSWER', c: 'partially-tricky', tricky: 'W' }, { w: 'FOUND', c: 'decodable' }, { w: 'STUDY', c: 'partially-tricky', tricky: 'U' }, { w: 'STILL', c: 'decodable' },
  { w: 'LEARN', c: 'decodable' }, { w: 'AMERICA', c: 'partially-tricky', tricky: 'A' }, { w: 'WORLD', c: 'partially-tricky', tricky: 'OR' }, { w: 'HIGH', c: 'decodable' }, { w: 'EVERY', c: 'partially-tricky', tricky: 'E' },
  { w: 'NEAR', c: 'decodable' }, { w: 'ADD', c: 'decodable' }, { w: 'FOOD', c: 'decodable' }, { w: 'BETWEEN', c: 'decodable' }, { w: 'OWN', c: 'decodable' },
  // Group 41–44
  { w: 'BELOW', c: 'decodable' }, { w: 'COUNTRY', c: 'partially-tricky', tricky: 'OU' }, { w: 'PLANT', c: 'decodable' }, { w: 'LAST', c: 'decodable' }, { w: 'SCHOOL', c: 'decodable' },
  { w: 'FATHER', c: 'partially-tricky', tricky: 'A' }, { w: 'KEEP', c: 'decodable' }, { w: 'TREE', c: 'decodable' }, { w: 'NEVER', c: 'decodable' }, { w: 'START', c: 'decodable' },
  { w: 'CITY', c: 'decodable' }, { w: 'EARTH', c: 'decodable' }, { w: 'EYE', c: 'not-yet-decodable', tricky: 'EYE' }, { w: 'LIGHT', c: 'decodable' }, { w: 'THOUGHT', c: 'not-yet-decodable', tricky: 'OUGHT' },
  { w: 'HEAD', c: 'decodable' }, { w: 'UNDER', c: 'decodable' }, { w: 'STORY', c: 'decodable' }, { w: 'SAW', c: 'decodable' }, { w: 'LEFT', c: 'decodable' },
  // Group 45–48
  { w: 'DONT', c: 'partially-tricky', tricky: 'O' }, { w: 'FEW', c: 'decodable' }, { w: 'WHILE', c: 'decodable' }, { w: 'ALONG', c: 'partially-tricky', tricky: 'A' }, { w: 'MIGHT', c: 'decodable' },
  { w: 'CLOSE', c: 'decodable' }, { w: 'SOMETHING', c: 'partially-tricky', tricky: 'O' }, { w: 'SEEM', c: 'decodable' }, { w: 'NEXT', c: 'decodable' }, { w: 'HARD', c: 'decodable' },
  { w: 'OPEN', c: 'decodable' }, { w: 'EXAMPLE', c: 'decodable' }, { w: 'BEGIN', c: 'decodable' }, { w: 'LIFE', c: 'decodable' }, { w: 'ALWAYS', c: 'partially-tricky', tricky: 'A' },
  { w: 'THOSE', c: 'decodable' }, { w: 'BOTH', c: 'partially-tricky', tricky: 'O' }, { w: 'PAPER', c: 'decodable' }, { w: 'TOGETHER', c: 'partially-tricky', tricky: 'O' }, { w: 'GOT', c: 'decodable' },
  // Group 49–52
  { w: 'GROUP', c: 'partially-tricky', tricky: 'OU' }, { w: 'OFTEN', c: 'partially-tricky', tricky: 'T' }, { w: 'RUN', c: 'decodable' }, { w: 'IMPORTANT', c: 'decodable' }, { w: 'UNTIL', c: 'decodable' },
  { w: 'CHILDREN', c: 'decodable' }, { w: 'SIDE', c: 'decodable' }, { w: 'FEET', c: 'decodable' }, { w: 'CAR', c: 'decodable' }, { w: 'MILE', c: 'decodable' },
  { w: 'NIGHT', c: 'decodable' }, { w: 'WALK', c: 'partially-tricky', tricky: 'AL' }, { w: 'WHITE', c: 'decodable' }, { w: 'SEA', c: 'decodable' }, { w: 'BEGAN', c: 'decodable' },
  { w: 'GROW', c: 'decodable' }, { w: 'TOOK', c: 'decodable' }, { w: 'RIVER', c: 'decodable' }, { w: 'FOUR', c: 'decodable' }, { w: 'CARRY', c: 'decodable' },
  // Group 53–56
  { w: 'STATE', c: 'decodable' }, { w: 'ONCE', c: 'not-yet-decodable', tricky: 'O' }, { w: 'BOOK', c: 'decodable' }, { w: 'HEAR', c: 'decodable' }, { w: 'STOP', c: 'decodable' },
  { w: 'WITHOUT', c: 'decodable' }, { w: 'SECOND', c: 'decodable' }, { w: 'LATER', c: 'decodable' }, { w: 'MISS', c: 'decodable' }, { w: 'IDEA', c: 'partially-tricky', tricky: 'EA' },
  { w: 'ENOUGH', c: 'not-yet-decodable', tricky: 'OUGH' }, { w: 'EAT', c: 'decodable' }, { w: 'FACE', c: 'decodable' }, { w: 'WATCH', c: 'partially-tricky', tricky: 'A' }, { w: 'FAR', c: 'decodable' },
  { w: 'INDIAN', c: 'decodable' }, { w: 'REALLY', c: 'decodable' }, { w: 'ALMOST', c: 'partially-tricky', tricky: 'A' }, { w: 'LET', c: 'decodable' }, { w: 'ABOVE', c: 'partially-tricky', tricky: 'O' },
  // Group 57–60
  { w: 'GIRL', c: 'decodable' }, { w: 'SOMETIMES', c: 'partially-tricky', tricky: 'O' }, { w: 'MOUNTAIN', c: 'partially-tricky', tricky: 'AI' }, { w: 'CUT', c: 'decodable' }, { w: 'YOUNG', c: 'partially-tricky', tricky: 'OU' },
  { w: 'TALK', c: 'partially-tricky', tricky: 'AL' }, { w: 'SOON', c: 'decodable' }, { w: 'LIST', c: 'decodable' }, { w: 'SONG', c: 'decodable' }, { w: 'BEING', c: 'decodable' },
  { w: 'LEAVE', c: 'decodable' }, { w: 'FAMILY', c: 'decodable' }, { w: 'BODY', c: 'partially-tricky', tricky: 'O' }, { w: 'MUSIC', c: 'decodable' }, { w: 'COLOR', c: 'partially-tricky', tricky: 'O' },
  { w: 'STAND', c: 'decodable' }, { w: 'SUN', c: 'decodable' }, { w: 'QUESTIONS', c: 'decodable' }, { w: 'FISH', c: 'decodable' }, { w: 'AREA', c: 'partially-tricky', tricky: 'EA' },
];

export const STAGE15_COLLECTION_300: TrickyWordCollectionEntry[] = [
  ...STAGE15_CORE_GROUPS.flatMap((g) =>
    g.words.map((w) => ({
      ...w,
      group: g.groupId,
      difficulty: (g.groupId <= 2 ? 1 : g.groupId <= 5 ? 2 : 3) as 1 | 2 | 3,
      audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${w.word.toLowerCase()}.mp3`,
    }))
  ),
  ...EXTRA_DOLCH_FRY_WORDS.map((item, idx) => {
    const group = 9 + Math.floor(idx / 5);
    const difficulty = (group <= 20 ? 2 : group <= 35 ? 3 : group <= 50 ? 4 : 5) as 2 | 3 | 4 | 5;
    return {
      word: item.w,
      group,
      difficulty,
      classification: item.c,
      parts: [item.w],
      trickyPart: item.tricky ?? null,
      note:
        item.c === 'decodable'
          ? 'Fully decodable using Stages 1–14 phonics.'
          : item.tricky
            ? `Watch the ${item.tricky} spelling part in ${item.w}.`
            : `Remember the whole word ${item.w}.`,
      audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${item.w.toLowerCase()}.mp3`,
    };
  }),
];
