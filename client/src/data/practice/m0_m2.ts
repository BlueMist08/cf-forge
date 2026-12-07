import { PracticeProblem } from '../types';

export const PRACTICE_M0_M2: PracticeProblem[] = [
  // ==================== MODULE 0: C++ ZERO (10 problems) ====================
  {
    id: 'p-m0-01',
    moduleId: 'm0-cpp-zero',
    order: 1,
    title: 'Rectangle Area & Perimeter',
    difficulty: 'Warmup',
    playlistRef: 'L2: Variables & Basic Arithmetic',
    statement: 'Given the length `L` and width `W` of a rectangular garden, compute and print its **area** and **perimeter** separated by a space.',
    inputFormat: 'Two integers `L` and `W` (`1 <= L, W <= 10000`).',
    outputFormat: 'Print two integers: `area perimeter`.',
    constraintsText: '1 <= L, W <= 10000',
    examples: [{ input: '4 5', output: '20 18', note: 'Area = 4*5 = 20, Perimeter = 2*(4+5) = 18.' }],
    hints: [
      'Read `L` and `W` using `cin >> L >> W;`.',
      'Area is `L * W` and perimeter is `2 * (L + W)`.',
    ],
    logicWalkthrough: [
      'Declare two `int` variables `L` and `W`.',
      'Read both with `cin >> L >> W;`.',
      'Print `L * W`, a space `" "`, and `2 * (L + W)`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int L, W;
    cin >> L >> W;
    // Print area and perimeter
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int L, W;
    cin >> L >> W;
    cout << L * W << " " << 2 * (L + W) << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '4x5', input: '4 5\n', expectedOutput: '20 18' },
      { id: 't2', name: '1x1', input: '1 1\n', expectedOutput: '1 4' },
      { id: 't3', name: 'Max 10000', input: '10000 10000\n', expectedOutput: '100000000 40000', hidden: true },
    ],
  },
  {
    id: 'p-m0-02',
    moduleId: 'm0-cpp-zero',
    order: 2,
    title: 'Temperature Unit Converter',
    difficulty: 'Warmup',
    playlistRef: 'L2: Integer Division & Expressions',
    statement: 'Given a temperature `C` in Celsius (a multiple of `5`), print its equivalent in **Kelvin** (`C + 273`) and **Fahrenheit** (`(C * 9) / 5 + 32`).',
    inputFormat: 'One integer `C` (`-50 <= C <= 500`, divisible by 5).',
    outputFormat: 'Print `kelvin fahrenheit`.',
    constraintsText: '-50 <= C <= 500',
    examples: [{ input: '25', output: '298 77' }],
    hints: [
      'Notice `(C * 9) / 5` multiplies by 9 BEFORE dividing by 5.',
      'If you wrote `(9 / 5) * C`, integer division `9 / 5` would turn into `1`!',
    ],
    logicWalkthrough: [
      'Compute `int k = C + 273;`.',
      'Compute `int f = (C * 9) / 5 + 32;` so multiplication happens before `/ 5`.',
      'Print `k << " " << f << "\\n"`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int C;
    cin >> C;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int C;
    cin >> C;
    cout << C + 273 << " " << (C * 9) / 5 + 32 << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '25C', input: '25\n', expectedOutput: '298 77' },
      { id: 't2', name: '0C', input: '0\n', expectedOutput: '273 32' },
      { id: 't3', name: '-40C', input: '-40\n', expectedOutput: '233 -40', hidden: true },
    ],
  },
  {
    id: 'p-m0-03',
    moduleId: 'm0-cpp-zero',
    order: 3,
    title: 'Seconds to Hours, Minutes, Seconds',
    difficulty: 'Warmup',
    playlistRef: 'L3: Division & Modulo (%)',
    statement: 'Given a total duration `S` in seconds, break it down into whole **hours**, **minutes**, and **remaining seconds** (`0 <= m, s < 60`).',
    inputFormat: 'One non-negative integer `S` (`0 <= S <= 100000`).',
    outputFormat: 'Print three integers: `hours minutes seconds`.',
    constraintsText: '0 <= S <= 100000',
    examples: [{ input: '3665', output: '1 1 5' }],
    hints: [
      '1 hour = `3600` seconds, so `hours = S / 3600`.',
      'Remaining seconds after removing hours is `rem = S % 3600`. Now extract `minutes = rem / 60` and `seconds = rem % 60`.',
    ],
    logicWalkthrough: [
      'Divide `S` by `3600` to get `h`.',
      'Take `S %= 3600` to keep only leftover seconds under 1 hour.',
      'Divide leftover by `60` for `m`, and take `% 60` for `s`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int S;
    cin >> S;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int S;
    cin >> S;
    int h = S / 3600;
    S %= 3600;
    int m = S / 60;
    int s = S % 60;
    cout << h << " " << m << " " << s << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '3665', input: '3665\n', expectedOutput: '1 1 5' },
      { id: 't2', name: '59', input: '59\n', expectedOutput: '0 0 59' },
      { id: 't3', name: '0', input: '0\n', expectedOutput: '0 0 0', hidden: true },
    ],
  },
  {
    id: 'p-m0-04',
    moduleId: 'm0-cpp-zero',
    order: 4,
    title: 'Maximum of Three Numbers',
    difficulty: 'Warmup',
    playlistRef: 'L3: Conditionals (if / else)',
    statement: 'Read three integers `a`, `b`, and `c`, and print the **largest** among them.',
    inputFormat: 'Three space-separated integers `a b c` (`-10^9 <= a, b, c <= 10^9`).',
    outputFormat: 'Print the single largest integer.',
    constraintsText: '-10^9 <= a, b, c <= 10^9',
    examples: [{ input: '4 19 7', output: '19' }],
    hints: [
      'Start by assuming `int best = a;`.',
      'Compare `if (b > best) best = b;` and `if (c > best) best = c;`.',
    ],
    logicWalkthrough: [
      'Set `best = a` as the current champion.',
      'If `b` beats `best`, update `best = b`.',
      'If `c` beats `best`, update `best = c`, then print `best`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, c;
    cin >> a >> b >> c;
    int best = a;
    if (b > best) best = b;
    if (c > best) best = c;
    cout << best << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Middle max', input: '4 19 7\n', expectedOutput: '19' },
      { id: 't2', name: 'All negative', input: '-10 -3 -20\n', expectedOutput: '-3' },
      { id: 't3', name: 'Tied', input: '5 5 2\n', expectedOutput: '5', hidden: true },
    ],
  },
  {
    id: 'p-m0-05',
    moduleId: 'm0-cpp-zero',
    order: 5,
    title: 'Sign & Parity Classifier',
    difficulty: 'Core',
    playlistRef: 'L3: Nested Conditionals & % 2',
    statement: 'Given an integer `n`, classify it: if `n == 0` print `ZERO`. Otherwise print `POSITIVE` or `NEGATIVE`, followed by a space and `EVEN` or `ODD`.',
    inputFormat: 'One integer `n` (`-10^9 <= n <= 10^9`).',
    outputFormat: '`ZERO`, or `<SIGN> <PARITY>`.',
    constraintsText: '-10^9 <= n <= 10^9',
    examples: [{ input: '-7', output: 'NEGATIVE ODD' }],
    hints: [
      'Check `if (n == 0)` first and return early!',
      'In C++, `-7 % 2` is `-1` (NOT `+1`!). So check evenness with `n % 2 == 0` instead of `n % 2 == 1`.',
    ],
    logicWalkthrough: [
      'If `n == 0`, print `"ZERO\\n"` and stop.',
      'Print `"POSITIVE "` if `n > 0` else `"NEGATIVE "`.',
      'Check `n % 2 == 0` (works for both positive and negative!) to print `"EVEN"` or `"ODD"`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    if (n == 0) {
        cout << "ZERO\\n";
    } else {
        cout << (n > 0 ? "POSITIVE " : "NEGATIVE ");
        cout << (n % 2 == 0 ? "EVEN\\n" : "ODD\\n");
    }
    return 0;
}`,
    testCases: [
      { id: 't1', name: '-7', input: '-7\n', expectedOutput: 'NEGATIVE ODD' },
      { id: 't2', name: '0', input: '0\n', expectedOutput: 'ZERO' },
      { id: 't3', name: '12', input: '12\n', expectedOutput: 'POSITIVE EVEN' },
      { id: 't4', name: '-8', input: '-8\n', expectedOutput: 'NEGATIVE EVEN', hidden: true },
    ],
  },
  {
    id: 'p-m0-06',
    moduleId: 'm0-cpp-zero',
    order: 6,
    title: 'Valid Triangle Sides',
    difficulty: 'Core',
    playlistRef: 'L3: Logical AND (&&)',
    statement: 'Given three positive side lengths `a`, `b`, `c`, print `VALID` if they can form a triangle with strictly positive area, otherwise print `INVALID`.',
    inputFormat: 'Three integers `a b c` (`1 <= a, b, c <= 10^9`).',
    outputFormat: '`VALID` or `INVALID`.',
    constraintsText: '1 <= a, b, c <= 10^9',
    examples: [{ input: '3 4 5', output: 'VALID' }, { input: '1 2 3', output: 'INVALID' }],
    hints: [
      'Triangle Inequality: the sum of ANY two sides must be strictly greater (`>`) than the third side.',
      'Careful with `10^9 + 10^9 = 2×10^9`—using `long long` guarantees `a + b` never overflows.',
    ],
    logicWalkthrough: [
      'Read `a, b, c` as `long long`.',
      'Check `a + b > c && a + c > b && b + c > a`.',
      'If all three hold, print `VALID`, otherwise `INVALID`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long a, b, c;
    cin >> a >> b >> c;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, c;
    cin >> a >> b >> c;
    if (a + b > c && a + c > b && b + c > a) cout << "VALID\\n";
    else cout << "INVALID\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '3-4-5', input: '3 4 5\n', expectedOutput: 'VALID' },
      { id: 't2', name: 'Degenerate 1-2-3', input: '1 2 3\n', expectedOutput: 'INVALID' },
      { id: 't3', name: 'Large sides', input: '1000000000 1000000000 1000000000\n', expectedOutput: 'VALID', hidden: true },
    ],
  },
  {
    id: 'p-m0-07',
    moduleId: 'm0-cpp-zero',
    order: 7,
    title: 'Leap Year Validator',
    difficulty: 'Core',
    playlistRef: 'L3: Compound Boolean Logic',
    statement: 'Given a year `y`, print `YES` if it is a leap year, otherwise `NO`. A year is a leap year if it is divisible by `400`, OR divisible by `4` and NOT divisible by `100`.',
    inputFormat: 'One integer `y` (`1 <= y <= 10000`).',
    outputFormat: '`YES` or `NO`.',
    constraintsText: '1 <= y <= 10000',
    examples: [{ input: '2000', output: 'YES' }, { input: '1900', output: 'NO' }],
    hints: [
      'Translate the rule word-for-word using `%`, `==`, `!=`, `&&`, and `||`.',
      'Check `y % 400 == 0 || (y % 4 == 0 && y % 100 != 0)`.',
    ],
    logicWalkthrough: [
      'Century years like `1900` are divisible by `4` AND `100`, so they are NOT leap years unless also divisible by `400` (`2000`).',
      'Write the single boolean expression and print `YES` or `NO`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int y;
    cin >> y;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int y;
    cin >> y;
    if (y % 400 == 0 || (y % 4 == 0 && y % 100 != 0)) cout << "YES\\n";
    else cout << "NO\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '2000', input: '2000\n', expectedOutput: 'YES' },
      { id: 't2', name: '1900', input: '1900\n', expectedOutput: 'NO' },
      { id: 't3', name: '2024', input: '2024\n', expectedOutput: 'YES' },
      { id: 't4', name: '2023', input: '2023\n', expectedOutput: 'NO', hidden: true },
    ],
  },
  {
    id: 'p-m0-08',
    moduleId: 'm0-cpp-zero',
    order: 8,
    title: 'Tiered Electricity Bill',
    difficulty: 'Core',
    playlistRef: 'L3: Else-If Chains',
    statement: 'An electric company charges: **₹5/unit** for the first `100` units, **₹7/unit** for the next `100` units (`101..200`), and **₹10/unit** for every unit above `200`. Given units `u`, print the total bill.',
    inputFormat: 'One non-negative integer `u` (`0 <= u <= 10^5`).',
    outputFormat: 'Single integer: total bill.',
    constraintsText: '0 <= u <= 10^5',
    examples: [{ input: '150', output: '850', note: '100*5 + 50*7 = 500 + 350 = 850.' }],
    hints: [
      'Split into 3 cases: `u <= 100`, `u <= 200`, and `u > 200`.',
      'If `u > 200`, the first `100` cost `500`, the next `100` cost `700`, and `(u - 200)` cost `10` each!',
    ],
    logicWalkthrough: [
      'If `u <= 100`: `bill = u * 5`.',
      'Else if `u <= 200`: `bill = 500 + (u - 100) * 7`.',
      'Else: `bill = 1200 + (u - 200) * 10`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long u;
    cin >> u;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long u;
    cin >> u;
    if (u <= 100) cout << u * 5 << "\\n";
    else if (u <= 200) cout << 500 + (u - 100) * 7 << "\\n";
    else cout << 1200 + (u - 200) * 10 << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '50 units', input: '50\n', expectedOutput: '250' },
      { id: 't2', name: '150 units', input: '150\n', expectedOutput: '850' },
      { id: 't3', name: '250 units', input: '250\n', expectedOutput: '1700' },
      { id: 't4', name: '0 units', input: '0\n', expectedOutput: '0', hidden: true },
    ],
  },
  {
    id: 'p-m0-09',
    moduleId: 'm0-cpp-zero',
    order: 9,
    title: 'Median of Three Scores',
    difficulty: 'Mastery',
    playlistRef: 'L3: Logical Deduction',
    statement: 'Given three integers `a`, `b`, and `c` (not necessarily distinct), print the **middle value** when sorted.',
    inputFormat: 'Three integers `a b c` (`-10^9 <= a, b, c <= 10^9`).',
    outputFormat: 'Single integer: the median.',
    constraintsText: '-10^9 <= a, b, c <= 10^9',
    examples: [{ input: '10 4 7', output: '7' }],
    hints: [
      'The middle value is `(sum of all 3) - min - max`!',
      'Be careful with `long long` if adding `a + b + c` when numbers are `10^9`.',
    ],
    logicWalkthrough: [
      'Find `mn` (smallest of `a, b, c`) and `mx` (largest of `a, b, c`) using `if` comparisons.',
      'In `long long`, `median = (a + b + c) - mn - mx`.',
      'Notice this handles duplicates like `5 5 9` (`5`) automatically!',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long a, b, c;
    cin >> a >> b >> c;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, c;
    cin >> a >> b >> c;
    long long mn = a, mx = a;
    if (b < mn) mn = b;
    if (c < mn) mn = c;
    if (b > mx) mx = b;
    if (c > mx) mx = c;
    cout << (a + b + c) - mn - mx << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '10 4 7', input: '10 4 7\n', expectedOutput: '7' },
      { id: 't2', name: 'Duplicates 5 5 9', input: '5 5 9\n', expectedOutput: '5' },
      { id: 't3', name: 'Large', input: '1000000000 -1000000000 42\n', expectedOutput: '42', hidden: true },
    ],
  },
  {
    id: 'p-m0-10',
    moduleId: 'm0-cpp-zero',
    order: 10,
    title: 'Overlapping Time Intervals',
    difficulty: 'Mastery',
    playlistRef: 'L3: Interval Thinking',
    statement: 'Two meetings span closed time intervals `[s1, e1]` and `[s2, e2]` (`s1 <= e1`, `s2 <= e2`). Print `OVERLAP` if they share at least one instant (including touching at an endpoint), otherwise print `SEPARATE`.',
    inputFormat: 'Four integers `s1 e1 s2 e2` (`0 <= s <= e <= 10^9`).',
    outputFormat: '`OVERLAP` or `SEPARATE`.',
    constraintsText: '0 <= s <= e <= 10^9',
    examples: [{ input: '1 5 4 8', output: 'OVERLAP' }, { input: '1 3 4 6', output: 'SEPARATE' }],
    hints: [
      'When do two intervals NOT overlap? Only when one finishes strictly before the other starts (`e1 < s2 || e2 < s1`)!',
      'Equivalently, they overlap iff `max(s1, s2) <= min(e1, e2)`.',
    ],
    logicWalkthrough: [
      'Compute the later start `L = (s1 > s2 ? s1 : s2)`.',
      'Compute the earlier end `R = (e1 < e2 ? e1 : e2)`.',
      'If `L <= R`, they share `[L, R]` -> `OVERLAP`, else `SEPARATE`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int s1, e1, s2, e2;
    cin >> s1 >> e1 >> s2 >> e2;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int s1, e1, s2, e2;
    cin >> s1 >> e1 >> s2 >> e2;
    if (e1 < s2 || e2 < s1) cout << "SEPARATE\\n";
    else cout << "OVERLAP\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Overlap', input: '1 5 4 8\n', expectedOutput: 'OVERLAP' },
      { id: 't2', name: 'Separate', input: '1 3 4 6\n', expectedOutput: 'SEPARATE' },
      { id: 't3', name: 'Touching', input: '1 4 4 9\n', expectedOutput: 'OVERLAP', hidden: true },
    ],
  },

  // ==================== MODULE 1: LOOPS, PATTERNS & BITWISE (10 problems) ====================
  {
    id: 'p-m1-01',
    moduleId: 'm1-loops-patterns',
    order: 1,
    title: 'Sum of First N Odd Numbers',
    difficulty: 'Warmup',
    playlistRef: 'L4: For Loop Accumulation',
    statement: 'Given `n`, use a loop to compute and print the sum of the first `n` positive odd integers (`1 + 3 + 5 + ...`).',
    inputFormat: 'One integer `n` (`1 <= n <= 10^5`).',
    outputFormat: 'Single integer: the sum.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '4', output: '16', note: '1 + 3 + 5 + 7 = 16.' }],
    hints: [
      'The `i`-th odd number (`i = 0, 1, ..., n-1`) is `2 * i + 1`.',
      'Because `n = 10^5`, the answer `n^2` reaches `10^10`, so store `sum` in `long long`!',
    ],
    logicWalkthrough: [
      'Initialize `long long sum = 0;`.',
      'Loop `for (int i = 0; i < n; i++)` and add `2LL * i + 1`.',
      'Print `sum`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long sum = 0;
    for (int i = 0; i < n; i++) sum += 2LL * i + 1;
    cout << sum << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'n=4', input: '4\n', expectedOutput: '16' },
      { id: 't2', name: 'n=1', input: '1\n', expectedOutput: '1' },
      { id: 't3', name: 'n=100000', input: '100000\n', expectedOutput: '10000000000', hidden: true },
    ],
  },
  {
    id: 'p-m1-02',
    moduleId: 'm1-loops-patterns',
    order: 2,
    title: 'Count Evens and Odds',
    difficulty: 'Warmup',
    playlistRef: 'L4: Loop + Counting',
    statement: 'Read an integer `n`, followed by `n` integers. Print how many are **even** and how many are **odd**.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers.',
    outputFormat: 'Print `evenCount oddCount`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5\n1 2 3 4 6', output: '3 2' }],
    hints: [
      'Initialize `int ev = 0, od = 0;` BEFORE the loop.',
      'Inside the loop, read `x` and check `if (x % 2 == 0) ev++; else od++;`.',
    ],
    logicWalkthrough: [
      'Keep two counters `ev` and `od` starting at `0`.',
      'Loop `n` times reading each value `x`.',
      'Increment `ev` if divisible by 2, else `od`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int ev = 0, od = 0;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        if (x % 2 == 0) ev++; else od++;
    }
    cout << ev << " " << od << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5\n1 2 3 4 6\n', expectedOutput: '3 2' },
      { id: 't2', name: 'Negatives', input: '3\n-2 -3 0\n', expectedOutput: '2 1' },
    ],
  },
  {
    id: 'p-m1-03',
    moduleId: 'm1-loops-patterns',
    order: 3,
    title: 'Exact Factorial (Up to 20!)',
    difficulty: 'Warmup',
    playlistRef: 'L4: Product Accumulation',
    statement: 'Given `n` (`0 <= n <= 20`), print `n!` (`1 × 2 × ... × n`, where `0! = 1`).',
    inputFormat: 'One integer `n` (`0 <= n <= 20`).',
    outputFormat: 'Single integer `n!`.',
    constraintsText: '0 <= n <= 20',
    examples: [{ input: '5', output: '120' }],
    hints: [
      '`20!` is `2.43 × 10^18`, which overflows `int` (`2×10^9`)! Use `long long`.',
      'Start `long long fact = 1;` so `n = 0` automatically outputs `1`.',
    ],
    logicWalkthrough: [
      'Initialize `long long fact = 1;`.',
      'Loop `for (int i = 2; i <= n; i++) fact *= i;`.',
      'Print `fact`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long fact = 1;
    for (int i = 2; i <= n; i++) fact *= i;
    cout << fact << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '5!', input: '5\n', expectedOutput: '120' },
      { id: 't2', name: '0!', input: '0\n', expectedOutput: '1' },
      { id: 't3', name: '20!', input: '20\n', expectedOutput: '2432902008176640000', hidden: true },
    ],
  },
  {
    id: 'p-m1-04',
    moduleId: 'm1-loops-patterns',
    order: 4,
    title: 'Reverse an Integer',
    difficulty: 'Core',
    playlistRef: 'L5: Digit Extraction',
    statement: 'Given a positive integer `n`, reverse its decimal digits and print the resulting integer (leading zeros drop naturally, e.g. `1200 -> 21`).',
    inputFormat: 'One integer `n` (`1 <= n <= 10^9`).',
    outputFormat: 'Reversed integer.',
    constraintsText: '1 <= n <= 10^9',
    examples: [{ input: '1230', output: '321' }],
    hints: [
      'Peel the last digit with `int d = n % 10;`, then chop `n /= 10;`.',
      'Build the reversed number using `rev = rev * 10 + d;` (use `long long` for `rev` in case reversing `1999999999` exceeds `int`!).',
    ],
    logicWalkthrough: [
      'Start `long long rev = 0;`.',
      'While `n > 0`: `rev = rev * 10 + (n % 10); n /= 10;`.',
      'Print `rev`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;
    long long rev = 0;
    while (n > 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }
    cout << rev << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '1230', input: '1230\n', expectedOutput: '321' },
      { id: 't2', name: '507', input: '507\n', expectedOutput: '705' },
      { id: 't3', name: 'Palindrome', input: '1221\n', expectedOutput: '1221', hidden: true },
    ],
  },
  {
    id: 'p-m1-05',
    moduleId: 'm1-loops-patterns',
    order: 5,
    title: 'Right-Aligned Star Staircase',
    difficulty: 'Core',
    playlistRef: 'L4: Pattern Printing',
    statement: 'Given `n`, print a right-aligned triangle of `*` with `n` rows. Row `i` (`1..n`) has `n - i` spaces followed by `i` stars.',
    inputFormat: 'One integer `n` (`1 <= n <= 20`).',
    outputFormat: '`n` lines forming the staircase.',
    constraintsText: '1 <= n <= 20',
    examples: [{ input: '3', output: '  *\n **\n***' }],
    hints: [
      'Inside the outer loop `for (int row = 1; row <= n; row++)`, put TWO inner loops back-to-back!',
      'First inner loop prints `n - row` spaces (`\' \'`); second prints `row` stars (`\'*\'`), then print `"\\n"`.',
    ],
    logicWalkthrough: [
      'Outer loop `row` from `1` to `n`.',
      'Print `n - row` spaces.',
      'Print `row` `*` characters, then newline.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    for (int r = 1; r <= n; r++) {
        for (int s = 0; s < n - r; s++) cout << ' ';
        for (int k = 0; k < r; k++) cout << '*';
        cout << "\\n";
    }
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'n=3', input: '3\n', expectedOutput: '  *\n **\n***' },
      { id: 't2', name: 'n=1', input: '1\n', expectedOutput: '*' },
    ],
  },
  {
    id: 'p-m1-06',
    moduleId: 'm1-loops-patterns',
    order: 6,
    title: 'Hollow Square Frame',
    difficulty: 'Core',
    playlistRef: 'L4: Nested Loop Coordinates',
    statement: 'Given `n` (`n >= 2`), print an `n × n` grid where border cells are `#` and strictly inside cells are `.`.',
    inputFormat: 'One integer `n` (`2 <= n <= 20`).',
    outputFormat: '`n` rows of length `n`.',
    constraintsText: '2 <= n <= 20',
    examples: [{ input: '4', output: '####\n#..#\n#..#\n####' }],
    hints: [
      'Cell `(r, c)` (0-indexed `0..n-1`) is on the border iff `r == 0 || r == n - 1 || c == 0 || c == n - 1`.',
    ],
    logicWalkthrough: [
      'Loop `r` from `0` to `n - 1` and `c` from `0` to `n - 1`.',
      'If on any of the 4 edges, print `#`, otherwise print `.`.',
      'Print `"\\n"` after each row.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < n; c++) {
            if (r == 0 || r == n - 1 || c == 0 || c == n - 1) cout << '#';
            else cout << '.';
        }
        cout << "\\n";
    }
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'n=4', input: '4\n', expectedOutput: '####\n#..#\n#..#\n####' },
      { id: 't2', name: 'n=2', input: '2\n', expectedOutput: '##\n##' },
    ],
  },
  {
    id: 'p-m1-07',
    moduleId: 'm1-loops-patterns',
    order: 7,
    title: 'Decimal to Binary Representation',
    difficulty: 'Core',
    playlistRef: 'L6: Binary & Number Systems',
    statement: 'Given a non-negative integer `n`, print its **binary** representation without leading zeros (for `0`, print `0`).',
    inputFormat: 'One integer `n` (`0 <= n <= 10^9`).',
    outputFormat: 'Binary string of `0` and `1`.',
    constraintsText: '0 <= n <= 10^9',
    examples: [{ input: '13', output: '1101' }],
    hints: [
      'Handle `if (n == 0)` first by printing `0`.',
      'Collect `n % 2` (or `n & 1`) while dividing `n /= 2`, then print those bits in REVERSE order!',
    ],
    logicWalkthrough: [
      'If `n == 0`, print `"0"` and return.',
      'Build string `b`: while `n > 0`, append `char(\'0\' + (n & 1))` and `n >>= 1`.',
      'Reverse `b` (or print from back to front).',
    ],
    starterCode: `#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    if (n == 0) { cout << "0\\n"; return 0; }
    string b;
    while (n > 0) {
        b.push_back('0' + (n & 1));
        n >>= 1;
    }
    reverse(b.begin(), b.end());
    cout << b << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '13', input: '13\n', expectedOutput: '1101' },
      { id: 't2', name: '0', input: '0\n', expectedOutput: '0' },
      { id: 't3', name: '32', input: '32\n', expectedOutput: '100000', hidden: true },
    ],
  },
  {
    id: 'p-m1-08',
    moduleId: 'm1-loops-patterns',
    order: 8,
    title: 'Count Set Bits (Popcount)',
    difficulty: 'Core',
    playlistRef: 'L5: Bitwise Operators',
    statement: 'Given a non-negative integer `n`, print how many `1`-bits appear in its binary representation.',
    inputFormat: 'One integer `n` (`0 <= n <= 10^9`).',
    outputFormat: 'Single integer: number of 1-bits.',
    constraintsText: '0 <= n <= 10^9',
    examples: [{ input: '13', output: '3', note: '13 = 1101 has three 1s.' }],
    hints: [
      'Loop `while (n > 0)`: add `(n & 1)` to `cnt`, then shift right `n >>= 1`.',
      'Alternatively, Brian Kernighan\'s trick `n = n & (n - 1)` clears the lowest `1`-bit every step!',
    ],
    logicWalkthrough: [
      'Start `int cnt = 0;`.',
      'While `n > 0`, add `n & 1` to `cnt` and shift `n >>= 1`.',
      'Print `cnt`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int cnt = 0;
    while (n > 0) {
        cnt += (n & 1);
        n >>= 1;
    }
    cout << cnt << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '13', input: '13\n', expectedOutput: '3' },
      { id: 't2', name: '0', input: '0\n', expectedOutput: '0' },
      { id: 't3', name: '1023', input: '1023\n', expectedOutput: '10', hidden: true },
    ],
  },
  {
    id: 'p-m1-09',
    moduleId: 'm1-loops-patterns',
    order: 9,
    title: 'Power of Two Check',
    difficulty: 'Mastery',
    playlistRef: 'L7: Bitwise Properties',
    statement: 'Given a non-negative integer `n`, print `YES` if `n` is a power of 2 (`1, 2, 4, 8, ...`), otherwise `NO`.',
    inputFormat: 'One integer `n` (`0 <= n <= 10^9`).',
    outputFormat: '`YES` or `NO`.',
    constraintsText: '0 <= n <= 10^9',
    examples: [{ input: '16', output: 'YES' }, { input: '0', output: 'NO' }],
    hints: [
      'In binary, a power of 2 has **exactly one** `1`-bit (`1000...0`).',
      'What does `n & (n - 1)` equal when `n` has only one `1`-bit? Remember to exclude `n == 0`!',
    ],
    logicWalkthrough: [
      'Check `n > 0 && (n & (n - 1)) == 0`.',
      '`n - 1` flips the single `1` to `0` and all lower `0`s to `1`, so bitwise AND gives `0`!',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    cout << (n > 0 && (n & (n - 1)) == 0 ? "YES" : "NO") << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '16', input: '16\n', expectedOutput: 'YES' },
      { id: 't2', name: 'Trap 0', input: '0\n', expectedOutput: 'NO' },
      { id: 't3', name: '1', input: '1\n', expectedOutput: 'YES' },
      { id: 't4', name: '12', input: '12\n', expectedOutput: 'NO', hidden: true },
    ],
  },
  {
    id: 'p-m1-10',
    moduleId: 'm1-loops-patterns',
    order: 10,
    title: 'Single Unpaired Sensor ID',
    difficulty: 'Mastery',
    playlistRef: 'L7: XOR Cancellation',
    statement: 'An odd number `n` of sensor readings arrive. Every sensor ID appears **exactly twice** except one broken sensor ID that appears **once**. Find it using `O(1)` extra memory.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`, odd). Line 2: `n` integers (`0 <= x <= 10^9`).',
    outputFormat: 'Single integer: the unpaired ID.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5\n7 3 9 7 3', output: '9' }],
    hints: [
      '`x ^ x == 0` and `x ^ 0 == x`.',
      'XOR every incoming number into `int ans = 0;` as you read it.',
    ],
    logicWalkthrough: [
      'Initialize `int ans = 0;`.',
      'Loop `n` times: read `x` and do `ans ^= x;`.',
      'All duplicate pairs cancel to `0`, leaving the lone ID!',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int ans = 0;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        ans ^= x;
    }
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5\n7 3 9 7 3\n', expectedOutput: '9' },
      { id: 't2', name: 'Zero', input: '3\n4 0 4\n', expectedOutput: '0' },
    ],
  },

  // ==================== MODULE 2: FUNCTIONS, COMPLEXITY & OVERFLOW (10 problems) ====================
  {
    id: 'p-m2-01',
    moduleId: 'm2-functions-complexity',
    order: 1,
    title: 'Range Sum L to R in O(1)',
    difficulty: 'Warmup',
    playlistRef: 'L16: O(1) Formulas & long long',
    statement: 'Given two integers `L` and `R` (`1 <= L <= R <= 10^9`), compute the sum `L + (L+1) + ... + R` without looping.',
    inputFormat: 'Two integers `L R`.',
    outputFormat: 'Single integer: the exact sum.',
    constraintsText: '1 <= L <= R <= 10^9',
    examples: [{ input: '3 6', output: '18', note: '3+4+5+6 = 18.' }],
    hints: [
      'Sum `1..N` is `N * (N + 1) / 2`.',
      'So `L..R` equals `(sum 1..R) - (sum 1..(L - 1))` — remember `long long`!',
    ],
    logicWalkthrough: [
      'Write a helper `long long sumTo(long long x) { return x * (x + 1) / 2; }`.',
      'Return `sumTo(R) - sumTo(L - 1)`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long L, R;
    cin >> L >> R;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

long long sumTo(long long x) { return x * (x + 1) / 2; }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long L, R;
    cin >> L >> R;
    cout << sumTo(R) - sumTo(L - 1) << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '3..6', input: '3 6\n', expectedOutput: '18' },
      { id: 't2', name: 'Large', input: '1 1000000\n', expectedOutput: '500000500000' },
      { id: 't3', name: 'Single', input: '99 99\n', expectedOutput: '99', hidden: true },
    ],
  },
  {
    id: 'p-m2-02',
    moduleId: 'm2-functions-complexity',
    order: 2,
    title: 'Overflow-Safe Triple Product Modulo 10^9+7',
    difficulty: 'Warmup',
    playlistRef: 'L17: Overflow & Modulo',
    statement: 'Given three integers `a, b, c` (`1 <= a, b, c <= 10^9`), compute `(a × b × c) mod 1000000007`.',
    inputFormat: 'Three integers `a b c`.',
    outputFormat: 'Single integer: `(a * b * c) % 1000000007`.',
    constraintsText: '1 <= a, b, c <= 10^9',
    examples: [{ input: '1000000 1000000 1000000', output: '49' }],
    hints: [
      'Even `long long` overflows on `10^9 * 10^9 * 10^9 = 10^27`!',
      'Take `% MOD` AFTER every multiplication: `((a % MOD) * (b % MOD) % MOD) * (c % MOD) % MOD`.',
    ],
    logicWalkthrough: [
      'Define `const long long MOD = 1000000007;`.',
      'Compute `long long ab = ((a % MOD) * (b % MOD)) % MOD;`.',
      'Print `(ab * (c % MOD)) % MOD`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long a, b, c;
    cin >> a >> b >> c;
    const long long MOD = 1000000007;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, c;
    cin >> a >> b >> c;
    const long long MOD = 1000000007;
    long long ans = ((a % MOD) * (b % MOD)) % MOD;
    ans = (ans * (c % MOD)) % MOD;
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '10^18 mod', input: '1000000 1000000 1000000\n', expectedOutput: '49' },
      { id: 't2', name: 'Small', input: '2 3 4\n', expectedOutput: '24' },
      { id: 't3', name: '10^9 cube', input: '1000000000 1000000000 1000000000\n', expectedOutput: '999999657', hidden: true },
    ],
  },
  {
    id: 'p-m2-03',
    moduleId: 'm2-functions-complexity',
    order: 3,
    title: 'Packing Crates (Integer Ceiling)',
    difficulty: 'Warmup',
    playlistRef: 'L16: Integer Ceiling Formula',
    statement: 'You have `items` books and each crate holds at most `cap` books. Print the **minimum** number of crates needed in `O(1)` without floating-point math.',
    inputFormat: 'Two integers `items cap` (`0 <= items <= 10^12`, `1 <= cap <= 10^12`).',
    outputFormat: 'Minimum crates required.',
    constraintsText: '0 <= items <= 10^12, 1 <= cap <= 10^12',
    examples: [{ input: '10 3', output: '4' }, { input: '9 3', output: '3' }],
    hints: [
      'Ceiling of `a / b` for non-negative `a` and positive `b` is `(a + b - 1) / b`.',
      'Watch out for `a + b - 1` overflowing `int`—use `long long`!',
    ],
    logicWalkthrough: [
      'Read `items` and `cap` as `long long`.',
      'Print `(items + cap - 1) / cap` (note: when `items == 0`, `(0 + cap - 1) / cap` cleanly gives `0`!).',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long items, cap;
    cin >> items >> cap;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long items, cap;
    cin >> items >> cap;
    cout << (items + cap - 1) / cap << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '10/3', input: '10 3\n', expectedOutput: '4' },
      { id: 't2', name: 'Exact 9/3', input: '9 3\n', expectedOutput: '3' },
      { id: 't3', name: 'Zero items', input: '0 5\n', expectedOutput: '0', hidden: true },
    ],
  },
  {
    id: 'p-m2-04',
    moduleId: 'm2-functions-complexity',
    order: 4,
    title: 'Pass-by-Reference Clamp Helper',
    difficulty: 'Core',
    playlistRef: 'L8: Functions & References (&)',
    statement: 'Write a `void clampVal(long long& x, long long lo, long long hi)` helper that forces `x` into `[lo, hi]`. Read `n lo hi` and `n` numbers, clamp each via your helper, and print the updated numbers.',
    inputFormat: 'Line 1: `n lo hi` (`1 <= n <= 10^4`, `lo <= hi`). Line 2: `n` integers.',
    outputFormat: 'Print `n` clamped space-separated integers.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '4 10 20\n5 15 25 10', output: '10 15 20 10' }],
    hints: [
      'Inside `clampVal(long long& x, ...)`: `if (x < lo) x = lo; if (x > hi) x = hi;`.',
      'Because `x` has `&`, editing `x` inside the function updates the variable in `main()`!',
    ],
    logicWalkthrough: [
      'Define `clampVal` taking `long long& x`.',
      'Loop `n` times: read `v`, call `clampVal(v, lo, hi)`, print `v`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

void clampVal(long long& x, long long lo, long long hi) {
    // Clamp x into [lo, hi]
    
}

int main() {
    int n; long long lo, hi;
    cin >> n >> lo >> hi;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

void clampVal(long long& x, long long lo, long long hi) {
    if (x < lo) x = lo;
    if (x > hi) x = hi;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long lo, hi;
    cin >> n >> lo >> hi;
    for (int i = 0; i < n; i++) {
        long long v; cin >> v;
        clampVal(v, lo, hi);
        if (i > 0) cout << ' ';
        cout << v;
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4 10 20\n5 15 25 10\n', expectedOutput: '10 15 20 10' },
      { id: 't2', name: 'Negative bounds', input: '3 -5 5\n-100 0 100\n', expectedOutput: '-5 0 5' },
    ],
  },
  {
    id: 'p-m2-05',
    moduleId: 'm2-functions-complexity',
    order: 5,
    title: 'Count Multiples in Range [L, R]',
    difficulty: 'Core',
    playlistRef: 'L16: O(1) Inclusion-Exclusion',
    statement: 'Given `L`, `R`, and `K`, print how many integers `x` satisfy `L <= x <= R` and `x % K == 0` in `O(1)` time.',
    inputFormat: 'Three integers `L R K` (`1 <= L <= R <= 10^12`, `1 <= K <= 10^12`).',
    outputFormat: 'Count of multiples of `K` in `[L, R]`.',
    constraintsText: '1 <= L <= R <= 10^12',
    examples: [{ input: '5 15 5', output: '3', note: '5, 10, 15.' }],
    hints: [
      'From `1` to `X`, there are exactly `X / K` multiples of `K`.',
      'So in `[L, R]`, there are `R / K - (L - 1) / K` multiples!',
    ],
    logicWalkthrough: [
      'Count multiples in `[1, R]` via `R / K`.',
      'Subtract multiples in `[1, L - 1]` via `(L - 1) / K`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long L, R, K;
    cin >> L >> R >> K;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long L, R, K;
    cin >> L >> R >> K;
    cout << (R / K) - ((L - 1) / K) << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '5..15 by 5', input: '5 15 5\n', expectedOutput: '3' },
      { id: 't2', name: '4..10 by 3', input: '4 10 3\n', expectedOutput: '2' },
      { id: 't3', name: 'None', input: '7 8 5\n', expectedOutput: '0', hidden: true },
    ],
  },
  {
    id: 'p-m2-06',
    moduleId: 'm2-functions-complexity',
    order: 6,
    title: 'Trailing Zeros in N!',
    difficulty: 'Core',
    playlistRef: 'L16: Logarithmic Complexity',
    statement: 'Given `n` (`0 <= n <= 10^9`), count how many trailing zeros `n!` ends with, in `O(log5 n)` time.',
    inputFormat: 'One integer `n` (`0 <= n <= 10^9`).',
    outputFormat: 'Number of trailing zeros.',
    constraintsText: '0 <= n <= 10^9',
    examples: [{ input: '25', output: '6' }],
    hints: [
      'A trailing zero comes from `2 × 5`. Factors of `2` are always plentiful; count factors of `5` in `1..n`!',
      'Divide `n` by `5`, add `n / 5`, then divide `n /= 5` repeatedly while `n > 0` (covers `25, 125, ...`!).',
    ],
    logicWalkthrough: [
      'Initialize `long long zeros = 0;`.',
      'While `n >= 5`: `n /= 5; zeros += n;`.',
      'Print `zeros`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;
    long long zeros = 0;
    while (n >= 5) {
        n /= 5;
        zeros += n;
    }
    cout << zeros << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '25!', input: '25\n', expectedOutput: '6' },
      { id: 't2', name: '4!', input: '4\n', expectedOutput: '0' },
      { id: 't3', name: '10^9!', input: '1000000000\n', expectedOutput: '249999998', hidden: true },
    ],
  },
  {
    id: 'p-m2-07',
    moduleId: 'm2-functions-complexity',
    order: 7,
    title: 'Sum of Squares Modulo 10^9+7',
    difficulty: 'Core',
    playlistRef: 'L17: Pre-Division Before Modulo',
    statement: 'Given `n` (`1 <= n <= 10^6`), print `(1² + 2² + ... + n²) mod 1000000007` using the `O(1)` formula `n(n+1)(2n+1)/6`.',
    inputFormat: 'One integer `n` (`1 <= n <= 10^6`).',
    outputFormat: 'Single integer modulo `1000000007`.',
    constraintsText: '1 <= n <= 10^6',
    examples: [{ input: '3', output: '14', note: '1 + 4 + 9 = 14.' }],
    hints: [
      'You cannot divide by `6` AFTER taking `% MOD`! Divide `n`, `n+1`, and `2n+1` by `2` and `3` BEFORE taking `% MOD`!',
      'At least one of `n` or `n + 1` is divisible by `2`, and at least one of `n, n+1, 2n+1` is divisible by `3`.',
    ],
    logicWalkthrough: [
      'Set `a = n, b = n + 1, c = 2*n + 1`.',
      'Divide whichever of `a` or `b` is even by `2`.',
      'Divide whichever of `a, b, c` is divisible by `3` by `3`.',
      'Multiply `(a % MOD) * (b % MOD) % MOD * (c % MOD) % MOD`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;
    const long long MOD = 1000000007;
    long long a = n, b = n + 1, c = 2 * n + 1;
    if (a % 2 == 0) a /= 2; else b /= 2;
    if (a % 3 == 0) a /= 3;
    else if (b % 3 == 0) b /= 3;
    else c /= 3;
    long long ans = ((a % MOD) * (b % MOD)) % MOD;
    ans = (ans * (c % MOD)) % MOD;
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'n=3', input: '3\n', expectedOutput: '14' },
      { id: 't2', name: 'n=1000000', input: '1000000\n', expectedOutput: '833332979' },
    ],
  },
  {
    id: 'p-m2-08',
    moduleId: 'm2-functions-complexity',
    order: 8,
    title: 'Arithmetic Progression Sum',
    difficulty: 'Core',
    playlistRef: 'L16: O(1) Series Formula',
    statement: 'Given first term `a`, common difference `d`, and number of terms `n`, print the sum `a + (a+d) + ... + (a + (n-1)d)` in `O(1)`.',
    inputFormat: 'Three integers `a d n` (`-10^6 <= a, d <= 10^6`, `1 <= n <= 10^6`).',
    outputFormat: 'Single integer: the series sum.',
    constraintsText: '-10^6 <= a, d <= 10^6, 1 <= n <= 10^6',
    examples: [{ input: '2 3 4', output: '26', note: '2 + 5 + 8 + 11 = 26.' }],
    hints: [
      'Sum of AP = `n * (2 * a + (n - 1) * d) / 2`.',
      'Use `long long` for `a, d, n` so the product up to `10^18` never overflows!',
    ],
    logicWalkthrough: [
      'Compute `long long twice = 2 * a + (n - 1) * d;`.',
      'Compute `n * twice / 2` in `long long`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long a, d, n;
    cin >> a >> d >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, d, n;
    cin >> a >> d >> n;
    cout << n * (2 * a + (n - 1) * d) / 2 << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '2,3,4', input: '2 3 4\n', expectedOutput: '26' },
      { id: 't2', name: 'Negative diff', input: '10 -2 5\n', expectedOutput: '30' },
    ],
  },
  {
    id: 'p-m2-09',
    moduleId: 'm2-functions-complexity',
    order: 9,
    title: 'Exact Integer Square Root',
    difficulty: 'Mastery',
    playlistRef: 'L17: Precision vs Integer Math',
    statement: 'Given `n` (`0 <= n <= 10^18`), print `floor(sqrt(n))` — the largest integer `r` such that `r × r <= n` — without floating-point precision loss.',
    inputFormat: 'One integer `n` (`0 <= n <= 10^18`).',
    outputFormat: 'Single integer `floor(sqrt(n))`.',
    constraintsText: '0 <= n <= 10^18',
    examples: [{ input: '15', output: '3' }],
    hints: [
      'Built-in `sqrt((double)n)` loses precision above `2^53` (~`9×10^15`)!',
      'Either binary search `r` in `[0, 10^9]` (checking `r <= n / r`), OR start with `long long r = sqrtl(n)` and adjust `while ((r+1)*(r+1) <= n) r++; while (r*r > n) r--;`!',
    ],
    logicWalkthrough: [
      'Set `lo = 0, hi = 1000000000LL` (since `sqrt(10^18) = 10^9`).',
      'Binary search `mid`: if `mid * mid <= n`, save `ans = mid` and `lo = mid + 1`, else `hi = mid - 1`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;
    long long lo = 0, hi = 1000000000LL, ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (mid * mid <= n) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '15', input: '15\n', expectedOutput: '3' },
      { id: 't2', name: '0', input: '0\n', expectedOutput: '0' },
      { id: 't3', name: '999999999999999999', input: '999999999999999999\n', expectedOutput: '999999999', hidden: true },
    ],
  },
  {
    id: 'p-m2-10',
    moduleId: 'm2-functions-complexity',
    order: 10,
    title: 'Digital Root in O(1)',
    difficulty: 'Mastery',
    playlistRef: 'L16: Modulo 9 Invariant',
    statement: 'Given `n` (`0 <= n <= 10^18`), repeatedly replace `n` with the sum of its digits until only a single digit remains. Print that final digit.',
    inputFormat: 'One integer `n` (`0 <= n <= 10^18`).',
    outputFormat: 'Single digit `0..9`.',
    constraintsText: '0 <= n <= 10^18',
    examples: [{ input: '38', output: '2', note: '3+8=11 -> 1+1=2.' }],
    hints: [
      'A number and the sum of its digits ALWAYS have the exact same remainder mod `9`!',
      'Handle `n == 0` -> `0`; otherwise the answer is `1 + (n - 1) % 9` (so multiples of 9 give `9`, not `0`).',
    ],
    logicWalkthrough: [
      'If `n == 0`, print `0`.',
      'Otherwise print `1 + (n - 1) % 9`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;
    if (n == 0) cout << 0 << "\\n";
    else cout << 1 + (n - 1) % 9 << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '38', input: '38\n', expectedOutput: '2' },
      { id: 't2', name: '99', input: '99\n', expectedOutput: '9' },
      { id: 't3', name: '0', input: '0\n', expectedOutput: '0', hidden: true },
    ],
  },
];
