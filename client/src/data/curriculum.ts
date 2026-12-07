import { MODULES_PHASE_1 } from './modulesPhase1';
import { MODULES_PHASE_2 } from './modulesPhase2';
import { ModuleDefinition, ThinkingProblem } from './types';

export const ALL_MODULES: ModuleDefinition[] = [...MODULES_PHASE_1, ...MODULES_PHASE_2];

export const CP_MODULES = ALL_MODULES.filter((m) => m.track === 'cp');
export const DSA_MODULES = ALL_MODULES.filter((m) => m.track === 'dsa');

export function getModuleById(id: string): ModuleDefinition | undefined {
  return ALL_MODULES.find((m) => m.id === id);
}

export function getAllProblems(): ThinkingProblem[] {
  return ALL_MODULES.flatMap((m) => m.labs);
}

export function getProblemById(id: string): ThinkingProblem | undefined {
  return getAllProblems().find((p) => p.id === id);
}
