export interface AudioStep {
  url?: string;
  text?: string;
}

type PlayingListener = (playing: boolean) => void;

class Level1AudioManager {
  private currentAudio: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private volume = 0.9;
  private muted = false;
  private playing = false;
  private runId = 0;
  private listeners = new Set<PlayingListener>();
  private preloadCache = new Map<string, HTMLAudioElement>();
  private feedbackAudios: { correct: HTMLAudioElement; wrong: HTMLAudioElement } | null = null;
  private activeFeedback: HTMLAudioElement | null = null;
  private lastWrongAt = 0;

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
      // Preload ElevenLabs British English A1 instruction voiceovers
      this.preload([
        '/assets/vocabulary/audio/instructions/say.mp3',
        '/assets/vocabulary/audio/instructions/find.mp3',
        '/assets/vocabulary/audio/instructions/match.mp3',
        '/assets/vocabulary/audio/instructions/where_is.mp3',
        '/assets/vocabulary/audio/instructions/pop.mp3',
        '/assets/vocabulary/audio/instructions/odd_one.mp3',
        '/assets/vocabulary/audio/instructions/missing.mp3',
        '/assets/vocabulary/audio/instructions/choose.mp3',
      ]);
    }
  }

  subscribe(listener: PlayingListener): () => void {
    this.listeners.add(listener);
    listener(this.playing);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private setPlaying(next: boolean) {
    this.playing = next;
    this.listeners.forEach((fn) => fn(next));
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

  preload(urls: string[]) {
    urls.forEach((url) => {
      if (!url || this.preloadCache.has(url)) return;
      const audio = new Audio();
      audio.preload = 'auto';
      audio.src = url;
      this.preloadCache.set(url, audio);
      if (this.preloadCache.size > 40) {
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
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.setPlaying(false);
  }

  private getCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx) this.audioCtx = new Ctx();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  private playUrlSingle(url: string, fallbackText: string | undefined, myRun: number): Promise<void> {
    return new Promise((resolve) => {
      if (this.muted || myRun !== this.runId) {
        resolve();
        return;
      }

      const audio = new Audio(url);
      audio.volume = this.muted ? 0 : this.volume;
      this.currentAudio = audio;

      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        if (this.currentAudio === audio) this.currentAudio = null;
        resolve();
      };

      audio.onended = done;
      audio.onerror = () => {
        if (this.currentAudio === audio) this.currentAudio = null;
        if (fallbackText && myRun === this.runId) {
          this.speakTextSingle(fallbackText, myRun).then(done);
        } else {
          done();
        }
      };

      audio.play().catch(() => {
        if (fallbackText && myRun === this.runId) {
          this.speakTextSingle(fallbackText, myRun).then(done);
        } else {
          done();
        }
      });
    });
  }

  private speakTextSingle(text: string, myRun: number): Promise<void> {
    return new Promise((resolve) => {
      if (this.muted || myRun !== this.runId || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        resolve();
        return;
      }

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = 0.88;
      utterance.pitch = 1.04;
      utterance.volume = this.muted ? 0 : this.volume;

      const voices = window.speechSynthesis.getVoices();
      const gbVoice =
        voices.find((v) => v.lang === 'en-GB' && /libby|sonia|ryan|lily|serena|kate/i.test(v.name)) ||
        voices.find((v) => v.lang.startsWith('en-GB'));
      if (gbVoice) utterance.voice = gbVoice;

      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();
      window.speechSynthesis.speak(utterance);
    });
  }

  async playWord(audioUrl: string, wordName: string): Promise<void> {
    this.stop();
    const myRun = this.runId;
    this.setPlaying(true);
    await this.playUrlSingle(audioUrl, wordName, myRun);
    if (myRun === this.runId) {
      this.setPlaying(false);
    }
  }

  async playPromptAndWord(promptKey: 'say' | 'find' | 'match' | 'where_is' | 'pop', audioUrl: string, wordName: string): Promise<void> {
    this.stop();
    const myRun = this.runId;
    this.setPlaying(true);
    const promptUrl = `/assets/vocabulary/audio/instructions/${promptKey}.mp3`;
    await this.playUrlSingle(promptUrl, undefined, myRun);
    if (myRun === this.runId) {
      await new Promise((r) => window.setTimeout(r, 140));
    }
    if (myRun === this.runId) {
      await this.playUrlSingle(audioUrl, wordName, myRun);
    }
    if (myRun === this.runId) {
      this.setPlaying(false);
    }
  }

  async playPrompt(promptKey: 'odd_one' | 'missing' | 'choose', fallbackText?: string): Promise<void> {
    this.stop();
    const myRun = this.runId;
    this.setPlaying(true);
    await this.playUrlSingle(`/assets/vocabulary/audio/instructions/${promptKey}.mp3`, fallbackText, myRun);
    if (myRun === this.runId) {
      this.setPlaying(false);
    }
  }

  async playWordSequence(items: Array<{ audio: string; name: string }>, delayMs = 380): Promise<void> {
    this.stop();
    const myRun = this.runId;
    this.setPlaying(true);
    for (let i = 0; i < items.length; i++) {
      if (myRun !== this.runId) break;
      await this.playUrlSingle(items[i].audio, items[i].name, myRun);
      if (i < items.length - 1 && myRun === this.runId) {
        await new Promise((r) => window.setTimeout(r, delayMs));
      }
    }
    if (myRun === this.runId) {
      this.setPlaying(false);
    }
  }

  async playClue(clueText: string): Promise<void> {
    this.stop();
    const myRun = this.runId;
    this.setPlaying(true);
    await this.speakTextSingle(clueText, myRun);
    if (myRun === this.runId) {
      this.setPlaying(false);
    }
  }

  playNaturalSound(kind: 'dog' | 'cat' | 'bird' | 'cow' | 'duck' | 'frog' | 'bee' | 'sheep'): Promise<void> {
    this.stop();
    const myRun = this.runId;
    const ctx = this.getCtx();
    if (!ctx || this.muted) return Promise.resolve();

    this.setPlaying(true);
    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.value = 0.25 * this.volume;
    gain.connect(ctx.destination);

    const osc = ctx.createOscillator();
    osc.connect(gain);

    if (kind === 'bird') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1600, now);
      osc.frequency.exponentialRampToValueAtTime(2400, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(1700, now + 0.24);
      osc.frequency.exponentialRampToValueAtTime(2500, now + 0.38);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.46);
    } else if (kind === 'dog') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.14);
      osc.frequency.setValueAtTime(280, now + 0.22);
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.38);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.start(now);
      osc.stop(now + 0.44);
    } else if (kind === 'cat') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.18);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.55);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
      osc.start(now);
      osc.stop(now + 0.62);
    } else if (kind === 'cow') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.linearRampToValueAtTime(125, now + 0.7);
      gain.gain.value = 0.14 * this.volume;
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
      osc.start(now);
      osc.stop(now + 0.78);
    } else if (kind === 'duck') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.15);
      osc.frequency.setValueAtTime(430, now + 0.22);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.38);
      gain.gain.value = 0.1 * this.volume;
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.start(now);
      osc.stop(now + 0.44);
    } else if (kind === 'frog') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.12);
      osc.frequency.setValueAtTime(180, now + 0.22);
      osc.frequency.exponentialRampToValueAtTime(350, now + 0.34);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.42);
    } else if (kind === 'bee') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(210, now);
      gain.gain.value = 0.1 * this.volume;
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
      osc.start(now);
      osc.stop(now + 0.62);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(330, now);
      osc.frequency.linearRampToValueAtTime(290, now + 0.45);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.start(now);
      osc.stop(now + 0.52);
    }

    return new Promise((resolve) => {
      window.setTimeout(() => {
        if (myRun === this.runId) this.setPlaying(false);
        resolve();
      }, 650);
    });
  }

  playFeedback(type: 'correct' | 'wrong' | 'pop' | 'complete') {
    if (this.muted) return;

    // Reuse the exact Alphabet activity audio assets for correct/wrong feedback
    if (type === 'correct' || type === 'wrong' || type === 'complete') {
      const nowMs = Date.now();
      if (type === 'wrong' && nowMs - this.lastWrongAt < 350) return;
      if (type === 'wrong') this.lastWrongAt = nowMs;

      if (this.activeFeedback) {
        try {
          this.activeFeedback.pause();
          this.activeFeedback.currentTime = 0;
        } catch {
          // ignore
        }
        this.activeFeedback = null;
      }

      const key = type === 'wrong' ? 'wrong' : 'correct';
      const el = this.feedbackAudios?.[key];
      if (el) {
        try {
          el.pause();
          el.currentTime = 0;
          el.volume = this.muted ? 0 : this.volume;
          this.activeFeedback = el;
          const playPromise = el.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {
              this.playSynthesizedFeedback(type);
            });
          }
          return;
        } catch {
          // fall through to synthesized fallback
        }
      }
    }

    this.playSynthesizedFeedback(type);
  }

  private playSynthesizedFeedback(type: 'correct' | 'wrong' | 'pop' | 'complete') {
    const ctx = this.getCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.connect(ctx.destination);

    if (type === 'correct') {
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        g.gain.setValueAtTime(0.18 * this.volume, now + idx * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.28);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.3);
      });
    } else if (type === 'wrong') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.linearRampToValueAtTime(210, now + 0.22);
      gain.gain.setValueAtTime(0.16 * this.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + 0.26);
    } else if (type === 'pop') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.1);
      gain.gain.setValueAtTime(0.22 * this.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'complete') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.1);
        g.gain.setValueAtTime(0.18 * this.volume, now + idx * 0.1);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.36);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 0.38);
      });
    }
  }
}

export const audioManager = new Level1AudioManager();
