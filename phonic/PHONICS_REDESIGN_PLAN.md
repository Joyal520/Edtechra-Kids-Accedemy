# EdTechra Phonics Adventures — Research-Driven Redesign Plan (Stage 2)

## 1. Executive Summary & Current Problems
While EdTechra Phonics Adventures already contains all 6 stages and 41 units, 7 modular engines, and adaptive mastery tracking, our Phase 1 inspection and REA comparison against **The Phonics App (`thephonicsapp.com`)** revealed four foundational flaws:
1. **Over-stimulated, Inconsistent Visual Design:** Loud multi-color gradients, rainbow button palettes, deep cartoonish drop shadows (`.btn-3d`), and idle bouncing animations compete directly with reading focus.
2. **Typography Unsuitable for Early Readers:** Display font `Fredoka` lacks clean single-story print letterforms (`a` / `g`), unlike `Freephonics` or `Andika`.
3. **Browser-TTS Phoneme Inaccuracy:** Relying solely on `window.speechSynthesis` causes inconsistent consonant pronunciations (frequently leaking `"uh"` schwa releases) and fails to provide studio-consistent **British English** pure phonemes, letter names, words, segmentation, blending, instructions, and stories.
4. **Minor Decodability Leakage in Engine Decoys:** `LessonOrchestrator.ts` and `WordConstructionEngine.tsx` inject hardcoded decoy letters (`e, i, o, z, qu, sh`) into early Stage 2 units before children have learned them.

---

## 2. Unified Calm Design System Tokens
- **Palette:**
  - Canvas Background: `#FAF8F5` (Warm Ivory)
  - Card Surface: `#FFFFFF` (Clean Warm White)
  - Muted Surface: `#F3EFE9` (Soft Oat Neutral)
  - Subtle Border: `#E2DDD5`
  - Primary Text: `#14213D` (Deep Navy Ink)
  - Secondary Text: `#475569` (Slate Ink)
  - Primary Accent: `#0F766E` (Calm Educational Teal — hover `#115E59`, tint `#F0FDFA`)
  - Secondary Accent: `#2B5B84` (Muted Navy Blue — used sparingly for letter names / secondary tracks)
  - Semantic Feedback: Success `#15803D` (`#F0FDF4`), Error `#B91C1C` (`#FEF2F2`), Warning `#B45309` (`#FFFBEB`)
- **Typography:**
  - `.font-phonics` -> `'Andika', system-ui, sans-serif` (every letter, grapheme, word card, Elkonin box, sentence, and story)
  - Body / Headings -> `'Plus Jakarta Sans', system-ui, sans-serif`
- **Reusable Component Kit (`src/components/ui/`):**
  - `PrimaryButton`, `SecondaryButton`, `GhostButton`
  - `AudioButton` (supports variants: `phoneme`, `letter-name`, `word`, `repeat`, `slow` + animated sound-wave bars during active speech)
  - `ProgressBar`
  - `LessonCard`, `ActivityCard`, `SoundCard`, `WordCard`
  - `InstructionPanel`, `FeedbackPanel`
  - `Modal`, `CompletionScreen`
- **Motion Discipline:** Remove idle floating/wiggling loops; retain functional feedback/sound-wave/blending motion only, strictly obeying `prefers-reduced-motion` and the in-app Reduced Motion toggle.

---

## 3. Phonics Audio Architecture & Local Kokoro British Integration
- **Local Kokoro Installation Used Offline:**
  - Interpreter: `C:\Users\hecsb\kokoro\venv\Scripts\python.exe` with `HF_HUB_OFFLINE=1` loading cached `hexgrad/Kokoro-82M`.
  - Voice Selection: **`bf_emma`** (British English female — warm, clear, natural pacing for young learners) selected over `bm_daniel` (British English male, generated as voice-comparison reference inside the Audio Review Studio).
- **Strict 7-Category Asset Taxonomy (`public/audio/phonics/` + `manifest.json`):**
  1. `pure-phonemes/` — Direct IPA token synthesis (`KPipeline(lang_code='b').generate_from_tokens(...)`) with acoustic envelope trimming so continuants (`s, f, m, n, l, v, z, sh, th, r`) sustain cleanly and stops (`p, b, t, d, k, g`) release without added schwa. **All isolated pure phonemes default to `REVIEW REQUIRED` — never auto-approved.**
  2. `letter-names/` — All 26 British English letter names (`a`..`z`, `"zed"` for `z`), strictly distinct from `pure-phonemes/`.
  3. `words/` — All Stage 1–3 blend words, tricky words, and keywords (with CLI batch flags for remaining upper-stage words).
  4. `segmentation/` — Phoneme-by-phoneme timed pauses (`cat` -> `/k/ ... /a/ ... /t/`).
  5. `blending/` — Phoneme sequence smoothly fused into the whole word (`/k/ /a/ /t/ -> cat`).
  6. `instructions/` — 16 calm British guidance clips ("Listen carefully.", "Tap the letter to hear its sound.", etc.).
  7. `stories/` — Warm British story narrations (`unit-1` through `unit-6` ready + expandable CLI).
- **Audio Engine & Review Studio:**
  - `src/audio/phonemeDictionary.ts` maps all 70+ curriculum graphemes (`phoneme`, `letterName`, `kokoroIpa`, `phonemeDescription`, `articulationCue`, `kind`, `audioAsset`).
  - `src/audio/audioEngine.ts` prioritizes generated MP3 assets from `/audio/phonics/manifest.json` for each distinct category, falling back cleanly to `en-GB` speech synthesis only when an upper-stage optional clip has not been batch-generated yet.
  - `src/components/audio/AudioReviewStudio.tsx` inside the adult-gated dashboard enables selecting any item, listening at `0.7x`/`0.85x`/`1.0x`, comparing `bf_emma` vs `bm_daniel`, marking `APPROVED`/`REJECTED`/`REVIEW REQUIRED`, and exporting the reviewed `manifest.json` or copying exact `--only <slug> --force` CLI commands.

---

## 4. Curriculum, Engine & View Roadmap
1. **Stage 2 (Design System + UI Kit):** `index.html`, `src/index.css`, `src/components/ui/*`, `BuddySpeech.tsx`.
2. **Stage 3 (Audio System):** `phonemeDictionary.ts`, `phonemeMap.ts`, `audioEngine.ts`, `scripts/audio/generate_phonics_audio.py`, `scripts/audio/validate_audio.py`, `AudioReviewStudio.tsx`, run generation + acoustic validation.
3. **Stage 4 (Curriculum & Engines A–G):** `getTaughtGraphemesUpToUnit` in `src/curriculum/index.ts`, decodable decoy filtering in `LessonOrchestrator.ts` & `WordConstructionEngine.tsx`, upgrade all 7 engines (`AudioChoice`, `DragDrop`, `Matching`, `Tracing`, `WordConstruction`, `InteractiveStory`, `GameWorld` + `PopTheBalloon`/`FeedTheMonster`) to the calm design system and structured pedagogy.
4. **Stage 5 (Views):** Calm redesign of `AppShell`, `HomeView`, `UnitPlayerView`, `JourneyMapView`, `GamesView`, `RewardsView`, `ProfileView`, `OnboardingView`, `StageAssessmentView`, `FinalAssessmentView`, `ParentDashboardView`.
5. **Stage 6 (Verification):** Expanded Vitest tests (`curriculum`, `phonemes`, `adaptive`, `orchestrator`, `decodability`, `audioManifest`), `npm test`, `npm run build`, `verify_curriculum.py`, `validate_audio.py`, and desktop + 6-width mobile (`320px`–`430px`) Playwright browser QA.
6. **Stage 7 (Final Reports):** `PHONICS_AUDIO_SYSTEM.md`, `PHONICS_AUDIO_QA_REPORT.md`, `PHONICS_FINAL_IMPLEMENTATION_REPORT.md`.
