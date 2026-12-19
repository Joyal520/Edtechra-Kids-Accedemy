import { fisherYatesShuffle } from '../stage2/stage2Group1PictureConfig';
import type { Stage2PictureQuestion } from '../stage2/stage2PictureData';
import type { Stage2WordGroupId } from '../../store/AppContext';

export const STAGE6_PICTURE_IMAGE_MAP: Record<string, string> = {
  puff: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage6/puff.svg',
  bell: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage6/bell.svg',
  kiss: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage6/kiss.svg',
  duck: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage6/duck.svg',
  sock: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage6/sock.svg',
};

function makeStage6PictureItem(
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
    imageUrl: STAGE6_PICTURE_IMAGE_MAP[slug],
    bgClass: 'bg-white',
    borderClass: 'border-slate-200',
    learnWordChoices: wordChoices,
    distractorOptions: distractorWords.map((dw, idx) => {
      const dSlug = dw.toLowerCase();
      return {
        id: `${id}-d${idx + 1}-${dSlug}`,
        imageUrl: STAGE6_PICTURE_IMAGE_MAP[dSlug],
        bgClass: 'bg-white',
        borderClass: 'border-slate-200',
        isCorrect: false,
      };
    }),
  };
}

/** Level 15 – Picture Recognition (exact 5 target words: PUFF, BELL, KISS, DUCK, SOCK) */
export const STAGE6_LEVEL15_PICTURE_QUESTIONS: Stage2PictureQuestion[] = [
  makeStage6PictureItem('s6-pic-1-puff', 1, 'PUFF', ['PUFF', 'BELL', 'DUCK'], ['BELL', 'DUCK', 'SOCK']),
  makeStage6PictureItem('s6-pic-2-bell', 2, 'BELL', ['BELL', 'KISS', 'SOCK'], ['KISS', 'SOCK', 'PUFF']),
  makeStage6PictureItem('s6-pic-3-kiss', 3, 'KISS', ['KISS', 'DUCK', 'PUFF'], ['DUCK', 'PUFF', 'BELL']),
  makeStage6PictureItem('s6-pic-4-duck', 5, 'DUCK', ['DUCK', 'SOCK', 'BELL'], ['SOCK', 'BELL', 'KISS']),
  makeStage6PictureItem('s6-pic-5-sock', 5, 'SOCK', ['SOCK', 'PUFF', 'KISS'], ['PUFF', 'KISS', 'DUCK']),
];

export function buildRandomizedStage6PictureOptions(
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
