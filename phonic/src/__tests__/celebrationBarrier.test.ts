import { afterEach, describe, expect, it, vi } from 'vitest';
import { audioEngine } from '../audio/audioEngine';

describe('Celebration Audio & Transition Barrier', () => {
  afterEach(() => {
    audioEngine.setCelebrationLock(false);
    audioEngine.stopSpeech(true);
  });

  it('blocks speech, asset playback, and letter intro while celebration lock is active', () => {
    audioEngine.setSettings(true, true, 0.9);
    audioEngine.setCelebrationLock(true);

    expect(audioEngine.isCelebrationLocked()).toBe(true);

    const onEndAsset = vi.fn();
    const played = audioEngine.playAssetUrl('/audio/phonics/pure-phonemes/s-pure.mp3', {
      onEnd: onEndAsset,
    });
    expect(played).toBe(false);
    expect(onEndAsset).not.toHaveBeenCalled();

    const onPhase = vi.fn();
    audioEngine.speakLetterIntro('S', 's', onPhase);
    expect(onPhase).not.toHaveBeenCalled();

    const onEndSpeak = vi.fn();
    audioEngine.speak('Hello', { onEnd: onEndSpeak });
    expect(onEndSpeak).not.toHaveBeenCalled();

    audioEngine.setCelebrationLock(false);
    expect(audioEngine.isCelebrationLocked()).toBe(false);
  });
});
