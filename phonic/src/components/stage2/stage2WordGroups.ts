import stage2Manifest from '../../../public/audio/phonics/stage2-words/manifest.json';

export type Stage2WordGroupId = 1 | 2 | 3 | 4 | 5 | 6;

export interface Stage2WordEntry {
  /** Stable per-position ID so duplicate words keep separate progress */
  entryId: string;
  /** Lowercase word key used for audio manifest lookup */
  word: string;
  /** Uppercase display word */
  display: string;
  /** Interactive phoneme/grapheme tiles tapped left-to-right */
  graphemes: string[];
  /** Explicit audio URL */
  audioUrl: string;
  /** Clear 2D illustration URL */
  imageUrl?: string;
  /** Optional short narration cue */
  narration?: string;
  /** Sounds present in this word from Stage 1 (SATPIN) */
  stage1Sounds: string[];
  /** Sounds present in this word not yet introduced in Stage 1 or Stage 2 */
  unintroducedSounds: string[];
}

export interface Stage2WordGroupConfig {
  id: Stage2WordGroupId;
  title: string;
  words: Stage2WordEntry[];
}

export const STAGE2_WORD_AUDIO_MAP: Record<string, string> = stage2Manifest.audioMap;

export const STAGE2_WORD_AUDIO_REVIEW_NOTES: Record<string, string> = {};

export const STAGE2_WORD_IMAGE_MAP: Record<string, string> = {
  man: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/man.jpg',
  map: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/map.jpg',
  mat: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/mat.jpg',
  mad: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/mad.jpg',
  dad: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/dad.jpg',
  gap: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/gap.jpg',
  gas: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/gas.svg',
  did: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/did.jpg',
  dim: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/dim.jpg',
  dip: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/dip.jpg',
  dig: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/dig.svg',
  dog: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/dog.svg',
  dot: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/dot.svg',
  got: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/got.svg',
  mop: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/mop.svg',
  pig: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/pig.jpg',
  pot: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/pot.jpg',
  top: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/top.jpg',
  nod: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/nod.jpg',
  not: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/not.svg',
  on: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/on.svg',
  and: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/and.svg',
};

const STAGE1_SET = new Set(['s', 'a', 't', 'p', 'i', 'n']);
const STAGE2_CUMULATIVE_SET = new Set(['s', 'a', 't', 'p', 'i', 'n', 'm', 'd', 'g', 'o']);

function makeEntry(
  groupId: Stage2WordGroupId,
  index: number,
  word: string,
  narration?: string
): Stage2WordEntry {
  const clean = word.toLowerCase();
  const graphemes = clean.split('');
  return {
    entryId: `s2-g${groupId}-${index + 1}-${clean}`,
    word: clean,
    display: clean.toUpperCase(),
    graphemes,
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${clean}.mp3`,
    imageUrl: STAGE2_WORD_IMAGE_MAP[clean],
    narration,
    stage1Sounds: graphemes.filter((g) => STAGE1_SET.has(g)),
    unintroducedSounds: graphemes.filter((g) => !STAGE2_CUMULATIVE_SET.has(g)),
  };
}

export const STAGE2_WORD_GROUPS: Stage2WordGroupConfig[] = [
  {
    id: 1,
    title: 'Meet My Words – Group 1',
    words: [
      makeEntry(1, 0, 'man', 'Look! This is a man.'),
      makeEntry(1, 1, 'map', 'Look at this map.'),
      makeEntry(1, 2, 'mat', 'This is a mat.'),
      makeEntry(1, 3, 'mad', 'Look! The character is mad.'),
    ],
  },
  {
    id: 2,
    title: 'Meet My Words – Group 2',
    words: [
      makeEntry(2, 0, 'dad', 'Look! This is Dad.'),
      makeEntry(2, 1, 'gap', 'Look at the space between these two posts. It is a gap.'),
      makeEntry(2, 2, 'gas', 'Here is a picture of a gas cylinder.'),
    ],
  },
  {
    id: 3,
    title: 'Meet My Words – Group 3',
    words: [
      makeEntry(3, 0, 'did', 'Look! The child did the puzzle.'),
      makeEntry(3, 1, 'dim', 'This light is dim.'),
      makeEntry(3, 2, 'dip', 'Look! The biscuit goes into the drink. That is a dip.'),
      makeEntry(3, 3, 'dig', 'Look! Digging in the garden soil.'),
    ],
  },
  {
    id: 4,
    title: 'Meet My Words – Group 4',
    words: [
      makeEntry(4, 0, 'dog', 'This is a dog.'),
      makeEntry(4, 1, 'dot', 'Look at this dot.'),
      makeEntry(4, 2, 'got', 'Look! The child got a ball.'),
      makeEntry(4, 3, 'mop', 'This is a mop.'),
    ],
  },
  {
    id: 5,
    title: 'Meet My Words – Group 5',
    words: [
      makeEntry(5, 0, 'pig', 'Look at this pig.'),
      makeEntry(5, 1, 'pot', 'This is a pot.'),
      makeEntry(5, 2, 'top', 'Look at this spinning top.'),
      makeEntry(5, 3, 'nod', 'Look at the child nodding.'),
    ],
  },
  {
    id: 6,
    title: 'Meet My Words – Group 6',
    words: [
      makeEntry(6, 0, 'not', 'Not this one.'),
      makeEntry(6, 1, 'on', 'Look! The light is on.'),
      makeEntry(6, 2, 'and', 'A ball and a toy.'),
    ],
  },
];

export const STAGE2_ALL_WORDS: string[] = STAGE2_WORD_GROUPS.flatMap((g) =>
  g.words.map((w) => w.word)
);

export function getStage2WordGroup(groupId: Stage2WordGroupId): Stage2WordGroupConfig {
  return STAGE2_WORD_GROUPS.find((g) => g.id === groupId) ?? STAGE2_WORD_GROUPS[0];
}
