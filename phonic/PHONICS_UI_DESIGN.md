# EdTechra Phonics Adventures — UI/UX & Visual Design System (Stage 5)

## 1. Visual Identity & Design Tokens
- **Canvas Background:** Warm cream paper `#FAF6F0` (high readability, reduces harsh glare for young eyes)
- **Typography:**
  - Display / Headings / Phonics Tiles: `Fredoka` (friendly rounded letterforms with unambiguous single-story `a` and `g` clarity at large display sizes)
  - Body / Instructions: `Nunito` (clean, legible rounded sans-serif)
- **Stage Colour Identities:**
  - Stage 1 (Listening Forest): Sky Blue `#1D8FE1`
  - Stage 2 (Letter Village): Warm Coral `#EB5E55`
  - Stage 3 (Sound Mountain): Vibrant Violet `#8B5CF6`
  - Stage 4 (Word Builder Island): Emerald `#10B981`
  - Stage 5 (Magic Reading Castle): Golden Amber `#F59E0B`
  - Stage 6 (Fluent Reader Space): Deep Teal `#0F766E`
- **Touch Targets & Tactile Feedback:**
  - Minimum interactive tile/button size: `48px × 48px` (primary phoneme/word tiles `56px–72px`)
  - Tactile `.btn-3d` bottom-lip shadows (`0_4px_0`) that compress `translateY(3px)` on active tap

## 2. Purposeful Educational Animations & Reduced Motion
- **Sound-Wave Pulse (`.animate-sound-wave`):** Visual ripple rings synchronized with `audioEngine` speaking callbacks so children see when Buddy or a phoneme tile is speaking.
- **Sound-Slide Merge (`.animate-slide-merge`):** Phoneme cards physically glide together into the unified whole word when blended.
- **Card Flip (`.animate-pop-in` / flip):** Tactile reveal for Memory Match and Tap-a-Word sound popovers.
- **Reward Pop & Star Burst:** Celebrates mastery milestones without blocking next-action buttons.
- **Accessibility Guardrail:** Global `[data-reduced-motion="true"]` and `@media (prefers-reduced-motion: reduce)` disable floating/wiggling/bouncing animations on demand from the header settings popover.

## 3. Ten Distinct UI Experiences
1. **Child Home Screen (`HomeView.tsx`):** Greeting + Avatar + Stars/XP/Streak pills + Daily Quest card + Adaptive Buddy Recommendation + Prominent "Continue Your Adventure" Hero Card + 6-Stage Journey Grid + Quick Activities + Tricky Words Spotlight.
2. **Learning Journey (`JourneyMapView.tsx`):** 6 World tabs, winding progression path with completed checkmarks, glowing current node, Stage Assessment castle gate, and All-41-Units catalog overview.
3. **Lesson (`UnitPlayerView.tsx`):** Clean 6-step pill stepper (`Meet → Write → Blend → Read → Play → Challenge`) with minimal chrome and instant audio replay.
4. **Activity (`src/engines/`):** Full-width centered activity canvas with Buddy Speech banner at top, large interactive workspace, and zero distracting sidebars.
5. **Game (`GamesView.tsx` + `GameWorldEngine.tsx`):** Arcade selector across Word Rocket Race, Sound Sorter, Sound Slide Blender, Adaptive Boss Review, Pop Balloon, Feed Monster, Memory Match, and Tricky Words Wall.
6. **Story (`InteractiveStoryEngine.tsx`):** Cream story card with generous `18px–22px` line height, Read-Along sentence highlight, pink-underlined tricky words, clickable words with inline phoneme popover, voice recorder, and sequencing/comprehension checks.
7. **Rewards (`RewardsView.tsx`):** 3D Leaderboard Podium, Bronze→Diamond Rank Tier bar, 13 Achievement Badges, and Coin Shop for avatar gear.
8. **Child Progress (`ProfileView.tsx`):** Custom Avatar studio + Learned Sounds mastery grid + Mastered Words + Daily Quest badge.
9. **Parent View (`ParentDashboardView.tsx` — Parent Tab):** Simple plain-language reading summary, weekly/unit completion %, mastered vs tricky skills, and 1-click "Practise This Next" buttons.
10. **Teacher View (`ParentDashboardView.tsx` — Teacher Tab):** Granular phoneme mastery matrix (`Secure` / `Developing` / `Review`), average response time (`ms`), detected phoneme confusion pairs, Classroom "Unlock All 41 Units" toggle, Stage/Final assessment scores, and JSON progress export.
