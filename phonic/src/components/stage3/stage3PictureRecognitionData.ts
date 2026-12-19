import { fisherYatesShuffle } from '../stage2/stage2Group1PictureConfig';
import type { Stage2PictureQuestion } from '../stage2/stage2PictureData';
import type { Stage2WordGroupId } from '../../store/AppContext';

export const STAGE3_PICTURE_IMAGE_MAP: Record<string, string> = {
  cat: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage3/cat.svg',
  kid: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage3/kid.svg',
  pen: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage3/pen.svg',
  cup: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage3/cup.svg',
  sun: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/picture-recognition/sun/sun.webp',
  dog: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/dog.svg',
  pig: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage2/pig.jpg',
  bug: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage3/bug.svg',
  net: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage3/net.svg',
  cap: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage3/cap.svg',
};

function makeStage3PictureItem(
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
    imageUrl: STAGE3_PICTURE_IMAGE_MAP[slug],
    bgClass: 'bg-white',
    borderClass: 'border-slate-200',
    learnWordChoices: wordChoices,
    distractorOptions: distractorWords.map((dw, idx) => {
      const dSlug = dw.toLowerCase();
      return {
        id: `${id}-d${idx + 1}-${dSlug}`,
        imageUrl: STAGE3_PICTURE_IMAGE_MAP[dSlug],
        bgClass: 'bg-white',
        borderClass: 'border-slate-200',
        isCorrect: false,
      };
    }),
  };
}

/** Level 15 – Picture Recognition (exact 5 target words: CAT, KID, PEN, CUP, SUN) */
export const STAGE3_LEVEL15_PICTURE_QUESTIONS: Stage2PictureQuestion[] = [
  makeStage3PictureItem('s3-pic-1-cat', 1, 'CAT', ['CAT', 'DOG', 'CUP'], ['DOG', 'CUP', 'SUN']),
  makeStage3PictureItem('s3-pic-2-kid', 2, 'KID', ['KID', 'PIG', 'CAT'], ['PIG', 'CAT', 'BUG']),
  makeStage3PictureItem('s3-pic-3-pen', 3, 'PEN', ['PEN', 'NET', 'CUP'], ['NET', 'CUP', 'SUN']),
  makeStage3PictureItem('s3-pic-4-cup', 4, 'CUP', ['CUP', 'CAP', 'CAT'], ['CAP', 'CAT', 'PEN']),
  makeStage3PictureItem('s3-pic-5-sun', 5, 'SUN', ['SUN', 'BUG', 'DOG'], ['BUG', 'DOG', 'KID']),
];

export const STAGE3_IMAGE_RECOGNITION_ITEMS = STAGE3_LEVEL15_PICTURE_QUESTIONS.map((q) => ({
  id: q.id,
  word: q.word,
  slug: q.slug,
  displayWord: q.word,
  targetImage: q.imageUrl ?? '',
  audioUrl: q.audioUrl,
}));

export function buildRandomizedStage3Challenge() {
  const byQ = buildRandomizedStage3PictureOptions(STAGE3_LEVEL15_PICTURE_QUESTIONS);
  return STAGE3_LEVEL15_PICTURE_QUESTIONS.map((q) => ({
    item: {
      id: q.id,
      word: q.word,
      slug: q.slug,
      displayWord: q.word,
      targetImage: q.imageUrl ?? '',
      audioUrl: q.audioUrl,
    },
    options: (byQ[q.id] ?? []).map((o) => ({
      id: o.id,
      imageUrl: o.imageUrl ?? '',
      isCorrect: o.isCorrect,
    })),
  }));
}

export function buildRandomizedStage3PictureOptions(
  questions: readonly Stage2PictureQuestion[]
): Record<string, Stage2PictureQuestion['distractorOptions']> {
  const slots = fisherYatesShuffle([0, 1, 2, 3, 0]);
  const out: Record<string, Stage2PictureQuestion['distractorOptions']> = {};
  questions.forEach((q, idx) => {
    const distractors = fisherYatesShuffle(q.distractorOptions);
    const arranged = [...distractors];
    arranged.splice(slots[idx], 0, {
      id: `${q.id}-target`,
      imageUrl: q.imageUrl,
      bgClass: q.bgClass,
      borderClass: q.borderClass,
      isCorrect: true,
    });
    out[q.id] = arranged;
  });
  return out;
}
