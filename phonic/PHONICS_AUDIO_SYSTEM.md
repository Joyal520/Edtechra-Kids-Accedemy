# EdTechra Phonics Audio System & Kokoro British TTS Architecture

## 1. Pedagogical Principle: Strict 7-Category Separation
In Systematic Synthetic Phonics, confusing **letter names** (`"ess"`, `"tee"`, `"zed"`) with **pure phonemes** (`/s/`, `/t/`, `/z/`) or adding intrusive `"uh"` schwa releases (`"suh"`, `"puh"`, `"kuh"`) directly impairs decoding and blending.

To enforce phonetic accuracy across all 41 curriculum units, EdTechra separates every audio signal into 7 explicit categories under `public/audio/phonics/`:

| Category Folder | Purpose | Example Filename | Runtime Method (`src/audio/audioEngine.ts`) |
|---|---|---|---|
| `pure-phonemes/` | Isolated synthetic phonemes (no schwa) | `s-pure.mp3`, `t-pure.mp3`, `sh-pure.mp3` | `audioEngine.speakPhoneme(grapheme, slow)` |
| `letter-names/` | All 26 British English letter names (`a`–`z`, `"zed"`) | `a-name.mp3`, `s-name.mp3`, `z-name.mp3` | `audioEngine.speakLetterName(letter)` |
| `words/` | Whole-word Stage 1–3 decodable, keyword & tricky word clips | `sun.mp3`, `tap.mp3`, `the.mp3` | `audioEngine.speakWord(word, slow)` |
| `segmentation/` | Sound-by-sound segmented audio with ~280ms pauses | `sat-seg.mp3`, `ship-seg.mp3` | `audioEngine.speakSegmentation(phonemes, onStep, onDone)` |
| `blending/` | Sequential phonemes fused smoothly into the whole word | `sat-blend.mp3`, `rain-blend.mp3` | `audioEngine.speakSequence(phonemes, wholeWord, onStep, onDone)` |
| `instructions/` | Calm British learner instructions & prompts | `listen-carefully.mp3`, `tap-letter.mp3` | `audioEngine.speakInstruction(text, instructionId)` |
| `stories/` | Complete British story narrations for Units 1–6 (expandable via `--all-stories`) | `unit-1.mp3` .. `unit-6.mp3` | `audioEngine.speakStory(paragraphs, slow, onEnd, unitNumber)` |

Voice-comparison reference files for A/B review inside the Audio Review Studio are stored in `public/audio/phonics/voice-compare/`.

---

## 2. Structured Phoneme Dictionary (`src/audio/phonemeDictionary.ts`)
Every curriculum grapheme across Stages 1–6 (70+ graphemes including single letters, double-letter floss spellings `ff/ll/ss/zz`, digraphs `ch/sh/th/ng/ck/qu/wh/ph`, vowel teams, split digraphs `a-e/i-e/o-e/u-e/e-e`, silent-letter digraphs `kn/wr/gn/mb/rh`, R-controlled vowels, diphthongs, and Stage 6 suffixes `tion/sion/ture/schwa`) is defined cleanly in `PHONEME_DICTIONARY`:

```ts
export interface PhonemeEntry {
  grapheme: string;
  slug: string;
  letterName?: string;
  phoneme: string;
  kokoroIpa: string;          // Verified Misaki en-GB IPA token(s)
  phonemeDescription: string; // Acoustic/articulatory description
  articulationCue: string;    // Learner/teacher cue
  kind: 'continuant' | 'stop' | 'vowel-short' | 'vowel-long' | 'diphthong' | 'digraph' | 'suffix';
  audioType: 'pure-phoneme';
  audioAsset: string;
  letterNameAsset?: string;
  speechFallback: string;
  exampleWord: string;
}
```

---

## 3. Local Kokoro-82M British English Integration (`scripts/audio/`)
- **Existing Local Environment Used (No Reinstall):**
  - Python interpreter: `C:\Users\hecsb\kokoro\venv\Scripts\python.exe`
  - Cached model: `hexgrad/Kokoro-82M` (`HF_HUB_OFFLINE=1`, offline local execution)
  - Language pipeline: `KPipeline(lang_code="b", repo_id="hexgrad/Kokoro-82M")` (British English `en-GB` Misaki G2P + raw IPA token synthesizer)
- **British Voice Selection:**
  - Cached British voices inspected & benchmarked: **`bf_emma`** (British female) and **`bm_daniel`** (British male).
  - **Selected Primary Voice:** **`bf_emma`** — clear, warm, articulate British RP pronunciation well suited to young early readers, with less low-frequency chest resonance on young ears than `bm_daniel` while keeping crisp sibilants (`s`, `sh`, `th`).
  - Both `bf_emma` and `bm_daniel` comparison samples are bundled in `public/audio/phonics/voice-compare/` for direct playback inside the Audio Review Studio.

---

## 4. Pure Phoneme Synthesis & Acoustic Shaping (`generate_phonics_audio.py`)
Plain orthography strings (e.g., `"s"` or `"t"`) fed into standard TTS often produce letter names (`"ess"`) or intrusive schwas (`"tuh"`). Therefore `generate_phonics_audio.py` uses Kokoro's **raw IPA token API** (`pipeline.generate_from_tokens(kokoro_ipa, voice="bf_emma", speed=...)`) combined with DSP shaping:
1. **Continuants (`sː`, `fː`, `mː`, `nː`, `lː`, `vː`, `zː`, `ʃː`, `θː`, `ɹː`):** Synthesized with length mark `ː` at `speed=0.78`, producing clean sustained sounds without vowel release.
2. **Stop Consonants (`p`, `b`, `t`, `d`, `k`, `ɡ`, `ʧ`, `ʤ`):** Synthesized at `speed=0.94`, DC-offset removed, trimmed via peak-relative envelope threshold (`0.04 * peak`), capped at `<= 0.24s` with a `30ms` cosine tail fade so any trailing voiced burst/schwa tail is suppressed.
3. **Short & Long British Vowels (`ˈa`, `ˈɛ`, `ˈɪ`, `ˈɒ`, `ˈʌ`, `ˈʊ`, `ˈA`, `ˈiː`, `ˈI`, `ˈQ`, `ˈuː`, `ˈɑː`, `ˈɔː`, `ˈɜː`):** Synthesized using verified `en-GB` Misaki tokens, peak-normalized to `0.84` (`-1.5 dBFS`, zero clipping), and encoded via `ffmpeg` to mono `24kHz` `64kbps` `.mp3`.

---

## 5. Offline Production Workflow & Human Review Gate
```text
Curriculum JSON + phonemeDictionary.ts
  -> generate_phonics_audio.py (HF_HUB_OFFLINE=1, KPipeline lang_code='b', bf_emma)
  -> DSP Envelope Trim + Peak Normalization + FFmpeg MP3 Encode
  -> validate_audio.py (Existence, Duration, RMS/Peak Clipping, Silence, SHA-256 Dedupe)
  -> manifest.json (pure-phonemes forced to "REVIEW REQUIRED")
  -> AudioReviewStudio (Play, Slow/Replay, bf_emma vs bm_daniel Compare, Approve / Reject)
```

### Non-Negotiable Safeguards
1. **Never Auto-Approve Isolated Phonemes:** `generate_phonics_audio.py` enforces `status = "REVIEW REQUIRED"` on every isolated `pure-phonemes` entry (preserving `APPROVED` only when previously approved by a human reviewer and `--force` is not passed).
2. **Incremental Safe Batching:** Existing `APPROVED` assets are skipped automatically unless `--force` or `--only <slug>` is specified. Optional flags `--all-words` and `--all-stories` allow expanding Stages 4–6 words and all 41 stories incrementally without re-synthesizing approved phonemes.
3. **Runtime Fallback Safety:** `audioEngine.ts` loads `/audio/phonics/manifest.json` cleanly, prioritizes Kokoro MP3 assets whenever present and not `REJECTED`, and gracefully falls back to `en-GB` Web Speech (`window.speechSynthesis`) if any ungenerated upper-stage clip is tapped.
