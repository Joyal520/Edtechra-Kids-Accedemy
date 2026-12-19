import { PHONEME_BY_GRAPHEME, PHONEME_DICTIONARY, type PhonemeEntry } from './phonemeDictionary';

/**
 * Pure Phoneme Pronunciation Guide vs. Letter Names.
 * Preserves Systematic Synthetic Phonics rules:
 * NEVER add an unnecessary "uh" schwa to consonant sounds (e.g. "sss", not "suh"; "mmm", not "muh").
 * Explicitly separates LETTER NAME ("ess") from LETTER SOUND ("sss").
 */
export const PURE_PHONEME_SPEECH: Record<string, string> = {
  ...Object.fromEntries(PHONEME_DICTIONARY.map((entry) => [entry.grapheme, entry.speechFallback])),
  nn: 'nnn',
  mm: 'mmm',
  rr: 'rrr',
};

export const LETTER_NAME_SPEECH: Record<string, string> = {
  a: 'ay',
  b: 'bee',
  c: 'see',
  d: 'dee',
  e: 'ee',
  f: 'eff',
  g: 'jee',
  h: 'aitch',
  i: 'eye',
  j: 'jay',
  k: 'kay',
  l: 'ell',
  m: 'emm',
  n: 'enn',
  o: 'oh',
  p: 'pee',
  q: 'cue',
  r: 'are',
  s: 'ess',
  t: 'tee',
  u: 'you',
  v: 'vee',
  w: 'double you',
  x: 'ex',
  y: 'why',
  z: 'zed',
};

const MULTI_GRAPHEMES = [
  'ssion', 'eigh', 'augh', 'ture', 'igh', 'ear', 'air', 'ure', 'tch', 'dge', 'oul', 'oar', 'ore', 'oor', 'our', 'are',
  'eer', 'ere', 'tion', 'sion', 'que', 'ph', 'wh', 'kn', 'wr', 'gn', 'mb', 'rh', 'ck',
  'ch', 'sh', 'th', 'ng', 'qu', 'ai', 'ay', 'ee', 'ea', 'oa', 'ow', 'oo', 'ar', 'or',
  'ur', 'er', 'ir', 'oi', 'oy', 'ou', 'ie', 'ue', 'ew', 'aw', 'au', 'ui', 'ff', 'll',
  'ss', 'zz', 'ey', 'oe', 'ge', 'ce', 'se', 'ze', 'al', 'ti', 'ci', 'si',
];

export function normalizeGraphemeKey(raw: string): string {
  const clean = raw.trim().toLowerCase().replace(/^[-]/, '');
  if (PHONEME_BY_GRAPHEME[clean]) return clean;
  if (clean === 'a_e' || clean === 'a-e') return 'ai';
  if (clean === 'e_e' || clean === 'e-e') return 'ee';
  if (clean === 'i_e' || clean === 'i-e') return 'igh';
  if (clean === 'o_e' || clean === 'o-e') return 'oa';
  if (clean === 'u_e' || clean === 'u-e') return 'oo';
  const head = clean.split(/[\s(/]/)[0];
  if (PHONEME_BY_GRAPHEME[head]) return head;
  if (head === 'nn') return 'n';
  if (head === 'mm') return 'm';
  if (head === 'rr') return 'r';
  return head;
}

export function getPhonemeEntry(grapheme: string): PhonemeEntry | undefined {
  return PHONEME_BY_GRAPHEME[normalizeGraphemeKey(grapheme)];
}

export function getPurePhonemeSpeech(grapheme: string): string {
  const clean = grapheme.trim().toLowerCase().replace(/^[-]/, '');
  if (PURE_PHONEME_SPEECH[clean]) {
    return PURE_PHONEME_SPEECH[clean];
  }
  const head = clean.split(/[\s(/]/)[0];
  if (PURE_PHONEME_SPEECH[head]) {
    return PURE_PHONEME_SPEECH[head];
  }
  return grapheme;
}

export function getLetterNameSpeech(letter: string): string {
  const clean = letter.trim().toLowerCase();
  if (LETTER_NAME_SPEECH[clean]) {
    return `letter ${LETTER_NAME_SPEECH[clean]}`;
  }
  const letters = clean.replace(/[^a-z]/g, '').split('');
  if (letters.length > 0 && letters.length <= 4) {
    return letters.map((ch) => LETTER_NAME_SPEECH[ch] ?? ch).join(', ');
  }
  return letter;
}

export function isSingleLetter(grapheme: string): boolean {
  return /^[a-z]$/i.test(grapheme.trim());
}

export function isMultiLetterPhoneme(phoneme: string): boolean {
  return phoneme.replace(/[^a-zA-Z]/g, '').length > 1;
}

/**
 * Splits any tapped word (e.g. inside an interactive story) into decodable graphemes
 * so learners can sound out unfamiliar words button-by-button.
 */
export function splitWordToPhonemes(word: string): string[] {
  const lower = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!lower) return [];
  const tokens: string[] = [];
  let i = 0;
  while (i < lower.length) {
    let matched = false;
    for (const g of MULTI_GRAPHEMES) {
      if (lower.startsWith(g, i)) {
        tokens.push(lower.slice(i, i + g.length));
        i += g.length;
        matched = true;
        break;
      }
    }
    if (!matched && i + 2 === lower.length && lower.endsWith('le')) {
      tokens.push('le');
      i += 2;
      matched = true;
    }
    if (!matched) {
      tokens.push(lower[i]);
      i += 1;
    }
  }
  return tokens;
}
