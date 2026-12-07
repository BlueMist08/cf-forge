import { MathRatingTierId, MathTierDefinition, PracticeProblem } from '../types';
import { MATH_TIERS_LOWER } from './mathTiersLower';
import { MATH_TIERS_UPPER } from './mathTiersUpper';
import { MATH_PRACTICE_LOWER } from './mathPracticeLower';
import { MATH_PRACTICE_UPPER } from './mathPracticeUpper';

export const MATH_TIERS: MathTierDefinition[] = [...MATH_TIERS_LOWER, ...MATH_TIERS_UPPER];

export const ALL_MATH_PROBLEMS: PracticeProblem[] = [
  ...MATH_PRACTICE_LOWER,
  ...MATH_PRACTICE_UPPER,
];

export const MATH_PROBLEMS_BY_TIER: Record<string, PracticeProblem[]> = ALL_MATH_PROBLEMS.reduce(
  (acc, prob) => {
    if (!acc[prob.moduleId]) acc[prob.moduleId] = [];
    acc[prob.moduleId].push(prob);
    return acc;
  },
  {} as Record<string, PracticeProblem[]>
);

export function getMathTierById(id: MathRatingTierId): MathTierDefinition | undefined {
  return MATH_TIERS.find((t) => t.id === id);
}

export function getMathProblemsForTier(tierId: MathRatingTierId): PracticeProblem[] {
  return MATH_PROBLEMS_BY_TIER[tierId] ?? [];
}

export function getMathProblemById(id: string): PracticeProblem | undefined {
  return ALL_MATH_PROBLEMS.find((p) => p.id === id);
}

export function getCumulativeMathCfIds(tierId: MathRatingTierId): string[] {
  const target = getMathTierById(tierId);
  if (!target) return [];
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const t of MATH_TIERS) {
    if (t.order <= target.order) {
      for (const cfId of t.cfProblemIds) {
        if (!seen.has(cfId)) {
          seen.add(cfId);
          ordered.push(cfId);
        }
      }
    }
  }
  return ordered;
}

export function getAllUniqueMathCfIds(): string[] {
  const seen = new Set<string>();
  for (const t of MATH_TIERS) {
    for (const cfId of t.cfProblemIds) seen.add(cfId);
  }
  return Array.from(seen);
}
