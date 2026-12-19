import { fisherYatesShuffle } from '../stage2/stage2Group1PictureConfig';
import type { Stage2PictureQuestion } from '../stage2/stage2PictureData';
import type { Stage2WordGroupId } from '../../store/AppContext';

export const STAGE11_PICTURE_IMAGE_MAP: Record<string, string> = {
  cake: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage11/cake.svg',
  snake: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage11/snake.svg',
  bike: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage11/bike.svg',
  home: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage11/home.svg',
  cube: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage11/cube.svg',
  blue: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage11/blue.svg',
  chair: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage10/chair.svg',
};

function makeStage11PictureItem(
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
    imageUrl: STAGE11_PICTURE_IMAGE_MAP[slug],
    bgClass: 'bg-white',
    borderClass: 'border-slate-200',
    learnWordChoices: wordChoices,
    distractorOptions: distractorWords.map((dw, idx) => {
      const dSlug = dw.toLowerCase();
      return {
        id: `${id}-d${idx + 1}`,
        word: dw.toUpperCase(),
        imageUrl: STAGE11_PICTURE_IMAGE_MAP[dSlug],
        bgClass: 'bg-white',
        borderClass: 'border-slate-200',
        isCorrect: false,
      };
    }),
  };
}

export const STAGE11_PICTURE_BANK: Stage2PictureQuestion[] = [
  makeStage11PictureItem('s11-pic-cake', 1, 'CAKE', ['CAKE', 'SNAKE', 'BIKE'], ['SNAKE', 'HOME', 'CUBE']),
  makeStage11PictureItem('s11-pic-snake', 1, 'SNAKE', ['SNAKE', 'CAKE', 'BLUE'], ['CAKE', 'BIKE', 'CHAIR']),
  makeStage11PictureItem('s11-pic-bike', 3, 'BIKE', ['BIKE', 'HOME', 'CUBE'], ['HOME', 'BLUE', 'CAKE']),
  makeStage11PictureItem('s11-pic-home', 4, 'HOME', ['HOME', 'CUBE', 'CAKE'], ['CUBE', 'SNAKE', 'CHAIR']),
  makeStage11PictureItem('s11-pic-cube', 5, 'CUBE', ['CUBE', 'BLUE', 'BIKE'], ['BLUE', 'CAKE', 'HOME']),
  makeStage11PictureItem('s11-pic-blue', 6, 'BLUE', ['BLUE', 'CUBE', 'SNAKE'], ['CHAIR', 'BIKE', 'HOME']),
  makeStage11PictureItem('s11-pic-chair', 2, 'CHAIR', ['CHAIR', 'HOME', 'CAKE'], ['CAKE', 'CUBE', 'BLUE']),
];

export function buildStage11PictureSessionQuestions(): Stage2PictureQuestion[] {
  return fisherYatesShuffle(STAGE11_PICTURE_BANK).slice(0, 5);
}
