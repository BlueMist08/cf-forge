import { PracticeProblem } from '../types';

export const PRACTICE_ADVANCED_M10_P3: PracticeProblem[] = [
  // ==================== MODULE 10 (#11–#12) ====================
  {
    id: 'p-m10-11',
    moduleId: 'm10-trees-tries',
    order: 11,
    title: 'Euler Tour Subtree Sum & Ancestor Queries',
    difficulty: 'Mastery',
    cfRating: 1600,
    playlistRef: 'Module 10 Mastery: Euler Tour Flattening',
    statement:
      'You are given a rooted tree with `n` vertices (`1..n`, root `1`), where each vertex `u` has value `val[u]`. Answer `q` queries: `1 u` asks for the **sum of values in `u`’s subtree**, and `2 u v` asks whether `u` is an **ancestor of `v`** (`u` lies on the path from root `1` to `v`, including `u == v`).',
    inputFormat:
      'Line 1: `n q` (`1 <= n, q <= 10^5`). Line 2: `n` integers `val[1..n]` (`|val[u]| <= 10^9`). Next `n - 1` lines: edges `a b`. Next `q` lines: `1 u` or `2 u v`.',
    outputFormat: 'For each query, print subtree sum (`long long`) or `YES` / `NO`.',
    constraintsText: '1 <= n, q <= 10^5, |val[u]| <= 10^9',
    examples: [
      {
        input: '5 3\n10 20 30 40 50\n1 2\n1 3\n3 4\n3 5\n1 3\n2 3 5\n2 2 5',
        output: '120\nYES\nNO',
        note: 'Subtree(3) = {3,4,5} -> 30+40+50 = 120. 3 is ancestor of 5; 2 is not.',
      },
    ],
    hints: [
      'Flatten the tree using DFS timestamps `tin[u]` (1-indexed entry order) and `tout[u]` (exit timestamp): every vertex inside `u`’s subtree appears consecutively at positions `tin[u] .. tout[u]`!',
      'Store `flat[tin[u]] = val[u]` to build a prefix sum array `pref` in `O(n)`. Then `1 u` is `pref[tout[u]] - pref[tin[u] - 1]`, and `2 u v` is `tin[u] <= tin[v] && tout[v] <= tout[u]` — both `O(1)`!',
    ],
    logicWalkthrough: [
      'Maintain a global `timer = 0` incremented once on DFS entry (`tin[u] = ++timer`) and read on exit (`tout[u] = timer`).',
      'Assign `flat[tin[u]] = val[u]`, then compute `pref[i] = pref[i - 1] + flat[i]` using `long long`.',
      'Answer `1 u` via `pref[tout[u]] - pref[tin[u] - 1]`; answer `2 u v` via `tin[u] <= tin[v] && tout[v] <= tout[u]`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> val(n + 1);
    for (int i = 1; i <= n; i++) cin >> val[i];
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int a, b; cin >> a >> b;
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> val(n + 1);
    for (int i = 1; i <= n; i++) cin >> val[i];
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int a, b; cin >> a >> b;
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    vector<int> tin(n + 1), tout(n + 1);
    vector<long long> pref(n + 1, 0);
    int timer = 0;
    auto dfs = [&](auto&& self, int u, int p) -> void {
        tin[u] = ++timer;
        pref[tin[u]] = val[u];
        for (int v : adj[u]) {
            if (v != p) self(self, v, u);
        }
        tout[u] = timer;
    };
    dfs(dfs, 1, 0);
    for (int i = 1; i <= n; i++) pref[i] += pref[i - 1];
    while (q--) {
        int type;
        cin >> type;
        if (type == 1) {
            int u; cin >> u;
            cout << pref[tout[u]] - pref[tin[u] - 1] << "\\n";
        } else {
            int u, v; cin >> u >> v;
            cout << (tin[u] <= tin[v] && tout[v] <= tout[u] ? "YES" : "NO") << "\\n";
        }
    }
    return 0;
}`,
    testCases: [
      {
        id: 't1',
        name: 'Sample',
        input: '5 3\n10 20 30 40 50\n1 2\n1 3\n3 4\n3 5\n1 3\n2 3 5\n2 2 5\n',
        expectedOutput: '120\nYES\nNO',
      },
      {
        id: 't2',
        name: 'Self ancestor & root sum',
        input: '3 3\n5 -2 8\n1 2\n2 3\n1 1\n2 2 2\n2 3 1\n',
        expectedOutput: '11\nYES\nNO',
      },
      {
        id: 'h1',
        name: 'Single vertex & 64-bit subtree sum',
        input: '4 2\n1000000000 1000000000 1000000000 -500000000\n1 2\n1 3\n2 4\n1 1\n2 1 4\n',
        expectedOutput: '2500000000\nYES',
        hidden: true,
      },
    ],
  },
  {
    id: 'p-m10-12',
    moduleId: 'm10-trees-tries',
    order: 12,
    title: 'Maximum XOR Pair (Bitwise Binary Trie)',
    difficulty: 'Mastery',
    cfRating: 1700,
    playlistRef: 'Module 10 Mastery: Binary Trie Greedy Bits',
    statement:
      'Given an array `a` of `n` non-negative integers (`0 <= a[i] <= 10^9`), find the **maximum value of `a[i] XOR a[j]`** over all pairs `(i, j)` in `O(n log M)` time (`i == j` gives `0`).',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers (`0 <= a[i] <= 10^9`).',
    outputFormat: 'Maximum XOR value.',
    constraintsText: '1 <= n <= 10^5, 0 <= a[i] <= 10^9',
    examples: [
      {
        input: '6\n3 10 5 25 2 8',
        output: '28',
        note: '5 XOR 25 = 00101 ^ 11001 = 11100 = 28.',
      },
    ],
    hints: [
      'A `2^b` bit is strictly bigger than all lower bits `0..b-1` combined! So greedily match from the Most Significant Bit (`b = 29`) down to `0`!',
      'Insert all numbers into a Binary Trie (`nxt[node][0]` and `nxt[node][1]`). When querying `x`, at bit `b` try to step into `(bit ^ 1)` (`want = ((x >> b) & 1) ^ 1`); if that child exists, add `(1 << b)` to `curXor`!',
    ],
    logicWalkthrough: [
      'Store trie nodes in a flat `vector<array<int, 2>>` initialized with one root (`{-1, -1}`).',
      'Insert the 30-bit binary representation (`b = 29` down to `0`) of every element.',
      'Query each `x` walking `b = 29..0`, taking the opposite bit branch whenever available, and track the global maximum.',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <array>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    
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
    vector<array<int, 2>> trie;
    trie.reserve(n * 31 + 5);
    trie.push_back({-1, -1});
    auto insert = [&](int x) {
        int cur = 0;
        for (int b = 29; b >= 0; b--) {
            int bit = (x >> b) & 1;
            if (trie[cur][bit] == -1) {
                trie[cur][bit] = (int)trie.size();
                trie.push_back({-1, -1});
            }
            cur = trie[cur][bit];
        }
    };
    auto maxXor = [&](int x) {
        int cur = 0, res = 0;
        for (int b = 29; b >= 0; b--) {
            int bit = (x >> b) & 1;
            int want = bit ^ 1;
            if (trie[cur][want] != -1) {
                res |= (1 << b);
                cur = trie[cur][want];
            } else {
                cur = trie[cur][bit];
            }
        }
        return res;
    };
    int ans = 0;
    insert(a[0]);
    for (int i = 1; i < n; i++) {
        ans = max(ans, maxXor(a[i]));
        insert(a[i]);
    }
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      {
        id: 't1',
        name: 'Sample',
        input: '6\n3 10 5 25 2 8\n',
        expectedOutput: '28',
      },
      {
        id: 't2',
        name: 'Single & all equal',
        input: '3\n7 7 7\n',
        expectedOutput: '0',
      },
      {
        id: 'h1',
        name: '0 and power-of-two 30-bit boundary',
        input: '3\n0 536870912 536870911\n',
        expectedOutput: '1073741823',
        hidden: true,
      },
    ],
  },

  // ==================== MODULE 11 (#11–#12) ====================
  {
    id: 'p-m11-11',
    moduleId: 'm11-graphs',
    order: 11,
    title: 'Minimum Edge Flips to Exit (0-1 BFS)',
    difficulty: 'Mastery',
    cfRating: 1600,
    playlistRef: 'Module 11 Mastery: 0-1 BFS With Deque',
    statement:
      'You are given a directed graph with `n` vertices (`1..n`) and `m` directed edges `u -> v`. Moving forward along an existing directed edge `u -> v` costs **`0` flips**, whereas traversing it backward (`v -> u`) flips that edge and costs **`1` flip**. Find the minimum flips needed to reach `n` from `1`, or `-1` if impossible.',
    inputFormat: 'Line 1: `n m` (`1 <= n <= 10^5`, `0 <= m <= 2×10^5`). Next `m` lines: `u v` (meaning directed edge `u -> v`).',
    outputFormat: 'Minimum edge reversals from `1` to `n`, or `-1`.',
    constraintsText: '1 <= n <= 10^5, 0 <= m <= 2×10^5',
    examples: [
      {
        input: '4 3\n1 2\n3 2\n3 4',
        output: '1',
        note: '1 -> 2 (cost 0), flip 3->2 to 2 -> 3 (cost 1), 3 -> 4 (cost 0). Total = 1.',
      },
    ],
    hints: [
      'Model each input edge `u -> v` as TWO weighted edges: `u -> v` with weight `0`, and `v -> u` with weight `1`!',
      'Because every edge weight is `0` or `1`, replace Dijkstra with a `deque<int>`: when `dist[u] + w < dist[v]`, update `dist[v]` and call `dq.push_front(v)` if `w == 0`, else `dq.push_back(v)` — solving in `O(n + m)`!',
    ],
    logicWalkthrough: [
      'Build `adj[u].push_back({v, 0})` and `adj[v].push_back({u, 1})`.',
      'Initialize `dist(n + 1, INF)`, set `dist[1] = 0`, and push `1` into `deque<int> dq`.',
      'Always relax `if (dist[u] + w < dist[v])` (note: a `0`-edge can improve a node reached later via a `1`-edge!), pushing `0`-weight transitions to the front and `1`-weight transitions to the back.',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <deque>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back({v, 0});
        adj[v].push_back({u, 1});
    }
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back({v, 0});
        adj[v].push_back({u, 1});
    }
    const int INF = 1e9;
    vector<int> dist(n + 1, INF);
    deque<int> dq;
    dist[1] = 0;
    dq.push_back(1);
    while (!dq.empty()) {
        int u = dq.front();
        dq.pop_front();
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                if (w == 0) dq.push_front(v);
                else dq.push_back(v);
            }
        }
    }
    cout << (dist[n] >= INF ? -1 : dist[n]) << "\\n";
    return 0;
}`,
    testCases: [
      {
        id: 't1',
        name: 'One reversal in middle',
        input: '4 3\n1 2\n3 2\n3 4\n',
        expectedOutput: '1',
      },
      {
        id: 't2',
        name: 'Disconnected graph',
        input: '4 2\n1 2\n3 4\n',
        expectedOutput: '-1',
      },
      {
        id: 'h1',
        name: 'Zero-cost path beats earlier 1-flip path & n=1 edge',
        input: '4 4\n2 1\n1 3\n3 2\n2 4\n',
        expectedOutput: '0',
        hidden: true,
      },
    ],
  },
  {
    id: 'p-m11-12',
    moduleId: 'm11-graphs',
    order: 12,
    title: 'All-Pairs Shortest Routes (Floyd-Warshall)',
    difficulty: 'Mastery',
    cfRating: 1600,
    playlistRef: 'Module 11 Mastery: Floyd-Warshall APSP',
    statement:
      'Given an undirected weighted graph with `n` cities (`1 <= n <= 200`), `m` roads `(u, v, w)` (`1 <= w <= 10^9`, multiple roads between the same pair allowed), and `q` queries `(a, b)`, print the **shortest path length** between `a` and `b` for each query (`0` if `a == b`, `-1` if unreachable).',
    inputFormat: 'Line 1: `n m q` (`1 <= n <= 200`, `0 <= m <= 20000`, `1 <= q <= 10^4`). Next `m` lines: `u v w`. Next `q` lines: `a b`.',
    outputFormat: '`q` lines with shortest distances in `long long`, or `-1`.',
    constraintsText: '1 <= n <= 200, 1 <= w <= 10^9',
    examples: [
      {
        input: '4 4 3\n1 2 5\n1 3 1\n3 2 2\n2 4 4\n1 4\n1 1\n3 4',
        output: '7\n0\n6',
        note: '1 -> 3 -> 2 -> 4 costs 1 + 2 + 4 = 7.',
      },
    ],
    hints: [
      'Initialize `d[i][j] = INF` (`4e18`) and `d[i][i] = 0`. When reading road `(u, v, w)`, ALWAYS take `min(d[u][v], w)` so parallel heavier edges don’t overwrite lighter ones!',
      'Floyd-Warshall requires `k` (the intermediate vertex) in the **OUTERMOST** loop (`for k -> for i -> for j`), checking `if (d[i][k] < INF && d[k][j] < INF)` to avoid `INF` overflow!',
    ],
    logicWalkthrough: [
      'Build `n+1 x n+1` distance matrix `d` in `long long` with `d[i][i] = 0` and `min(d[u][v], w)` for undirected edges.',
      'Run triple loop `k = 1..n`, `i = 1..n`, `j = 1..n`: `d[i][j] = min(d[i][j], d[i][k] + d[k][j])`.',
      'Answer every query `(a, b)` in `O(1)` (`-1` if `d[a][b] >= INF`).',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    const long long INF = 4e18;
    vector<vector<long long>> d(n + 1, vector<long long>(n + 1, INF));
    for (int i = 1; i <= n; i++) d[i][i] = 0;
    for (int i = 0; i < m; i++) {
        int u, v; long long w;
        cin >> u >> v >> w;
        d[u][v] = min(d[u][v], w);
        d[v][u] = min(d[v][u], w);
    }
    for (int k = 1; k <= n; k++) {
        for (int i = 1; i <= n; i++) {
            if (d[i][k] == INF) continue;
            for (int j = 1; j <= n; j++) {
                if (d[k][j] < INF) {
                    d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
                }
            }
        }
    }
    while (q--) {
        int a, b; cin >> a >> b;
        cout << (d[a][b] >= INF ? -1 : d[a][b]) << "\\n";
    }
    return 0;
}`,
    testCases: [
      {
        id: 't1',
        name: 'Sample with parallel path',
        input: '4 4 3\n1 2 5\n1 3 1\n3 2 2\n2 4 4\n1 4\n1 1\n3 4\n',
        expectedOutput: '7\n0\n6',
      },
      {
        id: 't2',
        name: 'Disconnected cities',
        input: '3 1 2\n1 2 10\n1 3\n2 2\n',
        expectedOutput: '-1\n0',
      },
      {
        id: 'h1',
        name: 'Multi-edge min + 64-bit chain sum',
        input: '3 3 1\n1 2 1000000000\n1 2 999999999\n2 3 1000000000\n1 3\n',
        expectedOutput: '1999999999',
        hidden: true,
      },
    ],
  },

  // ==================== MODULE 12 (#11–#12) ====================
  {
    id: 'p-m12-11',
    moduleId: 'm12-dp',
    order: 11,
    title: 'Tree DP: Maximum Weight Independent Set',
    difficulty: 'Mastery',
    cfRating: 1700,
    playlistRef: 'Module 12 Mastery: Bottom-Up Tree DP',
    statement:
      'You are given a tree with `n` vertices (`1..n`), where vertex `u` has non-negative weight `w[u]`. Select a subset of vertices such that **no two adjacent vertices** (connected by an edge) are both picked, maximizing the total weight.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers `w[1..n]` (`0 <= w[u] <= 10^9`). Next `n - 1` lines: edges `u v`.',
    outputFormat: 'Maximum possible subset weight in `long long`.',
    constraintsText: '1 <= n <= 10^5, 0 <= w[u] <= 10^9',
    examples: [
      {
        input: '4\n10 20 15 15\n1 2\n1 3\n1 4',
        output: '50',
        note: 'Skip root 1 (weight 10) and pick leaves {2, 3, 4}: 20 + 15 + 15 = 50.',
      },
    ],
    hints: [
      'Root the tree at `1` and define two DP states per node `u`: `dp0[u]` = best weight in subtree `u` if `u` is NOT taken; `dp1[u]` = best weight if `u` IS taken.',
      'Transitions: `dp1[u] = w[u] + sum(dp0[v])` (children MUST be skipped!), while `dp0[u] = sum(max(dp0[v], dp1[v]))` (each child is free to take or skip!).',
    ],
    logicWalkthrough: [
      'Run bottom-up DFS `dfs(u, p)` returning `{dp0, dp1}` in `long long`.',
      'Initialize `dp0 = 0`, `dp1 = w[u]`.',
      'For every child `v != p`, recurse to get `{c0, c1}`, add `max(c0, c1)` to `dp0` and `c0` to `dp1`. Final answer is `max(root.dp0, root.dp1)`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> w(n + 1);
    for (int i = 1; i <= n; i++) cin >> w[i];
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> w(n + 1);
    for (int i = 1; i <= n; i++) cin >> w[i];
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v; cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    auto dfs = [&](auto&& self, int u, int p) -> pair<long long, long long> {
        long long dp0 = 0, dp1 = w[u];
        for (int v : adj[u]) {
            if (v == p) continue;
            auto [c0, c1] = self(self, v, u);
            dp0 += max(c0, c1);
            dp1 += c0;
        }
        return {dp0, dp1};
    };
    auto [r0, r1] = dfs(dfs, 1, 0);
    cout << max(r0, r1) << "\\n";
    return 0;
}`,
    testCases: [
      {
        id: 't1',
        name: 'Star beats root',
        input: '4\n10 20 15 15\n1 2\n1 3\n1 4\n',
        expectedOutput: '50',
      },
      {
        id: 't2',
        name: 'Path skipping middle',
        input: '4\n5 1 1 5\n1 2\n2 3\n3 4\n',
        expectedOutput: '10',
      },
      {
        id: 'h1',
        name: 'Single node & 64-bit weights',
        input: '5\n1000000000 1 1000000000 1 1000000000\n1 2\n2 3\n3 4\n4 5\n',
        expectedOutput: '3000000000',
        hidden: true,
      },
    ],
  },
  {
    id: 'p-m12-12',
    moduleId: 'm12-dp',
    order: 12,
    title: 'Bitmask DP: Shortest Hamiltonian Path',
    difficulty: 'Mastery',
    cfRating: 1800,
    playlistRef: 'Module 12 Mastery: Bitmask Subset State DP',
    statement:
      'There are `n` cities (`0..n-1`, `1 <= n <= 15`) with an `n × n` travel cost matrix `cost[i][j]`. Starting at **city `0`**, visit **every city exactly once** (do NOT return to `0`) and print the minimum total travel cost.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 15`). Next `n` lines: `n` integers (`0 <= cost[i][j] <= 10^9`).',
    outputFormat: 'Minimum total cost in `long long`.',
    constraintsText: '1 <= n <= 15, 0 <= cost[i][j] <= 10^9',
    examples: [
      {
        input: '4\n0 10 15 20\n5 0 9 10\n6 13 0 12\n8 8 9 0',
        output: '29',
        note: 'Optimal Hamiltonian path from city 0: 0 -> 1 (10) -> 3 (10) -> 2 (9) = 29 (beats greedy 0 -> 1 -> 2 -> 3 = 31 and 0 -> 2 -> 3 -> 1 = 35).',
      },
    ],
    hints: [
      'Encode visited cities as an integer bitmask `mask` of `n` bits (`0 <= mask < (1 << n)`), and let `dp[mask][u]` be the minimum cost to visit `mask` ending at city `u`.',
      'Start `dp[1][0] = 0` (`mask = 1` = only city `0` visited). Loop `mask = 1..(1<<n)-1`, then for each visited `u` (`mask & (1 << u)`), try every UNVISITED `v` (`!(mask & (1 << v))`) and relax `dp[mask | (1 << v)][v]`!',
    ],
    logicWalkthrough: [
      'Allocate `dp[1 << n][n]` initialized to `INF = 4e18` (`dp[1][0] = 0`).',
      'Transition forward: from every reachable `(mask, u)`, push to `(mask | (1 << v), v)` for every `v` not yet in `mask`.',
      'Take `min_u dp[(1 << n) - 1][u]` over all ending cities `u`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<long long>> cost(n, vector<long long>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) cin >> cost[i][j];
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<long long>> cost(n, vector<long long>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) cin >> cost[i][j];
    const long long INF = 4e18;
    int ALL = 1 << n;
    vector<vector<long long>> dp(ALL, vector<long long>(n, INF));
    dp[1][0] = 0;
    for (int mask = 1; mask < ALL; mask++) {
        for (int u = 0; u < n; u++) {
            if (dp[mask][u] >= INF) continue;
            for (int v = 0; v < n; v++) {
                if (!(mask & (1 << v))) {
                    int nmask = mask | (1 << v);
                    dp[nmask][v] = min(dp[nmask][v], dp[mask][u] + cost[u][v]);
                }
            }
        }
    }
    long long ans = INF;
    for (int u = 0; u < n; u++) ans = min(ans, dp[ALL - 1][u]);
    cout << ans << "\\n";
    return 0;
}`,
    testCases: [
      {
        id: 't1',
        name: 'Asymmetric 4 cities',
        input: '4\n0 10 15 20\n5 0 9 10\n6 13 0 12\n8 8 9 0\n',
        expectedOutput: '29',
      },
      {
        id: 't2',
        name: 'Single city n=1',
        input: '1\n0\n',
        expectedOutput: '0',
      },
      {
        id: 'h1',
        name: '64-bit cost matrix (4 cities)',
        input: '4\n0 1000000000 1 1000000000\n1000000000 0 1000000000 1\n1000000000 1000000000 0 1\n1000000000 1 1000000000 0\n',
        expectedOutput: '3',
        hidden: true,
      },
    ],
  },

  // ==================== TRACK P3: LINKED LISTS (#11–#12) ====================
  {
    id: 'p-p3-11',
    moduleId: 'p3-linked-lists',
    order: 11,
    title: 'O(1) LRU Cache Simulator (DLL + HashMap)',
    difficulty: 'Mastery',
    cfRating: 1500,
    playlistRef: 'Track P3 Mastery: Doubly Linked List + HashMap',
    statement:
      'Design an **LRU Cache** with capacity `cap` (`1 <= cap <= 10^4`) supporting `q` operations in `O(1)` average time each: `PUT k v` (insert/update `(k, v)` and mark Most Recently Used — if inserting a new key when full, evict the Least Recently Used key!) and `GET k` (if `k` exists, mark it MRU and print its value, else print `-1`).',
    inputFormat: 'Line 1: `cap q` (`1 <= cap, q <= 10^4`). Next `q` lines: `PUT k v` or `GET k`.',
    outputFormat: 'For every `GET` operation, print its result on a new line.',
    constraintsText: '1 <= cap, q <= 10^4',
    examples: [
      {
        input: '2 6\nPUT 1 10\nPUT 2 20\nGET 1\nPUT 3 30\nGET 2\nGET 3',
        output: '10\n-1\n30',
        note: 'GET 1 refreshes key 1 so key 2 becomes LRU and gets evicted by PUT 3 30.',
      },
    ],
    hints: [
      'Use a Doubly Linked List with sentinel `head` and `tail` dummy nodes so insert-at-front and unlink-anywhere need ZERO null checks!',
      'Store BOTH `key` and `val` inside each `DNode`, and keep `unordered_map<int, DNode*> pos`! Notice: when evicting `tail->prev`, you need `lru->key` to erase it from `pos` in `O(1)`!',
    ],
    logicWalkthrough: [
      'Create sentinel `head <-> tail`. MRU nodes sit right at `head->next`; LRU sits at `tail->prev`.',
      'Helper `detach(node)` unlinks in `O(1)`; `pushFront(node)` inserts right after `head` in `O(1)`.',
      'On `GET k`: if in map, detach + pushFront and print `val`; else `-1`. On `PUT k v`: if exists, update `val`, detach + pushFront; else if size == cap, remove `tail->prev` from both DLL and map, then insert new node at front.',
    ],
    starterCode: `#include <iostream>
#include <unordered_map>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int cap, q;
    cin >> cap >> q;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct DNode {
    int key, val;
    DNode *prev, *next;
    DNode(int k, int v) : key(k), val(v), prev(nullptr), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int cap, q;
    cin >> cap >> q;
    DNode* head = new DNode(0, 0);
    DNode* tail = new DNode(0, 0);
    head->next = tail;
    tail->prev = head;
    unordered_map<int, DNode*> mp;

    auto detach = [&](DNode* nd) {
        nd->prev->next = nd->next;
        nd->next->prev = nd->prev;
    };
    auto pushFront = [&](DNode* nd) {
        nd->next = head->next;
        nd->prev = head;
        head->next->prev = nd;
        head->next = nd;
    };

    while (q--) {
        string cmd;
        cin >> cmd;
        if (cmd == "GET") {
            int k; cin >> k;
            auto it = mp.find(k);
            if (it == mp.end()) {
                cout << -1 << "\\n";
            } else {
                DNode* nd = it->second;
                detach(nd);
                pushFront(nd);
                cout << nd->val << "\\n";
            }
        } else {
            int k, v; cin >> k >> v;
            auto it = mp.find(k);
            if (it != mp.end()) {
                DNode* nd = it->second;
                nd->val = v;
                detach(nd);
                pushFront(nd);
            } else {
                if ((int)mp.size() == cap) {
                    DNode* lru = tail->prev;
                    detach(lru);
                    mp.erase(lru->key);
                    delete lru;
                }
                DNode* nd = new DNode(k, v);
                mp[k] = nd;
                pushFront(nd);
            }
        }
    }
    return 0;
}`,
    testCases: [
      {
        id: 't1',
        name: 'Sample LRU eviction',
        input: '2 6\nPUT 1 10\nPUT 2 20\nGET 1\nPUT 3 30\nGET 2\nGET 3\n',
        expectedOutput: '10\n-1\n30',
      },
      {
        id: 't2',
        name: 'Update existing key refreshes MRU without evicting',
        input: '2 6\nPUT 1 5\nPUT 2 6\nPUT 1 50\nPUT 3 7\nGET 2\nGET 1\n',
        expectedOutput: '-1\n50',
      },
      {
        id: 'h1',
        name: 'Capacity 1 & repeated GET miss',
        input: '1 5\nGET 9\nPUT 1 100\nPUT 2 200\nGET 1\nGET 2\n',
        expectedOutput: '-1\n-1\n200',
        hidden: true,
      },
    ],
  },
  {
    id: 'p-p3-12',
    moduleId: 'p3-linked-lists',
    order: 12,
    title: 'Reverse Linked List in Groups of K',
    difficulty: 'Mastery',
    cfRating: 1500,
    playlistRef: 'Track P3 Mastery: K-Group Pointer Rewiring',
    statement:
      'Build a singly linked list of `n` integers, then reverse nodes in **groups of size `k`** (`1 <= k <= n`). If the final remaining chunk has fewer than `k` nodes, leave those leftover nodes in their original order. Print the final list.',
    inputFormat: 'Line 1: `n k` (`1 <= k <= n <= 10^4`). Line 2: `n` integers.',
    outputFormat: 'Final `n` integers space-separated.',
    constraintsText: '1 <= k <= n <= 10^4',
    examples: [
      {
        input: '5 3\n1 2 3 4 5',
        output: '3 2 1 4 5',
        note: 'First group [1,2,3] reverses to [3,2,1]; leftover [4,5] has size 2 < 3 so stays [4,5].',
      },
    ],
    hints: [
      'Attach a `Node dummy(0); dummy.next = head;` and track `groupPrev = &dummy`. Before reversing a block, walk `k` steps forward from `groupPrev` to verify `kth != nullptr`!',
      'If `kth == nullptr`, fewer than `k` nodes remain — `break` immediately! Otherwise reverse `[groupPrev->next .. kth]` starting `prev = kth->next` so the reversed tail auto-links to the next group!',
    ],
    logicWalkthrough: [
      'At each iteration from `groupPrev`: advance `kth = groupPrev` by `k` steps; stop if `kth == nullptr`.',
      'Save `groupNext = kth->next` and set `prev = groupNext, curr = groupPrev->next`.',
      'Reverse `curr != groupNext`, then rewire `tmp = groupPrev->next; groupPrev->next = kth; groupPrev = tmp;`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v) : val(v), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v) : val(v), next(nullptr) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    Node *head = nullptr, *tail = nullptr;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        Node* nd = new Node(x);
        if (!head) head = tail = nd;
        else { tail->next = nd; tail = nd; }
    }
    Node dummy(0);
    dummy.next = head;
    Node* groupPrev = &dummy;
    while (true) {
        Node* kth = groupPrev;
        for (int i = 0; i < k && kth; i++) kth = kth->next;
        if (!kth) break;
        Node* groupNext = kth->next;
        Node* prev = groupNext;
        Node* curr = groupPrev->next;
        while (curr != groupNext) {
            Node* nxt = curr->next;
            curr->next = prev;
            prev = curr;
            curr = nxt;
        }
        Node* oldStart = groupPrev->next;
        groupPrev->next = kth;
        groupPrev = oldStart;
    }
    for (Node* p = dummy.next; p; p = p->next) {
        if (p != dummy.next) cout << ' ';
        cout << p->val;
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      {
        id: 't1',
        name: 'Incomplete last group left untouched',
        input: '5 3\n1 2 3 4 5\n',
        expectedOutput: '3 2 1 4 5',
      },
      {
        id: 't2',
        name: 'Exact multiple groups (k=2)',
        input: '6 2\n1 2 3 4 5 6\n',
        expectedOutput: '2 1 4 3 6 5',
      },
      {
        id: 'h1',
        name: 'k=1 no-op & k=n full reverse',
        input: '4 4\n-5 0 12 9\n',
        expectedOutput: '9 12 0 -5',
        hidden: true,
      },
    ],
  },
];
