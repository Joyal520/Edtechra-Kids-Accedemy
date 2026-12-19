import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  READING_LEVELS,
  READING_MATERIALS,
} from '../components/reading/readingAdventuresData';
import {
  READING_ADVENTURE_AUDIO,
  READING_ADVENTURE_WORD_AUDIO,
} from '../components/reading/readingAdventuresAudio';
import { defaultReadingAdventuresProgress } from '../store/AppContext';

describe('Reading Adventures – 5 Progressive Levels & Voiceovers', () => {
  it('contains exactly 30 materials: 5 five-line passages and 1 ten-line story per level', () => {
    expect(READING_LEVELS).toHaveLength(5);
    expect(READING_MATERIALS).toHaveLength(30);

    for (const lvl of READING_LEVELS) {
      const items = READING_MATERIALS.filter((m) => m.level === lvl.id);
      const passages = items.filter((m) => m.kind === 'passage');
      const stories = items.filter((m) => m.kind === 'story');

      expect(passages).toHaveLength(5);
      expect(stories).toHaveLength(1);

      for (const p of passages) {
        expect(p.lines).toHaveLength(5);
        expect(p.questions).toHaveLength(3);
      }
      for (const s of stories) {
        expect(s.lines).toHaveLength(10);
        expect(s.questions).toHaveLength(5);
      }
    }
  });

  it('passes strict word-by-word phonics audit for every level maxStage', () => {
    for (const item of READING_MATERIALS) {
      const lvlMeta = READING_LEVELS.find((l) => l.id === item.level)!;
      expect(item.audit.length).toBeGreaterThan(0);

      for (const entry of item.audit) {
        expect(entry.stageIntroduced).toBeLessThanOrEqual(lvlMeta.maxStage);
        expect(['Decodable', 'Tricky Word']).toContain(entry.decodableStatus);
        expect(entry.reason.length).toBeGreaterThan(0);
      }
    }
  });

  it('configures complete ElevenLabs normal & slow line voiceovers, word timings, word audio, and question audio for all 30 activities', () => {
    const manifestItems = manifest.items as Record<string, { url: string; bytes?: number }>;

    for (const item of READING_MATERIALS) {
      const audioMeta = READING_ADVENTURE_AUDIO[item.id];
      expect(audioMeta, `Missing audio metadata for ${item.id}`).toBeDefined();
      expect(audioMeta.lines).toHaveLength(item.lines.length);

      for (let i = 0; i < item.lines.length; i++) {
        const lineAudio = audioMeta.lines[i];
        expect(lineAudio.text).toBe(item.lines[i]);
        expect(lineAudio.normalAudioUrl).toBe(
          `/assets/audio/phonics/reading-adventures/${item.id}/line${i + 1}.mp3`
        );
        expect(lineAudio.slowAudioUrl).toBe(
          `/assets/audio/phonics/reading-adventures/${item.id}/slow/line${i + 1}.mp3`
        );
        expect(lineAudio.normalDurationSec).toBeGreaterThan(0.3);
        expect(lineAudio.slowDurationSec).toBeGreaterThan(0.3);
        expect(lineAudio.normalWords.length).toBeGreaterThan(0);
        expect(lineAudio.slowWords.length).toBe(lineAudio.normalWords.length);

        for (const w of lineAudio.normalWords) {
          expect(w.endSec).toBeGreaterThanOrEqual(w.startSec);
          if (w.clean) {
            expect(w.letters.length).toBeGreaterThan(0);
            expect(READING_ADVENTURE_WORD_AUDIO[w.clean]).toBeTruthy();
            const slug = w.clean.replace(/[^a-z0-9'-]/g, '');
            expect(manifestItems[`words:${slug}`]).toBeDefined();
          }
        }
      }

      for (const q of item.questions) {
        expect(audioMeta.questionAudioUrls[q.id]).toBe(
          `/assets/audio/phonics/reading-adventures/${item.id}/questions/${q.id}.mp3`
        );
      }
    }
  });

  it('initializes ReadingAdventuresProgress cleanly', () => {
    const p = defaultReadingAdventuresProgress();
    expect(p.completedIds).toEqual([]);
    expect(p.quizScores).toEqual({});
    expect(p.totalPoints).toBe(0);
  });
});
