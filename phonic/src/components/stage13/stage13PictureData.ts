import { fisherYatesShuffle } from '../stage2/stage2Group1PictureConfig';
import type { Stage2PictureQuestion } from '../stage2/stage2PictureData';
import type { Stage2WordGroupId } from '../../store/AppContext';

export const STAGE13_PICTURE_IMAGE_MAP: Record<string, string> = {
  jam: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage5/jam.svg',
  giant: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage13/giant.svg',
  bridge: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage13/bridge.svg',
  sun: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage13/sun.svg',
  phone: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage13/phone.svg',
  knee: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage13/knee.svg',
  wrap: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage13/wrap.svg',
  lamb: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage13/lamb.svg',
  duck: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage6/duck.svg',
  chip: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage8/chip.svg',
  ship: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage8/ship.svg',
  vision: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage13/vision.svg',
  zip: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage5/zip.svg',
  table: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/images/stage13/table.svg',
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
    imageUrl: STAGE13_PICTURE_IMAGE_MAP[slug],
    bgClass: 'bg-white',
    borderClass: 'border-slate-200',
    learnWordChoices: wordChoices,
    distractorOptions: distractorWords.map((dw, idx) => ({
      id: `${id}-d${idx + 1}`,
      word: dw.toUpperCase(),
      imageUrl: STAGE13_PICTURE_IMAGE_MAP[dw.toLowerCase()],
      bgClass: 'bg-white',
      borderClass: 'border-slate-200',
      isCorrect: false,
    })),
  };
}

export const STAGE13_PICTURE_BANK: Stage2PictureQuestion[] = [
  makePic('s13-pic-jam', 1, 'JAM', ['JAM', 'GIANT', 'BRIDGE'], ['GIANT', 'SUN', 'DUCK']),
  makePic('s13-pic-giant', 1, 'GIANT', ['GIANT', 'BRIDGE', 'LAMB'], ['BRIDGE', 'PHONE', 'TABLE']),
  makePic('s13-pic-bridge', 1, 'BRIDGE', ['BRIDGE', 'SHIP', 'TABLE'], ['SHIP', 'DUCK', 'ZIP']),
  makePic('s13-pic-sun', 2, 'SUN', ['SUN', 'PHONE', 'LAMB'], ['PHONE', 'JAM', 'CHIP']),
  makePic('s13-pic-phone', 3, 'PHONE', ['PHONE', 'VISION', 'ZIP'], ['VISION', 'WRAP', 'TABLE']),
  makePic('s13-pic-knee', 4, 'KNEE', ['KNEE', 'WRAP', 'LAMB'], ['WRAP', 'SUN', 'CHIP']),
  makePic('s13-pic-wrap', 5, 'WRAP', ['WRAP', 'TABLE', 'JAM'], ['TABLE', 'KNEE', 'DUCK']),
  makePic('s13-pic-lamb', 6, 'LAMB', ['LAMB', 'DUCK', 'SHIP'], ['DUCK', 'GIANT', 'ZIP']),
  makePic('s13-pic-duck', 6, 'DUCK', ['DUCK', 'CHIP', 'SHIP'], ['CHIP', 'LAMB', 'SUN']),
  makePic('s13-pic-chip', 6, 'CHIP', ['CHIP', 'DUCK', 'JAM'], ['DUCK', 'PHONE', 'VISION']),
  makePic('s13-pic-ship', 6, 'SHIP', ['SHIP', 'BRIDGE', 'ZIP'], ['BRIDGE', 'WRAP', 'LAMB']),
  makePic('s13-pic-vision', 5, 'VISION', ['VISION', 'PHONE', 'SUN'], ['PHONE', 'KNEE', 'TABLE']),
  makePic('s13-pic-zip', 4, 'ZIP', ['ZIP', 'JAM', 'SHIP'], ['JAM', 'GIANT', 'CHIP']),
  makePic('s13-pic-table', 3, 'TABLE', ['TABLE', 'BRIDGE', 'WRAP'], ['BRIDGE', 'LAMB', 'DUCK']),
];

export function buildStage13PictureSessionQuestions(): Stage2PictureQuestion[] {
  return fisherYatesShuffle(STAGE13_PICTURE_BANK).slice(0, 5);
}
