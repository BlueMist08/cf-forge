import { PracticeProblem } from '../types';

export const PRACTICE_M9_M12: PracticeProblem[] = [
  // ==================== MODULE 9: STACKS, QUEUES, HEAPS & HASHMAPS (10 problems) ====================
  {
    id: 'p-m9-01',
    moduleId: 'm9-stacks-heaps',
    order: 1,
    title: 'Balanced Brackets Validator',
    difficulty: 'Warmup',
    playlistRef: 'L55: Valid Parentheses',
    statement: 'Given a string `s` consisting only of `(`, `)`, `[`, `]`, `{`, `}`, print `YES` if all brackets close in the right nested order, else `NO`.',
    inputFormat: 'String `s` (`1 <= |s| <= 10^5`).',
    outputFormat: '`YES` or `NO`.',
    constraintsText: '1 <= |s| <= 10^5',
    examples: [{ input: '({[]})', output: 'YES' }, { input: '([)]', output: 'NO' }],
    hints: [
      'Push opening brackets onto `stack<char>`.',
      'On a closing bracket, check `!st.empty()` BEFORE `st.top()`, and check `st.empty()` at the end!',
    ],
    logicWalkthrough: [
      'Push `(`, `[`, `{`. Pop and match on `)`, `]`, `}`.',
      'Return `YES` iff no mismatch occurred and `st.empty()` is true at the end.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') st.push(c);
        else {
            if (st.empty()) { cout << "NO\\n"; return 0; }
            char t = st.top(); st.pop();
            if ((c == ')' && t != '(') || (c == ']' && t != '[') || (c == '}' && t != '{')) {
                cout << "NO\\n";
                return 0;
            }
        }
    }
    cout << (st.empty() ? "YES" : "NO") << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Valid', input: '({[]})\n', expectedOutput: 'YES' },
      { id: 't2', name: 'Crossed', input: '([)]\n', expectedOutput: 'NO' },
      { id: 't3', name: 'Unclosed', input: '(((\n', expectedOutput: 'NO', hidden: true },
    ],
  },
  {
    id: 'p-m9-02',
    moduleId: 'm9-stacks-heaps',
    order: 2,
    title: 'Remove Adjacent Duplicate Letters',
    difficulty: 'Warmup',
    playlistRef: 'L55: Stack Cancellation',
    statement: 'Repeatedly remove adjacent identical characters from lowercase string `s` until no adjacent duplicates remain. Print the final string (or `EMPTY` if nothing remains).',
    inputFormat: 'Lowercase string `s` (`1 <= |s| <= 10^5`).',
    outputFormat: 'Reduced string, or `EMPTY`.',
    constraintsText: '1 <= |s| <= 10^5',
    examples: [{ input: 'abbaca', output: 'ca', note: 'bb cancels -> aaca -> aa cancels -> ca.' }],
    hints: [
      'Use a `string st;` as a stack! If `!st.empty() && st.back() == c`, do `st.pop_back()`; else `st.push_back(c)`.',
    ],
    logicWalkthrough: [
      'A `std::string` already supports `.back()`, `.push_back()`, and `.pop_back()` in `O(1)`—no reversal needed at the end!',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    string s, st;
    cin >> s;
    for (char c : s) {
        if (!st.empty() && st.back() == c) st.pop_back();
        else st.push_back(c);
    }
    cout << (st.empty() ? "EMPTY" : st) << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'abbaca', input: 'abbaca\n', expectedOutput: 'ca' },
      { id: 't2', name: 'abba', input: 'abba\n', expectedOutput: 'EMPTY' },
    ],
  },
  {
    id: 'p-m9-03',
    moduleId: 'm9-stacks-heaps',
    order: 3,
    title: 'Next Greater Element to the Right',
    difficulty: 'Core',
    playlistRef: 'L56: Monotonic Stack',
    statement: 'For every element `a[i]` in an array of `n` integers, print the first element strictly to its right (`j > i`) that is strictly greater (`a[j] > a[i]`), or `-1` if none exists.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers.',
    outputFormat: '`n` space-separated answers.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '4\n4 5 2 25', output: '5 25 25 -1' }],
    hints: [
      'Traverse from RIGHT to LEFT keeping a decreasing stack of candidate values!',
      'At index `i`: `while (!st.empty() && st.top() <= a[i]) st.pop();`. Then `ans[i] = st.empty() ? -1 : st.top();`, and push `a[i]`.',
    ],
    logicWalkthrough: [
      'Every element is pushed once and popped at most once -> `O(N)`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<int> a(n), ans(n, -1);
    for (int& x : a) cin >> x;
    stack<int> st;
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && st.top() <= a[i]) st.pop();
        ans[i] = st.empty() ? -1 : st.top();
        st.push(a[i]);
    }
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << ans[i];
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4\n4 5 2 25\n', expectedOutput: '5 25 25 -1' },
      { id: 't2', name: 'Decreasing', input: '3\n9 5 1\n', expectedOutput: '-1 -1 -1' },
    ],
  },
  {
    id: 'p-m9-04',
    moduleId: 'm9-stacks-heaps',
    order: 4,
    title: 'Evaluate Postfix (RPN) Expression',
    difficulty: 'Core',
    playlistRef: 'L55: Stack Expression Eval',
    statement: 'Given `n` space-separated tokens forming a valid Reverse Polish Notation expression (integers and `+`, `-`, `*`), evaluate and print the integer result.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Line 2: `n` tokens.',
    outputFormat: 'Final integer value.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '5\n2 3 + 4 *', output: '20', note: '(2 + 3) * 4 = 20.' }],
    hints: [
      'When you see an operator (`+`, `-`, `*`), pop `b = st.top(); st.pop();` then `a = st.top(); st.pop();` — notice `b` is the RIGHT operand (`a - b`, not `b - a`)!',
      'Otherwise convert the token string to number using `stoll(tok)` and push it.',
    ],
    logicWalkthrough: [
      'Use `stack<long long> st`.',
      'Pop two operands for operators (`a op b`), push numbers via `stoll`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    stack<long long> st;
    for (int i = 0; i < n; i++) {
        string tok; cin >> tok;
        if (tok == "+" || tok == "-" || tok == "*") {
            long long b = st.top(); st.pop();
            long long a = st.top(); st.pop();
            if (tok == "+") st.push(a + b);
            else if (tok == "-") st.push(a - b);
            else st.push(a * b);
        } else {
            st.push(stoll(tok));
        }
    }
    cout << st.top() << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5\n2 3 + 4 *\n', expectedOutput: '20' },
      { id: 't2', name: 'Subtraction order', input: '3\n10 3 -\n', expectedOutput: '7' },
    ],
  },
  {
    id: 'p-m9-05',
    moduleId: 'm9-stacks-heaps',
    order: 5,
    title: 'Largest Rectangle in Histogram',
    difficulty: 'Mastery',
    playlistRef: 'L56: Largest Rectangular Area',
    statement: 'Given `n` bar heights `h[0..n-1]` (each width `1`), find the area of the largest rectangle fitting inside the histogram.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` non-negative integers (`0 <= h[i] <= 10^9`).',
    outputFormat: 'Maximum rectangular area.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '6\n2 1 5 6 2 3', output: '10', note: 'Height 5 across bars 2..3 (width 2) -> 10.' }],
    hints: [
      'Append a dummy `0` height at the end to flush all bars out of the stack!',
      'Keep an increasing stack of indices. Whenever `curH < h[st.top()]`, pop `idx`, height is `h[idx]`, width is `st.empty() ? i : i - st.top() - 1`!',
    ],
    logicWalkthrough: [
      'Maintain increasing stack of indices `0..n` (with `h[n] = 0`).',
      'Compute `1LL * height * width` on every pop.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<long long> h(n + 1, 0);
    for (int i = 0; i < n; i++) cin >> h[i];
    stack<int> st;
    long long best = 0;
    for (int i = 0; i <= n; i++) {
        while (!st.empty() && h[i] < h[st.top()]) {
            long long ht = h[st.top()]; st.pop();
            long long w = st.empty() ? i : i - st.top() - 1;
            best = max(best, ht * w);
        }
        st.push(i);
    }
    cout << best << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '6\n2 1 5 6 2 3\n', expectedOutput: '10' },
      { id: 't2', name: 'Single', input: '1\n100\n', expectedOutput: '100' },
    ],
  },
  {
    id: 'p-m9-06',
    moduleId: 'm9-stacks-heaps',
    order: 6,
    title: 'Sliding Window Maximum (Deque)',
    difficulty: 'Core',
    playlistRef: 'L61: Deque Sliding Window Max',
    statement: 'Given `n` integers and window size `k` (`1 <= k <= n`), print the maximum of every contiguous window of size `k` (`n - k + 1` integers) in `O(n)` time.',
    inputFormat: 'Line 1: `n k` (`1 <= k <= n <= 10^5`). Line 2: `n` integers.',
    outputFormat: '`n - k + 1` maximums space-separated.',
    constraintsText: '1 <= k <= n <= 10^5',
    examples: [{ input: '6 3\n1 3 -1 -3 5 3', output: '3 3 5 5' }],
    hints: [
      'Use `deque<int> dq` storing INDICES in decreasing value order.',
      'Before pushing `i`: pop front if `dq.front() <= i - k`, and pop back while `a[dq.back()] <= a[i]`. The window max is `a[dq.front()]`!',
    ],
    logicWalkthrough: [
      'Maintain monotonic decreasing `deque<int> dq`.',
      'Print `a[dq.front()]` for every `i >= k - 1`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<int> a(n);
    for (int& x : a) cin >> x;
    deque<int> dq;
    for (int i = 0; i < n; i++) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) {
            if (i > k - 1) cout << ' ';
            cout << a[dq.front()];
        }
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '6 3\n1 3 -1 -3 5 3\n', expectedOutput: '3 3 5 5' },
      { id: 't2', name: 'k=1', input: '3 1\n4 2 9\n', expectedOutput: '4 2 9' },
    ],
  },
  {
    id: 'p-m9-07',
    moduleId: 'm9-stacks-heaps',
    order: 7,
    title: 'Minimum Cost to Connect Ropes',
    difficulty: 'Core',
    playlistRef: 'L76 & L145: Min-Heap Merge Cost',
    statement: 'You have `n` ropes with lengths `a[0..n-1]`. Connecting two ropes of lengths `x` and `y` costs `x + y` and produces one rope of length `x + y`. Find the **minimum total cost** to connect all ropes into one.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` positive integers (`1 <= a[i] <= 10^9`).',
    outputFormat: 'Minimum total cost.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '4\n4 3 2 6', output: '29', note: '2+3=5 (5), 4+5=9 (14), 6+9=15 (29).' }],
    hints: [
      'Always merge the **two shortest** ropes currently available!',
      'Use a min-heap `priority_queue<long long, vector<long long>, greater<long long>> pq` and loop `while (pq.size() > 1)`.',
    ],
    logicWalkthrough: [
      'Push all `n` lengths into min-heap.',
      'Pop `x` and `y`, add `x + y` to `cost`, push `x + y` back until `pq.size() == 1`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    priority_queue<long long, vector<long long>, greater<long long>> pq;
    for (int i = 0; i < n; i++) { long long x; cin >> x; pq.push(x); }
    long long cost = 0;
    while (pq.size() > 1) {
        long long x = pq.top(); pq.pop();
        long long y = pq.top(); pq.pop();
        cost += x + y;
        pq.push(x + y);
    }
    cout << cost << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4\n4 3 2 6\n', expectedOutput: '29' },
      { id: 't2', name: 'Single rope', input: '1\n10\n', expectedOutput: '0' },
    ],
  },
  {
    id: 'p-m9-08',
    moduleId: 'm9-stacks-heaps',
    order: 8,
    title: 'First Non-Repeating Character in Stream',
    difficulty: 'Core',
    playlistRef: 'L61: Queue + Frequency',
    statement: 'Given a lowercase string `s`, print the **first** character in `s` that appears **exactly once** across the entire string, or `-1` if every character repeats.',
    inputFormat: 'Lowercase string `s` (`1 <= |s| <= 10^5`).',
    outputFormat: 'Single character, or `-1`.',
    constraintsText: '1 <= |s| <= 10^5',
    examples: [{ input: 'swiss', output: 'w' }],
    hints: [
      'Count all 26 frequencies `cnt[c - \'a\']++` in Pass 1.',
      'In Pass 2, return the first `c` in `s` with `cnt[c - \'a\'] == 1`!',
    ],
    logicWalkthrough: [
      'Two linear passes (`O(|s|)`) using `int cnt[26] = {};`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    int cnt[26] = {};
    for (char c : s) cnt[c - 'a']++;
    for (char c : s) {
        if (cnt[c - 'a'] == 1) { cout << c << "\\n"; return 0; }
    }
    cout << -1 << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'swiss', input: 'swiss\n', expectedOutput: 'w' },
      { id: 't2', name: 'aabb', input: 'aabb\n', expectedOutput: '-1' },
    ],
  },
  {
    id: 'p-m9-09',
    moduleId: 'm9-stacks-heaps',
    order: 9,
    title: 'Count Subarrays With Sum K (With Negatives)',
    difficulty: 'Mastery',
    playlistRef: 'L78: Prefix Sum + Map',
    statement: 'Given `n` integers (which **can be negative or zero**) and target `K`, count how many contiguous subarrays `[l..r]` sum to `K`.',
    inputFormat: 'Line 1: `n K` (`1 <= n <= 10^5`, `|K| <= 10^9`). Line 2: `n` integers (`|a[i]| <= 10^9`).',
    outputFormat: 'Count of subarrays summing to `K`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '4 3\n1 2 -1 2', output: '3', note: '[1,2], [2,-1,2], [1,2,-1,2]? Wait: 1+2=3, 2-1+2=3 -> 2 subarrays!' }],
    hints: [
      'Because numbers can be negative, Two Pointers FAILS! Instead, a subarray `[l..r]` sums to `K` iff `pref[r] - pref[l - 1] == K` -> `pref[l - 1] == pref[r] - K`!',
      'Store `map<long long, long long> seenPref;` initialized with `seenPref[0] = 1;` BEFORE the loop!',
    ],
    logicWalkthrough: [
      'Maintain running `pref += x` and `ans += seenPref[pref - K]` (using `.find()` so we don\'t insert empty keys), then `seenPref[pref]++`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    map<long long, long long> mp;
    mp[0] = 1;
    long long pref = 0, ans = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        pref += x;
        auto it = mp.find(pref - K);
        if (it != mp.end()) ans += it->second;
        mp[pref]++;
    }
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4 3\n1 2 -1 2\n', expectedOutput: '2' },
      { id: 't2', name: 'Zero sum', input: '3 0\n0 0 0\n', expectedOutput: '6' },
    ],
  },
  {
    id: 'p-m9-10',
    moduleId: 'm9-stacks-heaps',
    order: 10,
    title: 'Running Lower-Median Stream',
    difficulty: 'Mastery',
    playlistRef: 'L77: Two-Heap Median in Stream',
    statement: 'Given `n` integers arriving one by one, after each `i`-th insertion (`1..n`), print the **lower median** (`ceil(i / 2)`-th smallest element so far) using two heaps.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers.',
    outputFormat: '`n` space-separated medians.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5\n5 15 1 3 8', output: '5 5 5 3 5' }],
    hints: [
      'Keep smaller half in a MAX-heap `lo` and larger half in a MIN-heap `hi`, maintaining `lo.size() == hi.size()` or `lo.size() == hi.size() + 1`!',
      'Push to `lo`, move `lo.top()` to `hi`, and if `hi.size() > lo.size()` move `hi.top()` back to `lo`. Then `lo.top()` is ALWAYS the lower median!',
    ],
    logicWalkthrough: [
      'Push `x` -> `lo`, pop `lo.top()` -> `hi`, rebalance if `hi.size() > lo.size()`.',
      'Print `lo.top()` after each number.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    priority_queue<int> lo;
    priority_queue<int, vector<int>, greater<int>> hi;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        lo.push(x);
        hi.push(lo.top()); lo.pop();
        if (hi.size() > lo.size()) { lo.push(hi.top()); hi.pop(); }
        if (i > 0) cout << ' ';
        cout << lo.top();
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5\n5 15 1 3 8\n', expectedOutput: '5 5 5 3 5' },
      { id: 't2', name: 'Sorted', input: '4\n1 2 3 4\n', expectedOutput: '1 1 2 2' },
    ],
  },

  // ==================== MODULE 10: TREES, BST & TRIES (10 problems) ====================
  {
    id: 'p-m10-01',
    moduleId: 'm10-trees-tries',
    order: 1,
    title: 'Count Leaf Nodes in Rooted Tree',
    difficulty: 'Warmup',
    playlistRef: 'L62: Tree Leaf Nodes',
    statement: 'Given a tree with `n` vertices (`1..n`) rooted at `1`, count how many vertices are **leaves** (have no children; if `n == 1`, vertex `1` itself is a leaf).',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Next `n - 1` lines: undirected edge `u v`.',
    outputFormat: 'Number of leaf nodes.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5\n1 2\n1 3\n3 4\n3 5', output: '3', note: 'Nodes 2, 4, 5 are leaves.' }],
    hints: [
      'A node `u != 1` is a leaf iff its degree `adj[u].size() == 1`!',
      'Handle `n == 1` separately (`1`), or run DFS checking if `u` had `0` children.',
    ],
    logicWalkthrough: [
      'For `n == 1` print `1`. Otherwise count `u = 2..n` where `adj[u].size() == 1`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    if (n == 1) { cout << 1 << "\\n"; return 0; }
    vector<int> deg(n + 1, 0);
    for (int i = 0; i < n - 1; i++) {
        int u, v; cin >> u >> v;
        deg[u]++; deg[v]++;
    }
    int leaves = 0;
    for (int u = 2; u <= n; u++) if (deg[u] == 1) leaves++;
    cout << leaves << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5\n1 2\n1 3\n3 4\n3 5\n', expectedOutput: '3' },
      { id: 't2', name: 'Root only', input: '1\n', expectedOutput: '1' },
    ],
  },
  {
    id: 'p-m10-02',
    moduleId: 'm10-trees-tries',
    order: 2,
    title: 'Maximum Depth of Rooted Tree',
    difficulty: 'Warmup',
    playlistRef: 'L63: Height / Depth of Tree',
    statement: 'Given a tree with `n` vertices rooted at `1` (depth of root `1` is `0`), print the maximum depth of any vertex.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Next `n - 1` lines: `u v`.',
    outputFormat: 'Maximum depth (in edges from root 1).',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5\n1 2\n1 3\n3 4\n3 5', output: '2' }],
    hints: [
      'Run `dfs(u, p, depth)` updating `maxDepth = max(maxDepth, depth)`.',
    ],
    logicWalkthrough: [
      'Pass `depth + 1` to each child `v != p`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    int best = 0;
    auto dfs = [&](auto&& self, int u, int p, int d) -> void {
        best = max(best, d);
        for (int v : adj[u]) if (v != p) self(self, v, u, d + 1);
    };
    dfs(dfs, 1, 0, 0);
    cout << best << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5\n1 2\n1 3\n3 4\n3 5\n', expectedOutput: '2' },
      { id: 't2', name: 'Chain', input: '4\n1 2\n2 3\n3 4\n', expectedOutput: '3' },
    ],
  },
  {
    id: 'p-m10-03',
    moduleId: 'm10-trees-tries',
    order: 3,
    title: 'Subtree Sizes in Rooted Tree',
    difficulty: 'Core',
    playlistRef: 'L63: Tree Subtree DP',
    statement: 'Given a tree with `n` vertices (`1..n`) rooted at `1`, compute and print the subtree size (number of vertices in its subtree, including itself) for every vertex `1..n`.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Next `n - 1` lines: `u v`.',
    outputFormat: '`n` integers `sub[1] ... sub[n]`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5\n1 2\n1 3\n3 4\n3 5', output: '5 1 3 1 1' }],
    hints: [
      'Initialize `sub[u] = 1` and add `dfs(v, u)` for every child `v != p`.',
    ],
    logicWalkthrough: [
      'Return `sub[u]` from `dfs(u, p)` after accumulating all children.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    vector<int> sub(n + 1, 0);
    auto dfs = [&](auto&& self, int u, int p) -> int {
        sub[u] = 1;
        for (int v : adj[u]) if (v != p) sub[u] += self(self, v, u);
        return sub[u];
    };
    dfs(dfs, 1, 0);
    for (int i = 1; i <= n; i++) {
        if (i > 1) cout << ' ';
        cout << sub[i];
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5\n1 2\n1 3\n3 4\n3 5\n', expectedOutput: '5 1 3 1 1' },
      { id: 't2', name: 'Single', input: '1\n', expectedOutput: '1' },
    ],
  },
  {
    id: 'p-m10-04',
    moduleId: 'm10-trees-tries',
    order: 4,
    title: 'Level-by-Level Node Count',
    difficulty: 'Core',
    playlistRef: 'L62: Level Order Traversal',
    statement: 'Given a tree with `n` vertices rooted at `1`, print how many vertices sit at each depth (`depth 0, depth 1, ...`) until the deepest level.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Next `n - 1` lines: `u v`.',
    outputFormat: 'Space-separated counts per level starting from depth 0.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5\n1 2\n1 3\n3 4\n3 5', output: '1 2 2' }],
    hints: [
      'Use BFS with `queue<pair<int, int>>` or layer-by-layer loop `int sz = q.size();`!',
    ],
    logicWalkthrough: [
      'Each outer `while (!q.empty())` step processes `sz = q.size()` nodes of one full level and prints `sz`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    vector<bool> vis(n + 1, false);
    queue<int> q;
    q.push(1); vis[1] = true;
    bool first = true;
    while (!q.empty()) {
        int sz = q.size();
        if (!first) cout << ' ';
        cout << sz;
        first = false;
        while (sz--) {
            int u = q.front(); q.pop();
            for (int v : adj[u]) if (!vis[v]) { vis[v] = true; q.push(v); }
        }
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5\n1 2\n1 3\n3 4\n3 5\n', expectedOutput: '1 2 2' },
      { id: 't2', name: 'Line', input: '3\n1 2\n2 3\n', expectedOutput: '1 1 1' },
    ],
  },
  {
    id: 'p-m10-05',
    moduleId: 'm10-trees-tries',
    order: 5,
    title: 'Diameter of a Tree',
    difficulty: 'Core',
    playlistRef: 'L63: Tree Diameter (Two BFS)',
    statement: 'Given an unrooted tree with `n` vertices (`1..n`), find the **diameter** — the maximum number of edges on a simple path between any two vertices.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Next `n - 1` lines: `u v`.',
    outputFormat: 'Diameter (edge count).',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5\n1 2\n1 3\n3 4\n3 5', output: '3', note: '2 - 1 - 3 - 4 has 3 edges.' }],
    hints: [
      'Classic 2-BFS theorem: pick ANY node (`1`), find the farthest node `A` from `1`.',
      'Then run BFS from `A` to find the farthest node `B`—the distance from `A` to `B` is guaranteed to be the diameter!',
    ],
    logicWalkthrough: [
      'Write a helper `bfs(start)` returning `{farthestNode, distance}`.',
      'Call `auto [A, _] = bfs(1); auto [B, diam] = bfs(A);`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    auto bfs = [&](int s) -> pair<int, int> {
        vector<int> d(n + 1, -1);
        queue<int> q;
        d[s] = 0; q.push(s);
        int far = s;
        while (!q.empty()) {
            int u = q.front(); q.pop();
            far = u;
            for (int v : adj[u]) if (d[v] == -1) { d[v] = d[u] + 1; q.push(v); }
        }
        return {far, d[far]};
    };
    auto [A, _] = bfs(1);
    auto [B, diam] = bfs(A);
    cout << diam << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5\n1 2\n1 3\n3 4\n3 5\n', expectedOutput: '3' },
      { id: 't2', name: 'Single', input: '1\n', expectedOutput: '0' },
    ],
  },
  {
    id: 'p-m10-06',
    moduleId: 'm10-trees-tries',
    order: 6,
    title: 'Inorder Traversal of Binary Tree',
    difficulty: 'Core',
    playlistRef: 'L62: Inorder Traversal',
    statement: 'You are given a binary tree of `n` nodes (`1..n`, root is `1`). Node `i` has value `val[i]`, left child `L[i]`, and right child `R[i]` (`0` means null). Print the **Inorder Traversal** (`Left -> Node -> Right`).',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Next `n` lines: `val L R`.',
    outputFormat: '`n` space-separated values in Inorder.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '3\n10 2 3\n5 0 0\n20 0 0', output: '5 10 20' }],
    hints: [
      'Write `void inorder(int u)`: if `u == 0` return; call `inorder(L[u])`, push `val[u]`, call `inorder(R[u])`.',
    ],
    logicWalkthrough: [
      'Store `val, L, R` in 1-indexed vectors and recurse from node `1`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<int> val(n + 1), L(n + 1), R(n + 1);
    for (int i = 1; i <= n; i++) cin >> val[i] >> L[i] >> R[i];
    vector<int> out;
    auto dfs = [&](auto&& self, int u) -> void {
        if (u == 0) return;
        self(self, L[u]);
        out.push_back(val[u]);
        self(self, R[u]);
    };
    dfs(dfs, 1);
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << out[i];
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3\n10 2 3\n5 0 0\n20 0 0\n', expectedOutput: '5 10 20' },
      { id: 't2', name: 'Right skew', input: '2\n1 0 2\n2 0 0\n', expectedOutput: '1 2' },
    ],
  },
  {
    id: 'p-m10-07',
    moduleId: 'm10-trees-tries',
    order: 7,
    title: 'Validate Binary Search Tree (BST)',
    difficulty: 'Core',
    playlistRef: 'L70: Validate BST Bounds',
    statement: 'Given a binary tree of `n` nodes (`1..n`, root `1`) as `val L R` (`0` = null), print `YES` if it is a **valid strict BST** (all nodes in left subtree `< val[u]`, all in right subtree `> val[u]`), else `NO`.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Next `n` lines: `val L R` (`|val| <= 10^9`).',
    outputFormat: '`YES` or `NO`.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '3\n10 2 3\n5 0 0\n20 0 0', output: 'YES' }],
    hints: [
      'Checking ONLY immediate children (`L < u < R`) is a classic BUG! A right grandchild inside the left subtree could still exceed the root!',
      'Pass allowed `(minBound, maxBound)` in `long long` (`-4e18` to `+4e18`) down the recursion!',
    ],
    logicWalkthrough: [
      'Check `lo < val[u] && val[u] < hi`.',
      'Recurse left with `(lo, val[u])` and right with `(val[u], hi)`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<long long> val(n + 1);
    vector<int> L(n + 1), R(n + 1);
    for (int i = 1; i <= n; i++) cin >> val[i] >> L[i] >> R[i];
    auto ok = [&](auto&& self, int u, long long lo, long long hi) -> bool {
        if (u == 0) return true;
        if (val[u] <= lo || val[u] >= hi) return false;
        return self(self, L[u], lo, val[u]) && self(self, R[u], val[u], hi);
    };
    cout << (ok(ok, 1, -4e18, 4e18) ? "YES" : "NO") << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Valid BST', input: '3\n10 2 3\n5 0 0\n20 0 0\n', expectedOutput: 'YES' },
      { id: 't2', name: 'Deep violation', input: '4\n10 2 3\n5 0 4\n20 0 0\n12 0 0\n', expectedOutput: 'NO' },
    ],
  },
  {
    id: 'p-m10-08',
    moduleId: 'm10-trees-tries',
    order: 8,
    title: 'K-th Smallest in a BST',
    difficulty: 'Core',
    playlistRef: 'L70: BST Inorder K-th',
    statement: 'Given a valid BST of `n` nodes (`1..n`, root `1`) as `val L R` and an integer `k` (`1 <= k <= n`), find the **k-th smallest** value in the BST.',
    inputFormat: 'Line 1: `n k` (`1 <= k <= n <= 10^4`). Next `n` lines: `val L R`.',
    outputFormat: 'The k-th smallest value.',
    constraintsText: '1 <= k <= n <= 10^4',
    examples: [{ input: '4 2\n10 2 3\n5 0 4\n20 0 0\n7 0 0', output: '7', note: 'Sorted order: 5, 7, 10, 20 -> 2nd is 7.' }],
    hints: [
      'An Inorder traversal of a BST ALWAYS visits nodes in strictly ascending sorted order!',
      'Stop as soon as your counter hits `k`!',
    ],
    logicWalkthrough: [
      'Run inorder DFS counting visited nodes; save value when `cnt == k`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<int> val(n + 1), L(n + 1), R(n + 1);
    for (int i = 1; i <= n; i++) cin >> val[i] >> L[i] >> R[i];
    int cnt = 0, ans = 0;
    auto dfs = [&](auto&& self, int u) -> void {
        if (u == 0 || cnt >= k) return;
        self(self, L[u]);
        cnt++;
        if (cnt == k) ans = val[u];
        self(self, R[u]);
    };
    dfs(dfs, 1);
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4 2\n10 2 3\n5 0 4\n20 0 0\n7 0 0\n', expectedOutput: '7' },
      { id: 't2', name: 'k=4', input: '4 4\n10 2 3\n5 0 4\n20 0 0\n7 0 0\n', expectedOutput: '20' },
    ],
  },
  {
    id: 'p-m10-09',
    moduleId: 'm10-trees-tries',
    order: 9,
    title: 'Lowest Common Ancestor (LCA)',
    difficulty: 'Mastery',
    playlistRef: 'L65: Lowest Common Ancestor',
    statement: 'Given a tree of `n` vertices (`1..n`, root `1`) and two vertices `u` and `v`, find their **Lowest Common Ancestor** (the deepest node that is an ancestor of both `u` and `v`).',
    inputFormat: 'Line 1: `n u v` (`1 <= n <= 10^4`, `1 <= u, v <= n`). Next `n - 1` lines: edges `a b`.',
    outputFormat: 'Single integer: LCA node ID.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '5 4 5\n1 2\n1 3\n3 4\n3 5', output: '3' }],
    hints: [
      'First run DFS from root `1` to record `parent[x]` and `depth[x]` for every node.',
      'Lift the deeper of `u` and `v` up (`u = parent[u]`) until `depth[u] == depth[v]`, then lift BOTH together while `u != v`!',
    ],
    logicWalkthrough: [
      'Compute `par[]` and `dep[]` via DFS from `1`.',
      'Equalize depths, then step both upward together until `u == v`.',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, u, v;
    cin >> n >> u >> v;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, u, v;
    cin >> n >> u >> v;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int a, b; cin >> a >> b;
        adj[a].push_back(b); adj[b].push_back(a);
    }
    vector<int> par(n + 1, 0), dep(n + 1, 0);
    auto dfs = [&](auto&& self, int cur, int p, int d) -> void {
        par[cur] = p; dep[cur] = d;
        for (int nx : adj[cur]) if (nx != p) self(self, nx, cur, d + 1);
    };
    dfs(dfs, 1, 0, 0);
    while (dep[u] > dep[v]) u = par[u];
    while (dep[v] > dep[u]) v = par[v];
    while (u != v) { u = par[u]; v = par[v]; }
    cout << u << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '4 & 5 -> 3', input: '5 4 5\n1 2\n1 3\n3 4\n3 5\n', expectedOutput: '3' },
      { id: 't2', name: '3 & 5 -> 3', input: '5 3 5\n1 2\n1 3\n3 4\n3 5\n', expectedOutput: '3' },
    ],
  },
  {
    id: 'p-m10-10',
    moduleId: 'm10-trees-tries',
    order: 10,
    title: 'Trie Prefix Word Counter',
    difficulty: 'Mastery',
    playlistRef: 'L79: Trie Prefix Search',
    statement: 'Insert `n` lowercase dictionary words into a **Trie**. Then answer `q` queries: given a prefix string `p`, print how many inserted words start with `p` (counting duplicates).',
    inputFormat: 'Line 1: `n q` (`1 <= n, q <= 10^4`). Next `n` lines: dictionary words. Next `q` lines: prefix `p`.',
    outputFormat: '`q` integer counts.',
    constraintsText: '1 <= n, q <= 10^4',
    examples: [{ input: '4 2\napple\napp\napricot\nbanana\napp\nba', output: '2\n1' }],
    hints: [
      'Store Trie nodes in a flat `vector<Node>` where each node has `int next[26]` (initialized to `-1`) and `int passCount = 0`.',
      'When inserting a word, increment `passCount++` at EVERY node along its path!',
    ],
    logicWalkthrough: [
      'Walk characters of each word creating missing child nodes and incrementing `passCount`.',
      'On query `p`, walk characters; if any edge is `-1` print `0`, else print `trie[cur].passCount`.',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, q;
    cin >> n >> q;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct Node {
    int nxt[26];
    int pass = 0;
    Node() { fill(nxt, nxt + 26, -1); }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<Node> trie(1);
    for (int i = 0; i < n; i++) {
        string w; cin >> w;
        int cur = 0;
        for (char c : w) {
            int ch = c - 'a';
            if (trie[cur].nxt[ch] == -1) {
                trie[cur].nxt[ch] = trie.size();
                trie.emplace_back();
            }
            cur = trie[cur].nxt[ch];
            trie[cur].pass++;
        }
    }
    while (q--) {
        string p; cin >> p;
        int cur = 0;
        bool ok = true;
        for (char c : p) {
            int ch = c - 'a';
            if (trie[cur].nxt[ch] == -1) { ok = false; break; }
            cur = trie[cur].nxt[ch];
        }
        cout << (ok ? trie[cur].pass : 0) << "\\n";
    }
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4 2\napple\napp\napricot\nbanana\napp\nba\n', expectedOutput: '2\n1' },
      { id: 't2', name: 'Missing', input: '2 1\ncat\ncar\ndog\n', expectedOutput: '0' },
    ],
  },

  // ==================== MODULE 11: GRAPHS & SHORTEST PATHS (10 problems) ====================
  {
    id: 'p-m11-01',
    moduleId: 'm11-graphs',
    order: 1,
    title: 'Vertex Degrees in Undirected Graph',
    difficulty: 'Warmup',
    playlistRef: 'L126: Adjacency List & Degree',
    statement: 'Given an undirected graph with `n` vertices (`1..n`) and `m` edges, print the degree (number of connected edges) of each vertex `1..n`.',
    inputFormat: 'Line 1: `n m` (`1 <= n <= 10^5`, `0 <= m <= 2×10^5`). Next `m` lines: `u v`.',
    outputFormat: '`n` space-separated degrees.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '4 3\n1 2\n1 3\n2 4', output: '2 2 1 1' }],
    hints: [
      'For each edge `(u, v)`, increment `deg[u]++` and `deg[v]++`.',
    ],
    logicWalkthrough: [
      'Read `m` edges and increment degrees of both endpoints.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<int> deg(n + 1, 0);
    for (int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        deg[u]++; deg[v]++;
    }
    for (int i = 1; i <= n; i++) {
        if (i > 1) cout << ' ';
        cout << deg[i];
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4 3\n1 2\n1 3\n2 4\n', expectedOutput: '2 2 1 1' },
      { id: 't2', name: 'No edges', input: '3 0\n', expectedOutput: '0 0 0' },
    ],
  },
  {
    id: 'p-m11-02',
    moduleId: 'm11-graphs',
    order: 2,
    title: 'Count Connected Components',
    difficulty: 'Warmup',
    playlistRef: 'L127: BFS/DFS Components',
    statement: 'Given an undirected graph with `n` vertices and `m` edges, count how many **connected components** exist.',
    inputFormat: 'Line 1: `n m` (`1 <= n <= 10^5`, `0 <= m <= 2×10^5`). Next `m` lines: `u v`.',
    outputFormat: 'Number of connected components.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5 3\n1 2\n2 3\n4 5', output: '2' }],
    hints: [
      'Loop `u = 1..n`: if `!vis[u]`, increment `components++` and run BFS/DFS from `u` to mark its entire component visited!',
    ],
    logicWalkthrough: [
      'Each unvisited vertex starts a new component traversal.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    vector<bool> vis(n + 1, false);
    int comp = 0;
    for (int i = 1; i <= n; i++) {
        if (!vis[i]) {
            comp++;
            queue<int> q; q.push(i); vis[i] = true;
            while (!q.empty()) {
                int u = q.front(); q.pop();
                for (int v : adj[u]) if (!vis[v]) { vis[v] = true; q.push(v); }
            }
        }
    }
    cout << comp << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '2 components', input: '5 3\n1 2\n2 3\n4 5\n', expectedOutput: '2' },
      { id: 't2', name: 'Isolated', input: '4 0\n', expectedOutput: '4' },
    ],
  },
  {
    id: 'p-m11-03',
    moduleId: 'm11-graphs',
    order: 3,
    title: 'Shortest Unweighted Path (BFS)',
    difficulty: 'Warmup',
    playlistRef: 'L131: Shortest Path in Unweighted Graph',
    statement: 'Given an unweighted undirected graph with `n` vertices and `m` edges, print the shortest distance (edge count) from vertex `1` to vertex `n`, or `-1` if unreachable.',
    inputFormat: 'Line 1: `n m` (`1 <= n <= 10^5`). Next `m` lines: `u v`.',
    outputFormat: 'Minimum edge count from `1` to `n`, or `-1`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '4 4\n1 2\n2 3\n3 4\n1 3', output: '2' }],
    hints: [
      'Initialize `dist(n + 1, -1)` and `dist[1] = 0`.',
      'Set `dist[v] = dist[u] + 1` BEFORE `q.push(v)`!',
    ],
    logicWalkthrough: [
      'Standard BFS from node `1`; print `dist[n]`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    vector<int> dist(n + 1, -1);
    queue<int> q;
    dist[1] = 0; q.push(1);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u]) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.push(v); }
    }
    cout << dist[n] << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4 4\n1 2\n2 3\n3 4\n1 3\n', expectedOutput: '2' },
      { id: 't2', name: 'Unreachable', input: '3 1\n1 2\n', expectedOutput: '-1' },
    ],
  },
  {
    id: 'p-m11-04',
    moduleId: 'm11-graphs',
    order: 4,
    title: 'Count Grid Islands',
    difficulty: 'Core',
    playlistRef: 'L127: Grid Flood Fill',
    statement: 'Given an `R × C` grid of `1` (land) and `0` (water), count the number of 4-directionally connected **islands** of `1`s.',
    inputFormat: 'Line 1: `R C` (`1 <= R, C <= 500`). Next `R` lines: binary string of length `C`.',
    outputFormat: 'Number of islands.',
    constraintsText: '1 <= R, C <= 500',
    examples: [{ input: '3 4\n1100\n1001\n0011', output: '2' }],
    hints: [
      'Whenever you see `grid[r][c] == \'1\'`, increment `islands++` and flood-fill (BFS/DFS) all connected `1`s into `0`s so they aren\'t counted again!',
    ],
    logicWalkthrough: [
      'Use BFS with a queue of `(r, c)` pairs so deep recursion never overflows stack on `500×500` grids!',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<string> g(R);
    for (auto& s : g) cin >> s;
    int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
    int ans = 0;
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (g[r][c] == '1') {
                ans++;
                queue<pair<int, int>> q;
                q.push({r, c}); g[r][c] = '0';
                while (!q.empty()) {
                    auto [cr, cc] = q.front(); q.pop();
                    for (int k = 0; k < 4; k++) {
                        int nr = cr + dr[k], nc = cc + dc[k];
                        if (nr >= 0 && nc >= 0 && nr < R && nc < C && g[nr][nc] == '1') {
                            g[nr][nc] = '0'; q.push({nr, nc});
                        }
                    }
                }
            }
        }
    }
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3 4\n1100\n1001\n0011\n', expectedOutput: '2' },
      { id: 't2', name: 'All water', input: '2 2\n00\n00\n', expectedOutput: '0' },
    ],
  },
  {
    id: 'p-m11-05',
    moduleId: 'm11-graphs',
    order: 5,
    title: 'Bipartite Graph 2-Coloring',
    difficulty: 'Core',
    playlistRef: 'L128: Bipartite Graph BFS',
    statement: 'Given an undirected graph (`n` vertices, `m` edges), print `YES` if its vertices can be colored with 2 colors (`0` and `1`) so no edge connects two same-colored vertices, else `NO`.',
    inputFormat: 'Line 1: `n m` (`1 <= n <= 10^5`). Next `m` lines: `u v`.',
    outputFormat: '`YES` or `NO`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '3 3\n1 2\n2 3\n3 1', output: 'NO', note: 'Odd triangle cycle cannot be 2-colored.' }],
    hints: [
      'Remember a graph may be disconnected—run BFS from every uncolored node (`color[i] == -1`)!',
      'Color neighbors `1 - color[u]`; if a neighbor already has `color[v] == color[u]`, print `NO`!',
    ],
    logicWalkthrough: [
      'Track `vector<int> col(n + 1, -1)`.',
      'BFS colors each component alternating `0` and `1`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    vector<int> col(n + 1, -1);
    for (int i = 1; i <= n; i++) {
        if (col[i] != -1) continue;
        queue<int> q; col[i] = 0; q.push(i);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (int v : adj[u]) {
                if (col[v] == -1) { col[v] = 1 - col[u]; q.push(v); }
                else if (col[v] == col[u]) { cout << "NO\\n"; return 0; }
            }
        }
    }
    cout << "YES\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Triangle', input: '3 3\n1 2\n2 3\n3 1\n', expectedOutput: 'NO' },
      { id: 't2', name: '4-cycle', input: '4 4\n1 2\n2 3\n3 4\n4 1\n', expectedOutput: 'YES' },
    ],
  },
  {
    id: 'p-m11-06',
    moduleId: 'm11-graphs',
    order: 6,
    title: 'Undirected Cycle Detection',
    difficulty: 'Core',
    playlistRef: 'L128: Cycle Detection in Undirected Graph',
    statement: 'Given a simple undirected graph (`n` vertices, `m` edges, no self-loops or multi-edges), print `YES` if it contains at least one cycle, else `NO`.',
    inputFormat: 'Line 1: `n m` (`1 <= n <= 10^5`). Next `m` lines: `u v`.',
    outputFormat: '`YES` or `NO`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '4 4\n1 2\n2 3\n3 4\n4 2', output: 'YES' }],
    hints: [
      'In BFS, store `(node, parent)`! If you see a neighbor `v` that is ALREADY visited and `v != parent`, you found a cycle!',
    ],
    logicWalkthrough: [
      'Loop over all unvisited components `1..n`.',
      'BFS with `queue<pair<int, int>>` checking `vis[v] && v != p`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    vector<bool> vis(n + 1, false);
    for (int i = 1; i <= n; i++) {
        if (vis[i]) continue;
        queue<pair<int, int>> q;
        vis[i] = true; q.push({i, 0});
        while (!q.empty()) {
            auto [u, p] = q.front(); q.pop();
            for (int v : adj[u]) {
                if (!vis[v]) { vis[v] = true; q.push({v, u}); }
                else if (v != p) { cout << "YES\\n"; return 0; }
            }
        }
    }
    cout << "NO\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Cycle', input: '4 4\n1 2\n2 3\n3 4\n4 2\n', expectedOutput: 'YES' },
      { id: 't2', name: 'Forest', input: '4 2\n1 2\n3 4\n', expectedOutput: 'NO' },
    ],
  },
  {
    id: 'p-m11-07',
    moduleId: 'm11-graphs',
    order: 7,
    title: 'Course Schedule Feasibility (Kahn Topological Sort)',
    difficulty: 'Core',
    playlistRef: 'L130: Kahn Algorithm (BFS Topo Sort)',
    statement: 'There are `n` courses (`1..n`) and `m` directed prerequisite rules `u v` (meaning course `u` must be taken BEFORE `v`). Print `POSSIBLE` if all courses can be finished, else `IMPOSSIBLE`.',
    inputFormat: 'Line 1: `n m` (`1 <= n <= 10^5`). Next `m` lines: `u v`.',
    outputFormat: '`POSSIBLE` or `IMPOSSIBLE`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '3 2\n1 2\n2 3', output: 'POSSIBLE' }, { input: '2 2\n1 2\n2 1', output: 'IMPOSSIBLE' }],
    hints: [
      'Compute `indeg[v]++` for every directed edge `u -> v`.',
      'Push all nodes with `indeg == 0` into a queue. Pop `u`, count `done++`, decrement `indeg[v]` for each `u -> v`, and push `v` if `indeg[v] == 0`. Possible iff `done == n`!',
    ],
    logicWalkthrough: [
      'Kahn\'s BFS topological sort visits all `n` nodes iff the directed graph has no cycle.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<vector<int>> adj(n + 1);
    vector<int> indeg(n + 1, 0);
    for (int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v);
        indeg[v]++;
    }
    queue<int> q;
    for (int i = 1; i <= n; i++) if (indeg[i] == 0) q.push(i);
    int done = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop(); done++;
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    cout << (done == n ? "POSSIBLE" : "IMPOSSIBLE") << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'DAG', input: '3 2\n1 2\n2 3\n', expectedOutput: 'POSSIBLE' },
      { id: 't2', name: 'Cycle', input: '2 2\n1 2\n2 1\n', expectedOutput: 'IMPOSSIBLE' },
    ],
  },
  {
    id: 'p-m11-08',
    moduleId: 'm11-graphs',
    order: 8,
    title: 'Shortest Path in Grid Maze',
    difficulty: 'Core',
    playlistRef: 'L131: Grid BFS',
    statement: 'An `R × C` grid (`1 <= R, C <= 500`) contains `S` (start), `E` (exit), `.` (open), and `#` (wall). Moving 4-directionally, print minimum steps from `S` to `E`, or `-1` if blocked.',
    inputFormat: 'Line 1: `R C`. Next `R` lines: grid strings.',
    outputFormat: 'Minimum steps, or `-1`.',
    constraintsText: '1 <= R, C <= 500',
    examples: [{ input: '3 4\nS.#.\n..#.\n.#.E', output: '-1' }],
    hints: [
      'Find `(sr, sc)` and `(er, ec)` while reading the grid.',
      'Run BFS with `dist[R][C]` initialized to `-1`, setting `dist[sr][sc] = 0`.',
    ],
    logicWalkthrough: [
      'Avoid `#` walls; stop early or print `dist[er][ec]` after BFS finishes.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<string> g(R);
    int sr = 0, sc = 0, er = 0, ec = 0;
    for (int r = 0; r < R; r++) {
        cin >> g[r];
        for (int c = 0; c < C; c++) {
            if (g[r][c] == 'S') { sr = r; sc = c; }
            if (g[r][c] == 'E') { er = r; ec = c; }
        }
    }
    vector<vector<int>> dist(R, vector<int>(C, -1));
    queue<pair<int, int>> q;
    dist[sr][sc] = 0; q.push({sr, sc});
    int dr[] = {1, -1, 0, 0}, dc[] = {0, 0, 1, -1};
    while (!q.empty()) {
        auto [r, c] = q.front(); q.pop();
        for (int k = 0; k < 4; k++) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr >= 0 && nc >= 0 && nr < R && nc < C && g[nr][nc] != '#' && dist[nr][nc] == -1) {
                dist[nr][nc] = dist[r][c] + 1;
                q.push({nr, nc});
            }
        }
    }
    cout << dist[er][ec] << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Blocked', input: '3 4\nS.#.\n..#.\n.#.E\n', expectedOutput: '-1' },
      { id: 't2', name: 'Reachable', input: '3 4\nS...\n.##.\n..E.\n', expectedOutput: '4' },
    ],
  },
  {
    id: 'p-m11-09',
    moduleId: 'm11-graphs',
    order: 9,
    title: 'Dijkstra Weighted Shortest Path',
    difficulty: 'Mastery',
    playlistRef: 'L133: Dijkstra Algorithm',
    statement: 'Given a weighted undirected graph (`n` vertices, `m` edges, positive weights `1 <= w <= 10^9`), print the shortest path cost from `1` to `n`, or `-1` if unreachable.',
    inputFormat: 'Line 1: `n m` (`1 <= n <= 10^5`, `0 <= m <= 2×10^5`). Next `m` lines: `u v w`.',
    outputFormat: 'Shortest weighted distance `1` -> `n`, or `-1`.',
    constraintsText: '1 <= n <= 10^5, 1 <= w <= 10^9',
    examples: [{ input: '4 4\n1 2 5\n1 3 1\n3 2 2\n2 4 4', output: '7', note: '1 -> 3 -> 2 -> 4 costs 1+2+4 = 7.' }],
    hints: [
      'Use `const long long INF = 1e18;` and a min-heap `priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>>`!',
      'CRITICAL: skip stale heap entries with `if (d != dist[u]) continue;`!',
    ],
    logicWalkthrough: [
      'Relax edges `if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; pq.push({dist[v], v}); }`.',
      'Print `-1` if `dist[n] == INF`, else `dist[n]`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<vector<pair<int, long long>>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v; long long w; cin >> u >> v >> w;
        adj[u].push_back({v, w}); adj[v].push_back({u, w});
    }
    const long long INF = 1e18;
    vector<long long> dist(n + 1, INF);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> pq;
    dist[1] = 0; pq.push({0, 1});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d != dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.push({dist[v], v});
            }
        }
    }
    cout << (dist[n] == INF ? -1 : dist[n]) << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4 4\n1 2 5\n1 3 1\n3 2 2\n2 4 4\n', expectedOutput: '7' },
      { id: 't2', name: 'Unreachable', input: '3 1\n1 2 10\n', expectedOutput: '-1' },
    ],
  },
  {
    id: 'p-m11-10',
    moduleId: 'm11-graphs',
    order: 10,
    title: 'Minimum Spanning Tree Weight (Kruskal + DSU)',
    difficulty: 'Mastery',
    playlistRef: 'L135: Disjoint Set & Kruskal MST',
    statement: 'Given `n` cities (`1..n`) and `m` bidirectional road options `(u, v, cost)`, print the minimum total cost to connect ALL `n` cities, or `IMPOSSIBLE` if they cannot all be connected.',
    inputFormat: 'Line 1: `n m` (`1 <= n <= 10^5`, `0 <= m <= 2×10^5`). Next `m` lines: `u v cost` (`1 <= cost <= 10^9`).',
    outputFormat: 'Total MST cost in `long long`, or `IMPOSSIBLE`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '4 5\n1 2 3\n2 3 5\n1 3 2\n3 4 4\n2 4 10', output: '9', note: 'Edges 2 + 3 + 4 = 9.' }],
    hints: [
      'Sort all edges by `cost` ascending!',
      'Use Disjoint Set Union (DSU) with `find(x)` path compression + union by size; merge if `find(u) != find(v)` and count `usedEdges == n - 1`.',
    ],
    logicWalkthrough: [
      'Sort edges by weight.',
      'Unite endpoints greedily; total MST exists iff `edgesUsed == n - 1`.',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct Edge { int u, v; long long w; };

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<Edge> edges(m);
    for (auto& e : edges) cin >> e.u >> e.v >> e.w;
    sort(edges.begin(), edges.end(), [](const Edge& a, const Edge& b) { return a.w < b.w; });
    vector<int> par(n + 1), sz(n + 1, 1);
    iota(par.begin(), par.end(), 0);
    auto find = [&](auto&& self, int x) -> int {
        return par[x] == x ? x : par[x] = self(self, par[x]);
    };
    long long total = 0;
    int used = 0;
    for (auto& e : edges) {
        int a = find(find, e.u), b = find(find, e.v);
        if (a != b) {
            if (sz[a] < sz[b]) swap(a, b);
            par[b] = a; sz[a] += sz[b];
            total += e.w; used++;
        }
    }
    if (used == n - 1) cout << total << "\\n";
    else cout << "IMPOSSIBLE\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4 5\n1 2 3\n2 3 5\n1 3 2\n3 4 4\n2 4 10\n', expectedOutput: '9' },
      { id: 't2', name: 'Disconnected', input: '3 1\n1 2 5\n', expectedOutput: 'IMPOSSIBLE' },
    ],
  },

  // ==================== MODULE 12: DYNAMIC PROGRAMMING (10 problems) ====================
  {
    id: 'p-m12-01',
    moduleId: 'm12-dp',
    order: 1,
    title: 'Fibonacci Ways Modulo 10^9+7',
    difficulty: 'Warmup',
    playlistRef: 'L85: 1D DP Tabulation',
    statement: 'Given `n` (`0 <= n <= 10^5`), compute the `n`-th Fibonacci number (`F(0) = 0, F(1) = 1, F(i) = F(i-1) + F(i-2)`) modulo `1000000007`.',
    inputFormat: 'One integer `n` (`0 <= n <= 10^5`).',
    outputFormat: '`F(n) % 1000000007`.',
    constraintsText: '0 <= n <= 10^5',
    examples: [{ input: '6', output: '8' }],
    hints: [
      'Build `dp[0..n]` bottom-up from `i = 2..n` taking `% MOD` at every addition.',
    ],
    logicWalkthrough: [
      '`dp[0] = 0, dp[1] = 1`, loop `2..n` setting `dp[i] = (dp[i-1] + dp[i-2]) % MOD`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    const int MOD = 1000000007;
    if (n <= 1) { cout << n << "\\n"; return 0; }
    vector<int> dp(n + 1);
    dp[0] = 0; dp[1] = 1;
    for (int i = 2; i <= n; i++) dp[i] = (dp[i - 1] + dp[i - 2]) % MOD;
    cout << dp[n] << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'n=6', input: '6\n', expectedOutput: '8' },
      { id: 't2', name: 'n=0', input: '0\n', expectedOutput: '0' },
      { id: 't3', name: 'n=100000', input: '100000\n', expectedOutput: '911435502', hidden: true },
    ],
  },
  {
    id: 'p-m12-02',
    moduleId: 'm12-dp',
    order: 2,
    title: 'Max Non-Adjacent Sum (House Robber)',
    difficulty: 'Warmup',
    playlistRef: 'L87: Non-Adjacent DP',
    statement: 'Given `n` houses with loot `a[0..n-1]`, pick a subset with **no two adjacent houses** to maximize total loot.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` non-negative integers (`0 <= a[i] <= 10^9`).',
    outputFormat: 'Maximum loot in `long long`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5\n2 7 9 3 1', output: '12', note: '2 + 9 + 1 = 12.' }],
    hints: [
      'At house `i`, you either SKIP it (`dp[i-1]`) or ROB it (`dp[i-2] + a[i]`).',
      'Take `max(dp[i-1], dp[i-2] + a[i])` using `long long`!',
    ],
    logicWalkthrough: [
      'Keep two rolling variables `prev2` and `prev1` in `O(1)` space!',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    long long prev2 = 0, prev1 = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        long long cur = max(prev1, prev2 + x);
        prev2 = prev1; prev1 = cur;
    }
    cout << prev1 << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5\n2 7 9 3 1\n', expectedOutput: '12' },
      { id: 't2', name: 'Single', input: '1\n42\n', expectedOutput: '42' },
    ],
  },
  {
    id: 'p-m12-03',
    moduleId: 'm12-dp',
    order: 3,
    title: 'Minimum Coins DP (Breaking Greedy)',
    difficulty: 'Warmup',
    playlistRef: 'L88: Minimum Coins',
    statement: 'Given `k` coin denominations and target sum `S` (unlimited supply), print the minimum number of coins needed to form `S`, or `-1` if impossible.',
    inputFormat: 'Line 1: `k S` (`1 <= k <= 100`, `0 <= S <= 10^4`). Line 2: `k` positive integers.',
    outputFormat: 'Minimum coins, or `-1`.',
    constraintsText: '1 <= k <= 100, 0 <= S <= 10^4',
    examples: [{ input: '3 6\n1 3 4', output: '2' }],
    hints: [
      'Initialize `dp` to `INF = 1e9`, `dp[0] = 0`.',
      'For `x = 1..S`, try every `c` with `x >= c`: `dp[x] = min(dp[x], dp[x - c] + 1)`.',
    ],
    logicWalkthrough: [
      'If `dp[S] >= INF`, print `-1`, else `dp[S]`.',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int k, S;
    cin >> k >> S;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, S;
    cin >> k >> S;
    vector<int> coins(k);
    for (int& c : coins) cin >> c;
    const int INF = 1e9;
    vector<int> dp(S + 1, INF);
    dp[0] = 0;
    for (int x = 1; x <= S; x++) {
        for (int c : coins) if (x >= c) dp[x] = min(dp[x], dp[x - c] + 1);
    }
    cout << (dp[S] >= INF ? -1 : dp[S]) << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Greedy breaker', input: '3 6\n1 3 4\n', expectedOutput: '2' },
      { id: 't2', name: 'Impossible', input: '2 5\n2 4\n', expectedOutput: '-1' },
    ],
  },
  {
    id: 'p-m12-04',
    moduleId: 'm12-dp',
    order: 4,
    title: 'Coin Combinations Count (Order Ignored)',
    difficulty: 'Core',
    playlistRef: 'L88: Unbounded Knapsack Ways',
    statement: 'Given `k` distinct coin denominations and target `S`, count the number of **distinct combinations** (order of coins does NOT matter, e.g. `1+2` and `2+1` count as 1) that sum to `S`, modulo `1000000007`.',
    inputFormat: 'Line 1: `k S` (`1 <= k <= 100`, `0 <= S <= 10^4`). Line 2: `k` distinct coin values.',
    outputFormat: 'Ways modulo `1000000007`.',
    constraintsText: '1 <= k <= 100, 0 <= S <= 10^4',
    examples: [{ input: '3 5\n1 2 5', output: '4', note: '{5}, {2,2,1}, {2,1,1,1}, {1,1,1,1,1}.' }],
    hints: [
      'Loop `for (int c : coins)` on the OUTSIDE and `for (int x = c; x <= S; x++)` on the INSIDE so each coin is considered in fixed order (preventing `1+2` & `2+1` double counting!).',
    ],
    logicWalkthrough: [
      '`dp[0] = 1`, outer loop over coins, inner loop `x = c..S` doing `dp[x] = (dp[x] + dp[x - c]) % MOD`.',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int k, S;
    cin >> k >> S;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, S;
    cin >> k >> S;
    vector<int> coins(k);
    for (int& c : coins) cin >> c;
    const int MOD = 1000000007;
    vector<int> dp(S + 1, 0);
    dp[0] = 1;
    for (int c : coins) {
        for (int x = c; x <= S; x++) dp[x] = (dp[x] + dp[x - c]) % MOD;
    }
    cout << dp[S] << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3 5\n1 2 5\n', expectedOutput: '4' },
      { id: 't2', name: 'S=0', input: '2 0\n3 5\n', expectedOutput: '1' },
    ],
  },
  {
    id: 'p-m12-05',
    moduleId: 'm12-dp',
    order: 5,
    title: '0/1 Knapsack Maximum Value',
    difficulty: 'Core',
    playlistRef: 'L91: 0/1 Knapsack',
    statement: 'You have `n` items, each with weight `w[i]` and value `v[i]` (each item can be taken **at most once**), and a knapsack capacity `W`. Maximize total value without exceeding `W`.',
    inputFormat: 'Line 1: `n W` (`1 <= n <= 100`, `0 <= W <= 10^4`). Next `n` lines: `w[i] v[i]`.',
    outputFormat: 'Maximum achievable value in `long long`.',
    constraintsText: '1 <= n <= 100, 0 <= W <= 10^4',
    examples: [{ input: '3 4\n1 15\n3 20\n4 30', output: '35', note: 'Items 1 and 2 give 15 + 20 = 35.' }],
    hints: [
      'In 1D space-optimized 0/1 Knapsack, loop capacity **BACKWARDS** from `W` down to `w[i]` so each item is used at most once!',
    ],
    logicWalkthrough: [
      'For each item `(wt, val)`: `for (int cap = W; cap >= wt; cap--) dp[cap] = max(dp[cap], dp[cap - wt] + val);`.',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, W;
    cin >> n >> W;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, W;
    cin >> n >> W;
    vector<long long> dp(W + 1, 0);
    for (int i = 0; i < n; i++) {
        int wt; long long val;
        cin >> wt >> val;
        for (int c = W; c >= wt; c--) dp[c] = max(dp[c], dp[c - wt] + val);
    }
    cout << dp[W] << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3 4\n1 15\n3 20\n4 30\n', expectedOutput: '35' },
      { id: 't2', name: 'Too heavy', input: '2 3\n5 100\n4 50\n', expectedOutput: '0' },
    ],
  },
  {
    id: 'p-m12-06',
    moduleId: 'm12-dp',
    order: 6,
    title: 'Equal Sum Subset Partition',
    difficulty: 'Core',
    playlistRef: 'L94: Partition Equal Subset Sum',
    statement: 'Given `n` positive integers (`1 <= n <= 100`, sum `<= 2×10^4`), print `YES` if the array can be split into two subsets with equal sum, else `NO`.',
    inputFormat: 'Line 1: `n`. Line 2: `n` positive integers.',
    outputFormat: '`YES` or `NO`.',
    constraintsText: '1 <= n <= 100, sum <= 20000',
    examples: [{ input: '4\n1 5 11 5', output: 'YES' }],
    hints: [
      'If total `sum` is odd, immediately print `NO`!',
      'Otherwise check if ANY subset sums to `target = sum / 2` using backward boolean 0/1 Knapsack `dp[c] = dp[c] || dp[c - x]`.',
    ],
    logicWalkthrough: [
      'Check `sum % 2 == 0`, then run subset sum DP for `sum / 2`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    int sum = 0;
    for (int& x : a) { cin >> x; sum += x; }
    if (sum % 2 != 0) { cout << "NO\\n"; return 0; }
    int target = sum / 2;
    vector<bool> dp(target + 1, false);
    dp[0] = true;
    for (int x : a) {
        for (int c = target; c >= x; c--) if (dp[c - x]) dp[c] = true;
    }
    cout << (dp[target] ? "YES" : "NO") << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4\n1 5 11 5\n', expectedOutput: 'YES' },
      { id: 't2', name: 'Odd sum', input: '3\n1 2 4\n', expectedOutput: 'NO' },
    ],
  },
  {
    id: 'p-m12-07',
    moduleId: 'm12-dp',
    order: 7,
    title: 'Grid Minimum Path Cost',
    difficulty: 'Core',
    playlistRef: 'L96: 2D Grid DP',
    statement: 'Given an `R × C` grid of non-negative cell costs, start at `(0, 0)` and move only **right** or **down** to `(R-1, C-1)`. Print the minimum total cost (including start & end cells).',
    inputFormat: 'Line 1: `R C` (`1 <= R, C <= 500`). Next `R` lines: `C` integers.',
    outputFormat: 'Minimum total path cost.',
    constraintsText: '1 <= R, C <= 500',
    examples: [{ input: '3 3\n1 3 1\n1 5 1\n4 2 1', output: '7', note: '1->3->1->1->1 = 7.' }],
    hints: [
      '`dp[r][c] = cost[r][c] + min(dp[r - 1][c], dp[r][c - 1])` (handling row 0 and col 0 cleanly).',
    ],
    logicWalkthrough: [
      'Use `long long` for `dp[r][c]` and fill row-by-row.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<vector<long long>> dp(R, vector<long long>(C));
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            long long v; cin >> v;
            if (r == 0 && c == 0) dp[r][c] = v;
            else {
                long long best = 4e18;
                if (r > 0) best = min(best, dp[r - 1][c]);
                if (c > 0) best = min(best, dp[r][c - 1]);
                dp[r][c] = v + best;
            }
        }
    }
    cout << dp[R - 1][C - 1] << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3 3\n1 3 1\n1 5 1\n4 2 1\n', expectedOutput: '7' },
      { id: 't2', name: '1x1', input: '1 1\n9\n', expectedOutput: '9' },
    ],
  },
  {
    id: 'p-m12-08',
    moduleId: 'm12-dp',
    order: 8,
    title: 'Longest Increasing Subsequence (LIS)',
    difficulty: 'Core',
    playlistRef: 'L108: LIS Length (O(N log N))',
    statement: 'Given `n` integers, find the length of the **longest strictly increasing subsequence** (elements need not be contiguous, just in order).',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers (`|a[i]| <= 10^9`).',
    outputFormat: 'Length of LIS.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '6\n10 9 2 5 3 7', output: '3', note: '[2, 5, 7] or [2, 3, 7].' }],
    hints: [
      'With `n = 10^5`, `O(n^2)` DP TLEs! Keep `vector<int> tails;` where `tails[k]` is the smallest ending value of an increasing subsequence of length `k + 1`.',
      'For each `x`: find `it = lower_bound(tails.begin(), tails.end(), x)` (strictly increasing!). If `it == tails.end()` push `x`, else `*it = x`!',
    ],
    logicWalkthrough: [
      '`tails.size()` at the end is the exact LIS length in `O(n log n)`!',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    vector<int> tails;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    cout << tails.size() << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '6\n10 9 2 5 3 7\n', expectedOutput: '3' },
      { id: 't2', name: 'Equal elements', input: '4\n5 5 5 5\n', expectedOutput: '1' },
    ],
  },
  {
    id: 'p-m12-09',
    moduleId: 'm12-dp',
    order: 9,
    title: 'Longest Common Subsequence (LCS)',
    difficulty: 'Mastery',
    playlistRef: 'L117: LCS 2D DP',
    statement: 'Given two strings `s` and `t`, print the length of their **Longest Common Subsequence** (characters in the same relative order, not necessarily contiguous).',
    inputFormat: 'Two lines containing strings `s` and `t` (`1 <= |s|, |t| <= 1000`).',
    outputFormat: 'Length of LCS.',
    constraintsText: '1 <= |s|, |t| <= 1000',
    examples: [{ input: 'abcde\nace', output: '3', note: 'ace.' }],
    hints: [
      'Define `dp[i][j]` = LCS of `s[0..i-1]` and `t[0..j-1]`.',
      'If `s[i-1] == t[j-1]`: `dp[i][j] = 1 + dp[i-1][j-1]`; else `max(dp[i-1][j], dp[i][j-1])`.',
    ],
    logicWalkthrough: [
      '2D DP table of size `(n + 1) × (m + 1)` initialized to `0`.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    int n = s.size(), m = t.size();
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            if (s[i - 1] == t[j - 1]) dp[i][j] = 1 + dp[i - 1][j - 1];
            else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    cout << dp[n][m] << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: 'abcde\nace\n', expectedOutput: '3' },
      { id: 't2', name: 'Disjoint', input: 'abc\nxyz\n', expectedOutput: '0' },
    ],
  },
  {
    id: 'p-m12-10',
    moduleId: 'm12-dp',
    order: 10,
    title: 'Edit Distance (Insert, Delete, Replace)',
    difficulty: 'Mastery',
    playlistRef: 'L119: Edit Distance DP',
    statement: 'Given two strings `s` and `t`, find the minimum number of operations (**insert**, **delete**, or **replace** one character) required to transform `s` into `t`.',
    inputFormat: 'Two lines containing strings `s` and `t` (`1 <= |s|, |t| <= 500`).',
    outputFormat: 'Minimum edit operations.',
    constraintsText: '1 <= |s|, |t| <= 500',
    examples: [{ input: 'horse\nros', output: '3' }],
    hints: [
      'Base cases: `dp[i][0] = i` (delete all) and `dp[0][j] = j` (insert all).',
      'If `s[i-1] == t[j-1]` -> `dp[i-1][j-1]`; else `1 + min({dp[i-1][j], dp[i][j-1], dp[i-1][j-1]})`.',
    ],
    logicWalkthrough: [
      'Fill `(n+1) × (m+1)` table handling delete, insert, replace transitions.',
    ],
    starterCode: `#include <bits/stdc++.h>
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
    int n = s.size(), m = t.size();
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 0; i <= n; i++) dp[i][0] = i;
    for (int j = 0; j <= m; j++) dp[0][j] = j;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            if (s[i - 1] == t[j - 1]) dp[i][j] = dp[i - 1][j - 1];
            else dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});
        }
    }
    cout << dp[n][m] << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'horse->ros', input: 'horse\nros\n', expectedOutput: '3' },
      { id: 't2', name: 'Equal', input: 'abc\nabc\n', expectedOutput: '0' },
    ],
  },
];
