export interface Stage4ReadingWord {
  id: string;
  word: string;
  cleanWord: string;
  startSec: number;
  endSec: number;
  fullStartSec?: number;
  fullEndSec?: number;
  audioUrl: string;
}

export interface Stage4ReadingSentence {
  id: string;
  title: string;
  text: string;
  audioUrl: string;
  words: Stage4ReadingWord[];
}

export interface Stage4ReadingGuidanceStep {
  step: 1 | 2 | 3 | 4;
  title: string;
  description: string;
}

export const STAGE4_READING_GUIDANCE_STEPS: Stage4ReadingGuidanceStep[] = [
  {
    step: 1,
    title: 'Step 1 – Listen',
    description: 'Listen to the complete sentence or poem.',
  },
  {
    step: 2,
    title: 'Step 2 – Read Along',
    description: 'Listen again while following the highlighted words.',
  },
  {
    step: 3,
    title: 'Step 3 – Practise Words',
    description: 'Tap any word to hear it individually and practise saying it.',
  },
  {
    step: 4,
    title: 'Step 4 – Read Independently',
    description: 'Play again or read the whole text aloud on your own.',
  },
];

export const STAGE4_READING_WORD_AUDIO: Record<string, string> = {
  the: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/the.mp3',
  dog: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/audio/group-2/dog.mp3',
  is: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/audio/group-1/is.mp3',
  wet: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/words/wet.mp3',
  van: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/van.mp3',
  big: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/audio/group-3/big.mp3',
  fox: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/words/fox.mp3',
  can: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/stage2-words/can.mp3',
  run: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/run.mp3',
  cat: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/stage2-words/cat.mp3',
  sit: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/stage2-words/sit.mp3',
  frog: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/words/frog.mp3',
  on: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/audio/group-1/on.mp3',
  log: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/audio/group-3/log.mp3',
  a: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/words/a.mp3',
  bug: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/audio/group-3/bug.mp3',
  in: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/audio/group-1/in.mp3',
  mud: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/mud.mp3',
  hop: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/audio/group-2/hop.mp3',
  fun: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/audio/group-2/fun.mp3',
  swim: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/words/swim.mp3',
};

function makeWords(
  prefix: string,
  specs: Array<[string, number, number]>,
  fullOffsetSec = 0
): Stage4ReadingWord[] {
  return specs.map(([word, startSec, endSec], idx) => {
    const cleanWord = word.toLowerCase().replace(/[^a-z]/g, '');
    return {
      id: `${prefix}-w${idx}`,
      word,
      cleanWord,
      startSec,
      endSec,
      fullStartSec: Number((fullOffsetSec + startSec).toFixed(3)),
      fullEndSec: Number((fullOffsetSec + endSec).toFixed(3)),
      audioUrl: STAGE4_READING_WORD_AUDIO[cleanWord] ?? '',
    };
  });
}

export const STAGE4_READING_SENTENCES: Stage4ReadingSentence[] = [
  {
    id: 'sentence-1',
    title: 'Sentence 1',
    text: 'The dog is wet.',
    audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/sentence-1.mp3',
    words: makeWords('s1', [
      ['The', 0.0, 0.42],
      ['dog', 0.42, 1.35],
      ['is', 1.35, 1.88],
      ['wet.', 1.88, 2.75],
    ]),
  },
  {
    id: 'sentence-2',
    title: 'Sentence 2',
    text: 'The van is big.',
    audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/sentence-2.mp3',
    words: makeWords('s2', [
      ['The', 0.0, 0.48],
      ['van', 0.48, 1.45],
      ['is', 1.45, 2.08],
      ['big.', 2.08, 2.8],
    ]),
  },
  {
    id: 'sentence-3',
    title: 'Sentence 3',
    text: 'The fox can run.',
    audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/sentence-3.mp3',
    words: makeWords('s3', [
      ['The', 0.0, 0.45],
      ['fox', 0.45, 1.35],
      ['can', 1.35, 1.9],
      ['run.', 1.9, 2.65],
    ]),
  },
  {
    id: 'sentence-4',
    title: 'Sentence 4',
    text: 'The cat can sit.',
    audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/sentence-4.mp3',
    words: makeWords('s4', [
      ['The', 0.0, 0.36],
      ['cat', 0.36, 1.3],
      ['can', 1.3, 1.82],
      ['sit.', 1.82, 2.55],
    ]),
  },
  {
    id: 'sentence-5',
    title: 'Sentence 5',
    text: 'The frog is on the log.',
    audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/sentence-5.mp3',
    words: makeWords('s5', [
      ['The', 0.0, 0.5],
      ['frog', 0.5, 1.25],
      ['is', 1.25, 1.75],
      ['on', 1.75, 2.18],
      ['the', 2.18, 2.58],
      ['log.', 2.58, 3.3],
    ]),
  },
];

export const STAGE4_BUG_POEM = {
  id: 'the-bug-poem',
  title: 'The Bug Poem',
  fullAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/bug-poem.mp3',
  lines: [
    {
      id: 'poem-line-1',
      title: 'Line 1',
      text: 'A bug is on a log.',
      audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/poem-line-1.mp3',
      words: makeWords(
        'p1',
        [
          ['A', 0.0, 0.48],
          ['bug', 0.48, 1.55],
          ['is', 1.55, 2.1],
          ['on', 2.1, 2.78],
          ['a', 2.78, 3.22],
          ['log.', 3.22, 4.05],
        ],
        0.0
      ),
    },
    {
      id: 'poem-line-2',
      title: 'Line 2',
      text: 'A bug is in the mud.',
      audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/poem-line-2.mp3',
      words: makeWords(
        'p2',
        [
          ['A', 0.0, 0.48],
          ['bug', 0.48, 1.4],
          ['is', 1.4, 2.0],
          ['in', 2.0, 2.72],
          ['the', 2.72, 3.16],
          ['mud.', 3.16, 3.85],
        ],
        5.7
      ),
    },
    {
      id: 'poem-line-3',
      title: 'Line 3',
      text: 'The bug can hop.',
      audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/poem-line-3.mp3',
      words: makeWords(
        'p3',
        [
          ['The', 0.0, 0.36],
          ['bug', 0.36, 1.65],
          ['can', 1.65, 2.36],
          ['hop.', 2.36, 3.1],
        ],
        10.75
      ),
    },
    {
      id: 'poem-line-4',
      title: 'Line 4',
      text: 'The bug is fun.',
      audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/poem-line-4.mp3',
      words: makeWords(
        'p4',
        [
          ['The', 0.0, 0.38],
          ['bug', 0.38, 1.75],
          ['is', 1.75, 2.62],
          ['fun.', 2.62, 3.65],
        ],
        14.75
      ),
    },
  ] satisfies Stage4ReadingSentence[],
};

export const STAGE4_FROG_POEM = {
  id: 'the-frog-poem',
  title: 'The Frog Poem',
  fullAudioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/frog-poem.mp3',
  lines: [
    {
      id: 'frog-poem-line-1',
      title: 'Line 1',
      text: 'A big frog can hop.',
      audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/frog-poem-line-1.mp3',
      words: makeWords(
        'fp1',
        [
          ['A', 0.0, 0.45],
          ['big', 0.45, 1.22],
          ['frog', 1.22, 2.38],
          ['can', 2.38, 3.4],
          ['hop.', 3.4, 4.15],
        ],
        0.0
      ),
    },
    {
      id: 'frog-poem-line-2',
      title: 'Line 2',
      text: 'A big frog can swim.',
      audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/frog-poem-line-2.mp3',
      words: makeWords(
        'fp2',
        [
          ['A', 0.0, 0.46],
          ['big', 0.46, 1.12],
          ['frog', 1.12, 2.12],
          ['can', 2.12, 2.98],
          ['swim.', 2.98, 3.95],
        ],
        5.2
      ),
    },
    {
      id: 'frog-poem-line-3',
      title: 'Line 3',
      text: 'A big frog can sit.',
      audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/frog-poem-line-3.mp3',
      words: makeWords(
        'fp3',
        [
          ['A', 0.0, 0.5],
          ['big', 0.5, 1.22],
          ['frog', 1.22, 2.26],
          ['can', 2.26, 3.2],
          ['sit.', 3.2, 4.02],
        ],
        10.3
      ),
    },
    {
      id: 'frog-poem-line-4',
      title: 'Line 4',
      text: 'A big frog is fun.',
      audioUrl: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-4/reading/frog-poem-line-4.mp3',
      words: makeWords(
        'fp4',
        [
          ['A', 0.0, 0.38],
          ['big', 0.38, 0.9],
          ['frog', 0.9, 1.76],
          ['is', 1.76, 2.38],
          ['fun.', 2.38, 3.1],
        ],
        15.2
      ),
    },
  ] satisfies Stage4ReadingSentence[],
};
