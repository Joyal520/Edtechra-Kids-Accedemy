import type { Stage5WordGroupId } from '../../store/AppContext';
import type { Stage2WordEntry } from '../stage2/stage2WordGroups';
import type {
  ListenAndTapQuestion,
  MissingLetterQuestion,
} from '../stage2/stage2WordPracticeConfig';

export interface Stage5WordGroupConfig {
  id: Stage5WordGroupId;
  title: string;
  words: Stage2WordEntry[];
}

export interface Stage5GroupPracticeConfig {
  groupId: Stage5WordGroupId;
  wordBank: string[];
  listenAndTap: ListenAndTapQuestion[];
  missingLetter: MissingLetterQuestion[];
}

const STAGE1_SET = new Set(['s', 'a', 't', 'p', 'i', 'n']);
const STAGE5_CUMULATIVE_SET = new Set([
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm',
  'n', 'o', 'p', 'qu', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
]);

function splitGraphemes(word: string): string[] {
  const clean = word.toLowerCase();
  const out: string[] = [];
  for (let i = 0; i < clean.length; i++) {
    if (clean[i] === 'q' && clean[i + 1] === 'u') {
      out.push('qu');
      i += 1;
    } else {
      out.push(clean[i]);
    }
  }
  return out;
}

function makeEntry(
  groupId: Stage5WordGroupId,
  index: number,
  word: string,
  narration: string
): Stage2WordEntry {
  const clean = word.toLowerCase();
  const graphemes = splitGraphemes(clean);
  return {
    entryId: `s5-g${groupId}-${index + 1}-${clean}`,
    word: clean,
    display: clean.toUpperCase(),
    graphemes,
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${clean}.mp3`,
    narration,
    stage1Sounds: graphemes.filter((g) => STAGE1_SET.has(g)),
    unintroducedSounds: graphemes.filter((g) => !STAGE5_CUMULATIVE_SET.has(g)),
  };
}

export const STAGE5_WORD_GROUPS: Stage5WordGroupConfig[] = [
  {
    id: 1,
    title: 'Meet My Words – Group 1',
    words: [
      makeEntry(1, 0, 'jam', 'Listen carefully. J – A – M. Jam!'),
      makeEntry(1, 1, 'jet', 'J – E – T. Jet!'),
      makeEntry(1, 2, 'jig', 'J – I – G. Jig!'),
      makeEntry(1, 3, 'jog', 'J – O – G. Jog!'),
    ],
  },
  {
    id: 2,
    title: 'Meet My Words – Group 2',
    words: [
      makeEntry(2, 0, 'van', 'V – A – N. Van!'),
      makeEntry(2, 1, 'vet', 'V – E – T. Vet!'),
      makeEntry(2, 2, 'vest', 'V – E – S – T. Vest!'),
      makeEntry(2, 3, 'vans', 'V – A – N – S. Vans!'),
    ],
  },
  {
    id: 3,
    title: 'Meet My Words – Group 3',
    words: [
      makeEntry(3, 0, 'wet', 'W – E – T. Wet!'),
      makeEntry(3, 1, 'win', 'W – I – N. Win!'),
      makeEntry(3, 2, 'wig', 'W – I – G. Wig!'),
      makeEntry(3, 3, 'wag', 'W – A – G. Wag!'),
    ],
  },
  {
    id: 4,
    title: 'Meet My Words – Group 4',
    words: [
      makeEntry(4, 0, 'yes', 'Y – E – S. Yes!'),
      makeEntry(4, 1, 'yet', 'Y – E – T. Yet!'),
      makeEntry(4, 2, 'yam', 'Y – A – M. Yam!'),
      makeEntry(4, 3, 'yap', 'Y – A – P. Yap!'),
    ],
  },
  {
    id: 5,
    title: 'Meet My Words – Group 5',
    words: [
      makeEntry(5, 0, 'zip', 'Z – I – P. Zip!'),
      makeEntry(5, 1, 'zap', 'Z – A – P. Zap!'),
      makeEntry(5, 2, 'zig', 'Z – I – G. Zig!'),
      makeEntry(5, 3, 'zag', 'Z – A – G. Zag!'),
    ],
  },
  {
    id: 6,
    title: 'Meet My Words – Group 6',
    words: [
      makeEntry(6, 0, 'six', 'S – I – /k/ – /s/. Six!'),
      makeEntry(6, 1, 'mix', 'M – I – /k/ – /s/. Mix!'),
      makeEntry(6, 2, 'fix', 'F – I – /k/ – /s/. Fix!'),
      makeEntry(6, 3, 'box', 'B – O – /k/ – /s/. Box!'),
    ],
  },
  {
    id: 7,
    title: 'Meet My Words – Group 7',
    words: [
      makeEntry(7, 0, 'quit', '/k/ – /w/ – I – T. Quit!'),
      makeEntry(7, 1, 'quiz', '/k/ – /w/ – I – Z. Quiz!'),
      makeEntry(7, 2, 'quip', '/k/ – /w/ – I – P. Quip!'),
      makeEntry(7, 3, 'quilt', '/k/ – /w/ – I – L – T. Quilt!'),
    ],
  },
];

export const STAGE5_ALL_WORDS: string[] = STAGE5_WORD_GROUPS.flatMap((g) =>
  g.words.map((w) => w.word)
);

export function getStage5WordGroup(groupId: Stage5WordGroupId): Stage5WordGroupConfig {
  return STAGE5_WORD_GROUPS.find((g) => g.id === groupId) ?? STAGE5_WORD_GROUPS[0];
}

function audioFor(word: string): string {
  return `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${word.toLowerCase()}.mp3`;
}

function lt(
  groupId: Stage5WordGroupId,
  qIndex: number,
  targetWord: string,
  options: [string, string, string, string]
): ListenAndTapQuestion {
  return {
    id: `s5-g${groupId}-lt-${qIndex}`,
    targetWord: targetWord.toUpperCase(),
    audioUrl: audioFor(targetWord),
    options: options.map((o) => o.toUpperCase()) as [string, string, string, string],
  };
}

function ml(
  groupId: Stage5WordGroupId,
  qIndex: number,
  targetWord: string,
  template: string,
  missingLetter: string,
  options: [string, string, string]
): MissingLetterQuestion {
  return {
    id: `s5-g${groupId}-ml-${qIndex}`,
    targetWord: targetWord.toUpperCase(),
    template,
    missingLetter: missingLetter.toUpperCase(),
    options: options.map((o) => o.toUpperCase()) as [string, string, string],
    audioUrl: audioFor(targetWord),
  };
}

export const STAGE5_WORD_PRACTICE: Record<Stage5WordGroupId, Stage5GroupPracticeConfig> = {
  1: {
    groupId: 1,
    wordBank: ['JAM', 'JET', 'JIG', 'JOG'],
    listenAndTap: [
      lt(1, 1, 'JAM', ['JAM', 'JET', 'JIG', 'JOG']),
      lt(1, 2, 'JET', ['JIG', 'JET', 'JOG', 'JAM']),
      lt(1, 3, 'JIG', ['JOG', 'JAM', 'JIG', 'JET']),
      lt(1, 4, 'JOG', ['JET', 'JIG', 'JOG', 'JAM']),
      lt(1, 5, 'JAM', ['JOG', 'JAM', 'JET', 'JIG']),
    ],
    missingLetter: [
      ml(1, 1, 'JAM', 'J _ M', 'A', ['A', 'V', 'Z']),
      ml(1, 2, 'JET', 'J E _', 'T', ['T', 'V', 'Z']),
      ml(1, 3, 'JIG', '_ I G', 'J', ['J', 'V', 'Y']),
      ml(1, 4, 'JOG', 'J O _', 'G', ['G', 'V', 'Z']),
      ml(1, 5, 'JET', 'J _ T', 'E', ['E', 'V', 'Z']),
    ],
  },
  2: {
    groupId: 2,
    wordBank: ['VAN', 'VET', 'VEST', 'VANS'],
    listenAndTap: [
      lt(2, 1, 'VAN', ['VAN', 'VET', 'VEST', 'VANS']),
      lt(2, 2, 'VET', ['VEST', 'VET', 'VANS', 'VAN']),
      lt(2, 3, 'VEST', ['VANS', 'VAN', 'VEST', 'VET']),
      lt(2, 4, 'VANS', ['VET', 'VANS', 'VAN', 'VEST']),
      lt(2, 5, 'VAN', ['VEST', 'VAN', 'VET', 'VANS']),
    ],
    missingLetter: [
      ml(2, 1, 'VAN', 'V _ N', 'A', ['A', 'J', 'W']),
      ml(2, 2, 'VET', 'V E _', 'T', ['T', 'J', 'Z']),
      ml(2, 3, 'VEST', 'V E S _', 'T', ['T', 'J', 'Z']),
      ml(2, 4, 'VANS', 'V A N _', 'S', ['S', 'J', 'Z']),
      ml(2, 5, 'VAN', '_ A N', 'V', ['V', 'X', 'Q']),
    ],
  },
  3: {
    groupId: 3,
    wordBank: ['WET', 'WIN', 'WIG', 'WAG'],
    listenAndTap: [
      lt(3, 1, 'WET', ['WET', 'WIN', 'WIG', 'WAG']),
      lt(3, 2, 'WIN', ['WIG', 'WAG', 'WIN', 'WET']),
      lt(3, 3, 'WIG', ['WET', 'WIG', 'WAG', 'WIN']),
      lt(3, 4, 'WAG', ['WIN', 'WET', 'WAG', 'WIG']),
      lt(3, 5, 'WET', ['WAG', 'WIN', 'WET', 'WIG']),
    ],
    missingLetter: [
      ml(3, 1, 'WET', 'W _ T', 'E', ['E', 'J', 'V']),
      ml(3, 2, 'WIN', 'W I _', 'N', ['N', 'J', 'V']),
      ml(3, 3, 'WIG', '_ I G', 'W', ['W', 'V', 'Y']),
      ml(3, 4, 'WAG', 'W A _', 'G', ['G', 'V', 'Z']),
      ml(3, 5, 'WIG', 'W _ G', 'I', ['I', 'J', 'V']),
    ],
  },
  4: {
    groupId: 4,
    wordBank: ['YES', 'YET', 'YAM', 'YAP'],
    listenAndTap: [
      lt(4, 1, 'YES', ['YES', 'YET', 'YAM', 'YAP']),
      lt(4, 2, 'YET', ['YAM', 'YET', 'YAP', 'YES']),
      lt(4, 3, 'YAM', ['YAP', 'YES', 'YAM', 'YET']),
      lt(4, 4, 'YAP', ['YET', 'YAM', 'YAP', 'YES']),
      lt(4, 5, 'YES', ['YAP', 'YES', 'YET', 'YAM']),
    ],
    missingLetter: [
      ml(4, 1, 'YES', 'Y _ S', 'E', ['E', 'J', 'V']),
      ml(4, 2, 'YET', 'Y E _', 'T', ['T', 'J', 'V']),
      ml(4, 3, 'YAM', '_ A M', 'Y', ['Y', 'V', 'Z']),
      ml(4, 4, 'YAP', 'Y A _', 'P', ['P', 'J', 'V']),
      ml(4, 5, 'YAP', 'Y _ P', 'A', ['A', 'J', 'V']),
    ],
  },
  5: {
    groupId: 5,
    wordBank: ['ZIP', 'ZAP', 'ZIG', 'ZAG'],
    listenAndTap: [
      lt(5, 1, 'ZIP', ['ZIP', 'ZAP', 'ZIG', 'ZAG']),
      lt(5, 2, 'ZAP', ['ZIG', 'ZAP', 'ZAG', 'ZIP']),
      lt(5, 3, 'ZIG', ['ZAG', 'ZIP', 'ZIG', 'ZAP']),
      lt(5, 4, 'ZAG', ['ZAP', 'ZIG', 'ZAG', 'ZIP']),
      lt(5, 5, 'ZIP', ['ZAG', 'ZIP', 'ZAP', 'ZIG']),
    ],
    missingLetter: [
      ml(5, 1, 'ZIP', 'Z _ P', 'I', ['I', 'J', 'V']),
      ml(5, 2, 'ZAP', 'Z A _', 'P', ['P', 'J', 'V']),
      ml(5, 3, 'ZIG', '_ I G', 'Z', ['Z', 'V', 'Y']),
      ml(5, 4, 'ZAG', 'Z _ G', 'A', ['A', 'J', 'V']),
      ml(5, 5, 'ZAP', 'Z _ P', 'A', ['A', 'J', 'V']),
    ],
  },
  6: {
    groupId: 6,
    wordBank: ['SIX', 'MIX', 'FIX', 'BOX'],
    listenAndTap: [
      lt(6, 1, 'SIX', ['SIX', 'MIX', 'FIX', 'BOX']),
      lt(6, 2, 'MIX', ['BOX', 'MIX', 'SIX', 'FIX']),
      lt(6, 3, 'FIX', ['MIX', 'SIX', 'FIX', 'BOX']),
      lt(6, 4, 'BOX', ['FIX', 'BOX', 'MIX', 'SIX']),
      lt(6, 5, 'SIX', ['BOX', 'SIX', 'FIX', 'MIX']),
    ],
    missingLetter: [
      ml(6, 1, 'SIX', 'S I _', 'X', ['X', 'V', 'Z']),
      ml(6, 2, 'MIX', 'M I _', 'X', ['X', 'V', 'Z']),
      ml(6, 3, 'FIX', 'F I _', 'X', ['X', 'V', 'Z']),
      ml(6, 4, 'BOX', 'B O _', 'X', ['X', 'V', 'Z']),
      ml(6, 5, 'SIX', '_ I X', 'S', ['S', 'V', 'Z']),
    ],
  },
  7: {
    groupId: 7,
    wordBank: ['QUIT', 'QUIZ', 'QUIP', 'QUILT'],
    listenAndTap: [
      lt(7, 1, 'QUIT', ['QUIT', 'QUIZ', 'QUIP', 'QUILT']),
      lt(7, 2, 'QUIZ', ['QUILT', 'QUIZ', 'QUIP', 'QUIT']),
      lt(7, 3, 'QUIP', ['QUIT', 'QUIP', 'QUILT', 'QUIZ']),
      lt(7, 4, 'QUILT', ['QUIZ', 'QUIT', 'QUILT', 'QUIP']),
      lt(7, 5, 'QUIT', ['QUIP', 'QUILT', 'QUIT', 'QUIZ']),
    ],
    missingLetter: [
      ml(7, 1, 'QUIT', '_ I T', 'QU', ['QU', 'V', 'X']),
      ml(7, 2, 'QUIZ', '_ I Z', 'QU', ['QU', 'J', 'X']),
      ml(7, 3, 'QUIP', '_ I P', 'QU', ['QU', 'J', 'X']),
      ml(7, 4, 'QUILT', '_ I L T', 'QU', ['QU', 'V', 'X']),
      ml(7, 5, 'QUIT', 'Q _ I T', 'U', ['U', 'V', 'Z']),
    ],
  },
};
