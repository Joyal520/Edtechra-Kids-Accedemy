import type { WordSearchLevelId } from '../../store/AppContext';

export interface WordSearchWordEntry {
  word: string;
  emoji: string;
  audioUrl: string;
}

export interface WordSearchLevelConfig {
  id: WordSearchLevelId;
  title: string;
  subtitle: string;
  gridSize: number;
  words: WordSearchWordEntry[];
}

export const WORD_SEARCH_AUDIO: Record<string, string> = {
  SAT: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/stage2-words/sat.mp3',
  PIN: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/stage2-words/pin.mp3',
  TAP: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/stage2-words/tap.mp3',
  SIT: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-5/poems/words/sit.mp3',
  PAN: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/stage2-words/pan.mp3',
  CAT: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-5/poems/words/cat.mp3',
  HEN: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/stage2-words/hen.mp3',
  DOG: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/audio/group-2/dog.mp3',
  SUN: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/audio/group-2/sun.mp3',
  BED: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/bed.mp3',
  FAN: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/audio/group-3/fan.mp3',
  CUP: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/audio/group-2/cup.mp3',
  BUG: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-7/poems/words/bug.mp3',
  FISH: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-5/poems/words/fish.mp3',
  SHIP: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-5/poems/words/ship.mp3',
  CHAT: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-5/words/chat.mp3',
  THIN: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-5/words/thin.mp3',
  WHIP: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-9/words/whip.mp3',
  FLAG: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/phonics/stage-3/audio/group-5/flag.mp3',
  FROG: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/word-connect/frog.mp3',
  HAND: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/word-connect/hand.mp3',
  RAIN: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/rain.mp3',
  FEET: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/feet.mp3',
  BOAT: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/boat.mp3',
  MOON: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/moon.mp3',
  COIN: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/coin.mp3',
  CLOUD: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-6/words/cloud.mp3',
  TRAIN: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-9/words/train.mp3',
  SNAIL: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-6/poems/words/snail.mp3',
  CAKE: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-8/words/cake.mp3',
  BIKE: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-8/words/bike.mp3',
  HOME: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-5/poems/words/home.mp3',
  PLAY: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-6/words/play.mp3',
  EIGHT: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-9/words/eight.mp3',
  HAPPY: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/assets/audio/phonics/stage-9/words/happy.mp3',
};

const w = (word: string, emoji: string): WordSearchWordEntry => ({
  word,
  emoji,
  audioUrl: WORD_SEARCH_AUDIO[word],
});

export const WORD_SEARCH_LEVELS: WordSearchLevelConfig[] = [
  {
    id: 1,
    title: 'My First Words',
    subtitle: 'Stage 1 · SATPIN',
    gridSize: 6,
    words: [w('SAT', '☀️'), w('PIN', '📌'), w('TAP', '🚰'), w('SIT', '🪑'), w('PAN', '🍳')],
  },
  {
    id: 2,
    title: 'Growing My Word World',
    subtitle: 'Stages 1–3 · CVC Words',
    gridSize: 8,
    words: [
      w('CAT', '🐱'),
      w('HEN', '🐔'),
      w('DOG', '🐶'),
      w('SUN', '🌞'),
      w('BED', '🛏️'),
      w('FAN', '🪭'),
      w('CUP', '🥤'),
      w('BUG', '🐞'),
    ],
  },
  {
    id: 3,
    title: 'Word Explorer',
    subtitle: 'Stages 1–5 · Blends & Digraphs',
    gridSize: 10,
    words: [
      w('FISH', '🐟'),
      w('SHIP', '🚢'),
      w('CHAT', '💬'),
      w('THIN', '📏'),
      w('WHIP', '🌀'),
      w('FLAG', '🚩'),
      w('FROG', '🐸'),
      w('HAND', '✋'),
    ],
  },
  {
    id: 4,
    title: 'Vowel Adventure',
    subtitle: 'Stages 1–7 · Vowel Teams',
    gridSize: 12,
    words: [
      w('RAIN', '🌧️'),
      w('FEET', '🦶'),
      w('BOAT', '⛵'),
      w('MOON', '🌙'),
      w('COIN', '🪙'),
      w('CLOUD', '☁️'),
      w('TRAIN', '🚂'),
      w('SNAIL', '🐌'),
    ],
  },
  {
    id: 5,
    title: 'Phonics Master',
    subtitle: 'Stages 1–9 · Magic E & Alternative Spellings',
    gridSize: 14,
    words: [
      w('CAKE', '🎂'),
      w('BIKE', '🚲'),
      w('HOME', '🏠'),
      w('RAIN', '🌧️'),
      w('PLAY', '🎮'),
      w('EIGHT', '8️⃣'),
      w('FEET', '🦶'),
      w('HAPPY', '😊'),
      w('SHIP', '🚢'),
      w('CLOUD', '☁️'),
    ],
  },
];

export type WordSearchDirection = 'H' | 'V';

export interface WordPlacement {
  word: string;
  row: number;
  col: number;
  direction: WordSearchDirection;
  cells: { r: number; c: number }[];
}

export interface GeneratedWordSearchPuzzle {
  gridSize: number;
  grid: string[][];
  placements: Record<string, WordPlacement>;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function createRng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function tryBuildPuzzle(
  cfg: WordSearchLevelConfig,
  rng: () => number
): GeneratedWordSearchPuzzle | null {
  const N = cfg.gridSize;
  const grid: (string | null)[][] = Array.from({ length: N }, () => Array(N).fill(null));
  const placements: Record<string, WordPlacement> = {};

  // Place longer words first for higher success rate
  const ordered = [...cfg.words].sort((a, b) => b.word.length - a.word.length);

  for (const entry of ordered) {
    const word = entry.word;
    const candidates: { r: number; c: number; dir: WordSearchDirection; score: number }[] = [];

    for (const dir of ['H', 'V'] as WordSearchDirection[]) {
      const maxR = dir === 'H' ? N - 1 : N - word.length;
      const maxC = dir === 'V' ? N - 1 : N - word.length;

      for (let r = 0; r <= maxR; r++) {
        for (let c = 0; c <= maxC; c++) {
          let ok = true;
          let overlaps = 0;
          for (let k = 0; k < word.length; k++) {
            const rr = dir === 'V' ? r + k : r;
            const cc = dir === 'H' ? c + k : c;
            const existing = grid[rr][cc];
            if (existing !== null && existing !== word[k]) {
              ok = false;
              break;
            }
            if (existing === word[k]) overlaps += 1;
          }
          if (ok) {
            candidates.push({ r, c, dir, score: overlaps });
          }
        }
      }
    }

    if (candidates.length === 0) return null;

    // Prefer slight overlap on larger grids, random among top candidates
    candidates.sort((a, b) => b.score - a.score);
    const poolSize = Math.min(candidates.length, Math.max(6, Math.floor(candidates.length * 0.4)));
    const pick = candidates[Math.floor(rng() * poolSize)];

    const cells: { r: number; c: number }[] = [];
    for (let k = 0; k < word.length; k++) {
      const rr = pick.dir === 'V' ? pick.r + k : pick.r;
      const cc = pick.dir === 'H' ? pick.c + k : pick.c;
      grid[rr][cc] = word[k];
      cells.push({ r: rr, c: cc });
    }
    placements[word] = { word, row: pick.r, col: pick.c, direction: pick.dir, cells };
  }

  const finalGrid: string[][] = grid.map((row) =>
    row.map((cell) => cell ?? ALPHABET[Math.floor(rng() * ALPHABET.length)])
  );

  // Verify every word exists at its placement in H or V forward order
  for (const entry of cfg.words) {
    const p = placements[entry.word];
    if (!p || p.cells.length !== entry.word.length) return null;
    const read = p.cells.map(({ r, c }) => finalGrid[r][c]).join('');
    if (read !== entry.word) return null;
  }

  return { gridSize: N, grid: finalGrid, placements };
}

export function generateWordSearchPuzzle(
  cfg: WordSearchLevelConfig,
  seed = cfg.id * 9973
): GeneratedWordSearchPuzzle {
  for (let attempt = 0; attempt < 40; attempt++) {
    const puzzle = tryBuildPuzzle(cfg, createRng(seed + attempt * 7919));
    if (puzzle) return puzzle;
  }
  // Guaranteed deterministic fallback: place rows/cols cleanly
  const N = cfg.gridSize;
  const grid: string[][] = Array.from({ length: N }, () =>
    Array.from({ length: N }, (_, i) => ALPHABET[(i * 7 + cfg.id) % ALPHABET.length])
  );
  const placements: Record<string, WordPlacement> = {};
  cfg.words.forEach((entry, idx) => {
    const r = idx % N;
    const cells: { r: number; c: number }[] = [];
    for (let c = 0; c < entry.word.length; c++) {
      grid[r][c] = entry.word[c];
      cells.push({ r, c });
    }
    placements[entry.word] = { word: entry.word, row: r, col: 0, direction: 'H', cells };
  });
  return { gridSize: N, grid, placements };
}
