import type { Stage2WordEntry } from '../stage2/stage2WordGroups';
import type {
  ListenAndTapQuestion,
  MissingLetterQuestion,
} from '../stage2/stage2WordPracticeConfig';
import type { Stage11WordGroupId } from '../../store/AppContext';

export interface Stage11WordGroupDefinition {
  id: Stage11WordGroupId;
  title: string;
  subtitle: string;
  grapheme: string;
  isSplitDigraph: boolean;
  words: Stage2WordEntry[];
  listenAndTap: ListenAndTapQuestion[];
  missingLetter: MissingLetterQuestion[];
}

export const STAGE11_SPECIAL_WORD_NOTES: Record<string, string> = {
  CAKE: 'A and E work together as a split digraph to make the long A sound. The final E is silent.',
  MAKE: 'A and E work together across K to make the long A sound. The final E is silent.',
  NAME: 'A and E work together across M to make the long A sound. The final E is silent.',
  GAME: 'A and E work together across M to make the long A sound. The final E is silent.',
  SNAKE: 'S and N keep their own consonant sounds before the A-E split digraph. Final E is silent.',
  BRAVE: 'B and R blend at the start; A and E work together to make the long A sound.',
  THESE: 'TH makes one sound; E and E work together as a split digraph. Final E is silent.',
  THEME: 'TH makes one sound; E and E work together to make the long E sound.',
  PETE: 'E and E work together across T to make the long E sound. Final E is silent.',
  COMPLETE: 'Notice the E-E split digraph at the end: P-L-E_E-T with a silent final E.',
  BIKE: 'I and E work together across K to make the long I sound. Final E is silent.',
  TIME: 'I and E work together across M to make the long I sound. Final E is silent.',
  FIVE: 'I and E work together across V to make the long I sound. Final E is silent.',
  WHITE: 'WH makes /w/; I and E work together to make the long I sound.',
  SHINE: 'SH makes one sound; I and E work together to make the long I sound.',
  SLIDE: 'S and L blend at the start; I and E work together to make the long I sound.',
  HOME: 'O and E work together across M to make the long O sound. Final E is silent.',
  BONE: 'O and E work together across N to make the long O sound. Final E is silent.',
  NOSE: 'O and E work together across S to make the long O sound. Final E is silent.',
  STONE: 'S and T blend at the start; O and E work together to make the long O sound.',
  DROVE: 'D and R blend at the start; O and E work together to make the long O sound.',
  CUBE: 'U and E work together to make the long U sound with a /j/ glide in British English.',
  TUNE: 'U and E work together to make the long U sound with a /j/ glide in British English.',
  HUGE: 'U and E work together to make the long U sound with a /j/ glide in British English.',
  RUDE: 'After R, U-E is pronounced as a smooth long /uː/ sound in natural British English.',
  FLUTE: 'After FL, U-E is pronounced as a smooth long /uː/ sound in natural British English.',
  BLUE: 'UE is a vowel pattern (not a split digraph because U and E sit side by side).',
  GLUE: 'UE is a vowel pattern sitting together at the end of the word.',
  CLUE: 'UE is a vowel pattern sitting together at the end of the word.',
  TRUE: 'UE is a vowel pattern at the end of the word.',
  CUE: 'UE is a vowel pattern at the end of the word with a /j/ glide in British English.',
  NEW: 'EW is a vowel pattern (not a split digraph) with a /j/ glide in British English.',
  FLEW: 'EW is a vowel pattern sitting together at the end of the word.',
  GREW: 'EW is a vowel pattern sitting together at the end of the word.',
  CHEW: 'CH makes one sound and EW is a vowel pattern at the end of the word.',
};

function makeStage11Word(
  groupId: Stage11WordGroupId,
  word: string,
  graphemes: string[],
  narration: string
): Stage2WordEntry {
  const slug = word.toLowerCase();
  return {
    entryId: `s11-g${groupId}-${slug}`,
    word: word.toUpperCase(),
    display: word.toUpperCase(),
    graphemes,
    stage1Sounds: graphemes,
    unintroducedSounds: [],
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${slug}.mp3`,
    narration,
  };
}

function makeLT(
  id: string,
  targetWord: string,
  options: [string, string, string, string]
): ListenAndTapQuestion {
  return {
    id,
    targetWord: targetWord.toUpperCase(),
    options: options.map((o) => o.toUpperCase()) as [string, string, string, string],
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${targetWord.toLowerCase()}.mp3`,
  };
}

function makeML(
  id: string,
  targetWord: string,
  template: string,
  missingLetter: string,
  options: [string, string, string]
): MissingLetterQuestion {
  return {
    id,
    targetWord: targetWord.toUpperCase(),
    template,
    missingLetter: missingLetter.toUpperCase(),
    options: options.map((o) => o.toUpperCase()) as [string, string, string],
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${targetWord.toLowerCase()}.mp3`,
  };
}

export const STAGE11_WORD_GROUPS: Stage11WordGroupDefinition[] = [
  {
    id: 1,
    title: 'Meet A-E',
    subtitle: 'A-E split digraph words: CAKE, MAKE, NAME, GAME, SNAKE, BRAVE',
    grapheme: 'A-E',
    isSplitDigraph: true,
    words: [
      makeStage11Word(1, 'CAKE', ['c', 'a_e', 'k'], 'A and E work together across K to make the long A sound. Final E is silent.'),
      makeStage11Word(1, 'MAKE', ['m', 'a_e', 'k'], 'A and E work together across K to make the long A sound. Final E is silent.'),
      makeStage11Word(1, 'NAME', ['n', 'a_e', 'm'], 'A and E work together across M to make the long A sound. Final E is silent.'),
      makeStage11Word(1, 'GAME', ['g', 'a_e', 'm'], 'A and E work together across M to make the long A sound. Final E is silent.'),
      makeStage11Word(1, 'SNAKE', ['s', 'n', 'a_e', 'k'], 'Blend S-N, then A-E across K: SNAKE!'),
      makeStage11Word(1, 'BRAVE', ['b', 'r', 'a_e', 'v'], 'Blend B-R, then A-E across V: BRAVE!'),
    ],
    listenAndTap: [
      makeLT('s11-g1-lt1', 'CAKE', ['CAKE', 'MAKE', 'NAME', 'GAME']),
      makeLT('s11-g1-lt2', 'MAKE', ['CAKE', 'MAKE', 'SNAKE', 'BRAVE']),
      makeLT('s11-g1-lt3', 'NAME', ['NAME', 'GAME', 'CAKE', 'SNAKE']),
      makeLT('s11-g1-lt4', 'SNAKE', ['SNAKE', 'BRAVE', 'MAKE', 'NAME']),
      makeLT('s11-g1-lt5', 'BRAVE', ['BRAVE', 'GAME', 'CAKE', 'SNAKE']),
    ],
    missingLetter: [
      makeML('s11-g1-ml1', 'CAKE', 'C _ K E', 'A', ['A', 'E', 'U']),
      makeML('s11-g1-ml2', 'MAKE', 'M _ K E', 'A', ['A', 'E', 'U']),
      makeML('s11-g1-ml3', 'NAME', 'N _ M E', 'A', ['A', 'E', 'I']),
      makeML('s11-g1-ml4', 'SNAKE', 'S N _ K E', 'A', ['A', 'E', 'I']),
      makeML('s11-g1-ml5', 'BRAVE', 'B R _ V E', 'A', ['A', 'E', 'I']),
    ],
  },
  {
    id: 2,
    title: 'Meet E-E',
    subtitle: 'E-E split digraph words: THESE, THEME, PETE, COMPLETE',
    grapheme: 'E-E',
    isSplitDigraph: true,
    words: [
      makeStage11Word(2, 'THESE', ['th', 'e_e', 's'], 'TH plus E-E across S makes THESE! Final E is silent.'),
      makeStage11Word(2, 'THEME', ['th', 'e_e', 'm'], 'TH plus E-E across M makes THEME! Final E is silent.'),
      makeStage11Word(2, 'PETE', ['p', 'e_e', 't'], 'E and E work together across T to make PETE!'),
      makeStage11Word(2, 'COMPLETE', ['c', 'o', 'm', 'p', 'l', 'e_e', 't'], 'Look at the E-E split digraph at the end of COMPLETE!'),
    ],
    listenAndTap: [
      makeLT('s11-g2-lt1', 'THESE', ['THESE', 'THEME', 'PETE', 'COMPLETE']),
      makeLT('s11-g2-lt2', 'THEME', ['THEME', 'THESE', 'PETE', 'COMPLETE']),
      makeLT('s11-g2-lt3', 'PETE', ['PETE', 'THESE', 'THEME', 'COMPLETE']),
      makeLT('s11-g2-lt4', 'COMPLETE', ['COMPLETE', 'THEME', 'PETE', 'THESE']),
      makeLT('s11-g2-lt5', 'THESE', ['THESE', 'PETE', 'COMPLETE', 'THEME']),
    ],
    missingLetter: [
      makeML('s11-g2-ml1', 'THESE', 'T H _ S E', 'E', ['E', 'A', 'U']),
      makeML('s11-g2-ml2', 'THEME', 'T H _ M E', 'E', ['E', 'A', 'O']),
      makeML('s11-g2-ml3', 'PETE', 'P _ T E', 'E', ['E', 'I', 'U']),
      makeML('s11-g2-ml4', 'COMPLETE', 'C O M P L _ T E', 'E', ['E', 'A', 'I']),
      makeML('s11-g2-ml5', 'THESE', 'T H E S _', 'E', ['E', 'O', 'U']),
    ],
  },
  {
    id: 3,
    title: 'Meet I-E',
    subtitle: 'I-E split digraph words: BIKE, TIME, FIVE, WHITE, SHINE, SLIDE',
    grapheme: 'I-E',
    isSplitDigraph: true,
    words: [
      makeStage11Word(3, 'BIKE', ['b', 'i_e', 'k'], 'I and E work together across K to make the long I sound: BIKE!'),
      makeStage11Word(3, 'TIME', ['t', 'i_e', 'm'], 'I and E work together across M to make the long I sound: TIME!'),
      makeStage11Word(3, 'FIVE', ['f', 'i_e', 'v'], 'I and E work together across V to make the long I sound: FIVE!'),
      makeStage11Word(3, 'WHITE', ['wh', 'i_e', 't'], 'WH plus I-E across T makes WHITE!'),
      makeStage11Word(3, 'SHINE', ['sh', 'i_e', 'n'], 'SH plus I-E across N makes SHINE!'),
      makeStage11Word(3, 'SLIDE', ['s', 'l', 'i_e', 'd'], 'Blend S-L, then I-E across D: SLIDE!'),
    ],
    listenAndTap: [
      makeLT('s11-g3-lt1', 'BIKE', ['BIKE', 'TIME', 'FIVE', 'WHITE']),
      makeLT('s11-g3-lt2', 'TIME', ['TIME', 'BIKE', 'SHINE', 'SLIDE']),
      makeLT('s11-g3-lt3', 'FIVE', ['FIVE', 'WHITE', 'BIKE', 'SHINE']),
      makeLT('s11-g3-lt4', 'WHITE', ['WHITE', 'SLIDE', 'TIME', 'FIVE']),
      makeLT('s11-g3-lt5', 'SLIDE', ['SLIDE', 'SHINE', 'BIKE', 'TIME']),
    ],
    missingLetter: [
      makeML('s11-g3-ml1', 'BIKE', 'B _ K E', 'I', ['I', 'E', 'U']),
      makeML('s11-g3-ml2', 'TIME', 'T _ M E', 'I', ['I', 'E', 'U']),
      makeML('s11-g3-ml3', 'FIVE', 'F _ V E', 'I', ['I', 'E', 'O']),
      makeML('s11-g3-ml4', 'WHITE', 'W H _ T E', 'I', ['I', 'A', 'O']),
      makeML('s11-g3-ml5', 'SLIDE', 'S L _ D E', 'I', ['I', 'E', 'O']),
    ],
  },
  {
    id: 4,
    title: 'Meet O-E',
    subtitle: 'O-E split digraph words: HOME, BONE, NOSE, STONE, DROVE',
    grapheme: 'O-E',
    isSplitDigraph: true,
    words: [
      makeStage11Word(4, 'HOME', ['h', 'o_e', 'm'], 'O and E work together across M to make the long O sound: HOME!'),
      makeStage11Word(4, 'BONE', ['b', 'o_e', 'n'], 'O and E work together across N to make the long O sound: BONE!'),
      makeStage11Word(4, 'NOSE', ['n', 'o_e', 's'], 'O and E work together across S to make the long O sound: NOSE!'),
      makeStage11Word(4, 'STONE', ['s', 't', 'o_e', 'n'], 'Blend S-T, then O-E across N: STONE!'),
      makeStage11Word(4, 'DROVE', ['d', 'r', 'o_e', 'v'], 'Blend D-R, then O-E across V: DROVE!'),
    ],
    listenAndTap: [
      makeLT('s11-g4-lt1', 'HOME', ['HOME', 'BONE', 'NOSE', 'STONE']),
      makeLT('s11-g4-lt2', 'BONE', ['BONE', 'HOME', 'DROVE', 'STONE']),
      makeLT('s11-g4-lt3', 'NOSE', ['NOSE', 'STONE', 'HOME', 'DROVE']),
      makeLT('s11-g4-lt4', 'STONE', ['STONE', 'DROVE', 'BONE', 'NOSE']),
      makeLT('s11-g4-lt5', 'DROVE', ['DROVE', 'NOSE', 'HOME', 'BONE']),
    ],
    missingLetter: [
      makeML('s11-g4-ml1', 'HOME', 'H _ M E', 'O', ['O', 'A', 'I']),
      makeML('s11-g4-ml2', 'BONE', 'B _ N E', 'O', ['O', 'E', 'U']),
      makeML('s11-g4-ml3', 'NOSE', 'N _ S E', 'O', ['O', 'A', 'I']),
      makeML('s11-g4-ml4', 'STONE', 'S T _ N E', 'O', ['O', 'E', 'U']),
      makeML('s11-g4-ml5', 'DROVE', 'D R _ V E', 'O', ['O', 'A', 'E']),
    ],
  },
  {
    id: 5,
    title: 'Meet U-E',
    subtitle: 'U-E split digraph words: CUBE, TUNE, HUGE, RUDE, FLUTE',
    grapheme: 'U-E',
    isSplitDigraph: true,
    words: [
      makeStage11Word(5, 'CUBE', ['c', 'u_e', 'b'], 'U and E work together across B to make CUBE!'),
      makeStage11Word(5, 'TUNE', ['t', 'u_e', 'n'], 'U and E work together across N to make TUNE!'),
      makeStage11Word(5, 'HUGE', ['h', 'u_e', 'g'], 'U and E work together across G to make HUGE!'),
      makeStage11Word(5, 'RUDE', ['r', 'u_e', 'd'], 'U and E work together across D to make RUDE!'),
      makeStage11Word(5, 'FLUTE', ['f', 'l', 'u_e', 't'], 'Blend F-L, then U-E across T: FLUTE!'),
    ],
    listenAndTap: [
      makeLT('s11-g5-lt1', 'CUBE', ['CUBE', 'TUNE', 'HUGE', 'RUDE']),
      makeLT('s11-g5-lt2', 'TUNE', ['TUNE', 'CUBE', 'FLUTE', 'HUGE']),
      makeLT('s11-g5-lt3', 'HUGE', ['HUGE', 'RUDE', 'CUBE', 'FLUTE']),
      makeLT('s11-g5-lt4', 'RUDE', ['RUDE', 'FLUTE', 'TUNE', 'HUGE']),
      makeLT('s11-g5-lt5', 'FLUTE', ['FLUTE', 'CUBE', 'RUDE', 'TUNE']),
    ],
    missingLetter: [
      makeML('s11-g5-ml1', 'CUBE', 'C _ B E', 'U', ['U', 'A', 'O']),
      makeML('s11-g5-ml2', 'TUNE', 'T _ N E', 'U', ['U', 'A', 'E']),
      makeML('s11-g5-ml3', 'HUGE', 'H _ G E', 'U', ['U', 'A', 'O']),
      makeML('s11-g5-ml4', 'RUDE', 'R _ D E', 'U', ['U', 'A', 'E']),
      makeML('s11-g5-ml5', 'FLUTE', 'F L _ T E', 'U', ['U', 'A', 'O']),
    ],
  },
  {
    id: 6,
    title: 'Meet UE',
    subtitle: 'UE vowel pattern words: BLUE, GLUE, CLUE, TRUE, CUE',
    grapheme: 'UE',
    isSplitDigraph: false,
    words: [
      makeStage11Word(6, 'BLUE', ['b', 'l', 'ue'], 'UE is a vowel pattern at the end of BLUE!'),
      makeStage11Word(6, 'GLUE', ['g', 'l', 'ue'], 'UE is a vowel pattern at the end of GLUE!'),
      makeStage11Word(6, 'CLUE', ['c', 'l', 'ue'], 'UE is a vowel pattern at the end of CLUE!'),
      makeStage11Word(6, 'TRUE', ['t', 'r', 'ue'], 'UE is a vowel pattern at the end of TRUE!'),
      makeStage11Word(6, 'CUE', ['c', 'ue'], 'UE is a vowel pattern at the end of CUE!'),
    ],
    listenAndTap: [
      makeLT('s11-g6-lt1', 'BLUE', ['BLUE', 'GLUE', 'CLUE', 'TRUE']),
      makeLT('s11-g6-lt2', 'GLUE', ['GLUE', 'BLUE', 'CUE', 'CLUE']),
      makeLT('s11-g6-lt3', 'CLUE', ['CLUE', 'TRUE', 'BLUE', 'CUE']),
      makeLT('s11-g6-lt4', 'TRUE', ['TRUE', 'CUE', 'GLUE', 'CLUE']),
      makeLT('s11-g6-lt5', 'CUE', ['CUE', 'BLUE', 'TRUE', 'GLUE']),
    ],
    missingLetter: [
      makeML('s11-g6-ml1', 'BLUE', 'B L _', 'UE', ['UE', 'OA', 'AI']),
      makeML('s11-g6-ml2', 'GLUE', 'G L _', 'UE', ['UE', 'AI', 'OA']),
      makeML('s11-g6-ml3', 'CLUE', 'C L _', 'UE', ['UE', 'AI', 'OA']),
      makeML('s11-g6-ml4', 'TRUE', 'T R _', 'UE', ['UE', 'OA', 'OI']),
      makeML('s11-g6-ml5', 'CUE', 'C _', 'UE', ['UE', 'OA', 'OI']),
    ],
  },
  {
    id: 7,
    title: 'Meet EW',
    subtitle: 'EW vowel pattern words: NEW, FLEW, GREW, CHEW',
    grapheme: 'EW',
    isSplitDigraph: false,
    words: [
      makeStage11Word(7, 'NEW', ['n', 'ew'], 'EW is a vowel pattern at the end of NEW!'),
      makeStage11Word(7, 'FLEW', ['f', 'l', 'ew'], 'EW is a vowel pattern at the end of FLEW!'),
      makeStage11Word(7, 'GREW', ['g', 'r', 'ew'], 'EW is a vowel pattern at the end of GREW!'),
      makeStage11Word(7, 'CHEW', ['ch', 'ew'], 'CH plus the EW vowel pattern makes CHEW!'),
    ],
    listenAndTap: [
      makeLT('s11-g7-lt1', 'NEW', ['NEW', 'FLEW', 'GREW', 'CHEW']),
      makeLT('s11-g7-lt2', 'FLEW', ['FLEW', 'NEW', 'GREW', 'CHEW']),
      makeLT('s11-g7-lt3', 'GREW', ['GREW', 'FLEW', 'CHEW', 'NEW']),
      makeLT('s11-g7-lt4', 'CHEW', ['CHEW', 'NEW', 'GREW', 'FLEW']),
      makeLT('s11-g7-lt5', 'FLEW', ['FLEW', 'CHEW', 'NEW', 'GREW']),
    ],
    missingLetter: [
      makeML('s11-g7-ml1', 'NEW', 'N _', 'EW', ['EW', 'OA', 'AI']),
      makeML('s11-g7-ml2', 'FLEW', 'F L _', 'EW', ['EW', 'OA', 'AI']),
      makeML('s11-g7-ml3', 'GREW', 'G R _', 'EW', ['EW', 'OA', 'OI']),
      makeML('s11-g7-ml4', 'CHEW', 'C H _', 'EW', ['EW', 'OA', 'OI']),
      makeML('s11-g7-ml5', 'FLEW', 'F L E _', 'W', ['W', 'B', 'K']),
    ],
  },
];

export const STAGE11_ALL_WORDS: Stage2WordEntry[] = STAGE11_WORD_GROUPS.flatMap(
  (g) => g.words
);

export function getStage11WordGroup(
  groupId: Stage11WordGroupId
): Stage11WordGroupDefinition {
  return (
    STAGE11_WORD_GROUPS.find((g) => g.id === groupId) ?? STAGE11_WORD_GROUPS[0]
  );
}
