import { fisherYatesShuffle } from '../stage2/stage2Group1PictureConfig';
import type { Stage2PictureQuestion } from '../stage2/stage2PictureData';
import type { Stage2WordGroupId } from '../../store/AppContext';

export const STAGE14_PICTURE_IMAGE_MAP: Record<string, string> = {
  rabbit: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage14/rabbit.svg',
  rainbow: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage14/rainbow.svg',
  football: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage14/football.svg',
  cupcake: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage14/cupcake.svg',
  bedroom: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage14/bedroom.svg',
  butterfly: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage14/butterfly.svg',
  animal: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage14/animal.svg',
  pencil: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage14/pencil.svg',
};

function makePic(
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
    imageUrl: STAGE14_PICTURE_IMAGE_MAP[slug],
    bgClass: 'bg-white',
    borderClass: 'border-slate-200',
    learnWordChoices: wordChoices,
    distractorOptions: distractorWords.map((dw, idx) => ({
      id: `${id}-d${idx + 1}`,
      word: dw.toUpperCase(),
      imageUrl: STAGE14_PICTURE_IMAGE_MAP[dw.toLowerCase()],
      bgClass: 'bg-white',
      borderClass: 'border-slate-200',
      isCorrect: false,
    })),
  };
}

export const STAGE14_PICTURE_BANK: Stage2PictureQuestion[] = [
  makePic('s14-pic-rabbit', 1, 'RABBIT', ['RABBIT', 'ANIMAL', 'BUTTERFLY'], ['ANIMAL', 'BUTTERFLY', 'PENCIL']),
  makePic('s14-pic-rainbow', 2, 'RAINBOW', ['RAINBOW', 'CUPCAKE', 'FOOTBALL'], ['CUPCAKE', 'FOOTBALL', 'BEDROOM']),
  makePic('s14-pic-football', 2, 'FOOTBALL', ['FOOTBALL', 'RAINBOW', 'BEDROOM'], ['RAINBOW', 'RABBIT', 'PENCIL']),
  makePic('s14-pic-cupcake', 3, 'CUPCAKE', ['CUPCAKE', 'RAINBOW', 'PENCIL'], ['RAINBOW', 'ANIMAL', 'BEDROOM']),
  makePic('s14-pic-bedroom', 3, 'BEDROOM', ['BEDROOM', 'FOOTBALL', 'CUPCAKE'], ['FOOTBALL', 'BUTTERFLY', 'RABBIT']),
  makePic('s14-pic-butterfly', 4, 'BUTTERFLY', ['BUTTERFLY', 'RABBIT', 'RAINBOW'], ['RABBIT', 'PENCIL', 'CUPCAKE']),
  makePic('s14-pic-animal', 5, 'ANIMAL', ['ANIMAL', 'RABBIT', 'FOOTBALL'], ['RABBIT', 'BEDROOM', 'RAINBOW']),
  makePic('s14-pic-pencil', 6, 'PENCIL', ['PENCIL', 'CUPCAKE', 'BEDROOM'], ['CUPCAKE', 'BUTTERFLY', 'ANIMAL']),
];

export function buildStage14PictureSessionQuestions(): Stage2PictureQuestion[] {
  return fisherYatesShuffle(STAGE14_PICTURE_BANK).slice(0, 5);
}
