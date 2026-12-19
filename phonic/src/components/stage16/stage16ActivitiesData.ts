import { STAGE16_ALL_WORDS, getStage16Group } from './stage16Config';

export interface Stage16ListenTapQuestion {
  id: string;
  targetWord: string;
  options: [string, string, string, string];
  audioUrl: string;
}

export interface Stage16FindSilentQuestion {
  id: string;
  word: string;
  silentLetter: string;
  options: [string, string, string, string];
  audioUrl: string;
}

export interface Stage16BuildWordItem {
  id: string;
  word: string;
  tiles: string[];
  audioUrl: string;
}

export interface Stage16ReadingPassage {
  id: string;
  title: string;
  sentences: string[];
  silentWords: Record<string, string>;
}

const DISTRACTOR_LETTERS = ['K', 'W', 'G', 'B', 'L', 'H', 'T', 'N', 'P', 'S', 'C', 'D', 'M', 'R'];

export function buildGroupListenTap(groupId: number): Stage16ListenTapQuestion[] {
  const group = getStage16Group(groupId);
  const pool = STAGE16_ALL_WORDS.map((w) => w.word);
  return Array.from({ length: 5 }, (_, idx) => {
    const w = group.words[idx % group.words.length];
    const distractors = pool
      .filter((cand) => cand !== w.word)
      .slice(idx * 2, idx * 2 + 3);
    return {
      id: `s16-g${groupId}-lt-${idx + 1}`,
      targetWord: w.word,
      options: [w.word, ...distractors] as [string, string, string, string],
      audioUrl: w.audioUrl,
    };
  });
}

export function buildGroupFindSilent(groupId: number): Stage16FindSilentQuestion[] {
  const group = getStage16Group(groupId);
  return Array.from({ length: 5 }, (_, idx) => {
    const w = group.words[idx % group.words.length];
    // Pick 2 distinct letters present in the word (excluding silentLetter) + 'None'
    const otherWordLetters = Array.from(
      new Set(
        w.word
          .split('')
          .filter((ch) => ch !== w.silentLetter)
      )
    );
    const distractors: string[] = [];
    for (const ch of otherWordLetters) {
      if (distractors.length < 2) distractors.push(ch);
    }
    for (const ch of DISTRACTOR_LETTERS) {
      if (distractors.length < 2 && ch !== w.silentLetter && !distractors.includes(ch)) {
        distractors.push(ch);
      }
    }
    const opts = [w.silentLetter, distractors[0], distractors[1], 'None'] as [
      string,
      string,
      string,
      string,
    ];
    return {
      id: `s16-g${groupId}-fs-${idx + 1}`,
      word: w.word,
      silentLetter: w.silentLetter,
      options: opts,
      audioUrl: w.audioUrl,
    };
  });
}

export const STAGE16_LEVEL25_MIXED_SILENT: Stage16FindSilentQuestion[] = [
  { id: 's16-l25-1', word: 'KNEE', silentLetter: 'K', options: ['K', 'N', 'E', 'None'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/knee.mp3' },
  { id: 's16-l25-2', word: 'WRONG', silentLetter: 'W', options: ['W', 'R', 'O', 'None'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/wrong.mp3' },
  { id: 's16-l25-3', word: 'THUMB', silentLetter: 'B', options: ['B', 'T', 'M', 'None'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/thumb.mp3' },
  { id: 's16-l25-4', word: 'LISTEN', silentLetter: 'T', options: ['T', 'L', 'S', 'None'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/listen.mp3' },
  { id: 's16-l25-5', word: 'WEDNESDAY', silentLetter: 'D', options: ['D', 'W', 'N', 'None'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/wednesday.mp3' },
];

export const STAGE16_LEVEL26_LISTEN_CHOOSE: Stage16ListenTapQuestion[] = [
  { id: 's16-l26-1', targetWord: 'WRITE', options: ['WRITE', 'RIGHT', 'RITE', 'WHITE'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/write.mp3' },
  { id: 's16-l26-2', targetWord: 'KNEE', options: ['KNEE', 'NEED', 'KEY', 'KITE'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/knee.mp3' },
  { id: 's16-l26-3', targetWord: 'ISLAND', options: ['ISLAND', 'SIGN', 'AISLE', 'LISTEN'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/island.mp3' },
  { id: 's16-l26-4', targetWord: 'SCISSORS', options: ['SCISSORS', 'MUSCLE', 'SCENT', 'CASTLE'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/scissors.mp3' },
  { id: 's16-l26-5', targetWord: 'AUTUMN', options: ['AUTUMN', 'COLUMN', 'SOLEMN', 'HONEST'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/autumn.mp3' },
];

export const STAGE16_LEVEL27_BUILD_WORDS: Stage16BuildWordItem[] = [
  { id: 's16-bw1', word: 'KNEE', tiles: ['K', 'N', 'E', 'E'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/knee.mp3' },
  { id: 's16-bw2', word: 'WRITE', tiles: ['W', 'R', 'I', 'T', 'E'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/write.mp3' },
  { id: 's16-bw3', word: 'LAMB', tiles: ['L', 'A', 'M', 'B'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/lamb.mp3' },
  { id: 's16-bw4', word: 'WALK', tiles: ['W', 'A', 'L', 'K'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/walk.mp3' },
  { id: 's16-bw5', word: 'LISTEN', tiles: ['L', 'I', 'S', 'T', 'E', 'N'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/listen.mp3' },
];

export const STAGE16_READING_PASSAGES: Stage16ReadingPassage[] = [
  {
    id: 's16-p1',
    title: 'Writing at School',
    sentences: [
      'I know how to write my name.',
      'I use my right hand.',
      'I walk to school.',
    ],
    silentWords: {
      KNOW: 'K is silent in KNOW.',
      WRITE: 'W is silent in WRITE.',
      RIGHT: 'GH is silent in RIGHT.',
      WALK: 'L is silent in WALK.',
    },
  },
  {
    id: 's16-p2',
    title: 'On the Island',
    sentences: [
      'Listen to the whistle in the castle.',
      'A little lamb will climb on the island.',
    ],
    silentWords: {
      LISTEN: 'T is silent in LISTEN.',
      WHISTLE: 'T is silent in WHISTLE.',
      CASTLE: 'T is silent in CASTLE.',
      LAMB: 'B is silent in LAMB.',
      CLIMB: 'B is silent in CLIMB.',
      ISLAND: 'S is silent in ISLAND.',
    },
  },
];
