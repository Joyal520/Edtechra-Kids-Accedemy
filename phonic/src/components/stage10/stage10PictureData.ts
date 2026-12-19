import { fisherYatesShuffle } from '../stage2/stage2Group1PictureConfig';
import type { Stage2PictureQuestion } from '../stage2/stage2PictureData';
import type { Stage2WordGroupId } from '../../store/AppContext';

export const STAGE10_PICTURE_IMAGE_MAP: Record<string, string> = {
  car: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage10/car.svg',
  shark: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage10/shark.svg',
  horse: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage10/horse.svg',
  farmer: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage10/farmer.svg',
  cow: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage10/cow.svg',
  coin: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage10/coin.svg',
  chair: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage10/chair.svg',
  hair: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage10/hair.svg',
  moon: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage9/moon.svg',
};

function makeStage10PictureItem(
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
    imageUrl: STAGE10_PICTURE_IMAGE_MAP[slug],
    bgClass: 'bg-white',
    borderClass: 'border-slate-200',
    learnWordChoices: wordChoices,
    distractorOptions: distractorWords.map((dw, idx) => {
      const dSlug = dw.toLowerCase();
      return {
        id: `${id}-d${idx + 1}-${dSlug}`,
        imageUrl: STAGE10_PICTURE_IMAGE_MAP[dSlug],
        bgClass: 'bg-white',
        borderClass: 'border-slate-200',
        isCorrect: false,
      };
    }),
  };
}

/**
 * Level 21 – Picture Recognition (5 questions from
 * CAR, SHARK, HORSE, FARMER, COW, COIN, CHAIR, HAIR, MOON).
 */
export const STAGE10_LEVEL21_PICTURE_QUESTIONS: Stage2PictureQuestion[] = [
  makeStage10PictureItem('s10-pic-1-car', 1, 'CAR', ['CAR', 'SHARK', 'COW'], ['SHARK', 'HORSE', 'COW']),
  makeStage10PictureItem('s10-pic-2-horse', 2, 'HORSE', ['HORSE', 'FARMER', 'COIN'], ['FARMER', 'COW', 'COIN']),
  makeStage10PictureItem('s10-pic-3-cow', 5, 'COW', ['COW', 'COIN', 'CHAIR'], ['COIN', 'CHAIR', 'CAR']),
  makeStage10PictureItem('s10-pic-4-coin', 6, 'COIN', ['COIN', 'HAIR', 'MOON'], ['HAIR', 'MOON', 'SHARK']),
  makeStage10PictureItem('s10-pic-5-chair', 6, 'CHAIR', ['CHAIR', 'CAR', 'FARMER'], ['CAR', 'FARMER', 'HORSE']),
];

export const STAGE10_RECOMMENDED_PICTURE_WORDS = [
  'car',
  'shark',
  'horse',
  'farmer',
  'cow',
  'coin',
  'chair',
  'hair',
  'moon',
] as const;

export function buildRandomizedStage10PictureOptions(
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
