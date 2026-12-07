import { PracticeProblem } from '../types';

const FAST_TEMPLATE = `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    return 0;
}`;

export const MATH_PRACTICE_UPPER: PracticeProblem[] = [
  // ==================== RATING 1400 – 1600 (10 problems) ====================
  {
    id: 'pm-1400-01',
    moduleId: 'math-1400-1600',
    order: 1,
    title: 'Modular Division (a / b mod 10^9+7)',
    difficulty: 'Warmup',
    playlistRef: "1400–1600: Fermat's Little Theorem",
    statement:
      'Given non-negative integer `a` and positive integer `b` (not divisible by `M = 1000000007`), compute `(a * b^(-1)) % M`.',
    inputFormat: 'Two integers `a` and `b` (`0 <= a <= 10^18`, `1 <= b < 1000000007`).',
    outputFormat: 'Print `(a / b) mod 1000000007`.',
    constraintsText: '0 <= a <= 10^18, 1 <= b < 10^9+7',
    examples: [{ input: '5 6', output: '833333340', note: '6 * 833333340 ≡ 5 (mod 1000000007).' }],
    hints: [
      'Because `M = 10^9 + 7` is prime, `b^(-1) ≡ b^(M - 2) (mod M)` by Fermat’s Little Theorem.',
      'Reduce `a %= M` first, compute `inv = modPow(b, M - 2, M)`, and output `(a * inv) % M`.',
    ],
    logicWalkthrough: [
      'Implement `modPow(base, exp, MOD)` in `O(log MOD)`.',
      'Compute `invB = modPow(b, MOD - 2, MOD)`.',
      'Print `((a % MOD) * invB) % MOD`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

const long long MOD = 1000000007;

int main() {
    long long a, b;
    cin >> a >> b;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '1 / 2 mod M', input: '1 2\n', expectedOutput: '500000004' },
      { id: 't2', name: '5 / 6 mod M', input: '5 6\n', expectedOutput: '833333340' },
      { id: 't3', name: 'Exact quotient', input: '10000000070 10\n', expectedOutput: '0', hidden: true },
    ],
  },
  {
    id: 'pm-1400-02',
    moduleId: 'math-1400-1600',
    order: 2,
    title: 'Batch nCr Queries (mod 10^9+7)',
    difficulty: 'Warmup',
    playlistRef: '1400–1600: O(N) Precomputation',
    statement:
      'Answer `Q` queries asking for the binomial coefficient `C(n, r) mod 1000000007` (print `0` if `r > n`).',
    inputFormat: 'Line 1: `Q` (`1 <= Q <= 10^5`). Next `Q` lines: `n r` (`0 <= n, r <= 200000`).',
    outputFormat: 'Print `C(n, r) mod 1000000007` for each query on its own line.',
    constraintsText: '1 <= Q <= 10^5, 0 <= n, r <= 200000',
    examples: [{ input: '3\n10 3\n5 5\n2 5', output: '120\n1\n0' }],
    hints: [
      'Calling `modPow` inside every query is too slow (`Q log MOD` pushes the limit).',
      'Precompute `fact[0..200000]` forward, invert ONLY `fact[200000]` once, and compute `invFact[i - 1] = invFact[i] * i % MOD` downward!',
    ],
    logicWalkthrough: [
      'Build `fact[0..200000]` and `invFact[0..200000]` once before the query loop.',
      'For each query `(n, r)`: if `r > n`, print `0`.',
      'Otherwise print `fact[n] * invFact[r] % MOD * invFact[n - r] % MOD`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

const long long MOD = 1000000007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'Basic nCr', input: '3\n10 3\n5 5\n2 5\n', expectedOutput: '120\n1\n0' },
      { id: 't2', name: 'Zeros', input: '2\n0 0\n7 0\n', expectedOutput: '1\n1' },
      { id: 't3', name: 'Large C(200000, 100000)', input: '1\n200000 100000\n', expectedOutput: '879467333', hidden: true },
    ],
  },
  {
    id: 'pm-1400-03',
    moduleId: 'math-1400-1600',
    order: 3,
    title: 'Shortest Grid Path Count',
    difficulty: 'Warmup',
    playlistRef: '1400–1600: Binomial Lattice Paths',
    statement:
      'A robot starts at `(0, 0)` and can only move `+1` step Right or `+1` step Down. Count the number of distinct paths to reach `(R, C)` modulo `1000000007`.',
    inputFormat: 'Two integers `R` and `C` (`0 <= R, C <= 10^5`).',
    outputFormat: 'Print the number of shortest paths mod `1000000007`.',
    constraintsText: '0 <= R, C <= 10^5',
    examples: [{ input: '2 2', output: '6', note: 'Choose 2 Down moves among 4 total moves: C(4, 2) = 6.' }],
    hints: [
      'Every path from `(0, 0)` to `(R, C)` uses exactly `R + C` total moves.',
      'You just choose which `R` of those `R + C` steps are Down: `C(R + C, R) mod 10^9+7`.',
    ],
    logicWalkthrough: [
      'Compute `N = R + C` (up to `2 * 10^5`).',
      'Compute `C(R + C, R) = fact[R + C] * invFact[R] % MOD * invFact[C] % MOD`.',
      'Print the result.',
    ],
    starterCode: `#include <iostream>
using namespace std;

const long long MOD = 1000000007;

int main() {
    int R, C;
    cin >> R >> C;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '2x2 grid', input: '2 2\n', expectedOutput: '6' },
      { id: 't2', name: '3x4 grid', input: '3 4\n', expectedOutput: '35' },
      { id: 't3', name: '100x100 grid', input: '100 100\n', expectedOutput: '407336795', hidden: true },
    ],
  },
  {
    id: 'pm-1400-04',
    moduleId: 'math-1400-1600',
    order: 4,
    title: 'Positive Candy Distribution',
    difficulty: 'Core',
    playlistRef: '1400–1600: Stars and Bars',
    statement:
      'In how many ways can `N` identical candies be distributed among `K` distinct children so that EVERY child receives **at least 1** candy? Print the answer modulo `1000000007`.',
    inputFormat: 'Two integers `N` and `K` (`1 <= N, K <= 2 * 10^5`).',
    outputFormat: 'Print the count modulo `1000000007`.',
    constraintsText: '1 <= N, K <= 200000',
    examples: [{ input: '6 3', output: '10', note: 'Positive solutions to x1+x2+x3 = 6 equals C(6-1, 3-1) = C(5, 2) = 10.' }],
    hints: [
      'If `N < K`, at least one child gets 0 candies, so print `0`.',
      'Give 1 candy to each child first (`N - K` remain), then place `K - 1` dividers among `N - 1` gaps: `C(N - 1, K - 1)`.',
    ],
    logicWalkthrough: [
      'If `N < K`, output `0` immediately.',
      'Otherwise compute `C(N - 1, K - 1) mod 1000000007`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

const long long MOD = 1000000007;

int main() {
    int n, k;
    cin >> n >> k;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '6 candies, 3 kids', input: '6 3\n', expectedOutput: '10' },
      { id: 't2', name: 'Impossible N < K', input: '2 5\n', expectedOutput: '0' },
      { id: 't3', name: '100 candies, 50 kids', input: '100 50\n', expectedOutput: '769496025', hidden: true },
    ],
  },
  {
    id: 'pm-1400-05',
    moduleId: 'math-1400-1600',
    order: 5,
    title: 'Prime Set Union Counter',
    difficulty: 'Core',
    playlistRef: '1400–1600: Inclusion-Exclusion',
    statement:
      'Given `n` and `k` distinct primes `p[0..k-1]`, count how many integers in `[1, n]` are divisible by **at least one** of the `k` primes.',
    inputFormat: 'Line 1: `n k` (`1 <= n <= 10^15`, `1 <= k <= 15`). Line 2: `k` distinct primes (`2 <= p[i] <= 100`).',
    outputFormat: 'Print the count of integers in `[1, n]` divisible by at least one `p[i]`.',
    constraintsText: '1 <= n <= 10^15, 1 <= k <= 15',
    examples: [{ input: '30 3\n2 3 5', output: '22' }],
    hints: [
      'Loop over all non-empty masks `1 <= mask < (1 << k)`.',
      'Stop multiplying subset product if `prod > n / p[i]` so `long long` never overflows; add `n / prod` for odd popcount and subtract for even popcount.',
    ],
    logicWalkthrough: [
      'For each mask from `1` to `(1 << k) - 1`, multiply selected primes while checking `prod <= n / p[i]`.',
      'If product stays `<= n`, add `(__builtin_popcount(mask) % 2 ? +1 : -1) * (n / prod)`.',
      'Print the accumulated count.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    long long n;
    int k;
    cin >> n >> k;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '30 with {2,3,5}', input: '30 3\n2 3 5\n', expectedOutput: '22' },
      { id: 't2', name: 'Single prime', input: '10 1\n2\n', expectedOutput: '5' },
      { id: 't3', name: '100 with {2,3,5,7}', input: '100 4\n2 3 5 7\n', expectedOutput: '78', hidden: true },
    ],
  },
  {
    id: 'pm-1400-06',
    moduleId: 'math-1400-1600',
    order: 6,
    title: 'Range XOR in O(1) Queries',
    difficulty: 'Core',
    playlistRef: '1400–1600: Bitwise Cycle Mod 4',
    statement:
      'Answer `Q` queries: given `L` and `R` (`0 <= L <= R <= 10^18`), compute `L ^ (L + 1) ^ ... ^ R`.',
    inputFormat: 'Line 1: `Q` (`1 <= Q <= 10^5`). Next `Q` lines: `L R`.',
    outputFormat: 'Print the range XOR for each query on its own line.',
    constraintsText: '1 <= Q <= 10^5, 0 <= L <= R <= 10^18',
    examples: [{ input: '2\n3 5\n0 7', output: '2\n0', note: '3 ^ 4 ^ 5 = 2.' }],
    hints: [
      'Define `prefXor(n) = 0 ^ 1 ^ ... ^ n`. It follows a 4-cycle: `n` (`n%4==0`), `1` (`n%4==1`), `n+1` (`n%4==2`), `0` (`n%4==3`).',
      'Then `[L, R]` XOR is `prefXor(R) ^ (L == 0 ? 0 : prefXor(L - 1))`!',
    ],
    logicWalkthrough: [
      'Write helper `prefXor(long long n)` handling `n < 0 -> 0` and switching on `n & 3LL`.',
      'For each query `[L, R]`, print `prefXor(R) ^ prefXor(L - 1)`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'Small ranges', input: '2\n3 5\n0 7\n', expectedOutput: '2\n0' },
      { id: 't2', name: 'Single zero', input: '1\n0 0\n', expectedOutput: '0' },
      { id: 't3', name: '10^12 range', input: '1\n1000000000000 1000000000005\n', expectedOutput: '1', hidden: true },
    ],
  },
  {
    id: 'pm-1400-07',
    moduleId: 'math-1400-1600',
    order: 7,
    title: 'Total Pairwise XOR Sum',
    difficulty: 'Core',
    playlistRef: '1400–1600: Bit Contribution',
    statement:
      'Given an array `a` of `n` non-negative integers, compute `sum_{0 <= i < j < n} (a[i] ^ a[j])` modulo `1000000007`.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 2 * 10^5`). Line 2: `n` integers (`0 <= a[i] < 2^30`).',
    outputFormat: 'Print the sum modulo `1000000007`.',
    constraintsText: '1 <= n <= 200000, 0 <= a[i] < 2^30',
    examples: [{ input: '3\n1 3 5', output: '12', note: '(1^3) + (1^5) + (3^5) = 2 + 4 + 6 = 12.' }],
    hints: [
      'Bit positions `b = 0..29` never carry into each other under XOR.',
      'For bit `b`, count `c1` numbers with bit `b == 1` and `c0 = n - c1`. Add `c1 * c0 % MOD * ((1LL << b) % MOD)`.',
    ],
    logicWalkthrough: [
      'Loop `b` from `0` to `29`.',
      'Count `c1` (items with `(x >> b) & 1`) and `c0 = n - c1`.',
      'Accumulate `((c1 * c0) % MOD) * ((1LL << b) % MOD)` mod `MOD`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

const long long MOD = 1000000007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '1 3 5', input: '3\n1 3 5\n', expectedOutput: '12' },
      { id: 't2', name: 'Zeros', input: '3\n0 0 0\n', expectedOutput: '0' },
      { id: 't3', name: '4 elements', input: '4\n7 14 21 28\n', expectedOutput: '108', hidden: true },
    ],
  },
  {
    id: 'pm-1400-08',
    moduleId: 'math-1400-1600',
    order: 8,
    title: 'Total Divisors From 1 to N',
    difficulty: 'Core',
    playlistRef: '1400–1600: Harmonic Summation',
    statement:
      'Let `d(x)` be the number of positive divisors of `x`. Compute `d(1) + d(2) + ... + d(N)` for `1 <= N <= 10^6`.',
    inputFormat: 'One integer `N` (`1 <= N <= 10^6`).',
    outputFormat: 'Print the sum of divisor counts from `1` to `N`.',
    constraintsText: '1 <= N <= 10^6',
    examples: [{ input: '4', output: '8', note: 'd(1)=1, d(2)=2, d(3)=2, d(4)=3 -> sum = 8.' }],
    hints: [
      'Instead of factoring every `x = 1..N`, swap the order of counting: count how many numbers in `1..N` have `k` as a divisor!',
      'Integer `k` divides `floor(N / k)` numbers in `[1..N]`! Sum `N / k` for `k = 1..N` in `O(N)`.',
    ],
    logicWalkthrough: [
      'Initialize `long long ans = 0`.',
      'Loop `for (long long k = 1; k <= n; k++) ans += n / k;`.',
      'Print `ans`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'N=4', input: '4\n', expectedOutput: '8' },
      { id: 't2', name: 'N=10', input: '10\n', expectedOutput: '27' },
      { id: 't3', name: 'N=100000', input: '100000\n', expectedOutput: '1166750', hidden: true },
    ],
  },
  {
    id: 'pm-1400-09',
    moduleId: 'math-1400-1600',
    order: 9,
    title: 'Linear Diophantine Solvability',
    difficulty: 'Mastery',
    playlistRef: '1400–1600: Bezout Identity',
    statement:
      'Given integers `a`, `b`, `c`, determine whether there exist **integers** `x` and `y` such that `a * x + b * y = c`.',
    inputFormat: 'Three integers `a`, `b`, `c` (`-10^15 <= a, b, c <= 10^15`).',
    outputFormat: 'Print `YES` if an integer solution `(x, y)` exists, otherwise `NO`.',
    constraintsText: '-10^15 <= a, b, c <= 10^15',
    examples: [{ input: '6 9 15', output: 'YES', note: 'gcd(6, 9) = 3 divides 15 (e.g. 6*1 + 9*1 = 15).' }],
    hints: [
      'By Bezout’s identity, if `a` or `b` is non-zero, `a*x + b*y` can produce ALL and ONLY multiples of `gcd(|a|, |b|)`.',
      'Handle the edge case `a == 0 && b == 0` carefully (`YES` iff `c == 0`) before dividing by `gcd`!',
    ],
    logicWalkthrough: [
      'Take absolute values `llabs(a), llabs(b)`.',
      'If both are `0`, print `(c == 0 ? "YES" : "NO")`.',
      'Otherwise compute `g = std::gcd(llabs(a), llabs(b))` and check `c % g == 0`.',
    ],
    starterCode: `#include <cstdlib>
#include <iostream>
#include <numeric>
using namespace std;

int main() {
    long long a, b, c;
    cin >> a >> b >> c;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'Solvable', input: '6 9 15\n', expectedOutput: 'YES' },
      { id: 't2', name: 'Unsolvable', input: '6 9 14\n', expectedOutput: 'NO' },
      { id: 't3', name: 'Both zero non-zero c', input: '0 0 5\n', expectedOutput: 'NO', hidden: true },
    ],
  },
  {
    id: 'pm-1400-10',
    moduleId: 'math-1400-1600',
    order: 10,
    title: 'Derangement Permutations',
    difficulty: 'Mastery',
    playlistRef: '1400–1600: Recurrence Combinatorics',
    statement:
      'A permutation of `1..n` is a **derangement** if `p[i] != i` for every position `i`. Compute the number of derangements of length `n` modulo `1000000007`.',
    inputFormat: 'One integer `n` (`1 <= n <= 10^6`).',
    outputFormat: 'Print the count modulo `1000000007`.',
    constraintsText: '1 <= n <= 10^6',
    examples: [{ input: '4', output: '9' }],
    hints: [
      '`D(1) = 0`, `D(2) = 1`.',
      'For `n >= 3`: element `1` picks one of `n - 1` spots `k`, leading to `D(n) = (n - 1) * (D(n - 1) + D(n - 2)) mod 10^9+7`.',
    ],
    logicWalkthrough: [
      'Handle `n == 1 -> 0` and `n == 2 -> 1`.',
      'Roll variables `a = 0, b = 1` up to `n` computing `c = (i - 1) * ((a + b) % MOD) % MOD`.',
      'Print `b`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

const long long MOD = 1000000007;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'n=1', input: '1\n', expectedOutput: '0' },
      { id: 't2', name: 'n=4', input: '4\n', expectedOutput: '9' },
      { id: 't3', name: 'n=10', input: '10\n', expectedOutput: '1334961', hidden: true },
    ],
  },

  // ==================== RATING 1700 – 1900+ (10 problems) ====================
  {
    id: 'pm-1700-01',
    moduleId: 'math-1700-1900',
    order: 1,
    title: "Single Euler Totient phi(n)",
    difficulty: 'Warmup',
    playlistRef: "1700–1900+: Euler's Totient",
    statement:
      'Compute Euler’s Totient function `phi(n)` — the count of integers in `[1, n]` that satisfy `gcd(x, n) == 1` — for `1 <= n <= 10^12`.',
    inputFormat: 'One integer `n` (`1 <= n <= 10^12`).',
    outputFormat: 'Print `phi(n)`.',
    constraintsText: '1 <= n <= 10^12',
    examples: [{ input: '12', output: '4', note: '{1, 5, 7, 11} are coprime to 12.' }],
    hints: [
      'Factor `n` in `O(sqrt(n))` trial division.',
      'Start `res = n`. For each distinct prime `p` dividing `n`, divide out all copies of `p` and update `res -= res / p`. Don’t forget leftover `n > 1` after the loop!',
    ],
    logicWalkthrough: [
      'Set `long long res = n`.',
      'Loop `p = 2` while `p * p <= n`: if `n % p == 0`, strip `p` completely and do `res -= res / p`.',
      'If `n > 1` remains, do `res -= res / n`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '12 -> 4', input: '12\n', expectedOutput: '4' },
      { id: 't2', name: 'n=1', input: '1\n', expectedOutput: '1' },
      { id: 't3', name: 'Large prime', input: '999999937\n', expectedOutput: '999999936', hidden: true },
    ],
  },
  {
    id: 'pm-1700-02',
    moduleId: 'math-1700-1900',
    order: 2,
    title: 'Totient Prefix Sum (phi(1)..phi(N))',
    difficulty: 'Warmup',
    playlistRef: '1700–1900+: Totient Sieve',
    statement:
      'Compute `phi(1) + phi(2) + ... + phi(N)` for `1 <= N <= 10^6`.',
    inputFormat: 'One integer `N` (`1 <= N <= 10^6`).',
    outputFormat: 'Print the sum of `phi(i)` for `i = 1..N`.',
    constraintsText: '1 <= N <= 10^6',
    examples: [{ input: '4', output: '6', note: 'phi(1)+phi(2)+phi(3)+phi(4) = 1+1+2+2 = 6.' }],
    hints: [
      'Initialize `phi[i] = i` for all `i = 1..N`.',
      'In a sieve loop, whenever `phi[p] == p` (`p` is prime), iterate multiples `m = p, 2p, ... <= N` and set `phi[m] -= phi[m] / p;`!',
    ],
    logicWalkthrough: [
      'Create `vector<int> phi(n + 1)` with `phi[i] = i`.',
      'Run the Totient sieve in `O(N log log N)`.',
      'Sum `phi[1..n]` into a `long long` accumulator.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'N=1', input: '1\n', expectedOutput: '1' },
      { id: 't2', name: 'N=4', input: '4\n', expectedOutput: '6' },
      { id: 't3', name: 'N=1000', input: '1000\n', expectedOutput: '304192', hidden: true },
    ],
  },
  {
    id: 'pm-1700-03',
    moduleId: 'math-1700-1900',
    order: 3,
    title: 'General Modular Inverse via Extended GCD',
    difficulty: 'Core',
    playlistRef: '1700–1900+: Extended Euclidean Algorithm',
    statement:
      'Given positive integers `a` and `m` (`m` is NOT guaranteed to be prime!), find the unique integer `x` in `[0, m - 1]` such that `(a * x) % m == 1`, or print `-1` if no modular inverse exists.',
    inputFormat: 'Two integers `a` and `m` (`1 <= a <= 10^9`, `2 <= m <= 10^9`).',
    outputFormat: 'Print the inverse `x` in `[0, m - 1]`, or `-1`.',
    constraintsText: '1 <= a <= 10^9, 2 <= m <= 10^9',
    examples: [{ input: '5 12', output: '5', note: '5 * 5 = 25 ≡ 1 (mod 12).' }],
    hints: [
      'Solve `a * x + m * y = gcd(a, m)` using Extended GCD.',
      'An inverse exists if and only if `gcd(a, m) == 1`. Don’t forget to wrap negative `x` as `((x % m) + m) % m`!',
    ],
    logicWalkthrough: [
      'Implement `exgcd(a, b, x, y)`.',
      'Run `g = exgcd(a, m, x, y)`.',
      'If `g != 1`, print `-1`; otherwise print `((x % m) + m) % m`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long a, m;
    cin >> a >> m;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '5 mod 12', input: '5 12\n', expectedOutput: '5' },
      { id: 't2', name: 'Not coprime', input: '4 12\n', expectedOutput: '-1' },
      { id: 't3', name: 'Composite mod', input: '123456 999999999\n', expectedOutput: '-1', hidden: true },
    ],
  },
  {
    id: 'pm-1700-04',
    moduleId: 'math-1700-1900',
    order: 4,
    title: 'Giant Fibonacci F(n) mod 10^9+7',
    difficulty: 'Core',
    playlistRef: '1700–1900+: 2x2 Matrix Exponentiation',
    statement:
      'Compute the `n`-th Fibonacci number `F(n) mod 1000000007`, where `F(0) = 0, F(1) = 1`, and `F(n) = F(n - 1) + F(n - 2)`, for `0 <= n <= 10^18`.',
    inputFormat: 'One integer `n` (`0 <= n <= 10^18`).',
    outputFormat: 'Print `F(n) mod 1000000007`.',
    constraintsText: '0 <= n <= 10^18',
    examples: [{ input: '10', output: '55' }],
    hints: [
      'Notice `[[1, 1], [1, 0]]^n` has `F(n)` in entry `[0][1]` for EVERY `n >= 0`!',
      'Use binary matrix exponentiation with `res` initialized to the Identity matrix `{{1, 0}, {0, 1}}`.',
    ],
    logicWalkthrough: [
      'Write a `2 x 2` matrix multiply function modulo `1000000007`.',
      'Raise `base = {{1, 1}, {1, 0}}` to power `n` via binary exponentiation.',
      'Print `res[0][1]`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

const long long MOD = 1000000007;

int main() {
    long long n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'n=0', input: '0\n', expectedOutput: '0' },
      { id: 't2', name: 'n=10', input: '10\n', expectedOutput: '55' },
      { id: 't3', name: 'n=10^18', input: '1000000000000000000\n', expectedOutput: '209783453', hidden: true },
    ],
  },
  {
    id: 'pm-1700-05',
    moduleId: 'math-1700-1900',
    order: 5,
    title: 'Giant Tribonacci Stairs',
    difficulty: 'Core',
    playlistRef: '1700–1900+: 3x3 Matrix Exponentiation',
    statement:
      'A staircase climbs `n` steps where each jump can cover `1`, `2`, or `3` steps. With `T(0) = 1, T(1) = 1, T(2) = 2`, compute `T(n) = T(n-1) + T(n-2) + T(n-3)` modulo `1000000007` for `0 <= n <= 10^18`.',
    inputFormat: 'One integer `n` (`0 <= n <= 10^18`).',
    outputFormat: 'Print `T(n) mod 1000000007`.',
    constraintsText: '0 <= n <= 10^18',
    examples: [{ input: '4', output: '7', note: 'T(3) = 1+1+2 = 4; T(4) = 1+2+4 = 7.' }],
    hints: [
      'Handle `n == 0 -> 1, n == 1 -> 1, n == 2 -> 2` cleanly first.',
      'For `n >= 3`, apply transition `3 x 3` matrix `[[1,1,1],[1,0,0],[0,1,0]]` raised to `n - 2` to base vector `[2, 1, 1]^T`.',
    ],
    logicWalkthrough: [
      'Handle `n <= 2` directly (`(n <= 1) ? 1 : 2`).',
      'Raise the `3 x 3` transition matrix to power `n - 2`.',
      'Output `(M[0][0] * 2 + M[0][1] * 1 + M[0][2] * 1) % MOD`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

const long long MOD = 1000000007;

int main() {
    long long n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'n=4', input: '4\n', expectedOutput: '7' },
      { id: 't2', name: 'n=0', input: '0\n', expectedOutput: '1' },
      { id: 't3', name: 'n=10^18', input: '1000000000000000000\n', expectedOutput: '538436942', hidden: true },
    ],
  },
  {
    id: 'pm-1700-06',
    moduleId: 'math-1700-1900',
    order: 6,
    title: 'Expected Heads Across Biased Coins',
    difficulty: 'Core',
    playlistRef: '1700–1900+: Linearity of Expectation',
    statement:
      'There are `n` biased coins that may even be linked together in hidden ways, yet coin `i` individually lands Heads with probability `p_i / q_i`. Find the expected total number of Heads modulo `1000000007`.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Next `n` lines: `p_i q_i` (`0 <= p_i <= q_i < 1000000007`, `q_i >= 1`).',
    outputFormat: 'Print the expected total number of Heads modulo `1000000007`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '2\n1 2\n1 3', output: '833333340', note: '1/2 + 1/3 = 5/6 mod 10^9+7 = 833333340.' }],
    hints: [
      'By Linearity of Expectation, `E[sum X_i] = sum E[X_i]` holds unconditionally without independence!',
      'Just sum `(p_i * modPow(q_i, MOD - 2)) % MOD` across all `n` coins.',
    ],
    logicWalkthrough: [
      'Maintain `ans = 0`.',
      'For each coin, compute `invQ = modPow(q, MOD - 2)`.',
      'Update `ans = (ans + p * invQ) % MOD`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

const long long MOD = 1000000007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '1/2 + 1/3', input: '2\n1 2\n1 3\n', expectedOutput: '833333340' },
      { id: 't2', name: 'Sure coin', input: '1\n1 1\n', expectedOutput: '1' },
      { id: 't3', name: '1/2 + 1/4 + 1/8', input: '3\n1 2\n1 4\n1 8\n', expectedOutput: '875000007', hidden: true },
    ],
  },
  {
    id: 'pm-1700-07',
    moduleId: 'math-1700-1900',
    order: 7,
    title: 'Power Tower a^(b^c) mod 10^9+7',
    difficulty: 'Mastery',
    playlistRef: "1700–1900+: Fermat Exponent Reduction",
    statement:
      'Compute `a^(b^c) mod 1000000007`, evaluated right-associatively (`a` raised to the power `(b^c)`), using `0^0 = 1`.',
    inputFormat: 'Three integers `a`, `b`, `c` (`0 <= a, b, c <= 10^18`).',
    outputFormat: 'Print `a^(b^c) mod 1000000007`.',
    constraintsText: '0 <= a, b, c <= 10^18',
    examples: [{ input: '2 2 3', output: '256', note: '2^(2^3) = 2^8 = 256.' }],
    hints: [
      'Step 1: Compute `exp = b^c mod (MOD - 1)` using `modPow(b, c, MOD - 1)`.',
      'Watch out! What if `b^c == 0` (when `b == 0` and `c > 0`), or what if `a % MOD == 0` when `b^c > 0`? Check `if (b == 0 && c > 0)` then `a^0 = 1`, and `if (a % MOD == 0)` then `0`!',
    ],
    logicWalkthrough: [
      'Check edge case `b == 0 && c > 0`: then exponent `b^c = 0`, so answer is `1` (`a^0 = 1`).',
      'Otherwise `b^c >= 1`. If `a % MOD == 0`, answer is `0`!',
      'Otherwise compute `e = modPow(b, c, MOD - 1)` and print `modPow(a, e, MOD)`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

const long long MOD = 1000000007;

int main() {
    long long a, b, c;
    cin >> a >> b >> c;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '2^(2^3)', input: '2 2 3\n', expectedOutput: '256' },
      { id: 't2', name: '0 exp = 1', input: '1000000007 0 5\n', expectedOutput: '1' },
      { id: 't3', name: 'Multiple of MOD, exp > 0', input: '1000000007 2 3\n', expectedOutput: '0', hidden: true },
    ],
  },
  {
    id: 'pm-1700-08',
    moduleId: 'math-1700-1900',
    order: 8,
    title: 'Standard Nim Game Winner',
    difficulty: 'Core',
    playlistRef: '1700–1900+: Sprague-Grundy / Nim',
    statement:
      'Alice (First) and Bob (Second) play Standard Nim with `n` piles of sizes `a[0..n-1]`. On a turn, a player picks a non-empty pile and removes at least 1 stone. The player who takes the **last** stone wins. Who wins under optimal play?',
    inputFormat: 'Line 1: `n` (`1 <= n <= 2 * 10^5`). Line 2: `n` integers (`0 <= a[i] <= 10^9`).',
    outputFormat: 'Print `FIRST` if Alice wins, otherwise `SECOND`.',
    constraintsText: '1 <= n <= 200000',
    examples: [{ input: '3\n3 5 6', output: 'SECOND', note: '3 ^ 5 ^ 6 = 0.' }],
    hints: [
      'By the Bouton theorem, XOR-sum `= 0` is a losing P-position for the player about to move.',
      'Compute `xsum = a[0] ^ ... ^ a[n - 1]`: print `FIRST` if `xsum != 0`, else `SECOND`.',
    ],
    logicWalkthrough: [
      'XOR all pile sizes together.',
      'If XOR sum is non-zero print `FIRST`, else `SECOND`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'Zero XOR', input: '3\n3 5 6\n', expectedOutput: 'SECOND' },
      { id: 't2', name: 'Non-zero XOR', input: '3\n1 2 4\n', expectedOutput: 'FIRST' },
      { id: 't3', name: 'All zeros', input: '2\n0 0\n', expectedOutput: 'SECOND', hidden: true },
    ],
  },
  {
    id: 'pm-1700-09',
    moduleId: 'math-1700-1900',
    order: 9,
    title: 'Misere Nim Game Winner',
    difficulty: 'Mastery',
    playlistRef: '1700–1900+: Misere Game Theory',
    statement:
      'Same rules as Nim, EXCEPT the player forced to take the **very last stone LOSES** (leaving all piles empty). Determine whether `FIRST` or `SECOND` wins with optimal play.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 2 * 10^5`). Line 2: `n` integers (`0 <= a[i] <= 10^9`).',
    outputFormat: 'Print `FIRST` or `SECOND`.',
    constraintsText: '1 <= n <= 200000',
    examples: [{ input: '3\n1 1 1', output: 'SECOND', note: 'Only single-stone piles (3 ones -> odd -> FIRST loses).' }],
    hints: [
      'Careful with piles of size `0` — ignore `0` piles when checking single-stone count!',
      'If every pile is `<= 1`: `FIRST` wins iff `countOfOnes % 2 == 0`. Otherwise (`max >= 2`): `FIRST` wins iff `xsum != 0`.',
    ],
    logicWalkthrough: [
      'Compute `xsum`, `maxVal`, and `countOnes` (`a[i] == 1`).',
      'If `maxVal <= 1`, print `(countOnes % 2 == 0 ? "FIRST" : "SECOND")`.',
      'Else print `(xsum != 0 ? "FIRST" : "SECOND")`.',
    ],
    starterCode: `#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '3 ones -> SECOND', input: '3\n1 1 1\n', expectedOutput: 'SECOND' },
      { id: 't2', name: 'Two ones + zero -> FIRST', input: '3\n1 1 0\n', expectedOutput: 'FIRST' },
      { id: 't3', name: '2 2 -> SECOND', input: '2\n2 2\n', expectedOutput: 'SECOND', hidden: true },
    ],
  },
  {
    id: 'pm-1700-10',
    moduleId: 'math-1700-1900',
    order: 10,
    title: 'Two-Congruence CRT Solver',
    difficulty: 'Mastery',
    playlistRef: '1700–1900+: Chinese Remainder Theorem',
    statement:
      'Given four integers `r1, m1, r2, m2` where `gcd(m1, m2) == 1`, find the unique integer `x` in `[0, m1 * m2 - 1]` satisfying BOTH `x % m1 == r1` and `x % m2 == r2`.',
    inputFormat: 'Four integers `r1 m1 r2 m2` (`2 <= m1, m2 <= 10^9`, `0 <= r1 < m1`, `0 <= r2 < m2`, `gcd(m1, m2) = 1`).',
    outputFormat: 'Print the unique `x` in `[0, m1 * m2 - 1]`.',
    constraintsText: 'm1, m2 <= 10^9, gcd(m1, m2) = 1',
    examples: [{ input: '2 3 3 5', output: '8', note: '8 % 3 == 2 and 8 % 5 == 3.' }],
    hints: [
      'Write `x = r1 + k * m1`. Substituting into `x ≡ r2 (mod m2)` gives `k * m1 ≡ (r2 - r1) (mod m2)`.',
      'Find `invM1 = m1^(-1) mod m2` via Extended GCD, then `k = ((r2 - r1) % m2 + m2) % m2 * invM1 % m2` (use `__int128` for `k * invM1` to avoid overflow when `m2 ~ 10^9`!).',
    ],
    logicWalkthrough: [
      'Compute `inv = modInv(m1, m2)` via `exgcd`.',
      'Compute `diff = ((r2 - r1) % m2 + m2) % m2`.',
      'Set `k = (__int128)diff * inv % m2` and print `r1 + k * m1`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long r1, m1, r2, m2;
    cin >> r1 >> m1 >> r2 >> m2;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'mod 3 & 5', input: '2 3 3 5\n', expectedOutput: '8' },
      { id: 't2', name: 'mod 4 & 9', input: '1 4 3 9\n', expectedOutput: '21' },
      { id: 't3', name: '10^9 moduli', input: '123456 999983 654321 999979\n', expectedOutput: '382704617369', hidden: true },
    ],
  },
];
