export type SongCategoryId =
  | 'short-a'
  | 'short-e'
  | 'short-i'
  | 'short-o'
  | 'short-u'
  | 'consonant-sounds'
  | 'digraphs'
  | 'other';

export interface SongCategoryMeta {
  id: SongCategoryId;
  label: string;
  badgeText: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  pillBg: string;
}

export interface SongWordTiming {
  /** Exact word text as sung/displayed (preserving punctuation for display). */
  text: string;
  /** Lowercase alphabetic/apostrophe form used for phonics matching. */
  clean: string;
  /** Start timestamp in seconds from audio start. */
  startSec: number;
  /** End timestamp in seconds from audio start. */
  endSec: number;
}

export interface SongLyricLine {
  id: string;
  startSec: number;
  endSec: number;
  text: string;
  words: SongWordTiming[];
}

export interface PhonicsSong {
  id: string;
  title: string;
  audioUrl: string;
  durationSec: number;
  category: SongCategoryId;
  /** Human-readable target phonics sound label, e.g. "Short A (/æ/)" */
  targetSoundLabel: string;
  /** Short grapheme badge, e.g. "a", "ee", "oo", "ar" */
  targetGrapheme: string;
  /** Case-insensitive regex pattern strings to highlight target letters in lyrics */
  highlightPatterns: string[];
  /** Visual theme for the song card & player */
  theme: {
    cardBg: string;
    cardBorder: string;
    badgeBg: string;
    badgeText: string;
    accentHex: string;
    illustration:
      | 'cat'
      | 'hen'
      | 'pig'
      | 'dog'
      | 'mug'
      | 'banana'
      | 'bird'
      | 'spoon'
      | 'cake'
      | 'kite'
      | 'wings'
      | 'farm'
      | 'ball'
      | 'snack'
      | 'cook';
  };
  /** False if lyrics could not be matched/transcribed; flagged in UI rather than invented. */
  hasLyrics: boolean;
  lines: SongLyricLine[];
}

export interface ActiveWordMatch {
  lineIdx: number;
  wordIdx: number;
  word: SongWordTiming;
}
