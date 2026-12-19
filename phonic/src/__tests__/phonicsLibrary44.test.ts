import { describe, expect, it } from 'vitest';
import soundsManifest from '../../public/audio/phonics/sounds/manifest.json';
import {
  PHONICS_44_SOUNDS,
  resolveCanonicalPhonicsSound,
} from '../audio/phonicsSoundLibrary';

describe('Central 44-Sound Phonics Audio Library', () => {
  it('defines at least 44 canonical phonics sounds with unique IDs and canonical MP3 URLs', () => {
    expect(PHONICS_44_SOUNDS.length).toBeGreaterThanOrEqual(44);
    const ids = new Set<string>();
    const urls = new Set<string>();

    for (const s of PHONICS_44_SOUNDS) {
      expect(ids.has(s.id)).toBe(false);
      expect(urls.has(s.url)).toBe(false);
      ids.add(s.id);
      urls.add(s.url);
      expect(s.url).toBe(`/audio/phonics/sounds/${s.id}.mp3`);
      expect(s.graphemes.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('deduplicates spelling variants onto the exact same central audio file', () => {
    expect(resolveCanonicalPhonicsSound('c')?.url).toBe('/audio/phonics/sounds/k.mp3');
    expect(resolveCanonicalPhonicsSound('k')?.url).toBe('/audio/phonics/sounds/k.mp3');
    expect(resolveCanonicalPhonicsSound('ck')?.url).toBe('/audio/phonics/sounds/k.mp3');

    expect(resolveCanonicalPhonicsSound('s')?.url).toBe('/audio/phonics/sounds/s.mp3');
    expect(resolveCanonicalPhonicsSound('ss')?.url).toBe('/audio/phonics/sounds/s.mp3');

    expect(resolveCanonicalPhonicsSound('f')?.url).toBe('/audio/phonics/sounds/f.mp3');
    expect(resolveCanonicalPhonicsSound('ff')?.url).toBe('/audio/phonics/sounds/f.mp3');
    expect(resolveCanonicalPhonicsSound('ph')?.url).toBe('/audio/phonics/sounds/f.mp3');

    expect(resolveCanonicalPhonicsSound('ai')?.url).toBe('/audio/phonics/sounds/ai.mp3');
    expect(resolveCanonicalPhonicsSound('ay')?.url).toBe('/audio/phonics/sounds/ai.mp3');
    expect(resolveCanonicalPhonicsSound('a-e')?.url).toBe('/audio/phonics/sounds/ai.mp3');

    expect(resolveCanonicalPhonicsSound('ee')?.url).toBe('/audio/phonics/sounds/ee.mp3');
    expect(resolveCanonicalPhonicsSound('ea')?.url).toBe('/audio/phonics/sounds/ee.mp3');
    expect(resolveCanonicalPhonicsSound('e-e')?.url).toBe('/audio/phonics/sounds/ee.mp3');
    expect(resolveCanonicalPhonicsSound('ey')?.url).toBe('/audio/phonics/sounds/ee.mp3');

    expect(resolveCanonicalPhonicsSound('th')?.url).toBe('/audio/phonics/sounds/th-unvoiced.mp3');
    expect(resolveCanonicalPhonicsSound('th_voiced')?.url).toBe('/audio/phonics/sounds/th-voiced.mp3');
  });

  it('verifies every entry in public/audio/phonics/sounds/manifest.json has valid size, duration, and unique SHA-256', () => {
    expect(soundsManifest.totalCanonical44).toBe(44);
    const items = soundsManifest.items as Record<
      string,
      { id: string; url: string; durationSec: number; bytes: number; sha256: string }
    >;

    const seenHashes = new Set<string>();
    for (const s of PHONICS_44_SOUNDS) {
      const entry = items[s.id];
      expect(entry, `Missing sounds manifest entry for ${s.id}`).toBeDefined();
      expect(entry.url).toBe(s.url);
      expect(entry.bytes).toBeGreaterThan(500);
      expect(entry.durationSec).toBeGreaterThan(0.05);
      expect(seenHashes.has(entry.sha256)).toBe(false);
      seenHashes.add(entry.sha256);
    }
  });
});
