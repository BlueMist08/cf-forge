import { PracticeProblem } from '../types';

export const PRACTICE_M3_M5: PracticeProblem[] = [
  // ==================== MODULE 3: ARRAYS, STRINGS & PREFIX SUMS (10 problems) ====================
  {
    id: 'p-m3-01',
    moduleId: 'm3-arrays-strings',
    order: 1,
    title: 'Second Largest Distinct Value',
    difficulty: 'Warmup',
    playlistRef: 'L9: Array Scan & Tracking',
    statement: 'Given `n` integers, find and print the **second largest distinct** integer. If fewer than 2 distinct values exist, print `-1`.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers (`0 <= a[i] <= 10^9`).',
    outputFormat: 'Second largest distinct integer, or `-1`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5\n10 20 20 8 15', output: '15' }],
    hints: [
      'Track two variables: `mx1 = -1, mx2 = -1`.',
      'If `x > mx1`, shift `mx2 = mx1; mx1 = x;`. Else if `x < mx1 && x > mx2`, set `mx2 = x;`.',
    ],
    logicWalkthrough: [
      'Keep `mx1` (largest) and `mx2` (second largest), both initialized to `-1`.',
      'Notice the `x < mx1` check prevents duplicates of the maximum from overwriting `mx2`!',
    ],
    starterCode: `#include <iostream>
#include <vector>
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
    long long mx1 = -1, mx2 = -1;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        if (x > mx1) { mx2 = mx1; mx1 = x; }
        else if (x < mx1 && x > mx2) mx2 = x;
    }
    cout << mx2 << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5\n10 20 20 8 15\n', expectedOutput: '15' },
      { id: 't2', name: 'All equal', input: '4\n7 7 7 7\n', expectedOutput: '-1' },
      { id: 't3', name: 'Single', input: '1\n9\n', expectedOutput: '-1', hidden: true },
    ],
  },
  {
    id: 'p-m3-02',
    moduleId: 'm3-arrays-strings',
    order: 2,
    title: 'Left-Rotate Array by K Steps',
    difficulty: 'Warmup',
    playlistRef: 'L20: Array Rotation',
    statement: 'Given `n`, `k`, and an array of `n` integers, rotate the array **left** by `k` positions and print it.',
    inputFormat: 'Line 1: `n k` (`1 <= n <= 10^5`, `0 <= k <= 10^9`). Line 2: `n` integers.',
    outputFormat: 'Print the rotated `n` integers space-separated.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5 2\n1 2 3 4 5', output: '3 4 5 1 2' }],
    hints: [
      'Rotating by `n` brings you right back to the start, so first compute `k %= n;`!',
      'Element at `i` in the rotated array is simply `a[(i + k) % n]`!',
    ],
    logicWalkthrough: [
      'Read `a` into a `vector<int>(n)`.',
      'Reduce `k %= n;`.',
      'Print `a[(i + k) % n]` for `i = 0..n-1`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n; long long k;
    cin >> n >> k;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    k %= n;
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << a[(i + k) % n];
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'k=2', input: '5 2\n1 2 3 4 5\n', expectedOutput: '3 4 5 1 2' },
      { id: 't2', name: 'k > n', input: '4 10\n10 20 30 40\n', expectedOutput: '30 40 10 20' },
    ],
  },
  {
    id: 'p-m3-03',
    moduleId: 'm3-arrays-strings',
    order: 3,
    title: 'Move All Zeros to End',
    difficulty: 'Warmup',
    playlistRef: 'L20: In-Place Array Compaction',
    statement: 'Given `n` integers, move all `0`s to the **end** of the array while keeping the relative order of all non-zero elements unchanged.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers.',
    outputFormat: 'Print the rearranged `n` integers.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '6\n0 1 0 3 12 0', output: '1 3 12 0 0 0' }],
    hints: [
      'Keep a write pointer `int pos = 0;`.',
      'Whenever `a[i] != 0`, swap `a[pos]` and `a[i]`, then `pos++`!',
    ],
    logicWalkthrough: [
      'Scan `i` from `0` to `n - 1`.',
      'Every non-zero gets placed at `a[pos++]`, pushing all zeros toward the back naturally.',
    ],
    starterCode: `#include <iostream>
#include <vector>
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
    vector<int> a(n);
    for (int& x : a) cin >> x;
    int pos = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] != 0) swap(a[pos++], a[i]);
    }
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << a[i];
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '6\n0 1 0 3 12 0\n', expectedOutput: '1 3 12 0 0 0' },
      { id: 't2', name: 'All zero', input: '3\n0 0 0\n', expectedOutput: '0 0 0' },
    ],
  },
  {
    id: 'p-m3-04',
    moduleId: 'm3-arrays-strings',
    order: 4,
    title: 'Capitalize Every Word',
    difficulty: 'Warmup',
    playlistRef: 'L22: Strings & cctype',
    statement: 'You are given `n` words. Convert each word to **Title Case** (first character uppercase, all remaining characters lowercase) and print them separated by spaces.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 1000`). Line 2: `n` space-separated alphabetic words.',
    outputFormat: 'The Title-Cased words separated by spaces.',
    constraintsText: '1 <= n <= 1000',
    examples: [{ input: '3\nhELLo wORLD cPp', output: 'Hello World Cpp' }],
    hints: [
      'Include `<cctype>` for `toupper(c)` and `tolower(c)`.',
      'For each word `s`, set `s[0] = toupper(s[0]);` and loop `i = 1..s.size()-1` with `s[i] = tolower(s[i]);`.',
    ],
    logicWalkthrough: [
      'Read `n` strings one by one via `cin >> s`.',
      'Capitalize `s[0]` and lowercase `s[1..end]`, then print.',
    ],
    starterCode: `#include <iostream>
#include <string>
#include <cctype>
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
    for (int w = 0; w < n; w++) {
        string s; cin >> s;
        s[0] = toupper(s[0]);
        for (int i = 1; i < (int)s.size(); i++) s[i] = tolower(s[i]);
        if (w > 0) cout << ' ';
        cout << s;
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3\nhELLo wORLD cPp\n', expectedOutput: 'Hello World Cpp' },
      { id: 't2', name: 'Single letters', input: '2\na Z\n', expectedOutput: 'A Z' },
    ],
  },
  {
    id: 'p-m3-05',
    moduleId: 'm3-arrays-strings',
    order: 5,
    title: 'Vowel & Consonant Counter',
    difficulty: 'Core',
    playlistRef: 'L22: Character Inspection',
    statement: 'Given a single string `s` of uppercase and lowercase English letters, count and print the number of **vowels** (`a, e, i, o, u` in any case) and **consonants**.',
    inputFormat: 'One alphabetic string `s` (`1 <= |s| <= 10^5`).',
    outputFormat: 'Print `vowels consonants`.',
    constraintsText: '1 <= |s| <= 10^5',
    examples: [{ input: 'CodeStudio', output: '5 5' }],
    hints: [
      'Normalize each character first with `char ch = tolower(c);`.',
      'Check if `ch == \'a\' || ch == \'e\' || ch == \'i\' || ch == \'o\' || ch == \'u\'`.',
    ],
    logicWalkthrough: [
      'Initialize `v = 0, c = 0`.',
      'Loop over every character in `s`, convert to lowercase, and increment `v` or `c`.',
    ],
    starterCode: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    string s;
    cin >> s;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    int v = 0, c = 0;
    for (char ch : s) {
        char lo = tolower(ch);
        if (lo == 'a' || lo == 'e' || lo == 'i' || lo == 'o' || lo == 'u') v++;
        else c++;
    }
    cout << v << " " << c << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'CodeStudio', input: 'CodeStudio\n', expectedOutput: '5 5' },
      { id: 't2', name: 'AEIOU', input: 'AEIOU\n', expectedOutput: '5 0' },
    ],
  },
  {
    id: 'p-m3-06',
    moduleId: 'm3-arrays-strings',
    order: 6,
    title: 'Case-Insensitive Palindrome Check',
    difficulty: 'Core',
    playlistRef: 'L22: Palindrome Strings',
    statement: 'Given a word `s` of mixed uppercase/lowercase letters, print `YES` if it reads the same forwards and backwards (ignoring case), otherwise `NO`.',
    inputFormat: 'One string `s` (`1 <= |s| <= 10^5`).',
    outputFormat: '`YES` or `NO`.',
    constraintsText: '1 <= |s| <= 10^5',
    examples: [{ input: 'RaceCar', output: 'YES' }],
    hints: [
      'Use two indices `l = 0` and `r = s.size() - 1`.',
      'Compare `tolower(s[l])` against `tolower(s[r])` while `l < r`.',
    ],
    logicWalkthrough: [
      'While `l < r`, if `tolower(s[l]) != tolower(s[r])`, print `NO` and exit.',
      'Advance `l++` and `r--`. If the loop completes, print `YES`.',
    ],
    starterCode: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    string s;
    cin >> s;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        if (tolower(s[l]) != tolower(s[r])) {
            cout << "NO\\n";
            return 0;
        }
        l++; r--;
    }
    cout << "YES\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'RaceCar', input: 'RaceCar\n', expectedOutput: 'YES' },
      { id: 't2', name: 'Hello', input: 'Hello\n', expectedOutput: 'NO' },
    ],
  },
  {
    id: 'p-m3-07',
    moduleId: 'm3-arrays-strings',
    order: 7,
    title: 'Anagram Frequency Balance',
    difficulty: 'Core',
    playlistRef: 'L22: Frequency Array cnt[26]',
    statement: 'Given two lowercase strings `s` and `t`, print `YES` if `t` is an anagram of `s` (uses the exact same letters with the exact same counts), otherwise `NO`.',
    inputFormat: 'Two lines containing lowercase strings `s` and `t` (`1 <= |s|, |t| <= 10^5`).',
    outputFormat: '`YES` or `NO`.',
    constraintsText: '1 <= |s|, |t| <= 10^5',
    examples: [{ input: 'listen\nsilent', output: 'YES' }],
    hints: [
      'Check `if (s.size() != t.size())` first!',
      'Use `int cnt[26] = {};` — add `+1` for every char in `s`, subtract `-1` for every char in `t`, and verify all 26 boxes equal `0`.',
    ],
    logicWalkthrough: [
      'Exit early with `NO` if lengths differ.',
      'Count letters of `s` positively and `t` negatively in `cnt[26]`.',
      'Check every bucket is `0`.',
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s, t;
    cin >> s >> t;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    cin >> s >> t;
    if (s.size() != t.size()) { cout << "NO\\n"; return 0; }
    int cnt[26] = {};
    for (char c : s) cnt[c - 'a']++;
    for (char c : t) cnt[c - 'a']--;
    for (int x : cnt) if (x != 0) { cout << "NO\\n"; return 0; }
    cout << "YES\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'listen/silent', input: 'listen\nsilent\n', expectedOutput: 'YES' },
      { id: 't2', name: 'rat/car', input: 'rat\ncar\n', expectedOutput: 'NO' },
      { id: 't3', name: 'diff len', input: 'aa\na\n', expectedOutput: 'NO', hidden: true },
    ],
  },
  {
    id: 'p-m3-08',
    moduleId: 'm3-arrays-strings',
    order: 8,
    title: 'Matrix Maximum Row Sum',
    difficulty: 'Core',
    playlistRef: 'L23: 2D Matrices',
    statement: 'Given an `R × C` integer matrix, find the **1-indexed row number** with the largest sum (if tied, pick the smallest row number) and print `rowIndex rowSum`.',
    inputFormat: 'Line 1: `R C` (`1 <= R, C <= 500`). Next `R` lines: `C` integers (`|a[i][j]| <= 10^9`).',
    outputFormat: 'Print `bestRow bestSum`.',
    constraintsText: '1 <= R, C <= 500',
    examples: [{ input: '3 3\n1 2 3\n10 -2 5\n4 4 4', output: '2 13' }],
    hints: [
      'Initialize `bestRow = 1` and `bestSum` to a very small value (or compute Row 1 first!).',
      'Use `long long` for `rowSum` because `500 × 10^9` overflows `int`!',
    ],
    logicWalkthrough: [
      'For each row `r = 1..R`, sum its `C` numbers in `long long cur = 0;`.',
      'Update `bestSum = cur, bestRow = r` only if `r == 1 || cur > bestSum` (strict `>` preserves smaller row on tie!).',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int R, C;
    cin >> R >> C;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int R, C;
    cin >> R >> C;
    int bestRow = 1;
    long long bestSum = 0;
    for (int r = 1; r <= R; r++) {
        long long cur = 0;
        for (int c = 0; c < C; c++) {
            long long x; cin >> x;
            cur += x;
        }
        if (r == 1 || cur > bestSum) {
            bestSum = cur;
            bestRow = r;
        }
    }
    cout << bestRow << " " << bestSum << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3 3\n1 2 3\n10 -2 5\n4 4 4\n', expectedOutput: '2 13' },
      { id: 't2', name: 'All negative tie', input: '2 2\n-5 -5\n-5 -5\n', expectedOutput: '1 -10' },
    ],
  },
  {
    id: 'p-m3-09',
    moduleId: 'm3-arrays-strings',
    order: 9,
    title: 'Static Range Sum Queries',
    difficulty: 'Mastery',
    playlistRef: 'L10 & CP Boost: Prefix Sums',
    statement: 'Given an array of `n` integers and `q` queries `[l, r]` (1-indexed), print the sum of elements from position `l` to `r` for each query.',
    inputFormat: 'Line 1: `n q` (`1 <= n, q <= 10^5`). Line 2: `n` integers (`|a[i]| <= 10^9`). Next `q` lines: `l r`.',
    outputFormat: 'Print `q` lines with each range sum.',
    constraintsText: '1 <= n, q <= 10^5, |a[i]| <= 10^9',
    examples: [{ input: '5 2\n2 -1 5 3 -2\n1 3\n2 5', output: '6\n5' }],
    hints: [
      'Looping `l..r` per query takes `O(n * q)` -> TLE! Precompute `vector<long long> pref(n + 1, 0)`.',
      'Answer each query in `O(1)` via `pref[r] - pref[l - 1]`.',
    ],
    logicWalkthrough: [
      'Build `pref[i] = pref[i - 1] + x` in `long long`.',
      'Print `pref[r] - pref[l - 1]` with `"\\n"` and fast I/O.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> pref(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x; cin >> x;
        pref[i] = pref[i - 1] + x;
    }
    while (q--) {
        int l, r; cin >> l >> r;
        cout << pref[r] - pref[l - 1] << "\\n";
    }
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5 2\n2 -1 5 3 -2\n1 3\n2 5\n', expectedOutput: '6\n5' },
      { id: 't2', name: 'Overflow', input: '3 1\n1000000000 1000000000 1000000000\n1 3\n', expectedOutput: '3000000000', hidden: true },
    ],
  },
  {
    id: 'p-m3-10',
    moduleId: 'm3-arrays-strings',
    order: 10,
    title: 'Equilibrium Pivot Index',
    difficulty: 'Mastery',
    playlistRef: 'Prefix & Suffix Sum Balance',
    statement: 'Find the smallest 0-indexed position `i` (`0 <= i < n`) such that the sum of elements strictly to its left (`a[0..i-1]`) equals the sum of elements strictly to its right (`a[i+1..n-1]`). Print `-1` if none exists.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers (`|a[i]| <= 10^9`).',
    outputFormat: 'Smallest valid 0-based index `i`, or `-1`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '6\n1 7 3 6 5 6', output: '3', note: 'Left of 3: 1+7+3=11; Right of 3: 5+6=11.' }],
    hints: [
      'First compute `total = sum(a[0..n-1])` in `long long`.',
      'As you scan `i = 0..n-1` keeping `leftSum`, what is `rightSum`? It is simply `total - leftSum - a[i]`!',
    ],
    logicWalkthrough: [
      'Compute `long long total` across the array.',
      'Maintain `long long leftSum = 0;`. At index `i`, check `if (leftSum == total - leftSum - a[i])` -> print `i` and exit!',
      'Then add `leftSum += a[i];`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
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
    vector<long long> a(n);
    long long total = 0;
    for (auto& x : a) { cin >> x; total += x; }
    long long leftSum = 0;
    for (int i = 0; i < n; i++) {
        if (leftSum == total - leftSum - a[i]) {
            cout << i << "\\n";
            return 0;
        }
        leftSum += a[i];
    }
    cout << -1 << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '6\n1 7 3 6 5 6\n', expectedOutput: '3' },
      { id: 't2', name: 'Index 0', input: '3\n10 5 -5\n', expectedOutput: '0' },
      { id: 't3', name: 'None', input: '3\n1 2 4\n', expectedOutput: '-1', hidden: true },
    ],
  },

  // ==================== MODULE 4: STL POWER-UP (10 problems) ====================
  {
    id: 'p-m4-01',
    moduleId: 'm4-stl-powerup',
    order: 1,
    title: 'Count Distinct Numbers',
    difficulty: 'Warmup',
    playlistRef: 'L19: std::set',
    statement: 'Given `n` integers (`|a[i]| <= 10^9`), print how many **distinct** values appear.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers.',
    outputFormat: 'Single integer: distinct count.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5\n10 20 10 -5 20', output: '3' }],
    hints: [
      'A `set<long long>` automatically ignores duplicate `.insert(x)` calls.',
      'Just print `s.size()` after inserting all `n` values!',
    ],
    logicWalkthrough: [
      'Create `set<long long> s;`.',
      'Insert every input into `s`, then print `s.size()`.',
    ],
    starterCode: `#include <iostream>
#include <set>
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
    set<long long> s;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        s.insert(x);
    }
    cout << s.size() << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5\n10 20 10 -5 20\n', expectedOutput: '3' },
      { id: 't2', name: 'All same', input: '4\n9 9 9 9\n', expectedOutput: '1' },
    ],
  },
  {
    id: 'p-m4-02',
    moduleId: 'm4-stl-powerup',
    order: 2,
    title: 'Word Frequency Dictionary',
    difficulty: 'Warmup',
    playlistRef: 'L19: std::map<string, int>',
    statement: 'Given `n` words, print each distinct word alongside its count, sorted **alphabetically**, one per line.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Line 2: `n` lowercase words.',
    outputFormat: 'Each unique word and count (`word count`).',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '4\npear apple pear banana', output: 'apple 1\nbanana 1\npear 2' }],
    hints: [
      '`map<string, int> freq;` stores keys sorted alphabetically automatically!',
      'Loop over results using `for (auto [word, cnt] : freq)`.',
    ],
    logicWalkthrough: [
      'Read each word `w` and increment `freq[w]++`.',
      'Iterate `freq` and print `word << " " << cnt << "\\n"`.',
    ],
    starterCode: `#include <iostream>
#include <map>
#include <string>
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
    map<string, int> freq;
    for (int i = 0; i < n; i++) {
        string w; cin >> w;
        freq[w]++;
    }
    for (auto [w, c] : freq) cout << w << " " << c << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4\npear apple pear banana\n', expectedOutput: 'apple 1\nbanana 1\npear 2' },
      { id: 't2', name: 'Single', input: '1\ncode\n', expectedOutput: 'code 1' },
    ],
  },
  {
    id: 'p-m4-03',
    moduleId: 'm4-stl-powerup',
    order: 3,
    title: 'Sum of Top K Scores',
    difficulty: 'Warmup',
    playlistRef: 'L19: vector + sort descending',
    statement: 'Given `n` scores and an integer `k` (`1 <= k <= n`), find the maximum possible sum of `k` chosen scores.',
    inputFormat: 'Line 1: `n k` (`1 <= k <= n <= 10^5`). Line 2: `n` integers (`|a[i]| <= 10^9`).',
    outputFormat: 'Single integer: sum of the `k` largest scores.',
    constraintsText: '1 <= k <= n <= 10^5',
    examples: [{ input: '5 2\n3 10 4 8 2', output: '18', note: '10 + 8 = 18.' }],
    hints: [
      'Sort the vector in descending order with `sort(a.rbegin(), a.rend());`.',
      'Sum the first `k` elements in `long long`.',
    ],
    logicWalkthrough: [
      'Read `a` into `vector<long long>(n)`.',
      'Sort descending and sum `a[0..k-1]`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    sort(a.rbegin(), a.rend());
    long long ans = 0;
    for (int i = 0; i < k; i++) ans += a[i];
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5 2\n3 10 4 8 2\n', expectedOutput: '18' },
      { id: 't2', name: 'Negatives', input: '3 2\n-5 -1 -10\n', expectedOutput: '-6' },
    ],
  },
  {
    id: 'p-m4-04',
    moduleId: 'm4-stl-powerup',
    order: 4,
    title: 'Sort Pairs by Score Then Name',
    difficulty: 'Core',
    playlistRef: 'L19: std::pair Sorting',
    statement: 'Given `n` players with `(name, score)`, sort them by **highest score first**; on tie, sort **alphabetically by name**. Print the sorted names, one per line.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Next `n` lines: `name score`.',
    outputFormat: '`n` sorted names.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '3\nBob 80\nZed 95\nAlice 95', output: 'Alice\nZed\nBob' }],
    hints: [
      'Store `{ -score, name }` in a `vector<pair<int, string>>`! Negating `score` makes larger scores sort FIRST with plain `sort(v.begin(), v.end())`!',
      'Or use `pair<int, string>` with a custom lambda comparator.',
    ],
    logicWalkthrough: [
      'Notice the negative-first trick: `{ -score, name }` turns highest-score-first + alphabetical-name into default ascending `pair` sort!',
      'Sort `v` and print `p.second` for each pair.',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <utility>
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
    vector<pair<int, string>> v(n);
    for (int i = 0; i < n; i++) {
        string name; int score;
        cin >> name >> score;
        v[i] = {-score, name};
    }
    sort(v.begin(), v.end());
    for (auto& [negScore, name] : v) cout << name << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3\nBob 80\nZed 95\nAlice 95\n', expectedOutput: 'Alice\nZed\nBob' },
      { id: 't2', name: 'Single', input: '1\nNeo 50\n', expectedOutput: 'Neo' },
    ],
  },
  {
    id: 'p-m4-05',
    moduleId: 'm4-stl-powerup',
    order: 5,
    title: 'Merge Two Sorted Vectors',
    difficulty: 'Core',
    playlistRef: 'L20: Merge Sorted Arrays',
    statement: 'Given two already-sorted arrays `A` (size `n`) and `B` (size `m`), merge them into one sorted array of size `n + m` in `O(n + m)` time.',
    inputFormat: 'Line 1: `n m` (`1 <= n, m <= 10^5`). Line 2: `n` sorted integers. Line 3: `m` sorted integers.',
    outputFormat: 'Print `n + m` sorted integers.',
    constraintsText: '1 <= n, m <= 10^5',
    examples: [{ input: '3 2\n1 4 7\n2 4', output: '1 2 4 4 7' }],
    hints: [
      'Use two indices `i = 0` (for `A`) and `j = 0` (for `B`).',
      'At each step, push whichever of `A[i]` or `B[j]` is smaller, then append whichever array still has leftover elements!',
    ],
    logicWalkthrough: [
      'While `i < n && j < m`: pick smaller of `A[i]` and `B[j]`.',
      'After one finishes, copy remaining elements from the other.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m), res;
    res.reserve(n + m);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    int i = 0, j = 0;
    while (i < n && j < m) {
        if (a[i] <= b[j]) res.push_back(a[i++]);
        else res.push_back(b[j++]);
    }
    while (i < n) res.push_back(a[i++]);
    while (j < m) res.push_back(b[j++]);
    for (int k = 0; k < (int)res.size(); k++) {
        if (k > 0) cout << ' ';
        cout << res[k];
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3 2\n1 4 7\n2 4\n', expectedOutput: '1 2 4 4 7' },
      { id: 't2', name: 'Disjoint', input: '2 2\n10 20\n1 2\n', expectedOutput: '1 2 10 20' },
    ],
  },
  {
    id: 'p-m4-06',
    moduleId: 'm4-stl-powerup',
    order: 6,
    title: 'Deduplicate & Print Sorted',
    difficulty: 'Core',
    playlistRef: 'L19: sort + unique idiom',
    statement: 'Given `n` integers, remove all duplicates and print the remaining unique integers in strictly ascending order.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers (`|a[i]| <= 10^9`).',
    outputFormat: 'Unique integers in ascending order.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '6\n5 1 5 3 1 9', output: '1 3 5 9' }],
    hints: [
      'Either insert into `set<int>` OR use the super-fast CP idiom: `sort(a.begin(), a.end()); a.erase(unique(a.begin(), a.end()), a.end());`.',
    ],
    logicWalkthrough: [
      'Read into `vector<long long> a(n)`.',
      'Sort `a`, then `unique()` moves all unique elements to the front and `erase()` trims the tail.',
    ],
    starterCode: `#include <iostream>
#include <vector>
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
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    sort(a.begin(), a.end());
    a.erase(unique(a.begin(), a.end()), a.end());
    for (int i = 0; i < (int)a.size(); i++) {
        if (i > 0) cout << ' ';
        cout << a[i];
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '6\n5 1 5 3 1 9\n', expectedOutput: '1 3 5 9' },
      { id: 't2', name: 'All same', input: '3\n-4 -4 -4\n', expectedOutput: '-4' },
    ],
  },
  {
    id: 'p-m4-07',
    moduleId: 'm4-stl-powerup',
    order: 7,
    title: 'Most Frequent Value (Smallest on Tie)',
    difficulty: 'Core',
    playlistRef: 'L19: map<long long, int>',
    statement: 'Given `n` integers (up to `10^9`), print the value that appears **most frequently**. If there is a tie, print the **smallest** such integer.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers (`|a[i]| <= 10^9`).',
    outputFormat: 'Single integer: the most frequent value.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '6\n1000000000 5 1000000000 5 9 5', output: '5' }],
    hints: [
      'Count occurrences in `map<long long, int> freq;`.',
      'Since `map` visits keys from smallest to largest, update `best` ONLY when `cnt > bestCnt` (strictly `>`!).',
    ],
    logicWalkthrough: [
      'Insert all values into `freq`.',
      'Scan `for (auto [val, cnt] : freq)` and update `bestVal` when `cnt > bestCnt`.',
    ],
    starterCode: `#include <iostream>
#include <map>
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
    map<long long, int> freq;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        freq[x]++;
    }
    long long bestVal = 0;
    int bestCnt = -1;
    for (auto [val, cnt] : freq) {
        if (cnt > bestCnt) { bestCnt = cnt; bestVal = val; }
    }
    cout << bestVal << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '6\n1000000000 5 1000000000 5 9 5\n', expectedOutput: '5' },
      { id: 't2', name: 'Tie breaker', input: '4\n10 -3 10 -3\n', expectedOutput: '-3' },
    ],
  },
  {
    id: 'p-m4-08',
    moduleId: 'm4-stl-powerup',
    order: 8,
    title: 'Stream K-th Largest Tracker',
    difficulty: 'Core',
    playlistRef: 'L19: Min priority_queue',
    statement: 'You receive `n` numbers in a stream (`n >= k`). Maintain a min-heap of size `k` so you can print the **k-th largest** element after all `n` insertions.',
    inputFormat: 'Line 1: `n k` (`1 <= k <= n <= 10^5`). Line 2: `n` integers (`|x| <= 10^9`).',
    outputFormat: 'Single integer: the k-th largest value.',
    constraintsText: '1 <= k <= n <= 10^5',
    examples: [{ input: '6 3\n3 2 1 5 6 4', output: '4', note: 'Top 3 are 6, 5, 4 -> 3rd largest is 4.' }],
    hints: [
      'Use a min-heap: `priority_queue<long long, vector<long long>, greater<long long>> pq;`.',
      'Push each number; whenever `pq.size() > k`, `pq.pop()` kicks out the smallest—leaving the top `k` largest in `pq` with the `k`-th largest at `pq.top()`!',
    ],
    logicWalkthrough: [
      'Push every `x` into min-heap `pq`.',
      'If `(int)pq.size() > k`, call `pq.pop()`.',
      'At the end, `pq.top()` is the k-th largest!',
    ],
    starterCode: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    priority_queue<long long, vector<long long>, greater<long long>> pq;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        pq.push(x);
        if ((int)pq.size() > k) pq.pop();
    }
    cout << pq.top() << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '6 3\n3 2 1 5 6 4\n', expectedOutput: '4' },
      { id: 't2', name: 'Duplicates', input: '5 2\n5 5 3 2 1\n', expectedOutput: '5' },
    ],
  },
  {
    id: 'p-m4-09',
    moduleId: 'm4-stl-powerup',
    order: 9,
    title: 'Sorted Set Intersection',
    difficulty: 'Mastery',
    playlistRef: 'L19: set.count() lookup',
    statement: 'Given two integer arrays `A` (size `n`) and `B` (size `m`), print all **distinct** integers that appear in **both** `A` and `B`, in ascending order. If none exist, print `NONE`.',
    inputFormat: 'Line 1: `n m` (`1 <= n, m <= 10^5`). Line 2: `n` integers. Line 3: `m` integers.',
    outputFormat: 'Sorted common distinct values, or `NONE`.',
    constraintsText: '1 <= n, m <= 10^5',
    examples: [{ input: '4 4\n4 9 5 4\n9 4 9 8', output: '4 9' }],
    hints: [
      'Put all elements of `A` into `set<long long> sA;`.',
      'Then for each element `x` in `B`, if `sA.count(x)` is true, insert `x` into `set<long long> common;`!',
    ],
    logicWalkthrough: [
      'Store `A` in `set<long long> sA`.',
      'Filter `B` into `set<long long> common` whenever `sA.count(x)` holds.',
      'Print `NONE` if `common.empty()`, else print `common` (already sorted and unique!).',
    ],
    starterCode: `#include <iostream>
#include <set>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    set<long long> sA, common;
    for (int i = 0; i < n; i++) { long long x; cin >> x; sA.insert(x); }
    for (int i = 0; i < m; i++) {
        long long x; cin >> x;
        if (sA.count(x)) common.insert(x);
    }
    if (common.empty()) cout << "NONE\\n";
    else {
        bool first = true;
        for (long long x : common) {
            if (!first) cout << ' ';
            cout << x;
            first = false;
        }
        cout << "\\n";
    }
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4 4\n4 9 5 4\n9 4 9 8\n', expectedOutput: '4 9' },
      { id: 't2', name: 'Disjoint', input: '2 2\n1 2\n3 4\n', expectedOutput: 'NONE' },
    ],
  },
  {
    id: 'p-m4-10',
    moduleId: 'm4-stl-powerup',
    order: 10,
    title: 'Count Pairs With Exact Sum',
    difficulty: 'Mastery',
    playlistRef: 'L19: Map Complement Counting',
    statement: 'Given `n` integers and target `X`, count how many pairs of indices `(i, j)` with `i < j` satisfy `a[i] + a[j] == X`.',
    inputFormat: 'Line 1: `n X` (`1 <= n <= 10^5`, `|X| <= 10^9`). Line 2: `n` integers (`|a[i]| <= 10^9`).',
    outputFormat: 'Single integer: number of valid pairs.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5 6\n1 5 7 -1 5', output: '3', note: '(1,5), (1,5), and (7,-1).' }],
    hints: [
      'As you scan left-to-right at `x`, how many earlier numbers equalled `X - x`? Look up `seen[X - x]` in a `map<long long, long long>`!',
      'Be sure to check `seen.count(X - x)` and add to `ans` BEFORE doing `seen[x]++` (so `x` doesn\'t pair with itself!).',
    ],
    logicWalkthrough: [
      'Maintain `map<long long, long long> seen;` and `long long ans = 0;`.',
      'For each `x`: if `seen.count(X - x)` add `seen[X - x]` to `ans`, then `seen[x]++`.',
      'Note `ans` can reach `n*(n-1)/2 ~ 5×10^9`, so `ans` MUST be `long long`!',
    ],
    starterCode: `#include <iostream>
#include <map>
using namespace std;

int main() {
    int n; long long X;
    cin >> n >> X;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long X;
    cin >> n >> X;
    map<long long, long long> seen;
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        auto it = seen.find(X - x);
        if (it != seen.end()) ans += it->second;
        seen[x]++;
    }
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5 6\n1 5 7 -1 5\n', expectedOutput: '3' },
      { id: 't2', name: 'All same 3+3=6', input: '4 6\n3 3 3 3\n', expectedOutput: '6' },
    ],
  },

  // ==================== MODULE 5: BASIC MATH & NUMBER THEORY (10 problems) ====================
  {
    id: 'p-m5-01',
    moduleId: 'm5-math-number-theory',
    order: 1,
    title: 'Primality Test in O(sqrt(N))',
    difficulty: 'Warmup',
    playlistRef: 'L24: Prime Checking',
    statement: 'Given an integer `n` (`1 <= n <= 10^12`), print `PRIME` if `n` is prime, otherwise `NOT PRIME`.',
    inputFormat: 'One integer `n` (`1 <= n <= 10^12`).',
    outputFormat: '`PRIME` or `NOT PRIME`.',
    constraintsText: '1 <= n <= 10^12',
    examples: [{ input: '29', output: 'PRIME' }, { input: '1', output: 'NOT PRIME' }],
    hints: [
      'Remember `1` is NOT prime!',
      'Loop `for (long long d = 2; d * d <= n; d++)` — if `n % d == 0`, it is NOT prime.',
    ],
    logicWalkthrough: [
      'If `n < 2`, print `NOT PRIME`.',
      'Check divisors `d` from `2` up to `d * d <= n` (`10^6` steps max for `n = 10^12`).',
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
    if (n < 2) { cout << "NOT PRIME\\n"; return 0; }
    for (long long d = 2; d * d <= n; d++) {
        if (n % d == 0) { cout << "NOT PRIME\\n"; return 0; }
    }
    cout << "PRIME\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '29', input: '29\n', expectedOutput: 'PRIME' },
      { id: 't2', name: 'Trap 1', input: '1\n', expectedOutput: 'NOT PRIME' },
      { id: 't3', name: 'Large prime 1000000007', input: '1000000007\n', expectedOutput: 'PRIME', hidden: true },
    ],
  },
  {
    id: 'p-m5-02',
    moduleId: 'm5-math-number-theory',
    order: 2,
    title: 'Count All Divisors of N',
    difficulty: 'Warmup',
    playlistRef: 'L24: Divisor Pairs',
    statement: 'Given a positive integer `n` (`1 <= n <= 10^12`), count how many positive integers divide `n` evenly.',
    inputFormat: 'One integer `n` (`1 <= n <= 10^12`).',
    outputFormat: 'Single integer: number of divisors.',
    constraintsText: '1 <= n <= 10^12',
    examples: [{ input: '36', output: '9', note: '1, 2, 3, 4, 6, 9, 12, 18, 36.' }],
    hints: [
      'Divisors come in pairs `(d, n / d)` with `d <= sqrt(n)`!',
      'Be careful when `d * d == n` (`6 × 6 = 36`): only count `6` ONCE, not twice!',
    ],
    logicWalkthrough: [
      'Loop `d` from `1` while `d * d <= n`.',
      'If `n % d == 0`: add `1` if `d * d == n`, else add `2`.',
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
    long long cnt = 0;
    for (long long d = 1; d * d <= n; d++) {
        if (n % d == 0) cnt += (d * d == n ? 1 : 2);
    }
    cout << cnt << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '36', input: '36\n', expectedOutput: '9' },
      { id: 't2', name: '1', input: '1\n', expectedOutput: '1' },
      { id: 't3', name: '1000000007', input: '1000000007\n', expectedOutput: '2', hidden: true },
    ],
  },
  {
    id: 'p-m5-03',
    moduleId: 'm5-math-number-theory',
    order: 3,
    title: 'Count Primes Up to N (Sieve)',
    difficulty: 'Warmup',
    playlistRef: 'L24: Sieve of Eratosthenes',
    statement: 'Given `n` (`1 <= n <= 10^6`), print how many prime numbers exist from `1` to `n` inclusive.',
    inputFormat: 'One integer `n` (`1 <= n <= 10^6`).',
    outputFormat: 'Count of primes <= `n`.',
    constraintsText: '1 <= n <= 10^6',
    examples: [{ input: '10', output: '4', note: '2, 3, 5, 7.' }],
    hints: [
      'Create `vector<bool> isPrime(n + 1, true);` and set `isPrime[0] = isPrime[1] = false;`.',
      'For `p = 2` while `1LL * p * p <= n`: if `isPrime[p]`, cross off `m = p*p, p*p+p, ...`.',
    ],
    logicWalkthrough: [
      'Handle `n < 2` -> `0`.',
      'Run Sieve up to `n` and count `true` entries from `2..n`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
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
    if (n < 2) { cout << 0 << "\\n"; return 0; }
    vector<bool> ok(n + 1, true);
    ok[0] = ok[1] = false;
    for (int p = 2; 1LL * p * p <= n; p++) {
        if (ok[p]) for (int m = p * p; m <= n; m += p) ok[m] = false;
    }
    int ans = 0;
    for (int i = 2; i <= n; i++) if (ok[i]) ans++;
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '10', input: '10\n', expectedOutput: '4' },
      { id: 't2', name: '1', input: '1\n', expectedOutput: '0' },
      { id: 't3', name: '1000000', input: '1000000\n', expectedOutput: '78498', hidden: true },
    ],
  },
  {
    id: 'p-m5-04',
    moduleId: 'm5-math-number-theory',
    order: 4,
    title: 'GCD of an Entire Array',
    difficulty: 'Core',
    playlistRef: 'L24: Euclid GCD',
    statement: 'Given `n` positive integers, find the greatest common divisor (GCD) that divides **every** element in the array.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers (`1 <= a[i] <= 10^9`).',
    outputFormat: 'Single integer: GCD of all elements.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '4\n12 18 24 30', output: '6' }],
    hints: [
      'GCD is associative: `gcd(a, b, c) = gcd(gcd(a, b), c)`.',
      'Start with `long long g = 0;` because `gcd(0, x) == x`! Then do `g = std::gcd(g, x);` for each `x`.',
    ],
    logicWalkthrough: [
      'Include `<numeric>` for `std::gcd`.',
      'Loop through all numbers updating `g = std::gcd(g, x)` (early break if `g == 1`).',
    ],
    starterCode: `#include <iostream>
#include <numeric>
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
    long long g = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        g = std::gcd(g, x);
    }
    cout << g << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4\n12 18 24 30\n', expectedOutput: '6' },
      { id: 't2', name: 'Coprime', input: '3\n6 10 15\n', expectedOutput: '1' },
    ],
  },
  {
    id: 'p-m5-05',
    moduleId: 'm5-math-number-theory',
    order: 5,
    title: 'Overflow-Safe LCM Pair',
    difficulty: 'Core',
    playlistRef: 'L24: LCM Without Overflow',
    statement: 'Given two positive integers `a` and `b` (`1 <= a, b <= 10^9`), compute their Least Common Multiple `LCM(a, b)` safely.',
    inputFormat: 'Two integers `a b`.',
    outputFormat: 'Single integer: `LCM(a, b)`.',
    constraintsText: '1 <= a, b <= 10^9',
    examples: [{ input: '12 18', output: '36' }],
    hints: [
      'Remember `(a * b) / gcd(a, b)` multiplies BEFORE dividing!',
      'Always compute `(a / std::gcd(a, b)) * b` in `long long`.',
    ],
    logicWalkthrough: [
      'Read `a, b` as `long long`.',
      'Print `(a / std::gcd(a, b)) * b`.',
    ],
    starterCode: `#include <iostream>
#include <numeric>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b;
    cin >> a >> b;
    cout << (a / std::gcd(a, b)) * b << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '12 & 18', input: '12 18\n', expectedOutput: '36' },
      { id: 't2', name: 'Primes', input: '999999937 999999929\n', expectedOutput: '999999866000004473' },
    ],
  },
  {
    id: 'p-m5-06',
    moduleId: 'm5-math-number-theory',
    order: 6,
    title: 'Fast Modular Power (a^b mod M)',
    difficulty: 'Core',
    playlistRef: 'L24: Binary Exponentiation',
    statement: 'Given `a`, `b`, and `M` (`0 <= a, b <= 10^9`, `1 <= M <= 10^9`), compute `(a^b) mod M` in `O(log b)` time using binary exponentiation (`0^0 = 1`).',
    inputFormat: 'Three integers `a b M`.',
    outputFormat: 'Single integer: `(a^b) % M`.',
    constraintsText: '0 <= a, b <= 10^9, 1 <= M <= 10^9',
    examples: [{ input: '2 10 1000', output: '24', note: '1024 % 1000 = 24.' }],
    hints: [
      'Initialize `long long res = 1 % M;` and reduce `a %= M;`.',
      'While `b > 0`: if `b & 1` multiply `res = (res * a) % M`, then square `a = (a * a) % M` and halve `b >>= 1`!',
    ],
    logicWalkthrough: [
      'Notice `res = 1 % M` handles the edge case `M == 1` (`0`) and `b == 0` cleanly.',
      'Binary exponentiation takes at most 30 iterations even for `b = 10^9`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long a, b, M;
    cin >> a >> b >> M;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, M;
    cin >> a >> b >> M;
    long long res = 1 % M;
    a %= M;
    while (b > 0) {
        if (b & 1) res = (res * a) % M;
        a = (a * a) % M;
        b >>= 1;
    }
    cout << res << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '2^10 % 1000', input: '2 10 1000\n', expectedOutput: '24' },
      { id: 't2', name: 'Large power', input: '3 1000000000 1000000007\n', expectedOutput: '235939645' },
      { id: 't3', name: 'M=1', input: '5 0 1\n', expectedOutput: '0', hidden: true },
    ],
  },
  {
    id: 'p-m5-07',
    moduleId: 'm5-math-number-theory',
    order: 7,
    title: 'Count Distinct Prime Factors',
    difficulty: 'Core',
    playlistRef: 'L24: Prime Factorization',
    statement: 'Given `n` (`1 <= n <= 10^12`), count how many **distinct prime** numbers divide `n`.',
    inputFormat: 'One integer `n` (`1 <= n <= 10^12`).',
    outputFormat: 'Number of distinct prime factors.',
    constraintsText: '1 <= n <= 10^12',
    examples: [{ input: '60', output: '3', note: '60 = 2^2 * 3 * 5 -> 3 distinct primes.' }],
    hints: [
      'Try dividing out `p = 2, 3, ...` up to `p * p <= n`. When `n % p == 0`, increment `cnt++` once, then `while (n % p == 0) n /= p;`!',
      'Don\'t forget: if after the loop `n > 1`, the leftover `n` itself is a prime factor -> `cnt++`!',
    ],
    logicWalkthrough: [
      'Loop `p` from `2` while `p * p <= n`.',
      'Whenever `p` divides `n`, count `p` once and strip all powers of `p`.',
      'If `n > 1` remains at the end, add `1` more.',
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
    int cnt = 0;
    for (long long p = 2; p * p <= n; p++) {
        if (n % p == 0) {
            cnt++;
            while (n % p == 0) n /= p;
        }
    }
    if (n > 1) cnt++;
    cout << cnt << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '60', input: '60\n', expectedOutput: '3' },
      { id: 't2', name: '1', input: '1\n', expectedOutput: '0' },
      { id: 't3', name: 'Prime 97', input: '97\n', expectedOutput: '1', hidden: true },
    ],
  },
  {
    id: 'p-m5-08',
    moduleId: 'm5-math-number-theory',
    order: 8,
    title: 'Next Multiple Alignment',
    difficulty: 'Core',
    playlistRef: 'L24: Remainder Wrap-Around',
    statement: 'A bus leaves every `b` minutes (`0, b, 2b, ...`). You arrive at minute `a`. Print the **minimum** minutes you must wait until the next bus (print `0` if you arrive right on time).',
    inputFormat: 'Two integers `a b` (`0 <= a <= 10^12`, `1 <= b <= 10^12`).',
    outputFormat: 'Single integer: wait time in minutes.',
    constraintsText: '0 <= a <= 10^12, 1 <= b <= 10^12',
    examples: [{ input: '13 5', output: '2', note: 'Next bus is at 15 -> wait 2 minutes.' }],
    hints: [
      'Wait time when `a % b > 0` is `b - (a % b)`.',
      'When `a % b == 0`, wrapping one more time `(b - a % b) % b` turns `b` into `0`!',
    ],
    logicWalkthrough: [
      'Compute `(b - a % b) % b` in `long long` for `O(1)` exact answer.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long a, b;
    cin >> a >> b;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b;
    cin >> a >> b;
    cout << (b - a % b) % b << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '13 mod 5', input: '13 5\n', expectedOutput: '2' },
      { id: 't2', name: 'Exact 20 mod 5', input: '20 5\n', expectedOutput: '0' },
      { id: 't3', name: 'Zero', input: '0 7\n', expectedOutput: '0', hidden: true },
    ],
  },
  {
    id: 'p-m5-09',
    moduleId: 'm5-math-number-theory',
    order: 9,
    title: 'Positive Modular Subtraction',
    difficulty: 'Mastery',
    playlistRef: 'L24: Negative Modulo Trap',
    statement: 'Given `a`, `b`, and `m` (`-10^18 <= a, b <= 10^18`, `1 <= m <= 10^9`), compute the canonical non-negative remainder of `(a - b) mod m` in `[0, m - 1]`.',
    inputFormat: 'Three integers `a b m`.',
    outputFormat: 'Single integer in `0..m-1`.',
    constraintsText: '-10^18 <= a, b <= 10^18, 1 <= m <= 10^9',
    examples: [{ input: '3 10 7', output: '0', note: '3 - 10 = -7, which is 0 mod 7.' }, { input: '2 5 7', output: '4' }],
    hints: [
      '`a - b` can overflow `long long` if `a = 10^18` and `b = -10^18`! Reduce `a` and `b` mod `m` FIRST!',
      'To force any negative modulo into `[0, m - 1]`, write `((x % m) + m) % m`.',
    ],
    logicWalkthrough: [
      'Normalize `a = ((a % m) + m) % m` and `b = ((b % m) + m) % m`.',
      'Now compute `((a - b) % m + m) % m`. Zero overflow, always in `0..m-1`!',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long a, b, m;
    cin >> a >> b >> m;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, m;
    cin >> a >> b >> m;
    a = ((a % m) + m) % m;
    b = ((b % m) + m) % m;
    cout << ((a - b) % m + m) % m << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '2 - 5 mod 7', input: '2 5 7\n', expectedOutput: '4' },
      { id: 't2', name: '3 - 10 mod 7', input: '3 10 7\n', expectedOutput: '0' },
      { id: 't3', name: 'Huge diff', input: '1000000000000000000 -1000000000000000000 1000000007\n', expectedOutput: '98', hidden: true },
    ],
  },
  {
    id: 'p-m5-10',
    moduleId: 'm5-math-number-theory',
    order: 10,
    title: 'Smallest Prime >= N',
    difficulty: 'Mastery',
    playlistRef: 'L24: Prime Gap Search',
    statement: 'Given an integer `n` (`1 <= n <= 10^9`), find the smallest prime number `p` such that `p >= n`.',
    inputFormat: 'One integer `n` (`1 <= n <= 10^9`).',
    outputFormat: 'Single integer: smallest prime `>= n`.',
    constraintsText: '1 <= n <= 10^9',
    examples: [{ input: '14', output: '17' }],
    hints: [
      'Write an `isPrime(long long x)` helper running in `O(sqrt(x))`.',
      'Prime gaps below `10^9` are tiny (under ~300), so starting at `x = max(2LL, n)` and checking `while (!isPrime(x)) x++;` is super fast!',
    ],
    logicWalkthrough: [
      'Implement `bool isPrime(long long x)`.',
      'Start at `max(2LL, n)` and increment until `isPrime(x)` returns `true`.',
    ],
    starterCode: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    long long n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

bool isPrime(long long x) {
    if (x < 2) return false;
    for (long long d = 2; d * d <= x; d++) if (x % d == 0) return false;
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;
    long long x = max(2LL, n);
    while (!isPrime(x)) x++;
    cout << x << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '14->17', input: '14\n', expectedOutput: '17' },
      { id: 't2', name: '1->2', input: '1\n', expectedOutput: '2' },
      { id: 't3', name: '1000000000', input: '1000000000\n', expectedOutput: '1000000007', hidden: true },
    ],
  },
];
