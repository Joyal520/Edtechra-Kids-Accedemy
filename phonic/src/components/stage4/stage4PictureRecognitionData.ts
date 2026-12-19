import { fisherYatesShuffle } from '../stage2/stage2Group1PictureConfig';
import type { Stage2PictureQuestion } from '../stage2/stage2PictureData';
import type { Stage2WordGroupId } from '../../store/AppContext';

export const STAGE4_PICTURE_IMAGE_MAP: Record<string, string> = {
  rat: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage4/rat.svg',
  hat: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage4/hat.svg',
  bag: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage4/bag.svg',
  fan: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage4/fan.svg',
  leg: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage4/leg.svg',
  cat: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage3/cat.svg',
  hen: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage4/hen.svg',
  bat: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage4/bat.svg',
};

function makeStage4PictureItem(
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
    imageUrl: STAGE4_PICTURE_IMAGE_MAP[slug],
    bgClass: 'bg-white',
    borderClass: 'border-slate-200',
    learnWordChoices: wordChoices,
    distractorOptions: distractorWords.map((dw, idx) => {
      const dSlug = dw.toLowerCase();
      return {
        id: `${id}-d${idx + 1}-${dSlug}`,
        imageUrl: STAGE4_PICTURE_IMAGE_MAP[dSlug],
        bgClass: 'bg-white',
        borderClass: 'border-slate-200',
        isCorrect: false,
      };
    }),
  };
}

/** Level 15 – Picture Recognition (exact 5 target words: RAT, HAT, BAG, FAN, LEG) */
export const STAGE4_LEVEL15_PICTURE_QUESTIONS: Stage2PictureQuestion[] = [
  makeStage4PictureItem('s4-pic-1-rat', 1, 'RAT', ['RAT', 'CAT', 'HEN'], ['CAT', 'HEN', 'BAG']),
  makeStage4PictureItem('s4-pic-2-hat', 2, 'HAT', ['HAT', 'BAT', 'FAN'], ['BAT', 'FAN', 'LEG']),
  makeStage4PictureItem('s4-pic-3-bag', 3, 'BAG', ['BAG', 'HAT', 'RAT'], ['HAT', 'RAT', 'FAN']),
  makeStage4PictureItem('s4-pic-4-fan', 4, 'FAN', ['FAN', 'LEG', 'BAG'], ['LEG', 'BAG', 'RAT']),
  makeStage4PictureItem('s4-pic-5-leg', 5, 'LEG', ['LEG', 'HEN', 'HAT'], ['HEN', 'HAT', 'BAG']),
];

export const STAGE4_PICTURE_ITEMS = STAGE4_LEVEL15_PICTURE_QUESTIONS.map((q) => ({
  id: q.id,
  word: q.word,
  slug: q.slug,
  displayWord: q.word,
  targetImage: q.imageUrl ?? '',
  audioUrl: q.audioUrl,
}));

export function buildRandomizedStage4Challenge() {
  const byQ = buildRandomizedStage4PictureOptions(STAGE4_LEVEL15_PICTURE_QUESTIONS);
  return STAGE4_LEVEL15_PICTURE_QUESTIONS.map((q) => ({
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

export function buildRandomizedStage4PictureOptions(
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
