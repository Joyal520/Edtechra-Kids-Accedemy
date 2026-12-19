import type { ActiveWordMatch, PhonicsSong, SongLyricLine } from './songsTypes';

/**
 * Format seconds as M:SS (e.g. 66.09 -> "1:06").
 */
export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Find the exact word being sung at `currentTimeSec`.
 * Returns `null` during musical intros, pauses between words, or instrumental breaks.
 */
export function findActiveWordAtTime(
  lines: SongLyricLine[],
  currentTimeSec: number
): ActiveWordMatch | null {
  if (!Number.isFinite(currentTimeSec) || currentTimeSec < 0 || lines.length === 0) {
    return null;
  }

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
    const line = lines[lineIdx];
    // Quick line-level bounds check with small margin for word-edge rounding
    if (currentTimeSec < line.startSec - 0.05 || currentTimeSec > line.endSec + 0.05) {
      continue;
    }

    const words = line.words;
    let matchedIdx = -1;
    for (let wordIdx = 0; wordIdx < words.length; wordIdx++) {
      const w = words[wordIdx];
      if (currentTimeSec >= w.startSec && currentTimeSec <= w.endSec) {
        matchedIdx = wordIdx;
      }
    }

    if (matchedIdx !== -1) {
      return {
        lineIdx,
        wordIdx: matchedIdx,
        word: words[matchedIdx],
      };
    }
  }

  return null;
}

/**
 * Find the line index that is currently active or most recently sung,
 * useful for auto-scrolling during playback.
 */
export function findActiveLineIndex(
  lines: SongLyricLine[],
  currentTimeSec: number
): number {
  if (lines.length === 0) return -1;
  const activeWord = findActiveWordAtTime(lines, currentTimeSec);
  if (activeWord) return activeWord.lineIdx;

  for (let i = 0; i < lines.length; i++) {
    if (currentTimeSec >= lines[i].startSec && currentTimeSec <= lines[i].endSec) {
      return i;
    }
  }
  return -1;
}

export interface PhonicsLetterSegment {
  text: string;
  isTarget: boolean;
}

/**
 * Split a display word into segments marking target phonics letters
 * without altering the original word text.
 */
export function splitWordByPhonicsPatterns(
  wordText: string,
  patterns: string[]
): PhonicsLetterSegment[] {
  if (!wordText || patterns.length === 0) {
    return [{ text: wordText, isTarget: false }];
  }

  // Only highlight alphabetic characters; build a regex from the patterns.
  const combined = patterns
    .filter((p) => p.trim().length > 0)
    .map((p) => `(?:${p})`)
    .join('|');

  if (!combined) {
    return [{ text: wordText, isTarget: false }];
  }

  const regex = new RegExp(combined, 'gi');
  const segments: PhonicsLetterSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(wordText)) !== null) {
    if (match[0].length === 0) {
      regex.lastIndex += 1;
      continue;
    }
    if (match.index > lastIndex) {
      segments.push({
        text: wordText.slice(lastIndex, match.index),
        isTarget: false,
      });
    }
    segments.push({
      text: match[0],
      isTarget: true,
    });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < wordText.length) {
    segments.push({
      text: wordText.slice(lastIndex),
      isTarget: false,
    });
  }

  return segments.length > 0 ? segments : [{ text: wordText, isTarget: false }];
}

/**
 * Helper to get total word count of a song.
 */
export function getSongWordCount(song: PhonicsSong): number {
  return song.lines.reduce((sum, line) => sum + line.words.length, 0);
}
