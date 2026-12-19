import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  getLetterNameSpeech,
  getPhonemeEntry,
  getPurePhonemeSpeech,
  isMultiLetterPhoneme,
  isSingleLetter,
  splitWordToPhonemes,
} from '../audio/phonemeMap';
import { ENCOURAGEMENT_LIBRARY } from '../audio/encouragementCatalog';
import { audioEngine } from '../audio/audioEngine';

describe('Pure Phoneme vs Letter Name Audio Mapping', () => {
  it('distinguishes pure consonant phonemes from letter names without adding schwa', () => {
    expect(getPurePhonemeSpeech('s')).toBe('sss');
    expect(getLetterNameSpeech('s')).toBe('letter ess');
    expect(getPurePhonemeSpeech('s')).not.toBe(getLetterNameSpeech('s'));

    expect(getPurePhonemeSpeech('m')).toBe('mmm');
    expect(getLetterNameSpeech('m')).toBe('letter emm');
    expect(getLetterNameSpeech('z')).toBe('letter zed');
  });

  it('identifies single letters vs digraphs/trigraphs', () => {
    expect(isSingleLetter('s')).toBe(true);
    expect(isSingleLetter('sh')).toBe(false);
    expect(isMultiLetterPhoneme('sh')).toBe(true);
    expect(isMultiLetterPhoneme('s')).toBe(false);
  });

  it('splits words into accurate decodable graphemes for inline story sound-out', () => {
    expect(splitWordToPhonemes('ship')).toEqual(['sh', 'i', 'p']);
    expect(splitWordToPhonemes('night')).toEqual(['n', 'igh', 't']);
    expect(splitWordToPhonemes('telephone')).toEqual(['t', 'e', 'l', 'e', 'ph', 'o', 'n', 'e']);
  });

  it('maps every Stage 1, 2, and 3 letter synchronously to its recorded pure-phoneme MP3 asset', () => {
    const letters = [
      's', 'a', 't', 'p', 'i', 'n',
      'c', 'k', 'e', 'h', 'r', 'm', 'd',
      'g', 'o', 'u', 'l', 'f', 'b',
    ];
    for (const ch of letters) {
      const entry = getPhonemeEntry(ch);
      expect(entry).toBeDefined();
      expect(entry!.audioAsset).toBe(`/audio/phonics/pure-phonemes/${ch}-pure.mp3`);
    }
  });

  it('maps both Capital S and Small s to the same pure /s/ phoneme asset and verifies TIP audio files exist', () => {
    const upperS = getPhonemeEntry('S');
    const lowerS = getPhonemeEntry('s');
    expect(upperS).toBeDefined();
    expect(lowerS).toBeDefined();
    expect(upperS!.audioAsset).toBe('/audio/phonics/pure-phonemes/s-pure.mp3');
    expect(lowerS!.audioAsset).toBe('/audio/phonics/pure-phonemes/s-pure.mp3');
    expect(upperS!.phoneme).toBe('/s/');
    expect(lowerS!.phoneme).toBe('/s/');

    const items = manifest.items as Record<string, { url: string; bytes?: number }>;
    const requiredKeys = [
      'pure-phonemes:s',
      'pure-phonemes:t',
      'pure-phonemes:i',
      'pure-phonemes:p',
      'words:tip',
    ];
    for (const k of requiredKeys) {
      expect(items[k], `Missing manifest entry ${k}`).toBeDefined();
      expect(items[k].bytes ?? 0).toBeGreaterThan(1000);
    }
  });

  it('selects encouragement clips without repeating the previous clip consecutively', () => {
    expect(ENCOURAGEMENT_LIBRARY.correct.length).toBe(12);
    expect(ENCOURAGEMENT_LIBRARY.activityComplete.length).toBe(7);
    expect(ENCOURAGEMENT_LIBRARY.lessonComplete.length).toBe(6);
    expect(ENCOURAGEMENT_LIBRARY.stageComplete.length).toBe(6);
    expect(ENCOURAGEMENT_LIBRARY.achievements.length).toBe(7);

    let prev = audioEngine.pickEncouragementClip('correct').id;
    for (let i = 0; i < 15; i++) {
      const next = audioEngine.pickEncouragementClip('correct').id;
      expect(next).not.toBe(prev);
      prev = next;
    }
  });
});
