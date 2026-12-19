# EdTechra Phonics Adventures — Project Audit Report (Stage 1)

**Workspace:** `c:\Users\hecsb\OneDrive\Desktop\phonic`  
**Audit Date:** 2026-11-26  
**Goal:** Inspect all 20 architectural, pedagogical, UX, and performance aspects of the existing EdTechra Phonics application before implementing production upgrades.

---

## 1. Technology Stack (`package.json`, `vite.config.ts`, `tsconfig.json`)
- **Framework:** React `18.3.1` + React DOM `18.3.1`
- **Build Tool:** Vite `6.0.5` (`@vitejs/plugin-react` `4.3.4`)
- **Language:** TypeScript `5.6.2` (`strict: true`, ES2022 target, bundler moduleResolution)
- **Styling:** Tailwind CSS `4.0.0` (`@tailwindcss/vite`) + custom Google Fonts (`Fredoka`, `Nunito`) in `index.html` and custom keyframe animations in `src/index.css`
- **Icons:** `lucide-react` `0.468.0`
- **Curriculum Pipeline:** Python (`PyMuPDF` / `fitz`) scripts in `scripts/extract_curriculum.py` and `scripts/verify_curriculum.py`

## 2. Application Architecture
- Single-page client-side React application (`src/main.tsx` → `src/App.tsx`) wrapped in `AppProvider` (`src/store/AppContext.tsx`).
- Navigation handled by typed union `AppRoute` state inside `AppShell` (`src/components/layout/AppShell.tsx`) instead of fragile hash/URL dependencies.
- Clear separation of curriculum JSON (`src/curriculum/`), audio (`src/audio/`), visuals (`src/assets/`, `src/components/characters/`), activity components (`src/engine/`), gamification (`src/gamification/`), and views (`src/views/`).

## 3. Existing Pages & Components
- **Views (`src/views/`, 10 files):**
  - `OnboardingView.tsx` — Welcome bento screen, learner profile selector, profile creator
  - `HomeView.tsx` — Greeting header, "Continue Your Adventure" hero card, 6-stage journey grid, Quick Activities, Tricky Words Spotlight, Final Check-up card
  - `JourneyMapView.tsx` — 6 themed stage tabs, winding path nodes, All 41 Units Overview, Guided/All-41-Unlocked toggle, Stage Assessment gates
  - `UnitPlayerView.tsx` — 6-step unit loop (`Meet → Write → Blend → Read → Play → Challenge`) + Trophy celebration modal
  - `GamesView.tsx` — Arcade launcher for 5 mini-games + full Tricky Words Wall
  - `StageAssessmentView.tsx` — Revision, Part A Word Check, Part B Sentence Check, Part C Dictation, Part D Mastery Sign-off
  - `FinalAssessmentView.tsx` — 5-section Proficiency Assessment + printable Certificate of Phonics Mastery
  - `RewardsView.tsx` — Leaderboard Podium, Rank Tiers (`Bronze → Diamond`), 13 Badges, Coin Shop
  - `ProfileView.tsx` — Avatar customizer, XP/Stars/Streak summary, profile switcher
  - `ParentDashboardView.tsx` — Math-gated (`7 + 5 = 12`) progress report
- **Characters & Layout (`src/components/`):** `BuddyOwl.tsx`, `BuddySpeech.tsx`, `AvatarRenderer.tsx`, `AppShell.tsx`.

## 4. Existing Curriculum & Phonics Sequence (`src/curriculum/`)
- Complete 6-stage, 41-unit curriculum extracted directly from `Edtechra_Phonics_Adventures_Complete_Curriculum_2_0.pdf`:
  - **Stage 1 (Ready to Listen, Ages 3–5):** Unit 1 (Listening Games)
  - **Stage 2 (First Sounds, Ages 4–5):** Units 2–6 (`s a t p`, `i n m d`, `g o c k`, `ck e u r`, `h b f l` + `ff, ll, ss`)
  - **Stage 3 (Sound Explorers, Ages 5–6):** Units 7–13 (`j v w x`, `y z zz qu`, `ch sh th ng`, `ai ee igh oa`, `oo oo ar or`, `ur er ow oi`, `ear air ure`)
  - **Stage 4 (Word Builders, Ages 6–7):** Units 14–16 (Final blends, Initial blends, Endings & Compound words)
  - **Stage 5 (Super Spellers, Ages 6–8):** Units 17–29 (Alternative teams, Magic `e`, silent letters, soft `c`/`g`, short-vowel guards, r-controlled vowels, diphthongs, syllable types & schwa)
  - **Stage 6 (Fluent Readers, Ages 7–10):** Units 30–41 (Syllable chunking, suffixes, prefixes, homophones, doubling/drop-`e`, `y`-to-`i`, syllable division, Greek/Latin roots, fluency, comprehension, Reading Stars)
- **Back Matter:** `tricky-words.json` (Stages 2–6) and `final-assessment.json` (20 graphemes, 15 real words, 9 nonsense words, 6 dictation items, fluency/comprehension passage).

## 5. Implemented Activities & Games (`src/engine/`)
- `LetterTraceCanvas.tsx` — HTML5 Canvas pointer tracing with crayon picker and dotted guide
- `SoundButtonBlender.tsx` — Sound dots (1 letter) and bars (digraphs/teams) + sequential **Tap & Blend!**
- `WordBuilderActivity.tsx` — Elkonin sound boxes + shuffled tile bank (click-only, no drag-and-drop)
- `ListenAndChooseActivity.tsx` — Audio-prompted multiple choice
- `PopTheBalloonActivity.tsx` — Floating balloons target pop game
- `FeedTheMonsterActivity.tsx` — Animated hungry monster word/treat feeder
- `MemoryMatchActivity.tsx` — Word-to-picture card flip memory
- `PictureWordMatchActivity.tsx` — Two-column tap-to-match
- `UnitChallengeActivity.tsx` — Dynamic 4–5 question unit mastery quiz

## 6. Audio, Animation, Progress, Student Data, Auth & Admin
- **Audio (`src/audio/`):** Pure-phoneme map (`PURE_PHONEME_SPEECH`, avoiding `"suh"`/`"muh"`) + Web Speech API + Web Audio SFX (`tap`, `correct`, `tryAgain`, `pop`, `star`, `fanfare`, `unlock`). **Gap:** No letter-name vs letter-sound distinction (`S = "ess"` vs `/s/`), no volume slider, no repeat-last-instruction control, no speaking-state sound-wave subscription, no drop/slide/flip SFX.
- **Animation (`src/index.css`):** `floatSlow`, `wiggleGentle`, `popIn`, `pulseRing`, `balloonFloat`, `confettiFall`. **Gap:** No sound-wave ring animation, no phoneme slide-together animation, no 3D card-flip animation, no `@media (prefers-reduced-motion: reduce)` or user reduced-motion toggle.
- **Student Data & Auth (`src/store/AppContext.tsx`):** Multi-profile `localStorage` (`edtechra_phonics_v1`), no server auth (offline-first child profiles), tracks `xp`, `coins`, `streakDays`, `currentUnit`, `unlockedMaxUnit`, `unlockedStages`, `unitProgress`, `stageAssessments`, `finalAssessment`, `earnedBadges`, `ownedShopItems`, coarse `skillStats` (`listening`, `sounds`, `blending`, `reading`, `spelling`), and `trickyWordsMastered`.
- **Teacher/Parent View (`ParentDashboardView.tsx`):** Protected by `7 + 5 = 12` math gate; shows KPIs, coarse skill bars, stage check-up results, revision units (<80% accuracy), Classroom "Unlock All 41 Units" toggle, and profile reset.

## 7. Gaps, Duplications, Incomplete Features & Performance Findings
1. **No Adaptive Learning Engine:** `skillStats` only counts coarse category totals. There is no per-phoneme mastery tracking, response-time measurement, repeated confusion-pair detection, automatic scaffolding on consecutive misses (visual clue + slow audio + guardrail tracing), difficulty step-up, or spaced repetition queue.
2. **Missing Activity Mechanics:** No real touch/mouse **pointer drag-and-drop** (sorting bins, sentence construction, story sequencing, missing-letter slot drop); no interactive **Sound Slide** blending gesture; no **Guardrail → Freehand** adaptive tracing progression; no **Word Ladder** change-one-letter game; no **Word Rocket Race** arcade game; no inline **Tap-a-Word Phoneme Sound-Out Popover** inside stories.
3. **Audio Controls & Distinction:** Letter names vs pure phoneme sounds are not explicitly contrasted; volume control and repeat-instruction buttons are absent.
4. **Lesson Variety:** `UnitPlayerView.tsx` follows a fixed 6-tab progression with only 1 Play activity type per unit rather than varying mechanics dynamically via a content-driven orchestrator.
5. **Parent vs Teacher Separation:** `ParentDashboardView.tsx` combines both in one screen without phoneme-level diagnostics, average response times, or exportable reports.
6. **Bundle Size & Testing:** `vite build` emits a single `513.86 kB` JS chunk (`>500 kB` warning), and there are **0 automated unit/integration tests** in the repository.

## 8. Features Preserved Without Regression
- All 6 stages and all 41 curriculum units in exact PDF sequence (`src/curriculum/stage-1..6.json`)
- All 6 Stage Revision & Assessments (`StageAssessmentView.tsx`) and Final Proficiency Assessment + printable Certificate (`FinalAssessmentView.tsx`)
- Multi-profile onboarding & `localStorage` schema backward compatibility (`edtechra_phonics_v1`)
- Buddy the Owl & 6 customizable animal avatars (`AvatarRenderer.tsx`), Leaderboard Podium, Rank Tiers, 13 Badges, and Coin Shop (`RewardsView.tsx`)
- Mobile floating pill bottom nav + desktop top pill nav (`AppShell.tsx`)
