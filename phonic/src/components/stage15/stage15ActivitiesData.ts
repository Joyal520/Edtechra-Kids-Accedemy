import { STAGE15_CORE_GROUPS } from './stage15Collection300';

export interface Stage15RememberQuestion {
  id: string;
  targetWord: string;
  options: [string, string, string, string];
  audioUrl: string;
}

export interface Stage15TrickyPartQuestion {
  id: string;
  word: string;
  parts: string[];
  correctPart: string;
  options: [string, string, string, string];
  audioUrl: string;
}

export interface Stage15SentenceQuestion {
  id: string;
  sentenceBefore: string;
  sentenceAfter: string;
  target: string;
  options: [string, string, string, string];
  audioUrl: string;
}

export interface Stage15ReadingPassage {
  id: string;
  title: string;
  sentences: string[];
  trickyWords: string[];
}

export function getStage15GroupData(groupId: number) {
  return (
    STAGE15_CORE_GROUPS.find((g) => g.groupId === groupId) ??
    STAGE15_CORE_GROUPS[0]
  );
}

export function buildGroupRememberQuestions(groupId: number): Stage15RememberQuestion[] {
  const group = getStage15GroupData(groupId);
  const pool = STAGE15_CORE_GROUPS.flatMap((g) => g.words.map((w) => w.word));
  return group.words.map((w, idx) => {
    const distractors = pool
      .filter((cand) => cand !== w.word)
      .slice(idx * 2, idx * 2 + 3);
    const opts = [w.word, ...distractors].slice(0, 4) as [string, string, string, string];
    return {
      id: `s15-g${groupId}-rem-${idx + 1}`,
      targetWord: w.word,
      options: opts,
      audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${w.word.toLowerCase()}.mp3`,
    };
  });
}

export function buildGroupTrickyPartQuestions(groupId: number): Stage15TrickyPartQuestion[] {
  const group = getStage15GroupData(groupId);
  return group.words.map((w, idx) => {
    const correctPart = w.trickyPart ?? 'None (decodable)';
    const parts = w.parts;
    const baseOpts = Array.from(
      new Set([correctPart, ...parts, 'None (decodable)', w.word])
    ).slice(0, 4);
    while (baseOpts.length < 4) {
      baseOpts.push(['A', 'E', 'O', 'AI'][baseOpts.length] ?? 'S');
    }
    return {
      id: `s15-g${groupId}-tp-${idx + 1}`,
      word: w.word,
      parts,
      correctPart,
      options: baseOpts as [string, string, string, string],
      audioUrl: `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${w.word.toLowerCase()}.mp3`,
    };
  });
}

export const STAGE15_LEVEL19_TRICKY_PARTS: Stage15TrickyPartQuestion[] = [
  { id: 's15-l19-1', word: 'SAID', parts: ['S', 'AI', 'D'], correctPart: 'AI', options: ['S', 'AI', 'D', 'None'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/said.mp3' },
  { id: 's15-l19-2', word: 'WAS', parts: ['W', 'A', 'S'], correctPart: 'A', options: ['W', 'A', 'S', 'None'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/was.mp3' },
  { id: 's15-l19-3', word: 'THEY', parts: ['TH', 'EY'], correctPart: 'EY', options: ['TH', 'EY', 'T', 'None'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/they.mp3' },
  { id: 's15-l19-4', word: 'COULD', parts: ['C', 'OUL', 'D'], correctPart: 'OUL', options: ['C', 'OUL', 'D', 'None'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/could.mp3' },
  { id: 's15-l19-5', word: 'WHO', parts: ['WH', 'O'], correctPart: 'WH', options: ['WH', 'O', 'H', 'None'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/who.mp3' },
];

export const STAGE15_BUILD_WORDS = [
  { id: 's15-bw1', word: 'SAID', tiles: ['S', 'A', 'I', 'D'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/said.mp3' },
  { id: 's15-bw2', word: 'WAS', tiles: ['W', 'A', 'S'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/was.mp3' },
  { id: 's15-bw3', word: 'THEY', tiles: ['TH', 'E', 'Y'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/they.mp3' },
  { id: 's15-bw4', word: 'SOME', tiles: ['S', 'O', 'M', 'E'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/some.mp3' },
  { id: 's15-bw5', word: 'COME', tiles: ['C', 'O', 'M', 'E'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/come.mp3' },
];

export const STAGE15_LISTEN_CHOOSE_QUESTIONS: Stage15RememberQuestion[] = [
  { id: 's15-lc1', targetWord: 'SAID', options: ['SAID', 'SAD', 'SIDE', 'SAIL'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/said.mp3' },
  { id: 's15-lc2', targetWord: 'WHERE', options: ['WHERE', 'WERE', 'WHEN', 'WHAT'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/where.mp3' },
  { id: 's15-lc3', targetWord: 'COULD', options: ['COULD', 'WOULD', 'SHOULD', 'COME'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/could.mp3' },
  { id: 's15-lc4', targetWord: 'THEIR', options: ['THEIR', 'THERE', 'THEY', 'THE'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/their.mp3' },
  { id: 's15-lc5', targetWord: 'WHO', options: ['WHO', 'WHY', 'WHAT', 'YOU'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/who.mp3' },
];

export const STAGE15_SENTENCE_QUESTIONS: Stage15SentenceQuestion[] = [
  { id: 's15-sn1', sentenceBefore: 'I', sentenceAfter: 'a bird.', target: 'SAW', options: ['SAW', 'WAS', 'THE', 'YOU'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/saw.mp3' },
  { id: 's15-sn2', sentenceBefore: '', sentenceAfter: 'is my friend.', target: 'HE', options: ['HE', 'GO', 'SOME', 'NO'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/he.mp3' },
  { id: 's15-sn3', sentenceBefore: 'She', sentenceAfter: 'hello to me.', target: 'SAID', options: ['SAID', 'HAVE', 'WERE', 'WHO'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/said.mp3' },
  { id: 's15-sn4', sentenceBefore: 'We', sentenceAfter: 'to the park.', target: 'GO', options: ['GO', 'WAS', 'HER', 'ONE'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/go.mp3' },
  { id: 's15-sn5', sentenceBefore: '', sentenceAfter: 'are you?', target: 'WHO', options: ['WHO', 'SAID', 'SOME', 'WERE'], audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/who.mp3' },
];

export const STAGE15_READING_PASSAGES: Stage15ReadingPassage[] = [
  {
    id: 'p1',
    title: 'At the Park',
    sentences: [
      'This is my dog.',
      'He is little.',
      'I like him.',
      'We go to the park.',
    ],
    trickyWords: ['MY', 'HE', 'IS', 'LITTLE', 'I', 'WE', 'GO', 'TO', 'THE'],
  },
  {
    id: 'p2',
    title: 'My Friend',
    sentences: [
      'She said we could play.',
      'They were all there.',
      'We have one ball.',
      'Come and see what we do.',
    ],
    trickyWords: ['SHE', 'SAID', 'WE', 'COULD', 'THEY', 'WERE', 'ALL', 'THERE', 'HAVE', 'ONE', 'COME', 'WHAT', 'DO'],
  },
];
