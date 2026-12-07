import { PracticeProblem } from '../types';

export const PRACTICE_P1_P3: PracticeProblem[] = [
  // ==================== TRACK P1: POINTERS & DYNAMIC MEMORY (10 problems) ====================
  {
    id: 'p-p1-01',
    moduleId: 'p1-pointers-memory',
    order: 1,
    title: 'Swap Two Values via Pointers',
    difficulty: 'Warmup',
    playlistRef: 'L25: Pointer Dereferencing',
    statement: 'Write a `void ptrSwap(int* a, int* b)` function that swaps two integers using pointers, read `x y`, swap them, and print `x y`.',
    inputFormat: 'Two integers `x y`.',
    outputFormat: 'Swapped `x y`.',
    constraintsText: '-10^9 <= x, y <= 10^9',
    examples: [{ input: '4 9', output: '9 4' }],
    hints: [
      'Inside `ptrSwap(int* a, int* b)`: `int tmp = *a; *a = *b; *b = tmp;`.',
      'Call it from `main()` using `ptrSwap(&x, &y);`!',
    ],
    logicWalkthrough: [
      'Pass memory addresses `&x` and `&y` into `ptrSwap` and dereference `*a`, `*b` to swap.',
    ],
    starterCode: `#include <iostream>
using namespace std;

void ptrSwap(int* a, int* b) {
    // Swap values pointed to by a and b
    
}

int main() {
    int x, y;
    cin >> x >> y;
    ptrSwap(&x, &y);
    cout << x << " " << y << "\\n";
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

void ptrSwap(int* a, int* b) {
    int tmp = *a; *a = *b; *b = tmp;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int x, y;
    cin >> x >> y;
    ptrSwap(&x, &y);
    cout << x << " " << y << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '4 9', input: '4 9\n', expectedOutput: '9 4' },
      { id: 't2', name: 'Negatives', input: '-5 12\n', expectedOutput: '12 -5' },
    ],
  },
  {
    id: 'p-p1-02',
    moduleId: 'p1-pointers-memory',
    order: 2,
    title: 'Pointer Arithmetic Array Sum',
    difficulty: 'Warmup',
    playlistRef: 'L26: Pointer Arithmetic',
    statement: 'Read `n` integers into a dynamically allocated array (`new int[n]`), compute the sum by advancing a pointer `int* p = arr` (`*(p + i)` or `p++`), print the sum, and `delete[] arr`.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers (`|a[i]| <= 10^9`).',
    outputFormat: 'Total sum in `long long`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '4\n10 20 30 40', output: '100' }],
    hints: [
      'Allocate with `int* arr = new int[n];` and read `cin >> *(arr + i)`.',
      'Free memory at the end with `delete[] arr;`!',
    ],
    logicWalkthrough: [
      'Walk pointer `p` from `arr` to `arr + n`, adding `*p` to `long long sum`.',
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
    int* arr = new int[n];
    for (int i = 0; i < n; i++) cin >> *(arr + i);
    long long sum = 0;
    for (int* p = arr; p < arr + n; p++) sum += *p;
    cout << sum << "\\n";
    delete[] arr;
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4\n10 20 30 40\n', expectedOutput: '100' },
      { id: 't2', name: 'Overflow check', input: '3\n1000000000 1000000000 1000000000\n', expectedOutput: '3000000000' },
    ],
  },
  {
    id: 'p-p1-03',
    moduleId: 'p1-pointers-memory',
    order: 3,
    title: 'In-Place Subarray Reverse via References',
    difficulty: 'Warmup',
    playlistRef: 'L28: Reference Variables',
    statement: 'Given `n`, indices `l r` (0-indexed), and `n` integers, reverse subarray `a[l..r]` in-place using a reference swap helper and print the resulting array.',
    inputFormat: 'Line 1: `n l r` (`0 <= l <= r < n <= 10^5`). Line 2: `n` integers.',
    outputFormat: 'Print the `n` space-separated integers.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5 1 3\n10 20 30 40 50', output: '10 40 30 20 50' }],
    hints: [
      'Loop `while (l < r) mySwap(a[l++], a[r--]);` where `mySwap` takes `int& x, int& y`.',
    ],
    logicWalkthrough: [
      'Pass references so swaps modify the actual elements inside `a`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

void mySwap(int& x, int& y) {
    int t = x; x = y; y = t;
}

int main() {
    int n, l, r;
    cin >> n >> l >> r;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

void mySwap(int& x, int& y) { int t = x; x = y; y = t; }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, l, r;
    cin >> n >> l >> r;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    while (l < r) mySwap(a[l++], a[r--]);
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << a[i];
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5 1 3\n10 20 30 40 50\n', expectedOutput: '10 40 30 20 50' },
      { id: 't2', name: 'Single index', input: '3 1 1\n1 2 3\n', expectedOutput: '1 2 3' },
    ],
  },
  {
    id: 'p-p1-04',
    moduleId: 'p1-pointers-memory',
    order: 4,
    title: 'Find Min & Max via Pointer Out-Params',
    difficulty: 'Core',
    playlistRef: 'L25: Returning Multiple Results via Pointers',
    statement: 'Read `n` integers, write `void getMinMax(const int* arr, int n, int* outMin, int* outMax)` and print `min max`.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers.',
    outputFormat: '`min max`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '4\n8 2 15 4', output: '2 15' }],
    hints: [
      'Initialize `*outMin = arr[0]; *outMax = arr[0];`.',
      'Update `*outMin` and `*outMax` across `i = 1..n-1`.',
    ],
    logicWalkthrough: [
      'Pass `&mn, &mx` into `getMinMax` to populate both variables in one scan.',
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

void getMinMax(const int* arr, int n, int* outMin, int* outMax) {
    *outMin = *outMax = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < *outMin) *outMin = arr[i];
        if (arr[i] > *outMax) *outMax = arr[i];
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    int mn, mx;
    getMinMax(a.data(), n, &mn, &mx);
    cout << mn << " " << mx << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4\n8 2 15 4\n', expectedOutput: '2 15' },
      { id: 't2', name: 'Single', input: '1\n-7\n', expectedOutput: '-7 -7' },
    ],
  },
  {
    id: 'p-p1-05',
    moduleId: 'p1-pointers-memory',
    order: 5,
    title: 'C-String Length via Char Pointer',
    difficulty: 'Core',
    playlistRef: 'L26: Char Pointers & Null Terminator',
    statement: 'Read a word into a `char s[1005]` buffer and compute its length by walking a `char* p = s` pointer until `*p == \'\\0\'` (without calling `strlen` or `.size()`).',
    inputFormat: 'One non-empty word (length `<= 1000`).',
    outputFormat: 'Integer length.',
    constraintsText: '1 <= |s| <= 1000',
    examples: [{ input: 'pointers', output: '8' }],
    hints: [
      'C-strings end with the null byte `\'\\0\'`.',
      'Walk `const char* p = s; while (*p != \'\\0\') p++;` — length is `p - s`!',
    ],
    logicWalkthrough: [
      'Subtracting two `char*` pointers `p - s` gives the exact number of characters between them.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    char s[1005];
    cin >> s;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    char s[1005];
    cin >> s;
    const char* p = s;
    while (*p != '\\0') p++;
    cout << (p - s) << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'pointers', input: 'pointers\n', expectedOutput: '8' },
      { id: 't2', name: 'a', input: 'a\n', expectedOutput: '1' },
    ],
  },
  {
    id: 'p-p1-06',
    moduleId: 'p1-pointers-memory',
    order: 6,
    title: 'Double Pointer Redirect (`int**`)',
    difficulty: 'Core',
    playlistRef: 'L27: Double Pointers',
    statement: 'Given `a`, `b`, and `choice` (`1` or `2`), start `int* p = &a;`. Write `void redirect(int** pp, int* target)` that changes `p` to point to `b` if `choice == 2`, then prints `*p`.',
    inputFormat: 'Three integers `a b choice` (`choice` in `{1, 2}`).',
    outputFormat: 'Value of `*p`.',
    constraintsText: 'choice in {1, 2}',
    examples: [{ input: '10 25 2', output: '25' }],
    hints: [
      'To modify WHERE a pointer `p` points inside a helper function, pass `&p` as `int** pp` and assign `*pp = target;`!',
    ],
    logicWalkthrough: [
      '`*pp` accesses `p` itself, redirecting it to `&b`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

void redirect(int** pp, int* target) {
    *pp = target;
}

int main() {
    int a, b, choice;
    cin >> a >> b >> choice;
    int* p = &a;
    if (choice == 2) redirect(&p, &b);
    cout << *p << "\\n";
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

void redirect(int** pp, int* target) { *pp = target; }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, choice;
    cin >> a >> b >> choice;
    int* p = &a;
    if (choice == 2) redirect(&p, &b);
    cout << *p << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'choice 2', input: '10 25 2\n', expectedOutput: '25' },
      { id: 't2', name: 'choice 1', input: '10 25 1\n', expectedOutput: '10' },
    ],
  },
  {
    id: 'p-p1-07',
    moduleId: 'p1-pointers-memory',
    order: 7,
    title: 'Dynamic 2D Matrix Row Sums',
    difficulty: 'Core',
    playlistRef: 'L29: Dynamic 2D Arrays (new/delete)',
    statement: 'Dynamically allocate an `R × C` 2D array using `int** mat = new int*[R]` (each row `new int[C]`), read values, print each row\'s sum, and properly `delete[]` every row and `mat`.',
    inputFormat: 'Line 1: `R C` (`1 <= R, C <= 200`). Next `R` lines: `C` integers.',
    outputFormat: '`R` row sums, one per line.',
    constraintsText: '1 <= R, C <= 200',
    examples: [{ input: '2 3\n1 2 3\n4 5 6', output: '6\n15' }],
    hints: [
      'Allocate `mat[r] = new int[C];` in a loop, and free in reverse order: `for (r) delete[] mat[r]; delete[] mat;`.',
    ],
    logicWalkthrough: [
      'Sum each row in `long long` before freeing memory.',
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
    int** mat = new int*[R];
    for (int r = 0; r < R; r++) {
        mat[r] = new int[C];
        for (int c = 0; c < C; c++) cin >> mat[r][c];
    }
    for (int r = 0; r < R; r++) {
        long long s = 0;
        for (int c = 0; c < C; c++) s += mat[r][c];
        cout << s << "\\n";
    }
    for (int r = 0; r < R; r++) delete[] mat[r];
    delete[] mat;
    return 0;
}`,
    testCases: [
      { id: 't1', name: '2x3', input: '2 3\n1 2 3\n4 5 6\n', expectedOutput: '6\n15' },
      { id: 't2', name: '1x1', input: '1 1\n-9\n', expectedOutput: '-9' },
    ],
  },
  {
    id: 'p-p1-08',
    moduleId: 'p1-pointers-memory',
    order: 8,
    title: 'Dot Product Using Pointer Walk',
    difficulty: 'Core',
    playlistRef: 'L26: Dual Pointer Traversal',
    statement: 'Given two integer arrays `A` and `B` of length `n`, compute their dot product `sum(A[i] * B[i])` using pointers `pa` and `pb`.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers `A`. Line 3: `n` integers `B` (`|val| <= 10^6`).',
    outputFormat: 'Dot product in `long long`.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '3\n1 2 3\n4 5 6', output: '32', note: '1*4 + 2*5 + 3*6 = 32.' }],
    hints: [
      'Use `1LL * (*pa) * (*pb)` so products never overflow `int`!',
    ],
    logicWalkthrough: [
      'Advance `pa++` and `pb++` together `n` times.',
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
    vector<long long> a(n), b(n);
    for (auto& x : a) cin >> x;
    for (auto& x : b) cin >> x;
    long long* pa = a.data();
    long long* pb = b.data();
    long long dot = 0;
    for (int i = 0; i < n; i++, pa++, pb++) dot += (*pa) * (*pb);
    cout << dot << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3\n1 2 3\n4 5 6\n', expectedOutput: '32' },
      { id: 't2', name: 'Negatives', input: '2\n-2 5\n3 -4\n', expectedOutput: '-26' },
    ],
  },
  {
    id: 'p-p1-09',
    moduleId: 'p1-pointers-memory',
    order: 9,
    title: 'Pointer Pair-Swap Reverse',
    difficulty: 'Mastery',
    playlistRef: 'L26: Two-Pointer via Addresses',
    statement: 'Given `n` integers, reverse the entire array using two pointers `int* l = arr` and `int* r = arr + n - 1` (`while (l < r)`).',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers.',
    outputFormat: 'Reversed `n` integers.',
    constraintsText: '1 <= n <= 10^5',
    examples: [{ input: '5\n1 2 3 4 5', output: '5 4 3 2 1' }],
    hints: [
      'Swap `*l` and `*r`, then `l++` and `r--`.',
    ],
    logicWalkthrough: [
      'Comparing pointer addresses `l < r` works directly on contiguous arrays!',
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
    int* l = a.data();
    int* r = a.data() + n - 1;
    while (l < r) {
        int tmp = *l; *l = *r; *r = tmp;
        l++; r--;
    }
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << a[i];
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5\n1 2 3 4 5\n', expectedOutput: '5 4 3 2 1' },
      { id: 't2', name: 'Single', input: '1\n99\n', expectedOutput: '99' },
    ],
  },
  {
    id: 'p-p1-10',
    moduleId: 'p1-pointers-memory',
    order: 10,
    title: 'Dynamic Resize Append Simulator',
    difficulty: 'Mastery',
    playlistRef: 'L29: Manual Vector Doubling',
    statement: 'Read `n` integers and insert them one-by-one into a manually allocated `int* buf` starting with `capacity = 1`—whenever `size == capacity`, allocate a new buffer of size `2 * capacity`, copy elements, `delete[]` the old buffer, and count how many times a resize happened.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Line 2: `n` integers.',
    outputFormat: 'Line 1: `resizeCount`. Line 2: the `n` stored integers.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '5\n10 20 30 40 50', output: '3\n10 20 30 40 50', note: 'Cap doubles: 1->2->4->8 (3 resizes).' }],
    hints: [
      'Check `if (sz == cap)` BEFORE writing `buf[sz++] = x;`.',
      'Copy old `buf[0..sz-1]` into `nextBuf`, call `delete[] buf; buf = nextBuf; cap *= 2; resizes++;`.',
    ],
    logicWalkthrough: [
      'This is literally how `std::vector::push_back` works under the hood!',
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
    int cap = 1, sz = 0, resizes = 0;
    int* buf = new int[cap];
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        if (sz == cap) {
            int* nb = new int[cap * 2];
            for (int j = 0; j < sz; j++) nb[j] = buf[j];
            delete[] buf;
            buf = nb;
            cap *= 2;
            resizes++;
        }
        buf[sz++] = x;
    }
    cout << resizes << "\\n";
    for (int i = 0; i < sz; i++) {
        if (i > 0) cout << ' ';
        cout << buf[i];
    }
    cout << "\\n";
    delete[] buf;
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'n=5', input: '5\n10 20 30 40 50\n', expectedOutput: '3\n10 20 30 40 50' },
      { id: 't2', name: 'n=1', input: '1\n7\n', expectedOutput: '0\n7' },
    ],
  },

  // ==================== TRACK P2: OBJECT-ORIENTED PROGRAMMING (10 problems) ====================
  {
    id: 'p-p2-01',
    moduleId: 'p2-oops',
    order: 1,
    title: 'Rectangle Class Methods',
    difficulty: 'Warmup',
    playlistRef: 'L42: Class & Constructor',
    statement: 'Create a `Rectangle` class with constructor `Rectangle(long long w, long long h)` and methods `area()` and `perimeter()`. Read `w h` and print `area perimeter`.',
    inputFormat: 'Two integers `w h` (`1 <= w, h <= 10^9`).',
    outputFormat: '`area perimeter`.',
    constraintsText: '1 <= w, h <= 10^9',
    examples: [{ input: '6 4', output: '24 20' }],
    hints: [
      'Use `public:` inside `class Rectangle` so `main()` can call `.area()` and `.perimeter()`.',
    ],
    logicWalkthrough: [
      'Store `long long w, h` and return `w * h` and `2 * (w + h)`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

class Rectangle {
public:
    long long w, h;
    Rectangle(long long w, long long h) : w(w), h(h) {}
    long long area() const { return w * h; }
    long long perimeter() const { return 2 * (w + h); }
};

int main() {
    long long w, h;
    cin >> w >> h;
    Rectangle r(w, h);
    cout << r.area() << " " << r.perimeter() << "\\n";
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

class Rectangle {
public:
    long long w, h;
    Rectangle(long long w, long long h) : w(w), h(h) {}
    long long area() const { return w * h; }
    long long perimeter() const { return 2 * (w + h); }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long w, h;
    cin >> w >> h;
    Rectangle r(w, h);
    cout << r.area() << " " << r.perimeter() << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '6x4', input: '6 4\n', expectedOutput: '24 20' },
      { id: 't2', name: '10^9', input: '1000000000 2\n', expectedOutput: '2000000000 2000000004' },
    ],
  },
  {
    id: 'p-p2-02',
    moduleId: 'p2-oops',
    order: 2,
    title: 'Encapsulated BankAccount Class',
    difficulty: 'Warmup',
    playlistRef: 'L42: Encapsulation & Private State',
    statement: 'Build a `BankAccount` class with a `private:` `long long balance = 0`. Process `q` operations: `DEP x` (deposit `x`) and `WD x` (withdraw `x` ONLY if `balance >= x`; ignore if insufficient). Print final `balance`.',
    inputFormat: 'Line 1: `q` (`1 <= q <= 10^4`). Next `q` lines: `DEP x` or `WD x`.',
    outputFormat: 'Final balance.',
    constraintsText: '1 <= q <= 10^4',
    examples: [{ input: '3\nDEP 100\nWD 150\nWD 40', output: '60' }],
    hints: [
      'Keep `balance` `private:` and expose `deposit(x)`, `withdraw(x)`, and `getBalance()`.',
    ],
    logicWalkthrough: [
      'Reject withdrawals where `x > balance` so balance never goes negative.',
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int q;
    cin >> q;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

class BankAccount {
    long long balance = 0;
public:
    void deposit(long long x) { balance += x; }
    void withdraw(long long x) { if (balance >= x) balance -= x; }
    long long getBalance() const { return balance; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    BankAccount acc;
    while (q--) {
        string op; long long x;
        cin >> op >> x;
        if (op == "DEP") acc.deposit(x);
        else acc.withdraw(x);
    }
    cout << acc.getBalance() << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3\nDEP 100\nWD 150\nWD 40\n', expectedOutput: '60' },
      { id: 't2', name: 'Empty', input: '1\nWD 50\n', expectedOutput: '0' },
    ],
  },
  {
    id: 'p-p2-03',
    moduleId: 'p2-oops',
    order: 3,
    title: 'Custom Student Leaderboard Sort',
    difficulty: 'Core',
    playlistRef: 'L42: Class + Comparator',
    statement: 'Given `n` students `(name, score)`, sort by **highest score first**; on tie, sort **alphabetically by name**. Print sorted names.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Next `n` lines: `name score`.',
    outputFormat: '`n` sorted names, one per line.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '3\nBob 90\nAlice 90\nZed 95', output: 'Zed\nAlice\nBob' }],
    hints: [
      'Use `sort(v.begin(), v.end(), [](const Student& a, const Student& b) { ... });`.',
    ],
    logicWalkthrough: [
      'Compare `a.score > b.score` when scores differ, else `a.name < b.name`.',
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
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

class Student {
public:
    string name; int score;
    Student(string n, int s) : name(n), score(s) {}
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Student> v;
    for (int i = 0; i < n; i++) {
        string nm; int sc; cin >> nm >> sc;
        v.emplace_back(nm, sc);
    }
    sort(v.begin(), v.end(), [](const Student& a, const Student& b) {
        if (a.score != b.score) return a.score > b.score;
        return a.name < b.name;
    });
    for (const auto& s : v) cout << s.name << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3\nBob 90\nAlice 90\nZed 95\n', expectedOutput: 'Zed\nAlice\nBob' },
      { id: 't2', name: 'Single', input: '1\nAadi 100\n', expectedOutput: 'Aadi' },
    ],
  },
  {
    id: 'p-p2-04',
    moduleId: 'p2-oops',
    order: 4,
    title: 'Complex Number Operator Overloading',
    difficulty: 'Core',
    playlistRef: 'L43: Operator Overloading (+, *)',
    statement: 'Implement a `Complex` class with `real`, `imag` and overloaded `+` and `*`. Given `(r1, i1)` and `(r2, i2)`, print their sum on line 1 and product on line 2 (`real imag`).',
    inputFormat: 'Four integers `r1 i1 r2 i2` (`|val| <= 10^4`).',
    outputFormat: 'Line 1: `(A + B)`. Line 2: `(A * B)` as `real imag`.',
    constraintsText: '|r|, |i| <= 10^4',
    examples: [{ input: '1 2 3 4', output: '4 6\n-5 10', note: '(1+2i)*(3+4i) = (3-8) + (4+6)i = -5 + 10i.' }],
    hints: [
      '`(a + bi) * (c + di) = (ac - bd) + (ad + bc)i`.',
    ],
    logicWalkthrough: [
      'Define `Complex operator+(const Complex& o) const` and `operator*`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    long long r1, i1, r2, i2;
    cin >> r1 >> i1 >> r2 >> i2;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct Complex {
    long long r, i;
    Complex operator+(const Complex& o) const { return {r + o.r, i + o.i}; }
    Complex operator*(const Complex& o) const { return {r * o.r - i * o.i, r * o.i + i * o.r}; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long r1, i1, r2, i2;
    cin >> r1 >> i1 >> r2 >> i2;
    Complex a{r1, i1}, b{r2, i2};
    Complex s = a + b, p = a * b;
    cout << s.r << " " << s.i << "\\n";
    cout << p.r << " " << p.i << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '1 2 3 4\n', expectedOutput: '4 6\n-5 10' },
      { id: 't2', name: 'Zero', input: '5 -3 0 0\n', expectedOutput: '5 -3\n0 0' },
    ],
  },
  {
    id: 'p-p2-05',
    moduleId: 'p2-oops',
    order: 5,
    title: 'Reduced Fraction Class',
    difficulty: 'Core',
    playlistRef: 'L42: Constructor Invariant Normalization',
    statement: 'Create a `Fraction(num, den)` class that auto-reduces (`gcd`) and keeps `den > 0`. Given `a/b` and `c/d`, print their sum `(a/b + c/d)` in reduced form `p q`.',
    inputFormat: 'Four integers `a b c d` (`b, d > 0`, `|a|, |c|, b, d <= 10^6`).',
    outputFormat: 'Reduced `p q` (`q > 0`).',
    constraintsText: '|a|, |c| <= 10^6, 1 <= b, d <= 10^6',
    examples: [{ input: '1 6 1 3', output: '1 2', note: '1/6 + 1/3 = 3/6 = 1/2.' }],
    hints: [
      'In the constructor: divide both `num` and `den` by `std::gcd(abs(num), abs(den))`, and flip signs if `den < 0`!',
    ],
    logicWalkthrough: [
      'Sum `num = a * d + c * b`, `den = b * d` in `long long`, then construct `Fraction(num, den)`.',
    ],
    starterCode: `#include <iostream>
#include <numeric>
using namespace std;

int main() {
    long long a, b, c, d;
    cin >> a >> b >> c >> d;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct Fraction {
    long long n, d;
    Fraction(long long num, long long den) {
        if (den < 0) { num = -num; den = -den; }
        long long g = std::gcd(abs(num), den);
        n = num / g; d = den / g;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b, c, d;
    cin >> a >> b >> c >> d;
    Fraction res(a * d + c * b, b * d);
    cout << res.n << " " << res.d << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: '1/6 + 1/3', input: '1 6 1 3\n', expectedOutput: '1 2' },
      { id: 't2', name: 'Cancel to 0', input: '-2 4 1 2\n', expectedOutput: '0 1' },
    ],
  },
  {
    id: 'p-p2-06',
    moduleId: 'p2-oops',
    order: 6,
    title: 'Polymorphic Shape Area Sum',
    difficulty: 'Core',
    playlistRef: 'L43: Inheritance & Virtual Functions',
    statement: 'Define a base class `Shape` with `virtual long long area2() const = 0` (double the area so everything stays integer!). Derive `Rect(w, h)` (`2*w*h`) and `RightTri(b, h)` (`b*h`). Read `n` shapes (`R w h` or `T b h`) and print the sum of `area2()`.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 1000`). Next `n` lines: `R w h` or `T b h`.',
    outputFormat: 'Total `area2` in `long long`.',
    constraintsText: '1 <= n <= 1000',
    examples: [{ input: '2\nR 3 4\nT 5 6', output: '54', note: '2*3*4 + 5*6 = 24 + 30 = 54.' }],
    hints: [
      'Store `vector<Shape*>` (or `unique_ptr<Shape>`), call `s->area2()` polymorphically, and remember `virtual ~Shape() = default;`!',
    ],
    logicWalkthrough: [
      'Virtual dispatch resolves `Rect::area2()` vs `RightTri::area2()` at runtime.',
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

struct Shape {
    virtual long long area2() const = 0;
    virtual ~Shape() = default;
};
struct Rect : Shape {
    long long w, h;
    Rect(long long w, long long h) : w(w), h(h) {}
    long long area2() const override { return 2 * w * h; }
};
struct RightTri : Shape {
    long long b, h;
    RightTri(long long b, long long h) : b(b), h(h) {}
    long long area2() const override { return b * h; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<unique_ptr<Shape>> shapes;
    for (int i = 0; i < n; i++) {
        char t; long long a, b; cin >> t >> a >> b;
        if (t == 'R') shapes.push_back(make_unique<Rect>(a, b));
        else shapes.push_back(make_unique<RightTri>(a, b));
    }
    long long total = 0;
    for (const auto& s : shapes) total += s->area2();
    cout << total << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '2\nR 3 4\nT 5 6\n', expectedOutput: '54' },
      { id: 't2', name: 'Single T', input: '1\nT 10 3\n', expectedOutput: '30' },
    ],
  },
  {
    id: 'p-p2-07',
    moduleId: 'p2-oops',
    order: 7,
    title: '2D Point Distance-Squared Sort',
    difficulty: 'Core',
    playlistRef: 'L42: Structs + Geometry Sort',
    statement: 'Given `n` points `(x, y)`, sort them by distance from the origin `(0, 0)` ascending (`x^2 + y^2`). On tie, smaller `x` first, then smaller `y`. Print sorted `x y` lines.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Next `n` lines: `x y` (`|x|, |y| <= 10^4`).',
    outputFormat: '`n` sorted `x y` lines.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '3\n3 4\n1 1\n-1 1', output: '-1 1\n1 1\n3 4' }],
    hints: [
      'Compare `x*x + y*y` directly in `long long` instead of calling `sqrt()` (avoids floating-point inaccuracy!).',
    ],
    logicWalkthrough: [
      'Implement `dist2()` method on `Point` struct and sort with a comparator.',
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

struct Point {
    long long x, y;
    long long d2() const { return x * x + y * y; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Point> pts(n);
    for (auto& p : pts) cin >> p.x >> p.y;
    sort(pts.begin(), pts.end(), [](const Point& a, const Point& b) {
        if (a.d2() != b.d2()) return a.d2() < b.d2();
        if (a.x != b.x) return a.x < b.x;
        return a.y < b.y;
    });
    for (auto& p : pts) cout << p.x << " " << p.y << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3\n3 4\n1 1\n-1 1\n', expectedOutput: '-1 1\n1 1\n3 4' },
      { id: 't2', name: 'Tie x then y', input: '2\n1 2\n1 -2\n', expectedOutput: '1 -2\n1 2' },
    ],
  },
  {
    id: 'p-p2-08',
    moduleId: 'p2-oops',
    order: 8,
    title: 'Inventory Manager Class',
    difficulty: 'Core',
    playlistRef: 'L42: Class + Map Encapsulation',
    statement: 'Build an `Inventory` class supporting `q` commands: `ADD item qty`, `SELL item qty` (reduce if enough stock; ignore if insufficient), and `ASK item` (print current stock, `0` if absent).',
    inputFormat: 'Line 1: `q` (`1 <= q <= 10^4`). Next `q` lines: commands.',
    outputFormat: 'Print stock for each `ASK` command.',
    constraintsText: '1 <= q <= 10^4',
    examples: [{ input: '4\nADD pen 10\nSELL pen 3\nASK pen\nASK book', output: '7\n0' }],
    hints: [
      'Wrap a `private: map<string, long long> stock;` inside `Inventory`.',
    ],
    logicWalkthrough: [
      'Check `stock[item] >= qty` before subtracting in `sell()`.',
    ],
    starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int q;
    cin >> q;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

class Inventory {
    map<string, long long> stock;
public:
    void add(const string& k, long long qty) { stock[k] += qty; }
    void sell(const string& k, long long qty) { if (stock[k] >= qty) stock[k] -= qty; }
    long long ask(const string& k) const {
        auto it = stock.find(k);
        return it == stock.end() ? 0 : it->second;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    Inventory inv;
    while (q--) {
        string cmd, item; cin >> cmd >> item;
        if (cmd == "ADD") { long long v; cin >> v; inv.add(item, v); }
        else if (cmd == "SELL") { long long v; cin >> v; inv.sell(item, v); }
        else cout << inv.ask(item) << "\\n";
    }
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4\nADD pen 10\nSELL pen 3\nASK pen\nASK book\n', expectedOutput: '7\n0' },
      { id: 't2', name: 'Oversell ignored', input: '3\nADD pen 5\nSELL pen 9\nASK pen\n', expectedOutput: '5' },
    ],
  },
  {
    id: 'p-p2-09',
    moduleId: 'p2-oops',
    order: 9,
    title: 'Static Instance Counter Class',
    difficulty: 'Mastery',
    playlistRef: 'L42: Static Members & Destructors',
    statement: 'Create a `Tracker` class with a `static int active` count incremented in its constructor and decremented in its destructor. Read `n`, create `n` heap `Tracker*` objects, destroy `k` of them (`delete`), and print `Tracker::active` (then free the rest).',
    inputFormat: 'Two integers `n k` (`0 <= k <= n <= 1000`).',
    outputFormat: 'Active count after `k` deletions.',
    constraintsText: '0 <= k <= n <= 1000',
    examples: [{ input: '5 2', output: '3' }],
    hints: [
      'In C++17+, `inline static int active = 0;` works directly inside the class!',
    ],
    logicWalkthrough: [
      'Constructor runs `active++`, destructor `~Tracker()` runs `active--`.',
    ],
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

class Tracker {
public:
    inline static int active = 0;
    Tracker() { active++; }
    ~Tracker() { active--; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<Tracker*> v(n);
    for (int i = 0; i < n; i++) v[i] = new Tracker();
    for (int i = 0; i < k; i++) { delete v[i]; v[i] = nullptr; }
    cout << Tracker::active << "\\n";
    for (int i = k; i < n; i++) delete v[i];
    return 0;
}`,
    testCases: [
      { id: 't1', name: '5 and 2', input: '5 2\n', expectedOutput: '3' },
      { id: 't2', name: 'All deleted', input: '4 4\n', expectedOutput: '0' },
    ],
  },
  {
    id: 'p-p2-10',
    moduleId: 'p2-oops',
    order: 10,
    title: 'Employee Bonus Inheritance',
    difficulty: 'Mastery',
    playlistRef: 'L43: Inheritance & Method Override',
    statement: 'Base `Employee(name, baseSalary)` has `virtual long long totalPay()` returning `baseSalary`. Subclass `Manager(name, baseSalary, bonus)` overrides `totalPay()` to return `baseSalary + bonus`. Read `n` employees (`E name sal` or `M name sal bonus`) and print total payroll.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 1000`). Next `n` lines: `E name sal` or `M name sal bonus`.',
    outputFormat: 'Total payroll in `long long`.',
    constraintsText: '1 <= n <= 1000',
    examples: [{ input: '2\nE Sam 50000\nM Priya 80000 20000', output: '150000' }],
    hints: [
      'Pass `name` and `baseSalary` up to `Employee(name, sal)` from `Manager`\'s initializer list.',
    ],
    logicWalkthrough: [
      'Sum `emp->totalPay()` polymorphically across all employees.',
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

struct Employee {
    string name; long long sal;
    Employee(string n, long long s) : name(n), sal(s) {}
    virtual long long totalPay() const { return sal; }
    virtual ~Employee() = default;
};
struct Manager : Employee {
    long long bonus;
    Manager(string n, long long s, long long b) : Employee(n, s), bonus(b) {}
    long long totalPay() const override { return sal + bonus; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<unique_ptr<Employee>> staff;
    for (int i = 0; i < n; i++) {
        char t; string nm; long long s; cin >> t >> nm >> s;
        if (t == 'M') { long long b; cin >> b; staff.push_back(make_unique<Manager>(nm, s, b)); }
        else staff.push_back(make_unique<Employee>(nm, s));
    }
    long long sum = 0;
    for (const auto& e : staff) sum += e->totalPay();
    cout << sum << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '2\nE Sam 50000\nM Priya 80000 20000\n', expectedOutput: '150000' },
      { id: 't2', name: 'Single E', input: '1\nE Bob 1000\n', expectedOutput: '1000' },
    ],
  },

  // ==================== TRACK P3: LINKED LISTS (10 problems) ====================
  {
    id: 'p-p3-01',
    moduleId: 'p3-linked-lists',
    order: 1,
    title: 'Build & Traverse Singly Linked List',
    difficulty: 'Warmup',
    playlistRef: 'L44: Singly Linked List Nodes',
    statement: 'Read `n` integers, insert them at the **tail** of a singly linked list (`Node`), then walk from `head` to `nullptr` printing `length sum`.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Line 2: `n` integers.',
    outputFormat: '`length sum` (sum in `long long`).',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '4\n5 10 15 20', output: '4 50' }],
    hints: [
      'Keep `head` and `tail` pointers so appending at tail is `O(1)`.',
    ],
    logicWalkthrough: [
      'Walk `for (Node* p = head; p; p = p->next)` counting nodes and summing `p->val`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

struct Node {
    int val; Node* next;
    Node(int v) : val(v), next(nullptr) {}
};

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val; Node* next;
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
    int len = 0; long long sum = 0;
    for (Node* p = head; p; p = p->next) { len++; sum += p->val; }
    cout << len << " " << sum << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4\n5 10 15 20\n', expectedOutput: '4 50' },
      { id: 't2', name: 'Single', input: '1\n-3\n', expectedOutput: '1 -3' },
    ],
  },
  {
    id: 'p-p3-02',
    moduleId: 'p3-linked-lists',
    order: 2,
    title: 'Insert at Head (Reverse Input Order)',
    difficulty: 'Warmup',
    playlistRef: 'L44: Insert at Head',
    statement: 'Read `n` integers and insert each one at the **head** of a linked list (`node->next = head; head = node;`), then print the list from `head` to end.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Line 2: `n` integers.',
    outputFormat: '`n` space-separated integers.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '4\n1 2 3 4', output: '4 3 2 1' }],
    hints: [
      'Each new `Node* nd = new Node(x);` sets `nd->next = head; head = nd;`.',
    ],
    logicWalkthrough: [
      'Inserting at head naturally reverses insertion order in `O(1)` per node.',
    ],
    starterCode: `#include <iostream>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    Node* head = nullptr;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        Node* nd = new Node(x);
        nd->next = head;
        head = nd;
    }
    for (Node* p = head; p; p = p->next) {
        if (p != head) cout << ' ';
        cout << p->val;
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '4\n1 2 3 4\n', expectedOutput: '4 3 2 1' },
      { id: 't2', name: 'Single', input: '1\n9\n', expectedOutput: '9' },
    ],
  },
  {
    id: 'p-p3-03',
    moduleId: 'p3-linked-lists',
    order: 3,
    title: 'Reverse a Singly Linked List',
    difficulty: 'Core',
    playlistRef: 'L45: 3-Pointer Reversal',
    statement: 'Build a singly linked list of `n` integers in order, reverse the `next` pointers in-place using `prev/curr/next`, and print the reversed values.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Line 2: `n` integers.',
    outputFormat: 'Reversed sequence.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '4\n10 20 30 40', output: '40 30 20 10' }],
    hints: [
      'Save `Node* nxt = curr->next;` BEFORE setting `curr->next = prev;`!',
    ],
    logicWalkthrough: [
      'When `curr` becomes `nullptr`, `prev` is the new `head`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    Node *head = nullptr, *tail = nullptr;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        Node* nd = new Node(x);
        if (!head) head = tail = nd;
        else { tail->next = nd; tail = nd; }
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
      { id: 't1', name: 'Sample', input: '4\n10 20 30 40\n', expectedOutput: '40 30 20 10' },
      { id: 't2', name: 'Single', input: '1\n7\n', expectedOutput: '7' },
    ],
  },
  {
    id: 'p-p3-04',
    moduleId: 'p3-linked-lists',
    order: 4,
    title: 'Middle of Linked List (Slow & Fast)',
    difficulty: 'Core',
    playlistRef: 'L45: Slow-Fast Tortoise & Hare',
    statement: 'Find the middle node of a linked list of `n` integers using slow/fast pointers (if `n` is even, return the **second** middle node—e.g. for 4 elements return the 3rd).',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Line 2: `n` integers.',
    outputFormat: 'Value of the middle node.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '4\n10 20 30 40', output: '30' }],
    hints: [
      'Start `slow = head, fast = head`.',
      'Loop `while (fast != nullptr && fast->next != nullptr)`: `slow = slow->next; fast = fast->next->next;`.',
    ],
    logicWalkthrough: [
      'When `fast` hits the end, `slow` sits right on the middle node.',
    ],
    starterCode: `#include <iostream>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    Node *head = nullptr, *tail = nullptr;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        Node* nd = new Node(x);
        if (!head) head = tail = nd;
        else { tail->next = nd; tail = nd; }
    }
    Node *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    cout << slow->val << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Even 4', input: '4\n10 20 30 40\n', expectedOutput: '30' },
      { id: 't2', name: 'Odd 5', input: '5\n1 2 3 4 5\n', expectedOutput: '3' },
    ],
  },
  {
    id: 'p-p3-05',
    moduleId: 'p3-linked-lists',
    order: 5,
    title: 'Delete K-th Node From Start',
    difficulty: 'Core',
    playlistRef: 'L44: Linked List Deletion',
    statement: 'Given a linked list of `n` integers and a 1-indexed position `k` (`1 <= k <= n`), delete the `k`-th node and print the remaining list (or `EMPTY` if `n == 1`).',
    inputFormat: 'Line 1: `n k` (`1 <= k <= n <= 10^4`). Line 2: `n` integers.',
    outputFormat: 'Remaining values, or `EMPTY`.',
    constraintsText: '1 <= k <= n <= 10^4',
    examples: [{ input: '4 2\n10 20 30 40', output: '10 30 40' }],
    hints: [
      'Use a dummy node `Node dummy(0); dummy.next = head;` so deleting `k == 1` uses the exact same code as any other `k`!',
    ],
    logicWalkthrough: [
      'Walk `k - 1` steps from `&dummy` to reach `prev`, then set `prev->next = prev->next->next`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

int main() {
    int n, k;
    cin >> n >> k;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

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
    Node dummy(0); dummy.next = head;
    Node* prev = &dummy;
    for (int i = 1; i < k; i++) prev = prev->next;
    Node* del = prev->next;
    prev->next = del->next;
    delete del;
    if (!dummy.next) { cout << "EMPTY\\n"; return 0; }
    for (Node* p = dummy.next; p; p = p->next) {
        if (p != dummy.next) cout << ' ';
        cout << p->val;
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'k=2', input: '4 2\n10 20 30 40\n', expectedOutput: '10 30 40' },
      { id: 't2', name: 'Delete head', input: '1 1\n99\n', expectedOutput: 'EMPTY' },
    ],
  },
  {
    id: 'p-p3-06',
    moduleId: 'p3-linked-lists',
    order: 6,
    title: 'Remove Duplicates in Sorted Linked List',
    difficulty: 'Core',
    playlistRef: 'L48: Remove Duplicates Sorted LL',
    statement: 'Given a sorted linked list of `n` integers, remove consecutive duplicate nodes in-place so each value appears once, and print the list.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Line 2: `n` sorted integers.',
    outputFormat: 'Deduplicated list.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '6\n1 1 2 3 3 3', output: '1 2 3' }],
    hints: [
      'While `curr != nullptr && curr->next != nullptr`: if `curr->val == curr->next->val`, unlink `curr->next = curr->next->next`, else advance `curr = curr->next`!',
    ],
    logicWalkthrough: [
      'Do NOT advance `curr` when you delete `curr->next`, because a 3rd copy might follow!',
    ],
    starterCode: `#include <iostream>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    Node *head = nullptr, *tail = nullptr;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        Node* nd = new Node(x);
        if (!head) head = tail = nd;
        else { tail->next = nd; tail = nd; }
    }
    Node* cur = head;
    while (cur && cur->next) {
        if (cur->val == cur->next->val) {
            Node* dup = cur->next;
            cur->next = dup->next;
            delete dup;
        } else cur = cur->next;
    }
    for (Node* p = head; p; p = p->next) {
        if (p != head) cout << ' ';
        cout << p->val;
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '6\n1 1 2 3 3 3\n', expectedOutput: '1 2 3' },
      { id: 't2', name: 'All same', input: '3\n5 5 5\n', expectedOutput: '5' },
    ],
  },
  {
    id: 'p-p3-07',
    moduleId: 'p3-linked-lists',
    order: 7,
    title: 'Merge Two Sorted Linked Lists',
    difficulty: 'Core',
    playlistRef: 'L49: Merge Two Sorted LL',
    statement: 'Given two sorted linked lists of lengths `n` and `m`, merge them into one sorted linked list by rewiring node pointers and print it.',
    inputFormat: 'Line 1: `n m` (`1 <= n, m <= 10^4`). Line 2: `n` sorted integers. Line 3: `m` sorted integers.',
    outputFormat: '`n + m` sorted integers.',
    constraintsText: '1 <= n, m <= 10^4',
    examples: [{ input: '3 3\n1 3 5\n2 3 6', output: '1 2 3 3 5 6' }],
    hints: [
      'Use `Node dummy(0); Node* tail = &dummy;`. Compare `a->val <= b->val` and attach the smaller node to `tail->next`!',
    ],
    logicWalkthrough: [
      'Attach whichever list remains non-null (`tail->next = a ? a : b;`) at the end.',
    ],
    starterCode: `#include <iostream>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

int main() {
    int n, m;
    cin >> n >> m;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

Node* readList(int len) {
    Node *h = nullptr, *t = nullptr;
    for (int i = 0; i < len; i++) {
        int x; cin >> x;
        Node* nd = new Node(x);
        if (!h) h = t = nd;
        else { t->next = nd; t = nd; }
    }
    return h;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    Node *a = readList(n), *b = readList(m);
    Node dummy(0); Node* tail = &dummy;
    while (a && b) {
        if (a->val <= b->val) { tail->next = a; a = a->next; }
        else { tail->next = b; b = b->next; }
        tail = tail->next;
    }
    tail->next = a ? a : b;
    for (Node* p = dummy.next; p; p = p->next) {
        if (p != dummy.next) cout << ' ';
        cout << p->val;
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '3 3\n1 3 5\n2 3 6\n', expectedOutput: '1 2 3 3 5 6' },
      { id: 't2', name: 'Disjoint', input: '2 2\n1 2\n10 20\n', expectedOutput: '1 2 10 20' },
    ],
  },
  {
    id: 'p-p3-08',
    moduleId: 'p3-linked-lists',
    order: 8,
    title: 'K-th Node From the End',
    difficulty: 'Core',
    playlistRef: 'L46: Two-Pointer Gap on LL',
    statement: 'Given a linked list of `n` nodes and `k` (`1 <= k <= n`), find the `k`-th node from the **end** (`k = 1` is the last node) in a single pass using two pointers.',
    inputFormat: 'Line 1: `n k` (`1 <= k <= n <= 10^4`). Line 2: `n` integers.',
    outputFormat: 'Value of the k-th node from the end.',
    constraintsText: '1 <= k <= n <= 10^4',
    examples: [{ input: '5 2\n10 20 30 40 50', output: '40' }],
    hints: [
      'Move `fast` `k` steps ahead first. Then move `slow` and `fast` together until `fast == nullptr`!',
    ],
    logicWalkthrough: [
      'Maintaining a fixed `k`-node gap puts `slow` right on the `k`-th node from the tail.',
    ],
    starterCode: `#include <iostream>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

int main() {
    int n, k;
    cin >> n >> k;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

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
    Node *fast = head, *slow = head;
    for (int i = 0; i < k; i++) fast = fast->next;
    while (fast) { slow = slow->next; fast = fast->next; }
    cout << slow->val << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Sample', input: '5 2\n10 20 30 40 50\n', expectedOutput: '40' },
      { id: 't2', name: 'k=n (head)', input: '3 3\n7 8 9\n', expectedOutput: '7' },
    ],
  },
  {
    id: 'p-p3-09',
    moduleId: 'p3-linked-lists',
    order: 9,
    title: 'Palindrome Linked List Check',
    difficulty: 'Mastery',
    playlistRef: 'L50: O(1) Space LL Palindrome',
    statement: 'Given a singly linked list of `n` integers, print `YES` if the sequence is a palindrome, else `NO`, in `O(n)` time and `O(1)` extra memory.',
    inputFormat: 'Line 1: `n` (`1 <= n <= 10^4`). Line 2: `n` integers.',
    outputFormat: '`YES` or `NO`.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '5\n1 2 3 2 1', output: 'YES' }],
    hints: [
      'Find middle with `slow/fast`, reverse the second half starting at `slow`, then compare first half and reversed second half!',
    ],
    logicWalkthrough: [
      'Compare `p1 = head` and `p2 = revSecondHalf` while `p2 != nullptr`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

int main() {
    int n;
    cin >> n;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    Node *head = nullptr, *tail = nullptr;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        Node* nd = new Node(x);
        if (!head) head = tail = nd;
        else { tail->next = nd; tail = nd; }
    }
    Node *slow = head, *fast = head;
    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
    Node *prev = nullptr, *cur = slow;
    while (cur) { Node* nxt = cur->next; cur->next = prev; prev = cur; cur = nxt; }
    Node *p1 = head, *p2 = prev;
    while (p2) {
        if (p1->val != p2->val) { cout << "NO\\n"; return 0; }
        p1 = p1->next; p2 = p2->next;
    }
    cout << "YES\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'Odd pal', input: '5\n1 2 3 2 1\n', expectedOutput: 'YES' },
      { id: 't2', name: 'Even pal', input: '4\n4 7 7 4\n', expectedOutput: 'YES' },
      { id: 't3', name: 'Not pal', input: '4\n1 2 3 4\n', expectedOutput: 'NO' },
    ],
  },
  {
    id: 'p-p3-10',
    moduleId: 'p3-linked-lists',
    order: 10,
    title: 'Rotate Linked List Right by K',
    difficulty: 'Mastery',
    playlistRef: 'L44: Circular Tail Link',
    statement: 'Given a linked list of `n` integers and `k` (`0 <= k <= 10^9`), rotate the list **right** by `k` places and print it.',
    inputFormat: 'Line 1: `n k` (`1 <= n <= 10^4`, `0 <= k <= 10^9`). Line 2: `n` integers.',
    outputFormat: 'Rotated list values.',
    constraintsText: '1 <= n <= 10^4',
    examples: [{ input: '5 2\n1 2 3 4 5', output: '4 5 1 2 3' }],
    hints: [
      'Reduce `k %= n`. If `k == 0`, list stays unchanged!',
      'Connect `tail->next = head` (making it temporarily circular!), walk `n - k` steps to the new tail, set `newHead = newTail->next`, and cut `newTail->next = nullptr`!',
    ],
    logicWalkthrough: [
      'Making the list circular and cutting after `n - (k % n)` steps handles any `k` in `O(n)`.',
    ],
    starterCode: `#include <iostream>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

int main() {
    int n; long long k;
    cin >> n >> k;
    
    return 0;
}`,
    cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

struct Node { int val; Node* next; Node(int v) : val(v), next(nullptr) {} };

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long k;
    cin >> n >> k;
    Node *head = nullptr, *tail = nullptr;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        Node* nd = new Node(x);
        if (!head) head = tail = nd;
        else { tail->next = nd; tail = nd; }
    }
    k %= n;
    if (k > 0) {
        tail->next = head;
        Node* newTail = tail;
        for (int i = 0; i < n - k; i++) newTail = newTail->next;
        head = newTail->next;
        newTail->next = nullptr;
    }
    for (Node* p = head; p; p = p->next) {
        if (p != head) cout << ' ';
        cout << p->val;
    }
    cout << "\\n";
    return 0;
}`,
    testCases: [
      { id: 't1', name: 'k=2', input: '5 2\n1 2 3 4 5\n', expectedOutput: '4 5 1 2 3' },
      { id: 't2', name: 'k multiple of n', input: '3 6\n10 20 30\n', expectedOutput: '10 20 30' },
    ],
  },
];
