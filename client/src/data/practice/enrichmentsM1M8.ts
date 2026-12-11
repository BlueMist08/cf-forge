import { TestCase } from '../types';

export interface PracticeEnrichment {
  extraHints?: string[];
  extraTests?: TestCase[];
}

export const ENRICHMENTS_M1_M8: Record<string, PracticeEnrichment> = {
  // ==================== MODULE 1 ====================
  'p-m1-02': {
    extraTests: [
      {
        id: 'h1',
        name: 'Single & large negative even/odd',
        input: '5\n0 -1000000 999999 -1 8\n',
        expectedOutput: '3 2',
        hidden: true,
      },
    ],
  },
  'p-m1-05': {
    extraTests: [
      {
        id: 'h1',
        name: 'n=5 staircase',
        input: '5\n',
        expectedOutput: '    *\n   **\n  ***\n ****\n*****',
        hidden: true,
      },
    ],
  },
  'p-m1-06': {
    extraHints: [
      'Loop `r` from `0` to `n - 1` and `c` from `0` to `n - 1`; print `#` on any boundary index, `.` otherwise, and `\\n` at the end of each row.',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'n=5 hollow frame',
        input: '5\n',
        expectedOutput: '#####\n#...#\n#...#\n#...#\n#####',
        hidden: true,
      },
    ],
  },
  'p-m1-10': {
    extraTests: [
      {
        id: 'h1',
        name: 'Single sensor & 10^9 boundary',
        input: '5\n1000000000 42 1000000000 42 777777777\n',
        expectedOutput: '777777777',
        hidden: true,
      },
    ],
  },

  // ==================== MODULE 2 ====================
  'p-m2-04': {
    extraTests: [
      {
        id: 'h1',
        name: 'Single-value range & 64-bit bounds',
        input: '4 1000000000000 1000000000000\n-5000000000000 1000000000000 999999999999 5000000000000\n',
        expectedOutput: '1000000000000 1000000000000 1000000000000 1000000000000',
        hidden: true,
      },
    ],
  },
  'p-m2-07': {
    extraTests: [
      {
        id: 'h1',
        name: 'Modulo boundary n=999999',
        input: '999999\n',
        expectedOutput: '170183',
        hidden: true,
      },
    ],
  },
  'p-m2-08': {
    extraTests: [
      {
        id: 'h1',
        name: 'Large long long AP sum (10^6 terms)',
        input: '1000000 1000000 1000000\n',
        expectedOutput: '500000500000000000',
        hidden: true,
      },
    ],
  },

  // ==================== MODULE 3 ====================
  'p-m3-02': {
    extraTests: [
      {
        id: 'h1',
        name: 'k multiple of n & n=1',
        input: '4 8\n5 -2 9 1\n',
        expectedOutput: '5 -2 9 1',
        hidden: true,
      },
    ],
  },
  'p-m3-03': {
    extraTests: [
      {
        id: 'h1',
        name: 'No zeros & negative non-zeros',
        input: '5\n0 -4 0 7 -9\n',
        expectedOutput: '-4 7 -9 0 0',
        hidden: true,
      },
    ],
  },
  'p-m3-04': {
    extraTests: [
      {
        id: 'h1',
        name: 'Mixed uppercase words',
        input: '4\nCP forGE AlGoRITHM a\n',
        expectedOutput: 'Cp Forge Algorithm A',
        hidden: true,
      },
    ],
  },
  'p-m3-05': {
    extraTests: [
      {
        id: 'h1',
        name: 'No vowels edge case',
        input: 'rhythmXYZ\n',
        expectedOutput: '0 9',
        hidden: true,
      },
    ],
  },
  'p-m3-06': {
    extraTests: [
      {
        id: 'h1',
        name: 'Single character & even length',
        input: 'AbBa\n',
        expectedOutput: 'YES',
        hidden: true,
      },
    ],
  },
  'p-m3-08': {
    extraTests: [
      {
        id: 'h1',
        name: 'Large 64-bit row sum & tie',
        input: '3 2\n1000000000 1000000000\n999999999 1000000000\n1000000000 1000000000\n',
        expectedOutput: '1 2000000000',
        hidden: true,
      },
    ],
  },
  'p-m3-09': {
    extraTests: [
      {
        id: 'h1',
        name: 'Single-element & negative range queries',
        input: '4 3\n-10 20 -30 40\n1 1\n3 3\n1 4\n',
        expectedOutput: '-10\n-30\n20',
        hidden: true,
      },
    ],
  },

  // ==================== MODULE 4 ====================
  'p-m4-01': {
    extraTests: [
      {
        id: 'h1',
        name: 'Extreme 10^9 & negative duplicates',
        input: '6\n-1000000000 1000000000 0 -1000000000 0 5\n',
        expectedOutput: '4',
        hidden: true,
      },
    ],
  },
  'p-m4-02': {
    extraTests: [
      {
        id: 'h1',
        name: 'Tie counts in reverse input order',
        input: '5\nzoo ant zoo ant mid\n',
        expectedOutput: 'ant 2\nmid 1\nzoo 2',
        hidden: true,
      },
    ],
  },
  'p-m4-03': {
    extraTests: [
      {
        id: 'h1',
        name: '64-bit sum & k = n',
        input: '3 3\n1000000000 1000000000 1000000000\n',
        expectedOutput: '3000000000',
        hidden: true,
      },
    ],
  },
  'p-m4-04': {
    extraTests: [
      {
        id: 'h1',
        name: 'All ties + negative scores',
        input: '4\nCharlie -10\nAlice -10\nBob 0\nDan -10\n',
        expectedOutput: 'Bob\nAlice\nCharlie\nDan',
        hidden: true,
      },
    ],
  },
  'p-m4-05': {
    extraTests: [
      {
        id: 'h1',
        name: 'All duplicates & negative numbers',
        input: '3 3\n-5 0 10\n-5 -5 10\n',
        expectedOutput: '-5 -5 -5 0 10 10',
        hidden: true,
      },
    ],
  },
  'p-m4-06': {
    extraHints: [
      'Remember `unique()` ONLY compresses consecutive duplicates, so `sort()` MUST come BEFORE `unique()`—and `a.erase(unique(...), a.end())` actually shrinks the vector!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Reverse sorted with 10^9 values',
        input: '6\n1000000000 -1000000000 5 1000000000 0 -1000000000\n',
        expectedOutput: '-1000000000 0 5 1000000000',
        hidden: true,
      },
    ],
  },
  'p-m4-07': {
    extraTests: [
      {
        id: 'h1',
        name: 'All unique negative values tie-break',
        input: '4\n1000000000 -1000000000 0 42\n',
        expectedOutput: '-1000000000',
        hidden: true,
      },
    ],
  },
  'p-m4-08': {
    extraTests: [
      {
        id: 'h1',
        name: 'k=1 max & k=n min with negatives',
        input: '4 4\n-1000000000 5 1000000000 -2\n',
        expectedOutput: '-1000000000',
        hidden: true,
      },
    ],
  },
  'p-m4-09': {
    extraTests: [
      {
        id: 'h1',
        name: 'Duplicates & negatives overlap',
        input: '4 5\n-1000000000 0 0 -1000000000\n0 1000000000 -1000000000 0 5\n',
        expectedOutput: '-1000000000 0',
        hidden: true,
      },
    ],
  },
  'p-m4-10': {
    extraTests: [
      {
        id: 'h1',
        name: 'Zero pairs & 10^9 negative complement',
        input: '4 0\n-1000000000 1000000000 0 1000000000\n',
        expectedOutput: '2',
        hidden: true,
      },
    ],
  },

  // ==================== MODULE 5 ====================
  'p-m5-04': {
    extraTests: [
      {
        id: 'h1',
        name: 'Single element & identical large values',
        input: '3\n999999937 999999937 999999937\n',
        expectedOutput: '999999937',
        hidden: true,
      },
    ],
  },
  'p-m5-05': {
    extraTests: [
      {
        id: 'h1',
        name: 'Equal numbers & dividing one another',
        input: '1000000000 500000000\n',
        expectedOutput: '1000000000',
        hidden: true,
      },
    ],
  },

  // ==================== MODULE 6 ====================
  'p-m6-01': {
    extraTests: [
      {
        id: 'h1',
        name: '64-bit budget & all affordable',
        input: '4 4000000000\n1000000000 1000000000 1000000000 1000000000\n',
        expectedOutput: '4',
        hidden: true,
      },
    ],
  },
  'p-m6-02': {
    extraTests: [
      {
        id: 'h1',
        name: 'Long enclosing meeting trap',
        input: '4\n1 100\n2 4\n4 7\n7 10\n',
        expectedOutput: '3',
        hidden: true,
      },
    ],
  },
  'p-m6-03': {
    extraTests: [
      {
        id: 'h1',
        name: 'Duplicate half-values & 64-bit sum',
        input: '4 2000000000\n1000000000 5 1000000000 -5\n',
        expectedOutput: 'YES',
        hidden: true,
      },
    ],
  },
  'p-m6-04': {
    extraTests: [
      {
        id: 'h1',
        name: 'Decreasing heights & zero height',
        input: '5\n10 0 8 0 1\n',
        expectedOutput: '16',
        hidden: true,
      },
    ],
  },
  'p-m6-05': {
    extraTests: [
      {
        id: 'h1',
        name: 'Single person & 64-bit limit',
        input: '5 1000000000\n500000000 500000000 1000000000 400000000 600000000\n',
        expectedOutput: '3',
        hidden: true,
      },
    ],
  },
  'p-m6-06': {
    extraTests: [
      {
        id: 'h1',
        name: 'Exact matches & impossible tasks',
        input: '4 3\n10 20 30 40\n5 25 10\n',
        expectedOutput: '2',
        hidden: true,
      },
    ],
  },
  'p-m6-07': {
    extraTests: [
      {
        id: 'h1',
        name: '64-bit overflow window & k=n',
        input: '3 3\n1000000000 1000000000 1000000000\n',
        expectedOutput: '3000000000',
        hidden: true,
      },
    ],
  },
  'p-m6-08': {
    extraTests: [
      {
        id: 'h1',
        name: 'Zeros + big tail window',
        input: '6 10000000000\n0 0 1000000000 0 1000000000 0\n',
        expectedOutput: '6',
        hidden: true,
      },
    ],
  },
  'p-m6-09': {
    extraTests: [
      {
        id: 'h1',
        name: 'All sequential non-overlapping',
        input: '3\n10 30 50\n20 40 60\n',
        expectedOutput: '1',
        hidden: true,
      },
    ],
  },
  'p-m6-10': {
    extraTests: [
      {
        id: 'h1',
        name: 'Single coin & 64-bit values',
        input: '4\n1000000000 1000000000 1000000000 3000000000\n',
        expectedOutput: '2',
        hidden: true,
      },
    ],
  },

  // ==================== MODULE 7 ====================
  'p-m7-01': {
    extraTests: [
      {
        id: 'h1',
        name: 'Single element array hit & miss',
        input: '1 3\n-5\n-6\n-5\n0\n',
        expectedOutput: '-1\n0\n-1',
        hidden: true,
      },
    ],
  },
  'p-m7-02': {
    extraTests: [
      {
        id: 'h1',
        name: 'All elements equal target',
        input: '5 4\n4 4 4 4 4\n',
        expectedOutput: '0 4',
        hidden: true,
      },
    ],
  },
  'p-m7-03': {
    extraTests: [
      {
        id: 'h1',
        name: 'Negatives & none <= X',
        input: '4 3\n-10 -5 -5 0\n-11\n-5\n0\n',
        expectedOutput: '0\n3\n4',
        hidden: true,
      },
    ],
  },
  'p-m7-04': {
    extraTests: [
      {
        id: 'h1',
        name: 'Minimum length 3 & negative values',
        input: '3\n-100 50 -20\n',
        expectedOutput: '1',
        hidden: true,
      },
    ],
  },
  'p-m7-05': {
    extraTests: [
      {
        id: 'h1',
        name: 'Unrotated sorted array & pivot edge',
        input: '5 1\n1 3 5 7 9\n',
        expectedOutput: '0',
        hidden: true,
      },
    ],
  },
  'p-m7-06': {
    extraTests: [
      {
        id: 'h1',
        name: 'Huge files & speed=1',
        input: '2 1000000000\n1000000000 1000000000\n',
        expectedOutput: '2',
        hidden: true,
      },
    ],
  },
  'p-m7-07': {
    extraTests: [
      {
        id: 'h1',
        name: 'Single day & skewed weights',
        input: '4 1\n10 20 30 40\n',
        expectedOutput: '100',
        hidden: true,
      },
    ],
  },
  'p-m7-08': {
    extraTests: [
      {
        id: 'h1',
        name: 'Duplicate coordinates & n=c',
        input: '3 3\n0 1000000000 500000000\n',
        expectedOutput: '500000000',
        hidden: true,
      },
    ],
  },
  'p-m7-09': {
    extraTests: [
      {
        id: 'h1',
        name: '64-bit k boundary (999999999 < 10^9 so L=2)',
        input: '3 1000000000\n1000000000 1000000000 1000000000\n',
        expectedOutput: '2',
        hidden: true,
      },
    ],
  },

  // ==================== MODULE 8 ====================
  'p-m8-01': {
    extraTests: [
      {
        id: 'h1',
        name: '10^18 power of ten',
        input: '999999999999999999\n',
        expectedOutput: '162',
        hidden: true,
      },
    ],
  },
  'p-m8-02': {
    extraTests: [
      {
        id: 'h1',
        name: 'Single element & drop at end',
        input: '5\n1 2 3 4 3\n',
        expectedOutput: 'NO',
        hidden: true,
      },
    ],
  },
  'p-m8-03': {
    extraTests: [
      {
        id: 'h1',
        name: 'n=1 & n=2 base check',
        input: '2\n',
        expectedOutput: '2',
        hidden: true,
      },
    ],
  },
  'p-m8-04': {
    extraTests: [
      {
        id: 'h1',
        name: 'Impossible target & all zeros',
        input: '3 0\n0 0 0\n',
        expectedOutput: '7',
        hidden: true,
      },
    ],
  },
  'p-m8-05': {
    extraTests: [
      {
        id: 'h1',
        name: 'n=2 all valid strings',
        input: '2\n',
        expectedOutput: '00\n01\n10',
        hidden: true,
      },
    ],
  },
  'p-m8-06': {
    extraTests: [
      {
        id: 'h1',
        name: 'Single row open path',
        input: '1 4\n....\n',
        expectedOutput: '1',
        hidden: true,
      },
    ],
  },
  'p-m8-07': {
    extraTests: [
      {
        id: 'h1',
        name: 'n=1 base case',
        input: '1\n',
        expectedOutput: '1',
        hidden: true,
      },
    ],
  },
  'p-m8-08': {
    extraTests: [
      {
        id: 'h1',
        name: 'n=1 single pair',
        input: '1\n',
        expectedOutput: '()',
        hidden: true,
      },
    ],
  },
  'p-m8-09': {
    extraHints: [
      'Always unmark `vis[r][c] = false;` AFTER exploring all 4 directions (or returning out of bounds BEFORE setting `vis[r][c] = true`), otherwise you permanently block other valid paths!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: '1x1 open start==end',
        input: '1\n1\n',
        expectedOutput: '1',
        hidden: true,
      },
    ],
  },
};
