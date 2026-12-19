import { describe, expect, it } from 'vitest';
import {
  findActiveLineIndex,
  findActiveWordAtTime,
  formatTime,
  splitWordByPhonicsPatterns,
} from '../components/songs/karaokeSync';
import { PHONICS_SONGS, SONG_CATEGORIES } from '../components/songs/songsData';
import type { SongLyricLine } from '../components/songs/songsTypes';

const SAMPLE_LINES: SongLyricLine[] = [
  {
    id: 'line-1',
    startSec: 2.0,
    endSec: 5.5,
    text: 'A cat sat on a mat.',
    words: [
      { text: 'A', clean: 'a', startSec: 2.0, endSec: 2.3 },
      { text: 'cat', clean: 'cat', startSec: 2.35, endSec: 2.9 },
      { text: 'sat', clean: 'sat', startSec: 3.0, endSec: 3.55 },
      { text: 'on', clean: 'on', startSec: 3.6, endSec: 3.95 },
      { text: 'a', clean: 'a', startSec: 4.0, endSec: 4.25 },
      { text: 'mat.', clean: 'mat', startSec: 4.3, endSec: 5.5 },
    ],
  },
  {
    id: 'line-2',
    startSec: 8.0,
    endSec: 10.2,
    text: 'The cat can nap.',
    words: [
      { text: 'The', clean: 'the', startSec: 8.0, endSec: 8.3 },
      { text: 'cat', clean: 'cat', startSec: 8.35, endSec: 8.9 },
      { text: 'can', clean: 'can', startSec: 9.0, endSec: 9.45 },
      { text: 'nap.', clean: 'nap', startSec: 9.5, endSec: 10.2 },
    ],
  },
];

describe('Karaoke Word-by-Word Synchronisation', () => {
  it('formats durations as M:SS', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(9.8)).toBe('0:09');
    expect(formatTime(66.09)).toBe('1:06');
  });

  it('returns null during musical intro before the first word', () => {
    expect(findActiveWordAtTime(SAMPLE_LINES, 0)).toBeNull();
    expect(findActiveWordAtTime(SAMPLE_LINES, 1.5)).toBeNull();
  });

  it('highlights each word at its exact singing timestamp', () => {
    expect(findActiveWordAtTime(SAMPLE_LINES, 2.1)?.word.text).toBe('A');
    expect(findActiveWordAtTime(SAMPLE_LINES, 2.6)?.word.text).toBe('cat');
    expect(findActiveWordAtTime(SAMPLE_LINES, 3.2)?.word.text).toBe('sat');
    expect(findActiveWordAtTime(SAMPLE_LINES, 3.8)?.word.text).toBe('on');
    expect(findActiveWordAtTime(SAMPLE_LINES, 4.1)?.word.text).toBe('a');
    expect(findActiveWordAtTime(SAMPLE_LINES, 4.9)?.word.text).toBe('mat.');
  });

  it('returns null during pauses and musical breaks between lines', () => {
    expect(findActiveWordAtTime(SAMPLE_LINES, 6.5)).toBeNull();
    expect(findActiveLineIndex(SAMPLE_LINES, 6.5)).toBe(-1);
  });

  it('updates active word accurately when seeking forward, backward, or restarting', () => {
    const forward = findActiveWordAtTime(SAMPLE_LINES, 9.2);
    expect(forward?.lineIdx).toBe(1);
    expect(forward?.word.text).toBe('can');

    const backward = findActiveWordAtTime(SAMPLE_LINES, 2.5);
    expect(backward?.lineIdx).toBe(0);
    expect(backward?.word.text).toBe('cat');

    expect(findActiveWordAtTime(SAMPLE_LINES, 0)).toBeNull();
  });

  it('highlights target phonics letters without altering original word text', () => {
    const segs = splitWordByPhonicsPatterns('cat', ['a']);
    expect(segs).toEqual([
      { text: 'c', isTarget: false },
      { text: 'a', isTarget: true },
      { text: 't', isTarget: false },
    ]);
    expect(segs.map((s) => s.text).join('')).toBe('cat');

    const digraphSegs = splitWordByPhonicsPatterns('Snack!', ['sn', 'ck']);
    expect(digraphSegs.map((s) => s.text).join('')).toBe('Snack!');
    expect(digraphSegs.filter((s) => s.isTarget).map((s) => s.text)).toEqual(['Sn', 'ck']);
  });
});

describe('Phonics Songs Library Integrity', () => {
  it('contains all 15 unique songs with valid MP3 assets and word-level timestamps', () => {
    expect(PHONICS_SONGS).toHaveLength(15);

    const ids = new Set<string>();
    const urls = new Set<string>();
    const categoryIds = new Set(SONG_CATEGORIES.map((c) => c.id));

    for (const song of PHONICS_SONGS) {
      expect(ids.has(song.id)).toBe(false);
      expect(urls.has(song.audioUrl)).toBe(false);
      ids.add(song.id);
      urls.add(song.audioUrl);

      expect(categoryIds.has(song.category)).toBe(true);
      expect(song.durationSec).toBeGreaterThan(30);
      expect(song.hasLyrics).toBe(true);
      expect(song.lines.length).toBeGreaterThan(0);

      expect(song.audioUrl.startsWith('/audio/songs/')).toBe(true);
      expect(song.audioUrl.endsWith('.mp3')).toBe(true);

      let prevStart = -1;
      for (const line of song.lines) {
        expect(line.words.length).toBeGreaterThan(0);
        expect(line.endSec).toBeGreaterThanOrEqual(line.startSec);

        for (const w of line.words) {
          expect(w.endSec).toBeGreaterThanOrEqual(w.startSec);
          expect(w.startSec).toBeGreaterThanOrEqual(prevStart);
          prevStart = w.startSec;
        }
      }

      // Verify findActiveWordAtTime resolves the first word of the song cleanly
      const firstWord = song.lines[0].words[0];
      const mid = (firstWord.startSec + firstWord.endSec) / 2;
      const match = findActiveWordAtTime(song.lines, mid);
      expect(match?.word.text).toBe(firstWord.text);
    }
  });
});
