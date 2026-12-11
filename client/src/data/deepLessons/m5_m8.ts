import {
  MentalModelCard,
  MicroCheck,
  PrerequisiteCard,
  TopicMasteryItem,
} from '../types';

export interface ModuleSupplement {
  extraPrerequisites?: PrerequisiteCard[];
  masteryMap: TopicMasteryItem[];
  extraLessons: MentalModelCard[];
  extraChecks: MicroCheck[];
}

export const M5_M8_SUPPLEMENTS: Record<string, ModuleSupplement> = {
  'm5-math-number-theory': {
    extraPrerequisites: [
      {
        symbol: '((a % M) + M) % M',
        meaning: "In C++, `-7 % 5` evaluates to `-2`, NOT `3`! Always normalize subtraction modulo `M` so array indices and hashes stay non-negative.",
        example: 'long long diff = ((a - b) % MOD + MOD) % MOD;',
      },
      {
        symbol: 'a^(p-2) % p (Fermat)',
        meaning: "You CANNOT divide under `% MOD` (`(a / b) % M != (a % M) / (b % M)`). When `MOD` is prime (like `1e9+7` or `998244353`), `inv(b) = modPow(b, MOD - 2, MOD)`.",
        example: 'long long ans = a % MOD * modPow(b, MOD - 2, MOD) % MOD;',
      },
    ],
    masteryMap: [
      {
        pattern: 'O(sqrt(N)) Divisors & Prime Factorization',
        triggerSignal: 'Need factors or prime powers of 1 or a few integers `<= 10^12`',
        complexity: 'O(sqrt(N))',
        keyPitfall: 'Avoid counting `sqrt(N)` twice (`if (d != n / d)`) and always handle leftover `n > 1` after the loop!',
      },
      {
        pattern: 'Sieve of Eratosthenes + SPF (Smallest Prime Factor)',
        triggerSignal: 'Factorize `Q = 10^5` numbers up to `10^6` quickly',
        complexity: 'O(N log log N) sieve + O(log N) / query',
        keyPitfall: 'Using `O(sqrt(N))` per query for `10^5` numbers hits TLE — precompute `spf[x]` once instead.',
      },
      {
        pattern: 'Divisor Count & Divisor Sum Formula',
        triggerSignal: 'Product `N = prod p_i^e_i`, need number or sum of divisors',
        complexity: 'O(sqrt(N)) or O(log N) with SPF',
        keyPitfall: 'Forget `+1` in `prod (e_i + 1)` or overflow multiplying `long long` without `modPow`.',
      },
      {
        pattern: 'Binary Exponentiation & Safe Modulo',
        triggerSignal: 'Compute `a^b mod M` for `b <= 10^18`, or Fermat inverse `b^(M-2) mod M`',
        complexity: 'O(log b)',
        keyPitfall: 'Not reducing `a %= MOD` first (causes `a * a` overflow) or assuming `0^(-1)` exists.',
      },
      {
        pattern: 'Precomputed Factorial & O(1) nCr mod P',
        triggerSignal: 'Counting combinations `C(n, r) mod (10^9+7)` across many queries',
        complexity: 'O(N) precompute + O(1) per query',
        keyPitfall: "Returning `0` when `r < 0 || r > n` is mandatory — accessing `fact[-1]` crashes or gives WA.",
      },
      {
        pattern: 'Euclid GCD, Safe LCM & Difference Invariant',
        triggerSignal: '`a / b` fractions, tiling, or `gcd(a+x, b+x)` queries',
        complexity: 'O(log(min(a, b)))',
        keyPitfall: 'Writing `a * b / gcd(a, b)` overflows BEFORE dividing! Always write `(a / gcd(a, b)) * b`.',
      },
    ],
    extraLessons: [
      {
        id: 'mm-5-3',
        title: 'Modular Exponentiation (`modPow`) & Fermat Modular Division',
        plainEnglishWhy: 'Answers in CP grow faster than a 64-bit integer can hold, so problems ask for `ans % 1000000007`. Multiplication is easy (`(a * b) % M`), subtraction can go negative, and division requires multiplying by the modular inverse!',
        analogy: 'Think of a 12-hour clock (`MOD = 12`). Adding/multiplying hours wraps around cleanly, subtracting hours might go negative so you add 12 back, and dividing by 5 means asking: "What hour multiplied by 5 lands on 1?" (`5 * 5 = 25 ≡ 1 (mod 12)`).',
        summary: 'Compute `a^b mod M` in `O(log b)` steps by squaring `base` whenever we halve `exp`, and compute `(a / b) mod P` for prime `P` via `a * modPow(b, P - 2, P) % P`.',
        sampleInput: '2 10 1000000007',
        codeSnippet: `#include <iostream>
using namespace std;

const long long MOD = 1000000007;

long long modPow(long long base, long long exp) {
    long long res = 1;
    base %= MOD;
    while (exp > 0) {
        if (exp & 1LL) res = (res * base) % MOD;
        base = (base * base) % MOD;
        exp >>= 1;
    }
    return res;
}

int main() {
    long long a, b;
    cin >> a >> b;
    long long invB = modPow(b, MOD - 2);
    cout << "a^b = " << modPow(a, b) << "\\n";
    cout << "(a / b) mod P = " << ((a % MOD + MOD) % MOD * invB) % MOD << "\\n";
    return 0;
}`,
        codeLines: [
          { code: 'const long long MOD = 1000000007;', meaning: 'Declares prime modulus `10^9 + 7` as `long long` so products never drop into 32-bit `int`.' },
          { code: 'long long modPow(long long base, long long exp) {', meaning: 'Computes `base^exp % MOD` in `O(log exp)` multiplications.' },
          { code: '    long long res = 1;', meaning: 'Identity element for multiplication (`x^0 = 1`).', state: 'res = 1' },
          { code: '    base %= MOD;', meaning: 'Shrinks `base` below `MOD` immediately so `base * base <= 10^18` fits inside `long long`!' },
          { code: '    while (exp > 0) {', meaning: 'Processes bits of `exp` from least-significant bit upward.' },
          { code: '        if (exp & 1LL) res = (res * base) % MOD;', meaning: 'If current binary bit of `exp` is `1`, multiply this power of `base` into `res`.' },
          { code: '        base = (base * base) % MOD;', meaning: 'Squares `base` (`x -> x^2 -> x^4 -> x^8`) for the next bit position.' },
          { code: '        exp >>= 1;', meaning: 'Divides `exp` by 2, shifting to the next binary bit.' },
          { code: '    }', meaning: 'Stops after at most 60 iterations (`exp <= 10^18`).' },
          { code: '    long long invB = modPow(b, MOD - 2);', meaning: "By Fermat's Little Theorem (`b^(P-1) ≡ 1 mod P`), `b^(P-2)` is the exact multiplicative inverse of `b`!" },
          { code: '    cout << "(a / b) mod P = " << ((a % MOD + MOD) % MOD * invB) % MOD << "\\n";', meaning: 'Safe modulo normalization for `a` multiplied by `inv(b)`, reduced modulo `MOD`.' },
        ],
        commonMistake: 'Forgetting `base %= MOD` before the loop (`base = 10^12` overflows `long long` on the very first `base * base`!) or using Fermat inverse when `MOD` is NOT prime.',
        keyTakeaway: 'Never divide under modulo directly: always multiply by `modPow(b, MOD - 2)` when `MOD` is prime, and compute powers in `O(log exp)` using binary squaring.',
      },
      {
        id: 'mm-5-4',
        title: 'Smallest Prime Factor (SPF) Sieve — O(log N) Multi-Query Factorization',
        plainEnglishWhy: 'Trial division (`d * d <= n`) is too slow when a problem gives you `10^5` numbers up to `10^6` to factorize. Storing the **Smallest Prime Factor** of every number lets you factorize ANY number in ~20 divisions flat!',
        analogy: 'Instead of testing every key on a giant keyring for 100,000 locked doors, SPF pre-stamps every door `x` with its smallest prime key `spf[x]` so you just jump `x /= spf[x]` until `x == 1`.',
        summary: 'Precompute `spf[x]` with a Sieve in `O(N log log N)`, then peel primes via `while (x > 1) { p = spf[x]; ... x /= p; }` to get prime factors, divisor counts, and divisor sums in `O(log x)`.',
        sampleInput: '2\n36 84',
        codeSnippet: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    const int MAXN = 100000;
    vector<int> spf(MAXN + 1);
    for (int i = 1; i <= MAXN; ++i) spf[i] = i;
    for (int i = 2; 1LL * i * i <= MAXN; ++i) {
        if (spf[i] == i) {
            for (int j = i * i; j <= MAXN; j += i) {
                if (spf[j] == j) spf[j] = i;
            }
        }
    }

    int q;
    cin >> q;
    while (q--) {
        int x;
        cin >> x;
        long long divCount = 1;
        while (x > 1) {
            int p = spf[x], cnt = 0;
            while (x % p == 0) { x /= p; cnt++; }
            divCount *= (cnt + 1);
        }
        cout << divCount << "\\n";
    }
    return 0;
}`,
        codeLines: [
          { code: '    for (int i = 1; i <= MAXN; ++i) spf[i] = i;', meaning: 'Initially assume every number `i` is its own smallest prime factor.' },
          { code: '    for (int i = 2; 1LL * i * i <= MAXN; ++i) {', meaning: 'Loop candidate primes `i` up to `sqrt(MAXN)`.' },
          { code: '        if (spf[i] == i) {', meaning: 'If nobody smaller marked `i`, then `i` is prime!' },
          { code: '            for (int j = i * i; j <= MAXN; j += i) {', meaning: 'Every smaller multiple `< i*i` already has a prime factor `< i`.' },
          { code: '                if (spf[j] == j) spf[j] = i;', meaning: 'Only stamp `spf[j] = i` if `j` is unmarked so it retains its SMALLEST prime factor.', state: 'spf[12] = 2 (never overwritten by 3)' },
          { code: '            }', meaning: 'Ends inner multiple sweep.' },
          { code: '        }', meaning: 'Ends prime check.' },
          { code: '    }', meaning: 'SPF table ready in ~1 ms for `10^5`!' },
          { code: '        while (x > 1) {', meaning: 'Factorizes `x` in at most `log2(x) <= 20` prime divisions!' },
          { code: '            int p = spf[x], cnt = 0;', meaning: 'Reads the smallest prime dividing current `x` in `O(1)`.' },
          { code: '            while (x % p == 0) { x /= p; cnt++; }', meaning: 'Peels off the full power `p^cnt` of prime `p`.' },
          { code: '            divCount *= (cnt + 1);', meaning: 'Applies the combinatoric divisor rule: choose exponent `0..cnt` for prime `p` -> `(cnt + 1)` choices.' },
        ],
        commonMistake: 'Overwriting `spf[j] = i` without `if (spf[j] == j)` — then `spf[12]` becomes `3` and peeling by `spf[x]` breaks prime grouping!',
        keyTakeaway: 'When factoring many numbers `<= 10^6`, SPF sieve turns `O(Q sqrt(N))` into `O(N log log N + Q log N)` effortlessly.',
      },
      {
        id: 'mm-5-5',
        title: 'Combinatorics Table (`fact[]`, `invFact[]`) — O(1) `nCr mod P`',
        plainEnglishWhy: 'Computing `nCr = n! / (r! * (n - r)!)` takes `O(n)` per query if recomputed from scratch, and dividing overflows or breaks modulo. Precomputing `fact[i]` forward and `invFact[i]` backward gives ANY `nCr mod P` in `O(1)`!',
        analogy: 'Instead of computing `modPow` separately for every `invFact[i]`, compute `invFact[N]` ONCE at the top, then step down using `invFact[i - 1] = invFact[i] * i % MOD` — zero log factor!',
        summary: 'Build `fact[0..N]` up to `N`, compute `invFact[N] = modPow(fact[N], MOD - 2)` once, fill `invFact` downward in `O(N)`, then answer any `nCr(n, r)` in `O(1)`.',
        sampleInput: '5 2',
        codeSnippet: `#include <iostream>
#include <vector>
using namespace std;

const long long MOD = 1000000007;

long long modPow(long long b, long long e) {
    long long r = 1; b %= MOD;
    while (e > 0) {
        if (e & 1LL) r = r * b % MOD;
        b = b * b % MOD; e >>= 1;
    }
    return r;
}

int main() {
    const int MAXN = 200000;
    vector<long long> fact(MAXN + 1, 1), invFact(MAXN + 1, 1);
    for (int i = 1; i <= MAXN; ++i) fact[i] = fact[i - 1] * i % MOD;
    invFact[MAXN] = modPow(fact[MAXN], MOD - 2);
    for (int i = MAXN; i >= 1; --i) invFact[i - 1] = invFact[i] * i % MOD;

    auto nCr = [&](int n, int r) -> long long {
        if (r < 0 || r > n) return 0;
        return fact[n] * invFact[r] % MOD * invFact[n - r] % MOD;
    };

    int n, r;
    cin >> n >> r;
    cout << nCr(n, r) << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    for (int i = 1; i <= MAXN; ++i) fact[i] = fact[i - 1] * i % MOD;', meaning: 'Precomputes `0!, 1!, ..., MAXN! mod MOD` in linear time.' },
          { code: '    invFact[MAXN] = modPow(fact[MAXN], MOD - 2);', meaning: 'Single Fermat modular inverse call for the entire `2 * 10^5` table!' },
          { code: '    for (int i = MAXN; i >= 1; --i) invFact[i - 1] = invFact[i] * i % MOD;', meaning: 'Since `1 / (i-1)! = (1 / i!) * i`, each downward step uses just one multiply.' },
          { code: '    auto nCr = [&](int n, int r) -> long long {', meaning: 'Captures tables by reference to answer combinations in constant time.' },
          { code: '        if (r < 0 || r > n) return 0;', meaning: 'Essential boundary guard: there are 0 ways to pick negative or `> n` items.' },
          { code: '        return fact[n] * invFact[r] % MOD * invFact[n - r] % MOD;', meaning: 'Remember `% MOD` between the first multiply and second multiply so three `10^9` numbers never overflow `10^18`!' },
        ],
        commonMistake: 'Writing `(fact[n] * invFact[r] * invFact[n - r]) % MOD` without taking `% MOD` after the first product — multiplying three `~10^9` values gives `~10^27`, overflowing 64-bit `long long`!',
        keyTakeaway: 'Compute `invFact[N]` once and walk backward in `O(N)`; always reduce `% MOD` after every single multiplication.',
      },
    ],
    extraChecks: [
      {
        id: 'mc-5-4',
        kind: 'spot-bug',
        prompt: 'Why does `long long ans = ((a / b) % MOD);` fail on `(20 / 4) % 7` if you first reduced `a %= 7` and `b %= 7`?',
        code: `a %= MOD; b %= MOD;\nlong long ans = (a / b) % MOD; // BUG!`,
        hint: 'Check what `(20 % 7) = 6` and `4` do when divided: `6 / 4 = 1`, whereas `20 / 4 = 5`!',
        options: [
          'Integer division cannot follow modulo reduction — you MUST compute `a * modPow(b, MOD - 2) % MOD` (for prime MOD)',
          '`MOD` should be `10^9 + 8`',
          '`long long` division rounds toward `+infinity`',
        ],
        correctIndex: 0,
        explanation: 'Modulo preserves `+`, `-`, and `*`, NEVER `/`. Always invert the denominator with Fermat `modPow(b, MOD - 2, MOD)`.',
      },
      {
        id: 'mc-5-5',
        kind: 'predict',
        prompt: 'You must prime-factorize `Q = 2 * 10^5` query values, each `<= 10^6`. Which strategy passes easily under a 1s time limit?',
        code: `// Choice A: loop d = 2..sqrt(x) per query\n// Choice B: precompute spf[1..10^6] once, divide by spf[x] per query`,
        hint: 'Count steps: `2e5 * 1000 = 2e8` vs `1e6 * 2 + 2e5 * 20 ~ 6e6`.',
        options: [
          'Choice B (SPF sieve): `O(M log log M + Q log M)` runs in ~20ms',
          'Choice A is faster because no extra array is allocated',
          'Both take `O(Q * M)` steps',
        ],
        correctIndex: 0,
        explanation: 'SPF sieve does ~20 tiny lookups per query, while `O(sqrt(N))` does up to 1000 modulo checks per query and risks TLE.',
      },
    ],
  },

  'm6-greedy-twopointers': {
    extraPrerequisites: [
      {
        symbol: 'diff[l] += x; diff[r+1] -= x;',
        meaning: 'Difference Array: perform ANY range-add `[l, r] += x` in `O(1)`, then run ONE prefix sum at the end to recover all final elements in `O(N)`.',
        example: 'diff[l] += v; if (r + 1 < n) diff[r + 1] -= v;',
      },
      {
        symbol: 'Sort by end (R) vs start (L)',
        meaning: 'Max non-overlapping intervals -> sort by **earliest end `R`**; merging overlapping intervals -> sort by **earliest start `L`**.',
        example: 'sort(segs.begin(), segs.end(), [](auto &a, auto &b){ return a.second < b.second; });',
      },
    ],
    masteryMap: [
      {
        pattern: 'Exchange-Argument Sorting Greedy',
        triggerSignal: 'Reordering items to minimize penalty, lateness, or total cost',
        complexity: 'O(N log N)',
        keyPitfall: 'Using strict `<=` in custom `sort` comparators breaks strict weak ordering and causes Runtime Error (`SIGSEGV`)!',
      },
      {
        pattern: 'Interval Scheduling & Merging + Sweep Line',
        triggerSignal: 'Max disjoint intervals, merge overlaps, or max simultaneous active events',
        complexity: 'O(N log N)',
        keyPitfall: 'Sorting by start time for activity selection fails on `[1, 100], [2, 3], [4, 5]`; sort by `end` instead.',
      },
      {
        pattern: 'Opposite-End Two Pointers (Sorted Squeeze)',
        triggerSignal: 'Pair sum / container water / min-max bounds in a sorted array',
        complexity: 'O(N) after sort',
        keyPitfall: 'Forgetting to handle duplicate pairs or stopping when `l <= r` instead of `l < r` for distinct elements.',
      },
      {
        pattern: 'Variable Sliding Window (`L/R` Monotonic Window)',
        triggerSignal: 'Longest/shortest contiguous subarray with constraint over **non-negative** items',
        complexity: 'O(N)',
        keyPitfall: 'Sliding window FAILS on negative numbers (`sum` isn’t monotonic); use `prefixSum + map` when negatives exist!',
      },
      {
        pattern: 'Difference Array & Contribution Counting',
        triggerSignal: 'Many offline range updates `[l, r]`, or rearrange array to maximize weighted query sum',
        complexity: 'O(N + Q log N)',
        keyPitfall: 'Allocating `diff` of size `n` instead of `n + 1` causes out-of-bounds write at `diff[r + 1]`.',
      },
      {
        pattern: 'Median Minimizes L1 Distance',
        triggerSignal: 'Move all points `a[i]` to a common point `x` minimizing `sum |a[i] - x|`',
        complexity: 'O(N log N)',
        keyPitfall: 'Choosing the mean (`sum / n`) instead of the median gives wrong answers on skewed arrays.',
      },
    ],
    extraLessons: [
      {
        id: 'mm-6-3',
        title: 'Intervals Mastery: Earliest-End Scheduling vs Merging vs Sweep Line',
        plainEnglishWhy: 'Interval problems account for a huge slice of 1100–1500 Codeforces B/C questions, yet beginners mix up TWO completely opposite sort orders: sorting by END for choosing disjoint intervals vs sorting by START for merging or sweeping.',
        analogy: 'To attend the **most** meetings in one room, always take the one that frees up the room soonest (`end`). To find **busy blocks** across the day, line meetings up by when they start (`start`) and extend the end as overlaps chain together!',
        summary: 'Use `sort by end` for max disjoint intervals, `sort by start` for merging intervals, and `(pos, +1/-1)` events sorted by time for counting max concurrent overlaps.',
        sampleInput: '4\n1 10\n2 4\n5 8\n7 9',
        codeSnippet: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<pair<int, int>> iv(n);
    for (auto &[l, r] : iv) cin >> l >> r;

    // 1) Max non-overlapping intervals -> sort by END (second)
    sort(iv.begin(), iv.end(), [](const auto &a, const auto &b) {
        return a.second < b.second;
    });
    int chosen = 0, lastEnd = -1e9;
    for (auto &[l, r] : iv) {
        if (l >= lastEnd) {
            chosen++;
            lastEnd = r;
        }
    }
    cout << "Max disjoint: " << chosen << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    vector<pair<int, int>> iv(n);', meaning: 'Stores `[L, R]` intervals as `{L, R}` pairs.' },
          { code: '    for (auto &[l, r] : iv) cin >> l >> r;', meaning: 'Structured binding reads each interval cleanly.' },
          { code: '    sort(iv.begin(), iv.end(), [](const auto &a, const auto &b) {', meaning: 'Custom comparator for sorting by interval finish time.' },
          { code: '        return a.second < b.second;', meaning: 'Strict `<` is REQUIRED by C++ `std::sort` (never `<=`) to keep strict weak ordering!' },
          { code: '    });', meaning: 'Now earlier-ending intervals are always inspected first.' },
          { code: '    int chosen = 0, lastEnd = -1e9;', meaning: 'Tracks count picked and end coordinate of the last picked interval.' },
          { code: '    for (auto &[l, r] : iv) {', meaning: 'Scans intervals in increasing `end` order.' },
          { code: '        if (l >= lastEnd) {', meaning: 'If half-open / endpoint touching is allowed (`>= lastEnd`; use `> lastEnd` if endpoints conflict!).', state: 'Non-overlapping!' },
          { code: '            chosen++;', meaning: 'Safely take this interval.' },
          { code: '            lastEnd = r;', meaning: 'Advances timeline frontier to `r`.' },
          { code: '        }', meaning: 'Otherwise skipped because it overlaps our earlier-ending choice.' },
        ],
        commonMistake: 'Writing `return a.second <= b.second;` in `std::sort`! Equal elements returning `true` causes undefined behavior / segfault on big inputs.',
        keyTakeaway: 'Disjoint count -> sort by `end` (`<`); Merging overlaps -> sort by `start`; Max simultaneous overlaps -> `(coord, +1/-1)` sweep-line events.',
      },
      {
        id: 'mm-6-4',
        title: 'Variable Sliding Window (`[L..R]`) & Why Negatives Break It',
        plainEnglishWhy: 'Many Div. 2 B/C problems ask for the longest or shortest subarray satisfying "sum `<= S`" or "`<= K` distinct elements". Moving `R` right expands the window and moving `L` right shrinks it — so each element enters and leaves at most ONCE (`O(N)` total!).',
        analogy: 'Think of stretching and shrinking a caterpillar along the array: the head `r` steps forward one tile at a time, and whenever the caterpillar becomes invalid, the tail `l` pulls forward until valid again.',
        summary: 'Maintain `windowState` as `for (r = 0..n-1)`: add `a[r]`, `while (bad) remove a[l++]`, then update best answer with `r - l + 1`. Works ONLY when shrinking never makes badness worse (monotonicity)!',
        sampleInput: '6 7\n2 1 5 2 3 2',
        codeSnippet: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n; long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (int i = 0; i < n; ++i) cin >> a[i];

    int l = 0, bestLen = 0;
    long long sum = 0;
    for (int r = 0; r < n; ++r) {
        sum += a[r];
        while (l <= r && sum > S) {
            sum -= a[l];
            l++;
        }
        bestLen = max(bestLen, r - l + 1);
    }
    cout << bestLen << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    int l = 0, bestLen = 0;', meaning: '`l` only ever moves forward (`0 -> n`), guaranteeing `O(N)` total steps.' },
          { code: '    for (int r = 0; r < n; ++r) {', meaning: 'Expands right end of window `[l..r]` by one element.' },
          { code: '        sum += a[r];', meaning: 'Updates window invariant when `a[r]` enters.' },
          { code: '        while (l <= r && sum > S) {', meaning: 'Shrinks from the left ONLY while window violates `sum <= S` (requires `a[i] >= 0`!).' },
          { code: '            sum -= a[l];', meaning: 'Removes `a[l]` from running window state.' },
          { code: '            l++;', meaning: 'Advances tail pointer right.' },
          { code: '        }', meaning: 'Loop exits when `[l..r]` is the widest valid window ending at `r`.' },
          { code: '        bestLen = max(bestLen, r - l + 1);', meaning: 'Records maximum valid window length found so far.' },
        ],
        commonMistake: 'Applying this sliding window when `a[i]` can be negative (removing negative `a[l]` INCREASES `sum`!) or counting subarrays WITHOUT remembering that all suffixes `[l..r], [l+1..r], ..., [r..r]` (`r - l + 1` of them) are also valid when `[l..r]` is valid!',
        keyTakeaway: 'Whenever `good([l..r])` implies `good` on every subsegment inside `[l..r]`, two pointers finds both the longest window AND counts all good subarrays (`ans += r - l + 1`) in `O(N)`.',
      },
      {
        id: 'mm-6-5',
        title: 'Difference Arrays & Contribution Technique (Rearrangement Greedy)',
        plainEnglishWhy: 'When a problem gives `2 * 10^5` queries `[l, r]` and lets you permute the array to maximize total query sum, you CANNOT process queries one-by-one. Instead, reverse the question: "How many times does EACH index get counted?"',
        analogy: 'Instead of pouring paint over interval `[L, R]` a million times, just put a `+1` sticky note at `L` and a `-1` sticky note right after `R`. One walk across the array accumulates the exact paint thickness at every spot!',
        summary: 'Use `diff[l] += 1; diff[r + 1] -= 1;` to count frequency `freq[i]` of every index in `O(N + Q)`, then sort `a` and `freq` to pair largest values with largest frequencies (`sum a[i] * freq[i]`).',
        sampleInput: '5 2\n5 2 4 1 3\n1 3\n2 5',
        codeSnippet: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, q;
    cin >> n >> q;
    vector<long long> a(n), diff(n + 2, 0);
    for (int i = 0; i < n; ++i) cin >> a[i];
    while (q--) {
        int l, r; // 1-indexed inclusive [l, r]
        cin >> l >> r;
        diff[l] += 1;
        diff[r + 1] -= 1;
    }
    vector<long long> freq(n);
    long long cur = 0;
    for (int i = 1; i <= n; ++i) {
        cur += diff[i];
        freq[i - 1] = cur;
    }
    sort(a.begin(), a.end());
    sort(freq.begin(), freq.end());
    long long ans = 0;
    for (int i = 0; i < n; ++i) ans += a[i] * freq[i];
    cout << ans << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    vector<long long> a(n), diff(n + 2, 0);', meaning: 'Allocates `n + 2` slots so 1-indexed `diff[r + 1]` at `r = n` never goes out of bounds!' },
          { code: '        diff[l] += 1;', meaning: 'Starts adding `+1` query hit from position `l` onward.' },
          { code: '        diff[r + 1] -= 1;', meaning: 'Cancels that `+1` immediately after position `r`.' },
          { code: '    for (int i = 1; i <= n; ++i) {', meaning: 'Single sweep computes exact query count at every index in `O(N)`.' },
          { code: '        cur += diff[i];', meaning: 'Prefix sum of markers gives `freq` at index `i`.' },
          { code: '    sort(a.begin(), a.end());', meaning: 'Sorts element values smallest -> largest.' },
          { code: '    sort(freq.begin(), freq.end());', meaning: 'Sorts index frequencies smallest -> largest (Rearrangement Inequality!).' },
          { code: '    for (int i = 0; i < n; ++i) ans += a[i] * freq[i];', meaning: 'Pairs largest numbers with most-queried indices in `long long` (`10^5 * 10^5 * 10^5` overflows `int`!).' },
        ],
        commonMistake: 'Sizing `diff` to `n` instead of `n + 2` (segfaults on `diff[r + 1]` when `r == n`) or storing `ans` / `freq` in `int` instead of `long long`.',
        keyTakeaway: 'Difference arrays compress `Q` range updates into `O(N + Q)`, and pairing sorted contributions solves almost every "rearrange to maximize query sum" problem.',
      },
    ],
    extraChecks: [
      {
        id: 'mc-6-4',
        kind: 'spot-bug',
        prompt: 'What runtime bug hides inside this custom `sort` comparator for intervals?',
        code: `sort(iv.begin(), iv.end(), [](const auto &a, const auto &b) {\n    return a.second <= b.second;\n});`,
        hint: 'What happens if `a.second == b.second`? C++ `std::sort` demands `comp(x, x)` be `false`!',
        options: [
          'Using `<=` violates Strict Weak Ordering and can crash (`SIGSEGV`) or corrupt memory; always use `<`',
          'Lambdas cannot capture pairs',
          'It sorts in `O(N^2)` instead of `O(N log N)`',
        ],
        correctIndex: 0,
        explanation: 'Strict Weak Ordering requires irreflexivity (`comp(x, x) == false`). Always write `<` or `>`, NEVER `<=` or `>=`!',
      },
      {
        id: 'mc-6-5',
        kind: 'predict',
        prompt: 'In `a = [5, -10, 8, 2]` (contains negatives!), we want the longest subarray with sum `<= 5`. What does the standard positive sliding window do at `r = 2` (`sum = 5 - 10 + 8 = 3`)?',
        code: `// Trying sliding window on array with negative values`,
        hint: 'Think about `[10, -20, 5]` targeting `<= 5`: at `r=0` (`sum=10 > 5`), `l` kicks out `10` BEFORE reaching `-20`!',
        options: [
          'Sliding window skips `[10, -20, 5]` (sum `-5 <= 5`) because `l` prematurely discarded `10` at `r = 0`!',
          'Sliding window always works on arbitrary negative integers',
          'Difference array fixes sliding window',
        ],
        correctIndex: 0,
        explanation: 'Negative numbers break monotonicity: a previously too-large prefix can shrink later! For negative arrays, use prefix sums + `map` / monotonic deque instead.',
      },
    ],
  },

  'm7-binary-search': {
    extraPrerequisites: [
      {
        symbol: 'lower_bound vs upper_bound',
        meaning: '`lower_bound`: first element `>= x`. `upper_bound`: first element `> x`. Count of `x` in sorted vector `a` is literally `upper_bound(...) - lower_bound(...)`!',
        example: 'int cnt = upper_bound(all(a), x) - lower_bound(all(a), x);',
      },
      {
        symbol: 'Upper Mid: lo + (hi - lo + 1) / 2',
        meaning: 'When searching for the **LAST `true`** (`T T T F F` where true branch does `lo = mid`), floor-mid `lo + (hi - lo) / 2` causes an INFINITE LOOP at `[2, 3]`!',
        example: 'long long mid = lo + (hi - lo + 1) / 2; // when lo = mid',
      },
      {
        symbol: 'for (int it = 0; it < 100; ++it)',
        meaning: 'Real-number binary search trap: `while (hi - lo > 1e-9)` can hang infinitely due to `double` precision exhaustion! Fixed 80–100 iterations ALWAYS terminates with `~10^-30` relative precision.',
        example: 'for (int it = 0; it < 100; ++it) { double mid = (lo + hi) / 2; ... }',
      },
    ],
    masteryMap: [
      {
        pattern: 'First True (`F..F T..T`) Predicate Template',
        triggerSignal: 'Find **minimum** valid answer `X` where `can(X)` turns true and stays true',
        complexity: 'O(log(Range) * T(can))',
        keyPitfall: 'Forgetting `can(hi)` might overflow or starting `lo` too high when `0` is valid.',
      },
      {
        pattern: 'Last True (`T..T F..F`) Upper-Mid Template',
        triggerSignal: 'Find **maximum** valid answer `X` (e.g. Aggressive Cows max-min distance)',
        complexity: 'O(log(Range) * T(can))',
        keyPitfall: 'Writing `mid = lo + (hi - lo)/2` paired with `lo = mid` infinite-loops whenever `hi = lo + 1`!',
      },
      {
        pattern: 'STL `lower_bound` / `upper_bound` Queries',
        triggerSignal: 'Count elements in `[L, R]`, predecessor `<= x`, or coordinate compression',
        complexity: 'O(log N) per query',
        keyPitfall: 'Calling `lower_bound(s.begin(), s.end(), x)` on a `set` or `map` takes `O(N)`! Always call `s.lower_bound(x)` for `O(log N)`.',
      },
      {
        pattern: 'Peak / Bitonic & Rotated Sorted Search',
        triggerSignal: 'Sorted array shifted/rotated OR unimodal `inc then dec` mountain array',
        complexity: 'O(log N)',
        keyPitfall: 'Comparing `a[mid]` blindly without checking which half `[lo..mid]` vs `[mid..hi]` is sorted first.',
      },
      {
        pattern: 'Floating-Point Binary Search',
        triggerSignal: 'Find Nth root, min time/radius, max average with `1e-6` precision tolerance',
        complexity: 'O(100 * T(can))',
        keyPitfall: 'Using `while (hi - lo > 1e-12)` on values near `10^9` hits infinite loop (not enough mantissa bits)! Use `100` fixed iterations.',
      },
      {
        pattern: 'Binary Search + Greedy Verification (`can(mid)`)',
        triggerSignal: '"Minimize the maximum..." or "Maximize the minimum..." on `N <= 2e5`',
        complexity: 'O(N log(Answer))',
        keyPitfall: 'Using `int` for `hi` when sums/times reach `10^14` silently overflows `can(mid)`.',
      },
    ],
    extraLessons: [
      {
        id: 'mm-7-2',
        title: 'First `true` vs Last `true` — Killing Off-by-One & Infinite Loops Forever',
        plainEnglishWhy: 'Half of all Binary Search bugs happen because people memorize ONE template and reuse it for both "find the minimum valid X" (`lo..mid..hi`) AND "find the maximum valid X" (where `lo = mid` hangs forever on a 2-element range!).',
        analogy: 'Think of closing two sliding doors `[lo, hi]` when `lo = 4, hi = 5`. Floor-mid gives `4`: if `4` works and your rule says `lo = mid`, `lo` stays `4` forever! Ceiling-mid gives `5`: now `lo` either jumps to `5` or `hi` drops to `4`, closing cleanly every time.',
        summary: 'Use `mid = lo + (hi - lo) / 2` with `[hi = mid - 1, lo = mid + 1]` for **First True** (saving `ans = mid`), OR use upper-mid `mid = lo + (hi - lo + 1) / 2` when updating `lo = mid` in **Last True**.',
        sampleInput: '4 3\n1 2 8 9',
        codeSnippet: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, cows;
    cin >> n >> cows;
    vector<long long> stall(n);
    for (int i = 0; i < n; ++i) cin >> stall[i];
    sort(stall.begin(), stall.end());

    auto canPlace = [&](long long dist) {
        int placed = 1;
        long long last = stall[0];
        for (int i = 1; i < n; ++i) {
            if (stall[i] - last >= dist) {
                placed++;
                last = stall[i];
            }
        }
        return placed >= cows;
    };

    // Maximize minimum distance -> Last True [T T T F F]
    long long lo = 0, hi = stall.back() - stall.front();
    while (lo < hi) {
        long long mid = lo + (hi - lo + 1) / 2; // Upper-mid prevents infinite loop!
        if (canPlace(mid)) lo = mid;
        else hi = mid - 1;
    }
    cout << lo << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    auto canPlace = [&](long long dist) {', meaning: 'Greedy feasibility predicate: returns `true` iff `cows` fit with gap `>= dist`.' },
          { code: '        int placed = 1; long long last = stall[0];', meaning: 'Greedy insight: always place first cow at the leftmost stall `stall[0]`!' },
          { code: '            if (stall[i] - last >= dist) { placed++; last = stall[i]; }', meaning: 'Place next cow at the earliest valid stall at distance `>= dist`.' },
          { code: '    long long lo = 0, hi = stall.back() - stall.front();', meaning: 'Minimum answer `lo` works (`true`); maximum bound `hi` is span of stalls.' },
          { code: '    while (lo < hi) {', meaning: 'Shrinks interval `[lo, hi]` until `lo == hi` holds the exact answer!' },
          { code: '        long long mid = lo + (hi - lo + 1) / 2;', meaning: 'Ceiling midpoint MUST be paired with `lo = mid` so range always shrinks by `>= 1`.', state: 'At [4, 5], mid = 5' },
          { code: '        if (canPlace(mid)) lo = mid;', meaning: '`mid` works, so keep `mid` and discard `< mid`.' },
          { code: '        else hi = mid - 1;', meaning: '`mid` failed, so true answer is strictly `<= mid - 1`.' },
        ],
        commonMistake: 'Writing `mid = (lo + hi) / 2` together with `lo = mid` — when `lo = 4, hi = 5`, `mid` is `4` forever and the program gets Time Limit Exceeded!',
        keyTakeaway: 'Rule of thumb: if one branch writes `lo = mid`, ALWAYS use ceiling midpoint `(lo + hi + 1) / 2` (or keep `ans` and strictly use `lo = mid + 1` / `hi = mid - 1`).',
      },
      {
        id: 'mm-7-3',
        title: 'STL `lower_bound` / `upper_bound` — Range Counts & Set Pitfalls',
        plainEnglishWhy: 'Writing manual binary search for "how many elements are in `[L, R]`" or "find the smallest element `>= x`" is wasted effort when C++ `<algorithm>` gives you `lower_bound` and `upper_bound` in one line!',
        analogy: '`lower_bound(x)` points to the FIRST seat where `seat >= x` (would you sit BEFORE equal people? Yes!). `upper_bound(x)` points to the FIRST seat where `seat > x` (strictly past all copies of `x`). Subtracting them gives exact count of `x`!',
        summary: 'On a sorted `vector`, `upper_bound(all(a), R) - lower_bound(all(a), L)` counts all values inside `[L, R]` in `O(log N)`. NEVER pass `s.begin()/s.end()` of a `std::set` into `std::lower_bound` — use `s.lower_bound(x)`!',
        sampleInput: '6\n1 2 2 2 5 8\n2 5',
        codeSnippet: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, L, R;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;
    sort(a.begin(), a.end());
    cin >> L >> R;

    auto itL = lower_bound(a.begin(), a.end(), L);
    auto itR = upper_bound(a.begin(), a.end(), R);
    int countInRange = (int)(itR - itL);
    cout << "Elements in [" << L << ", " << R << "] = " << countInRange << "\\n";

    // Predecessor: largest element <= L
    auto itAfter = upper_bound(a.begin(), a.end(), L);
    if (itAfter != a.begin()) {
        cout << "Largest <= " << L << ": " << *prev(itAfter) << "\\n";
    }
    return 0;
}`,
        codeLines: [
          { code: '    sort(a.begin(), a.end());', meaning: '`lower_bound` and `upper_bound` silently return garbage on unsorted arrays!' },
          { code: '    auto itL = lower_bound(a.begin(), a.end(), L);', meaning: 'Points to the first element `>= L` (or `a.end()` if all `< L`).' },
          { code: '    auto itR = upper_bound(a.begin(), a.end(), R);', meaning: 'Points one past the last element `<= R` (first element `> R`).' },
          { code: '    int countInRange = (int)(itR - itL);', meaning: 'Random-access pointer arithmetic gives exact count in `[L, R]` in `O(log N)`!' },
          { code: '    auto itAfter = upper_bound(a.begin(), a.end(), L);', meaning: 'Everything strictly to the left of `itAfter` is `<= L`.' },
          { code: '    if (itAfter != a.begin()) {', meaning: 'Safety check! Never dereference `prev(it)` if `it == begin()`!' },
          { code: '        cout << "Largest <= " << L << ": " << *prev(itAfter) << "\\n";', meaning: 'One step left of `upper_bound(L)` is ALWAYS the largest element `<= L`.' },
        ],
        commonMistake: 'Calling `std::lower_bound(mySet.begin(), mySet.end(), x)` on a `std::set` or `std::map`! Because set iterators aren’t random access, `std::lower_bound` walks node-by-node in `O(N)` instead of `mySet.lower_bound(x)` in `O(log N)`!',
        keyTakeaway: 'On sorted vectors use free functions `upper_bound - lower_bound`; on `set`/`map` ALWAYS use the member method `s.lower_bound(x)`.',
      },
      {
        id: 'mm-7-4',
        title: 'Peak Finding & Rotated Sorted Arrays (Searching Without Full Sort)',
        plainEnglishWhy: 'Sometimes the array is NOT fully sorted — it was sorted and then rotated (`[5, 6, 7, 1, 2, 3]`), or goes up then down (`[1, 4, 9, 6, 2]`). Binary search STILL works in `O(log N)`!',
        analogy: 'On a mountain range (`up then down`), step into the middle: if the next step goes UP (`a[mid] < a[mid + 1]`), a peak MUST exist to your right! On a rotated array, at least ONE of `[lo..mid]` or `[mid..hi]` is guaranteed clean & sorted.',
        summary: 'In rotated arrays, test `if (a[lo] <= a[mid])` to detect whether the left half is normally sorted, then check if `target` lies inside `[a[lo], a[mid]]`; for peaks, compare `a[mid]` with `a[mid + 1]`.',
        sampleInput: '6 2\n5 6 7 1 2 3',
        codeSnippet: `#include <iostream>
#include <vector>
using namespace std;

int searchRotated(const vector<int> &a, int target) {
    int lo = 0, hi = (int)a.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[lo] <= a[mid]) { // Left half [lo..mid] is strictly sorted
            if (a[lo] <= target && target < a[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {               // Right half [mid..hi] is strictly sorted
            if (a[mid] < target && target <= a[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
        codeLines: [
          { code: '        int mid = lo + (hi - lo) / 2;', meaning: 'Check midpoint index.' },
          { code: '        if (a[mid] == target) return mid;', meaning: 'Found target immediately.' },
          { code: '        if (a[lo] <= a[mid]) {', meaning: 'Either `[lo..mid]` wraps around the pivot or doesn’t: `a[lo] <= a[mid]` guarantees `[lo..mid]` has NO break!', state: 'Left half clean' },
          { code: '            if (a[lo] <= target && target < a[mid]) hi = mid - 1;', meaning: 'If `target` falls inside that clean sorted interval, search left.' },
          { code: '            else lo = mid + 1;', meaning: 'Otherwise it MUST lie in the other half `[mid+1..hi]`.' },
          { code: '        } else {', meaning: 'Left half contained the cliff drop, so right half `[mid..hi]` is guaranteed sorted.' },
          { code: '            if (a[mid] < target && target <= a[hi]) lo = mid + 1;', meaning: 'If `target` fits cleanly inside `[a[mid], a[hi]]`, go right; else go left.' },
        ],
        commonMistake: 'Forgetting `else hi = mid - 1` or writing `<` instead of `<=` in `a[lo] <= target` (missing the endpoint `lo == mid` case!). If duplicates exist (`a[lo] == a[mid] == a[hi]`), shrink `lo++, hi--`.',
        keyTakeaway: 'Every `O(log N)` binary search just asks: "Which half can I mathematically rule out based on `mid`?"',
      },
      {
        id: 'mm-7-5',
        title: 'Floating-Point Binary Search — The Fixed 100-Iteration Rule',
        plainEnglishWhy: 'Geometry, speed/time, and average-value problems ask for real-number answers "accurate within `10^-6`". Beginners write `while (hi - lo > 1e-9)` — and get Time Limit Exceeded when numbers reach `10^9`!',
        analogy: 'A standard 64-bit `double` only holds ~15–17 decimal digits total. If `hi = 10^9`, the smallest representable gap between two floats near `10^9` is `~10^-7` — so `hi - lo` NEVER drops below `1e-9` and loops forever! Running 100 halvings shrinks ANY interval by `2^100 > 10^30` and always stops.',
        summary: 'Use `for (int it = 0; it < 100; ++it)` with `double mid = (lo + hi) * 0.5;` and `cout << fixed << setprecision(10)`. Never rely on `hi - lo > eps` loops on large floats.',
        sampleInput: '28 3',
        codeSnippet: `#include <cmath>
#include <iomanip>
#include <iostream>
using namespace std;

int main() {
    double x; int k;
    cin >> x >> k;
    double lo = 0.0, hi = max(1.0, x);
    for (int it = 0; it < 100; ++it) {
        double mid = (lo + hi) * 0.5;
        if (pow(mid, k) <= x) lo = mid;
        else hi = mid;
    }
    cout << fixed << setprecision(9) << lo << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    double lo = 0.0, hi = max(1.0, x);', meaning: 'Careful! For `0 < x < 1` (e.g. `sqrt(0.25) = 0.5`), the root is LARGER than `x`, so `max(1.0, x)` protects `hi`!' },
          { code: '    for (int it = 0; it < 100; ++it) {', meaning: 'Fixed 100 steps halves the search range `2^100 ≈ 1.26e30` times and NEVER hangs!' },
          { code: '        double mid = (lo + hi) * 0.5;', meaning: 'In continuous binary search there is no `+1` or `-1`: both endpoints update directly to `mid`.' },
          { code: '        if (pow(mid, k) <= x) lo = mid;', meaning: '`mid^k <= x` means root is `>= mid`.' },
          { code: '        else hi = mid;', meaning: 'Otherwise root is `<= mid`.' },
          { code: '    cout << fixed << setprecision(9) << lo << "\\n";', meaning: 'Always print with `fixed << setprecision(9)` (otherwise `cout` rounds to 6 digits / scientific notation!).' },
        ],
        commonMistake: 'Setting `hi = x` when `x < 1` (fails for `sqrt(0.25) = 0.5`!), using `while (hi - lo > 1e-12)`, or forgetting `fixed << setprecision(9)`.',
        keyTakeaway: 'On real numbers: `hi = max(1.0, x)`, fixed 100 iterations, set `lo = mid` / `hi = mid`, and print with `fixed << setprecision(9)`.',
      },
    ],
    extraChecks: [
      {
        id: 'mc-7-3',
        kind: 'spot-bug',
        prompt: 'Why does this "maximize minimum distance" binary search hang forever on small test cases?',
        code: `while (lo < hi) {\n    long long mid = lo + (hi - lo) / 2;\n    if (can(mid)) lo = mid;\n    else hi = mid - 1;\n}`,
        hint: 'Trace `lo = 3, hi = 4` when `can(3)` is `true`!',
        options: [
          '`mid` rounds down to `3 = lo`, so `lo = mid` repeats `[3, 4]` infinitely; use upper-mid `lo + (hi - lo + 1) / 2`',
          '`hi` should be `mid + 1`',
          'Missing `sort()`',
        ],
        correctIndex: 0,
        explanation: 'Floor-mid equals `lo` whenever `hi == lo + 1`. Any branch setting `lo = mid` needs ceiling-mid `lo + (hi - lo + 1) / 2`!',
      },
      {
        id: 'mc-7-4',
        kind: 'predict',
        prompt: 'Given `vector<int> a = {1, 3, 5, 5, 5, 8}`, what does `upper_bound(a.begin(), a.end(), 5) - lower_bound(a.begin(), a.end(), 5)` return?',
        code: `// Indices: 0:1, 1:3, 2:5, 3:5, 4:5, 5:8`,
        hint: '`lower_bound(5)` -> index 2; `upper_bound(5)` -> index 5 (first value `> 5`).',
        options: ['3', '2', '4'],
        correctIndex: 0,
        explanation: '`5 - 2 = 3`, the exact number of occurrences of `5` in `O(log N)`!',
      },
      {
        id: 'mc-7-5',
        kind: 'spot-bug',
        prompt: 'What causes a hidden TLE when computing a real number up to `10^-11` precision on `[0, 10^9]`?',
        code: `double lo = 0, hi = 1e9;\nwhile (hi - lo > 1e-11) { ... }`,
        hint: 'A 64-bit IEEE-754 `double` only has 53 bits (~15 decimal digits) of mantissa.',
        options: [
          'Around `10^8`, two adjacent `double`s are separated by `~1.5e-8 > 1e-11`, so the loop can NEVER terminate; loop `for (int i = 0; i < 100; ++i)` instead',
          '`double` should be `int`',
          '1e-11 evaluates to 0',
        ],
        correctIndex: 0,
        explanation: 'A fixed `100` iterations reduces ANY interval by `2^100` regardless of floating-point ULP rounding limits.',
      },
      {
        id: 'mc-7-code',
        kind: 'mini-code',
        prompt: 'Write a C++ program that reads `n`, target `x`, and a sorted array of `n` integers, then prints the **0-based index** of the first element `>= x` (or `n` if every element is `< x`).',
        code: '// Input: 5 6  /  2 4 6 6 9  ->  Output: 2',
        hint: 'Initialize `lo = 0, hi = n - 1, ans = n;`. Whenever `a[mid] >= x`, record `ans = mid;` and search LEFT (`hi = mid - 1`), else set `lo = mid + 1`.',
        explanation: 'Manual `lower_bound`: keeping `ans = n` handles targets larger than the whole array automatically!',
        starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Binary search for first index i where a[i] >= x (or print n)
    
    return 0;
}`,
        testCases: [
          { id: 't1', name: 'Middle duplicate hit', input: '5 6\n2 4 6 6 9\n', expectedOutput: '2' },
          { id: 't2', name: 'Larger than all elements', input: '4 100\n-5 0 3 10\n', expectedOutput: '4' },
          { id: 't3', name: 'Smaller than or equal to first', input: '3 -10\n-10 5 8\n', expectedOutput: '0', hidden: true },
        ],
      },
    ],
  },

  'm8-recursion-backtracking': {
    extraPrerequisites: [
      {
        symbol: '2^N Bitmask vs Recursion',
        meaning: 'When `N <= 20`, enumerating all `2^N` subsets with a loop `for (int mask = 0; mask < (1 << n); ++mask)` is often 3 lines shorter and faster than recursion!',
        example: 'if (mask & (1 << i)) sum += a[i];',
      },
      {
        symbol: 'Duplicate Pruning in Sorting',
        meaning: 'To avoid duplicate subsets or combinations from repeated values (`[1, 2, 2]`), sort first and skip `if (i > start && a[i] == a[i - 1]) continue;`.',
        example: 'if (i > idx && a[i] == a[i - 1]) continue;',
      },
      {
        symbol: 'O(N log N) Inversion Count',
        meaning: 'During Merge Sort, whenever `right[j] < left[i]`, `right[j]` is smaller than ALL remaining elements `[i..mid]` of the left sorted half: `inv += (mid - i + 1)`!',
        example: 'if (a[i] <= a[j]) tmp.push_back(a[i++]); else { inv += (mid - i + 1); tmp.push_back(a[j++]); }',
      },
    ],
    masteryMap: [
      {
        pattern: 'Subsets & Subsequences (Include / Exclude vs Bitmask)',
        triggerSignal: '`N <= 20`, sum/XOR over all subsets or subsequences',
        complexity: 'O(N * 2^N)',
        keyPitfall: 'Forgetting `pop_back()` after recursive return leaves stale elements in `cur`.',
      },
      {
        pattern: 'Duplicate-Free Combinations & Permutations',
        triggerSignal: 'Generate unique subsets/combinations summing to `target` with duplicates in input',
        complexity: 'O(2^N) / O(N!)',
        keyPitfall: 'Checking `a[i] == a[i-1]` with `i > 0` instead of `i > idx` skips legitimate multiple copies inside one branch!',
      },
      {
        pattern: 'Grid Backtracking (Path / Maze Search)',
        triggerSignal: 'Count/find paths on small `N <= 7` grid visiting cells once',
        complexity: 'O(4^(N*M)) pruned',
        keyPitfall: 'Forgetting to unmark `vis[r][c] = false` when backtracking blocks other valid paths.',
      },
      {
        pattern: 'N-Queens with `O(1)` Diagonal Arrays',
        triggerSignal: 'Place pieces safely across rows/cols/diagonals without re-scanning board',
        complexity: 'O(N!)',
        keyPitfall: 'Main diagonal `r - c` can be negative! Shift to `r - c + n` before indexing boolean array.',
      },
      {
        pattern: 'Recursion Time/Space Complexity & Tail Pruning',
        triggerSignal: 'Estimate if backtracking fits 1s (`N <= 20` -> `2^N`, `N <= 10` -> `N!`)',
        complexity: 'BranchingFactor ^ Depth',
        keyPitfall: 'Passing vectors by value (`vector<int> a`) instead of by reference (`vector<int> &a`) multiplies time & memory by `N`!',
      },
      {
        pattern: 'Divide & Conquer (Merge Sort & Inversions)',
        triggerSignal: 'Count pairs `(i < j, a[i] > a[j])` or merge-sort style problems',
        complexity: 'O(N log N)',
        keyPitfall: 'Forgetting `long long` for inversion count (up to `N*(N-1)/2 ~ 5*10^9` overflows `int`!).',
      },
    ],
    extraLessons: [
      {
        id: 'mm-8-2',
        title: 'Subsets & Subsequences — Pick/Skip Tree AND `1 << N` Bitmask Loop',
        plainEnglishWhy: 'Every CP problem with `N <= 20` asking you to split items into two groups or match a target sum is really asking you to try all `2^N` subsets. Knowing BOTH the recursive Pick/Skip pattern AND the iterative bitmask trick covers 100% of them.',
        analogy: 'Imagine `N` light switches in a row. Recursion flips switch 0, explores all downstream settings, then flips it off (`pop_back()`). A bitmask simply counts binary numbers `000..111` where each bit directly tells which switches are ON!',
        summary: 'Use Pick/Skip (`dfs(idx)` push -> recurse -> `pop_back()` -> recurse) when building pruned combinations, or `for (int mask = 0; mask < (1 << n); ++mask)` for ultra-clean `N <= 20` brute-force.',
        sampleInput: '3 5\n1 2 4',
        codeSnippet: `#include <iostream>
#include <vector>
using namespace std;

int countWays(int idx, int curSum, int target, const vector<int> &a) {
    if (idx == (int)a.size()) return curSum == target ? 1 : 0;
    int take = countWays(idx + 1, curSum + a[idx], target, a);
    int skip = countWays(idx + 1, curSum, target, a);
    return take + skip;
}

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> a(n);
    for (int &x : a) cin >> x;
    cout << "Recursion ways: " << countWays(0, 0, target, a) << "\\n";

    int bitWays = 0;
    for (int mask = 0; mask < (1 << n); ++mask) {
        int s = 0;
        for (int i = 0; i < n; ++i)
            if (mask & (1 << i)) s += a[i];
        if (s == target) bitWays++;
    }
    cout << "Bitmask ways: " << bitWays << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    if (idx == (int)a.size()) return curSum == target ? 1 : 0;', meaning: 'Base case: reached the leaf after deciding take/skip for all `n` items.' },
          { code: '    int take = countWays(idx + 1, curSum + a[idx], target, a);', meaning: 'Branch 1: include `a[idx]` and move to `idx + 1`.' },
          { code: '    int skip = countWays(idx + 1, curSum, target, a);', meaning: 'Branch 2: exclude `a[idx]` and move to `idx + 1`.' },
          { code: '    for (int mask = 0; mask < (1 << n); ++mask) {', meaning: 'Iterates every `n`-bit number `0..2^n - 1` (each integer IS one subset!).', state: '2^n masks total' },
          { code: '        for (int i = 0; i < n; ++i)', meaning: 'Checks which elements are turned ON in this subset.' },
          { code: '            if (mask & (1 << i)) s += a[i];', meaning: 'Bit `i` is `1` iff item `i` belongs to this mask.' },
        ],
        commonMistake: 'Writing `1 << n` when `n >= 31` (`int` shift overflows undefinedly — use `1LL << i` if checking larger bitmasks!) or passing `vector a` without `&` (copies the entire vector at every node!).',
        keyTakeaway: 'Pick/Skip builds pruned decision trees cleanly; `0..(1<<n)-1` enumerates every subset in 4 lines with zero recursion overhead.',
      },
      {
        id: 'mm-8-3',
        title: 'Unique Combinations, Permutations & Duplicate Pruning (`i > idx`)',
        plainEnglishWhy: 'When input has duplicates like `[1, 1, 2]`, naive backtracking outputs `[1, 2]` TWICE (once using the first `1`, once using the second `1`). Sorting first + one `if` skips duplicates at the same tree level while keeping genuine repeats inside a branch!',
        analogy: 'At a bakery tray with two identical glazed donuts in a row, picking Donut #1 vs skipping it and picking Donut #2 to start a box produces the SAME box — only pick an identical item if it is the FIRST option in this recursive level (`i == idx`) or `a[i] != a[i-1]`.',
        summary: 'Sort `a` first. Loop `for (int i = idx; i < n; ++i)`: skip `if (i > idx && a[i] == a[i - 1]) continue;`, push `a[i]`, recurse from `i + 1`, then `pop_back()`.',
        sampleInput: '4 4\n2 1 2 1',
        codeSnippet: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void dfs(int idx, int rem, const vector<int> &a, vector<int> &cur, int &cnt) {
    if (rem == 0) { cnt++; return; }
    for (int i = idx; i < (int)a.size(); ++i) {
        if (i > idx && a[i] == a[i - 1]) continue; // skip same-level duplicate
        if (a[i] > rem) break;                      // sorted prune!
        cur.push_back(a[i]);
        dfs(i + 1, rem - a[i], a, cur, cnt);
        cur.pop_back();
    }
}

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> a(n), cur;
    for (int &x : a) cin >> x;
    sort(a.begin(), a.end());
    int cnt = 0;
    dfs(0, target, a, cur, cnt);
    cout << "Unique combinations: " << cnt << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    sort(a.begin(), a.end());', meaning: 'Required! Grouping equal numbers side-by-side makes duplicate skipping + early `break` work.' },
          { code: '    if (rem == 0) { cnt++; return; }', meaning: 'Found one exact valid subset summing to `target`!' },
          { code: '    for (int i = idx; i < (int)a.size(); ++i) {', meaning: 'Tries picking the NEXT element starting at `idx`.' },
          { code: '        if (i > idx && a[i] == a[i - 1]) continue;', meaning: 'Key rule: `i > idx` means we ALREADY skipped `a[i-1]` at this exact decision slot, so skip duplicate `a[i]` too!', state: 'Allows [1, 1] across levels, bans duplicate [1, 2] at same level' },
          { code: '        if (a[i] > rem) break;', meaning: 'Since `a` is sorted (positive elements), every later item is also `> rem`, pruning the whole subtree!' },
          { code: '        cur.push_back(a[i]);', meaning: 'Choose `a[i]` into current subset.' },
          { code: '        dfs(i + 1, rem - a[i], a, cur, cnt);', meaning: 'Recurse starting from `i + 1` (use each element at most once; pass `i` instead to allow reuse!).' },
          { code: '        cur.pop_back();', meaning: 'Undo choice (backtrack) before trying `i + 1`.' },
        ],
        commonMistake: 'Writing `i > 0` instead of `i > idx` — checking `i > 0` prevents picking the second `1` even AFTER you picked the first `1`, missing valid subsets like `[1, 1, 2]`!',
        keyTakeaway: 'Always sort first, guard same-level repeats with `i > idx && a[i] == a[i - 1]`, and pair `push_back()` with `pop_back()`.',
      },
      {
        id: 'mm-8-4',
        title: 'N-Queens & Grid Backtracking — `O(1)` Pruning & State Rollback',
        plainEnglishWhy: 'Scanning the entire chessboard on every step makes backtracking slow. Tracking which columns and diagonals are occupied with boolean arrays turns every conflict check into `O(1)`!',
        analogy: 'On a grid, every cell `(r, c)` sits on one column `c`, one anti-diagonal where `r + c` is constant (`/`), and one main diagonal where `r - c` is constant (`\\`). Just flag those three lanes instead of scanning the board!',
        summary: 'Place row by row (`r = 0..N-1`): test `col[c]`, `diag1[r + c]`, and `diag2[r - c + n]` in `O(1)`, mark all three `1`, recurse to `r + 1`, then reset all three `0` on backtrack.',
        sampleInput: '8',
        codeSnippet: `#include <iostream>
#include <vector>
using namespace std;

int solveNQueens(int r, int n, vector<int> &col, vector<int> &d1, vector<int> &d2) {
    if (r == n) return 1;
    int ways = 0;
    for (int c = 0; c < n; ++c) {
        if (col[c] || d1[r + c] || d2[r - c + n]) continue;
        col[c] = d1[r + c] = d2[r - c + n] = 1;
        ways += solveNQueens(r + 1, n, col, d1, d2);
        col[c] = d1[r + c] = d2[r - c + n] = 0;
    }
    return ways;
}

int main() {
    int n; cin >> n;
    vector<int> col(n, 0), d1(2 * n + 1, 0), d2(2 * n + 1, 0);
    cout << solveNQueens(0, n, col, d1, d2) << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    if (r == n) return 1;', meaning: 'Placed one queen in every row `0..n-1` with zero conflicts -> 1 valid board!' },
          { code: '    for (int c = 0; c < n; ++c) {', meaning: 'Tries every column `c` in row `r` (only 1 queen per row needed, shrinking search from `N^2` to `N` choices/step!).' },
          { code: '        if (col[c] || d1[r + c] || d2[r - c + n]) continue;', meaning: '`r + c` identifies `/` diagonals; `r - c + n` shifts `\\` diagonals non-negative!' },
          { code: '        col[c] = d1[r + c] = d2[r - c + n] = 1;', meaning: 'Reserve column and both diagonals before descending.' },
          { code: '        ways += solveNQueens(r + 1, n, col, d1, d2);', meaning: 'Recurse to next row `r + 1`.' },
          { code: '        col[c] = d1[r + c] = d2[r - c + n] = 0;', meaning: 'Backtrack: ALWAYS release all three flags in reverse/clean symmetry!' },
        ],
        commonMistake: 'Indexing `d2[r - c]` without `+ n` (crashes with negative index when `c > r`!) or forgetting to unmark `vis[r][c] = 0` in grid path backtracking.',
        keyTakeaway: 'Row-by-row placement + `r + c` / `r - c + n` boolean lanes turns `O(N)` queen safety checks into `O(1)`.',
      },
      {
        id: 'mm-8-5',
        title: 'Divide & Conquer — Merge Sort & `O(N log N)` Inversion Count',
        plainEnglishWhy: 'Divide & Conquer splits a problem in half, solves left and right recursively, and counts cross-half interactions while merging in sorted order. Counting inversions (`i < j` with `a[i] > a[j]`) is its most famous CP superpower!',
        analogy: 'Imagine two pre-sorted lines of people (`Left` and `Right`). If `Right[j]` steps in line BEFORE `Left[i]`, then `Right[j]` is shorter than `Left[i]` AND everyone still behind `Left[i]` — so one comparison adds ALL `(mid - i + 1)` inversions at once!',
        summary: 'Split `[l..r]` at `mid`, sum inversions from left, right, and the merge step: whenever `a[j] < a[i]`, add `(mid - i + 1)` to `long long inv`.',
        sampleInput: '5\n2 4 1 3 5',
        codeSnippet: `#include <iostream>
#include <vector>
using namespace std;

long long mergeAndCount(vector<int> &a, int l, int mid, int r) {
    vector<int> tmp;
    tmp.reserve(r - l + 1);
    int i = l, j = mid + 1;
    long long inv = 0;
    while (i <= mid && j <= r) {
        if (a[i] <= a[j]) tmp.push_back(a[i++]);
        else {
            inv += (mid - i + 1);
            tmp.push_back(a[j++]);
        }
    }
    while (i <= mid) tmp.push_back(a[i++]);
    while (j <= r) tmp.push_back(a[j++]);
    for (int k = 0; k < (int)tmp.size(); ++k) a[l + k] = tmp[k];
    return inv;
}

long long sortCount(vector<int> &a, int l, int r) {
    if (l >= r) return 0;
    int mid = l + (r - l) / 2;
    return sortCount(a, l, mid) + sortCount(a, mid + 1, r) + mergeAndCount(a, l, mid, r);
}`,
        codeLines: [
          { code: '    if (l >= r) return 0;', meaning: 'A single element has 0 inversions and is already sorted.' },
          { code: '    if (a[i] <= a[j]) tmp.push_back(a[i++]);', meaning: 'Crucial `<=`! Equal elements are NOT inversions, so left comes first without adding to `inv`.' },
          { code: '        inv += (mid - i + 1);', meaning: 'Since `a[l..mid]` is sorted, `a[i] > a[j]` implies `a[i], a[i+1], ..., a[mid]` are ALL `> a[j]`!' },
          { code: '    for (int k = 0; k < (int)tmp.size(); ++k) a[l + k] = tmp[k];', meaning: 'Writes sorted range back into `a[l..r]` so parent calls receive sorted halves.' },
          { code: '    return sortCount(a, l, mid) + sortCount(a, mid + 1, r) + mergeAndCount(a, l, mid, r);', meaning: 'Total inversions = left-half + right-half + cross-half!' },
        ],
        commonMistake: 'Using `int` for `inv` (reverse-sorted `n = 10^5` has `~5 * 10^9` inversions!) or writing `<` instead of `<=` on `a[i] <= a[j]`, falsely counting equal pairs as inversions.',
        keyTakeaway: 'Merge Sort naturally solves cross-half counting problems in `O(N log N)` using sorted halves — just track `mid - i + 1` in `long long`.',
      },
    ],
    extraChecks: [
      {
        id: 'mc-8-3',
        kind: 'spot-bug',
        prompt: 'What goes wrong when removing duplicates in Subset Sum II with `i > 0` instead of `i > idx`?',
        code: `sort(a.begin(), a.end()); // a = [1, 1, 2]\nfor (int i = idx; i < n; ++i) {\n    if (i > 0 && a[i] == a[i - 1]) continue; // BUG!\n}`,
        hint: 'When `idx = 1` (after already picking `a[0] = 1`), `i = 1 > 0` and `a[1] == a[0]`!',
        options: [
          'It forbids picking the second `1` in deeper recursion, making valid subsets like `[1, 1]` impossible; use `i > idx`!',
          'Sorting reverses descending order',
          '`idx` can be negative',
        ],
        correctIndex: 0,
        explanation: '`i > idx` only skips duplicates at the SAME decision slot, while allowing repeated values in deeper recursive steps.',
      },
      {
        id: 'mc-8-4',
        kind: 'predict',
        prompt: 'Why is `(r - c + n)` used instead of `(r - c)` for the N-Queens main-diagonal `d2[...]` lookup array?',
        code: `if (col[c] || d1[r + c] || d2[r - c + n]) continue;`,
        hint: 'Check what `r - c` equals at row `0`, column `5`!',
        options: [
          'Because `r - c` ranges from `-(n-1)` to `+(n-1)`; adding `n` shifts every diagonal index safely to `>= 1`',
          'Because `r - c` overflows `int`',
          'To combine both diagonals into one array',
        ],
        correctIndex: 0,
        explanation: 'All cells sharing a `\\` diagonal have identical `r - c`, and shifting by `+ n` keeps array indices non-negative.',
      },
      {
        id: 'mc-8-5',
        kind: 'predict',
        prompt: 'During Merge Sort on `L = [2, 5, 7]` and `R = [3, 6]`, when `R[0] = 3` is chosen ahead of `L[1] = 5` (`i = 1`, `mid = 2`, `l = 0`), how many inversions does that step add?',
        code: `inv += (mid - i + 1);`,
        hint: 'Both `5` (index 1) and `7` (index 2) in `L` are greater than `3`!',
        options: ['2 (`mid - i + 1 = 2 - 1 + 1`)', '1', '3'],
        correctIndex: 0,
        explanation: '`3` hops past both remaining elements `{5, 7}` in the sorted left subarray, contributing `2` inversions in `O(1)`.',
      },
      {
        id: 'mc-8-code',
        kind: 'mini-code',
        prompt: 'Complete the recursive helper `int digitSum(long long n)` so `main()` prints the sum of decimal digits of `n` (`0 <= n <= 10^18`).',
        code: '// Input: 9074  ->  Output: 20',
        hint: 'Base case: `if (n == 0) return 0;`. Recursive step: `return (int)(n % 10) + digitSum(n / 10);`.',
        explanation: 'Each recursive call strips the last digit (`n % 10`) and shrinks the problem by a factor of `10` (`n / 10`) until reaching `0`.',
        starterCode: `#include <iostream>
using namespace std;

int digitSum(long long n) {
    // Base case & recursive step
    return 0;
}

int main() {
    long long n;
    cin >> n;
    cout << digitSum(n) << "\\n";
    return 0;
}`,
        testCases: [
          { id: 't1', name: 'Sample 9074', input: '9074\n', expectedOutput: '20' },
          { id: 't2', name: 'Zero base case', input: '0\n', expectedOutput: '0' },
          { id: 't3', name: '10^18 power of 10', input: '1000000000000000000\n', expectedOutput: '1', hidden: true },
        ],
      },
    ],
  },
};
