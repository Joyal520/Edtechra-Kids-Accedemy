# Phonics Curriculum Structure & Decodability Audit (Stage 1)

## 1. Pedagogical Foundation & Curriculum Preservation
EdTechra Phonics Adventures preserves **100% of the 6-Stage, 41-Unit sequence** extracted from `Edtechra_Phonics_Adventures_Complete_Curriculum_2_0.pdf` (`src/curriculum/stage-1.json` .. `stage-6.json`, `tricky-words.json`, `final-assessment.json`). Per project rules, no stages or units are removed, omitted, or arbitrarily reordered.

Inspired by **The Phonics App (`thephonicsapp.com`)** (`OBSERVED`), **Jolly Phonics** (`SUPPORTED`), and **Phonics Hero** (`OBSERVED`/`SUPPORTED`), systematic progression requires:
1. **Cumulative Grapheme Scope:** Activities must test and use decodable distractors strictly drawn from graphemes taught **up to and including** the learner's current unit.
2. **Explicit Tricky Word Separation:** Irregular high-frequency words (`the`, `to`, `I`, `go`, `no`, `said`, etc.) are explicitly flagged as "Tricky Words" so children do not lose trust in phonics decoding rules.
3. **Pure Phoneme Precision:** Single-letter sounds (`/s/`, `/a/`, `/t/`, `/p/`) are taught via pure phonemes first, with Letter Names taught explicitly as a distinct secondary attribute (`Sound` vs `Letter Name`).
4. **Spelling + Reading Symbiosis:** Blending (`Read`) is paired immediately with segmenting (`Elkonin Sound Boxes` + `Dictation`) and word chains (`Word Ladders`).

---

## 2. Complete 6-Stage, 41-Unit Progression Map

| Stage | Level & Age | Units | Core Instructional Sequence | Assessment Milestone |
|---|---|---|---|---|
| **Stage 1** | Ready to Listen (Pre-K–K, 3–5) | **Unit 1** | Phonological & phonemic awareness: environmental sounds, beat/syllable clapping, rhyming, alliteration, robot talk (oral blending), odd one out. | Stage 1 Revision & Listening Check |
| **Stage 2** | First Sounds (K, 4–5) | **Units 2–6** | **U2:** `s a t p` -> **U3:** `i n m d` -> **U4:** `g o c k` -> **U5:** `ck e u r` -> **U6:** `h b f l (ff, ll, ss)`. CVC blending, letter formation, tricky words, first captions & short stories. | Stage 2 Check (real CVC words, sentences, dictation) |
| **Stage 3** | Sound Explorers (K–G1, 5–6) | **Units 7–13** | **U7:** `j v w x` -> **U8:** `y z zz qu` -> **U9:** consonant digraphs `ch sh th ng` -> **U10:** `ai ee igh oa` -> **U11:** `oo ar or` -> **U12:** `ur er ow oi` -> **U13:** `ear air ure`. Longer words, sound buttons, digraph/trigraph bars. | Stage 3 Check |
| **Stage 4** | Word Builders (G1, 6–7) | **Units 14–16** | **U14:** Final blends (CVCC `-nd, -mp, -nt, -st, -lk, -ft`) -> **U15:** Initial blends (CCVC/CCVCC) -> **U16:** Endings (`-s/-es`, `-ing`, `-ed`) & Compound words. | Stage 4 Check |
| **Stage 5** | Super Spellers (G1–2, 6–8) | **Units 17–29** | Alternative vowel teams (`ay ou ie ea oy`, `ir ue aw wh ph`), Magic-e Split Digraphs (`a-e i-e o-e u-e e-e`), One-Sound-Many-Spellings, Silent Letters (`kn wr gn mb rh`), Soft `c`/`g`, Positional `ck/tch/dge`, Alternative Consonants & Long Vowels, R-Controlled Vowels, Diphthongs, Syllable Types. | Stage 5 Check |
| **Stage 6** | Fluent Readers (G2–4, 7–10) | **Units 30–41** | Suffixes (`-tion`, `-sion`, `-ture`, `-ous`, `-ful`, `-less`, `-ment`, `-ness`), Prefixes (`un-`, `re-`, `dis-`, `pre-`), Schwa, Homophones, Contractions, Multisyllabic Decoding, Fluency & Expression, Comprehension Mastery. | Stage 6 Check + **Final 5-Section Proficiency Assessment** (Code, Real Words, Nonsense/Alien Words, Spelling Dictation, Fluency Passage) |

---

## 3. Curriculum Alignment & Decodability Audit Findings

Running a static Python audit across `src/curriculum/stage-1.json`..`stage-6.json` plus inspecting `src/engines/LessonOrchestrator.ts` and `src/engines/WordConstructionEngine.tsx` surfaced the following exact issues:

1. **Untaught Distractors in `LessonOrchestrator.ts` (`OBSERVED`):**
   - Lines 53 & 249 of `src/engines/LessonOrchestrator.ts` inject hardcoded distractors `['a', 'e', 'i', 'o', 's', 't']` and `['z', 'qu', 'sh', 'ai']`.
   - Impact: A learner in **Unit 2 (`s a t p`)** sees untaught letters (`e, i, o`) in Missing Sound Slot and untaught digraphs (`z, qu, sh, ai`) if padding occurs.
   - **Planned Fix:** Implement `getTaughtGraphemesUpToUnit(unitNumber)` in `src/curriculum/index.ts` and dynamically source Missing-Slot and Sound-Boxes decoys from already-taught graphemes (plus Unit 6 `ff`, `ll`, `ss`), falling back only within that allowed pool.
2. **Untaught Decoy Letters in `WordConstructionEngine.tsx` (`OBSERVED`):**
   - Line 15 of `src/engines/WordConstructionEngine.tsx` uses a static `DECOY_LETTERS = ['s', 'a', 't', 'p', 'n', 'm', 'e', 'i', 'o', 'r', 'b', 'k']` regardless of current unit.
   - Impact: Unit 2 CVC word boxes (`sat`, `tap`, `pat`) could offer untaught `e, o, r, b, k`.
   - **Planned Fix:** Accept optional `allowedDecoys?: string[]` in `WordConstructionConfig` populated from `getTaughtGraphemesUpToUnit(unit.unitNumber)` by `LessonOrchestrator`.
3. **Double-Letter Floss Rule Graphemes in Unit 6 (`ll`, `ss`, `ff`) (`OBSERVED`):**
   - Static audit showed Unit 6 `blendWords` (`bell`, `hill`, `doll`, `kiss`) use phonemes `ll` and `ss` while Unit 6 `meetCards` list single letters `h, b, f, l` (with `ff, ll, ss` in the unit title). Similarly Unit 8 (`yell`, `quill`) uses `ll`.
   - **Planned Fix:** `getTaughtGraphemesUpToUnit(6)` explicitly registers `ff`, `ll`, and `ss` when Unit 6 (`h b f l (ff, ll, ss)`) is reached, matching the PDF's exact Unit 6 scope and ensuring `phonemeDictionary.ts` + Kokoro audio cover `ff`, `ll`, `ss`, and `zz` cleanly.
4. **Total Extracted Inventory Verified (`OBSERVED`):**
   - `41` units across `6` stages, `41` unit stories, `376` unique blend words across all units, `71` tricky words across Stages 2–6, and `70+` distinct curriculum graphemes covered by the new `phonemeDictionary.ts`.
