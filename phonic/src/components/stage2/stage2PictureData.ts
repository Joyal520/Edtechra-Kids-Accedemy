import type { Stage2WordGroupId } from '../../store/AppContext';
import { STAGE2_WORD_IMAGE_MAP } from './stage2WordGroups';
import { fisherYatesShuffle } from './stage2Group1PictureConfig';

export interface Stage2VisualOption {
  id: string;
  imageUrl?: string;
  emoji?: string;
  bgClass?: string;
  borderClass?: string;
  isCorrect: boolean;
}

export interface Stage2PictureQuestion {
  id: string;
  groupId: Stage2WordGroupId;
  word: string;
  slug: string;
  audioUrl: string;
  imageUrl?: string;
  emoji?: string;
  bgClass?: string;
  borderClass?: string;
  learnWordChoices: [string, string, string];
  distractorOptions: Stage2VisualOption[];
}

function makePictureItem(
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
    imageUrl: STAGE2_WORD_IMAGE_MAP[slug],
    bgClass: 'bg-white',
    borderClass: 'border-slate-200',
    learnWordChoices: wordChoices,
    distractorOptions: distractorWords.map((dw, idx) => {
      const dSlug = dw.toLowerCase();
      return {
        id: `${id}-d${idx + 1}-${dSlug}`,
        imageUrl: STAGE2_WORD_IMAGE_MAP[dSlug],
        bgClass: 'bg-white',
        borderClass: 'border-slate-200',
        isCorrect: false,
      };
    }),
  };
}

/** Level 15 – Picture Recognition (exact 5 target words: MAN, MAP, DOG, PIG, MAT) */
export const STAGE2_LEVEL15_PICTURE_QUESTIONS: Stage2PictureQuestion[] = [
  makePictureItem('s2-pic-1-man', 1, 'MAN', ['MAN', 'DOG', 'MAP'], ['DOG', 'MAP', 'PIG']),
  makePictureItem('s2-pic-2-map', 1, 'MAP', ['MAP', 'MAT', 'PIG'], ['MAT', 'PIG', 'DOG']),
  makePictureItem('s2-pic-3-dog', 4, 'DOG', ['DOG', 'PIG', 'MAN'], ['PIG', 'MAN', 'MAT']),
  makePictureItem('s2-pic-4-pig', 5, 'PIG', ['PIG', 'MAP', 'DOG'], ['MAP', 'DOG', 'MAN']),
  makePictureItem('s2-pic-5-mat', 1, 'MAT', ['MAT', 'PIG', 'MAP'], ['PIG', 'MAP', 'DOG']),
];

export const LEVEL8_ALL_PICTURE_QUESTIONS: Stage2PictureQuestion[] = STAGE2_LEVEL15_PICTURE_QUESTIONS;

export const STAGE2_PICTURE_ITEMS_BY_GROUP: Record<Stage2WordGroupId, Stage2PictureQuestion[]> = {
  1: [STAGE2_LEVEL15_PICTURE_QUESTIONS[0], STAGE2_LEVEL15_PICTURE_QUESTIONS[1], STAGE2_LEVEL15_PICTURE_QUESTIONS[4]],
  2: [STAGE2_LEVEL15_PICTURE_QUESTIONS[0], STAGE2_LEVEL15_PICTURE_QUESTIONS[1], STAGE2_LEVEL15_PICTURE_QUESTIONS[4]],
  3: [STAGE2_LEVEL15_PICTURE_QUESTIONS[2], STAGE2_LEVEL15_PICTURE_QUESTIONS[3], STAGE2_LEVEL15_PICTURE_QUESTIONS[0]],
  4: [STAGE2_LEVEL15_PICTURE_QUESTIONS[2]],
  5: [STAGE2_LEVEL15_PICTURE_QUESTIONS[3]],
  6: [STAGE2_LEVEL15_PICTURE_QUESTIONS[0], STAGE2_LEVEL15_PICTURE_QUESTIONS[2], STAGE2_LEVEL15_PICTURE_QUESTIONS[3]],
};

export function buildRandomizedStage2PictureOptions(
  questions: readonly Stage2PictureQuestion[]
): Record<string, Stage2VisualOption[]> {
  const baseSlots = [0, 1, 2, 3];
  const balancedBase = questions.length >= 8 ? [...baseSlots, ...baseSlots] : [];
  const remainingCount = Math.max(0, questions.length - balancedBase.length);
  const extraSlots: number[] = [];
  while (extraSlots.length < remainingCount) {
    extraSlots.push(...fisherYatesShuffle(baseSlots));
  }
  const schedule = fisherYatesShuffle([
    ...balancedBase,
    ...extraSlots.slice(0, remainingCount),
  ]);

  const out: Record<string, Stage2VisualOption[]> = {};
  questions.forEach((q, idx) => {
    const targetSlot = schedule[idx];
    const distractors = fisherYatesShuffle(q.distractorOptions);
    const correct: Stage2VisualOption = {
      id: `${q.id}-target`,
      imageUrl: q.imageUrl,
      emoji: q.emoji,
      bgClass: q.bgClass,
      borderClass: q.borderClass,
      isCorrect: true,
    };
    const arranged = [...distractors];
    arranged.splice(targetSlot, 0, correct);
    out[q.id] = arranged;
  });

  return out;
}
