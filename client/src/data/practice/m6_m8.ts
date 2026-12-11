import { PracticeProblem } from '../types';

export const PRACTICE_M6_M8: PracticeProblem[] = [
  // ==================== MODULE 6: GREEDY & TWO POINTERS (10 problems) ====================
  {
    id: 'p-m6-01',
    moduleId: 'm6-greedy-twopointers',
    order: 1,
    title: 'Maximum Items Within Budget',
    difficulty: 'Warmup',
    playlistRef: 'L139: Sorting + Greedy',
    statement: 'You have a budget `B` and `n` items with prices `p[0..n-1]`. Find the **maximum number of items** you can buy without exceeding `B`.',
    inputFormat: 'Line 1: `n B` (`1 <= n <= 10^5`, `0 <= B <= 10^12`). Line 2: `n` integers (`1 <= p[i] <= 10^9`).',
    outputFormat: 'Maximum count of items.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5 10\n4 2 7 1 3', output: '4', note: 'Sort prices -> [1, 2, 3, 4, 7]. Buying 1 + 2 + 3 + 4 = 10 <= 10 gives 4 items.' }],
    hints: [
      'To maximize item count, always buy the CHEAPEST items first!',
      'Sort ascending with `sort(p.begin(), p.end())` and keep adding while `spent + x <= B`.',
    ],
    logicWalkthrough: [
      'Sort prices ascending.',
      'Loop through `p`: if `B >= x`, subtract `B -= x` and `cnt++`, else break.',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n; long long B;
    cin >> n >> B;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long B;
    cin >> n >> B;
    vector<long long> p(n);
    for (auto& x : p) cin >> x;
    sort(p.begin(), p.end());
    int cnt = 0;
    for (long long x : p) {
        if (B >= x) { B -= x; cnt++; }
        else break;
    }
    cout << cnt << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5 10\n4 2 7 1 3\n', expectedOutput: '4' },
      { id: 't2', name: 'Budget 0', input: '3 0\n1 2 3\n', expectedOutput: '0' },
    ],
  },
  {
    id: 'p-m6-02',
    moduleId: 'm6-greedy-twopointers',
    order: 2,
    title: 'Maximum Non-Overlapping Meetings',
    difficulty: 'Warmup',
    playlistRef: 'L139: Activity Selection',
    statement: 'Given `n` meetings each with `[start, end]` (`start < end`), choose the maximum number of meetings you can attend in one room (if one ends at time `t`, another starting at `t` IS allowed).',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Next `n` lines: `start end` (`0 <= start < end <= 10^9`).',
    outputFormat: 'Maximum number of meetings.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '4\n1 4\n2 3\n3 5\n4 6', output: '2', note: '[2,3] and [3,5] (or [4,6]).' }],
    hints: [
      'Sorting by start time or shortest duration FAILS! Sort by **earliest finish time (`end`)** first.',
      'Store `{end, start}` in `vector<pair<int, int>>` so `sort()` orders by `end` automatically!',
    ],
    logicWalkthrough: [
      'Sort meetings by `end` ascending.',
      'Maintain `lastEnd = -1`. Whenever `m.start >= lastEnd`, pick it (`cnt++`, `lastEnd = m.end`).',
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
    vector<pair<int, int>> m(n);
    for (int i = 0; i < n; i++) {
        int s, e; cin >> s >> e;
        m[i] = {e, s};
    }
    sort(m.begin(), m.end());
    int cnt = 0, lastEnd = -1;
    for (auto [e, s] : m) {
        if (s >= lastEnd) { cnt++; lastEnd = e; }
    }
    cout << cnt << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4\n1 4\n2 3\n3 5\n4 6\n', expectedOutput: '2' },
      { id: 't2', name: 'All disjoint', input: '3\n1 2\n2 3\n3 4\n', expectedOutput: '3' },
    ],
  },
  {
    id: 'p-m6-03',
    moduleId: 'm6-greedy-twopointers',
    order: 3,
    title: 'Two-Sum With Two Pointers',
    difficulty: 'Warmup',
    playlistRef: 'Two Pointers: Pair Sum',
    statement: 'Given `n` integers and target `X`, print `YES` if two **distinct** indices `i != j` sum to `X`, otherwise `NO`.',
    inputFormat: 'Line 1: `n X` (`1 <= n <= 2×10^5`, `|X| <= 10^9`). Line 2: `n` integers (`|a[i]| <= 10^9`).',
    outputFormat: '`YES` or `NO`.',
    constraintsText: '1 <= n <= 2×10^5',
    examples: [{ input: '4 8\n2 7 5 1', output: 'YES' }],
    hints: [
      'Sort the array first in `O(n log n)`.',
      'Start `l = 0, r = n - 1` and loop `while (l < r)` — never `<=`!',
    ],
    logicWalkthrough: [
      'Sort `a`. Compute `s = a[l] + a[r]` in `long long`.',
      'If `s == X` print `YES`. If `s < X` move `l++`, else `r--`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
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
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    sort(a.begin(), a.end());
    int l = 0, r = n - 1;
    while (l < r) {
        long long s = a[l] + a[r];
        if (s == X) { cout << "YES\\n"; return 0; }
        if (s < X) l++; else r--;
    }
    cout << "NO\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4 8\n2 7 5 1\n', expectedOutput: 'YES' },
      { id: 't2', name: 'Self-pair trap', input: '2 8\n4 9\n', expectedOutput: 'NO' },
    ],
  },
  {
    id: 'p-m6-04',
    moduleId: 'm6-greedy-twopointers',
    order: 4,
    title: 'Max Water Container Area',
    difficulty: 'Core',
    playlistRef: 'Two Pointers: Opposite Ends',
    statement: 'Given `n` vertical wall heights `h[0..n-1]`, pick two walls `i < j` to trap maximum water: `area = (j - i) × min(h[i], h[j])`. Print the maximum area.',
    inputFormat: 'Line 1: `n` (`2 <= n <= 10^5`). Line 2: `n` integers (`0 <= h[i] <= 10^9`).',
    outputFormat: 'Maximum water area.',
    constraintsText: '2 <= n <= 10^5',
    examples: [{ input: '5\n1 8 6 2 5', output: '15', note: 'Walls at idx 1 (8) and idx 4 (5): width 3 * min(8,5)=5 = 15.' }],
    hints: [
      'Start as wide as possible: `l = 0, r = n - 1`.',
      'Width `(r - l)` only shrinks on each move, so keeping the taller wall and moving ONLY the shorter wall inward (`if (h[l] < h[r]) l++; else r--;`) is guaranteed not to miss the optimum!',
    ],
    logicWalkthrough: [
      'Compute `1LL * (r - l) * min(h[l], h[r])` and update `best`.',
      'Move the pointer pointing to the smaller height inward.',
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
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    int l = 0, r = n - 1;
    long long best = 0;
    while (l < r) {
        best = max(best, 1LL * (r - l) * min(h[l], h[r]));
        if (h[l] < h[r]) l++;
        else r--;
    }
    cout << best << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5\n1 8 6 2 5\n', expectedOutput: '15' },
      { id: 't2', name: 'Two walls', input: '2\n1000000000 1000000000\n', expectedOutput: '1000000000' },
    ],
  },
  {
    id: 'p-m6-05',
    moduleId: 'm6-greedy-twopointers',
    order: 5,
    title: 'Minimum Rescue Boats (Pair Weight <= Limit)',
    difficulty: 'Core',
    playlistRef: 'Two Pointers + Greedy Pairing',
    statement: 'There are `n` people with weights `w[0..n-1]`, and each boat holds **at most 2 people** with combined weight `<= limit`. Find the minimum number of boats needed.',
    inputFormat: 'Line 1: `n limit` (`1 <= n <= 10^5`, `1 <= w[i] <= limit <= 10^9`). Line 2: `n` weights.',
    outputFormat: 'Minimum boats needed.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '4 5\n3 2 2 1', output: '2', note: 'Sort -> [1, 2, 2, 3]. Pair (3, 2) and (2, 1) -> 2 boats!' }],
    hints: [
      'Sort weights ascending. Consider the heaviest person `w[r]`—who can share a boat with them?',
      'Only the lightest person `w[l]` has a chance! If `w[l] + w[r] <= limit`, pair them (`l++`); either way, `w[r]` takes a boat (`r--`, `boats++`).',
    ],
    logicWalkthrough: [
      'Sort `w` ascending, set `l = 0, r = n - 1`.',
      'While `l <= r`: if `w[l] + w[r] <= limit` do `l++`; always do `r--` and `boats++`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n; long long limit;
    cin >> n >> limit;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long limit;
    cin >> n >> limit;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    sort(w.begin(), w.end());
    int l = 0, r = n - 1, boats = 0;
    while (l <= r) {
        if (w[l] + w[r] <= limit) l++;
        r--;
        boats++;
    }
    cout << boats << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4 5\n3 2 2 1\n', expectedOutput: '2' },
      { id: 't2', name: 'All solo', input: '3 5\n4 4 4\n', expectedOutput: '3' },
    ],
  },
  {
    id: 'p-m6-06',
    moduleId: 'm6-greedy-twopointers',
    order: 6,
    title: 'Match Workers to Tasks',
    difficulty: 'Core',
    playlistRef: 'Two Pointers: Dual Array Match',
    statement: 'You have `n` tasks with minimum skill required `t[0..n-1]`, and `m` workers with skill levels `w[0..m-1]`. Each worker can do at most 1 task (`w[j] >= t[i]`). Maximize how many tasks get completed.',
    inputFormat: 'Line 1: `n m` (`1 <= n, m <= 10^5`). Line 2: `n` task skills. Line 3: `m` worker skills.',
    outputFormat: 'Maximum tasks completed.',
    constraintsText: '1 <= n, m <= 10^5',
    examples: [{ input: '3 2\n1 2 3\n1 1', output: '1' }],
    hints: [
      'Sort both arrays ascending.',
      'Walk `i` (task) and `j` (worker): if `w[j] >= t[i]`, assign worker `j` to task `i` (`i++, j++, ans++`); otherwise worker `j` is too weak for even the easiest remaining task (`j++`).',
    ],
    logicWalkthrough: [
      'Sort `t` and `w` ascending.',
      'Advance two pointers while `i < n && j < m`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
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
    vector<int> t(n), w(m);
    for (int& x : t) cin >> x;
    for (int& x : w) cin >> x;
    sort(t.begin(), t.end());
    sort(w.begin(), w.end());
    int i = 0, j = 0, ans = 0;
    while (i < n && j < m) {
        if (w[j] >= t[i]) { ans++; i++; j++; }
        else j++;
    }
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3 2\n1 2 3\n1 1\n', expectedOutput: '1' },
      { id: 't2', name: 'All matched', input: '2 3\n1 2\n1 2 3\n', expectedOutput: '2' },
    ],
  },
  {
    id: 'p-m6-07',
    moduleId: 'm6-greedy-twopointers',
    order: 7,
    title: 'Maximum Subarray Sum of Fixed Length K',
    difficulty: 'Core',
    playlistRef: 'Fixed Sliding Window',
    statement: 'Given `n` integers and window length `k` (`1 <= k <= n`), find the maximum sum of any contiguous subarray of length exactly `k`.',
    inputFormat: 'Line 1: `n k` (`1 <= k <= n <= 10^5`). Line 2: `n` integers (`|a[i]| <= 10^9`).',
    outputFormat: 'Maximum window sum.',
    constraintsText: '1 <= k <= n <= 10^5',
    examples: [{ input: '6 3\n2 1 5 1 3 2', output: '9', note: '5 + 1 + 3 = 9.' }],
    hints: [
      'Sum the first `k` elements into `curSum`. Set `best = curSum`.',
      'Slide one step right at index `i`: add `a[i]` and subtract `a[i - k]`!',
    ],
    logicWalkthrough: [
      'Use `long long` for `cur` and `best`.',
      'Compute initial window `[0..k-1]`, then slide `i = k..n-1` doing `cur += a[i] - a[i - k]`.',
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
    long long cur = 0;
    for (int i = 0; i < k; i++) cur += a[i];
    long long best = cur;
    for (int i = k; i < n; i++) {
        cur += a[i] - a[i - k];
        best = max(best, cur);
    }
    cout << best << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '6 3\n2 1 5 1 3 2\n', expectedOutput: '9' },
      { id: 't2', name: 'Negatives', input: '4 2\n-10 -2 -3 -8\n', expectedOutput: '-5' },
    ],
  },
  {
    id: 'p-m6-08',
    moduleId: 'm6-greedy-twopointers',
    order: 8,
    title: 'Longest Subarray With Sum <= K',
    difficulty: 'Core',
    playlistRef: 'Variable Sliding Window',
    statement: 'Given `n` **non-negative** integers and limit `K`, find the maximum length of a contiguous subarray whose sum is `<= K`.',
    inputFormat: 'Line 1: `n K` (`1 <= n <= 10^5`, `0 <= K <= 10^14`). Line 2: `n` integers (`0 <= a[i] <= 10^9`).',
    outputFormat: 'Maximum subarray length.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '6 7\n2 1 3 4 1 1', output: '3', note: '[1, 3, 4] is 8 > 7, [2, 1, 3] = 6 (len 3) or [4, 1, 1] = 6 (len 3).' }],
    hints: [
      'Because all numbers are `>= 0`, expanding `r` only increases sum and shrinking `l` only decreases sum!',
      'Loop `r = 0..n-1`: add `a[r]`, `while (sum > K) { sum -= a[l]; l++; }`, then update `best = max(best, r - l + 1)`.',
    ],
    logicWalkthrough: [
      'Expand right pointer `r` adding `a[r]`.',
      'Shrink left pointer `l` while `sum > K`.',
      'Record max window length `r - l + 1`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n; long long K;
    cin >> n >> K;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long K;
    cin >> n >> K;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    int l = 0, best = 0;
    long long sum = 0;
    for (int r = 0; r < n; r++) {
        sum += a[r];
        while (sum > K) sum -= a[l++];
        best = max(best, r - l + 1);
    }
    cout << best << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '6 7\n2 1 3 4 1 1\n', expectedOutput: '3' },
      { id: 't2', name: 'None fits', input: '3 2\n5 6 7\n', expectedOutput: '0' },
    ],
  },
  {
    id: 'p-m6-09',
    moduleId: 'm6-greedy-twopointers',
    order: 9,
    title: 'Minimum Train Platforms Needed',
    difficulty: 'Mastery',
    playlistRef: 'L143: Sweep Line / Two Pointers',
    statement: 'Given arrival times `arr[0..n-1]` and departure times `dep[0..n-1]` (`arr[i] <= dep[i]`) of `n` trains, find the **minimum number of platforms** needed so no train waits (if one arrives at the same minute another departs, it needs a separate platform).',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` arrival times. Line 3: `n` departure times.',
    outputFormat: 'Minimum platforms required.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '3\n900 940 950\n910 1200 1120', output: '2' }],
    hints: [
      'Sort `arr` and `dep` independently!',
      'Walk two pointers `i` (next arrival) and `j` (next departure): if `arr[i] <= dep[j]`, another train is present (`cur++, i++`), else one left (`cur--, j++`).',
    ],
    logicWalkthrough: [
      'Sort `arr` and `dep`.',
      'Track maximum simultaneous trains `ans = max(ans, cur)` during the sweep.',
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
    vector<int> arr(n), dep(n);
    for (int& x : arr) cin >> x;
    for (int& x : dep) cin >> x;
    sort(arr.begin(), arr.end());
    sort(dep.begin(), dep.end());
    int i = 0, j = 0, cur = 0, ans = 0;
    while (i < n && j < n) {
        if (arr[i] <= dep[j]) { cur++; ans = max(ans, cur); i++; }
        else { cur--; j++; }
    }
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3\n900 940 950\n910 1200 1120\n', expectedOutput: '2' },
      { id: 't2', name: 'Touching same minute', input: '2\n10 20\n20 30\n', expectedOutput: '2' },
    ],
  },
  {
    id: 'p-m6-10',
    moduleId: 'm6-greedy-twopointers',
    order: 10,
    title: 'Minimum Coins to Exceed Half',
    difficulty: 'Mastery',
    playlistRef: 'L139: Greedy Exchange Proof',
    statement: 'You have `n` coins with values `a[0..n-1]`. Find the **minimum number of coins** you must pick so that their sum is **strictly greater** than the sum of the remaining coins.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` positive integers (`1 <= a[i] <= 10^9`).',
    outputFormat: 'Minimum coins needed.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '3\n2 1 2', output: '2' }],
    hints: [
      'Sort descending so you always take the largest coin first.',
      'Check `mine > total - mine` (strictly greater!) after adding each coin.',
    ],
    logicWalkthrough: [
      'Compute `total` in `long long`.',
      'Sort `a` descending and pick coins until `mine > total - mine`.',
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
    long long total = 0;
    for (auto& x : a) { cin >> x; total += x; }
    sort(a.rbegin(), a.rend());
    long long mine = 0;
    for (int i = 0; i < n; i++) {
        mine += a[i];
        if (mine > total - mine) { cout << i + 1 << "\\n"; return 0; }
    }
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3\n2 1 2\n', expectedOutput: '2' },
      { id: 't2', name: 'Equal 3 3', input: '2\n3 3\n', expectedOutput: '2' },
    ],
  },

  // ==================== MODULE 7: BINARY SEARCH (10 problems) ====================
  {
    id: 'p-m7-01',
    moduleId: 'm7-binary-search',
    order: 1,
    title: 'Exact Target Index Search',
    difficulty: 'Warmup',
    playlistRef: 'L12: Binary Search Template',
    statement: 'Given a strictly increasing array of `n` integers and `q` query values `x`, print the **0-indexed position** of `x` in the array, or `-1` if not present.',
    inputFormat: 'Line 1: `n q` (`1 <= n, q <= 10^5`). Line 2: `n` sorted distinct integers. Next `q` lines: `x`.',
    outputFormat: '`q` lines with index or `-1`.',
    constraintsText: '1 <= n, q <= 10^5',
    examples: [{ input: '5 2\n2 5 8 12 20\n8\n9', output: '2\n-1' }],
    hints: [
      'Use `lo = 0, hi = n - 1` and `mid = lo + (hi - lo) / 2`.',
      'If `a[mid] == x` return `mid`; if `a[mid] < x` set `lo = mid + 1`; else `hi = mid - 1`.',
    ],
    logicWalkthrough: [
      'Wrap binary search in a helper function `int findIdx(const vector<int>& a, int x)`.',
      'Answer all `q` queries in `O(q log n)`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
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
    vector<int> a(n);
    for (int& x : a) cin >> x;
    while (q--) {
        int x; cin >> x;
        int lo = 0, hi = n - 1, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == x) { ans = mid; break; }
            if (a[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        cout << ans << "\\n";
    }
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5 2\n2 5 8 12 20\n8\n9\n', expectedOutput: '2\n-1' },
      { id: 't2', name: 'Boundaries', input: '3 2\n10 20 30\n10\n30\n', expectedOutput: '0\n2' },
    ],
  },
  {
    id: 'p-m7-02',
    moduleId: 'm7-binary-search',
    order: 2,
    title: 'First & Last Occurrence',
    difficulty: 'Warmup',
    playlistRef: 'L13: Lower & Upper Bound',
    statement: 'Given a sorted array (which may contain duplicates) of `n` integers and target `x`, print the **first** and **last** 0-based indices of `x` (or `-1 -1` if absent).',
    inputFormat: 'Line 1: `n x` (`1 <= n <= 10^5`). Line 2: `n` sorted integers.',
    outputFormat: 'Print `first last`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '6 5\n1 5 5 5 8 9', output: '1 3' }],
    hints: [
      'To find FIRST occurrence: when `a[mid] == x`, save `ans = mid` AND keep searching LEFT (`hi = mid - 1`)!',
      'To find LAST occurrence: when `a[mid] == x`, save `ans = mid` AND keep searching RIGHT (`lo = mid + 1`)!',
    ],
    logicWalkthrough: [
      'Run two binary searches: one biased left (`firstIdx`) and one biased right (`lastIdx`).',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, x;
    cin >> n >> x;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, x;
    cin >> n >> x;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    int first = -1, last = -1;
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == x) { first = mid; hi = mid - 1; }
        else if (a[mid] < x) lo = mid + 1;
        else hi = mid - 1;
    }
    lo = 0; hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == x) { last = mid; lo = mid + 1; }
        else if (a[mid] < x) lo = mid + 1;
        else hi = mid - 1;
    }
    cout << first << " " << last << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '6 5\n1 5 5 5 8 9\n', expectedOutput: '1 3' },
      { id: 't2', name: 'Missing', input: '4 7\n1 2 3 4\n', expectedOutput: '-1 -1' },
    ],
  },
  {
    id: 'p-m7-03',
    moduleId: 'm7-binary-search',
    order: 3,
    title: 'Count Elements <= X Queries',
    difficulty: 'Warmup',
    playlistRef: 'L13: upper_bound',
    statement: 'Given `n` unsorted integers and `q` queries `X`, for each query print how many numbers in the array are `<= X`.',
    inputFormat: 'Line 1: `n q` (`1 <= n, q <= 10^5`). Line 2: `n` integers. Next `q` lines: `X`.',
    outputFormat: '`q` counts, one per line.',
    constraintsText: '1 <= n, q <= 10^5',
    examples: [{ input: '5 3\n10 3 7 3 15\n3\n8\n2', output: '2\n3\n0' }],
    hints: [
      'Sort the array once first (`O(n log n)`).',
      '`upper_bound(a.begin(), a.end(), X) - a.begin()` directly gives the count of elements `<= X`!',
    ],
    logicWalkthrough: [
      'Sort `a`.',
      'For each query `X`, print `upper_bound(a.begin(), a.end(), X) - a.begin()`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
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
    vector<int> a(n);
    for (int& x : a) cin >> x;
    sort(a.begin(), a.end());
    while (q--) {
        int x; cin >> x;
        cout << (upper_bound(a.begin(), a.end(), x) - a.begin()) << "\\n";
    }
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5 3\n10 3 7 3 15\n3\n8\n2\n', expectedOutput: '2\n3\n0' },
      { id: 't2', name: 'All smaller', input: '3 1\n1 2 3\n100\n', expectedOutput: '3' },
    ],
  },
  {
    id: 'p-m7-04',
    moduleId: 'm7-binary-search',
    order: 4,
    title: 'Peak Index in Mountain Array',
    difficulty: 'Core',
    playlistRef: 'L13: Peak Element in Mountain',
    statement: 'Given an array of `n >= 3` integers that strictly increases up to a single peak and then strictly decreases, find the **0-based index of the peak** in `O(log n)` time.',
    inputFormat: 'Line 1: `n` (`3 <= n <= 10^5`). Line 2: `n` mountain integers.',
    outputFormat: '0-based peak index.',
    constraintsText: '3 <= n <= 10^5',
    examples: [{ input: '5\n1 4 9 6 2', output: '2' }],
    hints: [
      'Compare `a[mid]` and `a[mid + 1]`.',
      'If `a[mid] < a[mid + 1]`, we are on the uphill slope -> peak is strictly RIGHT (`lo = mid + 1`). Otherwise `hi = mid`!',
    ],
    logicWalkthrough: [
      'Loop `while (lo < hi)` with `mid = lo + (hi - lo) / 2`.',
      'If `a[mid] < a[mid + 1]` set `lo = mid + 1`, else `hi = mid`. When `lo == hi`, return `lo`.',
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
    vector<int> a(n);
    for (int& x : a) cin >> x;
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < a[mid + 1]) lo = mid + 1;
        else hi = mid;
    }
    cout << lo << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5\n1 4 9 6 2\n', expectedOutput: '2' },
      { id: 't2', name: 'Left peak', input: '4\n2 10 5 1\n', expectedOutput: '1' },
    ],
  },
  {
    id: 'p-m7-05',
    moduleId: 'm7-binary-search',
    order: 5,
    title: 'Search in Rotated Sorted Array',
    difficulty: 'Core',
    playlistRef: 'L14: Rotated Sorted Search',
    statement: 'A strictly increasing array of `n` distinct integers was rotated at some pivot (e.g., `[4, 5, 6, 1, 2, 3]`). Given target `x`, print its 0-based index or `-1` in `O(log n)`.',
    inputFormat: 'Line 1: `n x` (`1 <= n <= 10^5`). Line 2: `n` integers.',
    outputFormat: 'Index of `x`, or `-1`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '6 2\n4 5 6 1 2 3', output: '4' }],
    hints: [
      'At any `mid`, AT LEAST ONE half (`[lo..mid]` or `[mid..hi]`) is guaranteed completely sorted!',
      'Check if `a[lo] <= a[mid]`: if so, left half is sorted—see if `x` lies in `[a[lo], a[mid]]`; otherwise check the right sorted half `[a[mid], a[hi]]`.',
    ],
    logicWalkthrough: [
      'While `lo <= hi`: if `a[mid] == x` print `mid`.',
      'Check which half is sorted and narrow `lo` or `hi` accordingly.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, x;
    cin >> n >> x;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, x;
    cin >> n >> x;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == x) { cout << mid << "\\n"; return 0; }
        if (a[lo] <= a[mid]) {
            if (a[lo] <= x && x < a[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {
            if (a[mid] < x && x <= a[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    cout << -1 << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '6 2\n4 5 6 1 2 3\n', expectedOutput: '4' },
      { id: 't2', name: 'Absent', input: '5 9\n3 4 5 1 2\n', expectedOutput: '-1' },
    ],
  },
  {
    id: 'p-m7-06',
    moduleId: 'm7-binary-search',
    order: 6,
    title: 'Minimum Task Processing Speed',
    difficulty: 'Core',
    playlistRef: 'L15: Binary Search on Answer',
    statement: 'There are `n` files with sizes `s[0..n-1]`. Each hour you process up to `K` MB from ONE file (cannot split one hour across two files). Find the **minimum integer speed `K`** to finish all files within `H` hours (`H >= n`).',
    inputFormat: 'Line 1: `n H` (`1 <= n <= H <= 10^5`). Line 2: `n` sizes (`1 <= s[i] <= 10^9`).',
    outputFormat: 'Minimum speed `K`.',
    constraintsText: '1 <= n <= H <= 10^5',
    examples: [{ input: '4 8\n3 6 7 11', output: '4' }],
    hints: [
      'For a candidate speed `K`, file `i` takes `ceil(s[i] / K) = (s[i] + K - 1) / K` hours.',
      'Binary search `K` in `[1, max(s)]` — remember `totalHours` can exceed `int`, so use `long long`!',
    ],
    logicWalkthrough: [
      'Write `can(K)`: sum `(s[i] + K - 1) / K` in `long long`, return `hours <= H`.',
      'Binary search smallest `K` in `[1, max(s)]`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n; long long H;
    cin >> n >> H;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long H;
    cin >> n >> H;
    vector<long long> s(n);
    long long hi = 1;
    for (auto& x : s) { cin >> x; hi = max(hi, x); }
    long long lo = 1, ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long hrs = 0;
        for (long long x : s) hrs += (x + mid - 1) / mid;
        if (hrs <= H) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4 8\n3 6 7 11\n', expectedOutput: '4' },
      { id: 't2', name: 'H == n', input: '3 3\n5 10 2\n', expectedOutput: '10' },
    ],
  },
  {
    id: 'p-m7-07',
    moduleId: 'm7-binary-search',
    order: 7,
    title: 'Minimum Ship Capacity in D Days',
    difficulty: 'Core',
    playlistRef: 'L15: Book Allocation / Ship Capacity',
    statement: 'Given `n` ordered packages `w[0..n-1]` and `d` days, load packages in order without exceeding ship capacity `C`. Find the **minimum capacity `C`** to ship all packages in `<= d` days.',
    inputFormat: 'Line 1: `n d` (`1 <= d <= n <= 10^5`). Line 2: `n` weights (`1 <= w[i] <= 10^4`).',
    outputFormat: 'Minimum capacity `C`.',
    constraintsText: '1 <= d <= n <= 10^5',
    examples: [{ input: '5 3\n1 2 3 4 5', output: '6' }],
    hints: [
      'Lower bound `lo` MUST be `max(w[i])` and upper bound `hi = sum(w[i])`.',
      'Inside `can(C)`, greedily pack each day up to `C` and count `days <= d`.',
    ],
    logicWalkthrough: [
      'Do NOT sort `w` because package order is fixed.',
      'Binary search `C` in `[max(w), sum(w)]`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, d;
    cin >> n >> d;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<long long> w(n);
    long long lo = 0, hi = 0;
    for (auto& x : w) { cin >> x; lo = max(lo, x); hi += x; }
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        int days = 1; long long cur = 0;
        for (long long x : w) {
            if (cur + x > mid) { days++; cur = x; }
            else cur += x;
        }
        if (days <= d) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5 3\n1 2 3 4 5\n', expectedOutput: '6' },
      { id: 't2', name: 'd=n', input: '3 3\n7 1 2\n', expectedOutput: '7' },
    ],
  },
  {
    id: 'p-m7-08',
    moduleId: 'm7-binary-search',
    order: 8,
    title: 'Aggressive Stalls Maximum Distance',
    difficulty: 'Mastery',
    playlistRef: 'L15: Aggressive Cows',
    statement: 'Given `n` stall coordinates `x[0..n-1]` and `c` cows (`2 <= c <= n`), place the cows in stalls so the **minimum distance between any two cows** is as LARGE as possible. Print that maximum minimum distance.',
    inputFormat: 'Line 1: `n c` (`2 <= c <= n <= 10^5`). Line 2: `n` coordinates (`0 <= x[i] <= 10^9`).',
    outputFormat: 'Largest possible minimum spacing.',
    constraintsText: '2 <= c <= n <= 10^5',
    examples: [{ input: '5 3\n1 2 8 4 9', output: '3', note: 'Place at 1, 4, 8 -> min gap is 3.' }],
    hints: [
      'Sort stall coordinates first!',
      'To test if distance `D` works: put Cow 1 at `x[0]`, then greedily place the next cow at the first stall with `x[i] - lastPos >= D`. Binary search `D`!',
    ],
    logicWalkthrough: [
      'Sort `x`. Search `D` in `[1, x.back() - x.front()]`.',
      'Whenever `canPlace(D)` places `>= c` cows, save `ans = D` and try LARGER (`lo = mid + 1`)!',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, c;
    cin >> n >> c;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<long long> x(n);
    for (auto& v : x) cin >> v;
    sort(x.begin(), x.end());
    long long lo = 1, hi = x.back() - x.front(), ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        int placed = 1;
        long long last = x[0];
        for (int i = 1; i < n; i++) {
            if (x[i] - last >= mid) { placed++; last = x[i]; }
        }
        if (placed >= c) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5 3\n1 2 8 4 9\n', expectedOutput: '3' },
      { id: 't2', name: '2 cows', input: '4 2\n10 2 5 20\n', expectedOutput: '18' },
    ],
  },
  {
    id: 'p-m7-09',
    moduleId: 'm7-binary-search',
    order: 9,
    title: 'Cut Ribbons to K Equal Pieces',
    difficulty: 'Mastery',
    playlistRef: 'L15: Maximize Length Binary Search',
    statement: 'You have `n` ribbons of lengths `a[0..n-1]`. You want to cut **at least `k` equal-length integer pieces** of length `L` (leftover scraps are discarded). Find the **maximum** possible `L` (or `0` if even `L = 1` cannot yield `k` pieces).',
    inputFormat: 'Line 1: `n k` (`1 <= n <= 10^5`, `1 <= k <= 10^9`). Line 2: `n` ribbon lengths (`1 <= a[i] <= 10^9`).',
    outputFormat: 'Maximum integer length `L`, or `0`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '3 5\n9 7 5', output: '3', note: '9/3 + 7/3 + 5/3 = 3+2+1 = 6 >= 5.' }],
    hints: [
      'For candidate `L`, how many pieces do you get? `sum(a[i] / L)`!',
      'Binary search `L` in `[1, max(a)]`. Keep `ans = 0` initially so impossible cases print `0`!',
    ],
    logicWalkthrough: [
      'Sum `a[i] / mid` in `long long`.',
      'If `pieces >= k`, save `ans = mid` and search right (`lo = mid + 1`).',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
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
    vector<long long> a(n);
    long long hi = 0;
    for (auto& x : a) { cin >> x; hi = max(hi, x); }
    long long lo = 1, ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long pcs = 0;
        for (long long x : a) pcs += x / mid;
        if (pcs >= k) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3 5\n9 7 5\n', expectedOutput: '3' },
      { id: 't2', name: 'Impossible', input: '2 100\n5 5\n', expectedOutput: '0' },
    ],
  },
  {
    id: 'p-m7-10',
    moduleId: 'm7-binary-search',
    order: 10,
    title: 'K-th Missing Positive Integer',
    difficulty: 'Mastery',
    playlistRef: 'L13: Binary Search on Gaps',
    statement: 'Given a strictly increasing array of `n` positive integers `a[0..n-1]` and an integer `k`, find the **k-th missing positive integer** in `O(log n)` time.',
    inputFormat: 'Line 1: `n k` (`1 <= n <= 10^5`, `1 <= k <= 10^9`). Line 2: `n` strictly increasing positive integers (`1 <= a[i] <= 10^9`).',
    outputFormat: 'Single integer: the k-th missing positive integer.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5 5\n2 3 4 7 11', output: '9', note: 'Missing: 1, 5, 6, 8, 9, ... -> 5th is 9.' }],
    hints: [
      'Before index `i`, there are `i + 1` numbers present from `1..a[i]`, so how many positive integers are MISSING before `a[i]`? Exactly `a[i] - (i + 1)`!',
      'Binary search the first index `lo` where `a[lo] - (lo + 1) >= k`. Then the answer is `lo + k`!',
    ],
    logicWalkthrough: [
      'Check `missing(i) = a[i] - (i + 1)`.',
      'Find smallest `lo` with `missing(lo) >= k` (defaults to `n` if all `< k`), then output `lo + k`.',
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
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    int lo = 0, hi = n - 1, pos = n;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] - (mid + 1) >= k) { pos = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    cout << pos + k << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5 5\n2 3 4 7 11\n', expectedOutput: '9' },
      { id: 't2', name: 'Before first', input: '3 1\n5 6 7\n', expectedOutput: '1' },
      { id: 't3', name: 'After last', input: '2 3\n1 2\n', expectedOutput: '5', hidden: true },
    ],
  },

  // ==================== MODULE 8: RECURSION & BACKTRACKING (10 problems) ====================
  {
    id: 'p-m8-01',
    moduleId: 'm8-recursion-backtracking',
    order: 1,
    title: 'Recursive Digit Sum',
    difficulty: 'Warmup',
    playlistRef: 'L31: Base Case & Progress',
    statement: 'Write a **recursive** function `digitSum(long long n)` that returns the sum of decimal digits of `n` without any `for`/`while` loop.',
    inputFormat: 'One non-negative integer `n` (`0 <= n <= 10^18`).',
    outputFormat: 'Sum of digits.',
    constraintsText: '0 <= n <= 10^18',
    examples: [{ input: '5091', output: '15' }],
    hints: [
      'Base case: `if (n == 0) return 0;`.',
      'Recursive step: `return (n % 10) + digitSum(n / 10);`.',
    ],
    logicWalkthrough: [
      'Peel `(n % 10)` and delegate the rest `(n / 10)` recursively.',
    ],
    starterCode: `#include <iostream>
using namespace std;

long long digitSum(long long n) {
    // Base case + recursive call
    return 0;
}

int main() {
    long long n;
    cin >> n;
    cout << digitSum(n) << "\\n";
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

long long digitSum(long long n) {
    if (n == 0) return 0;
    return (n % 10) + digitSum(n / 10);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    cin >> n;
    cout << digitSum(n) << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '5091', input: '5091\n', expectedOutput: '15' },
      { id: 't2', name: '0', input: '0\n', expectedOutput: '0' },
    ],
  },
  {
    id: 'p-m8-02',
    moduleId: 'm8-recursion-backtracking',
    order: 2,
    title: 'Check Sorted Array Recursively',
    difficulty: 'Warmup',
    playlistRef: 'L33: Recursion on Arrays',
    statement: 'Given `n` integers, write a recursive check to determine if the array is non-decreasing (`a[0] <= a[1] <= ... <= a[n-1]`). Print `YES` or `NO`.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Line 2: `n` integers.',
    outputFormat: '`YES` or `NO`.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '5\n1 3 3 7 9', output: 'YES' }],
    hints: [
      'Base case: if `idx >= n - 1`, there are `<= 1` elements left, so `return true;`!',
      'Otherwise check `a[idx] <= a[idx + 1] && isSorted(idx + 1)`.',
    ],
    logicWalkthrough: [
      'Return `false` immediately if `a[idx] > a[idx + 1]`.',
      'Otherwise recurse on `idx + 1`.',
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

bool isSorted(const vector<int>& a, int i) {
    if (i >= (int)a.size() - 1) return true;
    if (a[i] > a[i + 1]) return false;
    return isSorted(a, i + 1);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << (isSorted(a, 0) ? "YES" : "NO") << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sorted', input: '5\n1 3 3 7 9\n', expectedOutput: 'YES' },
      { id: 't2', name: 'Unsorted', input: '4\n1 5 3 8\n', expectedOutput: 'NO' },
    ],
  },
  {
    id: 'p-m8-03',
    moduleId: 'm8-recursion-backtracking',
    order: 3,
    title: 'Climb Stairs (1 or 2 Steps)',
    difficulty: 'Warmup',
    playlistRef: 'L32: Branching Recursion',
    statement: 'You are climbing `n` stairs (`1 <= n <= 30`). Each step you can climb `1` or `2` stairs. Print the number of distinct ways to reach the top.',
    inputFormat: 'One integer `n` (`1 <= n <= 30`).',
    outputFormat: 'Number of distinct ways.',
    constraintsText: '1 <= n <= 30',
    examples: [{ input: '4', output: '5', note: '1111, 112, 121, 211, 22.' }],
    hints: [
      'Ways to reach `n` = `ways(n - 1) + ways(n - 2)`!',
      'Base cases: `ways(0) = 1`, `ways(1) = 1`. (With `n <= 30`, memoizing `memo[n]` keeps it instant!).',
    ],
    logicWalkthrough: [
      'Base: `n <= 1` returns `1`.',
      'Store `memo[n] = ways(n - 1) + ways(n - 2)` so `n = 30` runs in microseconds!',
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

long long memo[35];
long long ways(int n) {
    if (n <= 1) return 1;
    if (memo[n]) return memo[n];
    return memo[n] = ways(n - 1) + ways(n - 2);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    cout << ways(n) << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'n=4', input: '4\n', expectedOutput: '5' },
      { id: 't2', name: 'n=30', input: '30\n', expectedOutput: '1346269' },
    ],
  },
  {
    id: 'p-m8-04',
    moduleId: 'm8-recursion-backtracking',
    order: 4,
    title: 'Count Non-Empty Subsets Hitting Sum S',
    difficulty: 'Core',
    playlistRef: 'L37: Pick/Skip Subsets',
    statement: 'Given `n` (`1 <= n <= 20`) integers and target `S`, print how many **non-empty** subsets have a sum equal to `S`.',
    inputFormat: 'Line 1: `n S` (`1 <= n <= 20`). Line 2: `n` integers (`|a[i]| <= 10^9`).',
    outputFormat: 'Count of non-empty subsets summing to `S`.',
    constraintsText: '1 <= n <= 20',
    examples: [{ input: '4 5\n1 2 3 4', output: '2', note: '{1,4} and {2,3}.' }],
    hints: [
      'Pass `bool picked` into `countSub(i, sum, picked)`.',
      'At `i == n`, return `(picked && sum == S) ? 1 : 0`.',
    ],
    logicWalkthrough: [
      'Sum both branches: `countSub(i+1, sum+a[i], true) + countSub(i+1, sum, picked)`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n; long long S;
    cin >> n >> S;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int n; long long S;
vector<long long> a;

int dfs(int i, long long sum, bool picked) {
    if (i == n) return (picked && sum == S) ? 1 : 0;
    return dfs(i + 1, sum + a[i], true) + dfs(i + 1, sum, picked);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n >> S;
    a.resize(n);
    for (auto& x : a) cin >> x;
    cout << dfs(0, 0, false) << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4 5\n1 2 3 4\n', expectedOutput: '2' },
      { id: 't2', name: 'S=0 non-empty', input: '3 0\n-1 1 0\n', expectedOutput: '3' },
    ],
  },
  {
    id: 'p-m8-05',
    moduleId: 'm8-recursion-backtracking',
    order: 5,
    title: 'Binary Strings Without Adjacent 1s',
    difficulty: 'Core',
    playlistRef: 'Constrained Backtracking',
    statement: 'Given `n` (`1 <= n <= 15`), print all binary strings of length `n` that have **no two consecutive `1`s**, in lexicographical (sorted) order, one per line.',
    inputFormat: 'One integer `n` (`1 <= n <= 15`).',
    outputFormat: 'All valid binary strings sorted.',
    constraintsText: '1 <= n <= 15',
    examples: [{ input: '3', output: '000\n001\n010\n100\n101' }],
    hints: [
      'Pass `(string cur, char last)` into recursion.',
      'Always try appending `\'0\'` FIRST (so output stays sorted!); only append `\'1\'` if `last != \'1\'`!',
    ],
    logicWalkthrough: [
      'Base case: `if (cur.size() == n) { cout << cur << "\\n"; return; }`.',
      'Recurse with `cur + \'0\'`, then if `last != \'1\'` recurse with `cur + \'1\'`.',
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int n;
void gen(string& cur, char last) {
    if ((int)cur.size() == n) { cout << cur << "\\n"; return; }
    cur.push_back('0');
    gen(cur, '0');
    cur.pop_back();
    if (last != '1') {
        cur.push_back('1');
        gen(cur, '1');
        cur.pop_back();
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    string cur;
    gen(cur, '0');
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'n=3', input: '3\n', expectedOutput: '000\n001\n010\n100\n101' },
      { id: 't2', name: 'n=1', input: '1\n', expectedOutput: '0\n1' },
    ],
  },
  {
    id: 'p-m8-06',
    moduleId: 'm8-recursion-backtracking',
    order: 6,
    title: 'Blocked Grid Path Counter',
    difficulty: 'Core',
    playlistRef: 'L39: Grid Recursion',
    statement: 'An `R × C` grid (`1 <= R, C <= 10`) has open cells `.` and walls `#`. Starting at `(0, 0)`, you can only move **right** or **down**. Count total paths to `(R-1, C-1)`.',
    inputFormat: 'Line 1: `R C`. Next `R` lines: string of `.` and `#`.',
    outputFormat: 'Total valid paths.',
    constraintsText: '1 <= R, C <= 10',
    examples: [{ input: '3 3\n...\n.#.\n...', output: '2' }],
    hints: [
      'If out of bounds (`r >= R || c >= C`) or `grid[r][c] == \'#\'`, return `0`.',
      'If `(r == R - 1 && c == C - 1)`, return `1`! Otherwise `paths(r + 1, c) + paths(r, c + 1)`.',
    ],
    logicWalkthrough: [
      'Check wall/bounds BEFORE checking destination (in case start or end is `#`!).',
      'Sum right + down recursive calls.',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    int R, C;
    cin >> R >> C;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int R, C;
vector<string> g;

int paths(int r, int c) {
    if (r >= R || c >= C || g[r][c] == '#') return 0;
    if (r == R - 1 && c == C - 1) return 1;
    return paths(r + 1, c) + paths(r, c + 1);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> R >> C;
    g.resize(R);
    for (auto& row : g) cin >> row;
    cout << paths(0, 0) << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '3x3', input: '3 3\n...\n.#.\n...\n', expectedOutput: '2' },
      { id: 't2', name: 'Blocked end', input: '2 2\n..\n.#\n', expectedOutput: '0' },
    ],
  },
  {
    id: 'p-m8-07',
    moduleId: 'm8-recursion-backtracking',
    order: 7,
    title: 'Generate All Permutations Sorted',
    difficulty: 'Core',
    playlistRef: 'L39: Permutations Backtracking',
    statement: 'Given `n` (`1 <= n <= 6`), print all permutations of `1, 2, ..., n` in lexicographical order, one per line (space-separated).',
    inputFormat: 'One integer `n` (`1 <= n <= 6`).',
    outputFormat: '`n!` lines of permutations.',
    constraintsText: '1 <= n <= 6',
    examples: [{ input: '2', output: '1 2\n2 1' }],
    hints: [
      'Maintain `vector<bool> used(n + 1, false)` and `vector<int> cur`.',
      'Loop `v = 1..n`: if `!used[v]`, set `used[v] = true`, push `v`, recurse, then pop `v` and set `used[v] = false` (backtrack!).',
    ],
    logicWalkthrough: [
      'Trying `1..n` in order with `used[]` naturally generates permutations in sorted order!',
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

int n;
vector<int> cur;
vector<bool> used;

void perm() {
    if ((int)cur.size() == n) {
        for (int i = 0; i < n; i++) {
            if (i > 0) cout << ' ';
            cout << cur[i];
        }
        cout << "\\n";
        return;
    }
    for (int v = 1; v <= n; v++) {
        if (!used[v]) {
            used[v] = true;
            cur.push_back(v);
            perm();
            cur.pop_back();
            used[v] = false;
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    used.assign(n + 1, false);
    perm();
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'n=2', input: '2\n', expectedOutput: '1 2\n2 1' },
      { id: 't2', name: 'n=3', input: '3\n', expectedOutput: '1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1' },
    ],
  },
  {
    id: 'p-m8-08',
    moduleId: 'm8-recursion-backtracking',
    order: 8,
    title: 'Balanced Parentheses Generator',
    difficulty: 'Core',
    playlistRef: 'Backtracking: Open/Close Invariant',
    statement: 'Given `n` (`1 <= n <= 5`), print all valid strings of `n` pairs of `(` and `)` in lexicographical order (`(` comes before `)`).',
    inputFormat: 'One integer `n` (`1 <= n <= 5`).',
    outputFormat: 'All valid bracket strings, one per line.',
    constraintsText: '1 <= n <= 5',
    examples: [{ input: '2', output: '(())\n()()' }],
    hints: [
      'Track `open` count and `close` count.',
      'You can add `(` whenever `open < n`; you can add `)` ONLY when `close < open`!',
    ],
    logicWalkthrough: [
      'Try adding `(` before `)` so results print in sorted order.',
      'Print when `open == n && close == n`.',
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int n;
void gen(string& s, int open, int close) {
    if (open == n && close == n) { cout << s << "\\n"; return; }
    if (open < n) {
        s.push_back('(');
        gen(s, open + 1, close);
        s.pop_back();
    }
    if (close < open) {
        s.push_back(')');
        gen(s, open, close + 1);
        s.pop_back();
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    string s;
    gen(s, 0, 0);
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'n=2', input: '2\n', expectedOutput: '(())\n()()' },
      { id: 't2', name: 'n=3', input: '3\n', expectedOutput: '((()))\n(()())\n(())()\n()(())\n()()()' },
    ],
  },
  {
    id: 'p-m8-09',
    moduleId: 'm8-recursion-backtracking',
    order: 9,
    title: 'Rat in a Maze (4-Way Path Count)',
    difficulty: 'Mastery',
    playlistRef: 'L82: Rat in a Maze',
    statement: 'Given an `n × n` grid (`1 <= n <= 5`) of `1` (open) and `0` (blocked), count all simple paths (no cell visited twice) from `(0, 0)` to `(n-1, n-1)` moving Up, Down, Left, or Right.',
    inputFormat: 'Line 1: `n`. Next `n` lines: `n` integers (`0` or `1`).',
    outputFormat: 'Total simple paths.',
    constraintsText: '1 <= n <= 5',
    examples: [{ input: '3\n1 1 0\n1 1 1\n0 1 1', output: '4' }],
    hints: [
      'Mark `vis[r][c] = true` on entering a cell, explore all 4 directions, then set `vis[r][c] = false` when leaving (backtracking!).',
    ],
    logicWalkthrough: [
      'Check if `(0,0)` or `(n-1,n-1)` is `0` -> `0`.',
      'Explore `(r±1, c)` and `(r, c±1)` while unmarking `vis[r][c]` on return.',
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

int n, ans = 0;
int g[6][6];
bool vis[6][6];

void dfs(int r, int c) {
    if (r < 0 || c < 0 || r >= n || c >= n || g[r][c] == 0 || vis[r][c]) return;
    if (r == n - 1 && c == n - 1) { ans++; return; }
    vis[r][c] = true;
    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
    vis[r][c] = false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    for (int r = 0; r < n; r++) for (int c = 0; c < n; c++) cin >> g[r][c];
    dfs(0, 0);
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '3x3', input: '3\n1 1 0\n1 1 1\n0 1 1\n', expectedOutput: '4' },
      { id: 't2', name: 'Blocked start', input: '2\n0 1\n1 1\n', expectedOutput: '0' },
    ],
  },
  {
    id: 'p-m8-10',
    moduleId: 'm8-recursion-backtracking',
    order: 10,
    title: 'N-Queens Arrangement Counter',
    difficulty: 'Mastery',
    playlistRef: 'L83: N-Queens Problem',
    statement: 'Given `n` (`1 <= n <= 10`), count how many ways you can place `n` chess queens on an `n × n` board so no two queens attack each other (same row, column, or diagonal).',
    inputFormat: 'One integer `n` (`1 <= n <= 10`).',
    outputFormat: 'Total valid board configurations.',
    constraintsText: '1 <= n <= 10',
    examples: [{ input: '4', output: '2' }],
    hints: [
      'Place one queen per row (`r = 0..n-1`).',
      'Track three boolean arrays for `O(1)` safety checks: `col[c]`, `diag1[r + c]`, and `diag2[r - c + n]`!',
    ],
    logicWalkthrough: [
      'Recurse row by row trying each column `c = 0..n-1`.',
      'Check `col[c]`, `diag1[r + c]`, `diag2[r - c + n]`, mark them, recurse `r + 1`, then unmark.',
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

int n, ans = 0;
bool col[15], d1[30], d2[30];

void solve(int r) {
    if (r == n) { ans++; return; }
    for (int c = 0; c < n; c++) {
        if (!col[c] && !d1[r + c] && !d2[r - c + n]) {
            col[c] = d1[r + c] = d2[r - c + n] = true;
            solve(r + 1);
            col[c] = d1[r + c] = d2[r - c + n] = false;
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    solve(0);
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'n=4', input: '4\n', expectedOutput: '2' },
      { id: 't2', name: 'n=1', input: '1\n', expectedOutput: '1' },
      { id: 't3', name: 'n=8', input: '8\n', expectedOutput: '92', hidden: true },
    ],
  },
];
