import type { SatpinStepId } from '../../store/AppContext';
import type { Stage2WordEntry } from '../stage2/stage2WordGroups';
import type { Stage2PictureQuestion } from '../stage2/stage2PictureData';
import type { MissingLetterQuestion } from '../stage2/stage2WordPracticeConfig';

export interface SatpinLetterSpec {
  upper: string;
  lower: string;
  grapheme: string;
  soundHint: string;
  wordExample: string;
}

export const SATPIN_LETTERS: SatpinLetterSpec[] = [
  { upper: 'S', lower: 's', grapheme: 's', soundHint: '/ssss/', wordExample: 'sun' },
  { upper: 'A', lower: 'a', grapheme: 'a', soundHint: '/a/', wordExample: 'ant' },
  { upper: 'T', lower: 't', grapheme: 't', soundHint: '/t/', wordExample: 'tap' },
  { upper: 'P', lower: 'p', grapheme: 'p', soundHint: '/p/', wordExample: 'pin' },
  { upper: 'I', lower: 'i', grapheme: 'i', soundHint: '/i/', wordExample: 'ink' },
  { upper: 'N', lower: 'n', grapheme: 'n', soundHint: '/n/', wordExample: 'net' },
];

export const SATPIN_GROUP1_WORDS = ['at', 'an', 'in'] as const;
export const SATPIN_GROUP2_WORDS = ['it', 'is', 'in', 'an', 'at', 'as'] as const;
export const SATPIN_GROUP3_WORDS = ['sat', 'sap', 'tap', 'nap'] as const;
export const SATPIN_GROUP4_WORDS = ['sit', 'sip', 'tip', 'nip'] as const;
export const SATPIN_GROUP5_WORDS = ['pan', 'pin', 'pat', 'pit'] as const;
export const SATPIN_GROUP6_WORDS = ['tan', 'tin', 'sin', 'nit'] as const;

export const SATPIN_ALL_WORDS: string[] = Array.from(
  new Set([
    ...SATPIN_GROUP1_WORDS,
    ...SATPIN_GROUP2_WORDS,
    ...SATPIN_GROUP3_WORDS,
    ...SATPIN_GROUP4_WORDS,
    ...SATPIN_GROUP5_WORDS,
    ...SATPIN_GROUP6_WORDS,
  ])
);

/**
 * IS and AS end with a /z/ sound rather than pure /s/; treat them as whole-word sight blends.
 */
export const SATPIN_SPECIAL_WORD_NOTES: Record<string, string> = {
  is: 'Sight blend · "S" sounds like /z/ in IS',
  as: 'Sight blend · "S" sounds like /z/ in AS',
};

export function makeSatpinWordEntries(prefix: string, words: readonly string[]): Stage2WordEntry[] {
  return words.map((word, idx) => {
    const clean = word.toLowerCase();
    const graphemes = clean.split('');
    return {
      entryId: `${prefix}-${idx + 1}-${clean}`,
      word: clean,
      display: clean.toUpperCase(),
      graphemes,
      audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${clean}.mp3`,
      stage1Sounds: graphemes,
      unintroducedSounds: [],
    };
  });
}

// Legacy-compatible exports preserved for any existing references
export const SATPIN_WORD_GROUP_WORDS: string[] = [...SATPIN_ALL_WORDS];
export const SATPIN_WORD_GROUP_ENTRIES: Stage2WordEntry[] = makeSatpinWordEntries(
  's1-wg',
  SATPIN_ALL_WORDS
);
export const TWO_LETTER_WORDS = [...SATPIN_GROUP1_WORDS, ...SATPIN_GROUP2_WORDS];
export const THREE_LETTER_WORDS = [
  ...SATPIN_GROUP3_WORDS,
  ...SATPIN_GROUP4_WORDS,
  ...SATPIN_GROUP5_WORDS,
  ...SATPIN_GROUP6_WORDS,
];
export const FOUR_LETTER_WORDS = ['snap', 'spin', 'spit', 'snip', 'span', 'pant', 'ants', 'naps', 'taps', 'pins'];

const SATPIN_EMOJI_BANK: Record<string, { emoji: string; bgClass: string; borderClass: string }> = {
  at: { emoji: '📍', bgClass: 'bg-sky-50', borderClass: 'border-sky-200' },
  an: { emoji: '🍎', bgClass: 'bg-amber-50', borderClass: 'border-amber-200' },
  in: { emoji: '📦', bgClass: 'bg-emerald-50', borderClass: 'border-emerald-200' },
  it: { emoji: '👉', bgClass: 'bg-violet-50', borderClass: 'border-violet-200' },
  is: { emoji: '✨', bgClass: 'bg-sky-50', borderClass: 'border-sky-200' },
  as: { emoji: '⚖️', bgClass: 'bg-teal-50', borderClass: 'border-teal-200' },
  am: { emoji: '🙋', bgClass: 'bg-amber-50', borderClass: 'border-amber-200' },
  sat: { emoji: '🪑', bgClass: 'bg-amber-50', borderClass: 'border-amber-200' },
  sap: { emoji: '🌳', bgClass: 'bg-emerald-50', borderClass: 'border-emerald-200' },
  tap: { emoji: '🚰', bgClass: 'bg-cyan-50', borderClass: 'border-cyan-200' },
  nap: { emoji: '😴', bgClass: 'bg-indigo-50', borderClass: 'border-indigo-200' },
  sit: { emoji: '🧘', bgClass: 'bg-teal-50', borderClass: 'border-teal-200' },
  sip: { emoji: '🥤', bgClass: 'bg-sky-50', borderClass: 'border-sky-200' },
  tip: { emoji: '✏️', bgClass: 'bg-amber-50', borderClass: 'border-amber-200' },
  nip: { emoji: '🦀', bgClass: 'bg-orange-50', borderClass: 'border-orange-200' },
  pan: { emoji: '🍳', bgClass: 'bg-slate-100', borderClass: 'border-slate-300' },
  pin: { emoji: '📌', bgClass: 'bg-rose-50', borderClass: 'border-rose-200' },
  pat: { emoji: '👋', bgClass: 'bg-yellow-50', borderClass: 'border-yellow-200' },
  pit: { emoji: '🕳️', bgClass: 'bg-stone-100', borderClass: 'border-stone-300' },
  tan: { emoji: '🏖️', bgClass: 'bg-orange-50', borderClass: 'border-orange-200' },
  tin: { emoji: '🥫', bgClass: 'bg-amber-50', borderClass: 'border-amber-200' },
  sin: { emoji: '🚫', bgClass: 'bg-rose-50', borderClass: 'border-rose-200' },
  nit: { emoji: '🔍', bgClass: 'bg-violet-50', borderClass: 'border-violet-200' },
};

const SATPIN_IMAGE_BANK: Record<string, string> = {
  sit: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/satpin/sit.jpg',
  pin: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/satpin/pin.jpg',
  pan: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/satpin/pan.jpg',
  tap: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/satpin/tap.jpg',
  tin: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/satpin/tin.jpg',
};

export function makeSatpinVisualItems(
  groupId: number,
  words: readonly string[],
  distractorPool: readonly string[]
): Stage2PictureQuestion[] {
  return words.map((raw, idx) => {
    const slug = raw.toLowerCase();
    const vis = SATPIN_EMOJI_BANK[slug] ?? {
      emoji: '⭐',
      bgClass: 'bg-sky-50',
      borderClass: 'border-sky-200',
    };
    const others = distractorPool.filter((w) => w.toLowerCase() !== slug);
    const d1 = (others[idx % others.length] ?? 'at').toUpperCase();
    const d2 = (others[(idx + 1) % others.length] ?? 'in').toUpperCase();
    return {
      id: `s1-g${groupId}-vis-${idx + 1}-${slug}`,
      groupId: 1,
      word: slug.toUpperCase(),
      slug,
      audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${slug}.mp3`,
      imageUrl: SATPIN_IMAGE_BANK[slug],
      emoji: vis.emoji,
      bgClass: vis.bgClass,
      borderClass: vis.borderClass,
      learnWordChoices: [slug.toUpperCase(), d1, d2],
      distractorOptions: [],
    };
  });
}

export function makeSatpinMissingLetterItems(
  prefix: string,
  specs: { word: string; template: string; missing: string; options: [string, string, string] }[]
): MissingLetterQuestion[] {
  return specs.map((s, idx) => ({
    id: `${prefix}-ml-${idx + 1}`,
    targetWord: s.word.toUpperCase(),
    template: s.template,
    missingLetter: s.missing.toUpperCase(),
    options: s.options.map((o) => o.toUpperCase()) as [string, string, string],
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${s.word.toLowerCase()}.mp3`,
  }));
}

export interface RoadmapStepMeta {
  id: SatpinStepId;
  levelLabel: string;
  title: string;
  preview: string;
}

export const SATPIN_ROADMAP_STEPS: RoadmapStepMeta[] = [
  { id: 'letters', levelLabel: 'Level 1', title: 'Discover SATPIN Sounds', preview: 'S s · A a · T t · P p · I i · N n' },
  { id: 'tracing', levelLabel: 'Level 2', title: 'Letter Tracing', preview: 'Capital & Small · S s to N n' },
  { id: 'g1-meet', levelLabel: 'Level 3', title: 'Group 1 · Meet Words', preview: 'AT · AN · IN (3 Words)' },
  { id: 'g1-recognise', levelLabel: 'Level 4', title: 'Group 1 · Listen & Recognise', preview: 'Hear & Tap · AT · AN · IN' },
  { id: 'g2-meet', levelLabel: 'Level 5', title: 'Group 2 · Meet Words', preview: 'IT · IS · IN · AN · AT · AS' },
  { id: 'g2-recognise', levelLabel: 'Level 6', title: 'Group 2 · Listen & Recognise', preview: 'Hear & Tap · IT · IS · IN · AN · AT · AS' },
  { id: 'g3-blend', levelLabel: 'Level 7', title: 'Group 3 · Short A Blending', preview: 'SAT · SAP · TAP · NAP' },
  { id: 'g3-recognise', levelLabel: 'Level 8', title: 'Group 3 · Listen & Tap', preview: 'Hear & Tap · Optional Tile Build' },
  { id: 'g4-blend', levelLabel: 'Level 9', title: 'Group 4 · Short I Blending', preview: 'SIT · SIP · TIP · NIP + Revision' },
  { id: 'g4-recognise', levelLabel: 'Level 10', title: 'Group 4 · Listen & Tap', preview: 'Hear & Tap + Group 3 Revision' },
  { id: 'g5-blend', levelLabel: 'Level 11', title: 'Group 5 · Mixed Short A & I', preview: 'PAN · PIN · PAT · PIT' },
  { id: 'g5-recognise', levelLabel: 'Level 12', title: 'Visual Recognition', preview: 'Pictures & Audio · SIT · PIN · PAN · TAP · TIN' },
  { id: 'g6-revision', levelLabel: 'Level 13', title: 'Group 6 · Final Revision', preview: 'TAN · TIN · SIN · NIT + Mixed Review' },
  { id: 'satpin-mastery', levelLabel: 'Level 14', title: 'SATPIN Mastery', preview: 'Gentle Mixed Review · All Stage 1 Words' },
];

export interface TracePoint {
  x: number; // 0..100 normalized
  y: number; // 0..100 normalized
}

export interface LetterTraceSpec {
  id: string; // e.g. 'S', 's'
  phoneme: string;
  strokes: TracePoint[][];
}

export const SATPIN_TRACE_SPECS: LetterTraceSpec[] = [
  {
    id: 'S',
    phoneme: 's',
    strokes: [
      [
        { x: 68, y: 26 },
        { x: 56, y: 18 },
        { x: 40, y: 19 },
        { x: 31, y: 29 },
        { x: 35, y: 41 },
        { x: 50, y: 49 },
        { x: 65, y: 57 },
        { x: 69, y: 70 },
        { x: 59, y: 81 },
        { x: 42, y: 82 },
        { x: 30, y: 73 },
      ],
    ],
  },
  {
    id: 's',
    phoneme: 's',
    strokes: [
      [
        { x: 65, y: 39 },
        { x: 54, y: 32 },
        { x: 40, y: 33 },
        { x: 34, y: 42 },
        { x: 39, y: 51 },
        { x: 51, y: 57 },
        { x: 63, y: 64 },
        { x: 65, y: 74 },
        { x: 55, y: 82 },
        { x: 41, y: 81 },
        { x: 33, y: 74 },
      ],
    ],
  },
  {
    id: 'A',
    phoneme: 'a',
    strokes: [
      [
        { x: 50, y: 18 },
        { x: 38, y: 50 },
        { x: 26, y: 82 },
      ],
      [
        { x: 50, y: 18 },
        { x: 62, y: 50 },
        { x: 74, y: 82 },
      ],
      [
        { x: 34, y: 58 },
        { x: 50, y: 58 },
        { x: 66, y: 58 },
      ],
    ],
  },
  {
    id: 'a',
    phoneme: 'a',
    strokes: [
      [
        { x: 65, y: 42 },
        { x: 50, y: 34 },
        { x: 34, y: 42 },
        { x: 30, y: 60 },
        { x: 36, y: 76 },
        { x: 52, y: 80 },
        { x: 66, y: 68 },
      ],
      [
        { x: 66, y: 36 },
        { x: 66, y: 58 },
        { x: 66, y: 82 },
      ],
    ],
  },
  {
    id: 'T',
    phoneme: 't',
    strokes: [
      [
        { x: 24, y: 20 },
        { x: 50, y: 20 },
        { x: 76, y: 20 },
      ],
      [
        { x: 50, y: 20 },
        { x: 50, y: 52 },
        { x: 50, y: 82 },
      ],
    ],
  },
  {
    id: 't',
    phoneme: 't',
    strokes: [
      [
        { x: 48, y: 18 },
        { x: 48, y: 52 },
        { x: 48, y: 76 },
        { x: 56, y: 82 },
        { x: 66, y: 78 },
      ],
      [
        { x: 32, y: 40 },
        { x: 48, y: 40 },
        { x: 66, y: 40 },
      ],
    ],
  },
  {
    id: 'P',
    phoneme: 'p',
    strokes: [
      [
        { x: 34, y: 18 },
        { x: 34, y: 50 },
        { x: 34, y: 82 },
      ],
      [
        { x: 34, y: 18 },
        { x: 58, y: 20 },
        { x: 70, y: 32 },
        { x: 68, y: 46 },
        { x: 54, y: 52 },
        { x: 34, y: 52 },
      ],
    ],
  },
  {
    id: 'p',
    phoneme: 'p',
    strokes: [
      [
        { x: 36, y: 34 },
        { x: 36, y: 60 },
        { x: 36, y: 88 },
      ],
      [
        { x: 36, y: 42 },
        { x: 52, y: 34 },
        { x: 68, y: 42 },
        { x: 68, y: 60 },
        { x: 54, y: 68 },
        { x: 36, y: 62 },
      ],
    ],
  },
  {
    id: 'I',
    phoneme: 'i',
    strokes: [
      [
        { x: 50, y: 18 },
        { x: 50, y: 50 },
        { x: 50, y: 82 },
      ],
      [
        { x: 32, y: 18 },
        { x: 50, y: 18 },
        { x: 68, y: 18 },
      ],
      [
        { x: 32, y: 82 },
        { x: 50, y: 82 },
        { x: 68, y: 82 },
      ],
    ],
  },
  {
    id: 'i',
    phoneme: 'i',
    strokes: [
      [
        { x: 50, y: 38 },
        { x: 50, y: 60 },
        { x: 50, y: 82 },
      ],
      [
        { x: 50, y: 22 },
        { x: 50, y: 24 },
      ],
    ],
  },
  {
    id: 'N',
    phoneme: 'n',
    strokes: [
      [
        { x: 28, y: 18 },
        { x: 28, y: 50 },
        { x: 28, y: 82 },
      ],
      [
        { x: 28, y: 18 },
        { x: 50, y: 50 },
        { x: 72, y: 82 },
      ],
      [
        { x: 72, y: 18 },
        { x: 72, y: 50 },
        { x: 72, y: 82 },
      ],
    ],
  },
  {
    id: 'n',
    phoneme: 'n',
    strokes: [
      [
        { x: 34, y: 36 },
        { x: 34, y: 58 },
        { x: 34, y: 82 },
      ],
      [
        { x: 34, y: 46 },
        { x: 48, y: 34 },
        { x: 64, y: 42 },
        { x: 66, y: 62 },
        { x: 66, y: 82 },
      ],
    ],
  },
];
