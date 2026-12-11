import { PracticeEnrichment } from './enrichmentsM1M8';

export const ENRICHMENTS_M9_P3: Record<string, PracticeEnrichment> = {
  // ==================== MODULE 9 ====================
  'p-m9-02': {
    extraHints: [
      'Watch out for chain cascades like `abba`: removing `bb` puts the two `a`s right next to each other, so a stack checks the NEW top automatically!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Single char & triple repeat',
        input: 'aaabccddd\n',
        expectedOutput: 'abd',
        hidden: true,
      },
    ],
  },
  'p-m9-03': {
    extraTests: [
      {
        id: 'h1',
        name: 'Duplicates & strict greater check',
        input: '5\n5 5 3 5 6\n',
        expectedOutput: '6 6 5 6 -1',
        hidden: true,
      },
    ],
  },
  'p-m9-04': {
    extraTests: [
      {
        id: 'h1',
        name: 'Negative operands & 64-bit multiplication',
        input: '5\n100000 100000 * -5 -\n',
        expectedOutput: '10000000005',
        hidden: true,
      },
    ],
  },
  'p-m9-05': {
    extraTests: [
      {
        id: 'h1',
        name: 'Zero bar split & 64-bit height',
        input: '5\n1000000000 1000000000 0 1000000000 1000000000\n',
        expectedOutput: '2000000000',
        hidden: true,
      },
    ],
  },
  'p-m9-06': {
    extraTests: [
      {
        id: 'h1',
        name: 'k=n & strictly decreasing negatives',
        input: '5 5\n-1 -2 -3 -4 -5\n',
        expectedOutput: '-1',
        hidden: true,
      },
    ],
  },
  'p-m9-07': {
    extraTests: [
      {
        id: 'h1',
        name: 'Equal large ropes (64-bit overflow check)',
        input: '4\n1000000000 1000000000 1000000000 1000000000\n',
        expectedOutput: '8000000000',
        hidden: true,
      },
    ],
  },
  'p-m9-08': {
    extraTests: [
      {
        id: 'h1',
        name: 'Last char unique',
        input: 'aabbccz\n',
        expectedOutput: 'z',
        hidden: true,
      },
    ],
  },
  'p-m9-09': {
    extraTests: [
      {
        id: 'h1',
        name: 'Negative sum & overlapping cancellations',
        input: '5 -2\n-2 1 -1 2 -2\n',
        expectedOutput: '4',
        hidden: true,
      },
    ],
  },
  'p-m9-10': {
    extraTests: [
      {
        id: 'h1',
        name: 'Reverse sorted with negatives',
        input: '4\n10 -5 0 -10\n',
        expectedOutput: '10 -5 0 -5',
        hidden: true,
      },
    ],
  },

  // ==================== MODULE 10 ====================
  'p-m10-01': {
    extraTests: [
      {
        id: 'h1',
        name: 'Star tree rooted at 1 (root has >1 child)',
        input: '5\n1 2\n1 3\n1 4\n1 5\n',
        expectedOutput: '4',
        hidden: true,
      },
    ],
  },
  'p-m10-02': {
    extraHints: [
      'Remember edge `(u, v)` is undirected, so ALWAYS skip `v == p` (the parent you came from) or DFS loops back and forth forever!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Single vertex tree',
        input: '1\n',
        expectedOutput: '0',
        hidden: true,
      },
    ],
  },
  'p-m10-03': {
    extraHints: [
      'Return `sub[u]` from your recursive DFS so the caller (`p`) can immediately accumulate `sub[p] += dfs(u, p)` bottom-up.',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Chain tree 1-4-2-3 (shuffled node IDs)',
        input: '4\n1 4\n4 2\n2 3\n',
        expectedOutput: '4 2 1 3',
        hidden: true,
      },
    ],
  },
  'p-m10-04': {
    extraHints: [
      'At the start of each level, capture `int sz = q.size();` FIRST—because pushing children inside the inner loop changes `q.size()`!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Single node level 0 only',
        input: '1\n',
        expectedOutput: '1',
        hidden: true,
      },
    ],
  },
  'p-m10-05': {
    extraTests: [
      {
        id: 'h1',
        name: 'Diameter not passing through root 1',
        input: '6\n1 2\n2 3\n3 4\n2 5\n5 6\n',
        expectedOutput: '4',
        hidden: true,
      },
    ],
  },
  'p-m10-06': {
    extraHints: [
      'Record output strictly AFTER finishing `inorder(L[u])` and BEFORE calling `inorder(R[u])`, skipping `u == 0`.',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Left-heavy 4-node tree',
        input: '4\n8 2 0\n4 3 4\n1 0 0\n6 0 0\n',
        expectedOutput: '1 4 6 8',
        hidden: true,
      },
    ],
  },
  'p-m10-07': {
    extraTests: [
      {
        id: 'h1',
        name: 'Strict BST rejects duplicate value + INT boundary',
        input: '3\n2147483647 2 0\n2147483647 0 0\n0 0 0\n',
        expectedOutput: 'NO',
        hidden: true,
      },
    ],
  },
  'p-m10-08': {
    extraTests: [
      {
        id: 'h1',
        name: 'k=1 smallest negative value',
        input: '3 1\n0 2 3\n-100 0 0\n100 0 0\n',
        expectedOutput: '-100',
        hidden: true,
      },
    ],
  },
  'p-m10-09': {
    extraTests: [
      {
        id: 'h1',
        name: 'Same node LCA(u, u) & root ancestor',
        input: '4 4 4\n1 2\n2 3\n3 4\n',
        expectedOutput: '4',
        hidden: true,
      },
    ],
  },
  'p-m10-10': {
    extraTests: [
      {
        id: 'h1',
        name: 'Duplicate words & whole-word prefix',
        input: '4 3\ncode\ncode\ncoder\ncoding\ncode\ncod\nz\n',
        expectedOutput: '3\n4\n0',
        hidden: true,
      },
    ],
  },

  // ==================== MODULE 11 ====================
  'p-m11-01': {
    extraHints: [
      'Notice the sum of all printed degrees always equals `2 * m` (Handshaking Lemma) — great sanity check for your trace!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Single vertex graph with 0 edges',
        input: '1 0\n',
        expectedOutput: '0',
        hidden: true,
      },
    ],
  },
  'p-m11-02': {
    extraHints: [
      'Be sure `vis[v] = true` happens when pushing `v` into the queue (not when popping), otherwise duplicate nodes blow up memory and time.',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Single connected component with cycle',
        input: '4 4\n1 2\n2 3\n3 4\n4 1\n',
        expectedOutput: '1',
        hidden: true,
      },
    ],
  },
  'p-m11-03': {
    extraTests: [
      {
        id: 'h1',
        name: 'n=1 trivial distance 0',
        input: '1 0\n',
        expectedOutput: '0',
        hidden: true,
      },
    ],
  },
  'p-m11-04': {
    extraHints: [
      'Bounds check `nr >= 0 && nc >= 0 && nr < R && nc < C` MUST come BEFORE reading `grid[nr][nc]` so you never go out-of-bounds!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Checkerboard diagonal lands (not 4-connected)',
        input: '3 3\n101\n010\n101\n',
        expectedOutput: '5',
        hidden: true,
      },
    ],
  },
  'p-m11-05': {
    extraTests: [
      {
        id: 'h1',
        name: 'Disconnected with odd cycle in 2nd component',
        input: '5 4\n1 2\n3 4\n4 5\n5 3\n',
        expectedOutput: 'NO',
        hidden: true,
      },
    ],
  },
  'p-m11-06': {
    extraHints: [
      'Loop over ALL vertices `1..n` to start BFS/DFS from each unvisited component, because a cycle might hide in a disconnected component!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Cycle hidden in second component',
        input: '6 5\n1 2\n2 3\n4 5\n5 6\n6 4\n',
        expectedOutput: 'YES',
        hidden: true,
      },
    ],
  },
  'p-m11-07': {
    extraTests: [
      {
        id: 'h1',
        name: 'Disconnected DAG with 0 edges',
        input: '4 0\n',
        expectedOutput: 'POSSIBLE',
        hidden: true,
      },
    ],
  },
  'p-m11-08': {
    extraTests: [
      {
        id: 'h1',
        name: '1-step adjacent S and E',
        input: '2 2\nSE\n##\n',
        expectedOutput: '1',
        hidden: true,
      },
    ],
  },
  'p-m11-09': {
    extraTests: [
      {
        id: 'h1',
        name: 'Multi-hop cheaper than direct edge + 10^9 weight',
        input: '4 4\n1 4 1000000000\n1 2 300000000\n2 3 300000000\n3 4 300000000\n',
        expectedOutput: '900000000',
        hidden: true,
      },
    ],
  },
  'p-m11-10': {
    extraTests: [
      {
        id: 'h1',
        name: 'Single city & 64-bit large weights',
        input: '3 3\n1 2 1000000000\n2 3 1000000000\n1 3 1000000000\n',
        expectedOutput: '2000000000',
        hidden: true,
      },
    ],
  },

  // ==================== MODULE 12 ====================
  'p-m12-01': {
    extraHints: [
      'Remember `if (n <= 1)` return `n` immediately before touching `dp[1]` so `n = 0` never writes out-of-bounds!',
    ],
  },
  'p-m12-02': {
    extraTests: [
      {
        id: 'h1',
        name: 'Skip middle + 64-bit values',
        input: '4\n1000000000 1 1 1000000000\n',
        expectedOutput: '2000000000',
        hidden: true,
      },
    ],
  },
  'p-m12-03': {
    extraTests: [
      {
        id: 'h1',
        name: 'S = 0 zero coins needed',
        input: '3 0\n2 5 10\n',
        expectedOutput: '0',
        hidden: true,
      },
    ],
  },
  'p-m12-04': {
    extraHints: [
      'Set `dp[0] = 1` as the empty-combination base case and reduce `+ MOD` (`% 1000000007`) after every update.',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Unreachable target S',
        input: '2 7\n2 4\n',
        expectedOutput: '0',
        hidden: true,
      },
    ],
  },
  'p-m12-05': {
    extraHints: [
      'Use `long long` for `dp[c]` because total value can exceed `2^31 - 1`, and guard `if (wt <= W)` naturally via the `c >= wt` loop condition.',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'W = 0 zero capacity',
        input: '3 0\n1 10\n2 20\n3 30\n',
        expectedOutput: '0',
        hidden: true,
      },
    ],
  },
  'p-m12-06': {
    extraTests: [
      {
        id: 'h1',
        name: 'Even sum yet impossible subset',
        input: '3\n2 2 6\n',
        expectedOutput: 'NO',
        hidden: true,
      },
    ],
  },
  'p-m12-07': {
    extraHints: [
      'Do NOT initialize top row/left col carelessly with `min(up, left)` when `r == 0` or `c == 0`; guard `if (r > 0)` and `if (c > 0)` separately!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: '1x4 single row with large values',
        input: '1 4\n1000000000 1000000000 1000000000 1000000000\n',
        expectedOutput: '4000000000',
        hidden: true,
      },
    ],
  },
  'p-m12-08': {
    extraTests: [
      {
        id: 'h1',
        name: 'Strictly decreasing with negatives',
        input: '5\n10 5 0 -5 -10\n',
        expectedOutput: '1',
        hidden: true,
      },
    ],
  },
  'p-m12-09': {
    extraTests: [
      {
        id: 'h1',
        name: 'Identical single-char & repeated letters',
        input: 'aaaa\naa\n',
        expectedOutput: '2',
        hidden: true,
      },
    ],
  },
  'p-m12-10': {
    extraTests: [
      {
        id: 'h1',
        name: 'Reverse strings & length mismatch',
        input: 'intention\nexecution\n',
        expectedOutput: '5',
        hidden: true,
      },
    ],
  },

  // ==================== TRACK P1: POINTERS ====================
  'p-p1-01': {
    extraTests: [
      {
        id: 'h1',
        name: 'Equal extreme ints',
        input: '-1000000000 -1000000000\n',
        expectedOutput: '-1000000000 -1000000000',
        hidden: true,
      },
    ],
  },
  'p-p1-02': {
    extraTests: [
      {
        id: 'h1',
        name: 'Single negative element',
        input: '1\n-1000000000\n',
        expectedOutput: '-1000000000',
        hidden: true,
      },
    ],
  },
  'p-p1-03': {
    extraHints: [
      'Notice the range `[l, r]` is 0-indexed and INCLUSIVE at both ends, so stop when `l >= r`!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Reverse full array',
        input: '4 0 3\n1 2 3 4\n',
        expectedOutput: '4 3 2 1',
        hidden: true,
      },
    ],
  },
  'p-p1-04': {
    extraTests: [
      {
        id: 'h1',
        name: 'All negative descending',
        input: '4\n-1 -50 -3 -100\n',
        expectedOutput: '-100 -1',
        hidden: true,
      },
    ],
  },
  'p-p1-05': {
    extraTests: [
      {
        id: 'h1',
        name: 'Mixed symbols & digits word',
        input: 'c++20_pointers!\n',
        expectedOutput: '15',
        hidden: true,
      },
    ],
  },
  'p-p1-06': {
    extraHints: [
      'Think of `int** pp` as "address of the pointer variable itself": dereferencing once (`*pp`) reaches `p`, while `*(*pp)` would reach the `int` it points to!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Equal negative values choice 2',
        input: '-42 99 2\n',
        expectedOutput: '99',
        hidden: true,
      },
    ],
  },
  'p-p1-07': {
    extraHints: [
      'Always declare row sum `long long s = 0;` inside the outer loop (reset per row!) so `200` big integers cannot overflow `int`.',
    ],
    extraTests: [
      {
        id: 'h1',
        name: '3x1 column matrix',
        input: '3 1\n1000000000\n-500000000\n250000000\n',
        expectedOutput: '1000000000\n-500000000\n250000000',
        hidden: true,
      },
    ],
  },
  'p-p1-08': {
    extraHints: [
      'Use `pb++` alongside `pa++` in every step (`i = 0..n-1`) and verify `dot` itself is `long long` too!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Large product sum > 32-bit int',
        input: '3\n1000000 1000000 1000000\n1000000 1000000 1000000\n',
        expectedOutput: '3000000000000',
        hidden: true,
      },
    ],
  },
  'p-p1-09': {
    extraHints: [
      'With pointer comparison `l < r`, both odd (`l == r` stops at middle) and even (`l > r` after crossing) lengths terminate cleanly without swapping the middle twice!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Even length negatives',
        input: '4\n-10 20 -30 40\n',
        expectedOutput: '40 -30 20 -10',
        hidden: true,
      },
    ],
  },
  'p-p1-10': {
    extraTests: [
      {
        id: 'h1',
        name: 'Power-of-two n=8 boundary (3 resizes: 1->2->4->8)',
        input: '8\n1 2 3 4 5 6 7 8\n',
        expectedOutput: '3\n1 2 3 4 5 6 7 8',
        hidden: true,
      },
    ],
  },

  // ==================== TRACK P2: OOPs ====================
  'p-p2-01': {
    extraHints: [
      'Store `w` and `h` as `long long`, otherwise `area()` overflows 32-bit `int` when `w, h <= 10^9`!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: '10^9 x 10^9 square overflow test',
        input: '1000000000 1000000000\n',
        expectedOutput: '1000000000000000000 4000000000',
        hidden: true,
      },
    ],
  },
  'p-p2-02': {
    extraHints: [
      'Check `if (balance >= x)` strictly inside `withdraw(x)` before subtracting—an over-withdrawal leaves `balance` completely untouched!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Exact zero drain & 64-bit deposit',
        input: '4\nDEP 1000000000000\nWD 1000000000001\nWD 1000000000000\nDEP 5\n',
        expectedOutput: '5',
        hidden: true,
      },
    ],
  },
  'p-p2-03': {
    extraHints: [
      'In strict weak ordering for C++ `sort`, first check `if (a.score != b.score) return a.score > b.score;` and otherwise `return a.name < b.name;`.',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Negative score & multi-tie alphabetical sort',
        input: '4\nDan -5\nAmy -5\nBen -5\nCarl 0\n',
        expectedOutput: 'Carl\nAmy\nBen\nDan',
        hidden: true,
      },
    ],
  },
  'p-p2-04': {
    extraHints: [
      'Mark both `operator+` and `operator*` as `const` methods taking `const Complex& o`, using `long long` fields.',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Pure imaginary square (i * i = -1)',
        input: '0 10000 0 10000\n',
        expectedOutput: '0 20000\n-100000000 0',
        hidden: true,
      },
    ],
  },
  'p-p2-05': {
    extraHints: [
      'Compute `(a * d + c * b)` as numerator and `(b * d)` as denominator in `long long` so products up to `10^12` do not overflow!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Negative numerator & coprime denominators',
        input: '-3 4 1 6\n',
        expectedOutput: '-7 12',
        hidden: true,
      },
    ],
  },
  'p-p2-06': {
    extraHints: [
      'Mark `area2() const override` in both `Rect` and `RightTri`, and use `long long` everywhere so `2 * w * h` never overflows!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Mixed large shapes overflow check',
        input: '3\nR 100000 20000\nT 100000 20000\nR 1 1\n',
        expectedOutput: '6000000002',
        hidden: true,
      },
    ],
  },
  'p-p2-07': {
    extraHints: [
      'Write all three tie-break levels explicitly in the comparator: `d2()` ascending -> `x` ascending -> `y` ascending.',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Origin point & negative axis symmetry',
        input: '4\n0 5\n5 0\n0 -5\n0 0\n',
        expectedOutput: '0 0\n0 -5\n0 5\n5 0',
        hidden: true,
      },
    ],
  },
  'p-p2-08': {
    extraHints: [
      'Use `map.find(k)` inside `ask(k) const` instead of `stock[k]`—because `operator[]` mutates the map (fails `const`) and allocates missing keys!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'SELL missing item & 64-bit quantities',
        input: '4\nSELL missing 5\nADD gpu 3000000000\nSELL gpu 1000000000\nASK gpu\n',
        expectedOutput: '2000000000',
        hidden: true,
      },
    ],
  },
  'p-p2-09': {
    extraHints: [
      'Remember `Tracker::active` decreases inside the destructor `~Tracker()`, so `delete` on `k` pointers automatically drops `active` from `n` to `n - k`!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Zero deletions & k=0 edge case',
        input: '0 0\n',
        expectedOutput: '0',
        hidden: true,
      },
    ],
  },
  'p-p2-10': {
    extraHints: [
      'Always give base `Employee` a `virtual ~Employee() = default;` and store pointers (`unique_ptr<Employee>`), never plain `vector<Employee>` (which slices `Manager`!).',
    ],
    extraTests: [
      {
        id: 'h1',
        name: '64-bit salaries & zero bonus manager',
        input: '2\nM Boss 2000000000 1000000000\nM Lead 500000000 0\n',
        expectedOutput: '3500000000',
        hidden: true,
      },
    ],
  },

  // ==================== TRACK P3: LINKED LISTS ====================
  'p-p3-01': {
    extraHints: [
      'Check `if (!head) head = tail = node;` for the very first node; afterwards link `tail->next = node; tail = node;`.',
    ],
    extraTests: [
      {
        id: 'h1',
        name: '64-bit sum overflow check',
        input: '3\n1000000000 1000000000 1000000000\n',
        expectedOutput: '3 3000000000',
        hidden: true,
      },
    ],
  },
  'p-p3-02': {
    extraHints: [
      'Notice inserting every arriving value at `head` naturally acts like a LIFO stack, printing the input in exact reverse order!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Negatives & duplicates',
        input: '4\n-5 0 12 -5\n',
        expectedOutput: '-5 12 0 -5',
        hidden: true,
      },
    ],
  },
  'p-p3-03': {
    extraHints: [
      'Initialize `Node* prev = nullptr;` before the loop; once `curr` becomes `nullptr`, `prev` is your new `head`!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Negatives 3-node list',
        input: '3\n-10 0 25\n',
        expectedOutput: '25 0 -10',
        hidden: true,
      },
    ],
  },
  'p-p3-04': {
    extraTests: [
      {
        id: 'h1',
        name: 'Single node & 2-node even tie check',
        input: '2\n11 22\n',
        expectedOutput: '22',
        hidden: true,
      },
    ],
  },
  'p-p3-05': {
    extraHints: [
      'Advance `prev` `k - 1` times from `&dummy` so `prev->next` is the exact `k`-th node to unlink and `delete`!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Delete tail node (k=n) & first node (k=1)',
        input: '4 4\n5 10 15 20\n',
        expectedOutput: '5 10 15',
        hidden: true,
      },
    ],
  },
  'p-p3-06': {
    extraHints: [
      'CRITICAL: Only advance `curr = curr->next;` in the `else` branch! If you remove a duplicate, stay on `curr` because there might be a 3rd identical value right after it!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Already strictly increasing with negatives',
        input: '4\n-10 -3 0 9\n',
        expectedOutput: '-10 -3 0 9',
        hidden: true,
      },
    ],
  },
  'p-p3-07': {
    extraHints: [
      'Do NOT allocate new `Node`s inside the merge loop—simply rewire `tail->next` to either `a` or `b`, then attach whichever leftover list is non-null!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Single-element interleaved equal lists',
        input: '1 1\n5\n5\n',
        expectedOutput: '5 5',
        hidden: true,
      },
    ],
  },
  'p-p3-08': {
    extraHints: [
      'Walk `fast` exactly `k` times, then advance `slow` and `fast` together until `fast == nullptr`; `slow` lands cleanly on the `k`-th node from the end!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'k=1 (last node) & single element',
        input: '4 1\n10 20 30 -99\n',
        expectedOutput: '-99',
        hidden: true,
      },
    ],
  },
  'p-p3-09': {
    extraHints: [
      'Loop your comparison using `while (p2 != nullptr)` so odd-length palindromes stop cleanly without touching the unpaired middle element!',
    ],
    extraTests: [
      {
        id: 'h1',
        name: 'Single node palindrome',
        input: '1\n77\n',
        expectedOutput: 'YES',
        hidden: true,
      },
    ],
  },
  'p-p3-10': {
    extraTests: [
      {
        id: 'h1',
        name: 'k=0 & single node large k',
        input: '4 7\n10 20 30 40\n',
        expectedOutput: '20 30 40 10',
        hidden: true,
      },
    ],
  },
};
