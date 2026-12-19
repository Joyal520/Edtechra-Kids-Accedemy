import { fisherYatesShuffle } from '../stage2/stage2Group1PictureConfig';
import type { Stage2PictureQuestion } from '../stage2/stage2PictureData';
import type { Stage2WordGroupId } from '../../store/AppContext';

export const STAGE7_PICTURE_IMAGE_MAP: Record<string, string> = {
  stop: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage7/stop.svg',
  frog: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage7/frog.svg',
  hand: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage7/hand.svg',
  jump: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage7/jump.svg',
  lamp: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage7/lamp.svg',
  duck: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage6/duck.svg',
  plant: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage7/plant.svg',
  stamp: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage7/stamp.svg',
  boxes: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage7/boxes.svg',
  cats: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage7/cats.svg',
};

function makeStage7PictureItem(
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
    imageUrl: STAGE7_PICTURE_IMAGE_MAP[slug],
    bgClass: 'bg-white',
    borderClass: 'border-slate-200',
    learnWordChoices: wordChoices,
    distractorOptions: distractorWords.map((dw, idx) => {
      const dSlug = dw.toLowerCase();
      return {
        id: `${id}-d${idx + 1}-${dSlug}`,
        imageUrl: STAGE7_PICTURE_IMAGE_MAP[dSlug],
        bgClass: 'bg-white',
        borderClass: 'border-slate-200',
        isCorrect: false,
      };
    }),
  };
}

/**
 * Level 23 – Picture Recognition (5 questions per session using
 * STOP, FROG, HAND, JUMP, LAMP, DUCK, PLANT, STAMP, BOXES, CATS).
 */
export const STAGE7_LEVEL23_PICTURE_QUESTIONS: Stage2PictureQuestion[] = [
  makeStage7PictureItem('s7-pic-1-stop', 1, 'STOP', ['STOP', 'FROG', 'LAMP'], ['FROG', 'HAND', 'LAMP']),
  makeStage7PictureItem('s7-pic-2-frog', 2, 'FROG', ['FROG', 'DUCK', 'PLANT'], ['DUCK', 'JUMP', 'PLANT']),
  makeStage7PictureItem('s7-pic-3-hand', 4, 'HAND', ['HAND', 'STAMP', 'BOXES'], ['STAMP', 'STOP', 'BOXES']),
  makeStage7PictureItem('s7-pic-4-plant', 6, 'PLANT', ['PLANT', 'LAMP', 'CATS'], ['LAMP', 'CATS', 'FROG']),
  makeStage7PictureItem('s7-pic-5-boxes', 5, 'BOXES', ['BOXES', 'CATS', 'STAMP'], ['CATS', 'JUMP', 'STAMP']),
];

export const STAGE7_RECOMMENDED_PICTURE_WORDS = [
  'stop',
  'frog',
  'hand',
  'jump',
  'lamp',
  'duck',
  'plant',
  'stamp',
  'boxes',
  'cats',
] as const;

export function buildRandomizedStage7PictureOptions(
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
