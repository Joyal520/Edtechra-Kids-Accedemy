# EdTechra Phonics Adventures — Learning & Software Architecture (Stage 4)

## 1. Architectural Separation of Concerns

EdTechra Phonics enforces strict five-layer separation so teachers and curriculum authors can add or remix units without writing UI code:

```
┌─────────────────────────────────────────────────────────────────────────┐
│ 1. CONTENT LAYER (src/curriculum/*.json, types.ts, index.ts)            │
│    6 Stages • 41 Units • Tricky Words • Stage & Final Assessments       │
└───────────────────────────────────┬─────────────────────────────────────┘
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 2. LESSON ORCHESTRATOR & ADAPTIVE ENGINE                                │
│    src/engines/LessonOrchestrator.ts + src/adaptive/adaptiveEngine.ts   │
│    Selects varied activity mechanics + adjusts difficulty & scaffolding │
└───────────────────────────────────┬─────────────────────────────────────┘
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 3. 7 REUSABLE CONTENT-DRIVEN ACTIVITY ENGINES (src/engines/)            │
│    A: AudioChoice   B: DragDrop   C: Matching   D: Tracing              │
│    E: WordConstruction   F: InteractiveStory   G: GameWorld             │
└───────────────────────────────────┬─────────────────────────────────────┘
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 4. AUDIO, VISUAL & ANIMATION LAYER (src/audio/, src/components/, CSS)   │
│    Pure Phoneme vs Letter Name • Sound-Wave Sync • Reduced Motion       │
└───────────────────────────────────┬─────────────────────────────────────┘
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ 5. LEARNER PROGRESS, GAMIFICATION & UI VIEWS (src/store/, src/views/)   │
│    Phoneme Mastery • Response Time • Confusion Pairs • Parent & Teacher │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Seven Reusable Content-Driven Engines (`src/engines/`)

| Engine | File | Reusable Modes Supported |
|---|---|---|
| **Engine A — Audio Choice** | `AudioChoiceEngine.tsx` | `sound-id`, `same-different`, `beginning-sound`, `ending-sound`, `middle-sound`, `odd-one-out`, `syllable-count`, `vocab-listen`, `comprehension` |
| **Engine B — Drag & Drop** | `DragDropEngine.tsx` | `sort-bins` (sound/rule sorting), `sentence-order`, `story-sequence`, `missing-slot` — supports touch/mouse pointer drag AND accessible tap-to-place fallback |
| **Engine C — Matching** | `MatchingEngine.tsx` | `upper-lower`, `sound-letter`, `word-picture`, `rhyme-pairs`, `memory-flip` |
| **Engine D — Tracing** | `TracingEngine.tsx` | `guardrail` (guided track) and `freehand` tracing with adaptive fallback, stroke-start cue, and dual Letter Name vs Pure Sound audio |
| **Engine E — Word Construction** | `WordConstructionEngine.tsx` | `sound-slide` (sliding continuous blend), `sound-boxes` (Elkonin segmenting/spelling), `word-ladder` (change-one-sound chains) |
| **Engine F — Interactive Story** | `InteractiveStoryEngine.tsx` | Tap-any-word phoneme sound-out popover, Read-Along sentence highlight, slow mode, mic recording, repeated reading tracker, sequencing & comprehension |
| **Engine G — Game World** | `GameWorldEngine.tsx` | `word-rocket` (Word Rocket Race), `pop-balloon`, `feed-monster`, `mixed-boss` (adaptive spaced-repetition boss) |

---

## 3. Adaptive Learning & Mastery Engine (`src/adaptive/adaptiveEngine.ts`)

### Per-Phoneme & Per-Item Tracking (`PhonemeMasteryRecord`)
For every practiced grapheme or target word:
- `attempts`: Total exposures
- `correct`: Correct first-try responses
- `streak`: Consecutive correct streak
- `avgResponseMs`: Exponentially smoothed response time in milliseconds
- `confusions`: Frequency map of wrong distractor choices (e.g. `b → d`, `ai → ay`)
- `lastSeenAt`: Timestamp for spaced-repetition decay
- `masteryLevel`:
  - `novice`: `< 2` attempts or `< 50%` accuracy
  - `developing`: `50%–74%` accuracy
  - `proficient`: `75%–89%` accuracy and `>= 2` attempts
  - `mastered`: `>= 90%` accuracy, `>= 3` attempts, `streak >= 2`

### Real-Time Adaptive Directives (`computeAdaptiveDirective`)
- **Struggle Support (`consecutiveMisses >= 2` or unit accuracy `< 60%`):**
  - Switches `difficulty` to `'supported'`
  - Enables `showVisualCue = true` & `slowAudio = true`
  - Switches TracingEngine to `'guardrail'` mode
  - Caps distractors (`distractorCount = 2`–`3`) and gives Buddy's targeted audio hint
- **Mastery Challenge (`streak >= 4` and unit accuracy `>= 85%`):**
  - Switches `difficulty` to `'challenge'`
  - Switches TracingEngine to `'freehand'` mode
  - Expands distractors (`distractorCount = 4`) and introduces mixed/spaced review items

### Spaced-Repetition Queue (`getSpacedRepetitionQueue`)
Ranks phonemes/words by priority score combining:
1. Low accuracy (`1 - correct/attempts`)
2. Active confusion pairs (`Object.values(confusions)`)
3. Time elapsed since `lastSeenAt`

---

## 4. Lesson Variety Orchestrator (`LessonOrchestrator.ts`)
Rather than running identical mechanics in every unit, `buildUnitLessonPlan(unit, profile)` uses the unit's `stageId`, `mode` (`listening`, `phonics-meet`, `patterns-learn`, `fluency`, `comprehension`, `capstone`), and `unitNumber` modulo rotation to select varied activities across:
- **Meet:** Action/Chant + Letter Name vs Pure Sound + Pattern Explorer
- **Write:** Adaptive Tracing (Stages 2–3) / Sound Boxes (Stages 2–5) / Missing-Slot or Affix Drag & Drop (Stages 4–6)
- **Blend:** Sound-Slide Continuous Blender + Sound Buttons + Word Ladder + Sound/Pattern Sort Bins
- **Read:** Tap-a-Word Interactive Story + Read-Along Highlighter + Decodable Sentence Order / Story Sequencing + Comprehension
- **Play:** Rotates across `word-rocket`, `pop-balloon`, `feed-monster`, `memory-flip`, and `mixed-boss`
- **Challenge:** Adaptive AudioChoice / WordConstruction mastery check updating phoneme mastery & daily quest.
