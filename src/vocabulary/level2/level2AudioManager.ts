/**
 * Dedicated ElevenLabs-only Audio Manager for Vocabulary Level 2.
 *
 * Strictly uses pre-generated British English female ElevenLabs MP3 assets
 * (stored under public/assets/vocabulary/level2/audio/ and existing R2 word MP3s).
 * Never falls back to browser TTS / robotic OS voices.
 */

export type Level2InstructionKey =
  | 'this_is_a'
  | 'this_is_an'
  | 'listen_carefully'
  | 'match_word_picture'
  | 'find_matching_picture'
  | 'find_matching_pair'
  | 'try_another_card'
  | 'complete_the_word'
  | 'which_letter_missing';

export type Level2QuestionKey = 'where_is_the' | 'find_the';

export type Level2FeedbackVoiceKey = 'well_done' | 'excellent_work' | 'try_again';

const L2_AUDIO_BASE = '/assets/vocabulary/level2/audio';

const INSTRUCTION_URLS: Record<Level2InstructionKey, string> = {
  this_is_a: `${L2_AUDIO_BASE}/instructions/this_is_a.mp3`,
  this_is_an: `${L2_AUDIO_BASE}/instructions/this_is_an.mp3`,
  listen_carefully: `${L2_AUDIO_BASE}/instructions/listen_carefully.mp3`,
  match_word_picture: `${L2_AUDIO_BASE}/instructions/match_word_picture.mp3`,
  find_matching_picture: `${L2_AUDIO_BASE}/instructions/find_matching_picture.mp3`,
  find_matching_pair: `${L2_AUDIO_BASE}/instructions/find_matching_pair.mp3`,
  try_another_card: `${L2_AUDIO_BASE}/instructions/try_another_card.mp3`,
  complete_the_word: `${L2_AUDIO_BASE}/instructions/complete_the_word.mp3`,
  which_letter_missing: `${L2_AUDIO_BASE}/instructions/which_letter_missing.mp3`,
};

const QUESTION_URLS: Record<Level2QuestionKey, string> = {
  where_is_the: `${L2_AUDIO_BASE}/questions/where_is_the.mp3`,
  find_the: `${L2_AUDIO_BASE}/questions/find_the.mp3`,
};

const FEEDBACK_VOICE_URLS: Record<Level2FeedbackVoiceKey, string> = {
  well_done: `${L2_AUDIO_BASE}/feedback/well_done.mp3`,
  excellent_work: `${L2_AUDIO_BASE}/feedback/excellent_work.mp3`,
  try_again: `${L2_AUDIO_BASE}/feedback/try_again.mp3`,
};

export interface AudioController {
  isPlaying(): boolean;
  isMuted(): boolean;
  getVolume(): number;
  setVolume(val: number): void;
  setMuted(muted: boolean): void;
  subscribe(listener: (playing: boolean) => void): () => void;
}

type PlayingListener = (playing: boolean) => void;
type UnavailableListener = (missingAsset: string | null) => void;

class Level2AudioManager implements AudioController {
  private currentAudio: HTMLAudioElement | null = null;
  private activeFeedback: HTMLAudioElement | null = null;
  private feedbackAudios: { correct: HTMLAudioElement; wrong: HTMLAudioElement } | null = null;
  private preloadCache = new Map<string, HTMLAudioElement>();
  private missingAssets = new Set<string>();
  private volume = 0.9;
  private muted = false;
  private playing = false;
  private runId = 0;
  private lastWrongAt = 0;
  private lastUnavailable: string | null = null;
  private playingListeners = new Set<PlayingListener>();
  private unavailableListeners = new Set<UnavailableListener>();

  constructor() {
    try {
      const savedVol = localStorage.getItem('edtechra_l1_volume');
      if (savedVol !== null) this.volume = Math.min(1, Math.max(0, Number(savedVol)));
      const savedMute = localStorage.getItem('edtechra_l1_muted');
      if (savedMute !== null) this.muted = savedMute === 'true';
    } catch {
      // ignore storage errors
    }

    if (typeof window !== 'undefined') {
      const correct = new Audio('/assets/alphabets/audio/correct.mp3');
      const wrong = new Audio('/assets/alphabets/audio/wrong.mp3');
      correct.preload = 'auto';
      wrong.preload = 'auto';
      this.feedbackAudios = { correct, wrong };

      this.preload([
        ...Object.values(INSTRUCTION_URLS),
        ...Object.values(QUESTION_URLS),
        ...Object.values(FEEDBACK_VOICE_URLS),
      ]);
    }
  }

  subscribe(listener: PlayingListener): () => void {
    this.playingListeners.add(listener);
    listener(this.playing);
    return () => {
      this.playingListeners.delete(listener);
    };
  }

  subscribeUnavailable(listener: UnavailableListener): () => void {
    this.unavailableListeners.add(listener);
    listener(this.lastUnavailable);
    return () => {
      this.unavailableListeners.delete(listener);
    };
  }

  private setPlaying(next: boolean) {
    this.playing = next;
    this.playingListeners.forEach((fn) => fn(next));
  }

  private setUnavailable(assetLabel: string | null) {
    this.lastUnavailable = assetLabel;
    this.unavailableListeners.forEach((fn) => fn(assetLabel));
  }

  private reportMissingAsset(label: string, url?: string | null) {
    const key = url ? `${label} (${url})` : label;
    if (!this.missingAssets.has(key)) {
      this.missingAssets.add(key);
      console.warn('[Level2Audio] Missing or failed ElevenLabs audio asset:', key);
    }
    this.setUnavailable(label);
  }

  getMissingAssets(): string[] {
    return Array.from(this.missingAssets);
  }

  isPlaying(): boolean {
    return this.playing;
  }

  getVolume(): number {
    return this.volume;
  }

  setVolume(val: number) {
    this.volume = Math.min(1, Math.max(0, val));
    if (this.currentAudio) {
      this.currentAudio.volume = this.muted ? 0 : this.volume;
    }
    try {
      localStorage.setItem('edtechra_l1_volume', String(this.volume));
    } catch {
      // ignore
    }
  }

  isMuted(): boolean {
    return this.muted;
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.currentAudio) {
      this.currentAudio.volume = this.muted ? 0 : this.volume;
    }
    if (muted) {
      this.stop();
    }
    try {
      localStorage.setItem('edtechra_l1_muted', String(this.muted));
    } catch {
      // ignore
    }
  }

  preload(urls: Array<string | null | undefined>) {
    if (typeof window === 'undefined') return;
    urls.forEach((url) => {
      if (!url || this.preloadCache.has(url)) return;
      const audio = new Audio();
      audio.preload = 'auto';
      audio.src = url;
      this.preloadCache.set(url, audio);
      if (this.preloadCache.size > 60) {
        const firstKey = this.preloadCache.keys().next().value;
        if (firstKey) this.preloadCache.delete(firstKey);
      }
    });
  }

  stop() {
    this.runId++;
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    this.setPlaying(false);
  }

  private playUrlSingle(url: string, label: string, myRun: number): Promise<boolean> {
    return new Promise((resolve) => {
      if (this.muted || myRun !== this.runId) {
        resolve(false);
        return;
      }

      const audio = new Audio(url);
      audio.volume = this.muted ? 0 : this.volume;
      this.currentAudio = audio;

      let finished = false;
      const done = (ok: boolean) => {
        if (finished) return;
        finished = true;
        if (this.currentAudio === audio) this.currentAudio = null;
        resolve(ok);
      };

      audio.onended = () => done(true);
      audio.onerror = () => {
        this.reportMissingAsset(label, url);
        done(false);
      };

      audio.play().catch((err) => {
        // Autoplay restriction is not a missing file; only log real load failures
        if (err && err.name !== 'NotAllowedError' && err.name !== 'AbortError') {
          this.reportMissingAsset(label, url);
        }
        done(false);
      });
    });
  }

  private async playSequence(steps: Array<{ url: string; label: string }>, gapMs = 70): Promise<void> {
    this.stop();
    const myRun = this.runId;
    this.setUnavailable(null);
    this.setPlaying(true);

    for (let i = 0; i < steps.length; i++) {
      if (myRun !== this.runId) break;
      const ok = await this.playUrlSingle(steps[i].url, steps[i].label, myRun);
      if (!ok) break;
      if (i < steps.length - 1 && myRun === this.runId && gapMs > 0) {
        await new Promise((r) => window.setTimeout(r, gapMs));
      }
    }

    if (myRun === this.runId) {
      this.setPlaying(false);
    }
  }

  async playWord(audioUrl: string | null, wordName: string): Promise<void> {
    if (!audioUrl) {
      this.stop();
      this.reportMissingAsset(wordName, null);
      return;
    }
    await this.playSequence([{ url: audioUrl, label: wordName }], 0);
  }

  async playIntroduceWord(item: { name: string; audio: string | null }): Promise<void> {
    if (!item.audio) {
      this.stop();
      this.reportMissingAsset(item.name, null);
      return;
    }
    const useAn = /^[aeiou]/i.test(item.name.trim());
    const prefixUrl = useAn ? INSTRUCTION_URLS.this_is_an : INSTRUCTION_URLS.this_is_a;
    await this.playSequence(
      [
        { url: prefixUrl, label: useAn ? 'this_is_an' : 'this_is_a' },
        { url: item.audio, label: item.name },
      ],
      60
    );
  }

  async playWhereIsWord(item: { name: string; audio: string | null }): Promise<void> {
    if (!item.audio) {
      this.stop();
      this.reportMissingAsset(item.name, null);
      return;
    }
    await this.playSequence(
      [
        { url: QUESTION_URLS.where_is_the, label: 'where_is_the' },
        { url: item.audio, label: item.name },
      ],
      60
    );
  }

  async playCompleteWord(item: { name: string; audio: string | null }, includePrompt: boolean): Promise<void> {
    if (!item.audio) {
      this.stop();
      this.reportMissingAsset(item.name, null);
      return;
    }
    if (includePrompt) {
      await this.playSequence(
        [
          { url: INSTRUCTION_URLS.complete_the_word, label: 'complete_the_word' },
          { url: item.audio, label: item.name },
        ],
        140
      );
    } else {
      await this.playWord(item.audio, item.name);
    }
  }

  async playInstruction(key: Level2InstructionKey): Promise<void> {
    await this.playSequence([{ url: INSTRUCTION_URLS[key], label: key }], 0);
  }

  async playFeedbackVoice(key: Level2FeedbackVoiceKey): Promise<void> {
    await this.playSequence([{ url: FEEDBACK_VOICE_URLS[key], label: key }], 0);
  }

  playFeedback(type: 'correct' | 'wrong' | 'complete') {
    if (this.muted || !this.feedbackAudios) return;
    if (type === 'wrong') {
      const now = Date.now();
      if (now - this.lastWrongAt < 350) return;
      this.lastWrongAt = now;
    }
    if (this.activeFeedback) {
      try {
        this.activeFeedback.pause();
        this.activeFeedback.currentTime = 0;
      } catch {
        // ignore
      }
      this.activeFeedback = null;
    }
    const base = type === 'wrong' ? this.feedbackAudios.wrong : this.feedbackAudios.correct;
    const clip = base.cloneNode(true) as HTMLAudioElement;
    clip.volume = this.muted ? 0 : Math.min(1, this.volume);
    this.activeFeedback = clip;
    clip.onended = () => {
      if (this.activeFeedback === clip) this.activeFeedback = null;
    };
    clip.play().catch(() => {});
  }
}

export const level2AudioManager = new Level2AudioManager();
