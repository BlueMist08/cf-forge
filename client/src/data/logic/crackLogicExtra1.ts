import { CrackLogicStep } from '../types';

/**
 * Additional 34 3-step pre-code Crack the Logic MCQ puzzles across Modules 0–9.
 */
export const CRACK_LOGIC_EXTRA_1: Record<string, CrackLogicStep[]> = {
  // ---- M0 (+3) ----
  'p-m0-06': [
    {
      stage: 'Small Example',
      prompt: 'Can sides `3, 4, 8` form a triangle with positive area?',
      options: ['Yes, because 3 > 0', 'No, because 3 + 4 = 7 <= 8', 'Yes, because 4 + 8 > 3', 'Only if sorted'],
      correctIndex: 1,
      explanation: 'Two shorter sides `3 + 4` cannot even bridge a length-`8` base!',
    },
    {
      stage: 'Key Observation',
      prompt: 'Which condition guarantees positive triangle area for ALL three orderings?',
      options: [
        '`a + b >= c`',
        '`a == b || b == c`',
        '`a + b > c && b + c > a && a + c > b`',
        '`a * b > c`',
      ],
      correctIndex: 2,
      explanation: 'Strict triangle inequality on all three pairs handles arbitrary input order cleanly.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'With `a = 10^9, b = 10^9`, what happens if you add `a + b` as `int`?',
      options: ['Works up to 4e9', '2e9 fits in `int`, `3e9` overflows — use `long long` for safety', 'Division by zero', 'Returns negative'],
      correctIndex: 1,
      explanation: '`2×10^9` is close to `INT_MAX` (`2.147×10^9`), so `long long` prevents overflow on `a + b`.',
    },
  ],
  'p-m0-07': [
    {
      stage: 'Small Example',
      prompt: 'Which of `{1900, 2000, 2024}` are leap years?',
      options: ['All three', '2000 and 2024 only (`1900 % 100 == 0` but not `% 400`)', '1900 and 2024', '2000 only'],
      correctIndex: 1,
      explanation: 'Century years like `1900` are NOT leap years unless divisible by `400` (`2000`).',
    },
    {
      stage: 'Key Observation',
      prompt: 'Which boolean expression accurately encodes the Gregorian leap-year rule?',
      options: [
        '`y % 4 == 0`',
        '`y % 400 == 0 || (y % 4 == 0 && y % 100 != 0)`',
        '`y % 100 == 0 && y % 4 == 0`',
        '`y % 4 == 0 && y % 400 != 0`',
      ],
      correctIndex: 1,
      explanation: 'Either divisible by `400`, OR divisible by `4` while excluding century years (`% 100 != 0`).',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Suppose a student writes `y % 4 == 0 && y % 100 != 0 || y % 400 == 0`. Why should you add parentheses?',
      options: [
        '`&&` has higher precedence than `||`, so parens prevent misreading',
        '`%` requires floats',
        '`||` binds tighter than `&&`',
        'Years > 9999 overflow `int`',
      ],
      correctIndex: 0,
      explanation: 'Explicit parentheses around `(y % 4 == 0 && y % 100 != 0)` make priority unmistakable.',
    },
  ],
  'p-m0-10': [
    {
      stage: 'Small Example',
      prompt: 'Do `[1, 5]` and `[5, 9]` count as overlapping under closed intervals?',
      options: ['No, interior is empty', 'Yes (`OVERLAP`) because point `5` belongs to both', 'Only if `s1 < s2`', 'Cannot tell'],
      correctIndex: 1,
      explanation: 'Closed intervals share endpoint `5`, and `max(1, 5) <= min(5, 9)` (`5 <= 5`) is true.',
    },
    {
      stage: 'Key Observation',
      prompt: 'What is the intersection `[L, R]` of `[s1, e1]` and `[s2, e2]`?',
      options: [
        '`[min(s1, s2), max(e1, e2)]`',
        '`[s1 + s2, e1 + e2]`',
        '`[max(s1, s2), min(e1, e2)]` — overlaps iff `L <= R`',
        '`s2 - e1`',
      ],
      correctIndex: 2,
      explanation: 'Both meetings are active simultaneously starting at `max(s1, s2)` until `min(e1, e2)`.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Why does checking ONLY `s1 <= s2 && s2 <= e1` fail?',
      options: [
        'It forgets symmetric case `[s2, e2]` starting BEFORE `[s1, e1]`',
        '`<=` is slower than `<`',
        '`s` can exceed `10^18`',
        'Endpoints never touch',
      ],
      correctIndex: 0,
      explanation: '`max(s1, s2) <= min(e1, e2)` is completely symmetric — interval order never matters!',
    },
  ],

  // ---- M1 (+3) ----
  'p-m1-03': [
    {
      stage: 'Small Example',
      prompt: 'What does `0!` equal mathematically and in combinatorics?',
      options: ['0', '1', '-1', 'Undefined'],
      correctIndex: 1,
      explanation: 'There is `1` way (empty product) to arrange zero objects: `0! = 1`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Starting `fact = 1` and looping `for (int i = 1; i <= n; i++) fact *= i;` handles `n = 0` by:',
      options: ['Crashing', 'Running 0 iterations and printing initial `1` cleanly', 'Printing `0`', 'Requiring an `if` branch'],
      correctIndex: 1,
      explanation: 'When `n == 0`, the loop condition `1 <= 0` is false immediately, leaving `fact == 1`!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Roughly how big is `20!`, and what C++ type is mandatory?',
      options: ['`2.4 × 10^18` -> requires 64-bit `long long`', '`2 × 10^9` -> `int` works', '`10^25` -> overflows `long long`', '`10^6`'],
      correctIndex: 0,
      explanation: '`13!` already overflows 32-bit `int`; `20!` (~`2.43×10^18`) fits safely inside signed 64-bit `long long` (`9.22×10^18`).',
    },
  ],
  'p-m1-04': [
    {
      stage: 'Small Example',
      prompt: 'Tracing `rev = 0` on `n = 120`, what happens on the first digit (`120 % 10 = 0`)?',
      options: ['Leading zero breaks loop', '`rev = 0 * 10 + 0 = 0`, naturally dropping trailing zeros', 'Prints `021`', 'Infinite loop'],
      correctIndex: 1,
      explanation: '`0 * 10 + d` keeps leading zeros dropped cleanly as a numeric value `21`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Which two lines peel and append the units digit inside `while (n > 0)`?',
      options: [
        '`rev = rev * 10 + (n % 10); n /= 10;`',
        '`rev += n / 10; n %= 10;`',
        '`rev = rev * 10 + (n / 10); n /= 10;`',
        '`rev ^= n % 10; n >>= 1;`',
      ],
      correctIndex: 0,
      explanation: '`% 10` extracts the rightmost digit and `/ 10` removes it in base 10.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'For `n = 1999999999` (`<= 10^9`), what happens if `rev` is stored as a 32-bit `int`?',
      options: ['Fits easily', '`9999999991 > 2.14×10^9` overflows `int` — declare `long long rev = 0;`', '`% 10` fails on 9', 'Gives 0'],
      correctIndex: 1,
      explanation: 'Reversing a 10-digit integer `<= 10^9` (e.g. `1999999999`) produces up to `~10^10`, overflowing 32-bit `int`!',
    },
  ],
  'p-m1-10': [
    {
      stage: 'Small Example',
      prompt: 'What does `7 ^ 3 ^ 9 ^ 7 ^ 3` simplify to?',
      options: ['19', '9 (since `7^7 = 0` and `3^3 = 0`)', '0', '1'],
      correctIndex: 1,
      explanation: 'Every paired ID cancels via `x ^ x == 0`, leaving `0 ^ 9 = 9`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Can we compute the answer using `O(1)` extra memory without sorting or storing an array?',
      options: [
        'No, sorting is mandatory',
        'Yes: keep `ans = 0` and XOR each streamed integer `ans ^= x;`',
        'Yes, sum and divide by `n`',
        'Only if sorted',
      ],
      correctIndex: 1,
      explanation: 'XOR is commutative and associative, so input order makes zero difference.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Does initializing `int ans = 0;` fail when the unique unpaired sensor ID itself is `0`?',
      options: ['Yes, prints empty', 'No — pairs cancel to `0`, and `0 ^ 0 == 0` correctly outputs `0`', 'Must initialize `ans = -1`', 'Overflows `int`'],
      correctIndex: 1,
      explanation: '`0` is the XOR identity element (`a ^ 0 == a`), even when `a = 0`.',
    },
  ],

  // ---- M2 (+3) ----
  'p-m2-03': [
    {
      stage: 'Small Example',
      prompt: 'How many crates of capacity `5` are needed for `items = 12` vs `items = 10`?',
      options: ['2 and 2', '3 and 2', '3 and 3', '2 and 1'],
      correctIndex: 1,
      explanation: '`ceil(12/5) = 3` (since 2 crates hold 10 < 12) and `ceil(10/5) = 2`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Which integer-only expression equals `ceil(items / cap)` without float rounding bugs?',
      options: [
        '`items / cap + 1`',
        '`(items + cap - 1) / cap`',
        '`ceil((double)items / cap)` for `10^12`',
        '`(items + cap) / cap`',
      ],
      correctIndex: 1,
      explanation: 'Adding `cap - 1` bumps any non-zero remainder (`1..cap-1`) into the next integer quotient while keeping exact multiples unchanged!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What happens if `items = 0` (`cap = 5`) with `(items + cap - 1) / cap`?',
      options: ['Prints 1 by mistake', '`(0 + 4) / 5 = 0` crates cleanly — zero special case needed', 'Divides by zero', 'Returns negative'],
      correctIndex: 1,
      explanation: 'For `items = 0, cap >= 1`, `(cap - 1) / cap == 0` holds automatically; just use `long long` so `items + cap` fits `10^12`.',
    },
  ],
  'p-m2-05': [
    {
      stage: 'Small Example',
      prompt: 'In `[4, 15]`, how many multiples of `3` exist (`6, 9, 12, 15`)?',
      options: ['3', '4', '5', '12'],
      correctIndex: 1,
      explanation: '`15 / 3 - (4 - 1) / 3 = 5 - 1 = 4`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Why does the inclusion-exclusion formula `R / K - (L - 1) / K` run in `O(1)`?',
      options: [
        'Each `[1..X]` prefix holds exact count `floor(X / K)` of multiples of `K`',
        'It loops from `L` to `R` in steps of `K`',
        'Only works when `K` is prime',
        'Uses binary search',
      ],
      correctIndex: 0,
      explanation: 'Prefix counting (`f(R) - f(L - 1)`) eliminates iteration completely even for `R = 10^12`!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What happens if a student accidentally computes `R / K - L / K` instead of `(L - 1) / K`?',
      options: ['Under-counts by 1 whenever `L` itself is divisible by `K`', 'Over-counts when `R` is odd', 'Gives negative count', 'Hits TLE'],
      correctIndex: 0,
      explanation: 'Closed left endpoint `L` is INCLUDED, so only `[1..L-1]` may be subtracted.',
    },
  ],
  'p-m2-06': [
    {
      stage: 'Small Example',
      prompt: 'How many trailing zeros does `10!` have (`10! = 3628800`)?',
      options: ['1', '2 (`5` and `10`)', '5', '10'],
      correctIndex: 1,
      explanation: 'Factors of `5` in `1..10` come from `5` and `10`, giving `2` trailing zeros.',
    },
    {
      stage: 'Key Observation',
      prompt: 'For `n = 25`, why are there `6` trailing zeros instead of `25 / 5 = 5`?',
      options: [
        '`25 = 5 × 5` contributes TWO factors of `5` (`25/5 + 25/25 = 5 + 1 = 6`)',
        '`25` is odd',
        'Factors of `2` run out',
        '`10` adds a third zero',
      ],
      correctIndex: 0,
      explanation: 'Powers of 5 (`25, 125, ...`) contribute extra fives counted by looping `n /= 5; ans += n;`.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Why is `while (n >= 5) { n /= 5; ans += n; }` safer than multiplying `p *= 5` in `while (p <= n)`?',
      options: [
        'Multiplying `p *= 5` near `n = 10^9` (or `10^18`) can overflow `p` before exiting the loop!',
        '`n /= 5` loses remainders',
        '`p *= 5` skips `25`',
        'Division is faster than multiplication',
      ],
      correctIndex: 0,
      explanation: 'Shrinking `n /= 5` never overflows regardless of `n` size.',
    },
  ],

  // ---- M3 (+3) ----
  'p-m3-02': [
    {
      stage: 'Small Example',
      prompt: 'For `a = [1, 2, 3, 4, 5]` rotated left by `k = 2`, which element ends up at index `0`?',
      options: ['a[3] = 4', 'a[2] = 3', 'a[1] = 2', 'a[4] = 5'],
      correctIndex: 1,
      explanation: 'Shifting elements left by 2 places `a[2] = 3` at the front: `[3, 4, 5, 1, 2]`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Which index formula directly outputs element `i` of the `k`-left-rotated array?',
      options: ['`a[(i - k + n) % n]`', '`a[(i + k) % n]`', '`a[(i * k) % n]`', '`a[n - 1 - i]`'],
      correctIndex: 1,
      explanation: 'Element moving into slot `i` started `k` slots to the right modulo `n`!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'If `n = 4` and `k = 10^9`, what must you do BEFORE indexing `i + k`?',
      options: ['Nothing, `k` fits in `int`', 'Reduce `k %= n` so `k` wraps into `[0, n-1]`', 'Sort the array', 'Use `unordered_map`'],
      correctIndex: 1,
      explanation: 'Reducing `k %= n` avoids both overflow in `(int)i + k` and redundant full rotations.',
    },
  ],
  'p-m3-07': [
    {
      stage: 'Small Example',
      prompt: 'Can `"aab"` and `"abb"` be anagrams?',
      options: ['Yes, same length and letter set `{a, b}`', 'No, frequency of `a` is 2 vs 1', 'Yes if sorted uniquely', 'Only case-insensitive'],
      correctIndex: 1,
      explanation: 'Anagrams require matching letter counts, not just distinct character sets.',
    },
    {
      stage: 'Key Observation',
      prompt: 'How fast can we compare letter frequencies of two lowercase strings `s` and `t`?',
      options: [
        '`O(|s| log |s|)` sort vs `O(|s| + 26)` fixed array `cnt[26]`',
        'Nested loop `O(|s|^2)`',
        'Only possible with `map<string, int>`',
        'Requires BFS',
      ],
      correctIndex: 0,
      explanation: 'Adding `+1` for `s[i]` and `-1` for `t[i]` into `int cnt[26] = {};` validates anagrams in linear `O(N)` time and `O(1)` memory.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What happens if you loop `for (i = 0; i < s.size(); i++)` indexing `t[i]` without checking lengths first?',
      options: ['Automatic padding', 'Out-of-bounds read/wrong result when `s.size() != t.size()`!', 'Compiler error', 'Works for odd lengths'],
      correctIndex: 1,
      explanation: 'If `s.size() != t.size()`, immediately output `NO` and exit!',
    },
  ],
  'p-m3-10': [
    {
      stage: 'Small Example',
      prompt: 'In `[1, 7, 3, 6, 5, 6]`, at `i = 3` (`a[3] = 6`), what are the left and right sums?',
      options: ['Left = 11, Right = 11 -> Pivot is `3`', 'Left = 17, Right = 11', 'Left = 1, Right = 11', 'No pivot'],
      correctIndex: 0,
      explanation: '`1 + 7 + 3 = 11` and `5 + 6 = 11`, so index `3` balances strictly excluding `a[3]`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Given `total = sum(a)` and running `leftSum` before index `i`, what equals `rightSum`?',
      options: ['`total - leftSum`', '`total - leftSum - a[i]`', '`leftSum - a[i]`', '`total / 2`'],
      correctIndex: 1,
      explanation: 'Total splits cleanly into `leftSum + a[i] + rightSum`, giving `rightSum` in `O(1)`.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What are `leftSum` at `i = 0` and what type should hold sums when `|a[i]| <= 10^9`?',
      options: [
        '`leftSum = a[0]` and `int`',
        '`leftSum = 0` (empty left subarray) and `long long` (`10^5 × 10^9 = 10^14`)',
        'Index 0 can never be pivot',
        'Requires sorting first',
      ],
      correctIndex: 1,
      explanation: 'At `i = 0`, left sum is `0` (so if `total - a[0] == 0`, index `0` IS a valid pivot!), and sums require `long long`.',
    },
  ],

  // ---- M4 (+4) ----
  'p-m4-03': [
    {
      stage: 'Small Example',
      prompt: 'Given `[3, 10, 4, 8, 2]` and `k = 2`, which elements give the max sum?',
      options: ['`10 + 8 = 18`', '`3 + 10 = 13`', '`8 + 4 = 12`', '`10 + 2 = 12`'],
      correctIndex: 0,
      explanation: 'Sorting descending picks the top `k` largest scores `[10, 8] -> 18`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Which STL sort call puts largest numbers first cleanly in one line?',
      options: [
        '`sort(a.begin(), a.end());`',
        '`sort(a.rbegin(), a.rend());`',
        '`unique(a.begin(), a.end());`',
        '`reverse(a.begin(), a.end());`',
      ],
      correctIndex: 1,
      explanation: 'Reverse iterators `rbegin()/rend()` sort descending cleanly without writing a custom comparator.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'If `k = 10^5` and all scores equal `10^9`, what happens if `ans` is `int` (and what if all numbers are negative)?',
      options: [
        'Skip negatives and keep `int`',
        'Sum reaches `10^14` (needs `long long`), AND even negative top-K values MUST be added (don’t clamp `< 0`!)',
        'Always take `max(0, ans)`',
        '`k` cannot equal `n`',
      ],
      correctIndex: 1,
      explanation: 'You must pick EXACTLY `k` scores even when all are negative (`[-5, -1, -10], k=2 -> -6`)!',
    },
  ],
  'p-m4-04': [
    {
      stage: 'Small Example',
      prompt: 'Sort `(Bob, 80)`, `(Zed, 95)`, `(Alice, 95)` by score desc, then name asc:',
      options: ['Bob, Alice, Zed', 'Zed, Alice, Bob', 'Alice, Zed, Bob', 'Alice, Bob, Zed'],
      correctIndex: 2,
      explanation: 'Score 95 beats 80; between Zed and Alice (tied at 95), `Alice < Zed` alphabetically.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Why does storing `{-score, name}` in `vector<pair<int, string>>` work with default `sort()`?',
      options: [
        'Higher positive score becomes MORE negative (`-95 < -80`), while `.second` (`name`) breaks ties ascending!',
        '`pair` compares `.second` first',
        'Negating reverses alphabetical order too',
        'Only works for positive integers',
      ],
      correctIndex: 0,
      explanation: 'Tuple/pair default `<` compares `.first` ascending (`-score`), then `.second` ascending (`name`).',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What pitfall breaks custom comparators `(a, b) -> bool` on equal elements in `std::sort`?',
      options: [
        'Returning `<=` or `>=` (violates strict weak ordering and can segfault!)',
        'Using `string` inside `pair`',
        'Passing by `const&`',
        'Calling `sort` twice',
      ],
      correctIndex: 0,
      explanation: 'Strict weak ordering demands returning `false` when two elements compare equal (`<` or `>`, never `<=`).',
    },
  ],
  'p-m4-08': [
    {
      stage: 'Small Example',
      prompt: 'For stream `[3, 2, 1, 5, 6, 4]` and `k = 3`, what does a size-3 min-heap keep inside at the end?',
      options: ['`{1, 2, 3}` -> top is 1', '`{4, 5, 6}` -> top is `4` (3rd largest!)', '`{3, 5, 6}`', '`{6}` only'],
      correctIndex: 1,
      explanation: 'Every time size exceeds `k = 3`, the smallest candidate is popped, leaving `{4, 5, 6}` with minimum `4` at `top()`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Why use a MIN-heap for K-th LARGEST (instead of a default max-heap)?',
      options: [
        'Because `pq.top()` sits at the **cutoff boundary** (`k`-th largest), evicting tiny numbers in `O(log k)`!',
        'Max-heap takes `O(N^2)`',
        'Default `priority_queue<int>` is a min-heap',
        'Min-heap automatically deduplicates',
      ],
      correctIndex: 0,
      explanation: '`greater<long long>` puts the smallest of the top-`k` group at `.top()` for instant inspection/eviction.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'In `n = 5, k = 2` on `[5, 5, 3, 2, 1]`, should duplicates be deduplicated before finding 2nd largest?',
      options: ['Yes, answer is `3`', 'No — k-th largest counts multiplicity, so `{5, 5}` yields `5`', 'Pop only strict `<`', 'Sort instead'],
      correctIndex: 1,
      explanation: 'Standard stream k-th largest keeps duplicates (`5` is both 1st and 2nd largest).',
    },
  ],
  'p-m4-10': [
    {
      stage: 'Small Example',
      prompt: 'For `a = [3, 3, 3, 3]` and target `X = 6`, how many pairs `(i < j)` sum to `6`?',
      options: ['3', '4', '6 (`4 * 3 / 2`)', '12'],
      correctIndex: 2,
      explanation: 'Every pair among the 4 threes sums to `6`: `C(4, 2) = 6`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Scanning left-to-right at value `x`, which map lookup counts ALL valid earlier partners `a[i]` in `O(log n)`?',
      options: ['`ans += seen[X - x]; seen[x]++;`', '`seen[x]++; ans += seen[X - x];`', '`seen[x] = X - x;`', '`ans = seen.size();`'],
      correctIndex: 0,
      explanation: 'Adding `seen[X - x]` BEFORE inserting `x` enforces `i < j` strictly (no self-pairing when `2 * x == X`)!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'If `n = 10^5` and all elements satisfy `a[i] + a[j] == X`, what happens to `int ans`?',
      options: [
        'Fits in `int` (~5×10^4)',
        'Max pairs is `10^5 * (10^5 - 1) / 2 ~ 5×10^9`, which overflows `int` — store `ans` in `long long`!',
        'Map throws exception',
        'Negative numbers fail in `map`',
      ],
      correctIndex: 1,
      explanation: '`C(10^5, 2) ≈ 5×10^9 > INT_MAX`, so both frequency counts/sums and keys should be `long long`.',
    },
  ],

  // ---- M5 (+4) ----
  'p-m5-02': [
    {
      stage: 'Small Example',
      prompt: 'Factoring `n = 36`, what divisor pairs `(d, 36 / d)` have `d <= sqrt(36)`?',
      options: ['(1,36),(2,18),(3,12),(4,9),(6,6) -> 9 divisors', '10 divisors (`6` counted twice)', '6 divisors', '5 divisors'],
      correctIndex: 0,
      explanation: 'Each `d < sqrt(n)` gives 2 distinct divisors (`d` and `n/d`), whereas `d * d == n` adds ONLY `1`!',
    },
    {
      stage: 'Key Observation',
      prompt: 'Why is looping `d = 1..n` TLE for `n = 10^12`, while `d * d <= n` is instant?',
      options: [
        '`sqrt(10^12) = 10^6` iterations (~2ms) vs `10^12` (~hours!)',
        '`10^12` has at most 2 divisors',
        'Divisors only exist up to `100`',
        '`n % d` works faster in `double`',
      ],
      correctIndex: 0,
      explanation: 'Every divisor pair straddles `sqrt(n)`, cutting runtime from `10^12` to `10^6` operations!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Inside `for (long long d = 1; d * d <= n; d++)`, why is `long long d` MANDATORY instead of `int d`?',
      options: [
        '`d * d` is `int * int`, overflowing before comparison once `d >= 46341`, turning `d * d` negative -> infinite loop!',
        '`n` cannot be divided by `int`',
        '`d = 0` starts loop',
        '`sqrt(10^12)` exceeds `int`',
      ],
      correctIndex: 0,
      explanation: 'Even though `d <= 10^6` fits in `int`, `d * d` hits `10^12` and overflows signed 32-bit `int`!',
    },
  ],
  'p-m5-03': [
    {
      stage: 'Small Example',
      prompt: 'Running Sieve of Eratosthenes up to `n = 10`, what are the primes (`>= 2`)?',
      options: ['1, 2, 3, 5, 7 -> 5', '2, 3, 5, 7 -> 4', '2, 3, 5, 7, 9 -> 5', '2, 5, 7 -> 3'],
      correctIndex: 1,
      explanation: '`1` is NOT prime, and `9` is crossed out as `3 * 3`, leaving 4 primes.',
    },
    {
      stage: 'Key Observation',
      prompt: 'When crossing multiples of prime `p`, why can the inner loop start at `m = p * p` instead of `2 * p`?',
      options: [
        'Any multiple `k * p` with `k < p` already had a smaller prime factor `< p` and was crossed off earlier!',
        '`2 * p` is prime',
        'To skip even primes',
        'Faster cache alignment only',
      ],
      correctIndex: 0,
      explanation: 'Starting at `p * p` is both exact and drops work dramatically for large primes `p`!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'With `n = 10^6`, `p = 1000` -> `p * p = 10^6`, what if `p = 46349` (larger sieve) or `p * p <= n`?',
      options: [
        'Cast `1LL * p * p` when starting inner multiples so `p * p` can never overflow 32-bit `int`',
        'Initialize `isPrime[1] = true`',
        'Stop outer loop at `n / 2`',
        'Return `n / ln(n)`',
      ],
      correctIndex: 0,
      explanation: '`1LL * p * p` protects inner loop start, and explicitly setting `isPrime[0] = isPrime[1] = false` prevents `n = 1` returning `1`.',
    },
  ],
  'p-m5-07': [
    {
      stage: 'Small Example',
      prompt: 'How many **distinct** prime factors does `n = 360` (`2^3 * 3^2 * 5`) have?',
      options: ['6', '3 (`2, 3, 5`)', '24', '2'],
      correctIndex: 1,
      explanation: 'Count each distinct prime factor ONCE (`while (n % p == 0) n /= p;`) rather than adding exponents.',
    },
    {
      stage: 'Key Observation',
      prompt: 'After testing `p = 2..sqrt(n)` and dividing out all small prime powers, what is a leftover `n > 1` guaranteed to be?',
      options: ['Always composite', 'One remaining **prime factor** strictly greater than original `sqrt(n)` -> `cnt++`', 'Equal to `0`', 'A power of `2`'],
      correctIndex: 1,
      explanation: 'A number `n` can have at most ONE prime factor `> sqrt(n)` — if any remains after dividing all factors `<= sqrt(n)`, it is prime!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'For `n = 1` vs `n = 999999999989` (a large prime `~10^12`), what does our algorithm output?',
      options: ['`0` for `n = 1`; `1` (via the `if (n > 1) cnt++;` tail check!) for large primes', '`1` and `0`', 'TLE on large prime', '`2` for both'],
      correctIndex: 0,
      explanation: 'Omitting `if (n > 1) cnt++;` wrongly outputs `0` for EVERY prime number!',
    },
  ],
  'p-m5-09': [
    {
      stage: 'Small Example',
      prompt: 'Evaluate `(3 - 10) mod 5` in canonical `[0, 4]` vs raw C++ `%`:',
      options: ['C++ gives `-2`, canonical is `3`', 'C++ gives `3`', 'Both give `2`', 'Both give `-2`'],
      correctIndex: 0,
      explanation: 'In C++, negative dividends keep a negative remainder (`-7 % 5 == -2`), whereas `((-2) + 5) % 5 == 3`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Which expression always lands `(a - b) mod m` inside `[0, m - 1]`?',
      options: [
        '`(a - b) % m`',
        '`((a % m - b % m) % m + m) % m`',
        '`abs(a - b) % m`',
        '`(a + b) % m`',
      ],
      correctIndex: 1,
      explanation: 'Reducing `a % m` and `b % m` BEFORE subtracting prevents `10^18 - (-10^18) = 2×10^18` (and larger) overflow, and `+ m) % m` lifts negatives cleanly!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'If `a = 10^18` and `b = -9×10^18`, what happens if you write `(a - b) % m` first?',
      options: ['Nothing', 'Signed `long long` subtraction overflows `9.22×10^18` BEFORE `% m` ever runs!', '`% m` returns `m`', 'Only fails for `m = 1`'],
      correctIndex: 1,
      explanation: 'Modulo each operand (`a % m`, `b % m`) first so difference lies inside `(-2m, 2m)`!',
    },
  ],

  // ---- M6 (+4) ----
  'p-m6-02': [
    {
      stage: 'Small Example',
      prompt: 'Meetings `[1, 10]`, `[2, 4]`, `[4, 7]`, `[7, 10]` — what is the maximum count?',
      options: ['1 (`[1, 10]`)', '2', '3 (`[2, 4], [4, 7], [7, 10]`)', '4'],
      correctIndex: 2,
      explanation: 'Greedy must skip the early-starting `[1, 10]` because picking earliest-finishing meetings frees the timeline sooner!',
    },
    {
      stage: 'Key Observation',
      prompt: 'Which sorting key ALWAYS leads to the optimal non-overlapping schedule?',
      options: [
        'Earliest **start time** ascending',
        'Shortest duration (`end - start`) ascending',
        'Earliest **finish time (`end`)** ascending',
        'Latest finish time descending',
      ],
      correctIndex: 2,
      explanation: 'By an exchange argument, finishing as early as possible never blocks more future meetings than any other choice.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'When meeting A ends at `t` and meeting B starts at `t`, should you check `s > lastEnd` or `s >= lastEnd`?',
      options: ['`s > lastEnd`', '`s >= lastEnd` (endpoint-touching allowed) + init `lastEnd = -1`', 'Init `lastEnd = 0` if `start = 0` allowed!', 'Reject touching endpoints'],
      correctIndex: 1,
      explanation: 'Initialize `lastEnd = -1` (since `0 <= start`), and use `s >= lastEnd` so `t == t` chains cleanly!',
    },
  ],
  'p-m6-04': [
    {
      stage: 'Small Example',
      prompt: 'With `h = [1, 8, 6, 2, 5]` (indices `0..4`), which pair `(l, r)` traps the most water?',
      options: ['`l = 0, r = 4` -> `4 × 1 = 4`', '`l = 1, r = 4` -> `(4 - 1) × min(8, 5) = 15`', '`l = 1, r = 2` -> `6`', '`l = 1, r = 3` -> `4`'],
      correctIndex: 1,
      explanation: 'Starting wide at `(0, 4)` moves the shorter left wall `1` to `8`, then finds `(1, 4)` with area `15`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'At `(l, r)` with `h[l] < h[r]`, why is moving `r--` useless while moving `l++` never loses the optimum?',
      options: [
        'Any partner `< r` paired with `l` has SMALLER width AND height still capped `<= h[l]`, so it can never beat `(l, r)`!',
        '`h` is sorted ascending',
        'The taller wall always beats all others',
        '`min` is associative',
      ],
      correctIndex: 0,
      explanation: 'Since `(l, r)` already achieved the best possible area using shorter wall `h[l]` at max width, we can safely discard `l` (`l++`)!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'With `n = 2` and `h = [10^9, 10^9]`, wait `n = 10^5` and `h = [10^9, ..., 10^9]`, what overflows if you write `(r - l) * min(h[l], h[r])`?',
      options: ['Fits in `int`', 'Multiplying `(int)width * (int)height` hits `10^14` -> cast `1LL * (r - l) * min(...)`', 'Division by zero', '`l == r` crashes'],
      correctIndex: 1,
      explanation: 'Cast `1LL *` before multiplying `(r - l)` and height, and loop strictly `while (l < r)`!',
    },
  ],
  'p-m6-08': [
    {
      stage: 'Small Example',
      prompt: 'In `[2, 1, 3, 4, 1, 1]` with limit `K = 7`, what is the longest valid subarray?',
      options: ['`[2, 1, 3]` -> length 3', '`[3, 4]` -> length 2', '`[4, 1, 1]` -> length 3', '`[1, 3, 4]` -> 8 > 7'],
      correctIndex: 0,
      explanation: 'Sliding window expands `r` and shrinks `l` whenever `sum > K`, keeping max `r - l + 1 = 3`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Why does the Two-Pointer sliding window (`l` never moves backward) work here?',
      options: [
        'Because ALL array elements are `>= 0`, so shrinking `l` strictly never increases sum (`monotone`)!',
        'Negative elements cancel out',
        'Array is sorted ascending',
        'Window length is fixed',
      ],
      correctIndex: 0,
      explanation: 'Non-negative elements ensure window sum changes monotonically when expanding `r` or shrinking `l`. (If negatives exist, Two Pointers FAILS!)',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What if every element in `a` exceeds `K` (`a = [5, 6, 7], K = 2`)?',
      options: [
        'Print `-1`',
        '`while (sum > K) sum -= a[l++];` advances `l = r + 1`, so `r - l + 1 = 0` cleanly',
        'Loop crashes with `l > n`',
        'Returns `1`',
      ],
      correctIndex: 1,
      explanation: 'When `a[r] > K`, `l` advances to `r + 1` leaving `sum = 0` and length `0` without out-of-bounds access!',
    },
  ],
  'p-m6-09': [
    {
      stage: 'Small Example',
      prompt: 'Train 1 arrives `900`, departs `910`; Train 2 arrives `940`, departs `1200`; Train 3 arrives `950`, departs `1120`. Max platforms?',
      options: ['1', '2 (Trains 2 & 3 overlap at 950..1120)', '3', '0'],
      correctIndex: 1,
      explanation: 'At time `950`, Train 1 already left (`910`), while Trains 2 and 3 overlap (`2` active).',
    },
    {
      stage: 'Key Observation',
      prompt: 'Why is sorting `arr[]` and `dep[]` SEPARATELY valid even though train pairings get decoupled?',
      options: [
        'Platforms only depend on `(# arrivals <= t) - (# departures < t)`, not which specific train left!',
        'Trains always depart in arrival order',
        'Each train takes 1 hour',
        'You sort intervals by length',
      ],
      correctIndex: 0,
      explanation: 'Sweep-line occupancy only counts total `+1` arrival events vs `-1` departure events!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'If a train arrives at minute `20` and another departs at minute `20`, what breaks `if (arr[i] < dep[j])`?',
      options: [
        'Same-minute touch requires a separate platform here -> use `arr[i] <= dep[j]`!',
        'Allows sharing 1 platform',
        'Must add 1 at the end',
        'Uses `greater<>`',
      ],
      correctIndex: 0,
      explanation: 'Processing arrivals (`<=`) before departures at equal timestamps counts the overlapping instant accurately (`2` platforms).',
    },
  ],

  // ---- M7 (+4) ----
  'p-m7-02': [
    {
      stage: 'Small Example',
      prompt: 'In `[1, 5, 5, 5, 8, 9]`, what are the first and last 0-based indices of `5`?',
      options: ['`1 3`', '`1 4`', '`0 3`', '`2 3`'],
      correctIndex: 0,
      explanation: '`a[1] = 5`, `a[2] = 5`, `a[3] = 5`, so first is `1` and last is `3`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'When binary searching the FIRST occurrence and `a[mid] == x`, what must you do instead of `break`?',
      options: [
        'Save `first = mid` AND keep searching LEFT (`hi = mid - 1`)!',
        'Return `mid` immediately',
        'Scan backward with a `while` loop (`O(N)` worst case!)',
        'Search RIGHT (`lo = mid + 1`)',
      ],
      correctIndex: 0,
      explanation: 'Even if `a[mid] == x`, an earlier `x` might exist left of `mid`; recording `first = mid` and tightening `hi = mid - 1` stays `O(log n)` even on all-equal arrays!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'If all `10^5` elements equal `x`, why is a `while (a[mid - 1] == x) mid--;` linear scan dangerous?',
      options: ['Stacks overflow', 'It degrades worst-case time from `O(log n)` to `O(n)`!', 'Misses index 0', 'Fails on sorted arrays'],
      correctIndex: 1,
      explanation: 'Pure two-pass binary search (or `lower_bound` / `upper_bound - 1`) stays strictly `O(log n)`.',
    },
  ],
  'p-m7-04': [
    {
      stage: 'Small Example',
      prompt: 'In mountain `[1, 4, 9, 6, 2]`, look at `a[mid] = 9` vs `a[mid + 1] = 6` at `mid = 2`:',
      options: ['Downhill (`a[mid] > a[mid+1]`), so peak is `<= mid` (`hi = mid`)', 'Uphill -> `lo = mid + 1`', 'Peak is 4', 'Invalid mountain'],
      correctIndex: 0,
      explanation: 'Seeing `a[mid] > a[mid + 1]` means `mid` itself is either the peak OR on the downhill slope right of the peak.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Which comparison cuts the mountain array in half cleanly?',
      options: [
        'Compare `a[mid]` against `a[0]`',
        'Compare `a[mid]` vs `a[mid + 1]`: if `a[mid] < a[mid + 1]`, `lo = mid + 1`, else `hi = mid`',
        'Compare `a[lo]` vs `a[hi]`',
        'Sort the array first',
      ],
      correctIndex: 1,
      explanation: 'Up-slope (`<`) strictly excludes `mid` (`lo = mid + 1`); down-slope sets `hi = mid` until `lo == hi`.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Why MUST the loop guard be `while (lo < hi)` (and NOT `lo <= hi`) when checking `a[mid] < a[mid + 1]`?',
      options: [
        'If `lo == hi == n - 1`, `a[mid + 1]` reads out of bounds AND `hi = mid` loops forever!',
        '`mid` becomes negative',
        '`lo + hi` overflows',
        'Returns index 0 always',
      ],
      correctIndex: 0,
      explanation: 'With `lo < hi` and floor-mid `(lo + hi) / 2`, `mid < hi <= n - 1`, so `mid + 1` is ALWAYS in bounds!',
    },
  ],
  'p-m7-06': [
    {
      stage: 'Small Example',
      prompt: 'With files `[3, 6, 7, 11]` and `H = 8` hours, how many hours does speed `K = 4` take?',
      options: ['`1 + 2 + 2 + 3 = 8` hours -> valid!', '`2 + 2 + 2 + 3 = 9`', '`27 / 4 = 6`', '`4` hours'],
      correctIndex: 0,
      explanation: 'Each file `i` takes `ceil(s[i] / 4)` hours separately because leftover time cannot carry over to another file.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Why is binary search on speed `K` monotonic?',
      options: [
        'Increasing speed `K` never increases `totalHours(K)` (`if K works, any K\' > K works`)!',
        'File sizes are sorted',
        '`totalHours(K)` is convex U-shaped',
        'Every `K` yields the same hours',
      ],
      correctIndex: 0,
      explanation: 'Predicate `totalHours(K) <= H` flips monotonically from `false` to `true` at the minimum speed!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What happens if `n = 10^5`, `s[i] = 10^9`, and candidate `K = 1` using `int hrs`?',
      options: [
        '`hrs` stays `< 10^9`',
        '`hrs` reaches `10^14` (> `INT_MAX`) -> overflowing `int` looks `<= H` and outputs `1`!',
        '`lo = 0` divides by zero cleanly',
        'Both `hrs` and `s[i] + mid - 1` fit in `int`',
      ],
      correctIndex: 1,
      explanation: 'Always use `long long hrs = 0;` and search `[1, max(s)]` so `mid >= 1` never divides by zero!',
    },
  ],
  'p-m7-08': [
    {
      stage: 'Small Example',
      prompt: 'Stalls sorted `[1, 2, 4, 8, 9]` and `c = 3` cows. Can we place all 3 cows with min spacing `D = 3`?',
      options: ['No, only 2 cows fit', 'Yes: place at `1`, `4`, `8` (`4-1=3 >= 3`, `8-4=4 >= 3`)', 'Yes at `1, 2, 9`', 'Only `D = 1`'],
      correctIndex: 1,
      explanation: 'Greedy placement puts the first cow at `1`, next >= `4`, third >= `7` (`8`), fitting 3 cows!',
    },
    {
      stage: 'Key Observation',
      prompt: 'Given candidate minimum distance `D`, how do you test feasibility in `O(n)`?',
      options: [
        'Test all subsets of size `c`',
        'Sort stalls, place Cow 1 at `x[0]`, and greedily place the next cow whenever `x[i] - last >= D`',
        'Average `(x.back() - x[0]) / c` directly',
        'Run Dijkstra',
      ],
      correctIndex: 1,
      explanation: 'Greedy left-to-right placement maximizes room for remaining cows, cleanly answering `can(D)` in `O(n)`.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Why is binary searching distance `D` ONLY valid AFTER calling `sort(x.begin(), x.end())`?',
      options: [
        'Input stall coordinates are NOT guaranteed sorted (e.g. `[10, 2, 5, 20]`) — greedy scans require sorted order!',
        '`sort` makes `x[i] > 0`',
        '`lo` starts at `-1` otherwise',
        'Duplicates break `sort`',
      ],
      correctIndex: 0,
      explanation: 'Stalls arrive unsorted (`1 2 8 4 9`), so sorting first is mandatory before greedy spacing checks.',
    },
  ],

  // ---- M8 (+3) ----
  'p-m8-04': [
    {
      stage: 'Small Example',
      prompt: 'For `a = [-1, 1, 0]` and target `S = 0`, which subsets are **non-empty** and sum to `0`?',
      options: [
        '`{0}`, `{-1, 1}`, `{-1, 1, 0}` -> 3',
        '4 (including `{}` empty subset)',
        '1 (`{0}` only)',
        '2',
      ],
      correctIndex: 0,
      explanation: 'There are 3 non-empty subsets; the empty subset `{}` also has sum `0` so it MUST be excluded!',
    },
    {
      stage: 'Key Observation',
      prompt: 'What extra boolean state prevents accidentally counting the empty subset when `S == 0`?',
      options: [
        '`bool picked` passed through recursion (`true` once any element is included)',
        'Always subtract 1 at the end even if `S != 0`',
        'Require `sum > 0`',
        'Sort `a` first',
      ],
      correctIndex: 0,
      explanation: 'Alternatively, subtract `(S == 0 ? 1 : 0)` from total subset count — both cleanly filter `{}`.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'If `a = [0, 0, 0]` and `S = 0`, why would `sum += a[i]` using `int` break when `|a[i]| <= 10^9`?',
      options: [
        '20 values of `10^9` sum up to `2×10^10` -> overflow `int`, so track `sum` in `long long`!',
        '`0` cannot be added twice',
        '`n = 20` takes `> 10^9` ops',
        'Empty subset matches `-1`',
      ],
      correctIndex: 0,
      explanation: '`2^20` is `~10^6` (instant in 0.01s!), while `20 * 10^9` requires `long long` for partial sums.',
    },
  ],
  'p-m8-07': [
    {
      stage: 'Small Example',
      prompt: 'List the first 3 lexicographical permutations of `{1, 2, 3}`:',
      options: [
        '`1 2 3`, `1 3 2`, `2 1 3`',
        '`3 2 1`, `3 1 2`, `2 3 1`',
        '`1 2 3`, `2 1 3`, `1 3 2`',
        '`1 1 1`, `1 1 2`, `1 1 3`',
      ],
      correctIndex: 0,
      explanation: 'Picking the smallest unused `v = 1..n` at each recursion slot outputs permutations in sorted lexicographical order automatically!',
    },
    {
      stage: 'Key Observation',
      prompt: 'Inside `for (int v = 1; v <= n; v++)`, what three steps undo a choice during backtracking?',
      options: [
        '`used[v] = false; cur.pop_back();` after `perm()` returns',
        '`cur.clear()` every call',
        'Never reset `used[v]`',
        'Use `sort` inside every leaf',
      ],
      correctIndex: 0,
      explanation: 'Push `v` + mark `used[v] = true` -> recurse -> pop `v` + unmark `used[v] = false` cleanly restores state.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Why is this constraint capped at `1 <= n <= 6` (or `<= 10`)?',
      options: [
        '`n!` grows factorially (`6! = 720`, `10! = 3.6×10^6`, `20! ~ 2.4×10^18` would take millennia!)',
        'Vectors hold at most 6 ints',
        '`bool` overflows after 6 elements',
        'Sorting fails past `n = 6`',
      ],
      correctIndex: 0,
      explanation: 'Permutations scale as `O(n × n!)` — exact factorial explosion determines the tiny `n` bound!',
    },
  ],
  'p-m8-10': [
    {
      stage: 'Small Example',
      prompt: 'How many valid ways can `n = 1` vs `n = 4` queens sit safely on an `n × n` board?',
      options: ['`0` and `4`', '`1` and `2`', '`1` and `0`', '`4` and `8`'],
      correctIndex: 1,
      explanation: '`1×1` has `1` placement; `2×2` and `3×3` have `0`; `4×4` has `2` solutions.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Placing 1 queen per row `r`, what 3 `O(1)` flags check column and BOTH diagonals for `(r, c)`?',
      options: [
        'Scan the entire `n × n` grid per placement',
        '`col[c]`, `diag1[r + c]` (`/` diagonal), and `diag2[r - c + n]` (`\\` diagonal)',
        '`col[c]` only',
        '`row[r]` and `col[c]` only',
      ],
      correctIndex: 1,
      explanation: 'Every cell on a `/` anti-diagonal shares `r + c`; every cell on a `\\` main diagonal shares `r - c`!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Why do we add `+ n` in `diag2[r - c + n]` instead of writing `diag2[r - c]`?',
      options: [
        'Because `r - c` can be negative (down to `-(n - 1)`), which causes out-of-bounds array indexing!',
        'Diagonals wrap modulo `n`',
        'Forgets main diagonal when `r == c`',
        'Doubles board size',
      ],
      correctIndex: 0,
      explanation: 'Shifting `r - c` by `+ n` (or `n - 1`) guarantees strictly non-negative indices in `[1, 2n - 1]`.',
    },
  ],

  // ---- M9 (+3) ----
  'p-m9-03': [
    {
      stage: 'Small Example',
      prompt: 'For `a = [5, 5, 3, 5, 6]`, what is Next Greater Element (strictly `>`) for each position?',
      options: ['`6 6 5 6 -1`', '`-1 6 5 6 -1`', '`5 5 5 6 -1`', '`6 -1 5 -1 -1`'],
      correctIndex: 0,
      explanation: 'Duplicate `5` does NOT beat `5` because strictly greater is required — first larger right of `a[0]` is `6`!',
    },
    {
      stage: 'Key Observation',
      prompt: 'Iterating right-to-left (`n - 1` down to `0`), which elements can safely be popped off the monotonic stack?',
      options: [
        'All elements `>= a[i]`',
        'All elements `<= a[i]` (they are both SMALLER/equal AND farther right, so no index left of `i` will ever pick them over `a[i]`!)',
        'Only `st.top() == a[i]`',
        'Pop everything at every step',
      ],
      correctIndex: 1,
      explanation: '`a[i]` strictly dominates anything `<= a[i]` behind it (`j > i`), leaving a strictly increasing stack top-to-bottom!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'When does `while (!st.empty() && st.top() < a[i])` vs `<=` produce the wrong answer?',
      options: [
        '`<` keeps equal values on the stack and wrongly reports `a[j] == a[i]` as "strictly greater"!',
        '`<=` pops strictly larger values',
        'Both give identical output',
        'Negative numbers fail',
      ],
      correctIndex: 0,
      explanation: 'Next STRICTLY Greater Element requires popping equal values too (`st.top() <= a[i]`).',
    },
  ],
  'p-m9-06': [
    {
      stage: 'Small Example',
      prompt: 'For `a = [1, 3, -1, -3, 5, 3]` and window size `k = 3`, what are the 4 window maximums?',
      options: ['`3 3 5 5`', '`1 3 5 3`', '`3 -1 5 5`', '`5 5 5 5`'],
      correctIndex: 0,
      explanation: 'Windows `[1,3,-1]->3`, `[3,-1,-3]->3`, `[-1,-3,5]->5`, `[-3,5,3]->5`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'When `a[i]` enters the window, why can we immediately `pop_back()` any older `idx` in `dq` with `a[idx] <= a[i]`?',
      options: [
        '`i` is BOTH larger-or-equal AND stays inside future windows LONGER than `idx`, so `idx` can never win any future window!',
        'Deque holds max `k` sorted items',
        'Popping from back is `O(N)`',
        'Negatives go to front',
      ],
      correctIndex: 0,
      explanation: 'Both age and value dominance kill smaller older candidates immediately in `O(1)` amortized.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Why must `dq` store array INDICES instead of values?',
      options: [
        'So `if (dq.front() <= i - k)` can detect in `O(1)` when the front maximum slid out of `[i - k + 1 .. i]`!',
        'Ints don’t fit in `deque`',
        'Indices are sorted descending',
        '`k = 1` fails otherwise',
      ],
      correctIndex: 0,
      explanation: 'Value-only deques cannot tell whether duplicate maximum `a[0] == a[1]` has expired at `i = k`!',
    },
  ],
  'p-m9-09': [
    {
      stage: 'Small Example',
      prompt: 'For `a = [0, 0, 0]` and target `K = 0`, how many subarrays sum to `0`?',
      options: ['3', '4', '6 (`3 + 2 + 1`)', '1'],
      correctIndex: 2,
      explanation: 'Every subarray `[l..r]` sums to `0`: `3 * 4 / 2 = 6`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Subarray `(l..r)` sums to `K` iff `pref[r] - pref[l - 1] == K`. Which map lookup counts all valid starts `l` ending at `r`?',
      options: [
        'Two-pointer shrink when `sum > K`',
        '`ans += mp[pref - K]` followed by `mp[pref]++`',
        '`ans += mp[K - pref]`',
        'Check `pref % K == 0`',
      ],
      correctIndex: 1,
      explanation: 'Prefix HashMap works seamlessly with negative numbers, zeros, and arbitrary `K` in `O(n log n)` / `O(n)`!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What breaks if you forget `mp[0] = 1;` BEFORE scanning `a[0..n-1]`?',
      options: [
        'Any subarray starting right at index `0` (`pref == K`, needing `pref - K == 0`) gets missed!',
        '`pref` overflows',
        'Index `n - 1` gets double-counted',
        'Negative `K` fails',
      ],
      correctIndex: 0,
      explanation: 'Empty prefix `pref = 0` occurs once before index 0 (`mp[0] = 1`), and `ans` must be `long long`!',
    },
  ],
};
