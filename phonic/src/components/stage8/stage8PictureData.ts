import { fisherYatesShuffle } from '../stage2/stage2Group1PictureConfig';
import type { Stage2PictureQuestion } from '../stage2/stage2PictureData';
import type { Stage2WordGroupId } from '../../store/AppContext';

export const STAGE8_PICTURE_IMAGE_MAP: Record<string, string> = {
  ship: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage8/ship.svg',
  fish: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage8/fish.svg',
  chip: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage8/chip.svg',
  thin: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage8/thin.svg',
  ring: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage8/ring.svg',
  pink: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage8/pink.svg',
  when: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage8/when.svg',
};

function makeStage8PictureItem(
  id: string,
  groupId: Stage2WordGroupId,
  word: string,
  wordChoices: [string, string, string],
  distractorWords: [string, string, string]
): Stage2PictureQuestion {
  const slug = word.toLowerCase();
  return {
    id,
    groupId,
    word: word.toUpperCase(),
    slug,
    audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${slug}.mp3`,
    imageUrl: STAGE8_PICTURE_IMAGE_MAP[slug],
    bgClass: 'bg-white',
    borderClass: 'border-slate-200',
    learnWordChoices: wordChoices,
    distractorOptions: distractorWords.map((dw, idx) => {
      const dSlug = dw.toLowerCase();
      return {
        id: `${id}-d${idx + 1}-${dSlug}`,
        imageUrl: STAGE8_PICTURE_IMAGE_MAP[dSlug],
        bgClass: 'bg-white',
        borderClass: 'border-slate-200',
        isCorrect: false,
      };
    }),
  };
}

/**
 * Level 15 – Picture Recognition (5 questions per session from
 * SHIP, FISH, CHIP, THIN, RING, PINK, WHEN).
 */
export const STAGE8_LEVEL15_PICTURE_QUESTIONS: Stage2PictureQuestion[] = [
  makeStage8PictureItem('s8-pic-1-ship', 1, 'SHIP', ['SHIP', 'FISH', 'RING'], ['FISH', 'CHIP', 'RING']),
  makeStage8PictureItem('s8-pic-2-chip', 2, 'CHIP', ['CHIP', 'PINK', 'WHEN'], ['PINK', 'THIN', 'WHEN']),
  makeStage8PictureItem('s8-pic-3-thin', 3, 'THIN', ['THIN', 'SHIP', 'RING'], ['SHIP', 'RING', 'FISH']),
  makeStage8PictureItem('s8-pic-4-ring', 4, 'RING', ['RING', 'PINK', 'CHIP'], ['PINK', 'WHEN', 'CHIP']),
  makeStage8PictureItem('s8-pic-5-pink', 5, 'PINK', ['PINK', 'WHEN', 'SHIP'], ['WHEN', 'FISH', 'SHIP']),
];

export const STAGE8_RECOMMENDED_PICTURE_WORDS = [
  'ship',
  'fish',
  'chip',
  'thin',
  'ring',
  'pink',
  'when',
] as const;

export function buildRandomizedStage8PictureOptions(
  questions: readonly Stage2PictureQuestion[]
): Record<string, Stage2PictureQuestion['distractorOptions']> {
  const slots = fisherYatesShuffle([0, 1, 2, 3, 0]);
  const out: Record<string, Stage2PictureQuestion['distractorOptions']> = {};
  questions.forEach((q, idx) => {
    const distractors = fisherYatesShuffle(q.distractorOptions);
    const arranged = [...distractors];
    arranged.splice(slots[idx] ?? 0, 0, {
      id: `${q.id}-correct-${q.slug}`,
      imageUrl: q.imageUrl,
      bgClass: q.bgClass,
      borderClass: q.borderClass,
      isCorrect: true,
    });
    out[q.id] = arranged;
  });
  return out;
}
