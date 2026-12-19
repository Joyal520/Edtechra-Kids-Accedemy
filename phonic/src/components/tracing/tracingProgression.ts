/**
 * Pure progression helpers enforcing strict sequential letter & case tracing:
 * Capital X -> Small x -> Capital Next -> Small Next across all 26 letters.
 */

export function isTracingLetterUnlocked(
  order: readonly string[],
  index: number,
  isLetterDone: (id: string) => boolean
): boolean {
  if (index <= 0) return true;
  if (index >= order.length) return false;
  return isLetterDone(order[index]) || isLetterDone(order[index - 1]);
}

export function canSelectTracingCase(caseIdx: number, upperCompleted: boolean): boolean {
  if (caseIdx <= 0) return true;
  return upperCompleted;
}

export function canAdvanceFromTracingLetter(
  upperCompleted: boolean,
  lowerCompleted: boolean,
  alreadyCompleted = false
): boolean {
  return alreadyCompleted || (upperCompleted && lowerCompleted);
}

export function getResumeTracingIndex(
  order: readonly string[],
  isLetterDone: (id: string) => boolean
): number {
  const idx = order.findIndex((id) => !isLetterDone(id));
  return idx >= 0 ? idx : 0;
}
