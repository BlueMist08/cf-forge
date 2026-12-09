import { MODULES_PHASE_1 } from './modulesPhase1';
import { MODULES_PHASE_2 } from './modulesPhase2';
import { M5_M8_SUPPLEMENTS } from './deepLessons/m5_m8';
import { M9_M12_SUPPLEMENTS } from './deepLessons/m9_m12';
import { P1_P3_SUPPLEMENTS } from './deepLessons/p1_p3';
import { ModuleDefinition, ThinkingProblem } from './types';

const ALL_SUPPLEMENTS = {
  ...M5_M8_SUPPLEMENTS,
  ...M9_M12_SUPPLEMENTS,
  ...P1_P3_SUPPLEMENTS,
};

function enrichModule(m: ModuleDefinition): ModuleDefinition {
  const sup = ALL_SUPPLEMENTS[m.id];
  if (!sup) return m;
  return {
    ...m,
    prerequisites: [...(m.prerequisites ?? []), ...(sup.extraPrerequisites ?? [])],
    masteryMap: sup.masteryMap,
    mentalModels: [...m.mentalModels, ...sup.extraLessons],
    microChecks: [...m.microChecks, ...sup.extraChecks],
  };
}

export const ALL_MODULES: ModuleDefinition[] = [...MODULES_PHASE_1, ...MODULES_PHASE_2].map(
  enrichModule
);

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
