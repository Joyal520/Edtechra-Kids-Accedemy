export interface Stage16SilentWord {
  word: string;
  silentLetter: 'K' | 'W' | 'G' | 'B' | 'L' | 'H' | 'T' | 'N' | 'P' | 'S' | 'C' | 'D';
  silentIndex: number;
  parts: string[];
  narration: string;
  audioUrl: string;
}

export interface Stage16GroupDefinition {
  id: number; // 1..11 (11 groups covering K, W, G, B, L, H, T, N, P, S+C, D)
  title: string;
  silentLetterLabel: string;
  ruleNote: string;
  words: Stage16SilentWord[];
}

export const STAGE16_VALIDATION_NOTES: string[] = [
  'Excluded VEHICLE from Group 6 (Silent H) because its H is pronounced in standard British English.',
  'Excluded OFTEN from Group 7 (Silent T) and DEBRIS from Group 10 (Silent S) due to British pronunciation variation.',
  'Normalised Group 8 HYMN spelling to ASCII Latin N.',
];

function sw(
  word: string,
  silentLetter: Stage16SilentWord['silentLetter'],
  silentIndex: number,
  parts: string[],
  narration: string
): Stage16SilentWord {
  return {
    word: word.toUpperCase(),
    silentLetter,
    silentIndex,
    parts,
    narration,
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${word.toLowerCase()}.mp3`,
  };
}

export const STAGE16_GROUPS: Stage16GroupDefinition[] = [
  {
    id: 1,
    title: 'Meet Silent K',
    silentLetterLabel: 'Silent K',
    ruleNote: 'In KN- words, K is written at the start, but we begin with the /n/ sound.',
    words: [
      sw('KNEE', 'K', 0, ['K', 'N', 'EE'], 'This is KNEE. The K is silent. We say NEE.'),
      sw('KNIFE', 'K', 0, ['K', 'N', 'I_E', 'F'], 'This is KNIFE. The K is silent.'),
      sw('KNOW', 'K', 0, ['K', 'N', 'OW'], 'This is KNOW. The K is silent.'),
      sw('KNOCK', 'K', 0, ['K', 'N', 'O', 'CK'], 'This is KNOCK. The K is silent.'),
      sw('KNOT', 'K', 0, ['K', 'N', 'O', 'T'], 'This is KNOT. The K is silent.'),
      sw('KNIT', 'K', 0, ['K', 'N', 'I', 'T'], 'This is KNIT. The K is silent.'),
    ],
  },
  {
    id: 2,
    title: 'Meet Silent W',
    silentLetterLabel: 'Silent W',
    ruleNote: 'W is silent in WR- words and in ANSWER.',
    words: [
      sw('WRITE', 'W', 0, ['W', 'R', 'I_E', 'T'], 'This is WRITE. The W is silent. We begin with /r/.'),
      sw('WRONG', 'W', 0, ['W', 'R', 'O', 'NG'], 'This is WRONG. The W is silent.'),
      sw('WRIST', 'W', 0, ['W', 'R', 'I', 'S', 'T'], 'This is WRIST. The W is silent.'),
      sw('WRAP', 'W', 0, ['W', 'R', 'A', 'P'], 'This is WRAP. The W is silent.'),
      sw('WREN', 'W', 0, ['W', 'R', 'E', 'N'], 'This is WREN. The W is silent.'),
      sw('ANSWER', 'W', 3, ['A', 'N', 'S', 'W', 'ER'], 'This is ANSWER. The W in the middle is silent.'),
    ],
  },
  {
    id: 3,
    title: 'Meet Silent G',
    silentLetterLabel: 'Silent G',
    ruleNote: 'G can be silent in GN- and -GN patterns.',
    words: [
      sw('GNAT', 'G', 0, ['G', 'N', 'A', 'T'], 'This is GNAT. The G is silent.'),
      sw('GNOME', 'G', 0, ['G', 'N', 'O_E', 'M'], 'This is GNOME. The G is silent.'),
      sw('SIGN', 'G', 2, ['S', 'I', 'G', 'N'], 'This is SIGN. The G before N is silent.'),
      sw('DESIGN', 'G', 4, ['D', 'E', 'S', 'I', 'G', 'N'], 'This is DESIGN. The G is silent.'),
      sw('ALIGN', 'G', 3, ['A', 'L', 'I', 'G', 'N'], 'This is ALIGN. The G is silent.'),
      sw('FOREIGN', 'G', 5, ['F', 'O', 'R', 'E', 'I', 'G', 'N'], 'This is FOREIGN. The G is silent.'),
    ],
  },
  {
    id: 4,
    title: 'Meet Silent B',
    silentLetterLabel: 'Silent B',
    ruleNote: 'B is silent in these -MB words and in DEBT.',
    words: [
      sw('LAMB', 'B', 3, ['L', 'A', 'M', 'B'], 'This is LAMB. The final B is silent.'),
      sw('THUMB', 'B', 4, ['TH', 'U', 'M', 'B'], 'This is THUMB. The final B is silent.'),
      sw('COMB', 'B', 3, ['C', 'O', 'M', 'B'], 'This is COMB. The final B is silent.'),
      sw('CLIMB', 'B', 4, ['C', 'L', 'I', 'M', 'B'], 'This is CLIMB. The final B is silent.'),
      sw('BOMB', 'B', 3, ['B', 'O', 'M', 'B'], 'This is BOMB. The final B is silent.'),
      sw('DEBT', 'B', 2, ['D', 'E', 'B', 'T'], 'This is DEBT. The B before T is silent.'),
    ],
  },
  {
    id: 5,
    title: 'Meet Silent L',
    silentLetterLabel: 'Silent L',
    ruleNote: 'L is silent in these words in natural British English.',
    words: [
      sw('WALK', 'L', 2, ['W', 'A', 'L', 'K'], 'This is WALK. The L is silent.'),
      sw('TALK', 'L', 2, ['T', 'A', 'L', 'K'], 'This is TALK. The L is silent.'),
      sw('CALM', 'L', 2, ['C', 'A', 'L', 'M'], 'This is CALM. The L is silent.'),
      sw('HALF', 'L', 2, ['H', 'A', 'L', 'F'], 'This is HALF. The L is silent.'),
      sw('COULD', 'L', 3, ['C', 'OU', 'L', 'D'], 'This is COULD. The L is silent.'),
      sw('WOULD', 'L', 3, ['W', 'OU', 'L', 'D'], 'This is WOULD. The L is silent.'),
      sw('SHOULD', 'L', 4, ['SH', 'OU', 'L', 'D'], 'This is SHOULD. The L is silent.'),
    ],
  },
  {
    id: 6,
    title: 'Meet Silent H',
    silentLetterLabel: 'Silent H',
    ruleNote: 'H is silent at the start of HONEST, HOUR, HONOUR, and HEIR.',
    words: [
      sw('HONEST', 'H', 0, ['H', 'O', 'N', 'E', 'S', 'T'], 'This is HONEST. The H is silent.'),
      sw('HOUR', 'H', 0, ['H', 'OU', 'R'], 'This is HOUR. The H is silent.'),
      sw('HONOUR', 'H', 0, ['H', 'O', 'N', 'OUR'], 'This is HONOUR. The H is silent.'),
      sw('HEIR', 'H', 0, ['H', 'EI', 'R'], 'This is HEIR. The H is silent.'),
    ],
  },
  {
    id: 7,
    title: 'Meet Silent T',
    silentLetterLabel: 'Silent T',
    ruleNote: 'T is silent in -STEN, -STLE, and CHRISTMAS.',
    words: [
      sw('LISTEN', 'T', 3, ['L', 'I', 'S', 'T', 'E', 'N'], 'This is LISTEN. We do not pronounce the T.'),
      sw('CASTLE', 'T', 3, ['C', 'A', 'S', 'T', 'LE'], 'This is CASTLE. The T is silent.'),
      sw('WHISTLE', 'T', 4, ['WH', 'I', 'S', 'T', 'LE'], 'This is WHISTLE. The T is silent.'),
      sw('FASTEN', 'T', 3, ['F', 'A', 'S', 'T', 'E', 'N'], 'This is FASTEN. The T is silent.'),
      sw('CHRISTMAS', 'T', 5, ['CH', 'R', 'I', 'S', 'T', 'M', 'A', 'S'], 'This is CHRISTMAS. The T is silent.'),
    ],
  },
  {
    id: 8,
    title: 'Meet Silent N',
    silentLetterLabel: 'Silent N',
    ruleNote: 'Final N after M is silent in these words.',
    words: [
      sw('AUTUMN', 'N', 5, ['AU', 'T', 'U', 'M', 'N'], 'This is AUTUMN. The final N is silent.'),
      sw('COLUMN', 'N', 5, ['C', 'O', 'L', 'U', 'M', 'N'], 'This is COLUMN. The final N is silent.'),
      sw('SOLEMN', 'N', 5, ['S', 'O', 'L', 'E', 'M', 'N'], 'This is SOLEMN. The final N is silent.'),
      sw('DAMN', 'N', 3, ['D', 'A', 'M', 'N'], 'This is DAMN. The final N is silent.'),
      sw('HYMN', 'N', 3, ['H', 'Y', 'M', 'N'], 'This is HYMN. The final N is silent.'),
    ],
  },
  {
    id: 9,
    title: 'Meet Silent P',
    silentLetterLabel: 'Silent P',
    ruleNote: 'Initial P is silent in PS- and PN- words.',
    words: [
      sw('PSALM', 'P', 0, ['P', 'S', 'A', 'L', 'M'], 'This is PSALM. The P is silent.'),
      sw('PSYCHOLOGY', 'P', 0, ['P', 'SY', 'CH', 'O', 'L', 'O', 'GY'], 'This is PSYCHOLOGY. The P is silent.'),
      sw('PNEUMONIA', 'P', 0, ['P', 'N', 'EU', 'M', 'O', 'N', 'IA'], 'This is PNEUMONIA. The P is silent.'),
      sw('PSYCHIC', 'P', 0, ['P', 'SY', 'CH', 'I', 'C'], 'This is PSYCHIC. The P is silent.'),
    ],
  },
  {
    id: 10,
    title: 'Meet Silent S and C',
    silentLetterLabel: 'Silent S & C',
    ruleNote: 'S is silent in ISLAND and AISLE; C is silent in SCISSORS, MUSCLE, and SCENT.',
    words: [
      sw('ISLAND', 'S', 1, ['I', 'S', 'L', 'A', 'N', 'D'], 'This is ISLAND. The S is silent.'),
      sw('AISLE', 'S', 2, ['AI', 'S', 'LE'], 'This is AISLE. The S is silent.'),
      sw('SCISSORS', 'C', 1, ['S', 'C', 'I', 'SS', 'OR', 'S'], 'This is SCISSORS. The C after S is silent.'),
      sw('MUSCLE', 'C', 3, ['M', 'U', 'S', 'C', 'LE'], 'This is MUSCLE. The C is silent.'),
      sw('SCENT', 'C', 1, ['S', 'C', 'E', 'N', 'T'], 'This is SCENT. The C after S is silent.'),
    ],
  },
  {
    id: 11,
    title: 'Meet Silent D',
    silentLetterLabel: 'Silent D',
    ruleNote: 'D is silent in WEDNESDAY, HANDSOME, and HANDKERCHIEF.',
    words: [
      sw('WEDNESDAY', 'D', 2, ['W', 'E', 'D', 'N', 'E', 'S', 'D', 'AY'], 'This is WEDNESDAY. The first D is silent.'),
      sw('HANDSOME', 'D', 3, ['H', 'A', 'N', 'D', 'S', 'O', 'ME'], 'This is HANDSOME. The D is silent.'),
      sw('HANDKERCHIEF', 'D', 3, ['H', 'A', 'N', 'D', 'K', 'ER', 'CH', 'IE', 'F'], 'This is HANDKERCHIEF. The D is silent.'),
    ],
  },
];

export const STAGE16_ALL_WORDS: Stage16SilentWord[] = STAGE16_GROUPS.flatMap(
  (g) => g.words
);

export function getStage16Group(groupId: number): Stage16GroupDefinition {
  return STAGE16_GROUPS.find((g) => g.id === groupId) ?? STAGE16_GROUPS[0];
}
