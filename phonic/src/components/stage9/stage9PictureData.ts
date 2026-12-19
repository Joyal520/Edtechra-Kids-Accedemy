import { fisherYatesShuffle } from '../stage2/stage2Group1PictureConfig';
import type { Stage2PictureQuestion } from '../stage2/stage2PictureData';
import type { Stage2WordGroupId } from '../../store/AppContext';

export const STAGE9_PICTURE_IMAGE_MAP: Record<string, string> = {
  rain: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage9/rain.svg',
  snail: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage9/snail.svg',
  tree: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage9/tree.svg',
  night: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage9/night.svg',
  boat: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage9/boat.svg',
  moon: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage9/moon.svg',
  book: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage9/book.svg',
  spoon: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage9/spoon.svg',
};

function makeStage9PictureItem(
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
    imageUrl: STAGE9_PICTURE_IMAGE_MAP[slug],
    bgClass: 'bg-white',
    borderClass: 'border-slate-200',
    learnWordChoices: wordChoices,
    distractorOptions: distractorWords.map((dw, idx) => {
      const dSlug = dw.toLowerCase();
      return {
        id: `${id}-d${idx + 1}-${dSlug}`,
        imageUrl: STAGE9_PICTURE_IMAGE_MAP[dSlug],
        bgClass: 'bg-white',
        borderClass: 'border-slate-200',
        isCorrect: false,
      };
    }),
  };
}

/**
 * Level 15 – Picture Recognition (5 questions from RAIN, SNAIL, TREE, NIGHT, BOAT, MOON, BOOK, SPOON).
 */
export const STAGE9_LEVEL15_PICTURE_QUESTIONS: Stage2PictureQuestion[] = [
  makeStage9PictureItem('s9-pic-1-rain', 1, 'RAIN', ['RAIN', 'TREE', 'BOAT'], ['TREE', 'BOAT', 'MOON']),
  makeStage9PictureItem('s9-pic-2-tree', 2, 'TREE', ['TREE', 'SNAIL', 'BOOK'], ['SNAIL', 'NIGHT', 'BOOK']),
  makeStage9PictureItem('s9-pic-3-night', 3, 'NIGHT', ['NIGHT', 'MOON', 'SPOON'], ['MOON', 'RAIN', 'SPOON']),
  makeStage9PictureItem('s9-pic-4-boat', 4, 'BOAT', ['BOAT', 'BOOK', 'SNAIL'], ['BOOK', 'SPOON', 'RAIN']),
  makeStage9PictureItem('s9-pic-5-book', 6, 'BOOK', ['BOOK', 'MOON', 'TREE'], ['MOON', 'BOAT', 'TREE']),
];

export const STAGE9_RECOMMENDED_PICTURE_WORDS = [
  'rain',
  'snail',
  'tree',
  'night',
  'boat',
  'moon',
  'book',
  'spoon',
] as const;

export function buildRandomizedStage9PictureOptions(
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
