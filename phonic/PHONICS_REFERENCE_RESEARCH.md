# Phonics Reference Applications — REA Reverse-Engineering Database

This research database investigates **The Phonics App (`https://thephonicsapp.com/`)** as the **PRIMARY REFERENCE**, supplemented by 7 other early-reading applications (**Duolingo ABC**, **Khan Academy Kids**, **Teach Your Monster to Read**, **Reading Eggs**, **Starfall**, **Phonics Hero**, and **Jolly Phonics**) using **REA (Reverse Engineer Anything)** (`capture_browser_scenario` with Chromium, DOM/accessibility inspection, and network capture).

Every claim is strictly classified:
- **`OBSERVED`**: Directly inspected via REA browser capture, live DOM/a11y tree, or network requests in this session.
- **`SUPPORTED`**: Supported by official product documentation or verified curriculum publications.
- **`INFERRED`**: Architectural or pedagogical interpretation derived from observed behavior.
- **`UNVERIFIED`**: Not verified due to mobile store binary packaging, paywalls, or login gates.

---

## Summary of REA Evidence Artifacts Captured

| Reference Target | URL Inspected | REA Evidence ID | Status / Access Scope |
|---|---|---|---|
| **The Phonics App (Desktop)** | `https://thephonicsapp.com/` | `ev_441913415860dabc7ed188eb4f88063f2f325ee0372679b2da9ec8a6cfeff9c0` | Public landing + live interactive web word/sound widget (`1280x800`, `en-GB`, `net=98`) |
| **The Phonics App (Word Play)** | `https://thephonicsapp.com/` (`img[alt="Play the word"]`) | `ev_e17c9811b736e6068793c4b383e00d9e294ff8b03bb7639554764776124f29cb` | Live interaction -> fetched `/words/tap.mp3` (`200 OK`) |
| **The Phonics App (Letter Sound Taps)** | `https://thephonicsapp.com/` (`Letter t`, `a`, `p`) | `ev_a1df5d07e8b2c095dc72f363fabd6a43db6f2df5d5babc3c7d55298f2809e075` | Live step-by-step taps -> fetched `/audio/t.mp3`, `/audio/a.mp3`, `/audio/p.mp3` (`200 OK`) & DOM highlight transitions |
| **The Phonics App (Mobile)** | `https://thephonicsapp.com/` | `ev_6faa8d09a0e52befa7f3b3d03701fa6edd675de4beefdd5f46e655b356d73c67` | Responsive viewport check (`390x844`, `dpr=2`) |
| **Starfall ABCs** | `https://www.starfall.com/h/abcs/` | `ev_5bb1c710c6f7c3ae4f6e024e571333acc6f9a478b7aa0c006a45bd7ea3aecb91` | Public interactive web app (`net_events=129`) |
| **Starfall Learn to Read** | `https://www.starfall.com/h/ltr-classic/` | `ev_bff4b4e7ea4f243c3212def376f7c2cc71a7af8c0d95831bb0644dba86cf1c99` | Public interactive index (`net_events=186`, `a11y=10,912B`) |
| **Starfall Letter S** | `https://www.starfall.com/h/abcs/letter-s/` | `ev_5be409461c66a630a782b5d2e1247d453f757ef39fe83282ad429ecf2b047713` | Public live CreateJS/GSAP activity (`net_events=131`, `<canvas>`) |
| **Starfall Zac the Rat** | `https://www.starfall.com/h/ltr-sv-a/zac-the-rat/` | `ev_e8fed398ac9491f57726551f03c81813c7da6968f72f257545459f49bbd73eef` | Public live Phaser 2.10.5 decodable book (`net_events=101`, `<canvas>`) |
| **Starfall Make-a-Word `-an`** | `https://www.starfall.com/h/ltr-sv-a/maw-an/` | `ev_ea0445271da415ab6d63bcf485c2dc4f408c18947fa3ec0f9adae620a7ca09d7` | Public live Phaser CE 2.20.1 word builder (`net_events=80`, `<canvas>`) |
| **Teach Your Monster to Read** | `https://www.teachyourmonster.org/teach-your-monster-to-read/` | `ev_7996b4ef32a129a2ee4c722471d28f91a2d546596a8d84aef39ab1576e234242` | React 18.3 portal (`net_events=222`); game behind login |
| **Phonics Hero** | `https://phonicshero.com/` | `ev_0e0cd0843b39cd767d1890d3b7677f78e3be12e70d1b74da7b398501fccedbab` | Public portal + 6 gameplay MP4s (`net_events=367`); app gated |
| **Reading Eggs** | `https://readingeggs.com.au/` | `ev_0ccd19f747e793b101b973b92ffe6ef5b3f87c585dde8710b32e7bef477c2e09` | Public portal (`net_events=331`); subscription gated |
| **Duolingo ABC** | `https://abc.duolingo.com/` | `ev_b0ce2537a216ff1d83ecd50981c1e05ced12c0b4435602bb4f0f9af66af74cf9` | Native iOS/Android app only (`net_events=287`) |
| **Khan Academy Kids** | `https://www.khanacademy.org/kids` | `ev_4a4ae8afe1d8823596c869009ceca16c2543c4aa300d817a1a444ff3df0e08d7` | Native mobile/tablet app only (`net_events=44`) |
| **Jolly Phonics** | `https://jollylearning.com/en-gb/` | `ev_0e031e6564d12b82171f484e168115a6d3d72859a044ba4a28a749e15df83ffc` | Commercial product & pedagogy portal (`net_events=220`) |

---

## PRIMARY REFERENCE — The Phonics App (`https://thephonicsapp.com/`)

1. **Application name:** The Phonics App (The Phonics Folk LTD, iOS `id6742649576` / Android `com.phonicsfolk.thephonicsapp`, with live web interactive phonics demo at `https://thephonicsapp.com/`) [`OBSERVED`].
2. **Target age & market:** Early readers learning UK synthetic phonics and preparing for the **UK Phonics Screening Check** (also noted for home learning and English learners) [`OBSERVED`].
3. **Teaching philosophy:** Explicit UK Systematic Synthetic Phonics with radical calm focus: *"No games. No distractions. No dopamine. No avatars. Just Phonics."* and *"Short sessions — Five mins a day is all you need"* [`OBSERVED` in `ev_441913...`].
4. **Curriculum scope:** *"44 sounds, their most common spellings, and over 500 practice words"*, plus **alien (nonsense) words** in each section to prepare for the UK Phonics Screening Check; single-letter sounds offered free, progressing to digraphs and split digraphs (`i-e.mp4`, `3letter.gif`, `alien.gif`) [`OBSERVED`].
5. **Typography (`OBSERVED`):** Serves dedicated literacy fonts `Freephonics-Regular-V1.ttf` (`a8b1275f`) and `Freephonics-Bold-V1.ttf` (`d229a120`) [`OBSERVED` network events 81–84 in `ev_441913...`] — prioritizing single-story school letterforms over novelty rounded display fonts.
6. **Interactive Word/Phoneme Widget Mechanics (`OBSERVED` in `ev_e17c98...` & `ev_a1df5d...`):**
   - Renders inside an uncluttered **pure white (`background: white`) canvas**.
   - Top centered action control: clean clickable speaker/play icon (`img[alt="Play the word"]`, `src="not_playing.png"`, height `70px`) with generous vertical breathing room (`margin-top: 20cqh`). Tapping it fetches and plays dedicated whole-word audio `/words/tap.mp3` (`200 OK`).
   - Horizontal row of grapheme columns (`t` `a` `p`), each pairing a large (`113px`) high-contrast black letter (`aria-label="Letter t"`) directly above a crisp `20px` circular sound-button dot (`border-radius: 50%; background-color: black`).
   - Tapping any letter fetches dedicated isolated phoneme audio (`/audio/t.mp3`, `/audio/a.mp3`, `/audio/p.mp3` — distinct folder and files from `/words/tap.mp3`!), turns BOTH that letter and its sound dot to active highlight `rgb(255, 0, 0)` while speaking, and cleanly resets both back to `black` once audio completes (`ev_a1df5d...` steps `tap_t -> wait_t -> tap_a -> wait_a -> tap_p -> wait_p`).
   - **Critical Pedagogical Insight:** There are **zero** floating cartoons, neon gradients, coin counters, or decorative distractions competing with the letters. Every pixel serves orthography-to-phonology attention.
7. **Audio architecture (`OBSERVED`):** Strictly separates `/audio/<phoneme>.mp3` (isolated UK pure phonemes guided by specialist Miss Mabel `@readingroots.uk`) from `/words/<word>.mp3` (whole-word blended pronunciation), with bespoke spoken/video articulation guidance [`OBSERVED`].
8. **Navigation & UI layout (`OBSERVED`):** Single-column calm hierarchy (`#how-it-works`, `#features`, `#awards`, `#our-story`, `#reviews`, `#miss-mabel`), soft off-white/gray section contrast (`bg-white` / `bg-gray-200` / `bg-gray-50`), clear card grids (`3` columns on desktop, single-column stack on `390x844` mobile) [`OBSERVED` in `ev_441913...`, `ev_6faa8d...`].
9. **Design principles worth adapting to EdTechra:**
   - **Calm, Distraction-Free Canvas:** Warm white/ivory background with crisp high-contrast dark ink typography instead of neon/rainbow gradients.
   - **Typography Clarity:** Single-story `'a'` and `'g'` phonics font (`Andika`) on every sound card, word builder, and story.
   - **Phoneme vs Word Audio Separation:** Dedicated isolated pure-phoneme audio assets strictly separated from letter names and whole-word assets (`pure-phonemes/`, `letter-names/`, `words/`).
   - **Focused Sound-Button Sync:** Large clear letters paired directly with circular dot (single letter) or dash (digraph) sound buttons that light up cleanly in a single calm accent color only while active.
10. **Investigation limitations (`UNVERIFIED` vs `OBSERVED`):** Full native iOS/Android lesson progression beyond the live interactive web word widget (`t a p`), embedded showcase videos (`60s.mp4`, `norewards.mp4`, `i-e.mp4`), GIFs (`3letter.gif`, `alien.gif`), and landing descriptions could not be stepped inside native binaries without an iOS/Android runtime. Exact in-app settings screens on mobile are `UNVERIFIED`; marketing copy claims on full 44-sound scope are `SUPPORTED`/`OBSERVED` on the landing DOM.

---

## SUPPLEMENTARY REFERENCES (B–H)

> Retained from prior REA investigation and cross-checked for supplementary UI/instructional mechanics where they strengthen EdTechra without adding sensory clutter.

### Reference B — Duolingo ABC
- **REA Evidence:** `ev_b0ce2537a216ff1d83ecd50981c1e05ced12c0b4435602bb4f0f9af66af74cf9` (`https://abc.duolingo.com/`). Native mobile app only (web shows App Store/Google Play links `OBSERVED`; internal lesson flows `SUPPORTED`/`UNVERIFIED`).
- **Key Adaptation:** Micro-lesson pacing (<5 minutes), **Guardrail -> Freehand tracing** with automatic guardrail fallback after 2 consecutive resets (`SUPPORTED`), clean one-task-per-screen layout.

### Reference C — Khan Academy Kids
- **REA Evidence:** `ev_4a4ae8afe1d8823596c869009ceca16c2543c4aa300d817a1a444ff3df0e08d7` (`https://www.khanacademy.org/kids`). Native mobile app only (`SUPPORTED`/`UNVERIFIED`).
- **Key Adaptation:** Effortless child independence ("What am I doing?" / "What do I tap next?" clarity), gentle audio-first guidance, and synchronized Read-Along story highlighting without loud arcade chaos.

### Reference D — Teach Your Monster to Read
- **REA Evidence:** `ev_7996b4ef32a129a2ee4c722471d28f91a2d546596a8d84aef39ab1576e234242` (`https://www.teachyourmonster.org/teach-your-monster-to-read/`). React 18.3.1 landing `OBSERVED`; full gameplay behind login (`SUPPORTED`).
- **Key Adaptation:** Goal-driven phoneme challenges where mechanics serve phonemic recall, plus adaptive re-queuing of missed sounds.

### Reference E — Reading Eggs
- **REA Evidence:** `ev_0ccd19f747e793b101b973b92ffe6ef5b3f87c585dde8710b32e7bef477c2e09` (`https://readingeggs.com.au/`). Subscription gated (`SUPPORTED`/`UNVERIFIED`).
- **Key Adaptation:** Clear bridge from sound instruction -> vocabulary check -> decodable story -> comprehension/dictation, separated Child vs Parent/Teacher analytics.

### Reference F — Starfall (`ABCs` & `Learn to Read`)
- **REA Evidence:** 5 live captures: `ev_5bb1c710...`, `ev_bff4b4e7...`, `ev_5be40946...`, `ev_e8fed398...` (`zac-the-rat`), `ev_ea044527...` (`maw-an`).
- **Key Adaptation (`OBSERVED`):** Tap-any-word decodable books fetching per-phoneme MP3s (`/z/z.mp3`, `/a/a.mp3`) + whole-word MP3s (`/r/rat.mp3`), mitigated away from `<canvas>` into an accessible DOM-first layout so screen readers and small screens remain crisp.

### Reference G — Phonics Hero
- **REA Evidence:** `ev_0e0cd0843b39cd767d1890d3b7677f78e3be12e70d1b74da7b398501fccedbab` (`https://phonicshero.com/`). 6 gameplay showcase MP4 taxonomy `OBSERVED` (`letter-sounds`, `blending-cvc-words`, `segmenting-spelling`, `tricky-words`, `spelling-tricky-words`, `balloon-sentences`).
- **Key Adaptation:** Explicit separation of reading tricky words vs spelling tricky words, UK/phoneme accuracy, alien words in checks, and phoneme-level teacher diagnostics.

### Reference H — Jolly Phonics
- **REA Evidence:** `ev_0e031e6564d12b82171f484e168115a6d3d72859a044ba4a28a749e15df83ffc` (`https://jollylearning.com/en-gb/`). Product portal `OBSERVED`; *Jolly Classroom* login gated.
- **Key Adaptation:** Preserving physical action cues + chants + pure non-schwa phoneme discipline across early groups (`s a t p`, etc.).
