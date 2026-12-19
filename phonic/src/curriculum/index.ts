import stage1Raw from './stage-1.json';
import stage2Raw from './stage-2.json';
import stage3Raw from './stage-3.json';
import stage4Raw from './stage-4.json';
import stage5Raw from './stage-5.json';
import stage6Raw from './stage-6.json';
import trickyWordsRaw from './tricky-words.json';
import finalAssessmentRaw from './final-assessment.json';
import type {
  FinalAssessmentData,
  StageAssessmentData,
  StageId,
  StageTheme,
  TrickyWordsByStage,
  UnitData,
} from './types';

export interface StageBundle {
  theme: StageTheme;
  units: UnitData[];
  assessment: StageAssessmentData;
}

export const STAGES: StageBundle[] = [
  stage1Raw as unknown as StageBundle,
  stage2Raw as unknown as StageBundle,
  stage3Raw as unknown as StageBundle,
  stage4Raw as unknown as StageBundle,
  stage5Raw as unknown as StageBundle,
  stage6Raw as unknown as StageBundle,
];

export const ALL_UNITS: UnitData[] = STAGES.flatMap((s) => s.units).sort(
  (a, b) => a.unitNumber - b.unitNumber
);

export const STAGE_ASSESSMENTS: Record<StageId, StageAssessmentData> = {
  1: STAGES[0].assessment,
  2: STAGES[1].assessment,
  3: STAGES[2].assessment,
  4: STAGES[3].assessment,
  5: STAGES[4].assessment,
  6: STAGES[5].assessment,
};

export const TRICKY_WORDS: TrickyWordsByStage = trickyWordsRaw as TrickyWordsByStage;
export const FINAL_ASSESSMENT: FinalAssessmentData = finalAssessmentRaw as FinalAssessmentData;

export function getStageBundle(stageId: StageId): StageBundle {
  return STAGES.find((s) => s.theme.id === stageId) ?? STAGES[0];
}

export function getUnitByNumber(unitNumber: number): UnitData {
  return ALL_UNITS.find((u) => u.unitNumber === unitNumber) ?? ALL_UNITS[0];
}

export function getStageUnits(stageId: StageId): UnitData[] {
  return getStageBundle(stageId).units;
}

export function getAllStageTrickyWords(stageId: StageId): string[] {
  return TRICKY_WORDS[`STAGE ${stageId}`] ?? [];
}

/**
 * Returns every single-letter / digraph / vowel-team grapheme explicitly introduced
 * up to and including `unitNumber` so distractors never leak untaught phonics code.
 */
export function getTaughtGraphemesUpToUnit(unitNumber: number): string[] {
  const seen = new Set<string>();
  const addClean = (raw: string) => {
    const clean = raw.trim().toLowerCase();
    if (/^[a-z]{1,4}(-[a-z])?$/.test(clean)) {
      seen.add(clean);
    }
  };

  for (const unit of ALL_UNITS) {
    if (unit.unitNumber > unitNumber) break;
    if (unit.unitNumber === 1) continue; // Stage 1 is auditory listening only
    for (const card of unit.meetCards) {
      addClean(card.grapheme);
    }
    // Unit 6 explicitly includes floss double consonants ff, ll, ss in its title & blend words
    if (unit.unitNumber === 6) {
      seen.add('ff');
      seen.add('ll');
      seen.add('ss');
    }
  }

  return Array.from(seen);
}
