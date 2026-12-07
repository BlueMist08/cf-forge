import { PracticeProblem } from '../types';

const FAST_TEMPLATE = `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    return 0;
}`;

export const MATH_PRACTICE_LOWER: PracticeProblem[] = [
  // ==================== RATING 800 – 1000 (10 problems) ====================
  {
    id: 'pm-800-01',
    moduleId: 'math-800-1000',
    order: 1,
    title: 'Bus Fleet Capacity',
    difficulty: 'Warmup',
    playlistRef: '800–1000: Integer Ceiling',
    statement:
      'There are `n` students going on a field trip, and each bus holds at most `c` students. Find the minimum number of buses needed so everyone gets a seat.',
    inputFormat: 'Two integers `n` and `c` (`1 <= n, c <= 10^18`).',
    outputFormat: 'Print a single integer — minimum number of buses.',
    constraintsText: '1 <= n, c <= 10^18',
    examples: [{ input: '10 4', output: '3', note: '2 buses carry 8 students; 1 more bus carries the remaining 2.' }],
    hints: [
      'Avoid floating-point `ceil()` because `double` loses precision near `10^18`.',
      'Use exact integer ceiling: `(n + c - 1) / c`, watching overflow if `n + c` approaches `2^63`. Here `(n - 1) / c + 1` works cleanly for `n >= 1` too!',
    ],
    logicWalkthrough: [
      'Read 64-bit `long long n, c`.',
      'Compute `1 + (n - 1) / c` (or `(n + c - 1) / c` when `n + c` fits in `long long`).',
      'Print the result.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long n, c;
    cin >> n >> c;
    // Compute minimum buses without floating point
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'Remainder', input: '10 4\n', expectedOutput: '3' },
      { id: 't2', name: 'Exact multiple', input: '12 4\n', expectedOutput: '3' },
      { id: 't3', name: 'Huge 10^18', input: '1000000000000000000 3\n', expectedOutput: '333333333333333334', hidden: true },
    ],
  },
  {
    id: 'pm-800-02',
    moduleId: 'math-800-1000',
    order: 2,
    title: '24-Hour Clock Shift',
    difficulty: 'Warmup',
    playlistRef: '800–1000: Safe Modulo',
    statement:
      'A digital 24-hour clock currently shows hour `h` (`0 <= h <= 23`). You adjust the clock by `delta` hours (positive moves forward, negative moves backward). Print the new hour (`0..23`).',
    inputFormat: 'Two integers `h` and `delta` (`0 <= h <= 23`, `-10^15 <= delta <= 10^15`).',
    outputFormat: 'Print the final hour in `0..23`.',
    constraintsText: '0 <= h <= 23, |delta| <= 10^15',
    examples: [{ input: '2 -5', output: '21', note: '5 hours before 02:00 is 21:00.' }],
    hints: [
      'In C++, `-3 % 24` gives `-3`, NOT `21`.',
      'Always wrap with `((h + delta) % 24 + 24) % 24`.',
    ],
    logicWalkthrough: [
      'Read `long long h, delta`.',
      'Compute `long long ans = ((h + delta) % 24 + 24) % 24;`.',
      'Print `ans`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long h, delta;
    cin >> h >> delta;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'Backward wrap', input: '2 -5\n', expectedOutput: '21' },
      { id: 't2', name: 'Forward wrap', input: '23 5\n', expectedOutput: '4' },
      { id: 't3', name: 'Large negative', input: '10 -100000000000000\n', expectedOutput: '6', hidden: true },
    ],
  },
  {
    id: 'pm-800-03',
    moduleId: 'math-800-1000',
    order: 3,
    title: 'Interval Natural Sum [L, R]',
    difficulty: 'Warmup',
    playlistRef: '800–1000: Gauss Sum',
    statement:
      'Calculate the exact sum of all integers from `L` to `R` inclusive (`L + (L + 1) + ... + R`) in `O(1)` time.',
    inputFormat: 'Two integers `L` and `R` (`1 <= L <= R <= 10^9`).',
    outputFormat: 'Print the sum as a 64-bit integer.',
    constraintsText: '1 <= L <= R <= 10^9',
    examples: [{ input: '3 7', output: '25', note: '3 + 4 + 5 + 6 + 7 = 25.' }],
    hints: [
      'Count of integers is `cnt = R - L + 1`, and endpoints sum is `s = L + R`.',
      'Divide whichever of `cnt` or `s` is even by `2` BEFORE multiplying in `long long`.',
    ],
    logicWalkthrough: [
      'Set `cnt = R - L + 1` and `s = L + R`.',
      'If `cnt % 2 == 0`, set `cnt /= 2`; else set `s /= 2`.',
      'Print `cnt * s`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long L, R;
    cin >> L >> R;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '[3, 7]', input: '3 7\n', expectedOutput: '25' },
      { id: 't2', name: 'Single', input: '1000000000 1000000000\n', expectedOutput: '1000000000' },
      { id: 't3', name: '1 to 10^9', input: '1 1000000000\n', expectedOutput: '500000000500000000', hidden: true },
    ],
  },
  {
    id: 'pm-800-04',
    moduleId: 'math-800-1000',
    order: 4,
    title: 'Count Multiples in Range',
    difficulty: 'Warmup',
    playlistRef: '800–1000: Divisibility O(1)',
    statement:
      'Count how many integers `x` in the closed interval `[L, R]` are divisible by `k`.',
    inputFormat: 'Three integers `L`, `R`, `k` (`1 <= L <= R <= 10^18`, `1 <= k <= 10^18`).',
    outputFormat: 'Print the count of multiples of `k` inside `[L, R]`.',
    constraintsText: '1 <= L <= R <= 10^18',
    examples: [{ input: '10 25 5', output: '4', note: 'Multiples are 10, 15, 20, 25.' }],
    hints: [
      'From `1` to `X`, there are `X / k` multiples of `k`.',
      'Subtract multiples in `[1, L - 1]` from multiples in `[1, R]`: `R / k - (L - 1) / k`.',
    ],
    logicWalkthrough: [
      'Read `long long L, R, k`.',
      'Compute `(R / k) - ((L - 1) / k)`.',
      'Print the difference.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long L, R, k;
    cin >> L >> R >> k;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '[10, 25] by 5', input: '10 25 5\n', expectedOutput: '4' },
      { id: 't2', name: 'None in range', input: '5 5 2\n', expectedOutput: '0' },
      { id: 't3', name: '1 to 10^18 by 7', input: '1 1000000000000000000 7\n', expectedOutput: '142857142857142857', hidden: true },
    ],
  },
  {
    id: 'pm-800-05',
    moduleId: 'math-800-1000',
    order: 5,
    title: 'Even-Sum Pairs Counter',
    difficulty: 'Core',
    playlistRef: '800–1000: Parity Counting',
    statement:
      'Given an array of `n` integers, count how many pairs of distinct indices `(i, j)` with `i < j` have an **even** sum `a[i] + a[j]`.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 2 * 10^5`). Line 2: `n` integers (`-10^9 <= a[i] <= 10^9`).',
    outputFormat: 'Print the number of even-sum pairs as `long long`.',
    constraintsText: '1 <= n <= 200000',
    examples: [{ input: '4\n1 2 3 4', output: '2', note: '(1,3)->4 and (2,4)->6 are the two even-sum pairs.' }],
    hints: [
      'When is `a + b` even? Either BOTH are even, or BOTH are odd!',
      'Be careful with negative odd integers in C++: check `x % 2 == 0` for even, or `(x & 1)` bitwise.',
    ],
    logicWalkthrough: [
      'Count `evenCnt` and `oddCnt = n - evenCnt`.',
      'Total pairs = `evenCnt * (evenCnt - 1) / 2 + oddCnt * (oddCnt - 1) / 2` in `long long`.',
      'Print the total.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'Balanced parity', input: '4\n1 2 3 4\n', expectedOutput: '2' },
      { id: 't2', name: 'All even', input: '3\n2 4 6\n', expectedOutput: '3' },
      { id: 't3', name: 'Negative odds', input: '5\n-1 -3 -5 7 2\n', expectedOutput: '6', hidden: true },
    ],
  },
  {
    id: 'pm-800-06',
    moduleId: 'math-800-1000',
    order: 6,
    title: 'Arithmetic Progression Total',
    difficulty: 'Core',
    playlistRef: '800–1000: Arithmetic Series',
    statement:
      'An arithmetic progression starts at `a`, increases by step `d` (`d` can be negative), and has `n` terms: `a, a+d, a+2d, ..., a+(n-1)d`. Print the sum of all `n` terms.',
    inputFormat: 'Three integers `n`, `a`, `d` (`1 <= n <= 10^6`, `|a|, |d| <= 10^6`).',
    outputFormat: 'Print the sum of the first `n` terms.',
    constraintsText: '1 <= n <= 10^6',
    examples: [{ input: '5 2 3', output: '40', note: '2 + 5 + 8 + 11 + 14 = 40.' }],
    hints: [
      'The `n`-th term is `last = a + (n - 1) * d`.',
      'Sum = `n * (2 * a + (n - 1) * d) / 2` using `long long` everywhere!',
    ],
    logicWalkthrough: [
      'Read `long long n, a, d`.',
      'Compute `long long twiceMid = 2 * a + (n - 1) * d`.',
      'Divide whichever of `n` or `twiceMid` is even by `2`, then multiply.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long n, a, d;
    cin >> n >> a >> d;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'Increasing', input: '5 2 3\n', expectedOutput: '40' },
      { id: 't2', name: 'Decreasing', input: '4 10 -2\n', expectedOutput: '28' },
      { id: 't3', name: 'Large n', input: '100000 1 1\n', expectedOutput: '5000050000', hidden: true },
    ],
  },
  {
    id: 'pm-800-07',
    moduleId: 'math-800-1000',
    order: 7,
    title: 'Digital Root in O(1)',
    difficulty: 'Core',
    playlistRef: '800–1000: Modulo 9 Digit Property',
    statement:
      'Repeatedly sum the digits of `n` until a single-digit number remains. Given `0 <= n <= 10^18`, find that single digit in `O(1)` time.',
    inputFormat: 'One integer `n` (`0 <= n <= 10^18`).',
    outputFormat: 'Print the single-digit digital root.',
    constraintsText: '0 <= n <= 10^18',
    examples: [{ input: '38', output: '2', note: '3 + 8 = 11 -> 1 + 1 = 2.' }],
    hints: [
      'Every multiple of `9` has digit sum divisible by `9` because `10^k ≡ 1 (mod 9)`.',
      'If `n == 0`, output `0`. Otherwise output `1 + (n - 1) % 9`.',
    ],
    logicWalkthrough: [
      'Check the base case `n == 0` -> print `0`.',
      'Otherwise print `1 + (n - 1) % 9` (which maps multiples of 9 cleanly to `9` instead of `0`).',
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
      { id: 't1', name: '38 -> 2', input: '38\n', expectedOutput: '2' },
      { id: 't2', name: 'Zero', input: '0\n', expectedOutput: '0' },
      { id: 't3', name: 'Multiple of 9', input: '999999999999999999\n', expectedOutput: '9', hidden: true },
    ],
  },
  {
    id: 'pm-800-08',
    moduleId: 'math-800-1000',
    order: 8,
    title: 'Minimum Addition for Divisibility',
    difficulty: 'Core',
    playlistRef: '800–1000: Remainder Math',
    statement:
      'Given two positive integers `a` and `b`, in one move you can increment `a` by `1`. Find the minimum number of moves so `a` becomes divisible by `b`.',
    inputFormat: 'Two integers `a` and `b` (`1 <= a, b <= 10^18`).',
    outputFormat: 'Print the minimum number of `+1` moves.',
    constraintsText: '1 <= a, b <= 10^18',
    examples: [{ input: '10 4', output: '2', note: '10 + 2 = 12 is divisible by 4.' }],
    hints: [
      'Look at `r = a % b`. If `r == 0`, you need `0` moves!',
      'Wait: `(b - (a % b)) % b` handles BOTH `r == 0` and `r > 0` without any `if` statement.',
    ],
    logicWalkthrough: [
      'Read `long long a, b`.',
      'Compute `(b - (a % b)) % b`.',
      'Print the result.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '10 mod 4', input: '10 4\n', expectedOutput: '2' },
      { id: 't2', name: 'Already divisible', input: '12 4\n', expectedOutput: '0' },
      { id: 't3', name: '10^18 mod 3', input: '1000000000000000000 3\n', expectedOutput: '2', hidden: true },
    ],
  },
  {
    id: 'pm-800-09',
    moduleId: 'math-800-1000',
    order: 9,
    title: 'Trailing Zeros in n!',
    difficulty: 'Mastery',
    playlistRef: '800–1000: Factor Counting',
    statement:
      'Find the exact number of trailing zeros at the end of `n!` (`1 * 2 * ... * n`) for `0 <= n <= 10^18`.',
    inputFormat: 'One integer `n` (`0 <= n <= 10^18`).',
    outputFormat: 'Print the number of trailing zeros in `n!`.',
    constraintsText: '0 <= n <= 10^18',
    examples: [{ input: '25', output: '6', note: '5, 10, 15, 20 give 4 fives and 25 gives 2 fives -> 6 total.' }],
    hints: [
      'A trailing zero comes from `2 * 5`. There are always more `2`s than `5`s in `n!`, so count factors of `5`!',
      'Do `while (n >= 5) { n /= 5; ans += n; }` instead of multiplying a power `p *= 5` that could overflow `long long`.',
    ],
    logicWalkthrough: [
      'Initialize `long long ans = 0`.',
      'Repeatedly divide `n` by `5` and add `n` to `ans` while `n >= 5`.',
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
      { id: 't1', name: 'Small n=4', input: '4\n', expectedOutput: '0' },
      { id: 't2', name: 'n=25', input: '25\n', expectedOutput: '6' },
      { id: 't3', name: 'n=10^9', input: '1000000000\n', expectedOutput: '249999998', hidden: true },
    ],
  },
  {
    id: 'pm-800-10',
    moduleId: 'math-800-1000',
    order: 10,
    title: 'Odd-Then-Even Sequence Query',
    difficulty: 'Mastery',
    playlistRef: '800–1000: Formula Indexing',
    statement:
      'Consider a sequence formed by writing all odd integers in `[1..n]` in ascending order, followed by all even integers in `[1..n]` in ascending order. For example, for `n = 7` the sequence is `[1, 3, 5, 7, 2, 4, 6]`. Print the `k`-th number (1-indexed).',
    inputFormat: 'Two integers `n` and `k` (`1 <= k <= n <= 10^18`).',
    outputFormat: 'Print the `k`-th integer in the sequence.',
    constraintsText: '1 <= k <= n <= 10^18',
    examples: [{ input: '10 6', output: '2', note: '5 odds come first (1,3,5,7,9), so index 6 is the first even: 2.' }],
    hints: [
      'How many odd numbers are in `[1..n]`? Exactly `oddCount = (n + 1) / 2`!',
      'If `k <= oddCount`, answer is `2 * k - 1`; otherwise answer is `2 * (k - oddCount)`.',
    ],
    logicWalkthrough: [
      'Compute `long long oddCount = (n + 1) / 2;`.',
      'If `k <= oddCount`, output `2 * k - 1`.',
      'Otherwise output `2 * (k - oddCount)`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long n, k;
    cin >> n >> k;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'First even', input: '10 6\n', expectedOutput: '2' },
      { id: 't2', name: 'Middle odd', input: '7 4\n', expectedOutput: '7' },
      { id: 't3', name: 'Huge 10^12', input: '1000000000000 500000000001\n', expectedOutput: '2', hidden: true },
    ],
  },

  // ==================== RATING 1100 – 1300 (10 problems) ====================
  {
    id: 'pm-1100-01',
    moduleId: 'math-1100-1300',
    order: 1,
    title: 'Array GCD & First-Pair Safe LCM',
    difficulty: 'Warmup',
    playlistRef: '1100–1300: GCD & LCM',
    statement:
      'Given an array of `n >= 2` positive integers, print two space-separated values: the GCD of the entire array, and the LCM of the first two elements `a[0]` and `a[1]`.',
    inputFormat: 'Line 1: `n` (`2 <= n <= 10^5`). Line 2: `n` positive integers (`1 <= a[i] <= 10^9`).',
    outputFormat: 'Print `gcd_all lcm_first_two`.',
    constraintsText: '2 <= n <= 10^5, 1 <= a[i] <= 10^9',
    examples: [{ input: '3\n12 18 30', output: '6 36', note: 'gcd(12,18,30) = 6 and lcm(12,18) = 36.' }],
    hints: [
      'Maintain running `g = std::gcd(g, a[i])` across all `n` elements.',
      'Compute `lcm(a[0], a[1]) = (a[0] / std::gcd(a[0], a[1])) * a[1]` using `long long`!',
    ],
    logicWalkthrough: [
      'Initialize `g = a[0]` and fold `g = std::gcd(g, a[i])` for `i = 1..n-1`.',
      'Compute `lcmFirst = (a[0] / std::gcd(a[0], a[1])) * a[1]`.',
      'Print `g << " " << lcmFirst`.',
    ],
    starterCode: `#include <iostream>
#include <numeric>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '12 18 30', input: '3\n12 18 30\n', expectedOutput: '6 36' },
      { id: 't2', name: 'Coprime', input: '3\n7 11 13\n', expectedOutput: '1 77' },
      { id: 't3', name: 'Large pair', input: '2\n1000000000 999999999\n', expectedOutput: '1 999999999000000000', hidden: true },
    ],
  },
  {
    id: 'pm-1100-02',
    moduleId: 'math-1100-1300',
    order: 2,
    title: 'Divisor Count & Divisor Sum',
    difficulty: 'Warmup',
    playlistRef: '1100–1300: O(sqrt(N)) Divisors',
    statement:
      'Given a positive integer `n` (`1 <= n <= 10^12`), compute both the total number of its positive divisors and the sum of all its positive divisors.',
    inputFormat: 'One integer `n` (`1 <= n <= 10^12`).',
    outputFormat: 'Print `count sum` separated by a space.',
    constraintsText: '1 <= n <= 10^12',
    examples: [{ input: '36', output: '9 91', note: 'Divisors: 1,2,3,4,6,9,12,18,36 (9 divisors, sum = 91).' }],
    hints: [
      'Loop `for (long long d = 1; d * d <= n; d++)`.',
      'When `n % d == 0`, add `d`, and only add `n / d` if `d != n / d`!',
    ],
    logicWalkthrough: [
      'Initialize `cnt = 0, sum = 0`.',
      'For `d = 1` while `d * d <= n`, if `n % d == 0`: add `1` to `cnt` and `d` to `sum`; if `d * d != n`, add `1` to `cnt` and `n / d` to `sum`.',
      'Print `cnt << " " << sum`.',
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
      { id: 't1', name: 'Square 36', input: '36\n', expectedOutput: '9 91' },
      { id: 't2', name: 'One', input: '1\n', expectedOutput: '1 1' },
      { id: 't3', name: 'Prime 999999937', input: '999999937\n', expectedOutput: '2 999999938', hidden: true },
    ],
  },
  {
    id: 'pm-1100-03',
    moduleId: 'math-1100-1300',
    order: 3,
    title: 'Prime Factorization Formatter',
    difficulty: 'Warmup',
    playlistRef: '1100–1300: Prime Powers',
    statement:
      'Factorize `n` (`2 <= n <= 10^12`) into primes in ascending order and print each factor as `p^e` separated by spaces.',
    inputFormat: 'One integer `n` (`2 <= n <= 10^12`).',
    outputFormat: 'Space-separated `p^e` tokens in ascending order of `p`.',
    constraintsText: '2 <= n <= 10^12',
    examples: [{ input: '360', output: '2^3 3^2 5^1' }],
    hints: [
      'Divide out all factors up to `p * p <= n` with a `while (n % p == 0)` loop.',
      'After the loop, if `n > 1`, print `n << "^1"` — that leftover is the single large prime!',
    ],
    logicWalkthrough: [
      'Loop `p = 2` while `p * p <= n`.',
      'Count exponent `e` while `n % p == 0`, printing `p^e` if `e > 0`.',
      'After loop, if `n > 1`, emit `n^1`.',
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
      { id: 't1', name: '360', input: '360\n', expectedOutput: '2^3 3^2 5^1' },
      { id: 't2', name: 'Prime 97', input: '97\n', expectedOutput: '97^1' },
      { id: 't3', name: 'Power of 2 * large prime', input: '7999999496\n', expectedOutput: '2^3 999999937^1', hidden: true },
    ],
  },
  {
    id: 'pm-1100-04',
    moduleId: 'math-1100-1300',
    order: 4,
    title: 'Fast Range Prime Queries',
    difficulty: 'Core',
    playlistRef: '1100–1300: Sieve + Prefix Sum',
    statement:
      'You are given `Q` queries `[L, R]`. For each query, output how many prime numbers exist inside `[L, R]`.',
    inputFormat: 'Line 1: `Q` (`1 <= Q <= 10^5`). Next `Q` lines: `L R` (`1 <= L <= R <= 10^6`).',
    outputFormat: 'For each query, print the count of primes in `[L, R]` on its own line.',
    constraintsText: '1 <= Q <= 10^5, 1 <= L <= R <= 10^6',
    examples: [{ input: '2\n1 10\n10 20', output: '4\n4', note: '[1..10] has {2,3,5,7}; [10..20] has {11,13,17,19}.' }],
    hints: [
      'Run the Sieve of Eratosthenes once up to `1000000`.',
      'Build a prefix sum array `pref[i] = pref[i - 1] + isPrime[i]` so each query answers in `O(1)` via `pref[R] - pref[L - 1]`.',
    ],
    logicWalkthrough: [
      'Sieve `isPrime[0..1000000]` in `O(M log log M)`.',
      'Build `pref[i]` = number of primes `<= i`.',
      'Answer each query `[L, R]` with `pref[R] - pref[L - 1]`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'Two ranges', input: '2\n1 10\n10 20\n', expectedOutput: '4\n4' },
      { id: 't2', name: '1 only', input: '2\n1 1\n2 2\n', expectedOutput: '0\n1' },
      { id: 't3', name: 'Up to 10^6', input: '2\n1 100\n999900 1000000\n', expectedOutput: '25\n8', hidden: true },
    ],
  },
  {
    id: 'pm-1100-05',
    moduleId: 'math-1100-1300',
    order: 5,
    title: 'Fast Modular Power (a^b mod 10^9+7)',
    difficulty: 'Core',
    playlistRef: '1100–1300: Binary Exponentiation',
    statement:
      'Compute `(a^b) % 1000000007` in `O(log b)` time. Treat `0^0` as `1`.',
    inputFormat: 'Two integers `a` and `b` (`0 <= a, b <= 10^18`).',
    outputFormat: 'Print `(a^b) % 1000000007`.',
    constraintsText: '0 <= a, b <= 10^18',
    examples: [{ input: '3 4', output: '81' }],
    hints: [
      'Reduce `a %= 1000000007` BEFORE squaring inside the loop!',
      'Loop `while (b > 0)`: if `b & 1LL`, multiply `res = res * a % MOD`, then square `a = a * a % MOD` and shift `b >>= 1`.',
    ],
    logicWalkthrough: [
      'Set `const long long MOD = 1000000007;` and `long long res = 1;`.',
      'Reduce `a %= MOD;` upfront.',
      'Run the 4-line binary exponentiation loop.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '3^4', input: '3 4\n', expectedOutput: '81' },
      { id: 't2', name: '0^0', input: '0 0\n', expectedOutput: '1' },
      { id: 't3', name: 'Huge exponent', input: '2 1000000000000000000\n', expectedOutput: '719476260', hidden: true },
    ],
  },
  {
    id: 'pm-1100-06',
    moduleId: 'math-1100-1300',
    order: 6,
    title: 'Last Digit of Huge Power',
    difficulty: 'Core',
    playlistRef: '1100–1300: Mod 10 Binary Expo',
    statement:
      'Given `a` and `b`, find the last decimal digit of `a^b` (using `0^0 = 1`).',
    inputFormat: 'Two integers `a` and `b` (`0 <= a, b <= 10^18`).',
    outputFormat: 'Print a single digit `0..9`.',
    constraintsText: '0 <= a, b <= 10^18',
    examples: [{ input: '1378 2', output: '4', note: '1378^2 ends in 4 (since 8^2 = 64).' }],
    hints: [
      'Last digit is just `a^b mod 10`!',
      'Binary exponentiation with `mod = 10` works identically for `0 <= b <= 10^18`.',
    ],
    logicWalkthrough: [
      'Set `res = 1`, `base = a % 10`.',
      'Run binary exponentiation mod `10` while `b > 0`.',
      'Print `res`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '1378^2', input: '1378 2\n', expectedOutput: '4' },
      { id: 't2', name: 'Zero exp', input: '12345 0\n', expectedOutput: '1' },
      { id: 't3', name: 'Large base & exp', input: '7777777777777 9876543210123\n', expectedOutput: '3', hidden: true },
    ],
  },
  {
    id: 'pm-1100-07',
    moduleId: 'math-1100-1300',
    order: 7,
    title: 'Distinct Prime Factor Sum Queries',
    difficulty: 'Core',
    playlistRef: '1100–1300: SPF Factoring',
    statement:
      'Given `Q` queries, each containing an integer `x` (`1 <= x <= 10^6`), print the sum of the **distinct** prime factors of `x` (or `0` for `x = 1`).',
    inputFormat: 'Line 1: `Q` (`1 <= Q <= 10^5`). Next `Q` lines: integer `x` (`1 <= x <= 10^6`).',
    outputFormat: 'Print the sum of distinct prime factors for each `x`.',
    constraintsText: '1 <= Q <= 10^5, 1 <= x <= 10^6',
    examples: [{ input: '2\n12\n30', output: '5\n10', note: '12 = 2^2 * 3 -> 2+3=5; 30 = 2*3*5 -> 2+3+5=10.' }],
    hints: [
      'Precompute Smallest Prime Factor `spf[x]` for `1..1000000` with a sieve.',
      'For each `x`, keep peeling `p = spf[x]`: add `p` once, then `while (x % p == 0) x /= p;`.',
    ],
    logicWalkthrough: [
      'Precompute `spf[1..1000000]`.',
      'For each query `x > 1`, grab `p = spf[x]`, add `p` to sum, and divide out all powers of `p`.',
      'Print the accumulated sum.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: '12 and 30', input: '2\n12\n30\n', expectedOutput: '5\n10' },
      { id: 't2', name: 'x=1 and prime', input: '2\n1\n997\n', expectedOutput: '0\n997' },
      { id: 't3', name: 'Powers & large', input: '3\n64\n999999\n1000000\n', expectedOutput: '2\n71\n7', hidden: true },
    ],
  },
  {
    id: 'pm-1100-08',
    moduleId: 'math-1100-1300',
    order: 8,
    title: 'Numbers With Exactly 3 Divisors',
    difficulty: 'Core',
    playlistRef: '1100–1300: Prime Squares',
    statement:
      'Count how many positive integers `<= N` have **exact divisor count equal to 3**.',
    inputFormat: 'One integer `N` (`1 <= N <= 10^12`).',
    outputFormat: 'Print the count of numbers `<= N` having exactly 3 divisors.',
    constraintsText: '1 <= N <= 10^12',
    examples: [{ input: '10', output: '2', note: '4 (1,2,4) and 9 (1,3,9) are the only integers <= 10 with 3 divisors.' }],
    hints: [
      'Which numbers have `(e1 + 1)(e2 + 1)... = 3`? Since `3` is prime, there can only be ONE prime factor `p^2`!',
      'So a number has 3 divisors if and only if it is the square of a prime `p^2 <= N`, i.e. prime `p <= floor(sqrt(N))`!',
    ],
    logicWalkthrough: [
      'Find `limit = floor(sqrt(N))` safely (adjust by +/-1 around `sqrtl(N)` if needed).',
      'Run Sieve of Eratosthenes up to `limit` (`<= 10^6`).',
      'Count all primes `<= limit`.',
    ],
    starterCode: `#include <cmath>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    long long n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'N=10', input: '10\n', expectedOutput: '2' },
      { id: 't2', name: 'N=3', input: '3\n', expectedOutput: '0' },
      { id: 't3', name: 'N=10^12', input: '1000000000000\n', expectedOutput: '78498', hidden: true },
    ],
  },
  {
    id: 'pm-1100-09',
    moduleId: 'math-1100-1300',
    order: 9,
    title: 'Multiply by 2 or 3 Equalizer',
    difficulty: 'Mastery',
    playlistRef: '1100–1300: Core Radical Reduction',
    statement:
      'You are given `n` positive integers. In one operation you may multiply any single element by `2` or by `3`. Can you make ALL `n` elements equal after some number of moves?',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers (`1 <= a[i] <= 10^9`).',
    outputFormat: 'Print `YES` if all elements can become identical, otherwise `NO`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '4\n50 75 150 100', output: 'YES', note: 'Dividing out all 2s and 3s turns every number into 25!' }],
    hints: [
      'Multiplying by `2` and `3` never changes any prime factor `>= 5`!',
      'Divide EVERY number by `2` and `3` completely (`while (x % 2 == 0) x /= 2; while (x % 3 == 0) x /= 3;`). They can match iff every reduced number equals the same core value!',
    ],
    logicWalkthrough: [
      'Strip all factors of `2` and `3` from every `a[i]`.',
      'Check if all stripped remainders are identical.',
      'Print `YES` if identical, else `NO`.',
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
      { id: 't1', name: 'Core 25', input: '4\n50 75 150 100\n', expectedOutput: 'YES' },
      { id: 't2', name: 'Different cores', input: '3\n10 15 25\n', expectedOutput: 'NO' },
      { id: 't3', name: 'All powers of 2 and 3', input: '4\n1 6 12 243\n', expectedOutput: 'YES', hidden: true },
    ],
  },
  {
    id: 'pm-1100-10',
    moduleId: 'math-1100-1300',
    order: 10,
    title: 'Coprime Adjacent Repair Count',
    difficulty: 'Mastery',
    playlistRef: '1100–1300: GCD Construction',
    statement:
      'You want every adjacent pair `(a[i], a[i + 1])` in an array of `n` positive integers to be coprime (`gcd(a[i], a[i + 1]) == 1`). Find the minimum number of extra positive integers you need to insert into the array so all adjacent pairs become coprime.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers (`1 <= a[i] <= 10^9`).',
    outputFormat: 'Print the minimum number of insertions needed.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '4\n2 4 3 9', output: '2', note: 'Insert 1 between (2,4) and 1 between (3,9) -> gcd(x,1)=1 always!' }],
    hints: [
      'Think: why would you EVER need more than 1 number inserted between `a[i]` and `a[i + 1]`?',
      'Inserting `1` makes `gcd(a[i], 1) = 1` AND `gcd(1, a[i + 1]) = 1`! So you only need 1 insertion per adjacent pair where `gcd(a[i], a[i + 1]) > 1`.',
    ],
    logicWalkthrough: [
      'Read the array `a[0..n-1]`.',
      'Count indices `i` (`0 <= i < n - 1`) with `std::gcd(a[i], a[i + 1]) > 1`.',
      'Print the count.',
    ],
    starterCode: `#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    return 0;
}`,
    cpTemplateCode: FAST_TEMPLATE,
    testCases: [
      { id: 't1', name: 'Two bad pairs', input: '4\n2 4 3 9\n', expectedOutput: '2' },
      { id: 't2', name: 'Already coprime', input: '4\n2 3 4 5\n', expectedOutput: '0' },
      { id: 't3', name: 'All evens', input: '5\n6 10 14 22 26\n', expectedOutput: '4', hidden: true },
    ],
  },
];
