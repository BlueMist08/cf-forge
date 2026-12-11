import { ModuleSupplement } from './m5_m8';

export const M9_M12_SUPPLEMENTS: Record<string, ModuleSupplement> = {
  'm9-stacks-heaps': {
    extraPrerequisites: [
      {
        symbol: 'Monotonic Stack (NSE / NGE)',
        meaning: 'Every element is pushed ONCE and popped AT MOST ONCE (`O(N)` total!) to find the nearest larger/smaller element to the left and right.',
        example: 'while (!st.empty() && a[st.top()] >= a[i]) st.pop();',
      },
      {
        symbol: 'Monotonic Deque (Sliding Window Max)',
        meaning: 'Store indices (not values!) inside `deque<int>` in decreasing value order; pop `front()` if `dq.front() <= i - k`, pop `back()` while `<= a[i]`.',
        example: 'if (!dq.empty() && dq.front() <= i - k) dq.pop_front();',
      },
      {
        symbol: 'Duplicate Boundary Tie-Breaker',
        meaning: 'When summing subarray min/max contributions `(i - pse[i]) * (nse[i] - i) * a[i]`, make ONE side strictly `<` and the OTHER `<=` so equal elements are NOT double-counted!',
        example: '// Left: strict `<`, Right: non-strict `<=` (guarantees unique owner!)',
      },
    ],
    masteryMap: [
      {
        pattern: 'Matching & Parsing Stack (Brackets / Undo / RPN)',
        triggerSignal: 'Nested scopes, expression evaluation, adjacent pair cancellations',
        complexity: 'O(N)',
        keyPitfall: 'Calling `st.top()` or `st.pop()` before checking `!st.empty()`.',
      },
      {
        pattern: 'Monotonic Stack (Next/Prev Greater or Smaller)',
        triggerSignal: '"Nearest larger/smaller to the left/right" for every index in array',
        complexity: 'O(N) amortized',
        keyPitfall: 'Storing element values instead of **indices** (you usually need index distance `i - st.top()`).',
      },
      {
        pattern: 'Largest Rectangle in Histogram & Subarray Contribution',
        triggerSignal: 'Max area rectangle over bars, OR sum of `min`/`max` over all subarrays',
        complexity: 'O(N)',
        keyPitfall: 'Double-counting subarrays with equal elements if both `PSE` and `NSE` use non-strict comparisons!',
      },
      {
        pattern: 'Monotonic Deque (Fixed Window Min/Max)',
        triggerSignal: 'Min/Max over every sliding window of size `K` in `O(N)` (`N = 10^6`)',
        complexity: 'O(N)',
        keyPitfall: 'Forgetting `dq.front()` holds indices and must be evicted once `<= i - k`.',
      },
      {
        pattern: 'Min/Max Heap + Lazy Deletion + Two-Heaps Median',
        triggerSignal: 'Running Kth largest, Dijkstra, merging K lists, or live stream median',
        complexity: 'O(N log N)',
        keyPitfall: 'Using `priority_queue<int>` (which is Max-Heap by default!) without `greater<int>` when a Min-Heap is needed.',
      },
      {
        pattern: 'Hash Map (`unordered_map` Anti-Hack / `gp_hash_table`)',
        triggerSignal: '`O(1)` frequency counting on arbitrary `<= 10^9` keys',
        complexity: 'O(N) expected (safe `map` is `O(N log N)`)',
        keyPitfall: '`unordered_map` can be hacked on Codeforces to `O(N^2)` using anti-hash primes — prefer `map` or `splitmix64` custom hash!',
      },
    ],
    extraLessons: [
      {
        id: 'mm-9-2',
        title: 'Monotonic Stack — Next Greater & Prev Smaller in `O(N)`',
        plainEnglishWhy: 'Checking left/right from every bar takes `O(N^2)`. Notice if `a[j] >= a[i]` is to the right of `a[j-1]`? Once `a[i]` pops a smaller/equal barrier to its left, that old bar can NEVER be the nearest smaller/greater for anything further right!',
        analogy: 'Imagine standing in line looking left for the first person shorter than you: anyone taller in front of you gets permanently shadowed behind you for everyone further right, so they step out of line forever.',
        summary: 'Store **indices** in `stack<int>`. Pop elements violating your monotonic invariant (`<=` or `>=`), read `st.top()` as the boundary, then push `i`. Each index enters & leaves once -> `O(N)`!',
        sampleInput: '5\n4 8 5 2 25',
        codeSnippet: `#include <iostream>
#include <stack>
#include <vector>
using namespace std;

int main() {
    int n; cin >> n;
    vector<int> a(n), nse(n, n);
    for (int &x : a) cin >> x;

    stack<int> st;
    for (int i = n - 1; i >= 0; --i) {
        while (!st.empty() && a[st.top()] >= a[i]) st.pop();
        if (!st.empty()) nse[i] = st.top();
        st.push(i);
    }
    for (int i = 0; i < n; ++i) cout << (nse[i] == n ? -1 : a[nse[i]]) << " ";
    cout << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    vector<int> a(n), nse(n, n);', meaning: 'Default Next Smaller Element index is `n` (one past right end), which is super convenient for widths!' },
          { code: '    for (int i = n - 1; i >= 0; --i) {', meaning: 'Scanning right-to-left means elements already on the stack lie to the RIGHT of `i`.' },
          { code: '        while (!st.empty() && a[st.top()] >= a[i]) st.pop();', meaning: 'Discards elements `>= a[i]`: they are NOT strictly smaller and are blocked forever by `a[i]`!' },
          { code: '        if (!st.empty()) nse[i] = st.top();', meaning: 'Top of stack now holds the nearest index to the right with `a[idx] < a[i]`.' },
          { code: '        st.push(i);', meaning: 'Push INDEX `i` (never just value `a[i]`!) onto the stack.' },
        ],
        commonMistake: 'Confusing strict `<` vs `<=` in subarray sum-of-min problems: to ensure each minimum is uniquely responsible for overlapping equal elements, use strict `<` on one side (`pse`) and `<=` on the other side (`nse`).',
        keyTakeaway: 'Push indices once, pop dominated barriers once -> every Next/Previous Greater/Smaller query across the whole array finishes in `O(N)`.',
      },
      {
        id: 'mm-9-3',
        title: 'Largest Rectangle in Histogram & Subarray Contribution Pattern',
        plainEnglishWhy: 'Any bar `h[i]` can stretch horizontally across `[pse[i] + 1 .. nse[i] - 1]`. Appending one dummy `0` height at the end pops EVERY remaining bar cleanly in a single pass!',
        analogy: 'As bars rise (`2, 5, 6`), rectangles keep stretching rightward. The instant a shorter bar drops (`1`), taller bars hit a wall — right as you pop `6` and `5`, the current index `i` is their Next Smaller (`right`) and the new `st.top()` underneath is their Previous Smaller (`left`)!',
        summary: 'Maintain increasing bar heights on `stack<int>` with a trailing sentinel height `0`. When `curH < h[st.top()]`, pop `height = h[st.top()]`; width is `st.empty() ? i : i - st.top() - 1`.',
        sampleInput: '6\n2 1 5 6 2 3',
        codeSnippet: `#include <algorithm>
#include <iostream>
#include <stack>
#include <vector>
using namespace std;

int main() {
    int n; cin >> n;
    vector<long long> h(n);
    for (auto &x : h) cin >> x;

    stack<int> st;
    long long bestArea = 0;
    for (int i = 0; i <= n; ++i) {
        long long cur = (i == n ? 0 : h[i]); // sentinel flushes stack at i == n
        while (!st.empty() && h[st.top()] >= cur) {
            long long height = h[st.top()];
            st.pop();
            long long width = st.empty() ? i : (i - st.top() - 1);
            bestArea = max(bestArea, height * width);
        }
        st.push(i);
    }
    cout << bestArea << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    for (int i = 0; i <= n; ++i) {', meaning: 'Extra iteration `i == n` acts as height `0`, flushing every bar still sitting on the stack.' },
          { code: '        while (!st.empty() && h[st.top()] >= cur) {', meaning: 'Whenever current height is `<=` stacked bar, `i` is the right wall for that stacked bar!' },
          { code: '            long long height = h[st.top()]; st.pop();', meaning: 'Pop the tallest bar whose width just got bounded on the right.' },
          { code: '            long long width = st.empty() ? i : (i - st.top() - 1);', meaning: 'After popping, new `st.top()` is the left wall strictly smaller than `height` (if empty, it stretches all the way to index `0`: width `i`!).', state: 'width = rightWall - leftWall - 1' },
          { code: '            bestArea = max(bestArea, height * width);', meaning: 'Tracks max area in `long long`.' },
        ],
        commonMistake: 'Computing width BEFORE calling `st.pop()` (you would read the popped index itself instead of the previous smaller bar underneath!) or omitting the `i == n` zero sentinel.',
        keyTakeaway: 'Single-pass monotonic stack with a `0` sentinel gives exact `(leftWall, rightWall)` bounds for Largest Rectangle in Histogram and maximal binary grid rectangles in `O(N)`.',
      },
      {
        id: 'mm-9-4',
        title: 'Monotonic Deque — `O(N)` Sliding Window Maximum & Bounded DP',
        plainEnglishWhy: 'Keeping a `multiset` for sliding window max takes `O(N log K)` and can TLE on `N = 10^6` or tight DP transitions (`dp[i] = min_{j in [i-k..i-1]} dp[j]`). A `deque<int>` solves it in pure `O(N)`!',
        analogy: 'Think of tracking the strongest active runner in the current `K`-second window: anyone who entered earlier than `i - k` expired (`pop_front`), and any older runner weaker than newcomer `a[i]` will NEVER beat `a[i]` before expiring (`pop_back`).',
        summary: 'Store indices in `deque<int>` keeping values strictly decreasing from front to back: evict expired `front()`, evict dominated `back()`, push `i`, read answer from `a[dq.front()]`.',
        sampleInput: '8 3\n1 3 -1 -3 5 3 6 7',
        codeSnippet: `#include <deque>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, k; cin >> n >> k;
    vector<int> a(n);
    for (int &x : a) cin >> x;

    deque<int> dq;
    for (int i = 0; i < n; ++i) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) cout << a[dq.front()] << " ";
    }
    cout << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    deque<int> dq;', meaning: 'Holds candidate indices in strictly decreasing value order (`a[dq[0]] > a[dq[1]] > ...`).' },
          { code: '        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();', meaning: 'Evicts front element if its index fell outside the `[i - k + 1 .. i]` window!' },
          { code: '        while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();', meaning: 'Older elements smaller/equal to `a[i]` are dominated BOTH in value AND expiration time, so drop them from the back!' },
          { code: '        dq.push_back(i);', meaning: 'Inserts new index `i` at the back.' },
          { code: '        if (i >= k - 1) cout << a[dq.front()] << " ";', meaning: 'Once first full window of size `k` forms, `dq.front()` is ALWAYS the maximum!' },
        ],
        commonMistake: 'Storing VALUES instead of INDICES in `dq` (you can’t tell whether `dq.front()` fell outside window `[i - k + 1 .. i]` without its index!).',
        keyTakeaway: 'Monotonic deque gives `O(1)` amortized window min/max AND speeds up sliding-window DP from `O(NK)` down to `O(N)`.',
      },
      {
        id: 'mm-9-5',
        title: 'Priority Queues: Min-Heap, Custom Structs, Lazy Deletion & Two-Heaps Median',
        plainEnglishWhy: 'C++ `priority_queue<int>` is a MAX-heap, does NOT support arbitrary deletion by value, and flips comparator logic (`true` means LOWER priority!). Knowing Min-Heap syntax, lazy deletion, and Two-Heaps closes every heap surprise.',
        analogy: 'To remove an expired item buried deep inside a heap without searching, simply keep a counter/removed flag (`lazy deletion`) and discard stale entries ONLY when they float up to `.top()`. To maintain a live median, balance two heaps meeting at the middle!',
        summary: 'Use `priority_queue<T, vector<T>, greater<T>>` for Min-Heap; balance `maxLo` and `minHi` (`maxLo.size() == minHi.size()` or `+1`) for live streaming median in `O(log N)`.',
        sampleInput: '5\n5 15 1 3 8',
        codeSnippet: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int n; cin >> n;
    priority_queue<int> maxLo;                            // lower half
    priority_queue<int, vector<int>, greater<int>> minHi; // upper half

    for (int i = 0; i < n; ++i) {
        int x; cin >> x;
        maxLo.push(x);
        minHi.push(maxLo.top()); maxLo.pop();
        if (minHi.size() > maxLo.size()) {
            maxLo.push(minHi.top());
            minHi.pop();
        }
        cout << maxLo.top() << "\\n"; // lower median after each push
    }
    return 0;
}`,
        codeLines: [
          { code: '    priority_queue<int> maxLo;', meaning: 'Stores the smaller half of numbers so `maxLo.top()` is the largest of the small half.' },
          { code: '    priority_queue<int, vector<int>, greater<int>> minHi;', meaning: 'Min-Heap storing the larger half so `minHi.top()` is the smallest of the big half.' },
          { code: '        maxLo.push(x);', meaning: 'Always route `x` through `maxLo` -> `minHi` so both heaps stay ordered (`all maxLo <= all minHi`)!' },
          { code: '        minHi.push(maxLo.top()); maxLo.pop();', meaning: 'Guarantees `maxLo.top()` isn’t larger than something already in `minHi`.' },
          { code: '        if (minHi.size() > maxLo.size()) {', meaning: 'Rebalance invariant: keep `maxLo.size() == minHi.size()` or `minHi.size() + 1`.' },
          { code: '            maxLo.push(minHi.top()); minHi.pop();', meaning: 'Moves smallest element of upper half back into lower half.' },
        ],
        commonMistake: 'Pushing directly to `maxLo` or `minHi` via an `if` branch without balancing size AND ordering — the 3-step shuttle (`push maxLo -> move top to minHi -> rebalance`) avoids ordering bugs completely!',
        keyTakeaway: 'Shuttle pushes keep Two-Heaps ordered cleanly, and Lazy Deletion + `greater<>` covers Dijkstra, Kth element, and scheduling problems.',
      },
    ],
    extraChecks: [
      {
        id: 'mc-9-2',
        kind: 'predict',
        prompt: 'What happens if you try to compute BOTH `pse[i]` AND `nse[i]` using strict `<` (`a[st.top()] >= a[i]`) when summing minimum of all subarrays of `[2, 2]`?',
        code: `// a = [2, 2]: subarrays are [2], [2], [2, 2]`,
        hint: 'If both boundaries are strict `<`, BOTH index 0 and index 1 claim width `2 * 1 = 2`, counting `[2, 2]` TWICE!',
        options: [
          'Subarray `[2, 2]` gets double-counted; fix by using strict `<` on one side and `<=` on the other side',
          'Subarray `[2, 2]` gets skipped completely',
          '`nse` must use Max-Stack instead of Min-Stack',
        ],
        correctIndex: 0,
        explanation: 'Asymmetric tie-breaking (`<` on left, `<=` on right) assigns `[2, 2]` uniquely to one index (`0` or `1`) so every subarray is counted ONCE.',
      },
      {
        id: 'mc-9-3',
        kind: 'spot-bug',
        prompt: 'Why does pushing values instead of indices into `deque<int> dq` fail in Sliding Window Maximum?',
        code: `deque<int> dq;\ndq.push_back(a[i]);`,
        hint: 'Suppose `a = [9, 9, 5, 4]` and `k = 3`: how do you know if the front `9` is from index 0 (expired) or index 1 (still inside window `[1..3]`)?',
        options: [
          'Without indices you cannot check `dq.front() <= i - k` to evict expired elements accurately when duplicate values exist',
          '`deque<int>` cannot hold negative values',
          '`pop_front()` becomes `O(N)`',
        ],
        correctIndex: 0,
        explanation: 'Always store array INDICES in monotonic stacks and monotonic deques; recover values anytime via `a[idx]`.',
      },
      {
        id: 'mc-9-4',
        kind: 'predict',
        prompt: 'What does `priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;` pop FIRST when `{1, 5}` and `{1, 2}` are inside?',
        code: `pq.push({1, 5}); pq.push({1, 2});`,
        hint: '`greater<pair>` builds a Min-Heap comparing `.first` then `.second`!',
        options: ['{1, 2}', '{1, 5}', 'Undefined'],
        correctIndex: 0,
        explanation: 'Pairs compare lexicographically, so `greater<>` pops the lexicographically smallest pair `{1, 2}` first.',
      },
      {
        id: 'mc-9-5',
        kind: 'predict',
        prompt: 'Why is the `while` loop inside Monotonic Stack / Monotonic Deque still `O(N)` overall across a `for (i = 0..N-1)` loop?',
        code: `for (int i = 0; i < n; ++i) {\n    while (!st.empty() && a[st.top()] > a[i]) st.pop();\n    st.push(i);\n}`,
        hint: 'Count the TOTAL number of `.pop()` operations over the entire run of the program.',
        options: [
          'Each index is pushed once (`N` pushes total) and can therefore be popped at most once (`<= N` pops total)',
          'Because the stack has capacity `log N`',
          'It actually takes `O(N^2)` in the worst case',
        ],
        correctIndex: 0,
        explanation: 'Amortized `O(N)`! No matter how many pops happen in one iteration, across ALL `N` iterations total pops never exceed `N`.',
      },
      {
        id: 'mc-9-code',
        kind: 'mini-code',
        prompt: 'Read a bracket string `s` made of `( ) [ ] { }`. Using `std::stack<char>`, print `YES` if all brackets match cleanly, else `NO`.',
        code: '// Input: {[()]} -> YES   |   ([)] -> NO',
        hint: "Push opening brackets onto `st`. On a closing bracket, fail immediately if `st.empty()` or `st.top()` isn't its matching opener; pop otherwise. At the end return `st.empty()`!",
        explanation: 'LIFO matching guarantees the most recently opened bracket must be the very next one closed.',
        starterCode: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    // Check if s is balanced using stack<char> and print YES or NO
    
    return 0;
}`,
        testCases: [
          { id: 't1', name: 'Nested balanced', input: '{[()]}\n', expectedOutput: 'YES' },
          { id: 't2', name: 'Crossed brackets', input: '([)]\n', expectedOutput: 'NO' },
          { id: 't3', name: 'Unclosed openers', input: '(((\n', expectedOutput: 'NO', hidden: true },
        ],
      },
    ],
  },

  'm10-trees-tries': {
    extraPrerequisites: [
      {
        symbol: 'Euler Tour: tin[u] <= tin[v] && tout[v] <= tout[u]',
        meaning: 'Recording DFS entry `tin[u]` and exit `tout[u]` timestamps checks if `u` is an ancestor of `v` in `O(1)` AND maps `u`’s subtree into contiguous interval `[tin[u], tout[u]]`!',
        example: 'bool isAnc(int u, int v) { return tin[u] <= tin[v] && tout[v] <= tout[u]; }',
      },
      {
        symbol: 'Binary Lifting: up[u][j] = up[up[u][j-1]][j-1]',
        meaning: 'Jumping `2^j` ancestors at a time answers ANY Kth-ancestor or `LCA(u, v)` query in `O(log N)` (`LOG = 20` covers `N = 2e5`).',
        example: 'dist(u, v) = depth[u] + depth[v] - 2 * depth[lca(u, v)];',
      },
      {
        symbol: 'Binary Tree vs General Tree',
        meaning: 'In Competitive Programming, trees are adjacency lists `vector<vector<int>> adj(n+1)` traversed via `(u, parent)`. In Placement DSA, Binary Trees use `Node* left, *right` and BSTs enforce `(minAllowed < val < maxAllowed)`.',
        example: 'bool validBST(Node* u, long long lo, long long hi)',
      },
    ],
    masteryMap: [
      {
        pattern: 'Bottom-Up Subtree DFS (`sz[u]`, `depth[u]`, DP on Trees)',
        triggerSignal: 'Need subtree sizes, leaf counts, sum of distances, or subtree aggregates',
        complexity: 'O(N)',
        keyPitfall: 'Forgetting `sz[u] = 1` initially or skipping `if (v == p) continue;` causing infinite recursion!',
      },
      {
        pattern: 'Euler Tour (`tin[u]`, `tout[u]`)',
        triggerSignal: 'Offline/online subtree updates/queries, OR O(1) "is `u` an ancestor of `v`?"',
        complexity: 'O(N) preprocess, O(1) ancestor test',
        keyPitfall: 'Incrementing `timer` at exit as well without choosing consistent inclusive bounds.',
      },
      {
        pattern: 'Tree Diameter (2-BFS/DFS & DP on Height)',
        triggerSignal: 'Farthest distance between ANY two nodes in a tree / minimax center radius',
        complexity: 'O(N)',
        keyPitfall: 'Forgetting that diameter endpoints aren’t necessarily at the root; pick farthest node `X` from node 1, then farthest `Y` from `X`!',
      },
      {
        pattern: 'Binary Lifting (`K`th Ancestor & LCA)',
        triggerSignal: 'Many `(u, v)` path queries, `dist(u, v)`, or edge/vertex updates on static tree',
        complexity: 'O(N log N) build + O(log N) / query',
        keyPitfall: 'Using `up[0][0] = 0` vs `up[root][j] = root` — initialize root’s ancestor to `root` (or check `tin/tout` before climbing)!',
      },
      {
        pattern: 'Binary Tree Views, Level Order & BST Bounds',
        triggerSignal: 'Validate BST, Left/Right/Top/Bottom view, ZigZag BFS traversal',
        complexity: 'O(N)',
        keyPitfall: 'Validating BST by only checking `left->val < root->val < right->val` (ignores a deep right-child of left subtree violating `root->val`!). Pass `(lo, hi)` bounds instead.',
      },
      {
        pattern: 'String Prefix Trie & Bitwise Binary Trie',
        triggerSignal: 'Autocomplete / word counts OR **Maximum XOR pair/subarray** (`a[i] ^ a[j]`)',
        complexity: 'O(N * L) or O(N * 30)',
        keyPitfall: 'Querying bitwise Trie MSB-first (`29 -> 0`) vs LSB-first — maximizing XOR MUST walk MSB-first (`30` down to `0`) trying opposite bit `bit ^ 1`!',
      },
    ],
    extraLessons: [
      {
        id: 'mm-10-2',
        title: 'Subtree Sizes & Euler Tour Flattening (`tin[u]`, `tout[u]`)',
        plainEnglishWhy: 'Tree problems often ask "Does node `u` lie above node `v`?" or "What happens inside node `u`’s subtree?" Recording DFS entry time `tin[u]` and exit time `tout[u]` maps EVERY subtree into a simple contiguous array segment `[tin[u] .. tout[u]]`!',
        analogy: 'Think of opening and closing HTML/XML tags while walking a folder tree: folder `A` opens at minute 1 and closes at minute 6 (`[1..6]`). Any subfolder inside `A` has an interval strictly nested inside `[1..6]`!',
        summary: 'During DFS `(u, p)`, set `tin[u] = ++timer`, compute `sz[u] = 1` + sum of children `sz[v]`, then set `tout[u] = timer`. `u` is an ancestor of `v` iff `tin[u] <= tin[v] && tout[v] <= tout[u]`.',
        sampleInput: '5\n1 2\n1 3\n2 4\n2 5',
        codeSnippet: `#include <iostream>
#include <vector>
using namespace std;

int timer = 0;
void dfs(int u, int p, const vector<vector<int>> &adj,
         vector<int> &tin, vector<int> &tout, vector<int> &sz) {
    tin[u] = ++timer;
    sz[u] = 1;
    for (int v : adj[u]) {
        if (v == p) continue;
        dfs(v, u, adj, tin, tout, sz);
        sz[u] += sz[v];
    }
    tout[u] = timer;
}

int main() {
    int n; cin >> n;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    vector<int> tin(n + 1), tout(n + 1), sz(n + 1);
    dfs(1, 0, adj, tin, tout, sz);
    cout << "Subtree size of 2 = " << sz[2] << ", range = [" << tin[2] << ", " << tout[2] << "]\\n";
    return 0;
}`,
        codeLines: [
          { code: '    tin[u] = ++timer;', meaning: 'Assigns unique preorder index `1..N` when first entering `u`.' },
          { code: '    sz[u] = 1;', meaning: 'Node `u` counts itself (`1`) before summing its children.' },
          { code: '        if (v == p) continue;', meaning: 'Never walk back up to parent `p` in an undirected tree!' },
          { code: '        sz[u] += sz[v];', meaning: 'Post-order accumulation: once child `v` finishes, its subtree size is final.' },
          { code: '    tout[u] = timer;', meaning: 'Notice `tout[u] - tin[u] + 1 == sz[u]` automatically! Subtree `u` equals `[tin[u], tout[u]]`.' },
        ],
        commonMistake: 'Checking `tin[u] < tin[v] && tout[v] < tout[u]` strictly when `u == v` should return `true` (a node is its own ancestor -> use `<=`!).',
        keyTakeaway: 'Euler Tour flattens subtrees into contiguous `[tin[u], tout[u]]` ranges, enabling `O(1)` ancestor checks and prefix/Fenwick subtree queries.',
      },
      {
        id: 'mm-10-3',
        title: 'Binary Tree Traversals, Views & Validating BST Bounds `(lo, hi)`',
        plainEnglishWhy: 'In coding interviews and Placement DSA, Binary Tree & BST problems punish one sneaky trap: checking `node->left->val < node->val < node->right->val` locally FAILS on valid-looking trees whose deeper descendants cross the ancestor limit!',
        analogy: 'Imagine a company hierarchy where every manager passes down an exact `[minSalary, maxSalary]` bracket to each department. Just beating your immediate boss isn’t enough — you must obey EVERY ancestor above you!',
        summary: 'Use `queue` for Level-Order / Left / Right View (`i == 0` / `i == sz - 1` at each level), and pass narrowing `(lo, hi)` bounds using `LLONG_MIN`/`LLONG_MAX` when validating a BST.',
        sampleInput: '10 5 15',
        codeSnippet: `#include <climits>
#include <iostream>
using namespace std;

struct Node {
    long long val;
    Node *left = nullptr, *right = nullptr;
    Node(long long v) : val(v) {}
};

bool isValidBST(Node *u, long long lo, long long hi) {
    if (!u) return true;
    if (u->val <= lo || u->val >= hi) return false;
    return isValidBST(u->left, lo, u->val) && isValidBST(u->right, u->val, hi);
}

int main() {
    long long a, b, c; cin >> a >> b >> c;
    Node *root = new Node(a);
    root->left = new Node(b);
    root->right = new Node(c);
    cout << (isValidBST(root, LLONG_MIN, LLONG_MAX) ? "VALID" : "INVALID") << "\\n";
    return 0;
}`,
        codeLines: [
          { code: 'bool isValidBST(Node *u, long long lo, long long hi) {', meaning: 'Propagates strict `(lo, hi)` interval allowed for every node inside `u`’s subtree.' },
          { code: '    if (!u) return true;', meaning: 'Empty subtree is trivially a valid BST.' },
          { code: '    if (u->val <= lo || u->val >= hi) return false;', meaning: 'Strictly violates an ancestor bound -> NOT a valid BST!' },
          { code: '    return isValidBST(u->left, lo, u->val) && isValidBST(u->right, u->val, hi);', meaning: 'Left child tightens upper ceiling to `u->val`; right child tightens lower floor to `u->val`.' },
          { code: '    cout << (isValidBST(root, LLONG_MIN, LLONG_MAX) ? "VALID" : "INVALID") << "\\n";', meaning: 'Use 64-bit `LLONG_MIN / LLONG_MAX` because node values in tests often equal `INT_MIN` or `INT_MAX`!' },
        ],
        commonMistake: 'Only comparing immediate `left`/`right` children instead of propagating `(lo, hi)`, or using `INT_MIN / INT_MAX` when a node’s value actually equals `2147483647`!',
        keyTakeaway: 'BST validation requires ancestor range `(lo, hi)` in 64-bit bounds, and BFS level-size loops (`for i = 0..q.size()-1`) solve views & level-order cleanly.',
      },
      {
        id: 'mm-10-4',
        title: 'Tree Diameter (2-DFS Algorithm) & Farthest Distance Insight',
        plainEnglishWhy: 'The longest path in a tree doesn’t necessarily pass through node 1! Surprisingly, running just TWO BFS/DFS passes finds the exact diameter and BOTH diameter endpoints in `O(N)`!',
        analogy: 'Pick any arbitrary point inside a tangled rope and pull until one end goes taut (`A`). That taut tip `A` is GUARANTEED to be one of the two farthest tips of the entire rope — pull again from `A` to reach the opposite tip `B`!',
        summary: 'Run DFS/BFS from node 1 to find farthest node `A`; then run DFS/BFS from `A` to find farthest node `B`. Distance `dist(A, B)` is the exact Tree Diameter.',
        sampleInput: '5\n1 2\n2 3\n2 4\n4 5',
        codeSnippet: `#include <iostream>
#include <vector>
using namespace std;

pair<int, int> farthest(int u, int p, int d, const vector<vector<int>> &adj) {
    pair<int, int> best = {d, u};
    for (int v : adj[u]) {
        if (v == p) continue;
        best = max(best, farthest(v, u, d + 1, adj));
    }
    return best;
}

int main() {
    int n; cin >> n;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    int A = farthest(1, 0, 0, adj).second;
    auto [diam, B] = farthest(A, 0, 0, adj);
    cout << "Diameter = " << diam << " (" << A << " <-> " << B << ")\\n";
    return 0;
}`,
        codeLines: [
          { code: '    pair<int, int> best = {d, u};', meaning: 'Tracks `{distance, nodeId}` so `max()` automatically picks the deeper node!' },
          { code: '        best = max(best, farthest(v, u, d + 1, adj));', meaning: 'Recurses down every child branch and keeps highest depth.' },
          { code: '    int A = farthest(1, 0, 0, adj).second;', meaning: 'First DFS from root `1` is proven to hit a true endpoint `A` of SOME diameter!' },
          { code: '    auto [diam, B] = farthest(A, 0, 0, adj);', meaning: 'Second DFS from `A` finds the opposite endpoint `B` and exact diameter length.' },
        ],
        commonMistake: 'Assuming `2-DFS` works on negative edge weights or general cyclic graphs (it ONLY holds on trees / non-negative tree edge weights; for cycles or negative weights use Tree DP / Dijkstra!). Also remember `for (int i = 0..n)` on huge trees (`N = 2e5`) works well on Linux judge stacks, while BFS never risks stack overflow.',
        keyTakeaway: 'For ANY node `u` in a tree, the farthest node from `u` is always one of the diameter endpoints (`A` or `B`) — a huge shortcut for tree-distance problems!',
      },
      {
        id: 'mm-10-5',
        title: 'Lowest Common Ancestor (LCA) via Binary Lifting (`O(log N)` Queries)',
        plainEnglishWhy: 'Climbing one parent step at a time between `(u, v)` takes `O(N)` per query — too slow for `10^5` queries. Precomputing `up[u][j]` (the `2^j`-th ancestor of `u`) climbs ANY distance in 20 binary jumps!',
        analogy: 'Instead of taking stairs one floor at a time, imagine powers-of-two express elevators: `+16 floors`, `+8`, `+4`, `+2`, `+1`. First bring the deeper person up to the same floor, then ride both elevators together stopping right below their meeting floor!',
        summary: 'Fill `up[u][j] = up[up[u][j - 1]][j - 1]`. Lift deeper node `u` until `depth[u] == depth[v]` using bits of `depth[u] - depth[v]`; if `u == v` return `u`, else jump `j = LOG-1..0` whenever `up[u][j] != up[v][j]` and return `up[u][0]`.',
        sampleInput: '5\n1 2\n1 3\n2 4\n2 5\n4 5',
        codeSnippet: `#include <iostream>
#include <vector>
using namespace std;

const int LOG = 18;
void dfsLift(int u, int p, int d, const vector<vector<int>> &adj,
             vector<int> &depth, vector<vector<int>> &up) {
    depth[u] = d;
    up[u][0] = p;
    for (int j = 1; j < LOG; ++j) up[u][j] = up[up[u][j - 1]][j - 1];
    for (int v : adj[u]) if (v != p) dfsLift(v, u, d + 1, adj, depth, up);
}

int lca(int u, int v, const vector<int> &depth, const vector<vector<int>> &up) {
    if (depth[u] < depth[v]) swap(u, v);
    int diff = depth[u] - depth[v];
    for (int j = 0; j < LOG; ++j) if (diff & (1 << j)) u = up[u][j];
    if (u == v) return u;
    for (int j = LOG - 1; j >= 0; --j) {
        if (up[u][j] != up[v][j]) {
            u = up[u][j];
            v = up[v][j];
        }
    }
    return up[u][0];
}`,
        codeLines: [
          { code: '    up[u][0] = p;', meaning: 'Base case: `2^0 = 1`-step ancestor is immediate parent `p` (root sets `p = root`!).' },
          { code: '    for (int j = 1; j < LOG; ++j) up[u][j] = up[up[u][j - 1]][j - 1];', meaning: 'Top-down DP on ancestors: jumping `2^j` steps = two `2^(j-1)` jumps!' },
          { code: '    if (depth[u] < depth[v]) swap(u, v);', meaning: 'Ensures `u` is always the deeper node so we only lift `u`.' },
          { code: '    for (int j = 0; j < LOG; ++j) if (diff & (1 << j)) u = up[u][j];', meaning: 'Raises `u` up by binary decomposition of `diff` until `depth[u] == depth[v]`.' },
          { code: '    if (u == v) return u;', meaning: 'If `v` was already an ancestor of `u`, they met immediately!' },
          { code: '    for (int j = LOG - 1; j >= 0; --j) {', meaning: 'Greedy largest-step climb: ONLY jump if `up[u][j] != up[v][j]` (don’t overshoot past LCA!).' },
          { code: '    return up[u][0];', meaning: 'Both `u` and `v` now sit directly below the LCA, so 1 step up gives `lca(u, v)`!' },
        ],
        commonMistake: 'Setting `up[1][0] = 0` without giving node `0` parent `0` (works if `0` self-loops, OR better: start root `1` with `p = 1` AND guard `depth`!). Also make sure `LOG = 19` for `N <= 2e5` (`2^18 = 262,144`).',
        keyTakeaway: 'Once you have `lca(u, v)`, shortest path length between `u` and `v` is just `depth[u] + depth[v] - 2 * depth[lca(u, v)]`!',
      },
      {
        id: 'mm-10-6',
        title: 'Prefix Trie & Bitwise Binary Trie (Max XOR Pair in `O(30)`)',
        plainEnglishWhy: 'Tries store prefixes character-by-character — OR integers bit-by-bit from MSB `29` down to `0`. A Bitwise Trie turns "find `max(x ^ a[i])` over `10^5` numbers" from `O(N^2)` into `30` branch decisions per query!',
        analogy: 'To maximize `x ^ y` in binary, you want their highest bits to DIFFER (`1 ^ 0 = 1`) as early as possible! At bit `29`, greedily walk toward `bit ^ 1` in the Trie; only walk toward `bit` if the opposite child is missing.',
        summary: 'Represent Trie nodes as `vector<array<int, 2>> nxt` (or `26` for lowercase strings). Walk `b = 29..0` adding `(1 << b)` to `ans` whenever `nxt[cur][want]` exists.',
        sampleInput: '4\n3 10 5 25',
        codeSnippet: `#include <algorithm>
#include <array>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n; cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;

    vector<array<int, 2>> trie(1, {-1, -1});
    auto insert = [&](int x) {
        int cur = 0;
        for (int b = 29; b >= 0; --b) {
            int bit = (x >> b) & 1;
            if (trie[cur][bit] == -1) {
                trie[cur][bit] = trie.size();
                trie.push_back({-1, -1});
            }
            cur = trie[cur][bit];
        }
    };
    auto maxXor = [&](int x) {
        int cur = 0, best = 0;
        for (int b = 29; b >= 0; --b) {
            int bit = (x >> b) & 1, want = bit ^ 1;
            if (trie[cur][want] != -1) {
                best |= (1 << b);
                cur = trie[cur][want];
            } else {
                cur = trie[cur][bit];
            }
        }
        return best;
    };

    int ans = 0;
    insert(a[0]);
    for (int i = 1; i < n; ++i) {
        ans = max(ans, maxXor(a[i]));
        insert(a[i]);
    }
    cout << ans << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    vector<array<int, 2>> trie(1, {-1, -1});', meaning: 'Flat vector-pool Trie (`0` is root) — much faster & leak-free compared to `new Node()`!' },
          { code: '        for (int b = 29; b >= 0; --b) {', meaning: 'MUST traverse MSB -> LSB (`29 -> 0`) so higher powers of 2 take priority!' },
          { code: '            int bit = (x >> b) & 1, want = bit ^ 1;', meaning: 'To get a `1` bit in `x ^ y`, we greedily want `y` to have the OPPOSITE bit!' },
          { code: '            if (trie[cur][want] != -1) {', meaning: 'If an inserted number has that opposite bit, take it and earn `+ (1 << b)`!' },
          { code: '                best |= (1 << b); cur = trie[cur][want];', meaning: 'Turns on bit `b` in our maximum XOR answer.' },
          { code: '            } else cur = trie[cur][bit];', meaning: 'Forced to follow matching bit (`0` in XOR at bit `b`).' },
        ],
        commonMistake: 'Calling `maxXor(a[i])` on an EMPTY trie (inserting `a[0]` or `0` for prefix-XOR subarrays first is mandatory!) or walking bits LSB-to-MSB (`0..29`).',
        keyTakeaway: 'Use `vector<array<int, 2>>` for fast cache-friendly Bitwise Tries; walking MSB->LSB solves max-XOR pairs and max-XOR subarrays (`prefXor`) in `O(30 * N)`.',
      },
    ],
    extraChecks: [
      {
        id: 'mc-10-2',
        kind: 'predict',
        prompt: 'In an Euler Tour (`tin[u] = ++timer` on entry, `tout[u] = timer` on exit), when is node `u` an ancestor of node `v`?',
        code: `// Check whether v lies inside u's subtree`,
        hint: 'Subtree `u` opens at `tin[u]` and closes at `tout[u]`.',
        options: [
          '`tin[u] <= tin[v] && tout[v] <= tout[u]`',
          '`tin[v] <= tin[u] && tout[v] <= tout[u]`',
          '`sz[u] <= sz[v]`',
        ],
        correctIndex: 0,
        explanation: 'Every node in `u`’s subtree enters and exits inside `[tin[u], tout[u]]`, giving an exact `O(1)` ancestor test!',
      },
      {
        id: 'mc-10-3',
        kind: 'spot-bug',
        prompt: 'Why is this classic "Validate BST" code WRONG on `[5, 1, 8, null, null, 3, 9]` (`3` is left child of `8`, under root `5`)?',
        code: `bool badCheck(Node* u) {\n    if (!u) return true;\n    if (u->left && u->left->val >= u->val) return false;\n    if (u->right && u->right->val <= u->val) return false;\n    return badCheck(u->left) && badCheck(u->right);\n}`,
        hint: '`3 < 8` locally at node `8`, yet `3` is in the RIGHT subtree of root `5`!',
        options: [
          'It ignores ancestor limits (`3` is `< root 5` even though it sits in `5`’s right subtree); pass `(lo, hi)` bounds down recursively!',
          'Leaf nodes lack children',
          '`&&` short-circuits too early',
        ],
        correctIndex: 0,
        explanation: 'BST rules constrain ALL descendants against ALL ancestors via shrinking `(lo, hi)` windows.',
      },
      {
        id: 'mc-10-4',
        kind: 'predict',
        prompt: 'What does `depth[u] + depth[v] - 2 * depth[lca(u, v)]` compute in an unweighted tree?',
        code: `// lca(u, v) = Lowest Common Ancestor of u and v`,
        hint: 'Paths from root to `u` and root to `v` share the path from root down to `lca(u, v)`.',
        options: [
          'Exact number of edges on the unique shortest path between `u` and `v`',
          'Sum of subtree sizes below `u` and `v`',
          'Tree diameter',
        ],
        correctIndex: 0,
        explanation: 'Subtracting `2 * depth[lca]` removes the shared root-to-LCA prefix from both depths, leaving exact path length `u <-> v`.',
      },
      {
        id: 'mc-10-5',
        kind: 'predict',
        prompt: 'In Binary Lifting LCA, why do we loop `for (int j = LOG - 1; j >= 0; --j)` instead of `0..LOG-1` when climbing `u` and `v` together?',
        code: `for (int j = LOG - 1; j >= 0; --j) if (up[u][j] != up[v][j]) { u = up[u][j]; v = up[v][j]; }`,
        hint: 'Jumping powers of 2 from largest (`16, 8, 4, 2, 1`) greedily builds ANY binary distance `< LCA` without ever repeating!',
        options: [
          'Any integer distance `D` has a unique binary representation found greedily high-bit-to-low-bit so we stop 1 step below the LCA',
          'To skip visiting `u == v` check',
          'Because `j = 0` runs in `O(N)`',
        ],
        correctIndex: 0,
        explanation: 'Trying largest jumps first mimics binary decomposition of `(height_to_LCA - 1)`, stopping `u` and `v` right below `lca(u, v)` in `O(log N)`.',
      },
      {
        id: 'mc-10-6',
        kind: 'predict',
        prompt: 'When querying a Bitwise Binary Trie to find MAX XOR (`x ^ y`), which bit order MUST we inspect first?',
        code: `// 30-bit positive integers (0 .. 10^9)`,
        hint: '`2^29 = 536,870,912` is larger than ALL lower 29 bits combined (`2^29 - 1`)!',
        options: [
          'Most Significant Bit downward (`b = 29` down to `0`), always preferring opposite bit `bit ^ 1`',
          'Least Significant Bit upward (`b = 0` up to `29`)',
          'Either direction gives the same maximum',
        ],
        correctIndex: 0,
        explanation: 'Winning at bit `29` outweighs every smaller bit combined, so greedy decisions MUST start at the highest bit.',
      },
      {
        id: 'mc-10-code',
        kind: 'mini-code',
        prompt: 'Read `n` and `n - 1` undirected edges of a tree rooted at `1`. Print the subtree size `sub[1] ... sub[n]` space-separated using Tree DFS.',
        code: '// Input: 5 / 1 2 / 1 3 / 2 4 / 2 5  ->  Output: 5 3 1 1 1',
        hint: 'Set `sub[u] = 1`, loop `for (int v : adj[u]) if (v != p) { dfs(v, u); sub[u] += sub[v]; }`.',
        explanation: 'Passing parent `p` prevents walking backward up the undirected tree edge; child subtrees finish before accumulating into `sub[u]`.',
        starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    // Compute sub[1..n] with DFS rooted at 1 and print space-separated
    
    return 0;
}`,
        testCases: [
          { id: 't1', name: '5-node tree', input: '5\n1 2\n1 3\n2 4\n2 5\n', expectedOutput: '5 3 1 1 1' },
          { id: 't2', name: '4-node star', input: '4\n1 2\n1 3\n1 4\n', expectedOutput: '4 1 1 1' },
          { id: 't3', name: 'Single root node', input: '1\n', expectedOutput: '1', hidden: true },
        ],
      },
    ],
  },

  'm11-graphs': {
    extraPrerequisites: [
      {
        symbol: '0-1 BFS (deque) vs Dijkstra',
        meaning: 'If edge weights are ONLY `0` and `1`, a `deque` solves Shortest Path in `O(V + E)` (push `0`-weight edge to `front`, `1`-weight edge to `back`) — no log factor needed!',
        example: 'if (w == 0) dq.push_front(v); else dq.push_back(v);',
      },
      {
        symbol: 'if (d > dist[u]) continue;',
        meaning: 'Dijkstra Stale-Entry Guard: without checking `d > dist[u]` after popping from the min-heap, dense graphs re-scan `adj[u]` repeatedly and TLE!',
        example: 'auto [d, u] = pq.top(); pq.pop(); if (d > dist[u]) continue;',
      },
      {
        symbol: 'Floyd-Warshall Loop Order: k -> i -> j',
        meaning: 'Intermediate vertex `k` MUST be the outermost loop in All-Pairs Shortest Path DP `d[i][j] = min(d[i][j], d[i][k] + d[k][j])`!',
        example: 'for (int k = 1; k <= n; ++k) for (int i = 1; i <= n; ++i) for (int j = 1; j <= n; ++j) ...',
      },
    ],
    masteryMap: [
      {
        pattern: 'BFS & Multi-Source BFS (Grid / Unweighted Shortest Path)',
        triggerSignal: 'Unweighted shortest distance OR spread from `K` simultaneous sources (rotting oranges, fire)',
        complexity: 'O(V + E)',
        keyPitfall: 'Marking `vis[v] = 1` WHEN POPPING instead of WHEN PUSHING causes exponential duplicate pushes into `queue`!',
      },
      {
        pattern: 'DFS Components, Bipartite Coloring & Directed vs Undirected Cycles',
        triggerSignal: 'Count islands, split into 2 conflict-free teams (`color ^ 1`), detect graph cycle',
        complexity: 'O(V + E)',
        keyPitfall: 'Using undirected `v != parent` cycle logic on a DIRECTED graph! Directed graphs need 3-state `vis[u]` (`0 = unvisited, 1 = on recursion stack, 2 = done`)!',
      },
      {
        pattern: "Topological Sort (Kahn's BFS) & DP on DAGs",
        triggerSignal: 'Task prerequisites, build order, find directed cycle, longest path in DAG',
        complexity: 'O(V + E)',
        keyPitfall: 'Forgetting to check `topo.size() < n` after BFS (which cleanly detects a cycle in directed graphs!).',
      },
      {
        pattern: 'Dijkstra & 0-1 BFS (Weighted Shortest Path)',
        triggerSignal: 'Non-negative edge weights (`w >= 0` -> Dijkstra `O(E log V)`; `w in {0, 1}` -> `0-1 BFS`)',
        complexity: 'O(E log V) / O(V + E)',
        keyPitfall: 'Using `int` for `dist[]` (`10^5 * 10^9 = 10^14`!) or forgetting `if (d > dist[u]) continue;`. Never use Dijkstra with negative weights!',
      },
      {
        pattern: 'Bellman-Ford & Floyd-Warshall',
        triggerSignal: 'Negative edge weights / negative cycle detection (`V <= 500` or `V*E <= 1e7`) or All-Pairs (`N <= 400`)',
        complexity: 'O(V * E) / O(N^3)',
        keyPitfall: 'Putting `k` inside `i, j` in Floyd-Warshall silently gives wrong answers; remember to initialize `dist[i][i] = 0` and check `INF` overflow (`d[i][k] < INF && d[k][j] < INF`).',
      },
      {
        pattern: "DSU (Path Compression + Size) & Kruskal's MST",
        triggerSignal: 'Dynamic connectivity, offline queries, minimum cost spanning tree',
        complexity: 'O(E log E) / O(alpha(N)) per op',
        keyPitfall: 'Calling `unite(u, v)` without first doing `u = find(u); v = find(v);` breaks parent pointers!',
      },
    ],
    extraLessons: [
      {
        id: 'mm-11-2',
        title: 'Multi-Source BFS & 4-Direction Grid Traversal (`dx/dy`)',
        plainEnglishWhy: 'When fire spreads from 10 cells at once or zombies infect from 50 tiles simultaneously, running 50 separate BFS loops hits TLE. Pushing ALL starting nodes with `dist = 0` before the `while` loop solves it in ONE `O(N * M)` pass!',
        analogy: 'Dropping 50 pebbles into a pond at the exact same instant creates expanding ripples that meet smoothly — the BFS queue pops distance 0, then 1, then 2 automatically, so the first time ANY tile is reached is its true distance from the closest source!',
        summary: 'Initialize `dist` to `-1`, push ALL sources with `dist[r][c] = 0`, iterate `dr/dc` directions `{-1, 1, 0, 0}`, and ALWAYS set `dist[nr][nc] = dist[r][c] + 1` BEFORE pushing to `queue`!',
        sampleInput: '3 4\n0 1 1 0\n1 1 2 1\n0 0 1 0',
        codeSnippet: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int n, m; cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m)), dist(n, vector<int>(m, -1));
    queue<pair<int, int>> q;
    for (int r = 0; r < n; ++r) {
        for (int c = 0; c < m; ++c) {
            cin >> g[r][c];
            if (g[r][c] == 2) { dist[r][c] = 0; q.push({r, c}); }
        }
    }
    int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    while (!q.empty()) {
        auto [r, c] = q.front(); q.pop();
        for (int k = 0; k < 4; ++k) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
            if (g[nr][nc] != 1 || dist[nr][nc] != -1) continue;
            dist[nr][nc] = dist[r][c] + 1;
            q.push({nr, nc});
        }
    }
    cout << "BFS complete\\n";
    return 0;
}`,
        codeLines: [
          { code: '            if (g[r][c] == 2) { dist[r][c] = 0; q.push({r, c}); }', meaning: 'Seeds EVERY source into the same queue at distance `0` before starting BFS.' },
          { code: '    int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};', meaning: 'Clean 4-direction offset array replaces 4 repetitive copy-pasted `if` blocks!' },
          { code: '            if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;', meaning: 'Bounds guard FIRST before reading `g[nr][nc]`!' },
          { code: '            if (g[nr][nc] != 1 || dist[nr][nc] != -1) continue;', meaning: 'Skip obstacles/walls AND skip cells already reached (`dist != -1` acts as `visited`)!' },
          { code: '            dist[nr][nc] = dist[r][c] + 1; q.push({nr, nc});', meaning: 'CRITICAL: mark `dist` BEFORE `q.push` so two neighbors never push the same tile twice!' },
        ],
        commonMistake: 'Marking `vis[r][c] = true` AFTER `q.pop()` instead of BEFORE `q.push()` — on a grid, nodes get pushed diagonally exponentially many times causing Memory Limit / TLE!',
        keyTakeaway: 'Push all sources at `dist = 0`, iterate `dr/dc`, and mark visited/distance the instant you push onto the queue.',
      },
      {
        id: 'mm-11-3',
        title: 'Bipartite 2-Coloring & Undirected vs Directed Cycle Detection',
        plainEnglishWhy: 'Checking "does this graph have a cycle?" works COMPLETELY DIFFERENTLY on directed vs undirected graphs! On a directed graph (`1 -> 2, 1 -> 3, 2 -> 3`), `3` gets visited twice WITHOUT forming a cycle — so you MUST distinguish "currently on active path" vs "already finished"!',
        analogy: 'In an undirected hallway maze, touching ANY visited room other than the immediate parent you just stepped from means a cycle. In a one-way street city (directed), crossing an old dead-end street (`state = 2`) is safe — a cycle only exists if you bump back into a street with active breadcrumbs (`state = 1`)!',
        summary: 'For Directed Cycles, use 3-color `state[u]`: `0` = unvisited, `1` = on current recursion stack, `2` = completely finished; seeing `state[v] == 1` proves a directed cycle. For Bipartite checks, assign `color[v] = color[u] ^ 1` and verify no neighbor shares a color.',
        sampleInput: '4 4\n1 2\n2 3\n3 4\n4 2',
        codeSnippet: `#include <iostream>
#include <vector>
using namespace std;

bool hasDirCycle(int u, const vector<vector<int>> &adj, vector<int> &state) {
    state[u] = 1; // entering active DFS call stack
    for (int v : adj[u]) {
        if (state[v] == 1) return true; // back-edge to active ancestor!
        if (state[v] == 0 && hasDirCycle(v, adj, state)) return true;
    }
    state[u] = 2; // finished subtree
    return false;
}

int main() {
    int n, m; cin >> n >> m;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; ++i) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v);
    }
    vector<int> state(n + 1, 0);
    bool cyc = false;
    for (int i = 1; i <= n; ++i)
        if (state[i] == 0 && hasDirCycle(i, adj, state)) cyc = true;
    cout << (cyc ? "CYCLE" : "DAG") << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    state[u] = 1; // entering active DFS call stack', meaning: 'Node `u` is currently an ancestor on our active DFS path.' },
          { code: '        if (state[v] == 1) return true;', meaning: 'Found an edge jumping backward into an ancestor on the SAME active path -> Cycle!', state: 'Back-edge!' },
          { code: '        if (state[v] == 0 && hasDirCycle(v, adj, state)) return true;', meaning: 'If `state[v] == 2`, that branch already finished safely without leading back to `u`, so ignore it.' },
          { code: '    state[u] = 2; // finished subtree', meaning: 'Leave `1` -> `2` on exit so later paths entering `u` don’t falsely claim a cycle!' },
          { code: '    for (int i = 1; i <= n; ++i)', meaning: 'Always loop all nodes `1..n` so disconnected components aren’t skipped!' },
        ],
        commonMistake: 'Checking cycles with a single `bool vis[]` on directed graphs (cross-edges look like cycles!) or forgetting to loop `for (int i = 1..n)` for disconnected components in DFS/Bipartite.',
        keyTakeaway: 'Undirected cycles use `(u, parent)` + `vis`; Directed cycles require 3 states (`0/1/2`); Bipartite checks `color[v] = color[u] ^ 1` across every component.',
      },
      {
        id: 'mm-11-4',
        title: "Topological Sort (Kahn's Algorithm) & Longest Path / DP on DAGs",
        plainEnglishWhy: 'Whenever tasks have dependencies ("complete `u` before `v`") and you need a valid execution order — or want to run DP without recursion on a Directed Acyclic Graph — Kahn’s `in-degree` BFS processes nodes strictly in dependency order!',
        analogy: 'Only unlock courses whose prerequisite count (`indeg[u]`) hits `0`. Each time you finish a course, erase its outgoing arrows (`--indeg[v]`) and enqueue any newly unlocked `0`-prerequisite courses.',
        summary: 'Compute `indeg[v]++` for every directed edge `u -> v`. Push all `indeg == 0` nodes into `queue` (use a Min-Heap for lexicographically smallest topo order!). Pop `u`, append to `topo`, decrement `indeg[v]`. If `topo.size() < n`, a cycle exists!',
        sampleInput: '4 4\n1 2\n1 3\n2 4\n3 4',
        codeSnippet: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int n, m; cin >> n >> m;
    vector<vector<int>> adj(n + 1);
    vector<int> indeg(n + 1, 0), dp(n + 1, 0);
    for (int i = 0; i < m; ++i) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v);
        indeg[v]++;
    }
    queue<int> q;
    for (int i = 1; i <= n; ++i) if (indeg[i] == 0) q.push(i);
    vector<int> topo;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        topo.push_back(u);
        for (int v : adj[u]) {
            dp[v] = max(dp[v], dp[u] + 1); // Longest DAG path ending at v!
            if (--indeg[v] == 0) q.push(v);
        }
    }
    if ((int)topo.size() < n) cout << "IMPOSSIBLE (Cycle)\\n";
    else cout << "Topological length " << topo.size() << ", max path edges " << dp[topo.back()] << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '        adj[u].push_back(v); indeg[v]++;', meaning: 'Counts how many prerequisites must finish before `v` can run.' },
          { code: '    for (int i = 1; i <= n; ++i) if (indeg[i] == 0) q.push(i);', meaning: 'Every node with 0 prerequisites can start immediately.' },
          { code: '        topo.push_back(u);', meaning: 'Appends `u` into valid topological sequence.' },
          { code: '            dp[v] = max(dp[v], dp[u] + 1);', meaning: 'Because every parent of `u` already ran, `dp[u]` is final and safely relaxes `dp[v]`!' },
          { code: '            if (--indeg[v] == 0) q.push(v);', meaning: 'Only push `v` once ALL of its incoming dependencies have completed.' },
          { code: '    if ((int)topo.size() < n) cout << "IMPOSSIBLE (Cycle)\\n";', meaning: 'Nodes trapped in a cycle never hit `indeg == 0`, so `topo.size() < n` catches directed cycles cleanly!' },
        ],
        commonMistake: 'Running `queue<int>` instead of `priority_queue<int, vector<int>, greater<int>>` when asked for the lexicographically smallest topological order, or forgetting `topo.size() < n` cycle detection.',
        keyTakeaway: "Kahn's BFS finds topological order, catches directed cycles, AND gives exact bottom-up ordering for DP on any DAG.",
      },
      {
        id: 'mm-11-5',
        title: "Dijkstra's Shortest Path (`long long`, Stale Guard) & 0-1 BFS",
        plainEnglishWhy: 'Dijkstra’s is the #1 weighted shortest-path algorithm in contests, yet beginners get TLE or WA from TWO tiny mistakes: missing `if (d > dist[u]) continue;` (causing quadratic blowup) and overflowing `int` when path sums exceed `2e9`!',
        analogy: 'When a city opens a new shortcut making `dist[u]` smaller, an older stale ticket for `u` might still sit in the priority queue. Checking `if (d > dist[u]) continue;` shreds stale tickets on sight instead of re-relaxing all outgoing roads!',
        summary: 'Initialize `dist(n+1, INF)` (`const long long INF = 1e18`), push `{0, src}` into Min-Heap `{dist, node}`. Pop `(d, u)`, skip `if (d > dist[u]) continue;`, relax `dist[u] + w < dist[v]`. When weights are `{0, 1}`, swap Min-Heap for a `deque`!',
        sampleInput: '4 4\n1 2 5\n1 3 1\n3 2 2\n2 4 3',
        codeSnippet: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    int n, m; cin >> n >> m;
    vector<vector<pair<int, long long>>> adj(n + 1);
    for (int i = 0; i < m; ++i) {
        int u, v; long long w; cin >> u >> v >> w;
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }
    const long long INF = 1e18;
    vector<long long> dist(n + 1, INF);
    using P = pair<long long, int>;
    priority_queue<P, vector<P>, greater<P>> pq;
    dist[1] = 0; pq.push({0, 1});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue; // MANDATORY stale guard!
        for (auto &[v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    cout << (dist[n] >= INF ? -1 : dist[n]) << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    const long long INF = 1e18;', meaning: 'Always use `long long` (`1e18`) because `10^5` edges of weight `10^9` reach `10^14`!' },
          { code: '    using P = pair<long long, int>;', meaning: 'Put DISTANCE first (`{d, u}`) so Min-Heap orders by shortest distance!' },
          { code: '    priority_queue<P, vector<P>, greater<P>> pq;', meaning: 'Min-Heap popping smallest `{distance, node}` first.' },
          { code: '        if (d > dist[u]) continue; // MANDATORY stale guard!', meaning: 'Without this 1-line check, dense graphs expand stale entries `O(E)` times per vertex -> TLE!' },
          { code: '            if (dist[u] + w < dist[v]) {', meaning: 'Edge relaxation (only valid when ALL `w >= 0`!).' },
        ],
        commonMistake: 'Putting `{node, dist}` instead of `{dist, node}` in the heap pair (pops smallest node ID instead of shortest distance!), omitting `if (d > dist[u]) continue;`, or running Dijkstra on negative edge weights.',
        keyTakeaway: 'Dijkstra = `{dist, u}` Min-Heap + `long long 1e18` + `if (d > dist[u]) continue;`; for `{0, 1}` weights, 0-1 `deque` is even faster (`O(V + E)`).',
      },
      {
        id: 'mm-11-6',
        title: "DSU + Kruskal's MST + Negative-Cycle Bellman-Ford & Floyd-Warshall",
        plainEnglishWhy: 'What if edge weights CAN be negative (Bellman-Ford), you need ALL-pairs distances (Floyd-Warshall), or you must connect all cities with minimum cable cost (DSU + Kruskal)? Every major graph algorithm has a 10-line CP template!',
        analogy: 'DSU maintains teams by merging smaller groups into larger leaders while flattening parent links (`find(x)`). Kruskal simply sorts roads cheapest-first and merges disjoint cities. Floyd-Warshall lets shortest paths unlock intermediate hub `k` one city at a time (`k` outermost!).',
        summary: 'Use `find(u) == find(v)` + union-by-size in `O(alpha(N))`; Kruskal sorts edges by weight; Bellman-Ford relaxes all edges `V-1` times (+ 1 pass for negative cycle); Floyd-Warshall puts `k` OUTSIDE `i` and `j`.',
        sampleInput: '4 5\n1 2 1\n2 3 2\n3 4 3\n1 4 10\n2 4 4',
        codeSnippet: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <tuple>
#include <vector>
using namespace std;

struct DSU {
    vector<int> p, sz;
    DSU(int n) : p(n + 1), sz(n + 1, 1) { iota(p.begin(), p.end(), 0); }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        p[b] = a; sz[a] += sz[b];
        return true;
    }
};

int main() {
    int n, m; cin >> n >> m;
    vector<tuple<long long, int, int>> edges(m);
    for (auto &[w, u, v] : edges) cin >> u >> v >> w;
    sort(edges.begin(), edges.end());
    DSU dsu(n);
    long long mst = 0; int used = 0;
    for (auto &[w, u, v] : edges) {
        if (dsu.unite(u, v)) { mst += w; used++; }
    }
    cout << (used == n - 1 ? mst : -1) << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    DSU(int n) : p(n + 1), sz(n + 1, 1) { iota(p.begin(), p.end(), 0); }', meaning: 'Initializes each vertex as its own size-1 component (`p[i] = i`).' },
          { code: '    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }', meaning: 'Path compression flattens trees so repeated queries run in nearly `O(1)`!' },
          { code: '        if (sz[a] < sz[b]) swap(a, b);', meaning: 'Union by size attaches smaller tree onto larger tree.' },
          { code: '    sort(edges.begin(), edges.end());', meaning: 'Kruskal sorts tuples `{w, u, v}` ascending by `w` automatically!' },
          { code: '        if (dsu.unite(u, v)) { mst += w; used++; }', meaning: 'Adds cheapest edge that connects two previously disconnected components.' },
          { code: '    cout << (used == n - 1 ? mst : -1) << "\\n";', meaning: 'Check `used == n - 1` in case graph wasn’t connected!' },
        ],
        commonMistake: 'Returning `p[x] = find(p[x])` without first resolving `a = find(a); b = find(b);` inside `unite`, OR omitting `used == n - 1` check when MST isn’t guaranteed connected.',
        keyTakeaway: 'DSU + Kruskal solves MST & dynamic component merges cleanly; use Bellman-Ford for negative cycles and `for (k) for (i) for (j)` for `N <= 400` all-pairs shortest paths.',
      },
    ],
    extraChecks: [
      {
        id: 'mc-11-2',
        kind: 'spot-bug',
        prompt: 'Why can this BFS solution get TLE / MLE on a dense `1000 x 1000` grid?',
        code: `while (!q.empty()) {\n    auto [r, c] = q.front(); q.pop();\n    if (vis[r][c]) continue;\n    vis[r][c] = true;\n    for (each neighbor nr, nc) if (!vis[nr][nc]) q.push({nr, nc});\n}`,
        hint: 'When do two adjacent visited tiles push the SAME `(nr, nc)` into `q`?',
        options: [
          '`vis[nr][nc]` is not set BEFORE `q.push`, so the same tile gets queued repeatedly before popping',
          '`queue` is slower than `vector`',
          'Grid size `1000 x 1000` exceeds `BFS` bounds',
        ],
        correctIndex: 0,
        explanation: 'ALWAYS mark `vis[nr][nc] = true` (or set `dist[nr][nc]`) AT PUSH TIME, never after popping!',
      },
      {
        id: 'mc-11-3',
        kind: 'predict',
        prompt: 'Why does Floyd-Warshall FAIL if you accidentally loop `i` -> `j` -> `k` instead of `k` -> `i` -> `j`?',
        code: `for (int i = 1; i <= n; ++i)\n  for (int j = 1; j <= n; ++j)\n    for (int k = 1; k <= n; ++k)\n      d[i][j] = min(d[i][j], d[i][k] + d[k][j]);`,
        hint: 'When computing `d[1][4]`, `d[1][3]` might not yet include paths routed through vertex `2`!',
        options: [
          'Because `k` is the DP stage ("shortest path using intermediate nodes `<= k`"); it must advance OUTSIDE `i` and `j` so subpaths are finalized first',
          '`min` overflows `long long`',
          '`d[k][k]` must be `INF`',
        ],
        correctIndex: 0,
        explanation: 'Floyd-Warshall is DP where `k` is the phase transition; `k` MUST be the outer loop!',
      },
      {
        id: 'mc-11-4',
        kind: 'spot-bug',
        prompt: 'In Dijkstra, what happens on a dense graph if you delete `if (d > dist[u]) continue;`?',
        code: `auto [d, u] = pq.top(); pq.pop();\n// missing: if (d > dist[u]) continue;`,
        hint: 'Suppose vertex `u` is relaxed and pushed 1000 times with decreasing distances, and `u` has 1000 neighbors.',
        options: [
          'Every outdated stale tuple inside `pq` scans all neighbors of `u`, causing Time Limit Exceeded (`O(E^2)` worst case)',
          'Shortest distances become negative',
          '`pq.top()` throws an exception',
        ],
        correctIndex: 0,
        explanation: 'Skipping stale heap entries keeps total edge scans strictly bounded by `O(E)`.',
      },
      {
        id: 'mc-11-5',
        kind: 'predict',
        prompt: "After running Kahn's Topological Sort BFS on `n = 6` nodes, `topo.size() == 4`. What does that prove?",
        code: `if (topo.size() < n) { ... }`,
        hint: 'Which nodes can NEVER drop to `indegree == 0`?',
        options: [
          'The directed graph contains at least one cycle (the remaining 2+ nodes are locked in circular dependencies)',
          'The graph is disconnected',
          'All edge weights are equal',
        ],
        correctIndex: 0,
        explanation: 'Every DAG can be completely topologically ordered (`topo.size() == n`). Leftover non-zero in-degrees guarantee a directed cycle.',
      },
      {
        id: 'mc-11-6',
        kind: 'predict',
        prompt: 'You have an undirected graph where edge weights are strictly `0` or `1`, and `N, M = 2e5`. Which algorithm finds shortest paths fastest?',
        code: `// Weights w in {0, 1}`,
        hint: 'Can you replace the `O(log V)` priority queue with an `O(1)` container?',
        options: [
          '0-1 BFS using `deque` (`push_front` on weight `0`, `push_back` on weight `1`) in `O(V + E)`',
          'Floyd-Warshall in `O(V^3)`',
          'Standard unweighted `queue` BFS ignoring weights',
        ],
        correctIndex: 0,
        explanation: '0-1 BFS keeps the deque sorted by distance `{d, d+1}` in linear `O(V + E)` time!',
      },
      {
        id: 'mc-11-code',
        kind: 'mini-code',
        prompt: 'Read `n`, `m`, and `m` undirected unweighted edges (`1..n`). Run BFS from node `1` and print the shortest edge distance to node `n` (or `-1` if unreachable).',
        code: '// Input: 4 4 / 1 2 / 2 3 / 3 4 / 1 3  ->  Output: 2',
        hint: 'Create `vector<int> dist(n + 1, -1);`, set `dist[1] = 0; q.push(1);`, and set `dist[v] = dist[u] + 1` right when pushing unvisited `v` (`dist[v] == -1`).',
        explanation: 'Level-by-level BFS visits nodes in non-decreasing distance from source `1`, guaranteeing `dist[n]` is shortest!',
        starterCode: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    // Run BFS from 1 and print dist[n] (or -1)
    
    return 0;
}`,
        testCases: [
          { id: 't1', name: 'Shortcut edge', input: '4 4\n1 2\n2 3\n3 4\n1 3\n', expectedOutput: '2' },
          { id: 't2', name: 'Disconnected target', input: '4 2\n1 2\n2 3\n', expectedOutput: '-1' },
          { id: 't3', name: 'Single node n=1', input: '1 0\n', expectedOutput: '0', hidden: true },
        ],
      },
    ],
  },

  'm12-dp': {
    extraPrerequisites: [
      {
        symbol: '0/1 vs Unbounded Loop Order',
        meaning: '**0/1 Knapsack** iterates `w` **BACKWARD** (`W -> wt[i]`) so item `i` is used at most ONCE; **Unbounded Coin Change** iterates `w` **FORWARD** (`wt[i] -> W`) so item `i` can be reused!',
        example: 'for (int w = W; w >= wt; --w) dp[w] = max(dp[w], dp[w - wt] + val);',
      },
      {
        symbol: 'Combinations vs Permutations Loop Order',
        meaning: 'Coin Change ways: **coins outer, sum inner** counts unique SETS (`1+2 == 2+1`); **sum outer, coins inner** counts ORDERED SEQUENCES (`1+2 != 2+1`)!',
        example: '// Outer=sum -> ordered permutations; Outer=coin -> unordered combinations',
      },
      {
        symbol: 'Interval DP Outer Loop = length',
        meaning: 'For Range DP `dp[l][r]`, NEVER loop `l` from `0..n` and `r` from `l..n`! Shorter intervals `[l+1..r]` and `[l..k]` aren’t computed yet! Loop **`len = 2..n`** on the outside!',
        example: 'for (int len = 2; len <= n; ++len) for (int l = 0; l + len - 1 < n; ++l)',
      },
    ],
    masteryMap: [
      {
        pattern: '1D Linear DP & Rolling Variables',
        triggerSignal: 'Climbing/Frog steps, House Robber, Decode Ways, Partition count',
        complexity: 'O(N * Choices), O(1) or O(N) space',
        keyPitfall: 'Forgetting base cases (`dp[0]`, `dp[1]`) or modular addition (`% MOD`).',
      },
      {
        pattern: '2D Grid DP + Row Compression (`O(M)` space)',
        triggerSignal: 'Unique paths, obstacle grids, min path sum, Dungeon/Cherry variants',
        complexity: 'O(N * M), O(M) space',
        keyPitfall: 'Not checking if start/end cells contain obstacles (`dp[0][0] = 0`).',
      },
      {
        pattern: '0/1 Knapsack, Subset Sum & Coin Change (Comb vs Perm)',
        triggerSignal: 'Reach sum `S`, maximize value in capacity `W`, partition equal subset sum',
        complexity: 'O(N * W)',
        keyPitfall: 'Wrong `w` direction (forward reuses items!) or wrong outer/inner order (permutations vs combinations!).',
      },
      {
        pattern: 'String / Two-Sequence DP (LCS, Edit Distance, Palindromes)',
        triggerSignal: 'Transform string A -> B, longest common/palindromic subsequence',
        complexity: 'O(N * M)',
        keyPitfall: 'Off-by-one between 1-indexed `dp[i][j]` (prefix lengths `0..n`) and 0-indexed `s[i - 1]`!',
      },
      {
        pattern: 'LIS (`O(N^2)` & `O(N log N)` Patience `lower_bound`)',
        triggerSignal: 'Longest Increasing / Non-Decreasing Subsequence (`N <= 2e5`)',
        complexity: 'O(N log N)',
        keyPitfall: 'Using `lower_bound` (strictly increasing `<`) vs `upper_bound` (non-decreasing `<=`)!',
      },
      {
        pattern: 'Interval / Range DP (`dp[l][r]`)',
        triggerSignal: 'Burst balloons, matrix chain, merge stones, optimal bracket/palindrome split (`N <= 400`)',
        complexity: 'O(N^3)',
        keyPitfall: 'Iterating `(l, r)` row-by-row instead of increasing `len = 2..n` causes uncomputed subranges!',
      },
      {
        pattern: 'Tree DP & Bitmask DP (`N <= 20`)',
        triggerSignal: '`dp[u][0/1]` on tree without parent constraint, OR `dp[mask][last]` / Hamilton tour / assignment (`N <= 20`)',
        complexity: 'O(N) for Tree DP / O(N^2 * 2^N) for Bitmask DP',
        keyPitfall: 'Double-counting edges in Tree DP or forgetting `1 << i` bit checks in Bitmask DP.',
      },
    ],
    extraLessons: [
      {
        id: 'mm-12-2',
        title: '1D Linear DP & Rolling Space Optimization (Top-Down vs Bottom-Up)',
        plainEnglishWhy: 'Recursive Memoization (`if (memo[i] != -1) return memo[i];`) follows intuition straight from the recurrence, while Bottom-Up (`for (int i = 1..n)`) avoids recursion limits and compresses `O(N)` memory down to two rolling variables `prev1, prev2`!',
        analogy: 'To climb stairs where you only step from `i - 1` or `i - 2`, you never need a 100,000-element notebook — just keep two sticky notes tracking the last two steps!',
        summary: 'Define `dp[i]` in plain English first, write the transition checking bounds (`i - k >= 0`), and keep only the previous `K` states when `dp[i]` only depends on `[i-K..i-1]`.',
        sampleInput: '5\n2 7 9 3 1',
        codeSnippet: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n; cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;

    // House Robber / Max Non-Adjacent Sum in O(1) extra space!
    long long prev2 = 0, prev1 = 0;
    for (int i = 0; i < n; ++i) {
        long long take = a[i] + prev2;
        long long skip = prev1;
        long long cur = max(take, skip);
        prev2 = prev1;
        prev1 = cur;
    }
    cout << prev1 << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    long long prev2 = 0, prev1 = 0;', meaning: '`prev1` = `dp[i - 1]` (best up to previous item); `prev2` = `dp[i - 2]`.' },
          { code: '        long long take = a[i] + prev2;', meaning: 'If we pick `a[i]`, we cannot pick `i - 1`, so add best from `i - 2`.' },
          { code: '        long long skip = prev1;', meaning: 'If we skip `a[i]`, best remains `dp[i - 1]`.' },
          { code: '        long long cur = max(take, skip);', meaning: 'Optimal choice ending at index `i`.' },
          { code: '        prev2 = prev1; prev1 = cur;', meaning: 'Slide rolling window forward one step in `O(1)` memory!' },
        ],
        commonMistake: 'Initializing `memo[]` with `0` when DP values themselves can legitimately be `0` (causes `O(2^N)` recomputation -> TLE!). Always initialize `memo` with `-1` or keep a separate `vis[]` array.',
        keyTakeaway: 'When using Memoization, never use a valid DP outcome (like `0`) as your uncomputed sentinel; when tabulating, roll dependencies down to `O(1)` memory.',
      },
      {
        id: 'mm-12-3',
        title: '2D Grid DP & `O(M)` Row Compression',
        plainEnglishWhy: 'Grid DP problems ("count paths / min cost from `(0, 0)` to `(n-1, m-1)`") show up in almost every Div. 2 contest and interview. Since row `r` ONLY reads row `r - 1` (above) and `c - 1` (left), one 1D `dp[m]` array computes the entire grid!',
        analogy: 'As you scan row `r` left-to-right, `dp[c]` BEFORE updating still holds the cell directly ABOVE (`r - 1, c`), while `dp[c - 1]` ALREADY holds the newly updated cell to the LEFT (`r, c - 1`)!',
        summary: 'Use `if (grid[r][c] == OBSTACLE) dp[c] = 0; else if (c > 0) dp[c] = (dp[c] + dp[c - 1]) % MOD;` sweeping row-by-row in `O(M)` memory.',
        sampleInput: '3 3\n0 0 0\n0 1 0\n0 0 0',
        codeSnippet: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m; cin >> n >> m;
    const long long MOD = 1000000007;
    vector<long long> dp(m, 0);
    for (int r = 0; r < n; ++r) {
        for (int c = 0; c < m; ++c) {
            int blocked; cin >> blocked;
            if (blocked) dp[c] = 0;
            else if (r == 0 && c == 0) dp[c] = 1;
            else if (c > 0) dp[c] = (dp[c] + dp[c - 1]) % MOD;
        }
    }
    cout << dp[m - 1] << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '            if (blocked) dp[c] = 0;', meaning: 'If `(r, c)` has an obstacle, 0 paths can pass through it — clears any value from row `r - 1`!' },
          { code: '            else if (r == 0 && c == 0) dp[c] = 1;', meaning: 'Starting cell has 1 path iff it is unblocked!' },
          { code: '            else if (c > 0) dp[c] = (dp[c] + dp[c - 1]) % MOD;', meaning: '`dp[c]` already holds paths from `(r - 1, c)` (above); adding `dp[c - 1]` adds paths from `(r, c - 1)` (left)!' },
        ],
        commonMistake: 'Using `dp[0][0] = 1` unconditionally even when cell `(0, 0)` itself is blocked (`1`), or forgetting `% MOD` inside the inner addition.',
        keyTakeaway: 'Sweeping left-to-right across a 1D `dp[m]` naturally blends `above` (old `dp[c]`) and `left` (new `dp[c - 1]`) in `O(M)` space.',
      },
      {
        id: 'mm-12-4',
        title: '0/1 Knapsack vs Unbounded Coin Change — Why Loop Direction & Order Matter!',
        plainEnglishWhy: 'Three classic DP problems look almost identical — yet changing a single `for` loop direction or swapping outer/inner loops flips between: (1) use item ONCE (`0/1 Knapsack`), (2) UNORDERED coin sets, and (3) ORDERED coin permutations!',
        analogy: 'Looping capacity `W -> wt` uses only the previous row (`dp[w - wt]` hasn’t included item `i` yet -> 0/1!). Looping `wt -> W` reads the ALREADY-updated row (`dp[w - wt]` may already contain item `i` -> unlimited reuse!). And Coin-Outer builds each coin type in order (`{1, 2}` counted once), whereas Sum-Outer lets any coin end any sum (`1+2` AND `2+1` counted separately)!',
        summary: '0/1 Knapsack -> `w` downward (`W -> wt[i]`). Unbounded Combinations -> `coins` outer, `s` upward (`c -> S`). Ordered Coin Permutations -> `s` outer (`1..S`), `coins` inner.',
        sampleInput: '3 5\n1 2 5',
        codeSnippet: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, S; cin >> n >> S;
    vector<int> coins(n);
    for (int &c : coins) cin >> c;

    // A) Unordered Combinations (coins outer, sum forward)
    vector<long long> comb(S + 1, 0), perm(S + 1, 0);
    comb[0] = perm[0] = 1;
    for (int c : coins)
        for (int s = c; s <= S; ++s) comb[s] += comb[s - c];

    // B) Ordered Permutations (sum outer, coins inner)
    for (int s = 1; s <= S; ++s)
        for (int c : coins) if (s >= c) perm[s] += perm[s - c];

    cout << "Combinations = " << comb[S] << ", Ordered Ways = " << perm[S] << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    comb[0] = perm[0] = 1;', meaning: 'Base case: exact 1 way to make sum `0` (pick no coins).' },
          { code: '    for (int c : coins)', meaning: 'A) Processing one coin value completely before moving to the next prevents `{2, 1}` after `{1, 2}`!' },
          { code: '        for (int s = c; s <= S; ++s) comb[s] += comb[s - c];', meaning: 'Forward sum `c -> S` allows reusing coin `c` unlimited times (or reverse `S -> c` to limit each item to 0/1!).' },
          { code: '    for (int s = 1; s <= S; ++s)', meaning: 'B) Sum outer lets ANY coin come last at EVERY sum `s`, generating all distinct ordered sequences.' },
        ],
        commonMistake: 'Swapping the loops blindly on Coin Combinations (`5` with `[1, 2]` gives `8` ordered ways instead of `3` combinations!) or running 0/1 Knapsack with forward `w` (allows picking the same item multiple times!).',
        keyTakeaway: 'Downward `w` = at most once (0/1); Upward `w` + coin-outer = unbounded combinations; Sum-outer + upward = ordered permutations.',
      },
      {
        id: 'mm-12-5',
        title: 'String & Sequence DP — LCS & Edit Distance (`dp[i][j]` Prefix Model)',
        plainEnglishWhy: 'Comparing or transforming two strings `A[0..n-1]` and `B[0..m-1]` appears constantly in both CP and interviews. Defining `dp[i][j]` over **first `i` chars of `A` and first `j` chars of `B`** handles empty-prefix base cases cleanly without negative indices!',
        analogy: 'To turn `"cat"` into `"cut"`, align their last characters: if `A[i-1] == B[j-1]` it’s free (`dp[i-1][j-1]`); otherwise pay `1` cost to either Replace (`dp[i-1][j-1]`), Delete from A (`dp[i-1][j]`), or Insert to match B (`dp[i][j-1]`).',
        summary: 'Allocate `dp[n + 1][m + 1]` where row `i` corresponds to character `A[i - 1]`. Initialize `dp[i][0] = i`, `dp[0][j] = j` (Edit Distance) or `0` (LCS), then transition in `O(NM)`.',
        sampleInput: 'horse\nros',
        codeSnippet: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    string a, b; cin >> a >> b;
    int n = a.size(), m = b.size();
    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
    for (int i = 0; i <= n; ++i) dp[i][0] = i;
    for (int j = 0; j <= m; ++j) dp[0][j] = j;

    for (int i = 1; i <= n; ++i) {
        for (int j = 1; j <= m; ++j) {
            if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1];
            else dp[i][j] = 1 + min({dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]});
        }
    }
    cout << "Edit Distance = " << dp[n][m] << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));', meaning: '1-based state `[i][j]` cleanly represents empty prefixes `i = 0` and `j = 0`.' },
          { code: '    for (int i = 0; i <= n; ++i) dp[i][0] = i;', meaning: 'Converting `i` chars to empty string costs `i` deletions.' },
          { code: '    for (int j = 0; j <= m; ++j) dp[0][j] = j;', meaning: 'Converting empty string to `j` chars costs `j` insertions.' },
          { code: '            if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1];', meaning: 'Remember: 1-indexed `dp[i][j]` inspects 0-indexed `a[i - 1]` and `b[j - 1]`!' },
          { code: '            else dp[i][j] = 1 + min({dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]});', meaning: 'Min of Replace (`i-1, j-1`), Delete (`i-1, j`), or Insert (`i, j-1`).' },
        ],
        commonMistake: 'Writing `a[i] == b[j]` when `dp` is `1..n` indexed (reads `a[n]` out-of-bounds and skips `a[0]`!) or forgetting empty-prefix base initialization.',
        keyTakeaway: '1-indexed `dp[0..n][0..m]` inspecting `a[i-1], b[j-1]` eliminates almost every base-case index bug in string DP.',
      },
      {
        id: 'mm-12-6',
        title: 'O(N log N) LIS & Interval / Range DP (`len` Outer Loop)',
        plainEnglishWhy: 'Standard `O(N^2)` LIS TLEs when `N = 2 * 10^5`! Maintaining `tails[k]` (the smallest possible ending value of any increasing subsequence of length `k + 1`) shrinks LIS to `O(N log N)` using `lower_bound`! Meanwhile, Range DP merges/splits intervals `[l..r]` by increasing `len`!',
        analogy: 'Think of Patience Solitaire piles: when a smaller card arrives (`x`), replace the top card of the leftmost pile with `top >= x` (`lower_bound`). It doesn’t necessarily store the exact LIS sequence itself — its LENGTH is always the exact LIS length!',
        summary: 'For strictly increasing LIS use `lower_bound(tails, x)` (use `upper_bound` for non-decreasing `<=`!). For Range DP (`dp[l][r]`), ALWAYS put `for (int len = 2; len <= n; ++len)` on the outside and split at `k` inside `[l..r-1]`.',
        sampleInput: '6\n10 9 2 5 3 7',
        codeSnippet: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n; cin >> n;
    vector<int> tails;
    for (int i = 0; i < n; ++i) {
        int x; cin >> x;
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x; // smaller tail makes future extensions strictly easier!
    }
    cout << "LIS length = " << tails.size() << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    vector<int> tails;', meaning: '`tails` stays strictly sorted at all times, enabling `O(log N)` binary search!' },
          { code: '        auto it = lower_bound(tails.begin(), tails.end(), x);', meaning: '`lower_bound` finds first `>= x` (strictly increasing LIS); switch to `upper_bound` for `<=` (LNDS)!' },
          { code: '        if (it == tails.end()) tails.push_back(x);', meaning: '`x` extends the longest subsequence found so far by `+1`!' },
          { code: '        else *it = x;', meaning: 'Greedy improvement: replacing `*it` with smaller `x` keeps length identical while helping future numbers extend!' },
        ],
        commonMistake: 'Confusing `lower_bound` (strictly `<`) with `upper_bound` (non-decreasing `<=`), OR printing `tails` directly thinking its contents are a valid subsequence (only `tails.size()` is exact; reconstruct LIS via parent pointers!).',
        keyTakeaway: '`lower_bound` on `tails[]` gives `O(N log N)` LIS; for Interval DP (`dp[l][r]`), always iterate `len = 2..n` outside `l` and `k`.',
      },
      {
        id: 'mm-12-7',
        title: 'Tree DP (`dp[u][0/1]`) & Bitmask DP (`dp[mask][last]`, `N <= 20`)',
        plainEnglishWhy: 'Once `N <= 20` on permutations/sets ("visit every city / assign every task"), order doesn’t matter beyond WHICH set (`mask`) was already used and WHICH item went `last` — shrinking `20! ≈ 2.4 * 10^18` down to `20 * 2^20 ≈ 2 * 10^7`!',
        analogy: 'On a tree, `dp[u][0]` is best score skipping node `u` while `dp[u][1]` is best score taking `u`. In Bitmask DP, `mask` is an integer bitmap tracking the exact subset visited so far, and `for (sub = ...)` or single-bit transitions step across `2^N` states cleanly.',
        summary: 'In Tree DP (`dfs(u, p)`), aggregate children into `dp[u][take/skip]` post-order. In Bitmask DP (`N <= 20`), iterate `mask = 0..(1 << n) - 1`, extend into unset bits `!(mask & (1 << nxt))`.',
        sampleInput: '4\n10 100 10 10\n1 2\n2 3\n2 4',
        codeSnippet: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

void dfsTreeDP(int u, int p, const vector<long long> &val,
               const vector<vector<int>> &adj, vector<array<long long, 2>> &dp) {
    dp[u][0] = 0;
    dp[u][1] = val[u];
    for (int v : adj[u]) {
        if (v == p) continue;
        dfsTreeDP(v, u, val, adj, dp);
        dp[u][0] += max(dp[v][0], dp[v][1]); // skip u -> child v free to pick either
        dp[u][1] += dp[v][0];                // take u -> child v CANNOT be taken
    }
}

int main() {
    int n; cin >> n;
    vector<long long> val(n + 1);
    for (int i = 1; i <= n; ++i) cin >> val[i];
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; ++i) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v); adj[v].push_back(u);
    }
    vector<array<long long, 2>> dp(n + 1);
    dfsTreeDP(1, 0, val, adj, dp);
    cout << max(dp[1][0], dp[1][1]) << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '    dp[u][0] = 0; dp[u][1] = val[u];', meaning: 'Leaf/base init: skipping `u` earns `0`; taking `u` earns `val[u]`.' },
          { code: '        dfsTreeDP(v, u, val, adj, dp);', meaning: 'Solves child subtree completely first so `dp[v][0/1]` are final.' },
          { code: '        dp[u][0] += max(dp[v][0], dp[v][1]);', meaning: 'If `u` is NOT chosen, each child subtree independently chooses its better state (`0` or `1`).' },
          { code: '        dp[u][1] += dp[v][0];', meaning: 'If `u` IS chosen (Max Independent Set), no adjacent child `v` may be taken!' },
        ],
        commonMistake: 'Recomputing `dp[u]` before recursing children, or in Bitmask DP forgetting operator precedence (`(mask & (1 << i)) == 0`, NEVER `mask & (1 << i) == 0` because `==` binds tighter than `&`!).',
        keyTakeaway: 'Tree DP accumulates independent child branches post-order; Bitmask DP turns `N!` permutations (`N <= 20`) into `2^N` state DP — always parenthesize `(mask & (1 << i))`!',
      },
    ],
    extraChecks: [
      {
        id: 'mc-12-2',
        kind: 'spot-bug',
        prompt: 'You want 0/1 Knapsack (each item used AT MOST once) in 1D `dp[W + 1]`. Why does this loop give the WRONG answer?',
        code: `for (auto [wt, val] : items)\n    for (int w = wt; w <= W; ++w)\n        dp[w] = max(dp[w], dp[w - wt] + val);`,
        hint: 'When `wt = 3` and `w = 6`, `dp[3]` was ALREADY updated using this same item earlier in the forward pass!',
        options: [
          'Forward `w` lets an item be picked multiple times (Unbounded Knapsack); loop `w` BACKWARD from `W` down to `wt` for 0/1!',
          '`dp[w - wt]` overflows',
          'Missing sorting items by weight',
        ],
        correctIndex: 0,
        explanation: 'Downward `w = W .. wt` reads `dp[w - wt]` cleanly from BEFORE the current item was processed, enforcing at-most-once usage.',
      },
      {
        id: 'mc-12-3',
        kind: 'predict',
        prompt: 'In Coin Change with coins `[1, 2]` and target `4`: `{1+1+2}` and `{2+1+1}` are distinct SEQUENCES (permutations) vs ONE multiset (combination). Which loop order counts ORDERED SEQUENCES?',
        code: `// Loop order A: for coin -> for sum 1..4\n// Loop order B: for sum 1..4 -> for coin`,
        hint: 'When `sum` is outside, sum `3` can append `1` AND sum `2` can append `2` inside the same target sum!',
        options: [
          'Loop B (`for sum` outer, `for coin` inner) counts ordered permutations',
          'Loop A (`for coin` outer, `for sum` inner) counts ordered permutations',
          'Both return the exact same count',
        ],
        correctIndex: 0,
        explanation: 'Putting `coins` outside fixes a canonical coin ordering (`comb`), whereas putting `sum` outside lets any coin terminate any prefix (`perm`).',
      },
      {
        id: 'mc-12-4',
        kind: 'spot-bug',
        prompt: 'Why does iterating `for (int l = 0; l < n; ++l) for (int r = l; r < n; ++r)` FAIL in Interval DP (`dp[l][r]` splits at `k`)?',
        code: `// Transition needs dp[k + 1][r] where k >= l`,
        hint: 'At `l = 0, r = 5`, `dp[2][5]` belongs to `l = 2`, which hasn’t run yet!',
        options: [
          'Because `dp[l][r]` reads `dp[k+1][r]` (a LARGER `l` / shorter interval) that hasn’t been computed yet; iterate `len = 2..n` as outer loop!',
          '`k` must start at `n`',
          'Base case `dp[i][i]` must be `-1`',
        ],
        correctIndex: 0,
        explanation: 'Outer loop `len = 2..n` ensures ALL shorter subintervals `[l..k]` and `[k+1..r]` are ready before computing `[l..r]`.',
      },
      {
        id: 'mc-12-5',
        kind: 'predict',
        prompt: 'What tiny change switches our `O(N log N)` Patience LIS code from **Strictly Increasing (`<`)** to **Longest Non-Decreasing (`<=`)**?',
        code: `auto it = /* ??? */(tails.begin(), tails.end(), x);`,
        hint: 'We want equal values `[3, 3, 3]` to extend `tails` rather than overwrite each other!',
        options: [
          'Replace `lower_bound` with `upper_bound`',
          'Sort the array first',
          'Change `tails.push_back(x)` to `tails.pop_back()`',
        ],
        correctIndex: 0,
        explanation: '`upper_bound(x)` finds the first element strictly `> x`, keeping equal values in `tails` so `[3, 3]` has length 2.',
      },
      {
        id: 'mc-12-6',
        kind: 'spot-bug',
        prompt: 'What subtle C++ operator precedence bug breaks this Bitmask DP check silently?',
        code: `if (mask & (1 << i) == 0) { ... }`,
        hint: 'In C++, `==` binds TIGHTER than `&`! Wait — check `(1 << i) == 0` first!',
        options: [
          '`==` binds tighter than `&`, evaluating `(mask & ((1 << i) == 0))` which is ALWAYS `0`! Parenthesize: `((mask & (1 << i)) == 0)`',
          '`1 << i` overflows for `i = 5`',
          'Bitmask requires `long double`',
        ],
        correctIndex: 0,
        explanation: 'C++ precedence trap: `==` beats `&`! Always write `!(mask & (1 << i))` or `((mask & (1 << i)) == 0)`.',
      },
      {
        id: 'mc-12-code',
        kind: 'mini-code',
        prompt: 'Frog 1 Mini-DP: Read `n` (`1 <= n <= 10^5`) and stone heights `h[0..n-1]`. Starting on stone `0`, each jump can advance `+1` or `+2` stones paying `|h[j] - h[i]|`. Print the minimum cost to reach stone `n - 1`.',
        code: '// Input: 4 / 10 30 40 20  ->  Output: 30',
        hint: 'Set `dp[0] = 0`; for `i = 1..n-1`, `dp[i] = dp[i-1] + abs(h[i] - h[i-1])`, and if `i >= 2` take `min(dp[i], dp[i-2] + abs(h[i] - h[i-2]))` in `long long`!',
        explanation: 'Optimal substructure: the cheapest path ending at stone `i` must come from either `i - 1` or `i - 2`.',
        starterCode: `#include <iostream>
#include <vector>
#include <cmath>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    // Compute minimum DP cost to reach stone n - 1
    
    return 0;
}`,
        testCases: [
          { id: 't1', name: '4 stones sample', input: '4\n10 30 40 20\n', expectedOutput: '30' },
          { id: 't2', name: '6 stones jump-skip', input: '6\n30 10 60 10 60 50\n', expectedOutput: '40' },
          { id: 't3', name: 'Single stone n=1', input: '1\n5\n', expectedOutput: '0', hidden: true },
        ],
      },
    ],
  },
};
