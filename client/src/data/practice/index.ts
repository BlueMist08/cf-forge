import { PracticeProblem } from '../types';
import { PRACTICE_M0_M2 } from './m0_m2';
import { PRACTICE_M3_M5 } from './m3_m5';
import { PRACTICE_M6_M8 } from './m6_m8';
import { PRACTICE_M9_M12 } from './m9_m12';
import { PRACTICE_P1_P3 } from './p1_p3';

export const ALL_PRACTICE_PROBLEMS: PracticeProblem[] = [
  ...PRACTICE_M0_M2,
  ...PRACTICE_M3_M5,
  ...PRACTICE_M6_M8,
  ...PRACTICE_M9_M12,
  ...PRACTICE_P1_P3,
];

export const PRACTICE_BY_MODULE: Record<string, PracticeProblem[]> = ALL_PRACTICE_PROBLEMS.reduce(
  (acc, prob) => {
    if (!acc[prob.moduleId]) acc[prob.moduleId] = [];
    acc[prob.moduleId].push(prob);
    return acc;
  },
  {} as Record<string, PracticeProblem[]>
);

export function getProblemsForModule(moduleId: string): PracticeProblem[] {
  return PRACTICE_BY_MODULE[moduleId] ?? [];
}

export function getPracticeProblemById(id: string): PracticeProblem | undefined {
  return ALL_PRACTICE_PROBLEMS.find((p) => p.id === id);
}
