import { PracticeProblem } from '../types';
import { PRACTICE_M0_M2 } from './m0_m2';
import { PRACTICE_M3_M5 } from './m3_m5';
import { PRACTICE_M6_M8 } from './m6_m8';
import { PRACTICE_M9_M12 } from './m9_m12';
import { PRACTICE_P1_P3 } from './p1_p3';
import { PRACTICE_ADVANCED_M10_P3 } from './advancedM10P3';
import { ENRICHMENTS_M1_M8, PracticeEnrichment } from './enrichmentsM1M8';
import { ENRICHMENTS_M9_P3 } from './enrichmentsM9P3';

const ALL_ENRICHMENTS: Record<string, PracticeEnrichment> = {
  ...ENRICHMENTS_M1_M8,
  ...ENRICHMENTS_M9_P3,
};

function applyEnrichment(prob: PracticeProblem): PracticeProblem {
  const extra = ALL_ENRICHMENTS[prob.id];
  if (!extra) return prob;
  return {
    ...prob,
    hints: extra.extraHints ? [...prob.hints, ...extra.extraHints] : prob.hints,
    testCases: extra.extraTests ? [...prob.testCases, ...extra.extraTests] : prob.testCases,
  };
}

export const ALL_PRACTICE_PROBLEMS: PracticeProblem[] = [
  ...PRACTICE_M0_M2,
  ...PRACTICE_M3_M5,
  ...PRACTICE_M6_M8,
  ...PRACTICE_M9_M12,
  ...PRACTICE_P1_P3,
  ...PRACTICE_ADVANCED_M10_P3,
].map(applyEnrichment);

export const PRACTICE_BY_MODULE: Record<string, PracticeProblem[]> = ALL_PRACTICE_PROBLEMS.reduce(
  (acc, prob) => {
    if (!acc[prob.moduleId]) acc[prob.moduleId] = [];
    acc[prob.moduleId].push(prob);
    return acc;
  },
  {} as Record<string, PracticeProblem[]>
);

for (const list of Object.values(PRACTICE_BY_MODULE)) {
  list.sort((a, b) => a.order - b.order);
}

export function getProblemsForModule(moduleId: string): PracticeProblem[] {
  return PRACTICE_BY_MODULE[moduleId] ?? [];
}

export function getPracticeProblemById(id: string): PracticeProblem | undefined {
  return ALL_PRACTICE_PROBLEMS.find((p) => p.id === id);
}
