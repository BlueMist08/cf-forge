import { ModuleDefinition } from './types';

export const MODULES_PHASE_2: ModuleDefinition[] = [
  {
    id: 'm7-binary-search',
    order: 7,
    track: 'cp',
    title: 'Module 7: Binary Search & Search on Answer',
    subtitle: 'Halving the search space in O(log N) and turning optimization problems into YES/NO checks.',
    playlistLectures: 'L12 – L15',
    cfRange: '1100 – 1400',
    prerequisites: [
      { symbol: 'lo + (hi - lo) / 2', meaning: 'Safe midpoint formula that never overflows `lo + hi`.', example: 'mid = lo + (hi - lo) / 2;' },
      { symbol: 'Monotonic Predicate', meaning: 'Answers must look like `NO...NO, YES...YES` (never flip back!).', example: 'if (can(mid)) hi = mid - 1;' },
      { symbol: 'lower_bound / upper_bound', meaning: 'Built-in `<algorithm>` binary searches on sorted vectors.', example: 'upper_bound(a.begin(), a.end(), x)' },
    ],
    visualizer: {
      type: 'binary-search',
      preset: 'bs-answer',
      caption: 'Slide `mid` across `[low, high]` and watch monotonic YES/NO predicates eliminate half the search space every step.',
    },
    mentalModels: [
      {
        id: 'mm-7-1',
        title: 'Binary Search on Answer = Monotonic YES/NO Ladder',
        plainEnglishWhy: 'When testing every possible answer one-by-one is way too slow, binary search guesses the middle answer and eliminates HALF of all remaining answers in one check!',
        analogy: 'Imagine guessing a number between 1 and 1,000,000,000 where someone tells you "too small" or "works!". Cutting in half every guess finds the exact smallest working answer in ~30 guesses!',
        summary: 'Whenever a problem asks for the MINIMUM `X` where `can(X)` works (so answers look like `NO, NO, NO, YES, YES, YES`), binary search `X` in `[lo, hi]`.',
        codeSnippet: `long long lo = maxVal, hi = sumVal, ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (can(mid)) {
        ans = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}`,
        codeLines: [
          { code: 'long long lo = maxVal, hi = sumVal, ans = hi;', meaning: 'Sets the smallest possible guess (`lo`), largest possible guess (`hi`), and tracks best working answer (`ans`).', state: 'Range = [lo..hi]' },
          { code: 'while (lo <= hi) {', meaning: 'Keep searching as long as the search range still has at least one candidate left.' },
          { code: '    long long mid = lo + (hi - lo) / 2;', meaning: 'Picks the middle candidate safely (avoids `(lo + hi)` overflowing!).', state: 'Tests mid' },
          { code: '    if (can(mid)) {', meaning: 'Asks: "Does capacity `mid` succeed within `d` days?"', state: 'Suppose can(mid) == true' },
          { code: '        ans = mid;', meaning: '`mid` works! Save it as our best answer so far.', state: 'ans = mid' },
          { code: '        hi = mid - 1;', meaning: 'Since `mid` works, everything bigger than `mid` also works—try smaller values on the LEFT!', state: 'Shrinks right wall to mid - 1' },
          { code: '    } else {', meaning: '`mid` failed (too small).' },
          { code: '        lo = mid + 1;', meaning: 'Anything smaller than `mid` will also fail—throw away the left half and search RIGHT!', state: 'Moves left wall to mid + 1' },
          { code: '    }', meaning: 'Ends the if/else.' },
          { code: '}', meaning: 'When `lo > hi`, `ans` holds the exact minimum valid value!' },
        ],
        commonMistake: 'Writing `mid = (lo + hi) / 2` (which can overflow `int`) or setting `lo = 0` when `max(w)` is required.',
        keyTakeaway: 'Whenever answers switch cleanly from `NO...NO` to `YES...YES`, binary search finds the boundary in ~30 steps!',
      },
    ],
    microChecks: [
      {
        id: 'mc-7-1',
        kind: 'predict',
        prompt: 'In an array of size `N = 10^9`, at most how many halving steps does Binary Search take?',
        code: `// 2^30 = 1,073,741,824`,
        hint: 'Each step cuts `N` in half (`N / 2^k = 1`). Look at the comment `2^30 ~ 10^9`!',
        options: ['~30 steps', '~1000 steps', '~500,000 steps'],
        correctIndex: 0,
        explanation: 'Because `log2(10^9) ~ 30`, binary search checks only ~30 values out of a billion!',
      },
      {
        id: 'mc-7-2',
        kind: 'spot-bug',
        prompt: 'Why can `int mid = (lo + hi) / 2;` overflow when `lo = 1.5e9` and `hi = 2e9`?',
        code: `int mid = (lo + hi) / 2;`,
        hint: 'What happens to `1.5e9 + 2e9 = 3.5e9` inside a 32-bit `int` BEFORE `/ 2` runs?',
        options: [
          '`lo + hi = 3.5e9` overflows signed 32-bit `int` BEFORE dividing by 2! Write `lo + (hi - lo) / 2`',
          'Division by 2 rounds up',
          'Binary search requires unsorted arrays',
        ],
        correctIndex: 0,
        explanation: '`lo + (hi - lo) / 2` never exceeds `hi`.',
      },
    ],
    labs: [
      {
        id: 'lab-m7-ship-capacity',
        moduleId: 'm7-binary-search',
        title: 'Minimum Ship Capacity (Binary Search on Answer)',
        cfRating: 1200,
        tags: ['binary-search', 'greedy'],
        playlistRef: 'L15: Book Allocation / Painter Partition',
        statement:
          'You have `n` packages in order with weights `w[0..n-1]`. Each day you load packages in order onto a ship without exceeding capacity `C`. Find the **minimum capacity `C`** needed to ship all packages within `d` days.',
        inputFormat: 'Line 1: `n d` (`1 <= d <= n <= 10^5`). Line 2: `n` integers `w[i]` (`1 <= w[i] <= 10^4`).',
        outputFormat: 'Single integer: minimum capacity `C`.',
        constraintsText: '1 <= d <= n <= 10^5, 1 <= w[i] <= 10^4',
        examples: [{ input: '5 3\n1 2 3 4 5', output: '6', note: 'Day 1: [1,2,3], Day 2: [4], Day 3: [5].' }],
        stage1Constraints: {
          question: 'Testing every capacity `C` linearly takes `O(N * Sum)`. How fast is Binary Search on `C`?',
          options: ['O(N log(Sum)) — ~20 calls to `can(mid)`', 'O(N^2)', 'O(2^N)'],
          correctIndex: 0,
          explanation: 'Sum of weights <= `10^9`, so `log2(10^9) ~ 30` checks of `O(N)` each!',
          targetComplexity: 'O(N log S)',
          dataTypeTip: 'Total weight can reach `10^9`; use `long long` for `lo`, `hi`, and sums.',
        },
        stage2DryRun: {
          prompt: 'Check `w = [7, 1, 2]`, `d = 3`.',
          initialArray: [7, 1, 2],
          targetLabel: 'Weights [7, 1, 2]',
          stepQuestions: [
            {
              prompt: 'What is the smallest possible lower bound `lo` for `C`?',
              options: ['max(w[i]) = 7 (otherwise package 7 never fits!)', '1'],
              correctIndex: 0,
              explanation: 'A ship with capacity < `max(w)` cannot carry the heaviest single package even on its own day!',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-bs',
            prompt: 'Inside `can(C)`, how do we greedily count days needed?',
            options: [
              'Keep adding `w[i]` to current day; if `cur + w[i] > C`, start a new day (`days++`, `cur = w[i]`)',
              'Sort `w` first',
            ],
            correctIndex: 0,
            hint: 'Packages must stay in their given order!',
            takeaway: 'Never sort when package order is fixed; greedily fill each day up to `C`.',
          },
        ],
        starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<long long> w(n);
    long long lo = 0, hi = 0;
    for (auto& x : w) {
        cin >> x;
        lo = max(lo, x);
        hi += x;
    }
    // Binary search on [lo, hi]
    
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
    for (auto& x : w) {
        cin >> x;
        lo = max(lo, x);
        hi += x;
    }
    auto can = [&](long long cap) {
        int days = 1;
        long long cur = 0;
        for (long long x : w) {
            if (cur + x > cap) {
                days++;
                cur = x;
            } else cur += x;
        }
        return days <= d;
    };
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (can(mid)) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    cout << ans << "\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Sample', input: '5 3\n1 2 3 4 5\n', expectedOutput: '6' },
          { id: 'tc2', name: 'd=1', input: '3 1\n5 2 3\n', expectedOutput: '10' },
          { id: 'tc3', name: 'd=n heavy item', input: '3 3\n7 1 2\n', expectedOutput: '7', hidden: true },
        ],
      },
    ],
    coldSolveProblemId: 'lab-m7-ship-capacity',
  },
  {
    id: 'm8-recursion-backtracking',
    order: 8,
    track: 'cp',
    title: 'Module 8: Recursion, Sorting & Backtracking',
    subtitle: 'Call-stack trees, Merge/Quick Sort divide & conquer, and pick/skip subset generation.',
    playlistLectures: 'L31 – L41, L82 – L84',
    cfRange: '1100 – 1400',
    prerequisites: [
      { symbol: 'Base Case', meaning: 'The stopping `if (...) return;` rule that prevents infinite recursion.', example: 'if (i == n) return ...;' },
      { symbol: '2^N Rule', meaning: '`N <= 20` -> `2^20 ~ 10^6` fits pick/skip recursion cleanly.', example: 'solve(i+1, pick) || solve(i+1, skip)' },
      { symbol: 'Backtrack Undo', meaning: 'Undo `used[v] = false` or `pop_back()` after the recursive call returns.', example: 'cur.push_back(v); dfs(); cur.pop_back();' },
    ],
    visualizer: {
      type: 'recursion-tree',
      preset: 'subset-tree',
      caption: 'Step through the recursion tree & live call stack to see Pick vs Skip branches unfold.',
    },
    mentalModels: [
      {
        id: 'mm-8-1',
        title: 'Every Recursive Function Needs 2 Things',
        plainEnglishWhy: 'When you need to try every combination (like subsets or paths in a maze), recursion lets a function call itself on smaller choices cleanly without writing `N` nested loops.',
        analogy: 'Think of Russian nesting dolls: (1) Base case = the smallest doll that stops opening (`if (i == n)`). (2) Recursive step = open the next smaller doll (`i + 1`).',
        summary: 'For `N <= 20`, each item has 2 choices (**pick** it or **skip** it), exploring all `2^N <= 10^6` subsets.',
        codeSnippet: `bool solve(int i, long long sum) {
    if (i == n) return sum == target;
    bool pick = solve(i + 1, sum + a[i]);
    bool skip = solve(i + 1, sum);
    return pick || skip;
}`,
        codeLines: [
          { code: 'bool solve(int i, long long sum) {', meaning: 'Asks: "Starting from index `i` with current total `sum`, can we hit `target`?"', state: 'i = current index, sum = running total' },
          { code: '    if (i == n) return sum == target;', meaning: 'Base case (the brake!): we reached the end of the array, so return `true` iff our `sum` matches `target`!', state: 'Stops recursion at i == n' },
          { code: '    bool pick = solve(i + 1, sum + a[i]);', meaning: 'Branch 1: include `a[i]` in our subset and move to `i + 1`.', state: 'sum grows by a[i]' },
          { code: '    bool skip = solve(i + 1, sum);', meaning: 'Branch 2: skip `a[i]` and keep `sum` unchanged while moving to `i + 1`.', state: 'sum stays same' },
          { code: '    return pick || skip;', meaning: 'If EITHER branch found `target`, return `true`!', state: 'Returns true/false up the stack' },
          { code: '}', meaning: 'Ends `solve`.' },
        ],
        commonMistake: 'Forgetting the base case `if (i == n)`, which causes infinite calls and a Runtime Error (stack overflow).',
        keyTakeaway: 'Trace a tiny 2-element example (`n = 2`) by drawing the branches before coding!',
      },
    ],
    microChecks: [
      {
        id: 'mc-8-1',
        kind: 'predict',
        prompt: 'How many total subsets (including empty) does an array of length `N = 20` have?',
        code: `// 2 choices (pick / skip) per element`,
        hint: 'Each of the `20` items independently has `2` choices, so multiply `2 × 2 × ... × 2` (`2^20`).',
        options: ['1,048,576 (~10^6)', '400', '20!'],
        correctIndex: 0,
        explanation: '`2^20 = 1,048,576`, which runs well under 0.1s in C++!',
      },
      {
        id: 'mc-8-2',
        kind: 'spot-bug',
        prompt: 'What happens if you omit `if (i == n)` in `solve(int i)`?',
        code: `void solve(int i) { solve(i + 1); }`,
        hint: 'Without an `if` stopping condition, when does `solve` ever stop calling itself?',
        options: ['Infinite recursion -> Stack Overflow (Runtime Error)', 'Prints 0', 'Compiles as loop'],
        correctIndex: 0,
        explanation: 'Every recursive path must reach a base case.',
      },
    ],
    labs: [
      {
        id: 'lab-m8-subset-sum',
        moduleId: 'm8-recursion-backtracking',
        title: 'Non-Empty Subset Sum (Recursion Pick/Skip)',
        cfRating: 1100,
        tags: ['recursion', 'backtracking'],
        playlistRef: 'L37: Subsets & Subsequences',
        statement:
          'Given `n` integers (`1 <= n <= 20`) and target `S`, print `YES` if there exists a **non-empty** subset whose sum equals `S`, otherwise `NO`.',
        inputFormat: 'Line 1: `n S` (`1 <= n <= 20`, `-10^9 <= S <= 10^9`). Line 2: `n` integers.',
        outputFormat: '`YES` or `NO`.',
        constraintsText: '1 <= n <= 20',
        examples: [{ input: '4 9\n3 34 4 5', output: 'YES', note: '4 + 5 = 9.' }],
        stage1Constraints: {
          question: 'Notice `n <= 20`! Why did the author choose `20`?',
          options: ['2^20 ~ 10^6 fits in 1 second for pick/skip recursion!', 'Because `n` must be prime'],
          correctIndex: 0,
          explanation: '`N <= 20` is the classic signal for `O(2^N)` recursion or bitmasks.',
          targetComplexity: 'O(2^N)',
          dataTypeTip: 'Track `bool pickedAny` so the empty subset does not falsely match `S == 0`!',
        },
        stage2DryRun: {
          prompt: 'Check `a = [1, 2, 3], S = 0`.',
          initialArray: [1, 2, 3],
          targetLabel: 'Non-empty constraint',
          stepQuestions: [
            {
              prompt: 'For `[1, 2, 3]` and `S = 0`, should the answer be YES or NO?',
              options: ['NO (only the empty subset sums to 0!)', 'YES'],
              correctIndex: 0,
              explanation: 'Pass `bool picked` into recursion and require `sum == S && picked` at `i == n`.',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-rec',
            prompt: 'At index `i`, the two recursive branches are:',
            options: [
              'Pick `a[i]` (`solve(i+1, sum + a[i], true)`) OR Skip (`solve(i+1, sum, picked)`)',
              'Only pick `a[i]`',
            ],
            correctIndex: 0,
            hint: 'Keep `picked` true once at least one element was picked.',
            takeaway: 'Tracking `picked` handles the `S == 0` non-empty edge case cleanly.',
          },
        ],
        starterCode: `#include <bits/stdc++.h>
using namespace std;

int n;
long long S;
vector<long long> a;

bool dfs(int i, long long sum, bool picked) {
    if (i == n) return picked && sum == S;
    // Branch: pick or skip
    return false;
}

int main() {
    cin >> n >> S;
    a.resize(n);
    for (auto& x : a) cin >> x;
    cout << (dfs(0, 0, false) ? "YES" : "NO") << "\\n";
    return 0;
}`,
        cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int n;
long long S;
vector<long long> a;

bool dfs(int i, long long sum, bool picked) {
    if (i == n) return picked && sum == S;
    return dfs(i + 1, sum + a[i], true) || dfs(i + 1, sum, picked);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n >> S;
    a.resize(n);
    for (auto& x : a) cin >> x;
    cout << (dfs(0, 0, false) ? "YES" : "NO") << "\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Sample', input: '4 9\n3 34 4 5\n', expectedOutput: 'YES' },
          { id: 'tc2', name: 'Empty S=0 trap', input: '3 0\n1 2 3\n', expectedOutput: 'NO' },
          { id: 'tc3', name: 'Negatives sum 0', input: '3 0\n-2 2 5\n', expectedOutput: 'YES', hidden: true },
        ],
      },
    ],
    coldSolveProblemId: 'lab-m8-subset-sum',
  },
  {
    id: 'm9-stacks-heaps',
    order: 9,
    track: 'cp',
    title: 'Module 9: Stacks, Queues, Heaps & Hashmaps',
    subtitle: 'LIFO/FIFO invariants, monotonic stacks, priority queues, and O(N) bracket/window logic.',
    playlistLectures: 'L54 – L61, L74 – L78',
    cfRange: '1000 – 1400',
    prerequisites: [
      { symbol: 'stack<T>', meaning: 'LIFO: `.push(x)`, `.top()`, `.pop()`, `.empty()`.', example: 'if (!st.empty()) st.pop();' },
      { symbol: 'queue<T> & deque<T>', meaning: 'FIFO queue (`.front()`) and double-ended `deque` (`push_back/pop_front`).', example: 'dq.pop_front();' },
      { symbol: 'Min-Heap Syntax', meaning: 'Flips default max-heap `priority_queue` so smallest is on top.', example: 'priority_queue<int, vector<int>, greater<int>>' },
    ],
    visualizer: {
      type: 'stl',
      preset: 'stack-queue-heap',
      caption: 'Watch elements enter/exit a Stack (LIFO), Queue (FIFO), and Max-Heap interactively.',
    },
    mentalModels: [
      {
        id: 'mm-9-1',
        title: 'Stack = Unmatched History Waiting to Close',
        plainEnglishWhy: 'Stacks are built for problems where the MOST RECENT unfinished item must be handled first—like matching nested brackets `({[]})`.',
        analogy: 'Imagine stacking dinner plates: you can only place a new plate on TOP (`push`) and remove the TOP plate (`pop`). The newest opening bracket sits on top!',
        summary: 'Push every opening bracket `(`, `[`, `{`. On a closing bracket, check `!st.empty()` first, verify `st.top()` matches, then `st.pop()`.',
        codeSnippet: `if (c == '(' || c == '[' || c == '{') {
    st.push(c);
} else {
    if (st.empty() || !matches(st.top(), c)) return false;
    st.pop();
}`,
        codeLines: [
          { code: "if (c == '(' || c == '[' || c == '{') {", meaning: 'If the current character is an opening bracket...' },
          { code: '    st.push(c);', meaning: 'Put it on top of the stack to remember it is waiting to be closed.', state: 'Stack grows by 1' },
          { code: '} else {', meaning: 'Otherwise, `c` is a closing bracket like `)` or `]`.' },
          { code: '    if (st.empty() || !matches(st.top(), c)) return false;', meaning: 'If stack is empty (nothing to close!) OR top bracket is the wrong shape, immediately fail!', state: 'Safety check: !st.empty() comes FIRST!' },
          { code: '    st.pop();', meaning: 'They matched! Remove the closed opening bracket from the top of the stack.', state: 'Stack shrinks by 1' },
          { code: '}', meaning: 'Moves to next character.' },
        ],
        commonMistake: 'Calling `st.top()` without checking `!st.empty()` first (instant crash!), or forgetting to check `st.empty()` at the end for unclosed `"((("`.',
        keyTakeaway: 'At the end of the string, the stack MUST also be `empty()`.',
      },
    ],
    microChecks: [
      {
        id: 'mc-9-1',
        kind: 'predict',
        prompt: 'What happens in C++ if you call `st.top()` when `st.empty()` is true?',
        code: `stack<int> st;
cout << st.top();`,
        hint: 'There is no element in memory at the top of an empty stack—C++ does not return `-1` automatically.',
        options: ['Undefined behavior / Runtime Crash (RE)', 'Returns -1', 'Returns 0'],
        correctIndex: 0,
        explanation: 'Never access `.top()` or `.front()` without checking `!.empty()` first.',
      },
    ],
    labs: [
      {
        id: 'lab-m9-valid-parens',
        moduleId: 'm9-stacks-heaps',
        title: 'Balanced Brackets Validator',
        cfRating: 1000,
        tags: ['stack', 'strings'],
        playlistRef: 'L55: Valid Parentheses',
        statement: 'Given a string `s` consisting only of `(`, `)`, `[`, `]`, `{`, `}`, print `YES` if the brackets are properly nested and balanced, otherwise `NO`.',
        inputFormat: 'String `s` (`1 <= |s| <= 10^5`).',
        outputFormat: '`YES` or `NO`.',
        constraintsText: '1 <= |s| <= 10^5',
        examples: [{ input: '({[]})', output: 'YES' }, { input: '([)]', output: 'NO' }],
        stage1Constraints: {
          question: 'What complexity do we achieve with one pass + `stack<char>`?',
          options: ['O(|s|)', 'O(|s|^2)'],
          correctIndex: 0,
          explanation: 'Each character is pushed/popped at most once -> `O(|s|)`.',
          targetComplexity: 'O(N)',
          dataTypeTip: 'Check `st.empty()` before `st.top()`, AND check `st.empty()` at the end!',
        },
        stage2DryRun: {
          prompt: 'Trace `([)]`.',
          initialArray: [1, 2, -1, -2],
          targetLabel: 'Opening (+), Closing (-)',
          stepQuestions: [
            {
              prompt: 'At `)` in `([)]`, what is on top of the stack?',
              options: ['`[` — mismatch, immediately NO!', '`(`'],
              correctIndex: 0,
              explanation: 'Top of stack is `[`, which does not match `)`.',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-st',
            prompt: 'Why is checking `st.empty()` after the loop finishes mandatory?',
            options: ['Input like `"((("` never fails inside the loop!', 'Just good style'],
            correctIndex: 0,
            hint: 'If only opening brackets exist, the loop finishes cleanly.',
            takeaway: 'Return `st.empty() ? "YES" : "NO"`.',
          },
        ],
        starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    stack<char> st;
    // Validate brackets
    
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
          { id: 'tc1', name: 'Valid', input: '({[]})\n', expectedOutput: 'YES' },
          { id: 'tc2', name: 'Crossed', input: '([)]\n', expectedOutput: 'NO' },
          { id: 'tc3', name: 'Unclosed', input: '(((\n', expectedOutput: 'NO', hidden: true },
          { id: 'tc4', name: 'Starts closing', input: ')\n', expectedOutput: 'NO', hidden: true },
        ],
      },
    ],
    coldSolveProblemId: 'lab-m9-valid-parens',
  },
  {
    id: 'm10-trees-tries',
    order: 10,
    track: 'cp',
    title: 'Module 10: Binary Trees, BST & Tries',
    subtitle: 'Tree DFS without visited arrays (using `parent`), subtree DP, BST invariants, and Tries.',
    playlistLectures: 'L62 – L73, L79 – L81',
    cfRange: '1200 – 1500',
    prerequisites: [
      { symbol: 'vector<vector<int>> adj', meaning: 'Adjacency list: `adj[u]` stores all neighbors connected to `u`.', example: 'adj[u].push_back(v);' },
      { symbol: 'dfs(u, parent)', meaning: 'Passing `parent` avoids going backward without needing `visited[]`.', example: 'if (v != p) dfs(v, u);' },
      { symbol: 'N - 1 Edges', meaning: 'Every tree with `N` nodes is connected, acyclic, and has `N - 1` edges.', example: 'Leaf has deg == 1' },
    ],
    visualizer: {
      type: 'graph-dp',
      preset: 'tree-dfs',
      caption: 'Step through a rooted Tree DFS calculating subtree sizes from leaves up to the root.',
    },
    mentalModels: [
      {
        id: 'mm-10-1',
        title: 'Tree DFS Only Needs `(u, parent)`',
        plainEnglishWhy: 'A tree is a connected network with NO loops (cycles). Because there are no loops, a DFS walk only needs to know which node it just came from (`p`) so it never walks backward!',
        analogy: 'Walking down hallways with zero circular corridors: as long as you do not turn right back through the door you entered (`v != p`), you can never get stuck in a loop.',
        summary: 'Store neighbors in `vector<vector<int>> adj(n + 1)` (a list of lists: `adj[u]` holds all neighbors of `u`, added via `adj[u].push_back(v)`). Inside `dfs(u, p)`, count `sub[u] = 1` (for `u` itself) and add `dfs(v, u)` for every child `v != p`.',
        codeSnippet: `int dfs(int u, int p) {
    sub[u] = 1;
    for (int v : adj[u]) {
        if (v != p) {
            sub[u] += dfs(v, u);
        }
    }
    return sub[u];
}`,
        codeLines: [
          { code: 'int dfs(int u, int p) {', meaning: 'Visits node `u` arriving from parent `p`, and returns the size of `u`\'s subtree.', state: 'Start at dfs(1, 0)' },
          { code: '    sub[u] = 1;', meaning: 'Every node counts at least itself (`1` node) in its own subtree.', state: 'sub[u] = 1' },
          { code: '    for (int v : adj[u]) {', meaning: 'Checks every connected neighbor `v` of node `u`.' },
          { code: '        if (v != p) {', meaning: 'Skips `p` (the parent we just walked from) so we only go downward into children!' },
          { code: '            sub[u] += dfs(v, u);', meaning: 'Asks child `v` for its subtree size (passing `u` as `v`\'s parent!) and adds it to `sub[u]`.', state: 'Leaves return 1; parents sum children' },
          { code: '        }', meaning: 'Ends parent check.' },
          { code: '    }', meaning: 'Finished all children of `u`.' },
          { code: '    return sub[u];', meaning: 'Sends `u`\'s total subtree size back up to `p`.' },
          { code: '}', meaning: 'Ends `dfs`.' },
        ],
        commonMistake: 'Forgetting `if (v != p)` when storing undirected edges in `adj`, which loops `1 -> 2 -> 1 -> 2` forever!',
        keyTakeaway: 'Leaves naturally have no children (`v != p` never runs) and return `1`!',
      },
    ],
    microChecks: [
      {
        id: 'mc-10-1',
        kind: 'predict',
        prompt: 'A tree with `N` vertices ALWAYS has how many edges?',
        code: `// Connected + acyclic`,
        hint: 'Try `N = 2` (1 edge) and `N = 3` (2 edges). Each new node connects with 1 edge!',
        options: ['N - 1', 'N', '2 * N'],
        correctIndex: 0,
        explanation: 'Every tree on `N` nodes has exactly `N - 1` edges.',
      },
    ],
    labs: [
      {
        id: 'lab-m10-subtree-sizes',
        moduleId: 'm10-trees-tries',
        title: 'Subtree Sizes in a Rooted Tree',
        cfRating: 1200,
        tags: ['trees', 'dfs'],
        playlistRef: 'L62-L64 + CF Trees',
        statement:
          'Given a tree with `n` vertices numbered `1..n` rooted at `1`, compute the subtree size (number of nodes in its subtree, including itself) for every vertex `1..n`.',
        inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Next `n - 1` lines: undirected edge `u v`.',
        outputFormat: 'Print `n` space-separated integers: `sub[1] ... sub[n]`.',
        constraintsText: '1 <= n <= 10^5',
        examples: [{ input: '5\n1 2\n1 3\n3 4\n3 5', output: '5 1 3 1 1' }],
        stage1Constraints: {
          question: 'With `n <= 10^5`, how fast is a single DFS from node 1?',
          options: ['O(n)', 'O(n^2)'],
          correctIndex: 0,
          explanation: 'DFS visits each vertex and edge once -> `O(n)`.',
          targetComplexity: 'O(n)',
          dataTypeTip: 'Store `sub[u]` in `int` (`<= 10^5`).',
        },
        stage2DryRun: {
          prompt: 'Check leaf node `4` under `3`.',
          initialArray: [1, 2, 3, 4, 5],
          targetLabel: 'Nodes 1..5',
          stepQuestions: [
            {
              prompt: 'What is `sub[3]` when children `4` and `5` are leaves?',
              options: ['1 + 1 + 1 = 3', '2'],
              correctIndex: 0,
              explanation: '`sub[3]` counts node `3` itself plus `sub[4] + sub[5] = 3`.',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-tree',
            prompt: 'Why pass `p` (parent) into `dfs(u, p)`?',
            options: ['To avoid walking back up to `p` in an undirected adjacency list', 'To sort children'],
            correctIndex: 0,
            hint: 'Edges are added both ways: `adj[u].push_back(v)` and `adj[v].push_back(u)`.',
            takeaway: 'Start with `dfs(1, 0)` and skip `if (v == p) continue;`.',
          },
        ],
        starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> sub(n + 1, 0);
    // Write recursive DFS from (1, 0)
    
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
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> sub(n + 1, 0);
    auto dfs = [&](auto&& self, int u, int p) -> int {
        sub[u] = 1;
        for (int v : adj[u]) {
            if (v != p) sub[u] += self(self, v, u);
        }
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
          { id: 'tc1', name: 'Sample 5', input: '5\n1 2\n1 3\n3 4\n3 5\n', expectedOutput: '5 1 3 1 1' },
          { id: 'tc2', name: 'Single node', input: '1\n', expectedOutput: '1' },
        ],
      },
    ],
    coldSolveProblemId: 'lab-m10-subtree-sizes',
  },
  {
    id: 'm11-graphs',
    order: 11,
    track: 'cp',
    title: 'Module 11: Graphs & Shortest Paths',
    subtitle: 'Adjacency lists, BFS shortest paths, DFS components, Topological Sort, Dijkstra & DSU.',
    playlistLectures: 'L126 – L138',
    cfRange: '1300 – 1600+',
    prerequisites: [
      { symbol: 'dist[v] == -1', meaning: 'Marks unvisited nodes AND stores shortest edge distance in one array.', example: 'dist[v] = dist[u] + 1; q.push(v);' },
      { symbol: 'Dijkstra INF = 1e18', meaning: 'Use `long long` distances + `if (d != dist[u]) continue;` for stale entries.', example: 'priority_queue<pair<long long, int>, ...>' },
      { symbol: 'DSU find/unite', meaning: 'Path compression finds root in near-O(1) for Kruskal MST & components.', example: 'par[x] == x ? x : par[x] = find(par[x])' },
    ],
    visualizer: {
      type: 'graph-dp',
      preset: 'bfs-graph',
      caption: 'Watch BFS expand layer-by-layer (`dist = 0, 1, 2...`) across an undirected graph.',
    },
    mentalModels: [
      {
        id: 'mm-11-1',
        title: 'BFS Ripples = Unweighted Shortest Paths',
        plainEnglishWhy: 'Unlike a tree, a graph can have loops and multiple paths between two nodes. Breadth-First Search (BFS) uses a `queue` to visit closest nodes first, guaranteeing the shortest path!',
        analogy: 'Drop a stone into a pond at node `1`: ripples hit distance-1 neighbors first, then distance-2, so the VERY FIRST time a ripple touches node `v`, it found the shortest route!',
        summary: 'Initialize `dist` to `-1` (unvisited), set `dist[1] = 0`, push `1`, and whenever `dist[v] == -1`, update `dist[v] = dist[u] + 1` BEFORE pushing `v`.',
        codeSnippet: `vector<int> dist(n + 1, -1);
queue<int> q;
dist[1] = 0;
q.push(1);
while (!q.empty()) {
    int u = q.front();
    q.pop();
    for (int v : adj[u]) {
        if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            q.push(v);
        }
    }
}`,
        codeLines: [
          { code: 'vector<int> dist(n + 1, -1);', meaning: 'Creates a distance array where `-1` means "we have NOT visited this node yet".', state: 'dist = [-1, -1, ...]' },
          { code: 'queue<int> q;', meaning: 'A first-in, first-out line (`queue`) so closer nodes are always processed before farther ones.' },
          { code: 'dist[1] = 0;', meaning: 'Distance from start node `1` to itself is `0`!', state: 'dist[1] = 0' },
          { code: 'q.push(1);', meaning: 'Adds node `1` to the front of the queue.', state: 'q = [1]' },
          { code: 'while (!q.empty()) {', meaning: 'Keep going while there are still nodes waiting in the queue.' },
          { code: '    int u = q.front();', meaning: 'Looks at the oldest/closest node `u` at the front of the queue.' },
          { code: '    q.pop();', meaning: 'Removes `u` from the queue now that we are expanding its neighbors.' },
          { code: '    for (int v : adj[u]) {', meaning: 'Checks every neighbor `v` connected to `u`.' },
          { code: '        if (dist[v] == -1) {', meaning: 'Only process `v` if nobody has reached `v` yet!' },
          { code: '            dist[v] = dist[u] + 1;', meaning: 'Marks `v` visited IMMEDIATELY at distance `dist[u] + 1` so no other node pushes `v` again!', state: 'dist[v] locked in' },
          { code: '            q.push(v);', meaning: 'Puts `v` at the back of the queue to expand later.' },
          { code: '        }', meaning: 'Ends unvisited check.' },
          { code: '    }', meaning: 'Ends neighbor loop.' },
          { code: '}', meaning: 'When queue empties, `dist[n]` is the shortest distance (or `-1` if unreachable)!' },
        ],
        commonMistake: 'Marking `dist[v]` when popping instead of when pushing—causing the same node to get pushed thousands of times (TLE/MLE)!',
        keyTakeaway: 'Mark `dist[v]` BEFORE `q.push(v)`.',
      },
    ],
    microChecks: [
      {
        id: 'mc-11-1',
        kind: 'predict',
        prompt: 'What is the time complexity of BFS on `N` vertices and `M` edges using an adjacency list?',
        code: `vector<vector<int>> adj(N + 1);`,
        hint: 'Each vertex is pushed into `q` at most once, and each edge is inspected from its 2 endpoints.',
        options: ['O(N + M)', 'O(N^2)', 'O(N * M)'],
        correctIndex: 0,
        explanation: 'Each vertex enters the queue at most once and each edge is inspected at most twice -> `O(N + M)`.',
      },
    ],
    labs: [
      {
        id: 'lab-m11-bfs-shortest',
        moduleId: 'm11-graphs',
        title: 'Shortest Unweighted Path (BFS)',
        cfRating: 1300,
        tags: ['graphs', 'bfs', 'shortest-path'],
        playlistRef: 'L127 & L131: Graph BFS',
        statement: 'Given an unweighted undirected graph with `n` vertices (`1..n`) and `m` edges, find the minimum number of edges on a path from vertex `1` to vertex `n` (print `-1` if unreachable).',
        inputFormat: 'Line 1: `n m` (`1 <= n <= 10^5`, `0 <= m <= 2×10^5`). Next `m` lines: `u v`.',
        outputFormat: 'Minimum edge count from `1` to `n`, or `-1`.',
        constraintsText: '1 <= n <= 10^5, 0 <= m <= 2×10^5',
        examples: [{ input: '4 4\n1 2\n2 3\n3 4\n1 3', output: '2' }],
        stage1Constraints: {
          question: 'Which traversal finds shortest unweighted distance in `O(n + m)`?',
          options: ['BFS with `queue<int>`', 'DFS without weights'],
          correctIndex: 0,
          explanation: 'BFS explores in increasing order of edge count.',
          targetComplexity: 'O(n + m)',
          dataTypeTip: 'Initialize `vector<int> dist(n + 1, -1)`.',
        },
        stage2DryRun: {
          prompt: 'Check `1 - 3 - 4` vs `1 - 2 - 3 - 4`.',
          initialArray: [0, 1, 1, 2],
          targetLabel: 'Distances from node 1',
          stepQuestions: [
            {
              prompt: 'From node 1, nodes `2` and `3` are reached at distance 1. Then `3` reaches `4` at distance:',
              options: ['2', '3'],
              correctIndex: 0,
              explanation: '`dist[4] = dist[3] + 1 = 2`.',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-bfs',
            prompt: 'What if `n == 1`?',
            options: ['Distance from 1 to 1 is 0', 'Distance is 1'],
            correctIndex: 0,
            hint: '`dist[1] = 0` handles `n == 1` automatically!',
            takeaway: 'Print `dist[n]` directly.',
          },
        ],
        starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    // Run BFS from node 1
    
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
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> dist(n + 1, -1);
    queue<int> q;
    dist[1] = 0;
    q.push(1);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    cout << dist[n] << "\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Sample', input: '4 4\n1 2\n2 3\n3 4\n1 3\n', expectedOutput: '2' },
          { id: 'tc2', name: 'Unreachable', input: '3 1\n1 2\n', expectedOutput: '-1' },
          { id: 'tc3', name: 'n=1', input: '1 0\n', expectedOutput: '0', hidden: true },
        ],
      },
    ],
    coldSolveProblemId: 'lab-m11-bfs-shortest',
  },
  {
    id: 'm12-dp',
    order: 12,
    track: 'cp',
    title: 'Module 12: Dynamic Programming (1D -> 2D)',
    subtitle: 'States, transitions, base cases: turning overlapping subproblems into fast tables.',
    playlistLectures: 'L85 – L125',
    cfRange: '1300 – 1600+',
    prerequisites: [
      { symbol: 'State Meaning', meaning: 'Write down in English what `dp[i]` or `dp[i][j]` represents FIRST.', example: 'dp[x] = min coins for sum x' },
      { symbol: 'Base Case', meaning: 'Smallest known truth (`dp[0] = 0` or `1`) before loops begin.', example: 'dp[0] = 0;' },
      { symbol: 'INF = 1e9 (not INT_MAX)', meaning: 'Prevents `INF + 1` wrapping negative in minimization DP.', example: 'const int INF = 1e9;' },
    ],
    visualizer: {
      type: 'graph-dp',
      preset: 'dp-coins',
      caption: 'Step cell-by-cell through `dp[0..S]` and watch each state pull from `dp[x - coin] + 1`.',
    },
    mentalModels: [
      {
        id: 'mm-12-1',
        title: 'The 3-Question DP Framework',
        plainEnglishWhy: 'Sometimes greedy fails (for coins `{1, 3, 4}` and `S = 6`, greedy picks `4+1+1 = 3` coins, while `3+3 = 2` is better!). Dynamic Programming remembers optimal answers for smaller sums so you build up the exact best answer fast.',
        analogy: 'Instead of solving sum `6` from scratch, look at your notebook where you ALREADY solved `dp[5]`, `dp[3]`, and `dp[2]`—just add `+1` coin to the best one!',
        summary: 'Answer 3 questions: (1) `dp[x]` = min coins to make sum `x`; (2) `dp[0] = 0` (0 coins make sum 0); (3) `dp[x] = min(dp[x], dp[x - c] + 1)`.',
        codeSnippet: `const int INF = 1e9;
vector<int> dp(S + 1, INF);
dp[0] = 0;
for (int x = 1; x <= S; x++) {
    for (int c : coins) {
        if (x >= c) dp[x] = min(dp[x], dp[x - c] + 1);
    }
}`,
        codeLines: [
          { code: 'const int INF = 1e9;', meaning: 'A big placeholder meaning "impossible so far" (safe from overflow when adding `+ 1`!).', state: 'INF = 1,000,000,000' },
          { code: 'vector<int> dp(S + 1, INF);', meaning: 'Creates our DP notebook `dp[0..S]`, initially marking every sum impossible (`INF`).', state: 'dp = [INF, INF, ...]' },
          { code: 'dp[0] = 0;', meaning: 'Base case: you need `0` coins to make sum `0`.', state: 'dp[0] = 0' },
          { code: 'for (int x = 1; x <= S; x++) {', meaning: 'Solves sums from smallest (`1`) up to `S` in order, so smaller answers are always ready!' },
          { code: '    for (int c : coins) {', meaning: 'Tries using coin `c` as the LAST coin to reach `x`.' },
          { code: '        if (x >= c) dp[x] = min(dp[x], dp[x - c] + 1);', meaning: 'Only if `x >= c`, look back at `dp[x - c]` (already solved!), add `1` coin, and keep the smallest!', state: 'For x=6, c=3: dp[3]+1 = 1+1 = 2' },
          { code: '    }', meaning: 'Finished trying all coins for sum `x`.' },
          { code: '}', meaning: 'Now `dp[S]` holds the exact minimum coins (or `INF` if impossible)!' },
        ],
        commonMistake: 'Initializing `INF = INT_MAX`—then `dp[x - c] + 1` overflows to `-2,147,483,648` and breaks `min()`!',
        keyTakeaway: 'Always use `const int INF = 1e9;` for minimization DP.',
      },
    ],
    microChecks: [
      {
        id: 'mc-12-1',
        kind: 'predict',
        prompt: 'With coins `{1, 3, 4}` and target `6`, what do Greedy vs DP return?',
        code: `// Greedy takes largest <= remaining`,
        hint: 'Greedy always grabs `4` first (`6 - 4 = 2`, then `1 + 1`). What two coins sum to `6`?',
        options: ['Greedy gives 3 (4+1+1), DP gives 2 (3+3)', 'Both give 2', 'Both give 3'],
        correctIndex: 0,
        explanation: 'This is the classic proof of why arbitrary coin sets require DP rather than greedy.',
      },
    ],
    labs: [
      {
        id: 'lab-m12-coin-dp',
        moduleId: 'm12-dp',
        title: 'Minimum Coins DP (Breaking Greedy)',
        cfRating: 1300,
        tags: ['dp', '1d-dp'],
        playlistRef: 'L104: Minimum Number of Coins',
        statement:
          'Given `k` distinct coin denominations and target sum `S`, find the minimum number of coins needed to form `S` (unlimited supply of each coin). Print `-1` if `S` cannot be formed.',
        inputFormat: 'Line 1: `k S` (`1 <= k <= 100`, `0 <= S <= 10^4`). Line 2: `k` positive integers `c[i]`.',
        outputFormat: 'Minimum coins, or `-1`.',
        constraintsText: '1 <= k <= 100, 0 <= S <= 10^4',
        examples: [{ input: '3 6\n1 3 4', output: '2', note: '3 + 3 = 6 uses 2 coins.' }],
        stage1Constraints: {
          question: 'With `k <= 100` and `S <= 10^4`, what is the time complexity of `dp[0..S]`?',
          options: ['O(k * S) = 10^6 ops — instant!', 'O(2^S)'],
          correctIndex: 0,
          explanation: 'Computing each state `1..S` across `k` coins takes `k * S <= 10^6` operations.',
          targetComplexity: 'O(k * S)',
          dataTypeTip: 'Use `INF = 1e9`, and output `-1` if `dp[S] >= 1e9`.',
        },
        stage2DryRun: {
          prompt: 'Watch `dp[0..6]` fill up for `{1, 3, 4}`.',
          initialArray: [0, 1, 2, 1, 1, 2, 2],
          targetLabel: 'dp[0..6] values',
          stepQuestions: [
            {
              prompt: 'What is `dp[6]` from `min(dp[5]+1, dp[3]+1, dp[2]+1)`?',
              options: ['min(3, 2, 3) = 2', '3'],
              correctIndex: 0,
              explanation: '`dp[3] + 1 = 1 + 1 = 2`!',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-dp',
            prompt: 'Why use `1e9` instead of `INT_MAX` for `INF`?',
            options: ['`INT_MAX + 1` overflows to `-2147483648` and beats every real answer!', '1e9 is prime'],
            correctIndex: 0,
            hint: 'Adding `+ 1` to `INT_MAX` wraps around to negative!',
            takeaway: 'Using `const int INF = 1e9;` keeps `INF + 1` safely positive.',
          },
        ],
        starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, S;
    cin >> k >> S;
    vector<int> coins(k);
    for (int& c : coins) cin >> c;
    // Compute dp[0..S]
    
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
        for (int c : coins) {
            if (x >= c) dp[x] = min(dp[x], dp[x - c] + 1);
        }
    }
    cout << (dp[S] >= INF ? -1 : dp[S]) << "\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Greedy breaker', input: '3 6\n1 3 4\n', expectedOutput: '2' },
          { id: 'tc2', name: 'Impossible', input: '2 5\n2 4\n', expectedOutput: '-1' },
          { id: 'tc3', name: 'S=0', input: '2 0\n3 5\n', expectedOutput: '0', hidden: true },
        ],
      },
    ],
    coldSolveProblemId: 'lab-m12-coin-dp',
  },
  // Parallel Placement DSA Track (Sync with Love Babbar anytime)
  {
    id: 'p1-pointers-memory',
    order: 13,
    track: 'dsa',
    title: 'Track P1: Pointers & Dynamic Memory',
    subtitle: 'Addresses (`&`), dereferencing (`*`), pointer arithmetic, references, and `new`/`delete`.',
    playlistLectures: 'L25 – L30',
    cfRange: 'Placement DSA',
    prerequisites: [
      { symbol: '&x (Address-Of)', meaning: 'Returns the RAM memory address where variable `x` lives.', example: 'int* p = &x;' },
      { symbol: '*p (Dereference)', meaning: 'Reads or modifies the value stored at address `p`.', example: '*p = 25;' },
      { symbol: 'new / delete[]', meaning: 'Allocates dynamic heap memory and frees it to avoid leaks.', example: 'int* a = new int[n]; delete[] a;' },
    ],
    visualizer: {
      type: 'pointer-ll',
      preset: 'pointers',
      caption: 'See memory addresses (`0x100`) and watch `*p = 99` mutate the target box live.',
    },
    mentalModels: [
      {
        id: 'mm-p1-1',
        title: 'Pointer = Sticky Note Holding an Address',
        plainEnglishWhy: 'Every variable lives at a numbered address in RAM. Pointers let you store and pass that address directly—essential for linked lists, trees, and placement interviews.',
        analogy: '`int x = 10;` puts `10` inside locker `0x100`. `int* p = &x;` writes `0x100` on sticky note `p`. `*p` walks to `0x100` and opens the locker!',
        summary: '`&x` means "address of `x`". `int* p` declares a pointer. `*p` means "go to the address stored in `p` and read/write that box".',
        codeSnippet: `int x = 10;
int* p = &x;
*p = 25;`,
        codeLines: [
          { code: 'int x = 10;', meaning: 'Creates an integer box `x` holding `10` (say at RAM address `0x100`).', state: '0x100 (x) = 10' },
          { code: 'int* p = &x;', meaning: '`&x` fetches `x`\'s address (`0x100`), and `int* p` stores that address inside pointer `p`.', state: 'p = 0x100 (points to x)' },
          { code: '*p = 25;', meaning: '`*p` follows the address inside `p` back to `x` and overwrites `x` with `25`!', state: 'x is now 25!' },
        ],
        commonMistake: 'Dereferencing `*p` when `p` is `nullptr` or uninitialized (causes an instant crash!).',
        keyTakeaway: '`&` gets an address; `*` follows an address.',
      },
    ],
    microChecks: [
      {
        id: 'mc-p1-1',
        kind: 'predict',
        prompt: 'What does this print?',
        code: `int a = 5;
int* p = &a;
(*p)++;
cout << a;`,
        hint: '`p` points to `a`, so `(*p)++` adds `1` to whatever `p` points at.',
        options: ['6', '5', 'Address of a'],
        correctIndex: 0,
        explanation: '`*p` refers directly to `a`, so `(*p)++` increments `a` to `6`.',
      },
    ],
    labs: [
      {
        id: 'lab-p1-reverse-subarray',
        moduleId: 'p1-pointers-memory',
        title: 'In-Place Subarray Reverse via References',
        cfRating: 800,
        tags: ['pointers', 'references', 'arrays'],
        playlistRef: 'L28: Reference Variables',
        statement: 'Given `n`, indices `l r` (0-indexed), and an array `a` of `n` integers, reverse the subarray `a[l..r]` in-place using a reference-based swap helper and print the resulting array.',
        inputFormat: 'Line 1: `n l r` (`0 <= l <= r < n <= 10^5`). Line 2: `n` integers.',
        outputFormat: 'Print the `n` space-separated integers.',
        constraintsText: '1 <= n <= 10^5',
        examples: [{ input: '5 1 3\n10 20 30 40 50', output: '10 40 30 20 50' }],
        stage1Constraints: {
          question: 'What complexity is an in-place two-pointer swap across `[l, r]`?',
          options: ['O(n) time, O(1) extra space', 'O(n^2)'],
          correctIndex: 0,
          explanation: 'Swapping `a[l++]` and `a[r--]` touches each element at most once.',
          targetComplexity: 'O(n)',
          dataTypeTip: 'Pass `int& x, int& y` to your `mySwap` helper so swaps actually persist!',
        },
        stage2DryRun: {
          prompt: 'Trace `l=1, r=3` on `[10, 20, 30, 40, 50]`.',
          initialArray: [10, 20, 30, 40, 50],
          targetLabel: 'Subarray [1..3]',
          stepQuestions: [
            {
              prompt: 'Why would `void mySwap(int x, int y)` (without `&`) fail to change `a`?',
              options: ['It only swaps local copies!', 'Syntax error'],
              correctIndex: 0,
              explanation: 'Pass-by-value copies arguments; `&` binds directly to `a[l]` and `a[r]`.',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-p1',
            prompt: 'Loop condition for reversing `[l, r]` is:',
            options: ['while (l < r)', 'while (l <= r)'],
            correctIndex: 0,
            hint: 'Middle element stays in place when `l == r`.',
            takeaway: 'Use `while (l < r) mySwap(a[l++], a[r--]);`.',
          },
        ],
        starterCode: `#include <iostream>
#include <vector>
using namespace std;

void mySwap(int& x, int& y) {
    int tmp = x; x = y; y = tmp;
}

int main() {
    int n, l, r;
    cin >> n >> l >> r;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Reverse [l, r] using mySwap
    
    return 0;
}`,
        cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

void mySwap(int& x, int& y) {
    int tmp = x; x = y; y = tmp;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, l, r;
    cin >> n >> l >> r;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    while (l < r) mySwap(a[l++], a[r--]);
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << a[i];
    }
    cout << "\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Sample', input: '5 1 3\n10 20 30 40 50\n', expectedOutput: '10 40 30 20 50' },
          { id: 'tc2', name: 'Single index', input: '3 1 1\n1 2 3\n', expectedOutput: '1 2 3' },
        ],
      },
    ],
    coldSolveProblemId: 'lab-p1-reverse-subarray',
  },
  {
    id: 'p2-oops',
    order: 14,
    track: 'dsa',
    title: 'Track P2: Object-Oriented Programming (OOPs)',
    subtitle: 'Classes, constructors, encapsulation, inheritance, polymorphism, and custom CP structs.',
    playlistLectures: 'L42 – L43',
    cfRange: 'Placement DSA',
    prerequisites: [
      { symbol: 'struct vs class', meaning: '`struct` defaults to `public:`; `class` defaults to `private:`.', example: 'struct Point { int x, y; };' },
      { symbol: 'Constructor', meaning: 'Runs automatically when creating an object to initialize fields.', example: 'Rect(int w, int h) : w(w), h(h) {}' },
      { symbol: 'virtual / override', meaning: 'Lets a base pointer (`Shape*`) run the derived class method.', example: 'virtual long long area() const = 0;' },
    ],
    visualizer: {
      type: 'stl',
      preset: 'stl-playground',
      caption: 'Explore structured objects and custom sorting order in containers.',
    },
    mentalModels: [
      {
        id: 'mm-p2-1',
        title: 'Class/Struct = Custom Blueprint With Methods',
        plainEnglishWhy: 'When each item has multiple pieces of data (like a student\'s `name` AND `score`), bundling them into one `struct` or `class` lets you store and sort them cleanly together.',
        analogy: 'A blueprint stamps out custom boxes that hold multiple fields (`name`, `score`) plus setup rules (`constructor`).',
        summary: 'In interviews, know Encapsulation, Inheritance, Polymorphism, and Abstraction. In CP, `struct` + a custom `sort` lambda is super handy.',
        codeSnippet: `struct Student {
    string name;
    int score;
};
// Inside sort lambda:
if (a.score != b.score) return a.score > b.score;
return a.name < b.name;`,
        codeLines: [
          { code: 'struct Student {', meaning: 'Defines a new custom type named `Student` (`struct` makes fields `public` by default).' },
          { code: '    string name;', meaning: 'Every `Student` object holds a text `name`.' },
          { code: '    int score;', meaning: 'Every `Student` object also holds an integer `score`.' },
          { code: '};', meaning: 'Ends the `struct` blueprint (notice the `;` after `}`!).' },
          { code: '// Inside sort lambda:', meaning: 'Custom tie-breaking rule comparing two students `a` and `b`.' },
          { code: 'if (a.score != b.score) return a.score > b.score;', meaning: 'If scores differ, put the HIGHER score (`>`) first!' },
          { code: 'return a.name < b.name;', meaning: 'If scores tied, put the alphabetically smaller name (`<`) first!' },
        ],
        commonMistake: 'Forgetting the `;` after `struct { ... };` or using `<=` instead of `<` in `std::sort` comparators.',
        keyTakeaway: '`struct` defaults to `public:` members while `class` defaults to `private:`.',
      },
    ],
    microChecks: [
      {
        id: 'mc-p2-1',
        kind: 'predict',
        prompt: 'What is the ONLY visibility difference between `struct` and `class` in C++?',
        code: `struct A { int x; };
class B { int x; };`,
        hint: 'Try accessing `obj.x` from `main()`: one allows it by default, the other blocks it as `private`!',
        options: ['`struct` members default to `public`, `class` members default to `private`', '`struct` cannot have functions', '`class` cannot use constructors'],
        correctIndex: 0,
        explanation: 'Both `struct` and `class` support constructors, methods, and inheritance; only default access differs!',
      },
    ],
    labs: [
      {
        id: 'lab-p2-leaderboard',
        moduleId: 'p2-oops',
        title: 'Custom Class Leaderboard Sort',
        cfRating: 900,
        tags: ['oops', 'struct', 'comparator'],
        playlistRef: 'L42: Classes & Comparators',
        statement: 'Given `n` students with `(name, score)`, sort them by **highest score first**. If two students tie on score, sort alphabetically by `name` (ascending). Print the sorted names, one per line.',
        inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Next `n` lines: `name score`.',
        outputFormat: 'Print `n` sorted names.',
        constraintsText: '1 <= n <= 10^4',
        examples: [{ input: '3\nBob 90\nAlice 90\nZed 95', output: 'Zed\nAlice\nBob' }],
        stage1Constraints: {
          question: 'How do we sort a `vector<Student>` in `O(n log n)`?',
          options: ['Custom comparator `sort(v.begin(), v.end(), ...)`', 'Bubble sort in O(n^2)'],
          correctIndex: 0,
          explanation: 'A lambda comparator defines strict weak ordering cleanly.',
          targetComplexity: 'O(n log n)',
          dataTypeTip: 'In comparator `(const Student& a, const Student& b)`: return `a.score > b.score` when scores differ, else `a.name < b.name`.',
        },
        stage2DryRun: {
          prompt: 'Compare `(Bob, 90)` vs `(Alice, 90)`.',
          initialArray: [90, 90, 95],
          targetLabel: 'Scores [90, 90, 95]',
          stepQuestions: [
            {
              prompt: 'When `a.score == b.score`, which comes first?',
              options: ['`a.name < b.name` (Alice before Bob)', '`a.name > b.name`'],
              correctIndex: 0,
              explanation: 'Alphabetical tie-break means smaller string first.',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-oop',
            prompt: 'Why must a C++ comparator return `false` when `a` and `b` are completely equal?',
            options: ['Strict weak ordering requirement of `std::sort`', 'C++ forbids `<=`'],
            correctIndex: 0,
            hint: 'Use `<` or `>`, never `<=` or `>=` in `std::sort` comparators!',
            takeaway: 'Never write `<=` inside a `sort` comparator.',
          },
        ],
        starterCode: `#include <bits/stdc++.h>
using namespace std;

class Student {
public:
    string name;
    int score;
    Student(string n, int s) : name(n), score(s) {}
};

int main() {
    int n;
    cin >> n;
    vector<Student> v;
    for (int i = 0; i < n; i++) {
        string name; int score;
        cin >> name >> score;
        v.emplace_back(name, score);
    }
    // Sort v and print names
    
    return 0;
}`,
        cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

class Student {
public:
    string name;
    int score;
    Student(string n, int s) : name(n), score(s) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Student> v;
    for (int i = 0; i < n; i++) {
        string name; int score;
        cin >> name >> score;
        v.emplace_back(name, score);
    }
    sort(v.begin(), v.end(), [](const Student& a, const Student& b) {
        if (a.score != b.score) return a.score > b.score;
        return a.name < b.name;
    });
    for (const auto& s : v) cout << s.name << "\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Sample', input: '3\nBob 90\nAlice 90\nZed 95\n', expectedOutput: 'Zed\nAlice\nBob' },
          { id: 'tc2', name: 'Single', input: '1\nAadi 100\n', expectedOutput: 'Aadi' },
        ],
      },
    ],
    coldSolveProblemId: 'lab-p2-leaderboard',
  },
  {
    id: 'p3-linked-lists',
    order: 15,
    track: 'dsa',
    title: 'Track P3: Linked Lists',
    subtitle: 'Singly/Doubly/Circular lists, 3-pointer reversal, slow-fast middle, and Floyd cycle detection.',
    playlistLectures: 'L44 – L53',
    cfRange: 'Placement DSA',
    prerequisites: [
      { symbol: 'Node->next', meaning: 'Arrow `->` accesses a field through a pointer (`(*node).next`).', example: 'cur = cur->next;' },
      { symbol: 'nullptr Guard', meaning: 'Always verify `cur != nullptr` before accessing `cur->val` or `cur->next`.', example: 'while (cur != nullptr)' },
      { symbol: 'Dummy Head', meaning: '`Node dummy(0); dummy.next = head;` simplifies head deletions & merges.', example: 'return dummy.next;' },
    ],
    visualizer: {
      type: 'pointer-ll',
      preset: 'linked-list-reverse',
      caption: 'Step through `prev`, `curr`, and `next` pointers to watch a Linked List reverse without losing nodes.',
    },
    mentalModels: [
      {
        id: 'mm-p3-1',
        title: 'Save `next` BEFORE Breaking the Arrow!',
        plainEnglishWhy: 'Linked lists connect nodes via `next` pointers instead of sitting side-by-side in memory. Reversing one means flipping every arrow backward without losing the rest of the chain!',
        analogy: 'Crossing a rope bridge: grab the next rope (`Node* nxt = curr->next;`) BEFORE cutting the rope behind you (`curr->next = prev;`)!',
        summary: 'Keep 3 pointers (`prev`, `curr`, `nxt`) and flip one arrow per loop step in `O(N)` time and `O(1)` extra space.',
        codeSnippet: `Node* prev = nullptr;
Node* curr = head;
while (curr != nullptr) {
    Node* nxt = curr->next;
    curr->next = prev;
    prev = curr;
    curr = nxt;
}`,
        codeLines: [
          { code: 'Node* prev = nullptr;', meaning: 'The node behind `curr`. At the start, nothing is behind `head`, so `prev` is `nullptr`.', state: 'prev = null' },
          { code: 'Node* curr = head;', meaning: '`curr` starts at the first node of the list.', state: 'curr = 10 -> 20 -> 30' },
          { code: 'while (curr != nullptr) {', meaning: 'Keep flipping arrows until `curr` walks past the very last node.' },
          { code: '    Node* nxt = curr->next;', meaning: 'Step 1 (SAVE!): Remember where the rest of the list lives BEFORE overwriting `curr->next`!', state: 'nxt = 20 -> 30' },
          { code: '    curr->next = prev;', meaning: 'Step 2 (FLIP!): Point `curr`\'s arrow backward to `prev`.', state: '10 -> null' },
          { code: '    prev = curr;', meaning: 'Step 3 (SLIDE): Move `prev` one step forward onto `curr`.', state: 'prev = 10' },
          { code: '    curr = nxt;', meaning: 'Step 4 (SLIDE): Move `curr` forward onto the saved `nxt`.', state: 'curr = 20' },
          { code: '}', meaning: 'When `curr` hits `nullptr`, `prev` points to the NEW head (`30 -> 20 -> 10`)!' },
        ],
        commonMistake: 'Writing `curr->next = prev;` first—which immediately loses the address of the rest of the list!',
        keyTakeaway: 'When `curr` hits `nullptr`, `prev` is the NEW head.',
      },
    ],
    microChecks: [
      {
        id: 'mc-p3-1',
        kind: 'predict',
        prompt: 'In Floyd\'s slow-fast cycle detection, how fast do `slow` and `fast` move?',
        code: `slow = slow->next; fast = fast->next->next;`,
        hint: 'Count how many `->next` jumps `slow` makes vs `fast` makes!',
        options: ['Slow moves 1 step, Fast moves 2 steps', 'Both move 2 steps', 'Fast moves N steps'],
        correctIndex: 0,
        explanation: 'If there is a cycle, the relative speed of 1 step per turn guarantees `fast` catches `slow` inside the cycle.',
      },
    ],
    labs: [
      {
        id: 'lab-p3-reverse-ll',
        moduleId: 'p3-linked-lists',
        title: 'Reverse a Singly Linked List',
        cfRating: 900,
        tags: ['linked-list', 'pointers'],
        playlistRef: 'L45: Reverse Linked List',
        statement: 'Read `n` integers, construct a singly linked list in the given order, reverse the linked list in-place by rewiring `next` pointers, and print the reversed list.',
        inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Line 2: `n` integers.',
        outputFormat: 'Print the reversed sequence space-separated.',
        constraintsText: '1 <= n <= 10^4',
        examples: [{ input: '4\n10 20 30 40', output: '40 30 20 10' }],
        stage1Constraints: {
          question: 'Time and extra space complexity of iterative 3-pointer reversal?',
          options: ['O(n) time, O(1) extra space', 'O(n^2) time'],
          correctIndex: 0,
          explanation: 'Each node pointer is updated exactly once.',
          targetComplexity: 'O(n)',
          dataTypeTip: 'Always check `curr != nullptr` before `curr->next`.',
        },
        stage2DryRun: {
          prompt: 'Trace `[10 -> 20 -> 30]`.',
          initialArray: [10, 20, 30],
          targetLabel: 'List nodes',
          stepQuestions: [
            {
              prompt: 'At the end of `while (curr != nullptr)`, which pointer holds the new head?',
              options: ['`prev`', '`curr` (which is nullptr)'],
              correctIndex: 0,
              explanation: '`curr` stops at `nullptr`; `prev` points to the last visited node (`30`).',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-ll',
            prompt: 'Order inside the `while` loop:',
            options: [
              'Save `nxt = curr->next` -> point `curr->next = prev` -> advance `prev = curr; curr = nxt;`',
              'Point `curr->next = prev` first',
            ],
            correctIndex: 0,
            hint: 'If you overwrite `curr->next` first, you lose the rest of the list!',
            takeaway: 'Save `nxt` first every time.',
          },
        ],
        starterCode: `#include <iostream>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v) : val(v), next(nullptr) {}
};

int main() {
    int n;
    cin >> n;
    Node *head = nullptr, *tail = nullptr;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        Node* node = new Node(x);
        if (!head) head = tail = node;
        else { tail->next = node; tail = node; }
    }
    // Reverse head in-place and print
    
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
    int n;
    cin >> n;
    Node *head = nullptr, *tail = nullptr;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        Node* node = new Node(x);
        if (!head) head = tail = node;
        else { tail->next = node; tail = node; }
    }
    Node *prev = nullptr, *curr = head;
    while (curr) {
        Node* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    for (Node* p = prev; p; p = p->next) {
        if (p != prev) cout << ' ';
        cout << p->val;
    }
    cout << "\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Sample', input: '4\n10 20 30 40\n', expectedOutput: '40 30 20 10' },
          { id: 'tc2', name: 'Single', input: '1\n7\n', expectedOutput: '7' },
        ],
      },
    ],
    coldSolveProblemId: 'lab-p3-reverse-ll',
  },
];
