import { ALL_MODULES } from './curriculum';

/**
 * Spoiler-free Codeforces Problem IDs grouped by module.
 * Contains ONLY problem IDs (no hints, no tags, no algorithm spoilers).
 */
export const MODULE_CF_IDS: Record<string, string[]> = {
  'm0-cpp-zero': [
    '4A', '50A', '486A', '617A', '479A', '546A', '581A',
    '723A', '996A', '466A', '959A', '1154A', '630A', '599A',
  ],
  'm1-loops-patterns': [
    '231A', '266A', '266B', '467A', '271A', '144A', '148A', '136A',
    '344A', '677A', '155A', '734A', '750A', '791A', '977A', '1030A',
    '110A', '116A', '1335A', '1409A',
  ],
  'm2-functions-complexity': [
    '1A', '1328A', '1352A', '1374A', '1399A', '1472A', '1512A',
    '1520A', '1669A', '1742A', '1791A', '1807A', '1829A', '1878C',
  ],
  'm3-arrays-strings': [
    '71A', '112A', '158A', '236A', '281A', '282A', '59A', '41A', '118A',
    '520A', '263A', '339A', '443A', '785A', '131A', '363B', '433B',
    '1367A', '1703B',
  ],
  'm4-stl-powerup': [
    '4C', '22A', '43A', '141A', '149A', '208A', '451A', '469A',
    '490A', '705A', '732A', '1343B', '1353B', '1360B', '1399B',
  ],
  'm5-math-number-theory': [
    '25A', '69A', '122A', '200B', '230B', '268A', '318A', '472A',
    '584A', '742A', '1353A', '1370A', '1475A', '1542A', '1850C', '1915C',
  ],
  'm6-greedy-twopointers': [
    '58A', '160A', '279B', '381A', '456A', '489B', '514A', '580A',
    '1343A', '1343C', '1363A', '1374B', '1462A', '1538A', '1692E', '1850D',
  ],
  'm7-binary-search': [
    '474B', '492B', '706B', '1138A', '1201C', '1352C', '1476A', '1538C',
    '1613C', '1669F', '1676E', '1742E', '1850E', '1873E', '1915E',
  ],
  'm8-recursion-backtracking': [
    '158B', '276B', '327A', '451B', '535B', '550B', '962A', '1097B',
    '1324C', '1490C', '1555C', '1722D',
  ],
  'm9-stacks-heaps': [
    '158C', '343B', '476B', '5C', '797C', '911C', '1133C',
    '1213C', '1374C', '1420B', '1506D', '1520D', '1791E', '1800C1',
  ],
  'm10-trees-tries': [
    '115A', '522A', '580C', '706D', '839C', '893C',
    '913B', '1037D', '1143C', '1336A', '1593E', '1676G',
  ],
  'm11-graphs': [
    '20C', '217A', '277A', '445A', '500A', '510B', '520B',
    '540C', '707B', '977E', '1020B', '1167C', '1365D', '1559D1',
  ],
  'm12-dp': [
    '189A', '313B', '368B', '455A', '474D', '489C', '545C', '550A',
    '550C', '580B', '698A', '706C', '1195C', '1350B', '1526C1', '1538F',
  ],
  'p1-pointers-memory': ['34B', '432A', '492A', '703A', '734B', '758A'],
  'p2-oops': ['230A', '339B', '460A', '519B', '707A', '1352B'],
  'p3-linked-lists': ['427A', '469B', '579A', '732B', '1367B', '1472B'],
};

export function cfIdToUrl(id: string): string {
  const m = id.match(/^(\d+)([A-Z]\d?)$/);
  if (!m) return 'https://codeforces.com/problemset';
  return `https://codeforces.com/problemset/problem/${m[1]}/${m[2]}`;
}

export function getModuleCfIds(moduleId: string): string[] {
  return MODULE_CF_IDS[moduleId] ?? [];
}

export function getCumulativeCfIds(moduleId: string): string[] {
  const target = ALL_MODULES.find((m) => m.id === moduleId);
  if (!target) return getModuleCfIds(moduleId);

  const seen = new Set<string>();
  const ordered: string[] = [];

  if (target.track === 'cp') {
    for (const m of ALL_MODULES) {
      if (m.track === 'cp' && m.order <= target.order) {
        for (const id of getModuleCfIds(m.id)) {
          if (!seen.has(id)) {
            seen.add(id);
            ordered.push(id);
          }
        }
      }
    }
  } else {
    // Placement DSA track includes foundational CP modules (0..4) + up to this DSA track
    for (const m of ALL_MODULES) {
      if ((m.track === 'cp' && m.order <= 4) || (m.track === 'dsa' && m.order <= target.order)) {
        for (const id of getModuleCfIds(m.id)) {
          if (!seen.has(id)) {
            seen.add(id);
            ordered.push(id);
          }
        }
      }
    }
  }
  return ordered;
}

export function getAllUniqueCfIds(): string[] {
  const seen = new Set<string>();
  for (const ids of Object.values(MODULE_CF_IDS)) {
    for (const id of ids) seen.add(id);
  }
  return Array.from(seen);
}
