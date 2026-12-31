/**
 * Vocabulary Placement Assessment question generator & scoring engine.
 *
 * Uses the existing LEVEL1_COLLECTIONS (22 units) and LEVEL2_COLLECTIONS (28 units)
 * catalogues exclusively. Never creates duplicate vocabulary or uses browser TTS.
 */
import { LEVEL1_COLLECTIONS } from '../../data/level1Vocabulary';
import { LEVEL2_COLLECTIONS } from '../../data/level2Vocabulary';
import type {
  PlacementAnswerRecord,
  PlacementQuestionType,
  PlacementResultTier,
  PlacementTypeBreakdown,
} from './placementStore';

export interface PlacementVocabOption {
  id: string;
  name: string;
  image: string;
  audio: string;
}

export interface PlacementQuestion {
  questionId: string;
  level: 1 | 2;
  unitId: string;
  unitName: string;
  collectionId: string;
  collectionName: string;
  type: PlacementQuestionType;
  target: PlacementVocabOption;
  // For 'listen' & 'word' (4 randomised options)
  options: PlacementVocabOption[];
  // For 'spelling' (1 picture, incomplete word, 3 letter choices)
  displayChars?: Array<{ char: string; isBlank: boolean }>;
  missingLetter?: string;
  letterOptions?: string[];
  correctAnswer: string;
}

export const LEVEL1_PASS_THRESHOLD = 17; // 17/22+ unlocks Stage 2 (Level 2)
export const LEVEL2_DEVELOPING_THRESHOLD = 14; // 14-20 Developing Level 2
export const LEVEL2_STRONG_THRESHOLD = 21; // 21-28 Strong Level 2

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface RawUnitBundle {
  collectionId: string;
  collectionName: string;
  unitId: string;
  unitName: string;
  eligibleItems: PlacementVocabOption[];
}

function loadLevelUnits(level: 1 | 2): RawUnitBundle[] {
  const cols = level === 1 ? LEVEL1_COLLECTIONS : LEVEL2_COLLECTIONS;
  const bundles: RawUnitBundle[] = [];
  for (const col of cols) {
    for (const unit of col.units) {
      const eligibleItems: PlacementVocabOption[] = [];
      for (const item of unit.items) {
        if (
          typeof item.image === 'string' &&
          item.image.trim().length > 0 &&
          typeof item.audio === 'string' &&
          item.audio.trim().length > 0
        ) {
          eligibleItems.push({
            id: item.id,
            name: item.name,
            image: item.image,
            audio: item.audio,
          });
        }
      }
      bundles.push({
        collectionId: col.id,
        collectionName: col.title,
        unitId: unit.id,
        unitName: unit.title,
        eligibleItems,
      });
    }
  }
  return bundles;
}

/**
 * Picks balanced question types across `count` questions:
 *  - Level 1 (22): 7-8 listen, 7-8 word, 7-8 spelling
 *  - Level 2 (28): 9-10 listen, 9-10 word, 9-10 spelling
 */
function buildRotatedTypePlan(count: number, rotateOffset = 0): PlacementQuestionType[] {
  const baseOrder: PlacementQuestionType[] = ['listen', 'word', 'spelling'];
  const rotated = baseOrder.map((_, i) => baseOrder[(i + rotateOffset) % 3]);
  const plan: PlacementQuestionType[] = [];
  for (let i = 0; i < count; i++) {
    plan.push(rotated[i % 3]);
  }
  return shuffle(plan);
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function buildSpellingFields(word: string): {
  displayChars: Array<{ char: string; isBlank: boolean }>;
  missingLetter: string;
  letterOptions: string[];
} {
  const upper = word.toUpperCase();
  const candidates: number[] = [];
  for (let i = 0; i < upper.length; i++) {
    const ch = upper[i];
    if (ch >= 'A' && ch <= 'Z') candidates.push(i);
  }
  // Prefer an interior letter for words >= 4 letters so clues feel fair
  const interior = candidates.filter((i) => i > 0 && i < upper.length - 1);
  const pickPool = interior.length > 0 ? interior : candidates;
  const blankIdx = pickPool[Math.floor(Math.random() * pickPool.length)] ?? 0;
  const missingLetter = upper[blankIdx] || 'A';

  const displayChars = Array.from(upper).map((char, idx) => ({
    char,
    isBlank: idx === blankIdx,
  }));

  // Guarantee the 2 distractor letters are distinct from the missing letter
  const wrongPool = Array.from(ALPHABET).filter((ch) => ch !== missingLetter);
  const distractors = shuffle(wrongPool).slice(0, 2);

  return {
    displayChars,
    missingLetter,
    letterOptions: shuffle([missingLetter, ...distractors]),
  };
}

function buildOptionsForTarget(
  target: PlacementVocabOption,
  unitPool: PlacementVocabOption[],
  levelPool: PlacementVocabOption[]
): PlacementVocabOption[] {
  const distractors: PlacementVocabOption[] = [];
  const usedIds = new Set<string>([target.id]);
  const usedNames = new Set<string>([target.name.toLowerCase()]);

  // Prefer distractors from the SAME unit
  for (const cand of shuffle(unitPool)) {
    if (distractors.length >= 3) break;
    if (usedIds.has(cand.id) || usedNames.has(cand.name.toLowerCase())) continue;
    usedIds.add(cand.id);
    usedNames.add(cand.name.toLowerCase());
    distractors.push(cand);
  }

  // Fallback to same level pool only if unit has fewer than 4 eligible items
  if (distractors.length < 3) {
    for (const cand of shuffle(levelPool)) {
      if (distractors.length >= 3) break;
      if (usedIds.has(cand.id) || usedNames.has(cand.name.toLowerCase())) continue;
      usedIds.add(cand.id);
      usedNames.add(cand.name.toLowerCase());
      distractors.push(cand);
    }
  }

  return shuffle([target, ...distractors]);
}

function generateSingleLevel(
  level: 1 | 2,
  previousSignature?: string | null,
  attemptSeed = 0
): PlacementQuestion[] {
  const units = loadLevelUnits(level);
  const levelPool = units.flatMap((u) => u.eligibleItems);

  // Try up to 3 shuffles so consecutive attempts don't produce identical sequences
  let bestQuestions: PlacementQuestion[] = [];
  for (let tryIdx = 0; tryIdx < 3; tryIdx++) {
    const typePlan = buildRotatedTypePlan(units.length, attemptSeed + tryIdx);
    const orderedUnits = shuffle(units);
    const questions: PlacementQuestion[] = [];

    orderedUnits.forEach((unit, idx) => {
      if (unit.eligibleItems.length === 0) return;

      const qType = typePlan[idx] ?? 'listen';
      // For spelling, prefer items with at least 3 alphabetic characters
      const spellingEligible =
        qType === 'spelling'
          ? unit.eligibleItems.filter((it) => it.name.replace(/[^a-zA-Z]/g, '').length >= 3)
          : unit.eligibleItems;
      const pickFrom = spellingEligible.length > 0 ? spellingEligible : unit.eligibleItems;
      const target = pickFrom[Math.floor(Math.random() * pickFrom.length)];
      if (!target) return;

      const base: PlacementQuestion = {
        questionId: `l${level}_${unit.unitId}_${target.id}_${qType}`,
        level,
        unitId: unit.unitId,
        unitName: unit.unitName,
        collectionId: unit.collectionId,
        collectionName: unit.collectionName,
        type: qType,
        target,
        options: [],
        correctAnswer: qType === 'spelling' ? '' : target.id,
      };

      if (qType === 'spelling') {
        const sp = buildSpellingFields(target.name);
        base.displayChars = sp.displayChars;
        base.missingLetter = sp.missingLetter;
        base.letterOptions = sp.letterOptions;
        base.correctAnswer = sp.missingLetter;
      } else {
        base.options = buildOptionsForTarget(target, unit.eligibleItems, levelPool);
        base.correctAnswer = target.id;
      }

      questions.push(base);
    });

    bestQuestions = questions;
    const sig = questions.map((q) => q.questionId).join('|');
    if (!previousSignature || !previousSignature.includes(sig)) {
      break;
    }
  }

  return bestQuestions;
}

export function generateLevel1PlacementQuestions(
  previousSignature?: string | null,
  attemptNumber = 0
): PlacementQuestion[] {
  return generateSingleLevel(1, previousSignature, attemptNumber);
}

export function generateLevel2PlacementQuestions(
  previousSignature?: string | null,
  attemptNumber = 0
): PlacementQuestion[] {
  return generateSingleLevel(2, previousSignature, attemptNumber + 1);
}

export function computeQuestionTypeBreakdown(
  answers: PlacementAnswerRecord[]
): PlacementTypeBreakdown {
  const breakdown: PlacementTypeBreakdown = {
    listen: { correct: 0, total: 0 },
    word: { correct: 0, total: 0 },
    spelling: { correct: 0, total: 0 },
  };
  for (const a of answers) {
    breakdown[a.questionType].total += 1;
    if (a.isCorrect) breakdown[a.questionType].correct += 1;
  }
  return breakdown;
}

export function getLevel1Interpretation(score: number): string {
  if (score >= LEVEL1_PASS_THRESHOLD) return 'Strong Level 1 vocabulary';
  if (score >= 11) return 'Progressing in Level 1 vocabulary';
  return 'Developing Level 1 vocabulary';
}

export function getLevel2Interpretation(score: number): string {
  if (score >= LEVEL2_STRONG_THRESHOLD) return 'Strong Level 2 vocabulary';
  if (score >= LEVEL2_DEVELOPING_THRESHOLD) return 'Developing Level 2 vocabulary';
  return 'Continue practising Level 1 and foundational vocabulary';
}

export function determinePlacementOutcome(
  level1Score: number,
  level2Score: number | null
): { recommendedLevel: 1 | 2; resultTier: PlacementResultTier } {
  if (level2Score === null) {
    return { recommendedLevel: 1, resultTier: 'level1' };
  }
  if (level2Score >= LEVEL2_STRONG_THRESHOLD) {
    // Level 3 is not yet available — never assign to unavailable level
    return { recommendedLevel: 2, resultTier: 'strong_level2' };
  }
  if (level2Score >= LEVEL2_DEVELOPING_THRESHOLD) {
    return { recommendedLevel: 2, resultTier: 'level2' };
  }
  return { recommendedLevel: 1, resultTier: 'level1' };
}
