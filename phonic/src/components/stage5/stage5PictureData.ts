import { fisherYatesShuffle } from '../stage2/stage2Group1PictureConfig';
import type { Stage2PictureQuestion } from '../stage2/stage2PictureData';
import type { Stage2WordGroupId } from '../../store/AppContext';

export const STAGE5_PICTURE_IMAGE_MAP: Record<string, string> = {
  jam: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage5/jam.svg',
  van: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage5/van.svg',
  wig: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage5/wig.svg',
  zip: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage5/zip.svg',
  box: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage5/box.svg',
  quilt: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage5/quilt.svg',
};

function makeStage5PictureItem(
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
    imageUrl: STAGE5_PICTURE_IMAGE_MAP[slug],
    bgClass: 'bg-white',
    borderClass: 'border-slate-200',
    learnWordChoices: wordChoices,
    distractorOptions: distractorWords.map((dw, idx) => {
      const dSlug = dw.toLowerCase();
      return {
        id: `${id}-d${idx + 1}-${dSlug}`,
        imageUrl: STAGE5_PICTURE_IMAGE_MAP[dSlug],
        bgClass: 'bg-white',
        borderClass: 'border-slate-200',
        isCorrect: false,
      };
    }),
  };
}

/** Level 17 – Picture Recognition (exact 6 target words: JAM, VAN, WIG, ZIP, BOX, QUILT) */
export const STAGE5_LEVEL17_PICTURE_QUESTIONS: Stage2PictureQuestion[] = [
  makeStage5PictureItem('s5-pic-1-jam', 1, 'JAM', ['JAM', 'VAN', 'BOX'], ['VAN', 'BOX', 'WIG']),
  makeStage5PictureItem('s5-pic-2-van', 2, 'VAN', ['VAN', 'ZIP', 'QUILT'], ['ZIP', 'QUILT', 'JAM']),
  makeStage5PictureItem('s5-pic-3-wig', 3, 'WIG', ['WIG', 'BOX', 'VAN'], ['BOX', 'VAN', 'ZIP']),
  makeStage5PictureItem('s5-pic-4-zip', 5, 'ZIP', ['ZIP', 'JAM', 'QUILT'], ['JAM', 'QUILT', 'VAN']),
  makeStage5PictureItem('s5-pic-5-box', 6, 'BOX', ['BOX', 'WIG', 'JAM'], ['WIG', 'JAM', 'QUILT']),
  makeStage5PictureItem('s5-pic-6-quilt', 6, 'QUILT', ['QUILT', 'ZIP', 'VAN'], ['ZIP', 'VAN', 'BOX']),
];

export function buildRandomizedStage5PictureOptions(
  questions: readonly Stage2PictureQuestion[]
): Record<string, Stage2PictureQuestion['distractorOptions']> {
  const slots = fisherYatesShuffle([0, 1, 2, 3, 0, 2]);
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
