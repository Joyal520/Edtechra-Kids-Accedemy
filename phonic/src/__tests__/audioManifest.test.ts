import { describe, expect, it } from 'vitest';
import { PHONEME_BY_GRAPHEME, PHONEME_DICTIONARY } from '../audio/phonemeDictionary';
import { LETTER_NAME_SPEECH, getLetterNameSpeech, getPurePhonemeSpeech } from '../audio/phonemeMap';
import manifest from '../../public/audio/phonics/manifest.json';

describe('Phoneme Dictionary & British Kokoro Audio Manifest', () => {
  it('defines unique slugs and valid asset paths for all 70+ graphemes', () => {
    expect(PHONEME_DICTIONARY.length).toBeGreaterThanOrEqual(70);
    const slugs = new Set<string>();
    for (const entry of PHONEME_DICTIONARY) {
      expect(slugs.has(entry.slug)).toBe(false);
      slugs.add(entry.slug);
      expect(entry.audioAsset).toBe(`/audio/phonics/pure-phonemes/${entry.slug}-pure.mp3`);
      expect(entry.kokoroIpa.length).toBeGreaterThan(0);
    }
    expect(PHONEME_BY_GRAPHEME['s'].phoneme).toBe('/s/');
    expect(LETTER_NAME_SPEECH['z']).toBe('zed');
    expect(getLetterNameSpeech('z')).toBe('letter zed');
    expect(getPurePhonemeSpeech('s')).not.toBe(getLetterNameSpeech('s'));
  });

  it('verifies generated manifest uses British Kokoro voice and never auto-approves pure phonemes', () => {
    expect(manifest.engine).toBe('Kokoro-82M');
    expect(manifest.language).toBe('en-GB');
    expect(manifest.selectedVoice).toBe('bf_emma');
    expect(manifest.availableVoices).toContain('bf_emma');
    expect(manifest.availableVoices).toContain('bm_daniel');

    const items = Object.values(manifest.items) as Array<{
      id: string;
      category: string;
      status: string;
      url: string;
      bytes?: number;
    }>;

    const categories = new Set(items.map((i) => i.category));
    expect(categories.has('pure-phonemes')).toBe(true);
    expect(categories.has('letter-names')).toBe(true);
    expect(categories.has('words')).toBe(true);
    expect(categories.has('segmentation')).toBe(true);
    expect(categories.has('blending')).toBe(true);
    expect(categories.has('instructions')).toBe(true);
    expect(categories.has('stories')).toBe(true);

    const pureItems = items.filter((i) => i.category === 'pure-phonemes');
    expect(pureItems.length).toBeGreaterThanOrEqual(70);
    for (const p of pureItems) {
      expect(p.status).not.toBe('APPROVED');
      expect(p.bytes ?? 0).toBeGreaterThan(500);
    }
  });
});
