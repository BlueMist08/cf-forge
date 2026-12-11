import { CrackLogicStep } from '../types';
import { CRACK_LOGIC_EXTRA_1 } from './crackLogicExtra1';
import { CRACK_LOGIC_EXTRA_2 } from './crackLogicExtra2';

/**
 * Curated 3-step pre-code reasoning puzzles ("Crack the Logic"):
 * Small Example -> Key Observation -> Edge-Case Trap
 * Covering 108 core, mastery, advanced (#11–#12), and CF Maths problems (>50% of all banks).
 */
const BASE_CRACK_LOGIC_BY_PROBLEM: Record<string, CrackLogicStep[]> = {
  // ---- M0: C++ Zero ----
  'p-m0-01': [
    {
      stage: 'Small Example',
      prompt: 'For garden dimensions `L = 4` and `W = 5`, what are area and perimeter?',
      options: ['9 and 20', '20 and 18', '20 and 9', '18 and 20'],
      correctIndex: 1,
      explanation: 'Area is `4 * 5 = 20`; Perimeter is `2 * (4 + 5) = 18`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Which expression safely calculates perimeter without dropping a side?',
      options: ['`L + W`', '`2 * L + W`', '`2 * (L + W)`', '`L * W / 2`'],
      correctIndex: 2,
      explanation: '`2 * L + W` only adds `W` once — parentheses `2 * (L + W)` double both sides.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'With `L, W <= 10000`, what is the maximum `L * W`, and does `int` hold it?',
      options: ['`10^8` — fits comfortably in `int`', '`10^10` — overflows `int`', '`10^4`', '`10^16`'],
      correctIndex: 1 - 1,
      explanation: '`10000 * 10000 = 10^8`, well under `int` max (`~2.14 * 10^9`), though `long long` is always good practice if constraints grow.',
    },
  ],
  'p-m0-05': [
    {
      stage: 'Small Example',
      prompt: 'Classify `x = -6` by sign and parity:',
      options: ['Negative Odd', 'Negative Even', 'Zero Even', 'Positive Even'],
      correctIndex: 1,
      explanation: '`-6 < 0` (Negative) and `-6` is divisible by `2` (Even).',
    },
    {
      stage: 'Key Observation',
      prompt: 'In C++, `-7 % 2` evaluates to `-1` (NOT `+1`). Which parity check works for BOTH positive and negative integers?',
      options: ['`x % 2 == 1`', '`x % 2 == 0` for even (else odd)', '`x / 2 == 0`', '`x > 0`'],
      correctIndex: 1,
      explanation: 'Even numbers always give `x % 2 == 0` regardless of sign, whereas `x % 2 == 1` fails on `-7`!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What special case must be handled before printing `Positive` or `Negative`?',
      options: ['`x == 1`', '`x == -1`', '`x == 0` (Zero Even)', '`x == 2`'],
      correctIndex: 2,
      explanation: '`0` is neither positive nor negative, so check `x == 0` explicitly first!',
    },
  ],

  // ---- M1: Loops & Bitwise ----
  'p-m1-01': [
    {
      stage: 'Small Example',
      prompt: 'What are the first `n = 4` positive odd numbers and their sum?',
      options: ['`1+3+5+7 = 16`', '`1+2+3+4 = 10`', '`1+3+5 = 9`', '`2+4+6+8 = 20`'],
      correctIndex: 0,
      explanation: 'First 4 odd numbers sum to `16` — notice `16 = 4^2`!',
    },
    {
      stage: 'Key Observation',
      prompt: 'Notice a math pattern across `n = 1, 2, 3, 4` (`1, 4, 9, 16`). What does the sum of the first `n` odd numbers ALWAYS equal?',
      options: ['`2 * n`', '`n * (n + 1)`', '`n * n`', '`2 * n - 1`'],
      correctIndex: 2,
      explanation: 'Every step adds the next odd L-border to a `k x k` square, so the sum of the first `n` odd numbers is `n^2`!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'If `n = 10^6`, what happens to `int sum` or `n * n`?',
      options: ['Nothing', 'Overflows 32-bit `int` (`10^12 > 2*10^9`) — must use `long long`', 'Becomes negative because odd', 'TLE'],
      correctIndex: 1,
      explanation: '`10^6 * 10^6 = 10^12` overflows `int`, so store `sum` / compute `1LL * n * n` in `long long`.',
    },
  ],
  'p-m1-09': [
    {
      stage: 'Small Example',
      prompt: 'Look at binary representations of `4 (100_2)`, `8 (1000_2)`, and `6 (110_2)`. How many `1`-bits does a power of two have?',
      options: ['Two `1`-bits', 'Zero `1`-bits', 'Exactly ONE `1`-bit', 'All `1`-bits'],
      correctIndex: 2,
      explanation: 'Powers of two `2^k` have a single `1`-bit followed by `k` zeros.',
    },
    {
      stage: 'Key Observation',
      prompt: 'What does `x & (x - 1)` do in binary to any positive integer `x`?',
      options: ['Doubles `x`', 'Clears the lowest set `1`-bit, turning `2^k` straight into `0`', 'Sets all bits to `1`', 'Swaps parity'],
      correctIndex: 1,
      explanation: 'Subtracting 1 flips the lowest `1` to `0` and trailing `0`s to `1`s, so `x & (x - 1) == 0` iff `x` has <= 1 set bit!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Which input breaks `bool isPow2 = (x & (x - 1)) == 0;` if you forget an extra condition?',
      options: ['`x = 1` (`2^0`)', '`x = 2`', '`x <= 0` (`x = 0` gives `0 & -1 == 0`!)', '`x = 1024`'],
      correctIndex: 2,
      explanation: '`0 & (-1) == 0`, so always require `x > 0 && (x & (x - 1)) == 0`!',
    },
  ],

  // ---- M2: Functions & Complexity ----
  'p-m2-01': [
    {
      stage: 'Small Example',
      prompt: 'For `[3, 7]`, `cnt = 7 - 3 + 1 = 5` and `L + R = 10`. What is `5 * 10 / 2`?',
      options: ['21', '25', '28', '35'],
      correctIndex: 1,
      explanation: '`3 + 4 + 5 + 6 + 7 = 25`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'When `R - L ~ 10^9`, why is a `for (i = L; i <= R; i++)` loop guaranteed TLE?',
      options: ['`cin` is slow', '`10^9` iterations takes ~10 seconds (> 1s ~ `10^8` ops limit)', 'Long long addition is illegal', 'Memory overflow'],
      correctIndex: 1,
      explanation: 'Closed-form `cnt * (L + R) / 2` executes in `O(1)` regardless of `[L, R]` width!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'When `L = 1` and `R = 10^9`, how do you prevent `cnt * (L + R)` from multiplying two `~10^9` ints cleanly?',
      options: ['Cast to `double`', 'Divide whichever of `cnt` or `(L + R)` is even by `2` FIRST using `long long`', 'Use `short`', 'Add `1`'],
      correctIndex: 1,
      explanation: 'Because one of `cnt` or `(L + R)` is always even, dividing the even factor by `2` first halves the intermediate product cleanly!',
    },
  ],
  'p-m2-09': [
    {
      stage: 'Small Example',
      prompt: 'What should `floor(sqrt(n))` output for `n = 24`, `n = 25`, and `n = 26`?',
      options: ['`4, 5, 5`', '`5, 5, 5`', '`4, 4, 5`', '`4, 5, 6`'],
      correctIndex: 0,
      explanation: '`4^2 = 16 <= 24 < 25 = 5^2`, so `24 -> 4`, `25 -> 5`, `26 -> 5`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'For `n` up to `10^18`, `(long long)sqrt((double)n)` can be off by `1` due to 53-bit `double` rounding! Which exact check fixes any +/-1 drift?',
      options: [
        'Use `float` instead',
        'Use `sqrtl` (or Binary Search `[0, 10^9]`) AND verify `(r + 1) * (r + 1) <= n` / `r * r > n`',
        'Round to nearest even',
        'Divide `n` by `2`',
      ],
      correctIndex: 1,
      explanation: 'Integer binary search checking `mid <= n / mid` (no overflow!) guarantees zero floating-point errors even near `10^18`!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'If `mid = 2 * 10^9` in binary search up to `N = 10^18`, what happens if you check `mid * mid <= n`?',
      options: ['Nothing', 'Passes safely', '`mid * mid` overflows signed 64-bit if `mid > 3 * 10^9` (`sqrt(9e18)`) — write `mid <= n / mid`!', 'Returns 0'],
      correctIndex: 2,
      explanation: 'Writing `mid <= n / mid` (for `mid > 0`) completely avoids squaring overflow!',
    },
  ],

  // ---- M3: Arrays & Prefix Sums ----
  'p-m3-01': [
    {
      stage: 'Small Example',
      prompt: 'In `[5, 9, 9, 3]`, what is the second largest **distinct** value?',
      options: ['9', '5', '3', '-1'],
      correctIndex: 1,
      explanation: 'Largest is `9`; skipping duplicates of `9`, the next largest distinct value is `5`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'When tracking `(mx1, mx2)` in one `O(N)` pass, what happens if you see `x == mx1`?',
      options: ['Set `mx2 = x`', 'Ignore it (`x` is a duplicate of `mx1`, NOT strictly second largest!)', 'Swap `mx1` and `mx2`', 'Break'],
      correctIndex: 1,
      explanation: 'Only update `mx2` when `x > mx1` (`mx2 = mx1; mx1 = x;`) OR (`x < mx1 && x > mx2`).',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What if ALL elements in the array are negative (`[-5, -2, -9]`) or all equal (`[7, 7, 7]`)?',
      options: [
        'Initialize `mx1 = mx2 = 0` works fine',
        'Initializing `mx2 = 0` breaks on `[-5, -2, -9]`! Initialize with `-INFINITY` / `LLONG_MIN` or boolean `hasSecond`',
        'Sort is mandatory',
        'Zero is always valid',
      ],
      correctIndex: 1,
      explanation: 'If you initialize `mx2 = 0`, `0 > -5` stops `-5` from replacing `mx2`! Always use `LLONG_MIN` + a seen flag.',
    },
  ],
  'p-m3-09': [
    {
      stage: 'Small Example',
      prompt: 'Array `[2, 5, 1, 8]` has 1-indexed prefix sums `pref = [0, 2, 7, 8, 16]`. What is the sum on 1-indexed `[2, 4]`?',
      options: ['`pref[4] - pref[2] = 9`', '`pref[4] - pref[1] = 14`', '`pref[3] - pref[1] = 6`', '`pref[4] = 16`'],
      correctIndex: 1,
      explanation: '`a[2]+a[3]+a[4] = 5+1+8 = 14`, which equals `pref[4] - pref[2 - 1] = 16 - 2 = 14`!',
    },
    {
      stage: 'Key Observation',
      prompt: 'With `Q = 10^5` queries over `N = 10^5`, why do prefix sums beat looping `[L..R]` per query?',
      options: ['Saves memory', 'Precomputes in `O(N)` so EVERY query finishes in `O(1)` (`pref[R] - pref[L-1]`)', 'Sorts the array', 'Uses less RAM'],
      correctIndex: 1,
      explanation: 'A `Q * N` loop takes `10^10` ops (TLE), while prefix sums reduce total time to `O(N + Q)`.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What data type must `pref[]` use if `n = 10^5` and `|a[i]| <= 10^9`?',
      options: ['`int`', '`long long` (total sum can reach `10^14`!)', '`short`', '`char`'],
      correctIndex: 1,
      explanation: '`10^5 * 10^9 = 10^14`, which overflows 32-bit `int` cleanly into garbage!',
    },
  ],

  // ---- M4: STL Power-Up ----
  'p-m4-01': [
    {
      stage: 'Small Example',
      prompt: 'Input `[4, 2, 4, 9, 2]` — how many distinct values exist?',
      options: ['5', '4', '3', '2'],
      correctIndex: 2,
      explanation: 'Unique values are `{2, 4, 9}` -> `3`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Which two standard STL strategies both solve distinct counting cleanly up to `N = 2 * 10^5`?',
      options: [
        'Nested `O(N^2)` loop',
        'Either `sort + unique` on a `vector<int>`, OR inserting into a `set<int>` (`s.size()`)',
        'Bubble sort',
        'Recursion',
      ],
      correctIndex: 1,
      explanation: '`sort + unique` runs with fast cache locality in `O(N log N)`, and `set<int>` automatically deduplicates on insert!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Why should you be cautious using `unordered_set<int>` on Codeforces inputs near `2 * 10^5`?',
      options: [
        'It doesn’t deduplicate',
        'Anti-hash test cases can trigger `O(N^2)` hash collisions on `unordered_set`, whereas `sort` or `set` never TLEs',
        'It fails on negatives',
        'It deletes elements',
      ],
      correctIndex: 1,
      explanation: 'Hackers love breaking `unordered_set` with multiples of its prime bucket size — `sort + unique` is rock-solid on Codeforces!',
    },
  ],
  'p-m4-05': [
    {
      stage: 'Small Example',
      prompt: 'Merging `A = [1, 4, 7]` and `B = [2, 4, 8]` keeps duplicates in sorted order:',
      options: ['`[1, 2, 4, 7, 8]`', '`[1, 2, 4, 4, 7, 8]`', '`[1, 4, 7, 2, 4, 8]`', '`[8, 7, 4, 4, 2, 1]`'],
      correctIndex: 1,
      explanation: 'Merged sorted output keeps both `4`s: `[1, 2, 4, 4, 7, 8]`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Since `A` and `B` are ALREADY sorted, how fast can you merge them compared to concatenating + `sort()`?',
      options: [
        '`O((N + M) log(N + M))`',
        '`O(N + M)` using two pointers `i` and `j`, picking whichever of `A[i]` or `B[j]` is smaller',
        '`O(N * M)`',
        '`O(log N)`',
      ],
      correctIndex: 1,
      explanation: 'Two pointers walks each element exactly once (`O(N + M)`), saving a log factor and powering Merge Sort!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'When `i` reaches the end of `A`, what must your code STILL do for `B`?',
      options: ['Stop immediately', 'Append all remaining elements `B[j..m-1]` (and similarly for `A` if `B` finishes first!)', 'Pop the last element', 'Reverse `B`'],
      correctIndex: 1,
      explanation: 'Always follow the main `while (i < n && j < m)` loop with two tail loops draining leftover elements of `A` or `B`!',
    },
  ],

  // ---- M5: Basic Math & Number Theory ----
  'p-m5-01': [
    {
      stage: 'Small Example',
      prompt: 'Check `n = 1, 2, 9, 11` for primality:',
      options: ['`YES, YES, NO, YES`', '`NO, YES, NO, YES`', '`NO, NO, NO, YES`', '`NO, YES, YES, YES`'],
      correctIndex: 1,
      explanation: '`1` is NOT prime; `2` is the smallest prime; `9 = 3*3` is composite; `11` is prime.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Why is looping `d` only up to `d * d <= n` enough to test primality?',
      options: [
        'All primes are < sqrt(n)',
        'If `n = a * b` has any non-trivial divisor pair, the smaller factor MUST satisfy `d <= sqrt(n)`',
        'Even numbers aren’t checked',
        'sqrt(n) is always prime',
      ],
      correctIndex: 1,
      explanation: 'Two factors cannot BOTH exceed `sqrt(n)`, otherwise their product would exceed `n`!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'When `n = 10^12`, what happens if you write `for (int d = 2; d * d <= n; d++)`?',
      options: [
        'Works cleanly',
        'Around `d = 46341`, `d * d` overflows 32-bit `int` or triggers UB/infinite loop! Always declare `long long d`',
        'Fails on `n = 2`',
        'Outputs YES for `1`',
      ],
      correctIndex: 1,
      explanation: '`long long d` prevents `d * d` overflow cleanly up to `n = 10^18` (using `d <= n / d` if `n ~ 10^18`).',
    },
  ],
  'p-m5-05': [
    {
      stage: 'Small Example',
      prompt: 'For `a = 12, b = 18`, `gcd(12, 18) = 6`. What is `lcm(12, 18)`?',
      options: ['216', '36', '18', '72'],
      correctIndex: 1,
      explanation: '`12 * 18 / 6 = 36`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'How do you compute `a * b / gcd(a, b)` when `a = 2 * 10^12, b = 3 * 10^12` and `gcd = 10^12`?',
      options: [
        'Multiply `a * b` first then divide',
        'Divide `a` by `gcd(a, b)` FIRST: `(a / gcd(a, b)) * b`',
        'Use `int`',
        'Compute `gcd(a + b, b)`',
      ],
      correctIndex: 1,
      explanation: '`2e12 * 3e12 = 6e24` overflows `long long`, whereas `(2e12 / 1e12) * 3e12 = 6e12` fits effortlessly!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What if the final true LCM ITSELF exceeds `2 * 10^9` (e.g. `10^9` and `999999999`)?',
      options: ['Use `int`', 'Return type and variables MUST be `long long` (`~10^18`)', 'Subtract `1`', 'Modulo 10'],
      correctIndex: 1,
      explanation: 'Two coprime `10^9` numbers have LCM `~10^18`, so every variable in LCM calculations needs `long long`.',
    },
  ],

  // ---- M6: Greedy & Two Pointers ----
  'p-m6-01': [
    {
      stage: 'Small Example',
      prompt: 'Budget `B = 10`, item prices `[6, 2, 5, 3]`. Maximum items you can buy?',
      options: ['2 items (`[6, 3]`)', '3 items (`[2, 3, 5]`)', '1 item', '4 items'],
      correctIndex: 1,
      explanation: 'Picking cheapest `[2, 3, 5]` costs `10` for `3` items!',
    },
    {
      stage: 'Key Observation',
      prompt: 'Why is sorting prices ascending and taking cheapest items guaranteed optimal?',
      options: [
        'All items give 1 count toward total items, so swapping any expensive item in your bag for a cheaper unselected item NEVER decreases item count and frees budget!',
        'Sorting makes budget bigger',
        'Cheapest items are always last',
        'No proof exists',
      ],
      correctIndex: 0,
      explanation: 'Classic exchange argument: every item contributes `+1` to count, so lower price strictly dominates higher price!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What if budget `B` is huge (`10^9`) or total price sum exceeds `2 * 10^9`?',
      options: [
        'Break early using `long long` for running cost/budget',
        'Skip `0`-priced items',
        'Sort descending',
        'Only check first element',
      ],
      correctIndex: 0,
      explanation: 'Always accumulate running cost in `long long` and break cleanly when `cost + p > B`!',
    },
  ],
  'p-m6-05': [
    {
      stage: 'Small Example',
      prompt: 'Weights `[2, 3, 4, 5]`, boat limit `6` (max 2 people/boat). Optimal boat count?',
      options: ['4 boats', '3 boats: `(2,4), (5), (3)`? Wait `(2,3)` + `(4)` + `(5)` -> `3` boats!', '2 boats: `(2,4), (3,5)?` 3+5=8>6!', '1 boat'],
      correctIndex: 1,
      explanation: 'Sorted `[2, 3, 4, 5]`: pair `5` alone (`2+5=7>6`), then `(2, 4)` (`<=6`), then `(3)` alone -> `3` boats!',
    },
    {
      stage: 'Key Observation',
      prompt: 'Look at the heaviest remaining person `w[R]`: why should we ALWAYS try pairing `w[R]` with the LIGHTEST person `w[L]`?',
      options: [
        'If `w[R]` can’t even pair with `w[L]`, nobody is lighter than `w[L]`, so `w[R]` MUST go alone; if `w[L] + w[R] <= limit`, pairing `w[L]` frees the lighter people cleanly!',
        'Pair heaviest with second heaviest',
        'Pair adjacent sorted elements',
        'Use DP',
      ],
      correctIndex: 0,
      explanation: 'Standard greedy two-pointer pairing on `[L..R]`: `R--` always boards a boat, and `L++` hops on iff `w[L] + w[R] <= limit`!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'When `L == R` (one last person standing in the middle), what must your `while` condition do?',
      options: ['`while (L < R)` stops early and forgets the last person!', '`while (L <= R)` so the lone person still gets 1 boat', 'Pair them with themselves twice', 'Return `0`'],
      correctIndex: 1,
      explanation: 'Using `L <= R` (and advancing `R--`, only advancing `L++` if `L < R && w[L] + w[R] <= limit`) counts the lone middle person cleanly!',
    },
  ],

  // ---- M7: Binary Search ----
  'p-m7-01': [
    {
      stage: 'Small Example',
      prompt: 'In sorted `a = [10, 20, 30, 40, 50]`, searching for `x = 40`: `mid = 2` (`30 < 40`), where do we move `lo`?',
      options: ['`lo = mid`', '`lo = mid + 1`', '`hi = mid - 1`', '`hi = mid`'],
      correctIndex: 1,
      explanation: '`a[mid] = 30 != 40`, so `mid` itself is eliminated -> `lo = mid + 1`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Why is `mid = lo + (hi - lo) / 2` safer than `(lo + hi) / 2`?',
      options: [
        'Faster multiplication',
        'When `lo` and `hi` are near `2 * 10^9`, `lo + hi` overflows `int` before `/ 2`, whereas `lo + (hi - lo) / 2` never overflows!',
        'Avoids odd numbers',
        'Works on unsorted arrays',
      ],
      correctIndex: 1,
      explanation: 'Safest universal midpoint habit across C++ contests!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'If `lo = mid` / `hi = mid` was written accidentally inside `while (lo <= hi)`, what happens?',
      options: ['Prints -1', 'Infinite loop (TLE) when `lo == hi` or `lo + 1 == hi`', 'Off by 2', 'Wrong ceiling'],
      correctIndex: 1,
      explanation: 'In `while (lo <= hi)` exact search, BOTH branches must strictly shrink the interval (`lo = mid + 1` or `hi = mid - 1`)!',
    },
  ],
  'p-m7-09': [
    {
      stage: 'Small Example',
      prompt: 'Ribbons `[9, 7, 5]`, want `K = 4` equal integer pieces. Can length `L = 4` work? (`9/4 + 7/4 + 5/4 = ?`)',
      options: ['Yes: `2 + 1 + 1 = 4` pieces!', 'No: only 3 pieces', 'Yes: `L = 5` gives 4 pieces', 'No'],
      correctIndex: 0,
      explanation: '`9/4 = 2`, `7/4 = 1`, `5/4 = 1` -> `4` pieces! Length `5` only gives `1 + 1 + 1 = 3 < 4`. So max length is `4`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Why does Binary Search on Answer work for ribbon length `L`?',
      options: [
        'Smaller `L` NEVER gives fewer pieces than larger `L` — `can(L)` is monotonically `YES...YES, NO...NO`!',
        'All ribbons are prime',
        'Total sum divides `K`',
        'Sorting ribbons solves it in `O(1)`',
      ],
      correctIndex: 0,
      explanation: 'Monotonicity lets us test `pieces(mid) >= K` in `O(N)` per step across `O(log maxA)` steps!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What if `K` is huge (`sum(ribbons) < K`)? What MUST `lo` start at in Binary Search?',
      options: ['`lo = 1` (forces `ans = 1` even if impossible)', '`lo = 1` ONLY after initializing `ans = 0`! Never start `lo = 0` and divide by `mid = 0`!', '`lo = -1`', 'Start at `K`'],
      correctIndex: 1,
      explanation: 'Initialize `ans = 0` and search `lo = 1`: if even `L = 1` gives `< K` pieces, loop finishes safely without division-by-zero and outputs `0`!',
    },
  ],

  // ---- M8: Recursion & Backtracking ----
  'p-m8-01': [
    {
      stage: 'Small Example',
      prompt: 'Trace `digitSum(452)` recursively: `452 % 10 = 2`, remaining number is `45`:',
      options: ['`2 + digitSum(45)` -> `2 + 5 + 4 + 0 = 11`', '`4 + digitSum(52)`', '`452 / 2`', '`4 * 5 * 2`'],
      correctIndex: 0,
      explanation: 'Peeling the last digit `n % 10` shrinks `n` via `n / 10` until base case `n == 0`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Every recursive function needs what TWO pieces to never crash with Stack Overflow?',
      options: [
        'A global array and `while` loop',
        'A **base case** (`n == 0 -> return 0`) AND a **strictly smaller subproblem** (`n / 10`)',
        'Two return types',
        'Sorting first',
      ],
      correctIndex: 1,
      explanation: 'Without shrinking toward a reachable base case, recursion recurses infinitely until Memory/Stack Limit Exceeded.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What happens on input `n = 0` if your base case checks `if (n < 10) return n;` vs `if (n == 0) return 0;`?',
      options: ['Both return `0` cleanly!', 'Both return `1`', 'Infinite recursion on `n = 0`', 'Crashes on `10`'],
      correctIndex: 0,
      explanation: 'Handling `n == 0 -> return 0` keeps single-digit inputs (`0..9`) clean and exact!',
    },
  ],
  'p-m8-05': [
    {
      stage: 'Small Example',
      prompt: 'List valid binary strings of length `n = 3` with NO adjacent `"11"`:',
      options: ['`000, 001, 010, 100, 101` (5 strings)', '8 strings', '4 strings', '3 strings'],
      correctIndex: 0,
      explanation: '`011`, `110`, `111` are invalid -> `5` valid strings (`n=1: 2, n=2: 3, n=3: 5` — Fibonacci!).',
    },
    {
      stage: 'Key Observation',
      prompt: "When backtracking character by character from left to right, when is appending `'1'` legal?",
      options: ['Always', "ONLY when the previous character was NOT `'1'` (`idx == 0 || last != '1'`)", 'Only at even indices', 'Only at odd indices'],
      correctIndex: 1,
      explanation: "Prune the `'1'` branch whenever `last == '1'` so invalid `\"11\"` substrings are never even explored!",
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'If printing strings in lexicographical order, which branch should you recurse into FIRST?',
      options: ["Try `'1'` first", "Try `'0'` BEFORE `'1'`", 'Sort all strings at the end', 'Reverse every string'],
      correctIndex: 1,
      explanation: "Recursing `'0'` before `'1'` naturally emits strings in sorted lexicographical order with zero extra sorting!",
    },
  ],

  // ---- M9: Stacks & Heaps ----
  'p-m9-01': [
    {
      stage: 'Small Example',
      prompt: 'Trace `"{[()]}"`: push `{`, `[`, `(`, then match `)` -> `(`, `]` -> `[`, `}` -> `{`. Why NOT `"{[(])}"`?',
      options: ['Wrong total length', '`]` tries to match `(` (most recent unmatched bracket!), which mismatches', 'Curly braces must be inner', 'Odd count'],
      correctIndex: 1,
      explanation: 'Brackets follow LIFO (Last-In, First-Out): each closing bracket MUST match `st.top()`, the most recent unclosed opener!',
    },
    {
      stage: 'Key Observation',
      prompt: 'How do you handle ANY closing bracket cleanly in `O(1)`?',
      options: [
        'Scan backward through the string',
        'Check `!st.empty()` AND `st.top()` matches the current closer; if yes `st.pop()`, else invalid!',
        'Count total `(` and `)`',
        'Use a queue',
      ],
      correctIndex: 1,
      explanation: 'Counting `( == )` fails on `")("` or `"{[(])}"` — you need a stack to check LIFO nesting order.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What TWO traps cause runtime crashes or WA on balanced brackets?',
      options: [
        'Calling `st.top()` when `st` is empty (on `")("`), AND forgetting to check `st.empty()` AFTER the loop (on `"((("`)!',
        'Lowercase characters',
        'Too small stack size',
        'Using `char` instead of `int`',
      ],
      correctIndex: 0,
      explanation: 'Always check `!st.empty()` before `st.top()`, AND return `st.empty()` at the end!',
    },
  ],
  'p-m9-05': [
    {
      stage: 'Small Example',
      prompt: 'Histogram `[2, 1, 5, 6, 2, 3]`: what is the largest rectangle area?',
      options: ['`6` (bar 6 alone)', '`10` (`5 * 2` from heights `[5, 6]`)', '`8` (`2 * 4`)', '`12`'],
      correctIndex: 1,
      explanation: 'Bars `[5, 6]` form height `5` across width `2` -> area `10`!',
    },
    {
      stage: 'Key Observation',
      prompt: 'Why does a monotonic INCREASING stack find every bar’s max width in `O(N)`?',
      options: [
        'When a shorter bar `h[i]` arrives, it becomes the **right boundary** for taller bars on top of the stack, whose **left boundary** is directly underneath them in the stack!',
        'It sorts the histogram',
        'It checks only adjacent bars',
        'It finds the global min only',
      ],
      correctIndex: 0,
      explanation: 'Every bar is pushed and popped once -> exact left & right smaller boundaries in `O(N)` total time!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What happens to tall bars still sitting in the stack when the array ends at index `n`?',
      options: [
        'Ignore them',
        'Push a sentinel bar of height `0` at index `n` (or loop to `i == n`) so EVERY remaining bar gets popped and scored!',
        'Clear the stack',
        'Use `int` instead of `long long` area',
      ],
      correctIndex: 1,
      explanation: 'Sentinel height `0` at `i = n` flushes the stack cleanly, and calculating area in `long long` prevents `10^5 * 10^9` overflow!',
    },
  ],

  // ---- M10: Trees & Tries ----
  'p-m10-01': [
    {
      stage: 'Small Example',
      prompt: 'Tree rooted at `1` with edges `(1,2), (1,3), (2,4)`. Which nodes are leaves?',
      options: ['`1, 2, 3, 4`', '`3, 4` only (`1` is root with 2 kids, `2` has kid `4`)', '`2, 3, 4`', '`4` only'],
      correctIndex: 1,
      explanation: 'Leaves have zero children: nodes `3` and `4`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'In an undirected adjacency-list tree `adj[u]`, why does checking `adj[u].size() == 1` FAIL for the root node `u = 1`?',
      options: [
        'Root can have only `1` child (so `adj[root].size() == 1`, yet it is NOT a leaf unless `n == 1`!) — check `childrenCount == 0` during `dfs(u, parent)`!',
        'Leaves have size 2',
        'Vectors start at 1',
        'DFS reverses edges',
      ],
      correctIndex: 0,
      explanation: 'If root `1` only connects to child `2`, `adj[1].size() == 1`! Counting actual unvisited/non-parent children during `dfs(u, p)` gets leaves right even when `n = 1` or root degree = 1.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'In `dfs(u, p)` on a tree, do you need a `visited[]` array?',
      options: ['Yes, mandatory', 'No! Since trees have zero cycles, skipping `v == p` prevents walking back to parent', 'Only for binary trees', 'Yes for leaves'],
      correctIndex: 1,
      explanation: 'Passing `(u, parent)` is all you need on trees (`if (v == p) continue;`).',
    },
  ],
  'p-m10-05': [
    {
      stage: 'Small Example',
      prompt: 'In a star graph `1` connected to `2, 3, 4` (no other edges), what is the diameter (max edge-distance between two nodes)?',
      options: ['1', '2 (e.g. `2 -> 1 -> 3`)', '3', '4'],
      correctIndex: 1,
      explanation: 'Even though root `1` has max depth `1`, the longest path bends through `1` from leaf `2` to leaf `3` -> `1 + 1 = 2`!',
    },
    {
      stage: 'Key Observation',
      prompt: 'How does the 2-BFS (or 2-DFS) algorithm find any tree’s diameter in `O(N)` without DP?',
      options: [
        'Start BFS from ANY node `1` to find a farthest node `A`; then run BFS from `A` to find farthest distance `dist(B)` — guaranteed exact diameter!',
        'Check depth from node `1` only',
        'Multiply height by 2',
        'Run Floyd-Warshall',
      ],
      correctIndex: 0,
      explanation: 'Any farthest node `A` from an arbitrary root is guaranteed to be one endpoint of a true diameter!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What is the diameter of a tree with `n = 1` node?',
      options: ['`-1`', '`0` edges', '`1`', 'Undefined'],
      correctIndex: 1,
      explanation: 'One node has 0 edges, so max distance between nodes is `0`.',
    },
  ],

  // ---- M11: Graphs ----
  'p-m11-05': [
    {
      stage: 'Small Example',
      prompt: 'Can you 2-color a triangle `1-2-3-1` (odd cycle length 3) vs a square `1-2-3-4-1` (even cycle length 4)?',
      options: ['Both YES', 'Triangle NO (adjacent conflict), Square YES (`R-B-R-B`)', 'Triangle YES, Square NO', 'Both NO'],
      correctIndex: 1,
      explanation: 'A graph is bipartite (2-colorable) if and only if it contains NO odd-length cycle!',
    },
    {
      stage: 'Key Observation',
      prompt: 'During BFS/DFS, when you explore edge `(u, v)` and `v` is already colored:',
      options: [
        'Always stop',
        'If `color[v] == color[u]`, conflict -> print `NO` immediately; if `color[v] == 1 - color[u]`, that edge is valid!',
        'Recolor `v` to match `u`',
        'Ignore already-colored neighbors',
      ],
      correctIndex: 1,
      explanation: 'Already-visited neighbors MUST still be checked for opposite color — skipping them completely misses odd cycles!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What if the graph has multiple **disconnected** components (component 1 is valid, component 2 has a triangle)?',
      options: [
        'Starting BFS once at node `1` suffices',
        'Loop `for (i = 1..n)`: whenever `color[i] == -1`, run BFS/DFS from `i` so disconnected odd cycles aren’t missed!',
        'Output YES',
        'Assume connected',
      ],
      correctIndex: 1,
      explanation: 'Disconnected graphs always need an outer loop checking every unvisited vertex `1..n`!',
    },
  ],
  'p-m11-09': [
    {
      stage: 'Small Example',
      prompt: 'Edges `1->2 (10)`, `1->3 (2)`, `3->2 (3)`. When Dijkstra pops `2` vs `3`, which settles shortest path to `2`?',
      options: ['`1->2` directly (`10`)', 'Node `3` pops first (`dist 2`), relaxing `2` down to `2 + 3 = 5`!', 'Both cost 10', 'Unreachable'],
      correctIndex: 1,
      explanation: 'Dijkstra pops the smallest unsettled distance first (`(2, node 3)`), discovering shortcut `1 -> 3 -> 2 = 5`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'In `priority_queue<pair<long long, int>, ..., greater<>>`, multiple stale pairs for node `u` can sit in the heap. What 1-line check keeps Dijkstra `O((N + M) log M)`?',
      options: [
        '`if (d != dist[u]) continue;` (skip outdated heap entry immediately!)',
        'Delete old pairs from heap manually',
        'Use BFS instead',
        'Break when `u == 1`',
      ],
      correctIndex: 0,
      explanation: 'Lazy deletion (`if (d > dist[u]) continue;`) avoids slow searches inside the priority queue!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What two bugs break Dijkstra on `n = 10^5`, weights `10^9`?',
      options: [
        '`INF` too small (`1e9` instead of `4e18`) + `dist` in `int` instead of `long long`!',
        'Using 1-indexing',
        'Sorted adjacency list',
        'Printing spaces',
      ],
      correctIndex: 0,
      explanation: 'Sum of path weights can reach `10^5 * 10^9 = 10^14`, so `dist[]` and `INF` (`~4e18`) MUST be 64-bit `long long`!',
    },
  ],

  // ---- M12: Dynamic Programming ----
  'p-m12-01': [
    {
      stage: 'Small Example',
      prompt: 'Ways to climb `n = 4` stairs using 1 or 2 steps (`dp[0]=1, dp[1]=1`):',
      options: ['`3`', '`4`', '`5` (`dp[2]=2, dp[3]=3, dp[4]=5`)', '`8`'],
      correctIndex: 2,
      explanation: 'You arrive at step `i` from `i - 1` or `i - 2`: `dp[4] = dp[3] + dp[2] = 3 + 2 = 5`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Why does plain recursion `solve(n-1) + solve(n-2)` TLE around `n = 45`, while DP runs in `O(N)`?',
      options: [
        'DP stores `dp[k]` once after computing it instead of recomputing overlapping subtrees exponentially (`2^N`)',
        'Recursion uses `int`',
        'Loops are compiled differently',
        'Memoization sorts inputs',
      ],
      correctIndex: 0,
      explanation: 'There are only `N` unique subproblems, so caching (`dp[i]`) eliminates exponential duplicate work.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'When counting ways modulo `10^9 + 7`, WHERE do you apply `% MOD`?',
      options: [
        'Only at final `cout << dp[n] % MOD`',
        'Inside the transition `(dp[i-1] + dp[i-2]) % MOD` at EVERY step so `dp[i]` never overflows!',
        'Only if `n > 1000`',
        'Before reading `n`',
      ],
      correctIndex: 1,
      explanation: 'Fibonacci exceeds even `unsigned long long` by `n = 94` — apply `% MOD` on every transition step!',
    },
  ],
  'p-m12-05': [
    {
      stage: 'Small Example',
      prompt: 'Knapsack `W = 5`, items `(w=3, v=40)` and `(w=2, v=25), (w=2, v=25)`. Optimal value?',
      options: ['`50` (`25 + 25`, weight 4)', '`65` (`40 + 25`, weight 5)', '`40`', '`90`'],
      correctIndex: 1,
      explanation: 'Combining item `(3, 40)` + `(2, 25)` fits weight `5` for value `65`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'When using a 1D rolling array `dp[c]` for **0/1 Knapsack** (each item at most ONCE), which loop direction for capacity `c` prevents reusing the same item multiple times?',
      options: [
        'Forward: `for (c = w; c <= W; c++)`',
        'Backward: `for (c = W; c >= w; c--)` (reads `dp[c - w]` from BEFORE current item!)',
        'Only even `c`',
        'Direction never matters',
      ],
      correctIndex: 1,
      explanation: 'Forward `c` reuses already-updated `dp[c - w]` (Unbounded Knapsack!), while backward `c` guarantees at most 1 copy per item!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Why must `dp[]` be `long long` instead of `int` when item values are `<= 10^9`?',
      options: [
        'Weights overflow',
        'Sum of selected item values can exceed `2 * 10^9` easily!',
        '`int` can’t index arrays',
        'Never needed',
      ],
      correctIndex: 1,
      explanation: 'Adding a few `10^9` values immediately overflows 32-bit `int` — always store DP values in `long long`.',
    },
  ],

  // ---- P1: Pointers & Memory ----
  'p-p1-01': [
    {
      stage: 'Small Example',
      prompt: 'Calling `ptrSwap(&x, &y)` with `x = 4, y = 9`: what type do `a` and `b` receive?',
      options: ['Copies of values `4` and `9`', 'Memory addresses (`int*`) pointing directly to `x` and `y` in `main()`', 'Arrays of size 2', 'References only'],
      correctIndex: 1,
      explanation: '`&x` yields the RAM address (`int*`) so dereferencing `*a` edits `x` in place!',
    },
    {
      stage: 'Key Observation',
      prompt: 'Inside `void ptrSwap(int* a, int* b)`, which line swaps the **values** stored at those addresses (rather than just local pointer copies)?',
      options: [
        '`int* tmp = a; a = b; b = tmp;`',
        '`int tmp = *a; *a = *b; *b = tmp;`',
        '`a = b;`',
        '`*a = a;`',
      ],
      correctIndex: 1,
      explanation: 'Swapping `a` and `b` without `*` only swaps local pointer parameters; `*a`, `*b` mutates the caller’s variables!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What happens if someone passes `a == b` (pointing to the SAME address) with XOR swap `*a ^= *b; *b ^= *a; *a ^= *b;`?',
      options: ['Swaps cleanly', 'Zeroes out the value (`x ^ x = 0`)! Classic `tmp` swap never breaks when `a == b`!', 'Segfaults', 'Doubles `x`'],
      correctIndex: 1,
      explanation: 'Aliasing (`a == b`) breaks clever XOR swaps cleanly into `0`, whereas `int tmp = *a;` handles aliasing safely!',
    },
  ],
  'p-p1-09': [
    {
      stage: 'Small Example',
      prompt: 'Reversing `[10, 20, 30, 40]` with `int* L = arr, *R = arr + n - 1`: after swap 1 -> `[40, 20, 30, 10]`, how do `L` and `R` move?',
      options: ['`L++, R++`', '`L++, R--` until `L >= R`', '`L--, R++`', 'Jump by `sizeof(int)` manually in bytes (`L += 4`)'],
      correctIndex: 1,
      explanation: 'C++ pointer arithmetic `L++` automatically advances by `1 * sizeof(int)` to the next element!',
    },
    {
      stage: 'Key Observation',
      prompt: 'Wait: why must you NOT write `L += sizeof(int)` on an `int*` pointer?',
      options: [
        'Pointer arithmetic already scales by `sizeof(int)`, so `L += 4` skips 4 ints (16 bytes) out of bounds!',
        'Compiler error',
        'Moves backward',
        'Subtracts 4',
      ],
      correctIndex: 0,
      explanation: 'Adding `+1` to an `int*` moves one `int` forward automatically.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What happens if the array has length `n = 1` or `0` and you initialize `R = arr + n - 1`?',
      options: [
        'For `n = 1`, `L == R` so `while (L < R)` safely does `0` swaps (for `n = 0`, check `n > 1` first so `arr - 1` isn’t dereferenced!)',
        'Crashes on `n = 1`',
        'Reverses incorrectly on odd `n`',
        'Skips middle two on even `n`',
      ],
      correctIndex: 0,
      explanation: '`while (L < R)` works for both odd and even `n >= 1`, leaving middle element untouched cleanly.',
    },
  ],

  // ---- P2: OOPs ----
  'p-p2-01': [
    {
      stage: 'Small Example',
      prompt: 'Given `Rectangle r(4, 5);`, what should `r.area()` and `r.perimeter()` return?',
      options: ['`20` and `18`', '`9` and `20`', '`18` and `20`', '`4` and `5`'],
      correctIndex: 0,
      explanation: 'Methods read the instance’s stored `length` and `width` directly without re-passing them.',
    },
    {
      stage: 'Key Observation',
      prompt: 'How do you keep object data safe while exposing clean `area()` / `perimeter()` behavior?',
      options: [
        'Make data members `private:` and expose `public:` constructor + methods',
        'Make everything static',
        'Use global variables',
        'Inherit from `iostream`',
      ],
      correctIndex: 0,
      explanation: 'Encapsulation keeps internal fields consistent while callers use clean public methods.',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'In C++, if a `class` omits `public:` above its constructor/methods, what is the default visibility inside `class` vs `struct`?',
      options: ['Both public', '`class` defaults to `private:` (compiler error when accessed in `main()`!), whereas `struct` defaults to `public:`', 'Both private', 'Random'],
      correctIndex: 1,
      explanation: 'Always explicitly write `public:` for your constructor and methods inside `class`!',
    },
  ],
  'p-p2-05': [
    {
      stage: 'Small Example',
      prompt: 'Adding fractions `1/6 + 1/3` gives `3/6`, which MUST reduce to:',
      options: ['`3/6`', '`1/2`', '`2/3`', '`6/3`'],
      correctIndex: 1,
      explanation: 'Divide both numerator and denominator by `gcd(|num|, den)` after every construction or operation.',
    },
    {
      stage: 'Key Observation',
      prompt: 'How should negative signs be normalized in a `Fraction(num, den)` class so `1/-2` matches `-1/2`?',
      options: [
        'Leave minus on denominator',
        'If `den < 0`, negate BOTH `num = -num; den = -den;` BEFORE reducing by `gcd(|num|, den)`',
        'Drop negative sign',
        'Only divide when positive',
      ],
      correctIndex: 1,
      explanation: 'Keeping `den > 0` makes equality checks, printing (`num/den`), and GCD normalization uniform!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Wait: what if `num == 0` and `den == -5`? After `den = 5` and `g = gcd(0, 5) = 5`, what does `(num/g)/(den/g)` give?',
      options: ['Division by zero', '`0/1`! Clean normalized zero fraction!', '`-0/5`', '`5/0`'],
      correctIndex: 1,
      explanation: '`std::gcd(0, 5) == 5`, so `0/5` reduces cleanly to `0/1`!',
    },
  ],

  // ---- P3: Linked Lists ----
  'p-p3-01': [
    {
      stage: 'Small Example',
      prompt: 'Reading `3` nodes `10 -> 20 -> 30`: where does `tail->next` point at the end?',
      options: ['Back to `head`', '`nullptr`', 'Uninitialized garbage', 'To `30`'],
      correctIndex: 1,
      explanation: 'Always initialize `Node(val)` with `next = nullptr` so traversal loops `while (cur != nullptr)` terminate cleanly.',
    },
    {
      stage: 'Key Observation',
      prompt: 'How do you append `n` elements in `O(N)` without re-walking from `head` each time (`O(N^2)`)?',
      options: [
        'Use a dummy head (or `head, tail` pointer pair) and advance `tail = tail->next` in `O(1)`',
        'Count nodes twice',
        'Use recursion backwards',
        'Store in a set',
      ],
      correctIndex: 0,
      explanation: 'A `dummy` node + `tail` pointer eliminates special `if (!head)` branching cleanly!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What happens if `n = 0` or `cur` becomes `nullptr` and your code accesses `cur->next`?',
      options: ['Returns `0`', 'Segmentation Fault (null pointer dereference)! Always guard `if (cur != nullptr)`', 'Prints empty line', 'Skips node'],
      correctIndex: 1,
      explanation: 'Checking `cur != nullptr` before `cur->val` / `cur->next` avoids all null-dereference crashes.',
    },
  ],
  'p-p3-09': [
    {
      stage: 'Small Example',
      prompt: 'Trace `1 -> 2 -> 3 -> 2 -> 1` (odd length 5) vs `1 -> 2 -> 2 -> 1` (even length 4): where does `slow` land when `fast` reaches the end?',
      options: [
        '`slow` lands cleanly at the middle (`3` for odd, second `2` or first `2` depending on loop condition!)',
        '`slow` lands at `head`',
        '`slow` lands past `tail`',
        'Both crash',
      ],
      correctIndex: 0,
      explanation: 'Using `while (fast->next && fast->next->next)` stops `slow` right at the end of the first half (`2` in len 4, `3` in len 5)!',
    },
    {
      stage: 'Key Observation',
      prompt: 'How can you check Linked List Palindrome in `O(N)` time and `O(1)` extra space?',
      options: [
        'Copy all values into a `vector` (`O(N)` space)',
        'Find middle (`slow`), **reverse the second half (`slow->next`) in-place**, then compare two pointers from `head` and `revHead`!',
        'Reverse the entire list in-place (overwrites original `head`!)',
        'Sort the list',
      ],
      correctIndex: 1,
      explanation: 'Reversing only `slow->next` lets you compare both halves forward in `O(1)` extra RAM!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'If a list has `n = 1` node (`[42]`), what should Palindrome Check output?',
      options: ['`NO`', '`YES` (empty or single-node list is always a palindrome!)', 'Crash if `head->next == nullptr`', '`0`'],
      correctIndex: 1,
      explanation: 'Single node (`!head || !head->next`) should immediately return `YES` before advancing `fast->next->next`.',
    },
  ],

  // ---- CF Maths Tiers (800-1900+) ----
  'pm-800-01': [
    {
      stage: 'Small Example',
      prompt: '`n = 10` students, capacity `c = 4` per bus. How many buses?',
      options: ['2 buses', '3 buses', '4 buses', '10 buses'],
      correctIndex: 1,
      explanation: 'Two buses hold 8; 2 leftover students need a 3rd bus (`ceil(10/4) = 3`).',
    },
    {
      stage: 'Key Observation',
      prompt: 'For `n, c <= 10^18`, why is `1 + (n - 1) / c` even safer than `(n + c - 1) / c`?',
      options: [
        'It uses floating point',
        'If `n = 9 * 10^18` and `c = 9 * 10^18`, `n + c` overflows signed 64-bit `long long`, whereas `n - 1` never overflows for `n >= 1`!',
        'It handles `c = 0`',
        'Same assembly speed',
      ],
      correctIndex: 1,
      explanation: '`1 + (n - 1) / c` works cleanly for EVERY `n >= 1, c >= 1` right up to `LLONG_MAX`!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Why NOT use `(long long)ceil((double)n / c)` on `10^18`?',
      options: ['Compile error', '`double` only has 53 bits (`~9 * 10^15`) of exact integers, so `double` rounds wrong near `10^18`!', 'Too slow', 'Uses extra RAM'],
      correctIndex: 1,
      explanation: 'Integer ceiling never uses floating-point arithmetic.',
    },
  ],
  'pm-800-05': [
    {
      stage: 'Small Example',
      prompt: 'In `[1, 2, 3, 4]`, there are `2` evens (`2,4`) and `2` odds (`1,3`). Which pairs `(i < j)` sum to an EVEN number?',
      options: ['Only `(2,4)` -> 1', '`(2,4)` and `(1,3)` -> 2 pairs (`even+even` or `odd+odd`)', '`(1,2)` and `(3,4)` -> 2', 'All 6 pairs'],
      correctIndex: 1,
      explanation: 'Sum of two integers is even iff they have the SAME parity (`E+E` or `O+O`).',
    },
    {
      stage: 'Key Observation',
      prompt: 'Instead of an `O(N^2)` nested loop checking all pairs (`N = 2 * 10^5` -> TLE!), how do you count in `O(N)`?',
      options: [
        'Sort the array',
        'Count `evenCnt` and `oddCnt`, then output `evenCnt*(evenCnt-1)/2 + oddCnt*(oddCnt-1)/2`',
        'Multiply `evenCnt * oddCnt`',
        'Find GCD',
      ],
      correctIndex: 1,
      explanation: '`C(E, 2) + C(O, 2)` computes all same-parity pairs in `O(1)` after one `O(N)` scan!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What TWO mistakes break this on `-10^9 <= a[i] <= 10^9` and `N = 2 * 10^5`?',
      options: [
        'Checking `x % 2 == 1` (misses `-3 % 2 == -1`!) + using `int` for `E * (E - 1) / 2` (`2e5 * 2e5 = 4e10` overflows `int`!)',
        'Only negatives fail',
        'Only `n = 1` fails',
        'Nothing overflows',
      ],
      correctIndex: 0,
      explanation: 'Check `x % 2 == 0` for evenness and store `evenCnt, oddCnt` as `long long`!',
    },
  ],
  'pm-1100-05': [
    {
      stage: 'Small Example',
      prompt: 'To compute `3^13`, write `13` in binary (`1101_2 = 8 + 4 + 1`). Which powers of `3` get multiplied?',
      options: ['`3^1 * 3^4 * 3^8`', '`3^2 * 3^8`', '`3^1 * 3^2 * 3^10`', 'All 13 copies'],
      correctIndex: 0,
      explanation: 'Square `a` each step and multiply into `res` whenever the binary bit `(b & 1)` is `1`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'How many loop iterations does `modPow` take for `b = 10^18`?',
      options: ['`10^9`', '`~60` iterations (`log2(10^18)`)', '`10^6`', '`18`'],
      correctIndex: 1,
      explanation: 'Dividing `b` by 2 each iteration finishes `10^18` in 60 steps!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What happens if `a = 10^18` and you forget `a %= MOD` BEFORE entering `while (b > 0)`?',
      options: ['Wait — `10^18 * 10^18 = 10^36` overflows `long long` immediately on the first `a * a`!', 'Automatically wraps accurately', 'Works for even `b`', 'Divides by 0'],
      correctIndex: 0,
      explanation: 'Always reduce `a %= MOD;` upfront so `a * a <= (10^9+7)^2 ~ 10^18 < LLONG_MAX`!',
    },
  ],
  'pm-1100-09': [
    {
      stage: 'Small Example',
      prompt: 'Can `[50, 75, 150, 100]` all become equal by multiplying elements by `2` or `3`?',
      options: ['No', 'Yes — reach `300` (`50*6, 75*4, 150*2, 100*3`)!', 'Only `50` and `100`', 'Only if dividing is allowed'],
      correctIndex: 1,
      explanation: 'Every element is `25 * (some 2s and 3s)` — after dividing out all `2`s and `3`s, every core equals `25`!',
    },
    {
      stage: 'Key Observation',
      prompt: 'Because you can ONLY multiply by `2` and `3`, which part of `a[i]` can NEVER change?',
      options: ['Its parity', 'The remaining product of prime factors `>= 5` after stripping all `2`s and `3`s!', 'Its last digit', 'Its bit length'],
      correctIndex: 1,
      explanation: 'All numbers can meet at a common multiple `LCM` iff every `a[i]` has the exact same non-`{2,3}` core!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'Should you actually compute the final common target number (`LCM`), which could easily exceed `10^18`?',
      options: ['Yes, multiply all cores', 'No! Just strip `2` and `3` from every `a[i]` and check if all remaining cores match `core[0]`!', 'Sort first', 'Take GCD only'],
      correctIndex: 1,
      explanation: 'Reducing downward never overflows and runs in `O(N log maxA)`!',
    },
  ],
  'pm-1400-05': [
    {
      stage: 'Small Example',
      prompt: 'How many integers in `[1..30]` are divisible by `{2, 3, or 5}`?',
      options: ['`15+10+6 = 31`', '`15+10+6 - (5+3+2) + 1 = 22`', '`15+10+6 - 1 = 30`', '`20`'],
      correctIndex: 1,
      explanation: 'Single multiples minus 2-prime intersections plus 3-prime intersection (`30/30 = 1`) = `22`!',
    },
    {
      stage: 'Key Observation',
      prompt: 'With `k <= 15` primes and `n <= 10^15`, what algorithm visits every subset cleanly?',
      options: ['Sieve up to `n = 10^15` (MLE!)', 'Bitmask Inclusion-Exclusion over `1 .. (1 << k) - 1` (`<= 32767` masks)', 'Two pointers', 'BFS'],
      correctIndex: 1,
      explanation: 'Enumerating `2^15 - 1` bitmasks takes microseconds and handles `n = 10^15` effortlessly!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'When multiplying primes inside a mask (`p = [2, 3, ..., 97]`), what breaks `long long prod *= p[i]`?',
      options: ['Prime `2`', 'Multiplying 15 primes exceeds `10^18`! Check `if (prod > n / p[i]) break;` BEFORE multiplying!', 'Even masks', 'Zero mask'],
      correctIndex: 1,
      explanation: 'Always check `prod > n / p[i]` before `prod *= p[i]` — once `prod > n`, `n / prod == 0` anyway!',
    },
  ],
  'pm-1400-09': [
    {
      stage: 'Small Example',
      prompt: 'Can `6x + 9y = 15` vs `6x + 9y = 14` have integer solutions `(x, y)`?',
      options: ['Both YES', '`15 -> YES`, `14 -> NO` (because `6x + 9y` is ALWAYS a multiple of `gcd(6, 9) = 3`!)', 'Both NO', '`15 -> NO`'],
      correctIndex: 1,
      explanation: 'Any integer combination `ax + by` must be divisible by `gcd(|a|, |b|)`, and by Bezout’s identity every multiple of `gcd` is achievable!',
    },
    {
      stage: 'Key Observation',
      prompt: 'What single divisibility test characterizes solvability whenever `(a, b) != (0, 0)`?',
      options: ['`c % a == 0`', '`c % std::gcd(llabs(a), llabs(b)) == 0`', '`a + b == c`', '`c >= 0`'],
      correctIndex: 1,
      explanation: 'Bezout’s identity guarantees exact integer solutions iff `gcd(|a|, |b|) | c`!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What input causes Division by Zero (`RE`) if you do `c % gcd(a, b)` blindly?',
      options: ['Negative `a`', '`a == 0 && b == 0` (`gcd(0, 0) == 0`, so check `c == 0 ? YES : NO` first!)', '`c == 0`', '`a == b`'],
      correctIndex: 1,
      explanation: 'Always guard `a == 0 && b == 0` before taking `% gcd`!',
    },
  ],
  'pm-1700-05': [
    {
      stage: 'Small Example',
      prompt: 'Staircase jumps `{1, 2, 3}` with `T(0)=1, T(1)=1, T(2)=2`: compute `T(3)` and `T(4)` by hand:',
      options: ['`3, 5`', '`4, 7` (`T(3)=1+1+2=4`, `T(4)=1+2+4=7`)', '`4, 8`', '`5, 9`'],
      correctIndex: 1,
      explanation: '`T(n) = T(n-1) + T(n-2) + T(n-3)` jumps to `4` then `7`.',
    },
    {
      stage: 'Key Observation',
      prompt: 'Since `n <= 10^18`, a `for (i = 3..n)` DP loop times out. How do we jump to `T(n)` in `O(27 log n)`?',
      options: [
        'Raise a `3 x 3` transition matrix `[[1,1,1],[1,0,0],[0,1,0]]` to power `n - 2` via binary matrix exponentiation',
        'Hash map memoization',
        'Sieve up to `10^18`',
        'Divide `n` by 3',
      ],
      correctIndex: 0,
      explanation: 'Matrix exponentiation evaluates any linear recurrence at `n = 10^18` in ~60 tiny `3 x 3` multiplies!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'What inputs fail if you raise the transition matrix to `n - 2` without guarding base cases first?',
      options: ['`n = 3`', '`n = 0, 1, 2` (`n - 2` is negative or skips `T(0) = 1`!) — handle `if (n <= 2) return (n <= 1 ? 1 : 2);` first', '`n = 10`', '`n = 10^18`'],
      correctIndex: 1,
      explanation: 'Always handle base indices (`n <= 2`) before computing `matPow(A, n - 2)`!',
    },
  ],
  'pm-1700-09': [
    {
      stage: 'Small Example',
      prompt: 'Misere Nim (whoever takes the LAST stone LOSES) with piles `[1, 1, 1]` vs `[1, 1]`: who wins?',
      options: [
        'In `[1, 1, 1]`, Alice takes 1 -> Bob takes 1 -> Alice forced to take last -> **SECOND wins**; in `[1, 1]`, **FIRST wins**!',
        'FIRST wins both',
        'SECOND wins both',
        'Standard Nim rules apply to `[1, 1, 1]`',
      ],
      correctIndex: 0,
      explanation: 'When ALL piles have `<= 1` stone, you have zero control — only whether the number of `1`s is even (`FIRST` wins) or odd (`SECOND` wins)!',
    },
    {
      stage: 'Key Observation',
      prompt: 'Why does Standard Nim’s `XOR != 0` theorem STILL apply cleanly whenever at least one pile has size `>= 2`?',
      options: [
        'Just before the game collapses to all-`1`s, the winning Standard-Nim player can always choose to leave an ODD number of `1`-piles instead of `0`!',
        'XOR counts piles >= 2',
        'Player 2 skips turns',
        'Misere always equals Standard',
      ],
      correctIndex: 0,
      explanation: 'Wait until the single `>= 2` pile can be turned into either `1` or `0` to force an odd count of `1`s on the opponent!',
    },
    {
      stage: 'Edge-Case Trap',
      prompt: 'If input is `[1, 1, 0]` (`n = 3`, with an empty `0`-stone pile!), why does checking `n % 2 == 0` fail?',
      options: [
        'Empty `0`-stone piles don’t cost a move! Count `ones` (`a[i] == 1`) and check `ones % 2 == 0` instead of `n % 2 == 0`!',
        '`0` piles win instantly',
        'XOR ignores `1`',
        'Stack overflows',
      ],
      correctIndex: 0,
      explanation: 'Counting actual `1`-piles cleanly ignores `0`-stone piles.',
    },
  ],
};

export const CRACK_LOGIC_BY_PROBLEM: Record<string, CrackLogicStep[]> = {
  ...BASE_CRACK_LOGIC_BY_PROBLEM,
  ...CRACK_LOGIC_EXTRA_1,
  ...CRACK_LOGIC_EXTRA_2,
};

export function getCrackLogicForProblem(problemId: string): CrackLogicStep[] | undefined {
  return CRACK_LOGIC_BY_PROBLEM[problemId];
}
