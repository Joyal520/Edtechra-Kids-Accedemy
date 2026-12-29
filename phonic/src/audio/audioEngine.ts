import {
  ENCOURAGEMENT_LIBRARY,
  type EncouragementCategory,
  type EncouragementClip,
} from './encouragementCatalog';
import {
  INSTRUCTION_SPECS,
  type AudioReviewStatus,
  type PhonicsAudioCategory,
} from './phonemeDictionary';
import {
  getLetterNameSpeech,
  getPhonemeEntry,
  getPurePhonemeSpeech,
  LETTER_NAME_SPEECH,
  normalizeGraphemeKey,
} from './phonemeMap';
import { resolveCanonicalPhonicsSound } from './phonicsSoundLibrary';

export type SfxName =
  | 'tap'
  | 'click'
  | 'transition'
  | 'correct'
  | 'tryAgain'
  | 'pop'
  | 'star'
  | 'confetti'
  | 'fanfare'
  | 'unlock'
  | 'drop'
  | 'slide'
  | 'flip'
  | 'whoosh';

import { phonicsAssetUrl } from '../utils/mediaUrl';

export const LETTER_TRACING_SOUND_URL = phonicsAssetUrl('https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/sfx/letter-tracing.mp3');

export interface ManifestAudioItem {
  id: string;
  category: PhonicsAudioCategory;
  label: string;
  slug: string;
  url: string;
  voice: string;
  status: AudioReviewStatus;
  bytes?: number;
  sha256?: string | null;
  phoneme?: string;
  kokoroIpa?: string;
  description?: string;
  articulationCue?: string;
  kind?: string;
  spokenPrompt?: string;
  phonemes?: string[];
  unitNumber?: number;
  updatedAt?: string;
}

export interface PhonicsAudioManifest {
  version: number;
  engine: string;
  language: string;
  selectedVoice: string;
  availableVoices: string[];
  voiceCompare?: Record<string, Record<string, string>>;
  generatedAt: string;
  items: Record<string, ManifestAudioItem>;
}

type SpeakingListener = (speaking: boolean, text: string) => void;

function slugifyWord(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9'-]/g, '');
}

export type LetterIntroPhase = 'idle' | 'upper' | 'lower' | 'both' | 'outro' | 'ready';

/**
 * Dynamic British English voiceover template for introducing capital and small letters.
 */
export function buildLetterIntroPhrases(upper: string, lower: string): {
  upperPhrase: string;
  lowerPhrase: string;
  bothPhrase: string;
  outroPhrase: string;
} {
  const cleanLower = lower.trim().toLowerCase();
  const speakName = (raw: string) => {
    const ch = raw.trim().toLowerCase();
    if (ch.length === 1 && LETTER_NAME_SPEECH[ch]) {
      return ch === 'z' ? 'zed' : raw.trim();
    }
    if (ch.length > 1) {
      return ch
        .split('')
        .map((c) => (c === 'z' ? 'zed' : c.toUpperCase()))
        .join(' ');
    }
    return raw.trim();
  };

  const upperSpoken = speakName(upper || cleanLower.toUpperCase());
  const lowerSpoken = speakName(lower || cleanLower);

  return {
    upperPhrase: `This is capital ${upperSpoken}.`,
    lowerPhrase: `This is small ${lowerSpoken}.`,
    bothPhrase: `Capital ${upperSpoken} and small ${lowerSpoken}.`,
    outroPhrase: "Now, let's learn to write them!",
  };
}

class AudioEngine {
  private soundEnabled = true;
  private sfxEnabled = true;
  private volume = 0.9;
  private celebrationLocked = false;
  private lastInstruction = '';
  private audioCtx: AudioContext | null = null;
  private preferredVoice: SpeechSynthesisVoice | null = null;
  private listeners = new Set<SpeakingListener>();
  private manifest: PhonicsAudioManifest | null = null;
  private manifestPromise: Promise<PhonicsAudioManifest | null> | null = null;
  private activeElement: HTMLAudioElement | null = null;
  private audioBufferCache = new Set<string>();
  private seqToken = 0;
  private phonemePlaying = false;
  private lastSfxTime: Partial<Record<SfxName, number>> = {};
  private brushGain: GainNode | null = null;
  private brushFilter: BiquadFilterNode | null = null;
  private brushSource: AudioBufferSourceNode | null = null;
  private brushSourceIsRecorded = false;
  private brushAudioBuffer: AudioBuffer | null = null;
  private brushBufferLoading: Promise<AudioBuffer | null> | null = null;
  private brushBufferFailed = false;
  private brushDecayTimer: number | null = null;
  private lastEncouragementId: Partial<Record<EncouragementCategory, string>> = {};
  private lastCorrectEncouragementAt = 0;
  private encouragementTimer: number | null = null;
  private elevenLabsBlobCache = new Map<string, string>();
  private elevenLabsExhaustedKeys = new Set<string>();

  private getElevenLabsRuntimeKeys(): string[] {
    const env = (import.meta as unknown as { env?: Record<string, unknown> }).env ?? {};
    if (env.VITEST) return [];
    const primary = typeof env.VITE_ELEVENLABS_API_KEY === 'string' ? env.VITE_ELEVENLABS_API_KEY.trim() : '';
    const fallback =
      typeof env.VITE_ELEVENLABS_FALLBACK_API_KEY === 'string'
        ? env.VITE_ELEVENLABS_FALLBACK_API_KEY.trim()
        : '';
    const out: string[] = [];
    for (const k of [primary, fallback]) {
      if (k && !out.includes(k) && !this.elevenLabsExhaustedKeys.has(k)) {
        out.push(k);
      }
    }
    return out;
  }

  constructor() {
    if (typeof window !== 'undefined') {
      if ('speechSynthesis' in window) {
        this.pickVoice();
        window.speechSynthesis.onvoiceschanged = () => this.pickVoice();
      }
      void this.loadManifest();
    }
  }

  async loadManifest(): Promise<PhonicsAudioManifest | null> {
    if (this.manifest) return this.manifest;
    if (this.manifestPromise) return this.manifestPromise;
    if (typeof window === 'undefined' || typeof fetch !== 'function') return null;

    this.manifestPromise = fetch('/assets/phonics/audio/phonics/manifest.json')
      .then((res) => (res.ok ? (res.json() as Promise<PhonicsAudioManifest>) : null))
      .then((data) => {
        if (data?.items) {
          for (const key of Object.keys(data.items)) {
            const item = data.items[key];
            if (item?.url) {
              item.url = phonicsAssetUrl(item.url);
            }
          }
          if (data.voiceCompare) {
            for (const voiceKey of Object.keys(data.voiceCompare)) {
              const voiceMap = data.voiceCompare[voiceKey];
              if (voiceMap && typeof voiceMap === 'object') {
                for (const sampleKey of Object.keys(voiceMap)) {
                  if (typeof voiceMap[sampleKey] === 'string') {
                    voiceMap[sampleKey] = phonicsAssetUrl(voiceMap[sampleKey]);
                  }
                }
              }
            }
          }
          this.manifest = data;
        }
        return this.manifest;
      })
      .catch(() => null);

    return this.manifestPromise;
  }

  getManifestSync(): PhonicsAudioManifest | null {
    return this.manifest;
  }

  private pickVoice() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return;
    // Prioritize natural neural British English (en-GB) voices over robotic desktop voices
    this.preferredVoice =
      voices.find(
        (v) =>
          /en[-_]GB/i.test(v.lang) &&
          /(Natural|Neural|Online|Google UK English Female)/i.test(v.name)
      ) ||
      voices.find(
        (v) =>
          /en[-_]GB/i.test(v.lang) &&
          /(Libby|Sonia|Maisie|Serena|Kate|Martha|Emma)/i.test(v.name)
      ) ||
      voices.find(
        (v) =>
          /en[-_]GB/i.test(v.lang) &&
          !/(Desktop|eSpeak|George|Hazel|Compact)/i.test(v.name)
      ) ||
      voices.find(
        (v) =>
          /^en/i.test(v.lang) &&
          /(Natural|Neural|Online|Aria|Jenny|Google US English)/i.test(v.name)
      ) ||
      voices.find((v) => /en[-_]GB/i.test(v.lang)) ||
      voices.find((v) => /^en/i.test(v.lang)) ||
      voices[0];
  }

  subscribeSpeaking(fn: SpeakingListener): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private notifySpeaking(speaking: boolean, text = '') {
    this.listeners.forEach((fn) => fn(speaking, text));
  }

  setSettings(soundEnabled: boolean, sfxEnabled: boolean, volume = 0.9) {
    this.soundEnabled = soundEnabled;
    this.sfxEnabled = sfxEnabled;
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.activeElement) {
      this.activeElement.volume = this.volume;
    }
    if (!soundEnabled) this.stopSpeech();
    if (!soundEnabled || !sfxEnabled) this.stopTraceBrushSound();
  }

  getVolume() {
    return this.volume;
  }

  setCelebrationLock(locked: boolean) {
    this.celebrationLocked = locked;
    if (locked) {
      this.stopSpeech(true);
      this.stopTraceBrushSound();
    }
  }

  isCelebrationLocked() {
    return this.celebrationLocked;
  }

  stopSpeech(resetSequence = true) {
    if (resetSequence) {
      this.seqToken += 1;
    }
    if (this.encouragementTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.encouragementTimer);
      this.encouragementTimer = null;
    }
    this.phonemePlaying = false;
    if (this.activeElement) {
      try {
        this.activeElement.pause();
        this.activeElement.currentTime = 0;
      } catch {
        // ignore audio reset issues
      }
      this.activeElement = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.notifySpeaking(false, '');
  }

  private hasAsset(itemId: string): ManifestAudioItem | null {
    const rec = this.manifest?.items?.[itemId];
    if (!rec || !rec.url) return null;
    if (rec.status === 'REJECTED' || rec.status === 'NOT GENERATED') return null;
    return rec;
  }

  playAssetUrl(
    url: string,
    opts?: {
      playbackRate?: number;
      label?: string;
      onEnd?: () => void;
      onError?: () => void;
      interrupt?: boolean;
      preserveSequence?: boolean;
    }
  ): boolean {
    if (this.celebrationLocked) {
      return false;
    }
    if (!this.soundEnabled || typeof Audio === 'undefined') {
      opts?.onEnd?.();
      return false;
    }
    if (opts?.interrupt !== false) {
      this.stopSpeech(!opts?.preserveSequence);
    }

    try {
      const audio = new Audio(url);
      audio.volume = this.volume;
      audio.playbackRate = opts?.playbackRate ?? 1.0;
      this.activeElement = audio;
      this.audioBufferCache.add(url);
      this.notifySpeaking(true, opts?.label ?? url);

      audio.onended = () => {
        if (this.activeElement === audio) this.activeElement = null;
        this.notifySpeaking(false, '');
        opts?.onEnd?.();
      };
      audio.onerror = () => {
        if (this.activeElement === audio) this.activeElement = null;
        this.notifySpeaking(false, '');
        if (opts?.onError) opts.onError();
        else opts?.onEnd?.();
      };

      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          if (this.activeElement === audio) this.activeElement = null;
          this.notifySpeaking(false, '');
          if (opts?.onError) opts.onError();
          else opts?.onEnd?.();
        });
      }
      return true;
    } catch {
      opts?.onError?.();
      return false;
    }
  }

  private speakWebSpeech(
    text: string,
    opts?: {
      rate?: number;
      pitch?: number;
      onEnd?: () => void;
    }
  ) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      opts?.onEnd?.();
      return;
    }
    const cleanText = text.replace(/\//g, ', ');
    const utter = new SpeechSynthesisUtterance(cleanText);
    if (this.preferredVoice) utter.voice = this.preferredVoice;
    utter.lang = 'en-GB';
    utter.rate = opts?.rate ?? 0.92;
    utter.pitch = opts?.pitch ?? 1.04;
    utter.volume = this.volume;
    this.notifySpeaking(true, text);
    utter.onend = () => {
      this.notifySpeaking(false, '');
      opts?.onEnd?.();
    };
    utter.onerror = () => {
      this.notifySpeaking(false, '');
      opts?.onEnd?.();
    };
    window.speechSynthesis.speak(utter);
  }

  speak(
    text: string,
    opts?: {
      rate?: number;
      pitch?: number;
      interrupt?: boolean;
      isInstruction?: boolean;
      preserveSequence?: boolean;
      onEnd?: () => void;
    }
  ) {
    if (this.celebrationLocked) {
      return;
    }
    if (opts?.isInstruction && text.trim()) {
      this.lastInstruction = text;
    }
    if (!this.soundEnabled || !text.trim()) {
      opts?.onEnd?.();
      return;
    }
    if (opts?.interrupt !== false) {
      this.stopSpeech(!opts?.preserveSequence);
    }

    const runtimeKeys = this.getElevenLabsRuntimeKeys();
    if (
      runtimeKeys.length > 0 &&
      typeof window !== 'undefined' &&
      typeof fetch === 'function' &&
      typeof Audio !== 'undefined' &&
      typeof URL !== 'undefined' &&
      typeof URL.createObjectURL === 'function'
    ) {
      const cleanText = text.replace(/\//g, ', ').trim();
      const clampedSpeed = Math.max(0.7, Math.min(1.15, Number((opts?.rate ?? 0.9).toFixed(2))));
      const cacheKey = `${clampedSpeed}::${cleanText}`;
      const cachedUrl = this.elevenLabsBlobCache.get(cacheKey);
      if (cachedUrl) {
        this.playAssetUrl(cachedUrl, {
          label: text,
          interrupt: false,
          preserveSequence: true,
          onEnd: opts?.onEnd,
          onError: () => this.speakWebSpeech(text, opts),
        });
        return;
      }

      const reqToken = this.seqToken;
      this.notifySpeaking(true, text);
      void (async () => {
        for (const apiKey of runtimeKeys) {
          try {
            const res = await fetch(
              'https://api.elevenlabs.io/v1/text-to-speech/Xb7hH8MSUJpSbSDYk0k2',
              {
                method: 'POST',
                headers: {
                  'xi-api-key': apiKey,
                  'Content-Type': 'application/json',
                  Accept: 'audio/mpeg',
                },
                body: JSON.stringify({
                  text: cleanText,
                  model_id: 'eleven_multilingual_v2',
                  voice_settings: {
                    stability: 0.74,
                    similarity_boost: 0.78,
                    style: 0.18,
                    use_speaker_boost: true,
                    speed: clampedSpeed,
                  },
                }),
              }
            );
            if (reqToken !== this.seqToken || !this.soundEnabled) return;
            if (!res.ok) {
              const errBody = await res.text().catch(() => '');
              if (
                res.status === 401 ||
                res.status === 402 ||
                /quota_exceeded|invalid_api_key/i.test(errBody)
              ) {
                this.elevenLabsExhaustedKeys.add(apiKey);
              }
              continue;
            }
            const blob = await res.blob();
            if (reqToken !== this.seqToken || !this.soundEnabled) return;
            const blobUrl = URL.createObjectURL(blob);
            this.elevenLabsBlobCache.set(cacheKey, blobUrl);
            this.playAssetUrl(blobUrl, {
              label: text,
              interrupt: false,
              preserveSequence: true,
              onEnd: opts?.onEnd,
              onError: () => this.speakWebSpeech(text, opts),
            });
            return;
          } catch {
            // Try next key or fall back to browser Web Speech
          }
        }
        if (reqToken !== this.seqToken || !this.soundEnabled) return;
        this.speakWebSpeech(text, opts);
      })();
      return;
    }

    this.speakWebSpeech(text, opts);
  }

  speakInstruction(text: string, instructionId?: string) {
    this.lastInstruction = text;
    const matched =
      (instructionId && INSTRUCTION_SPECS.find((s) => s.id === instructionId)) ||
      INSTRUCTION_SPECS.find((s) => s.text.toLowerCase() === text.trim().toLowerCase());
    if (matched) {
      const rec = this.hasAsset(`instructions:${matched.slug}`);
      if (rec) {
        this.playAssetUrl(rec.url, {
          label: text,
          onError: () => this.speak(text, { rate: 0.92, isInstruction: true }),
        });
        return;
      }
    }
    this.speak(text, { rate: 0.92, isInstruction: true });
  }

  repeatLastInstruction() {
    if (this.lastInstruction) {
      this.speakInstruction(this.lastInstruction);
    }
  }

  /**
   * 1. PURE PHONEME PLAYBACK: plays from the central deduplicated 44-sound phonics library
   * (/audio/phonics/sounds/<id>.mp3) first, falling back to manifest pure-phonemes only for
   * multi-phoneme suffixes. Never falls back to robotic TTS for pure phonemes.
   */
  speakPhoneme(grapheme: string, slow = false, onEnd?: () => void, preserveSequence = false) {
    const canonical = resolveCanonicalPhonicsSound(grapheme);
    const key = normalizeGraphemeKey(grapheme);
    const entry = getPhonemeEntry(key);
    const manifestAsset = entry ? this.hasAsset(`pure-phonemes:${entry.slug}`) : null;
    const directUrl = canonical?.url ?? manifestAsset?.url ?? entry?.audioAsset ?? null;
    const fallbackUrl = canonical?.url ? (manifestAsset?.url ?? entry?.audioAsset ?? null) : null;

    if (directUrl) {
      this.phonemePlaying = true;
      this.playAssetUrl(directUrl, {
        playbackRate: slow ? 0.82 : 1.0,
        label: grapheme,
        preserveSequence,
        onEnd: () => {
          this.phonemePlaying = false;
          onEnd?.();
        },
        onError: () => {
          if (fallbackUrl && fallbackUrl !== directUrl) {
            this.playAssetUrl(fallbackUrl, {
              playbackRate: slow ? 0.82 : 1.0,
              label: grapheme,
              preserveSequence,
              onEnd: () => {
                this.phonemePlaying = false;
                onEnd?.();
              },
              onError: () => {
                this.phonemePlaying = false;
                onEnd?.();
              },
            });
            return;
          }
          this.phonemePlaying = false;
          if (typeof console !== 'undefined') {
            console.warn(
              `[AudioEngine] Failed to load recorded phoneme audio for "${grapheme}" at ${directUrl}. Robotic TTS fallback is disabled for phonemes.`
            );
          }
          onEnd?.();
        },
      });
      return;
    }

    if (typeof console !== 'undefined') {
      console.warn(
        `[AudioEngine] Missing phoneme audio mapping for "${grapheme}". Robotic TTS fallback is disabled for phonemes.`
      );
    }
    onEnd?.();
  }

  /**
   * 2. LETTER NAME PLAYBACK: plays explicit British letter name ("ay", "bee", "zed"), strictly distinct from pure phoneme.
   */
  speakLetterName(letter: string, onEnd?: () => void) {
    const clean = letter.trim().toLowerCase();
    const asset = /^[a-z]$/.test(clean) ? this.hasAsset(`letter-names:${clean}`) : null;
    if (asset) {
      this.playAssetUrl(asset.url, {
        label: `Letter ${clean.toUpperCase()}`,
        onEnd,
        onError: () => this.speak(getLetterNameSpeech(letter), { rate: 0.9, pitch: 1.04, onEnd }),
      });
      return;
    }
    const nameSpeech = getLetterNameSpeech(letter);
    this.playSfx('tap');
    this.speak(nameSpeech, { rate: 0.9, pitch: 1.04, onEnd });
  }

  /**
   * 2b. SYNCHRONISED CAPITAL & SMALL LETTER VOICEOVER:
   * Plays "This is capital {X}. This is small {x}. Let's learn to write them!"
   * in a slow, friendly British English voice with phase callbacks for visual highlighting.
   * Returns a cancel function that cleanly stops speech and clears timers on unmount/navigation.
   */
  speakLetterIntro(
    upper: string,
    lower: string,
    onPhase?: (phase: LetterIntroPhase) => void
  ): () => void {
    this.stopSpeech(true);
    if (this.celebrationLocked) {
      return () => {};
    }
    const token = this.seqToken;

    if (!this.soundEnabled) {
      onPhase?.('idle');
      return () => {};
    }

    const { upperPhrase, lowerPhrase, outroPhrase } = buildLetterIntroPhrases(upper, lower);
    let pauseTimer: number | null = null;

    const clearPause = () => {
      if (pauseTimer !== null && typeof window !== 'undefined') {
        window.clearTimeout(pauseTimer);
        pauseTimer = null;
      }
    };

    const scheduleNext = (delayMs: number, fn: () => void) => {
      clearPause();
      if (typeof window !== 'undefined') {
        pauseTimer = window.setTimeout(() => {
          pauseTimer = null;
          if (this.seqToken !== token || !this.soundEnabled) return;
          fn();
        }, delayMs);
      } else {
        fn();
      }
    };

    const speakPhase = (
      manifestId: string,
      fallbackText: string,
      rate: number,
      onDone: () => void
    ) => {
      const asset = this.hasAsset(manifestId);
      if (asset) {
        this.playAssetUrl(asset.url, {
          label: fallbackText,
          interrupt: false,
          preserveSequence: true,
          onEnd: onDone,
          onError: () =>
            this.speak(fallbackText, {
              rate,
              pitch: 1.05,
              interrupt: false,
              preserveSequence: true,
              onEnd: onDone,
            }),
        });
        return;
      }
      this.speak(fallbackText, {
        rate,
        pitch: 1.05,
        interrupt: false,
        preserveSequence: true,
        onEnd: onDone,
      });
    };

    const cleanKey = lower.trim().toLowerCase().replace(/[^a-z]/g, '');

    onPhase?.('upper');
    speakPhase(`letter-introductions:capital_${cleanKey}`, upperPhrase, 0.84, () => {
      if (this.seqToken !== token) return;
      scheduleNext(260, () => {
        onPhase?.('lower');
        speakPhase(`letter-introductions:small_${cleanKey}`, lowerPhrase, 0.84, () => {
          if (this.seqToken !== token) return;
          scheduleNext(320, () => {
            onPhase?.('both');
            speakPhase('letter-introductions:write_them', outroPhrase, 0.86, () => {
              if (this.seqToken !== token) return;
              onPhase?.('ready');
            });
          });
        });
      });
    });

    return () => {
      clearPause();
      if (this.seqToken === token) {
        this.stopSpeech(true);
      }
      onPhase?.('idle');
    };
  }

  /**
   * 2c. WRITING PAGE VOICEOVER PROMPTS (Page 2, Page 3, Completion):
   * Uses pre-generated ElevenLabs British English voiceovers with non-overlapping playback.
   */
  speakWritingPrompt(
    kind: 'write-upper' | 'write-lower' | 'finished',
    upper: string,
    lower: string,
    onEnd?: () => void
  ): () => void {
    this.stopSpeech(true);
    const token = this.seqToken;

    if (!this.soundEnabled) {
      onEnd?.();
      return () => {};
    }

    const cleanKey = lower.trim().toLowerCase().replace(/[^a-z]/g, '');
    const spokenName = cleanKey === 'z' ? 'zed' : upper.trim();
    const manifestId =
      kind === 'write-upper'
        ? `letter-introductions:write_capital_${cleanKey}`
        : kind === 'write-lower'
          ? `letter-introductions:write_small_${cleanKey}`
          : `letter-introductions:finished_${cleanKey}`;

    const fallbackText =
      kind === 'write-upper'
        ? `Let's write capital ${spokenName}. Follow the dot!`
        : kind === 'write-lower'
          ? `Now let's write small ${spokenName}. Follow the dot!`
          : `Well done! You have finished writing ${spokenName} and ${spokenName}!`;

    const finish = () => {
      if (this.seqToken === token) {
        onEnd?.();
      }
    };

    const asset = this.hasAsset(manifestId);
    if (asset) {
      this.playAssetUrl(asset.url, {
        label: fallbackText,
        interrupt: false,
        preserveSequence: true,
        onEnd: finish,
        onError: () =>
          this.speak(fallbackText, {
            rate: 0.86,
            pitch: 1.05,
            interrupt: false,
            preserveSequence: true,
            onEnd: finish,
          }),
      });
    } else {
      this.speak(fallbackText, {
        rate: 0.86,
        pitch: 1.05,
        interrupt: false,
        preserveSequence: true,
        onEnd: finish,
      });
    }

    return () => {
      if (this.seqToken === token) {
        this.stopSpeech(true);
      }
    };
  }

  /**
   * 3. WHOLE-WORD PRONUNCIATION: plays Kokoro British word clip if present, else en-GB TTS fallback.
   */
  speakWord(word: string, slow = false, onEnd?: () => void, preserveSequence = false) {
    const clean = word.replace(/-/g, '').trim();
    const slug = slugifyWord(clean);
    const asset = this.hasAsset(`words:${slug}`);
    if (asset) {
      this.playAssetUrl(asset.url, {
        playbackRate: slow ? 0.78 : 1.0,
        label: clean,
        preserveSequence,
        onEnd,
        onError: () => this.speak(clean, { rate: slow ? 0.68 : 0.9, pitch: 1.04, preserveSequence, onEnd }),
      });
      return;
    }
    this.speak(clean, { rate: slow ? 0.68 : 0.9, pitch: 1.04, preserveSequence, onEnd });
  }

  /**
   * 3b. EXPLICIT WHOLE-WORD ASSET PLAYBACK: plays a specific mapped word recording URL
   * (e.g. Stage 2 Word Learning split recordings) with non-overlapping stopSpeech and TTS fallback.
   */
  speakWordAsset(
    url: string,
    word: string,
    opts?: { slow?: boolean; onEnd?: () => void; preserveSequence?: boolean }
  ) {
    const clean = word.replace(/-/g, '').trim();
    const slow = opts?.slow ?? false;
    const preserveSequence = opts?.preserveSequence ?? false;
    const onEnd = opts?.onEnd;
    if (url) {
      this.playAssetUrl(url, {
        playbackRate: slow ? 0.78 : 1.0,
        label: clean,
        preserveSequence,
        onEnd,
        onError: () =>
          this.speak(clean, { rate: slow ? 0.68 : 0.9, pitch: 1.04, preserveSequence, onEnd }),
      });
      return;
    }
    this.speakWord(clean, slow, onEnd, preserveSequence);
  }

  speakSentence(sentence: string, slow = false) {
    this.speak(sentence, { rate: slow ? 0.72 : 0.92, pitch: 1.02 });
  }

  speakStory(paragraphs: string[], slow = false, onEnd?: () => void, unitNumber?: number) {
    if (unitNumber && !slow) {
      const asset = this.hasAsset(`stories:unit-${unitNumber}`);
      if (asset) {
        this.playAssetUrl(asset.url, {
          label: `Unit ${unitNumber} Story`,
          onEnd,
          onError: () => this.speak(paragraphs.join(' '), { rate: 0.91, pitch: 1.02, onEnd }),
        });
        return;
      }
    }
    const full = paragraphs.join(' ');
    this.speak(full, { rate: slow ? 0.74 : 0.91, pitch: 1.02, onEnd });
  }

  /**
   * 4 & 5. SOUND SEGMENTATION & BLENDING DEMONSTRATION:
   * Steps cleanly through each isolated pure phoneme with synchronized index callback, then blends the whole word.
   */
  speakSequence(
    phonemes: string[],
    wholeWord: string,
    onStep?: (index: number) => void,
    onDone?: () => void,
    segmentOnly = false
  ) {
    if (!this.soundEnabled) {
      onDone?.();
      return;
    }
    this.stopSpeech();
    const token = ++this.seqToken;
    let idx = 0;

    const next = () => {
      if (token !== this.seqToken) return;
      if (idx < phonemes.length) {
        const curIdx = idx;
        idx += 1;
        onStep?.(curIdx);
        this.speakPhoneme(
          phonemes[curIdx],
          false,
          () => {
            if (token !== this.seqToken) return;
            setTimeout(next, segmentOnly ? 260 : 150);
          },
          true
        );
      } else {
        onStep?.(-1);
        if (segmentOnly) {
          onDone?.();
          return;
        }
        setTimeout(() => {
          if (token !== this.seqToken) return;
          this.speakWord(wholeWord, false, onDone, true);
        }, 180);
      }
    };
    next();
  }

  speakSegmentation(phonemes: string[], onStep?: (index: number) => void, onDone?: () => void) {
    this.speakSequence(phonemes, '', onStep, onDone, true);
  }

  private getCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx) this.audioCtx = new Ctx();
    }
    if (this.audioCtx?.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  playSfx(name: SfxName) {
    if (!this.sfxEnabled || !this.soundEnabled) return;

    // Phoneme audio always takes priority over background UI interaction sounds
    if (
      this.phonemePlaying &&
      (name === 'tap' || name === 'click' || name === 'transition' || name === 'pop')
    ) {
      return;
    }

    // Prevent rapid-fire repetitive SFX spam
    const nowMs = Date.now();
    const last = this.lastSfxTime[name] ?? 0;
    if (nowMs - last < 75) return;
    this.lastSfxTime[name] = nowMs;

    const ctx = this.getCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const scale = Math.max(0.08, this.volume);
    const playTone = (
      freq: number,
      startOffset: number,
      dur: number,
      type: OscillatorType = 'sine',
      vol = 0.09
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(vol * scale, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + dur);
    };

    switch (name) {
      case 'tap':
      case 'click':
        playTone(540, 0, 0.045, 'sine', 0.05);
        break;
      case 'transition':
        playTone(420, 0, 0.05, 'sine', 0.045);
        playTone(560, 0.04, 0.06, 'sine', 0.045);
        break;
      case 'confetti':
        playTone(698.46, 0, 0.07, 'sine', 0.06);
        playTone(880, 0.06, 0.08, 'sine', 0.06);
        playTone(1046.5, 0.12, 0.12, 'triangle', 0.07);
        break;
      case 'drop':
        playTone(380, 0, 0.05, 'triangle', 0.07);
        playTone(520, 0.04, 0.07, 'sine', 0.06);
        break;
      case 'slide':
        playTone(460, 0, 0.06, 'sine', 0.06);
        playTone(620, 0.05, 0.08, 'sine', 0.07);
        break;
      case 'flip':
        playTone(460, 0, 0.05, 'triangle', 0.05);
        break;
      case 'whoosh':
        playTone(340, 0, 0.08, 'sine', 0.07);
        playTone(540, 0.07, 0.1, 'triangle', 0.07);
        break;
      case 'pop':
        playTone(440, 0, 0.05, 'triangle', 0.08);
        playTone(660, 0.04, 0.07, 'sine', 0.07);
        break;
      case 'correct':
        playTone(523.25, 0, 0.1, 'triangle', 0.09);
        playTone(659.25, 0.08, 0.14, 'triangle', 0.1);
        break;
      case 'tryAgain':
        playTone(330, 0, 0.12, 'sine', 0.07);
        break;
      case 'star':
        playTone(659.25, 0, 0.09, 'sine', 0.09);
        playTone(880, 0.08, 0.18, 'sine', 0.1);
        break;
      case 'unlock':
        playTone(440, 0, 0.09, 'triangle', 0.08);
        playTone(659.25, 0.09, 0.14, 'triangle', 0.09);
        break;
      case 'fanfare':
        playTone(523.25, 0, 0.1, 'triangle', 0.1);
        playTone(659.25, 0.1, 0.1, 'triangle', 0.1);
        playTone(783.99, 0.2, 0.22, 'triangle', 0.11);
        break;
    }
  }

  /**
   * Preload and decode the recorded pencil-on-paper tracing sound into an AudioBuffer.
   */
  async preloadTraceBrushSound(): Promise<AudioBuffer | null> {
    if (this.brushAudioBuffer) return this.brushAudioBuffer;
    if (this.brushBufferFailed) return null;
    if (this.brushBufferLoading) return this.brushBufferLoading;
    if (typeof window === 'undefined' || typeof fetch !== 'function') return null;

    const ctx = this.getCtx();
    if (!ctx || typeof ctx.decodeAudioData !== 'function') return null;

    this.brushBufferLoading = fetch(LETTER_TRACING_SOUND_URL)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => (buf ? ctx.decodeAudioData(buf) : null))
      .then((decoded) => {
        if (decoded) {
          this.brushAudioBuffer = decoded;
          this.audioBufferCache.add(LETTER_TRACING_SOUND_URL);
        } else {
          this.brushBufferFailed = true;
        }
        return this.brushAudioBuffer;
      })
      .catch(() => {
        this.brushBufferFailed = true;
        return null;
      })
      .finally(() => {
        this.brushBufferLoading = null;
      });

    return this.brushBufferLoading;
  }

  private resetBrushNodes() {
    if (this.brushSource) {
      try {
        this.brushSource.stop();
      } catch {
        // ignore if already stopped
      }
      try {
        this.brushSource.disconnect();
      } catch {
        // ignore disconnect errors
      }
      this.brushSource = null;
    }
    if (this.brushFilter) {
      try {
        this.brushFilter.disconnect();
      } catch {
        // ignore
      }
      this.brushFilter = null;
    }
    if (this.brushGain) {
      try {
        this.brushGain.disconnect();
      } catch {
        // ignore
      }
      this.brushGain = null;
    }
    this.brushSourceIsRecorded = false;
  }

  private createFallbackBrushBuffer(ctx: AudioContext): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * 1.5);
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.08) * 0.65;
    }
    return buffer;
  }

  /**
   * ASMR Tracing Sound: soft tactile start chime + prime recorded pencil-on-paper buffer
   */
  startTraceSound() {
    if (!this.sfxEnabled || !this.soundEnabled || this.celebrationLocked) return;
    void this.preloadTraceBrushSound();
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const scale = Math.max(0.08, this.volume);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(528, now);
    osc.frequency.exponentialRampToValueAtTime(660, now + 0.08);
    gain.gain.setValueAtTime(0.05 * scale, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.095);
  }

  /**
   * Tracing Sound: plays the recorded pencil-on-paper sound modulated ONLY by pointer movement.
   * Falls back to procedural paper texture only if the audio asset has not finished decoding yet
   * or cannot be fetched (e.g. offline/test environments). Silences within 75ms when movement stops.
   */
  updateTraceBrushSound(speedNorm: number) {
    if (!this.sfxEnabled || !this.soundEnabled || this.celebrationLocked) {
      this.stopTraceBrushSound();
      return;
    }
    const ctx = this.getCtx();
    if (!ctx) return;

    if (!this.brushAudioBuffer && !this.brushBufferFailed) {
      void this.preloadTraceBrushSound();
    }

    // Upgrade seamlessly from temporary fallback buffer to recorded audio once decoded
    if (this.brushSource && !this.brushSourceIsRecorded && this.brushAudioBuffer) {
      this.resetBrushNodes();
    }

    if (!this.brushSource || !this.brushGain) {
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      gain.gain.value = 0;

      if (this.brushAudioBuffer) {
        source.buffer = this.brushAudioBuffer;
        source.loop = true;
        if (this.brushAudioBuffer.duration > 0.4) {
          source.loopStart = 0.05;
          source.loopEnd = this.brushAudioBuffer.duration - 0.05;
        }
        source.connect(gain);
        gain.connect(ctx.destination);
        source.start();
        this.brushSource = source;
        this.brushFilter = null;
        this.brushGain = gain;
        this.brushSourceIsRecorded = true;
      } else {
        source.buffer = this.createFallbackBrushBuffer(ctx);
        source.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1150;
        filter.Q.value = 1.1;

        source.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        source.start();

        this.brushSource = source;
        this.brushFilter = filter;
        this.brushGain = gain;
        this.brushSourceIsRecorded = false;
      }
    }

    const clamped = Math.max(0, Math.min(1, speedNorm));
    const now = ctx.currentTime;
    if (this.brushSourceIsRecorded) {
      const targetGain = (0.38 + clamped * 0.52) * Math.max(0.1, this.volume);
      this.brushGain.gain.setTargetAtTime(targetGain, now, 0.015);
      this.brushSource.playbackRate.setTargetAtTime(0.94 + clamped * 0.16, now, 0.03);
    } else {
      const targetGain = clamped * 0.045 * Math.max(0.1, this.volume);
      this.brushGain.gain.setTargetAtTime(targetGain, now, 0.015);
      this.brushFilter?.frequency.setTargetAtTime(900 + clamped * 950, now, 0.02);
    }

    if (this.brushDecayTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.brushDecayTimer);
    }
    if (typeof window !== 'undefined') {
      this.brushDecayTimer = window.setTimeout(() => {
        this.stopTraceBrushSound();
      }, 75);
    }
  }

  /**
   * Immediately silence the tracing brush sound when finger pauses or lifts.
   */
  stopTraceBrushSound() {
    if (this.brushDecayTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.brushDecayTimer);
      this.brushDecayTimer = null;
    }
    if (this.brushGain && this.audioCtx) {
      this.brushGain.gain.setTargetAtTime(0, this.audioCtx.currentTime, 0.012);
    }
  }

  /**
   * Soft pentatonic chime when a single stroke finishes.
   */
  playStrokeCompleteSound(strokeIndex = 0) {
    this.stopTraceBrushSound();
    if (!this.sfxEnabled || !this.soundEnabled) return;
    const ctx = this.getCtx();
    if (!ctx) return;

    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0];
    const baseFreq = pentatonic[strokeIndex % pentatonic.length];
    const now = ctx.currentTime;
    const scale = Math.max(0.08, this.volume);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.25, now + 0.14);
    gain.gain.setValueAtTime(0.075 * scale, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  /**
   * Gentle, warm ASMR sparkle chord when the full letter is completed.
   */
  playLetterCompleteSparkle() {
    this.stopTraceBrushSound();
    if (!this.sfxEnabled || !this.soundEnabled) return;
    const ctx = this.getCtx();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5];
    const now = ctx.currentTime;
    const scale = Math.max(0.08, this.volume);

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t0 = now + i * 0.055;
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.065 * scale, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.3);
    });
  }
  /**
   * Picks a random encouragement clip from the given category without repeating the previous one.
   */
  pickEncouragementClip(category: EncouragementCategory): EncouragementClip {
    const pool = ENCOURAGEMENT_LIBRARY[category];
    const lastId = this.lastEncouragementId[category];
    const candidates = pool.length > 1 ? pool.filter((c) => c.id !== lastId) : pool;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] ?? pool[0];
    this.lastEncouragementId[category] = chosen.id;
    return chosen;
  }

  /**
   * Smart encouragement & celebration voiceover playback:
   * - Respects global soundEnabled setting
   * - Rate-limits 'correct' clips so it never spams after every tiny interaction
   * - Prevents overlapping audio
   * - Plays pre-generated ElevenLabs MP3 when available in manifest, with British TTS fallback
   */
  playEncouragement(
    category: EncouragementCategory,
    opts?: { delayMs?: number; cooldownMs?: number; onEnd?: () => void }
  ) {
    if (!this.soundEnabled) {
      opts?.onEnd?.();
      return;
    }

    if (category === 'correct') {
      const now = Date.now();
      const cooldown = opts?.cooldownMs ?? 5000;
      if (now - this.lastCorrectEncouragementAt < cooldown) {
        opts?.onEnd?.();
        return;
      }
      this.lastCorrectEncouragementAt = now;
    }

    const clip = this.pickEncouragementClip(category);
    const delay = opts?.delayMs ?? 0;

    const trigger = () => {
      if (!this.soundEnabled) {
        opts?.onEnd?.();
        return;
      }
      const asset = this.hasAsset(`encouragement:${clip.id}`);
      if (asset) {
        this.playAssetUrl(asset.url, {
          label: clip.text,
          onEnd: opts?.onEnd,
          onError: () =>
            this.speak(clip.text, { rate: 0.88, pitch: 1.06, onEnd: opts?.onEnd }),
        });
        return;
      }
      this.speak(clip.text, { rate: 0.88, pitch: 1.06, onEnd: opts?.onEnd });
    };

    if (delay > 0 && typeof window !== 'undefined') {
      if (this.encouragementTimer !== null) {
        window.clearTimeout(this.encouragementTimer);
      }
      this.encouragementTimer = window.setTimeout(() => {
        this.encouragementTimer = null;
        trigger();
      }, delay);
    } else {
      trigger();
    }
  }

  /**
   * Dedicated British English ElevenLabs voiceover played when all letters in a
   * Letter Listening / Sound Discovery group have been explored.
   */
  playLettersCompletedVoiceover(onEnd?: () => void) {
    if (!this.soundEnabled) {
      onEnd?.();
      return;
    }
    const label = "Well done! You have learned all the letters. Great job! Let's move on!";
    const assetUrl =
      this.hasAsset('encouragement:letters_completed_01')?.url ??
      'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/letters-complete/letters_completed_01.mp3';

    this.playAssetUrl(assetUrl, {
      label,
      onEnd,
      onError: () => this.playEncouragement('activityComplete', { onEnd }),
    });
  }
}

export const audioEngine = new AudioEngine();

export interface TracePointerSample {
  x: number;
  y: number;
  time: number;
}

/**
 * Updates the active tracing sound based on normalized (0..100) pointer movement speed.
 */
export function updateTraceSoundFromPointer(
  lastRef: { current: TracePointerSample | null },
  x: number,
  y: number,
  enabled = true
): number {
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (lastRef.current) {
    const dt = Math.max(8, now - lastRef.current.time);
    const distMoved = Math.hypot(x - lastRef.current.x, y - lastRef.current.y);
    const speedNorm = Math.min(1, distMoved / (dt * 0.14));
    if (enabled && distMoved > 0.25) {
      audioEngine.updateTraceBrushSound(speedNorm);
    }
  }
  lastRef.current = { x, y, time: now };
  return now;
}
