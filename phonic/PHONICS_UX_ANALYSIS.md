# Phonics UX Analysis (Stage 1)

## 1. Current EdTechra UI Problems (`OBSERVED` in Codebase Inspection)

1. **Visual Clutter & Excessive Color Saturation (`HomeView.tsx`, `JourneyMapView.tsx`, `GamesView.tsx`, `PopTheBalloonActivity.tsx`):**
   - Multiple unrelated bright gradients (`from-sky-400 to-blue-500`, `from-emerald-400 to-teal-500`, `from-violet-400 to-purple-600`, `from-amber-400 to-orange-500`, `from-indigo-900 via-indigo-800 to-sky-700`) appear on single views.
   - Every activity card and game button uses a different border/background hue (`amber-50`, `rose-50`, `purple-50`, `emerald-50`, `sky-50`), making visual hierarchy flat and fatiguing for young children.
   - Cartoonish 3D button borders (`.btn-3d` with `4px`–`5px` heavy colored drop shadows) and emoji overload visually compete with actual letters and words.
2. **Distracting Motion (`src/index.css` & views):**
   - Continuous idle animations (`animate-float-slow`, `animate-balloon`, `animate-pulse-ring`) draw peripheral attention away from phonemic listening and letter decoding.
3. **Typography Inconsistency (`index.html`, `src/index.css`):**
   - Uses `Fredoka` + `Nunito`, which lacks the clear, consistent **single-story `a` and `g`** schoolbook letterforms used in serious phonics instruction (exemplified by `Freephonics` on `thephonicsapp.com`).
4. **Inconsistent Step Clarity Inside Lessons (`UnitPlayerView.tsx`):**
   - Steps jump between differently styled banners rather than maintaining one consistent instructional frame that calmly answers: *What am I learning? -> Listen -> Interact -> Feedback -> Next*.

---

## 2. Reference Comparison: The Phonics App vs. Supplemental Apps vs. Target EdTechra UX

| UX Surface | The Phonics App (`OBSERVED`) | Khan Academy Kids / Duolingo ABC (`SUPPORTED`) | Target EdTechra Calm Redesign |
|---|---|---|---|
| **Color Palette** | Pure white (`#FFFFFF`) & soft neutral gray (`bg-gray-200`, `bg-gray-50`), dark black text, single high-contrast accent highlight (`ev_441913...`, `ev_a1df5d...`) | Warm neutrals paired with clear focal buttons; minimal text per screen | **Warm Ivory Canvas (`#FAF8F5`)**, Crisp White Cards (`#FFFFFF`), Subtle Warm Border (`#E2DDD5`), Deep Navy Ink (`#14213D`), **Single Calm Teal Primary Accent (`#0F766E`)**, Muted Semantic Green (`#15803D`) / Red (`#B91C1C`) / Amber (`#B45309`) |
| **Typography** | Custom phonics font (`Freephonics-Regular/Bold`, `OBSERVED`), oversized focus letters on clean white space | Friendly sans-serif, high legibility | **`Andika`** (single-story `a`/`g`) strictly on all graphemes, words, sound boxes & stories (`.font-phonics`) + **`Plus Jakarta Sans`** for clean UI chrome |
| **Home Screen** | Clear explanation, short 5-minute daily focus (`"No distractions. No dopamine."`) | Single giant **Continue** CTA + clear Library/Path separation | Quiet greeting, **One Primary Continue Lesson Card** (current unit, progress bar, Continue CTA), Daily Practice (3 steps/5 min) + Adaptive Next Step, uniform neutral 6-Stage Journey list (NO neon Quick Activity rainbow tiles) |
| **Lesson Sound Buttons & Blending** | Large black letters directly paired with `20px` round dot buttons below; dedicated Play Word button above; dot & letter turn active color while playing (`ev_a1df5d...`) | Guided model before practice; visual phoneme highlight | Clean white stage (`SoundCard` & `WordConstructionEngine`): `.font-phonics` letters with circular dot (`16px`) / digraph bar (`40px`) directly below that highlight in `#0F766E` during playback, plus centered **Hear Whole Word** button and continuous Sound Slider |
| **Audio Controls** | Dedicated per-phoneme (`/audio/*.mp3`) vs per-word (`/words/*.mp3`) playback | Clear narrator replay button | Standardized `AudioButton` suite: **Pure Sound**, **Letter Name** (single letters only), **Hear Word**, **Repeat**, and **Slow (`0.72x`)** with subtle inline sound-wave bars |
| **Navigation & Mobile** | Responsive single-column stack on `390x844` (`ev_6faa8d...`) | Bottom/minimal navigation, large touch targets (`>= 44px`) | Desktop sticky top bar with 5 crisp nav items (`Home`, `Journey`, `Practice`, `Rewards`, `Profile`) + `Parent / Teacher`; Mobile safe bottom tab bar tested across `320px`, `360px`, `375px`, `390px`, `414px`, `430px` with `0` horizontal overflow |
| **Parent / Teacher & Audio QA** | Simple review trust badges & specialist credentials (`Miss Mabel`) | Separated adult gate -> progress insights | Math-gated Grown-Up Dashboard with 3 clean tabs: **Parent Summary**, **Teacher Analytics**, and **Audio Review Studio** (Kokoro British phoneme review & approval) |

---

## 3. Navigation & Information Architecture Principles
1. **Predictable Lesson Flow:** Inside every unit (`UnitPlayerView`), the 6 steps follow a unified calm breadcrumb bar (`1. Learn` -> `2. Write & Build` -> `3. Blend` -> `4. Read` -> `5. Practise` -> `6. Check`) with uniform active styling (`#0F766E` fill, `#FFFFFF` text) instead of changing rainbow themes per stage.
2. **Consistent Screen Anatomy Inside Every Activity:**
   - Top **InstructionPanel**: clear objective + calm Buddy Owl prompt + 1-tap audio replay.
   - Center **Interactive Surface**: generous whitespace (`p-5 sm:p-8`), max contrast `#14213D` text on `#FFFFFF`, `>= 48px` tap targets.
   - Bottom **FeedbackPanel** & **Navigation Action**: calm semantic status (Muted Green success or Muted Amber/Red teachable hint — never jarring buzzers) and clear **Next** CTA.
