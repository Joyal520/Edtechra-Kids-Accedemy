import { STAGE2_WORD_AUDIO_MAP } from './stage2WordGroups';

export interface Group1PictureItem {
  id: string;
  word: string; // Uppercase e.g. 'CAT'
  slug: string; // Lowercase e.g. 'cat'
  audioUrl: string;
  targetImage: string;
  distractorImages: [string, string, string];
  learnWordChoices: [string, string, string];
}

function pic(
  index: number,
  word: string,
  learnDistractors: [string, string]
): Group1PictureItem {
  const slug = word.toLowerCase();
  const base = `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-2/group-1/picture-recognition/${slug}`;
  const audioUrl = STAGE2_WORD_AUDIO_MAP[slug];
  if (!audioUrl) {
    throw new Error(`Missing Stage 2 audio for "${slug}"`);
  }
  return {
    id: `g1-pic-${index}-${slug}`,
    word: word.toUpperCase(),
    slug,
    audioUrl,
    targetImage: `${base}/${slug}.webp`,
    distractorImages: [
      `${base}/distractor-1.webp`,
      `${base}/distractor-2.webp`,
      `${base}/distractor-3.webp`,
    ],
    learnWordChoices: [
      word.toUpperCase(),
      learnDistractors[0].toUpperCase(),
      learnDistractors[1].toUpperCase(),
    ],
  };
}

export const GROUP1_PICTURE_ITEMS: Group1PictureItem[] = [
  pic(1, 'CAT', ['HEN', 'MAN']),
  pic(2, 'CAN', ['MAP', 'HAT']),
  pic(3, 'HAT', ['CAT', 'HAM']),
  pic(4, 'HEN', ['CAT', 'CAN']),
  pic(5, 'HAM', ['HAT', 'MAP']),
  pic(6, 'MAN', ['HEN', 'CAT']),
  pic(7, 'MAP', ['CAN', 'HAM']),
  pic(8, 'MAD', ['MAN', 'CAT']),
  pic(9, 'HIT', ['HAT', 'CAT']),
  pic(10, 'MET', ['MAN', 'HEN']),
];

export interface PictureQuizOption {
  id: string;
  imageUrl: string;
  isCorrect: boolean;
}

/**
 * Fisher-Yates shuffle that returns a fresh randomized array.
 */
export function fisherYatesShuffle<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Build randomized 4-picture options for all 10 quiz questions, guaranteeing
 * independent shuffling per question and balanced non-predictable target positions
 * across TL (0), TR (1), BL (2), BR (3).
 */
export function buildRandomizedQuizOptions(
  items: readonly Group1PictureItem[]
): Record<string, PictureQuizOption[]> {
  // Create a balanced, shuffled target-slot schedule across 10 questions
  // so every quadrant (0..3) appears at least twice and never in a predictable run.
  const baseSlots = [0, 1, 2, 3, 0, 1, 2, 3];
  const extraSlots = fisherYatesShuffle([0, 1, 2, 3]).slice(0, items.length - baseSlots.length);
  const slotSchedule = fisherYatesShuffle([...baseSlots, ...extraSlots]);

  const result: Record<string, PictureQuizOption[]> = {};
  items.forEach((item, idx) => {
    const targetSlot = slotSchedule[idx % slotSchedule.length];
    const shuffledDistractors = fisherYatesShuffle(
      item.distractorImages.map((url, dIdx) => ({
        id: `${item.id}-d-${dIdx + 1}`,
        imageUrl: url,
        isCorrect: false,
      }))
    );
    const correctOption: PictureQuizOption = {
      id: `${item.id}-target`,
      imageUrl: item.targetImage,
      isCorrect: true,
    };

    const arranged: PictureQuizOption[] = [...shuffledDistractors];
    arranged.splice(targetSlot, 0, correctOption);
    result[item.id] = arranged;
  });

  return result;
}
