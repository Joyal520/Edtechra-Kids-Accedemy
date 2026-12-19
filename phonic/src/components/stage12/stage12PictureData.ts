import { fisherYatesShuffle } from '../stage2/stage2Group1PictureConfig';
import type { Stage2PictureQuestion } from '../stage2/stage2PictureData';
import type { Stage2WordGroupId } from '../../store/AppContext';

export const STAGE12_PICTURE_IMAGE_MAP: Record<string, string> = {
  rain: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage9/rain.svg',
  cake: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage11/cake.svg',
  feet: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage12/feet.svg',
  pie: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage12/pie.svg',
  boat: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage9/boat.svg',
  moon: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage9/moon.svg',
  cow: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage10/cow.svg',
  fork: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage12/fork.svg',
  hair: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage10/hair.svg',
  deer: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage12/deer.svg',
  coin: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage10/coin.svg',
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
    imageUrl: STAGE12_PICTURE_IMAGE_MAP[slug],
    bgClass: 'bg-white',
    borderClass: 'border-slate-200',
    learnWordChoices: wordChoices,
    distractorOptions: distractorWords.map((dw, idx) => ({
      id: `${id}-d${idx + 1}`,
      word: dw.toUpperCase(),
      imageUrl: STAGE12_PICTURE_IMAGE_MAP[dw.toLowerCase()],
      bgClass: 'bg-white',
      borderClass: 'border-slate-200',
      isCorrect: false,
    })),
  };
}

export const STAGE12_PICTURE_BANK: Stage2PictureQuestion[] = [
  makePic('s12-pic-rain', 1, 'RAIN', ['RAIN', 'CAKE', 'BOAT'], ['CAKE', 'BOAT', 'COIN']),
  makePic('s12-pic-cake', 1, 'CAKE', ['CAKE', 'PIE', 'MOON'], ['PIE', 'MOON', 'FORK']),
  makePic('s12-pic-feet', 2, 'FEET', ['FEET', 'HAIR', 'DEER'], ['HAIR', 'DEER', 'COW']),
  makePic('s12-pic-pie', 3, 'PIE', ['PIE', 'CAKE', 'COIN'], ['CAKE', 'RAIN', 'FORK']),
  makePic('s12-pic-boat', 4, 'BOAT', ['BOAT', 'MOON', 'RAIN'], ['MOON', 'COW', 'DEER']),
  makePic('s12-pic-moon', 5, 'MOON', ['MOON', 'BOAT', 'PIE'], ['BOAT', 'HAIR', 'COIN']),
  makePic('s12-pic-cow', 6, 'COW', ['COW', 'DEER', 'FEET'], ['DEER', 'FORK', 'CAKE']),
  makePic('s12-pic-fork', 6, 'FORK', ['FORK', 'COIN', 'BOAT'], ['COIN', 'FEET', 'RAIN']),
  makePic('s12-pic-hair', 6, 'HAIR', ['HAIR', 'FEET', 'COW'], ['FEET', 'PIE', 'MOON']),
  makePic('s12-pic-deer', 6, 'DEER', ['DEER', 'COW', 'HAIR'], ['COW', 'RAIN', 'FORK']),
  makePic('s12-pic-coin', 5, 'COIN', ['COIN', 'FORK', 'PIE'], ['FORK', 'CAKE', 'BOAT']),
];

export function buildStage12PictureSessionQuestions(): Stage2PictureQuestion[] {
  return fisherYatesShuffle(STAGE12_PICTURE_BANK).slice(0, 5);
}
