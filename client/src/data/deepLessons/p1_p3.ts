import { ModuleSupplement } from './m5_m8';

export const P1_P3_SUPPLEMENTS: Record<string, ModuleSupplement> = {
  'p1-pointers-memory': {
    extraPrerequisites: [
      {
        symbol: 'p + 1 == addr(p) + sizeof(*p)',
        meaning: 'Pointer arithmetic scales by the pointed type size! Adding `1` to `int*` advances memory by **4 bytes** (to the next `int`), NOT 1 byte.',
        example: 'int a[3] = {10, 20, 30}; int *p = a; // *(p + 2) == 30',
      },
      {
        symbol: 'nullptr vs Dangling Pointer',
        meaning: 'After `delete p;` or `delete[] arr;`, `p` STILL holds the freed address (**dangling pointer**). Always set `p = nullptr;` immediately, or prefer `unique_ptr` / `vector` so memory frees safely!',
        example: 'delete[] arr; arr = nullptr;',
      },
      {
        symbol: 'const int *p vs int * const p',
        meaning: 'Read right-to-left: `const int *p` = pointer to read-only `int` (can move pointer, cannot mutate `*p`); `int * const p` = constant pointer (cannot move pointer, can mutate `*p`).',
        example: 'const int *p = &x; // read-only view of x',
      },
    ],
    masteryMap: [
      {
        pattern: 'Address-of (`&x`), Dereference (`*p`) & Null Guards',
        triggerSignal: 'Pass optional/nullable handle, inspect raw address, or trace pointer swaps',
        complexity: 'O(1)',
        keyPitfall: 'Dereferencing uninitialized or `nullptr` pointer causes immediate `SIGSEGV` crash!',
      },
      {
        pattern: 'Array-to-Pointer Decay (`a[i] == *(a + i)`)',
        triggerSignal: 'Passing C-style arrays to functions or subtracting pointers (`q - p`)',
        complexity: 'O(1)',
        keyPitfall: 'Calling `sizeof(arr)` inside a function measures `sizeof(int*)` (`8` bytes), NOT array byte length!',
      },
      {
        pattern: 'Stack vs Heap (`new` / `delete` / `delete[]`)',
        triggerSignal: 'Dynamic object lifetime, large buffers (`> 1MB` overflows stack!), or manual allocation',
        complexity: 'O(1) alloc / O(N) zero-init',
        keyPitfall: 'Mixing `new[]` with `delete p;` instead of `delete[] p;` leaks/corrupts heap memory!',
      },
      {
        pattern: 'Smart Pointers (`unique_ptr`, `shared_ptr`, `weak_ptr`)',
        triggerSignal: 'Modern C++ RAII ownership without memory leaks or double-free bugs',
        complexity: 'O(1) (`unique_ptr` has ZERO overhead)',
        keyPitfall: 'Reference cycle between two `shared_ptr` nodes leaks memory until one link is made `weak_ptr`!',
      },
      {
        pattern: 'Double Pointers (`int**`) & Function Mutators',
        triggerSignal: 'Modifying a caller’s pointer variable (e.g. Linked List `head`) or dynamic 2D matrix',
        complexity: 'O(1)',
        keyPitfall: 'Passing `Node* head` by value into `pushFront` and updating `head = n` inside does NOT change caller’s `head` unless passed as `Node* &head` or `Node**`!',
      },
    ],
    extraLessons: [
      {
        id: 'mm-p1-2',
        title: 'Pointer Arithmetic, Array Decay (`sizeof` Trap) & `const` Pointers',
        plainEnglishWhy: 'Arrays and pointers look interchangeable in C++, which causes two classic bugs: forgetting that `p + 1` jumps by `sizeof(T)` bytes, and calling `sizeof(a)` inside a function where `a` quietly decayed into an 8-byte pointer!',
        analogy: 'Array name `a` is simply the front door address of a hotel row where every room is 4 bytes wide. Stepping to `p + 2` walks 2 whole rooms (`8` bytes) down the hall — AND handing the key to a helper function only hands over an 8-byte keycard, NOT the blueprint of how many rooms exist!',
        summary: 'Inside `void f(int a[])`, `a` decays to `int *a`, so `sizeof(a)` returns `8` (pointer size), never array length! Always pass `(int *a, int n)` or use `vector<int>&`.',
        sampleInput: '10 20 30',
        codeSnippet: `#include <iostream>
using namespace std;

void printSum(const int *p, int n) {
    int s = 0;
    for (int i = 0; i < n; ++i) s += *(p + i); // pointer arithmetic!
    cout << "Sum = " << s << ", ptr bytes = " << sizeof(p) << "\\n";
}

int main() {
    int a[3];
    cin >> a[0] >> a[1] >> a[2];
    cout << "Array total bytes = " << sizeof(a) << "\\n";
    printSum(a, 3);
    return 0;
}`,
        codeLines: [
          { code: 'void printSum(const int *p, int n) {', meaning: '`const int *p` guarantees this helper only reads `a[i]` and cannot accidentally overwrite elements!' },
          { code: '    for (int i = 0; i < n; ++i) s += *(p + i);', meaning: '`*(p + i)` is literally identical to `p[i]` (`p` advances `i * sizeof(int)` bytes).' },
          { code: '    cout << "Sum = " << s << ", ptr bytes = " << sizeof(p) << "\\n";', meaning: 'Prints `8` on 64-bit systems (pointer size), NOT `12` (`3 * 4`)!' },
          { code: '    cout << "Array total bytes = " << sizeof(a) << "\\n";', meaning: 'Inside `main` (where `a` was declared), `sizeof(a)` IS `12` bytes!' },
        ],
        commonMistake: 'Writing `int n = sizeof(arr) / sizeof(arr[0]);` inside a helper function `void solve(int arr[])` — on 64-bit systems `8 / 4 = 2` silently breaks loops for every array!',
        keyTakeaway: 'Arrays decay to pointers at function boundaries; pass explicit size `(p, n)` or `vector<int>&`, and read `const` pointer syntax right-to-left.',
      },
      {
        id: 'mm-p1-3',
        title: 'Stack vs Heap Memory, `new`/`delete[]` & Smart Pointers (RAII)',
        plainEnglishWhy: 'Local stack arrays blow up (`Stack Overflow`) around ~1–8 MB, AND returning the address of a local stack variable creates a ticking time-bomb (`dangling pointer`). Heap memory (`new` or `vector` / `unique_ptr`) survives across functions!',
        analogy: 'Stack memory is a whiteboard wiped automatically the instant a meeting (function) ends. Heap memory is a rented storage locker that stays allocated until you explicitly check out (`delete`) — or hire a self-cleaning smart butler (`unique_ptr`) who returns the key when leaving scope!',
        summary: 'Match `new T` with `delete p`, match `new T[n]` with `delete[] arr`, NEVER return `&localVar`, and prefer `unique_ptr<T>` / `vector<T>` in production C++ so leaks & double-frees are impossible.',
        sampleInput: '4',
        codeSnippet: `#include <iostream>
#include <memory>
using namespace std;

int main() {
    int n; cin >> n;
    int *raw = new int[n];
    for (int i = 0; i < n; ++i) raw[i] = (i + 1) * 10;
    cout << "Raw last = " << raw[n - 1] << "\\n";
    delete[] raw;
    raw = nullptr;

    auto smart = make_unique<int[]>(n);
    smart[0] = 99;
    cout << "Smart first = " << smart[0] << "\\n";
    return 0; // smart automatically frees without delete[]!
}`,
        codeLines: [
          { code: '    int *raw = new int[n];', meaning: 'Allocates `n` contiguous `int`s on the Heap at runtime.' },
          { code: '    delete[] raw;', meaning: 'MUST use `delete[]` (brackets!) for array allocations; plain `delete raw;` is undefined behavior.' },
          { code: '    raw = nullptr;', meaning: 'Nulls out freed pointer so accidental reuse crashes predictably rather than silently reading garbage.' },
          { code: '    auto smart = make_unique<int[]>(n);', meaning: 'RAII smart pointer owns the heap buffer and automatically runs `delete[]` when `smart` leaves scope!' },
        ],
        commonMistake: 'Returning `&x` of a local variable (`int* bad() { int x = 5; return &x; }`) or allocating huge `int a[2000000]` locally on stack instead of global/heap (`vector`).',
        keyTakeaway: 'Never return addresses of local stack variables; pair `new[]` strictly with `delete[]`, and use `unique_ptr` / `vector` for automatic leak-free memory.',
      },
      {
        id: 'mm-p1-4',
        title: 'Double Pointers (`int**`) & Mutating Caller Pointers cleanly',
        plainEnglishWhy: 'When passing a pointer `Node* head` into a function `void insertHead(Node* head)`, changing `head = newNode` only modifies the LOCAL COPY! To mutate the caller’s pointer itself, you need EITHER a pointer-to-pointer (`Node**`) OR pointer-by-reference (`Node* &head`)!',
        analogy: 'If a friend texts you the GPS pin of a parked car (`Node* p`) and you scratch out your copy of the pin to point at a new car, your friend’s phone still points to the old car — unless you passed a reference to their phone (`Node* &head`) or its address (`Node** head`)!',
        summary: 'Use `int**` for jagged 2D arrays or C-style out-pointers (`*headRef = newNode`), or clean C++ reference-to-pointer `void pushFront(Node* &head)` (which updates the caller directly!).',
        sampleInput: '10 20',
        codeSnippet: `#include <iostream>
using namespace std;

void reassignByDoublePtr(int **pp, int *target) {
    *pp = target; // changes caller's pointer itself!
}

void reassignByRefPtr(int *&refPtr, int *target) {
    refPtr = target; // cleaner C++ reference-to-pointer syntax
}

int main() {
    int a, b; cin >> a >> b;
    int *ptr = &a;
    reassignByDoublePtr(&ptr, &b);
    cout << "After **: " << *ptr << "\\n";
    reassignByRefPtr(ptr, &a);
    cout << "After *&: " << *ptr << "\\n";
    return 0;
}`,
        codeLines: [
          { code: 'void reassignByDoublePtr(int **pp, int *target) {', meaning: '`pp` holds the address of a pointer variable (`int *`).' },
          { code: '    *pp = target; // changes caller’s pointer itself!', meaning: 'One dereference `*pp` accesses the caller’s original `int *ptr`!' },
          { code: 'void reassignByRefPtr(int *&refPtr, int *target) {', meaning: 'Idiomatic C++: reference (`&`) to a pointer (`int *`).' },
          { code: '    reassignByDoublePtr(&ptr, &b);', meaning: 'Caller passes `&ptr` (address of pointer variable).' },
        ],
        commonMistake: 'Writing `void reset(int* p) { p = nullptr; }` expecting caller’s `p` to become `nullptr` — without `* &p` or `**p`, caller’s `p` stays untouched!',
        keyTakeaway: 'Changing WHAT a pointer points to requires `T**` or `T* &`, whereas changing the value AT that address only requires `T*`.',
      },
    ],
    extraChecks: [
      {
        id: 'mc-p1-2',
        kind: 'predict',
        prompt: 'On a 64-bit judge (`sizeof(int) = 4`, `sizeof(int*) = 8`), what does `sumLen(a)` print for `int a[10]`?',
        code: `void sumLen(int a[]) { cout << sizeof(a) / sizeof(a[0]); }`,
        hint: 'Inside `sumLen`, `int a[]` silently decays to `int *a`!',
        options: ['2 (`8 / 4`, NOT `10`!)', '10', '40'],
        correctIndex: 0,
        explanation: 'Arrays decay to raw pointers in function parameters, so `sizeof(a)` returns pointer size (`8` bytes on 64-bit)!',
      },
      {
        id: 'mc-p1-3',
        kind: 'spot-bug',
        prompt: 'What dangerous bug happens in `getNum()`?',
        code: `int* getNum() {\n    int x = 42;\n    return &x;\n}`,
        hint: 'Where does `int x` live, and what happens to it the moment `getNum()` returns?',
        options: [
          'Dangling pointer: `x` lives on the stack and is destroyed when `getNum()` returns!',
          '`&x` returns `42` instead of an address',
          '`int*` cannot store odd numbers',
        ],
        correctIndex: 0,
        explanation: 'Returning the address of a local stack variable produces undefined behavior; return by value or allocate via smart pointer / `vector`.',
      },
      {
        id: 'mc-p1-4',
        kind: 'predict',
        prompt: 'Suppose `int a[4] = {10, 20, 30, 40};` and `int *p = a + 1; int *q = a + 3;`. What does `q - p` equal in C++?',
        code: `// Difference between two pointers in the same array`,
        hint: 'Pointer subtraction divides byte distance by `sizeof(int)` automatically!',
        options: ['2 elements', '8 bytes', 'Compile error'],
        correctIndex: 0,
        explanation: 'Subtracting two `T*` pointers into the same array returns the element count difference (`3 - 1 = 2`).',
      },
      {
        id: 'mc-p1-code',
        kind: 'mini-code',
        prompt: 'Complete `void swapPtr(int* a, int* b)` using pointer dereferencing (`*a`, `*b`) so `main()` swaps `x` and `y` and prints them.',
        code: '// Input: 3 8  ->  Output: 8 3',
        hint: 'Write `int tmp = *a; *a = *b; *b = tmp;` inside `swapPtr`.',
        explanation: 'Passing `&x` and `&y` lets `swapPtr` mutate the caller variables directly through dereferenced addresses.',
        starterCode: `#include <iostream>
using namespace std;

void swapPtr(int* a, int* b) {
    // Swap the values pointed to by a and b
    
}

int main() {
    int x, y;
    cin >> x >> y;
    swapPtr(&x, &y);
    cout << x << " " << y << "\\n";
    return 0;
}`,
        testCases: [
          { id: 't1', name: '3 and 8', input: '3 8\n', expectedOutput: '8 3' },
          { id: 't2', name: 'Negative and zero', input: '-5 0\n', expectedOutput: '0 -5' },
          { id: 't3', name: 'Equal numbers', input: '7 7\n', expectedOutput: '7 7', hidden: true },
        ],
      },
    ],
  },

  'p2-oops': {
    extraPrerequisites: [
      {
        symbol: 'Member Initializer List `: x(a), y(b)`',
        meaning: 'Always initialize class members using `: x(a), y(b)` instead of assigning inside `{ ... }` — it’s faster AND mandatory for `const` and reference members!',
        example: 'Node(int v) : val(v), next(nullptr) {}',
      },
      {
        symbol: 'virtual void f() override & virtual ~Base()',
        meaning: 'Without `virtual`, `Base* ptr = new Derived();` calls `Base::f()` instead of `Derived::f()` AND `delete ptr;` skips `Derived`’s destructor (memory leak)!',
        example: 'virtual ~Shape() = default;',
      },
      {
        symbol: 'Custom Comparator (`operator<` / `struct Cmp`)',
        meaning: 'Sorting custom structs in CP (`sort(all(v))` or `priority_queue<Edge>`) uses either `bool operator<(const Edge &o) const` or a lambda/functor.',
        example: 'bool operator<(const Job &o) const { return end < o.end; }',
      },
    ],
    masteryMap: [
      {
        pattern: 'Encapsulation (`private` / `public`, Constructors & Initializer Lists)',
        triggerSignal: 'Designing clean classes (`LRUCache`, `Trie`, `SegmentTree`) with invariants',
        complexity: 'O(1) construction',
        keyPitfall: 'Assigning inside constructor body instead of `: member(val)` fails for `const` or reference fields!',
      },
      {
        pattern: 'Shallow vs Deep Copy (Copy Constructor & Rule of 3/5)',
        triggerSignal: 'Class manages raw `new` heap memory and gets copied/assigned (`A b = a;`)',
        complexity: 'O(N) deep clone',
        keyPitfall: 'Default shallow copy copies raw pointer `data` so BOTH objects call `delete[] data` -> Double Free Crash!',
      },
      {
        pattern: 'Inheritance & Runtime Polymorphism (`virtual` / `override` / Vtable)',
        triggerSignal: 'Base pointer/reference `Shape* s = new Circle();` dispatching overridden behavior',
        complexity: 'O(1) vtable lookup',
        keyPitfall: 'Forgetting `virtual ~Base()` leaks derived resources; passing derived object by VALUE (`void f(Base b)`) triggers **object slicing**!',
      },
      {
        pattern: 'Operator Overloading & Custom STL Comparators',
        triggerSignal: 'Putting custom `struct` inside `std::sort`, `std::set`, `std::map`, or `priority_queue`',
        complexity: 'O(1) comparison',
        keyPitfall: 'Missing trailing `const` on `bool operator<(const T &o) const` prevents `std::set`/`priority_queue` from compiling!',
      },
      {
        pattern: 'Templates (`template <typename T>`) & Lambdas (`auto`)',
        triggerSignal: 'Writing generic Matrix Expo, DSU, or Fenwick structs reusable across types',
        complexity: 'Zero runtime cost (compile-time)',
        keyPitfall: 'Remember in `priority_queue` comparator `Cmp(a, b) == true` puts `a` LOWER (later) in queue, opposite of `std::sort`!',
      },
    ],
    extraLessons: [
      {
        id: 'mm-p2-2',
        title: 'Constructors, Initializer Lists & Deep vs Shallow Copy (Rule of 3)',
        plainEnglishWhy: 'If your class holds a raw pointer (`int* data = new int[n]`), C++’s auto-generated copy `Box b = a;` only copies the ADDRESS — so when `a` and `b` leave scope, BOTH run `delete[]` on the exact same address and CRASH!',
        analogy: 'Shallow copy hands a friend a spare key to the SAME house: when either person demolishes the house on exit, the other suffers a Double-Free disaster. Deep Copy builds a brand-new house with fresh contents (`new int[n]`)!',
        summary: 'Whenever a class manually owns heap memory, follow the **Rule of 3**: write a Destructor `~Cls()`, Copy Constructor `Cls(const Cls&)`, and Copy Assignment `operator=` (or just store `std::vector` so C++ handles all 3 safely!).',
        sampleInput: '10 99',
        codeSnippet: `#include <iostream>
using namespace std;

class Box {
public:
    int *p;
    Box(int v) : p(new int(v)) {}              // Constructor + initializer list
    Box(const Box &other) : p(new int(*other.p)) {} // Deep Copy!
    ~Box() { delete p; }                       // Destructor
};

int main() {
    int x, y; cin >> x >> y;
    Box a(x);
    Box b = a;   // Calls deep copy constructor -> separate heap int!
    *b.p = y;
    cout << "a=" << *a.p << " b=" << *b.p << "\\n";
    return 0;    // Safely deletes two distinct heap ints
}`,
        codeLines: [
          { code: '    Box(int v) : p(new int(v)) {}', meaning: 'Initializer list constructs `p` directly before entering `{}`.' },
          { code: '    Box(const Box &other) : p(new int(*other.p)) {}', meaning: 'Deep Copy Constructor allocates NEW heap memory and copies `*other.p`, NOT `other.p`!' },
          { code: '    ~Box() { delete p; }', meaning: 'Frees owned heap `int` cleanly when object leaves scope.' },
          { code: '    Box b = a;', meaning: 'Because Deep Copy allocates fresh memory, mutating `*b.p = y` leaves `*a.p == x` untouched!' },
        ],
        commonMistake: 'Writing `Box(const Box &other) : p(other.p) {}` (shallow copy!) — both objects delete the same pointer and crash with `double free`.',
        keyTakeaway: 'Raw resource ownership requires Deep Copy (Rule of 3/5); storing STL containers like `vector`/`string` automates deep copying automatically.',
      },
      {
        id: 'mm-p2-3',
        title: 'Inheritance, `virtual` Dispatch & The Virtual Destructor Rule',
        plainEnglishWhy: 'In C++, unlike Java/Python, methods are NON-virtual by default! Calling `Base* ptr = new Derived(); ptr->draw();` calls **`Base::draw()`** silently unless you mark it `virtual` — AND `delete ptr` leaks memory unless `~Base()` is ALSO `virtual`!',
        analogy: 'Without `virtual`, C++ looks only at the label on the envelope (`Base*`), ignoring what’s actually inside (`Derived`). Marking `virtual` builds a tiny lookup card (`vtable`) inside every object so C++ always dispatches to the real object type at runtime.',
        summary: 'Put `virtual` on polymorphic base methods, write `override` on derived methods (catches signature typos at compile time!), ALWAYS give polymorphic bases `virtual ~Base() = default;`, and pass by `&` or `*` to prevent slicing.',
        sampleInput: '5',
        codeSnippet: `#include <iostream>
using namespace std;

class Shape {
public:
    virtual double area() const = 0; // Pure virtual -> Abstract class!
    virtual ~Shape() = default;      // ALWAYS virtual in base class!
};

class Square : public Shape {
    double side;
public:
    Square(double s) : side(s) {}
    double area() const override { return side * side; }
};

int main() {
    double s; cin >> s;
    Shape *p = new Square(s);
    cout << "Area = " << p->area() << "\\n";
    delete p; // Runs ~Square() then ~Shape() safely!
    return 0;
}`,
        codeLines: [
          { code: '    virtual double area() const = 0;', meaning: 'Pure `virtual` (`= 0`) forces every concrete subclass to implement `area()`.' },
          { code: '    virtual ~Shape() = default;', meaning: 'Mandatory! Deleting a `Derived` via `Shape*` without `virtual` destructor skips `Derived` cleanup!' },
          { code: '    double area() const override { return side * side; }', meaning: '`override` tells compiler: "Fail compilation if this doesn’t match a virtual Base method!"' },
          { code: '    Shape *p = new Square(s);', meaning: 'Polymorphic base pointer holds `Square`; `p->area()` resolves at runtime via vtable!' },
        ],
        commonMistake: 'Forgetting `const` on an overriding method (`double area() override` omits `const`, silently failing to override!) or omitting `virtual ~Shape()`. Passing `Shape s` by value copies ONLY the `Shape` slice (`object slicing`)!',
        keyTakeaway: 'Use `virtual` + `override` + `virtual ~Base()`, and pass polymorphic objects by reference (`Shape&`) or pointer (`Shape*`), never by value.',
      },
      {
        id: 'mm-p2-4',
        title: 'Operator Overloading, Custom STL Comparators & CP `Matrix` Struct',
        plainEnglishWhy: 'In real CP contests (Dijkstra edges, interval sorting, 2D Matrix Exponentiation), writing custom `struct`s with overloaded `operator<` or `operator*` makes complex algorithms crystal-clear and bug-free!',
        analogy: 'Just like `+` adds integers and vectors concatenate cleanly, overloading `operator*` on `struct Mat` lets you write `C = A * B` cleanly inside `modPow`!',
        summary: 'Mark `operator<` `const` so `std::sort`, `set`, and `priority_queue` accept your struct; remember `sort` comparator `true` means "goes FIRST", while `priority_queue` comparator `true` means "goes BELOW top"!',
        sampleInput: '2\n1 5 3\n2 4 1',
        codeSnippet: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

struct Edge {
    int u, v, w;
    bool operator<(const Edge &other) const {
        if (w != other.w) return w < other.w;
        return u < other.u;
    }
};

int main() {
    int m; cin >> m;
    vector<Edge> edges(m);
    for (auto &e : edges) cin >> e.u >> e.v >> e.w;
    sort(edges.begin(), edges.end());
    for (const auto &e : edges) cout << e.u << "-" << e.v << " (" << e.w << ")\\n";
    return 0;
}`,
        codeLines: [
          { code: '    bool operator<(const Edge &other) const {', meaning: 'Notice BOTH `const Edge &other` AND trailing `const`! Missing trailing `const` rejects `set`/`map` usage!' },
          { code: '        if (w != other.w) return w < other.w;', meaning: 'Primary sort key: ascending edge weight `w`.' },
          { code: '        return u < other.u;', meaning: 'Tie-breaker ensures strict `<` irreflexivity (`e < e` is `false`)!' },
          { code: '    sort(edges.begin(), edges.end());', meaning: 'Uses `Edge::operator<` automatically — no extra lambda needed!' },
        ],
        commonMistake: 'Forgetting trailing `const` on `operator<`, or forgetting that `priority_queue` pops the LARGEST under `operator<` (invert `>` inside functor if using Min-Heap `priority_queue<Edge, vector<Edge>, Cmp>`!).',
        keyTakeaway: 'Give CP structs `bool operator<(const T& o) const` with strict `<` (never `<=`); keep in mind `priority_queue` flips comparator meaning compared to `std::sort`!',
      },
    ],
    extraChecks: [
      {
        id: 'mc-p2-2',
        kind: 'spot-bug',
        prompt: 'Why does copying `Buf b = a;` and exiting `main()` cause a crash (`double free`) here?',
        code: `struct Buf {\n    int *data = new int[10];\n    ~Buf() { delete[] data; }\n};`,
        hint: 'Without a custom copy constructor, what does `Buf b = a;` copy?',
        options: [
          'Default shallow copy duplicates the same raw pointer `data`, so both `~Buf()` destructors call `delete[]` on the same address!',
          '`delete[]` doesn’t work on 10 elements',
          'Structs cannot have destructors',
        ],
        correctIndex: 0,
        explanation: 'Rule of 3: either implement Deep Copy Constructor + Copy Assignment or replace raw pointers with `std::vector<int>`!',
      },
      {
        id: 'mc-p2-3',
        kind: 'predict',
        prompt: 'What happens if `class Base` forgets the `virtual` keyword on `void show()` when called through `Base* p = new Derived(); p->show();`?',
        code: `class Base { public: void show() { cout << "B"; } };\nclass Derived : public Base { public: void show() { cout << "D"; } };`,
        hint: 'C++ uses static (compile-time) binding unless `virtual` is written.',
        options: [
          'It prints `"B"` (`Base::show()`), completely ignoring `Derived::show()`!',
          'It prints `"D"` dynamically',
          'Compile error',
        ],
        correctIndex: 0,
        explanation: 'Without `virtual`, C++ binds method calls using the pointer’s static type (`Base*`) rather than the runtime object (`Derived`).',
      },
      {
        id: 'mc-p2-4',
        kind: 'spot-bug',
        prompt: 'Why will `set<Node> s;` FAIL to compile with this `operator<`?',
        code: `struct Node {\n    int x;\n    bool operator<(Node &o) { return x < o.x; }\n};`,
        hint: '`std::set` elements are immutable (`const`), so it demands `const` on BOTH parameter AND method!',
        options: [
          'Missing `const` on parameter (`const Node &o`) AND trailing `const` (`operator<(...) const`)',
          '`struct` cannot define operators',
          'Missing `public:` label',
        ],
        correctIndex: 0,
        explanation: 'Always write `bool operator<(const T &o) const` so immutable containers (`set`, `map`, `priority_queue`) can invoke it!',
      },
      {
        id: 'mc-p2-code',
        kind: 'mini-code',
        prompt: 'Given `struct Student { string name; int score; };` and `n` students, use `sort` with a custom comparator (highest `score` first; tie-break by smaller `name`) and print the top student’s name.',
        code: '// Input: 3 / Bob 90 / Alice 90 / Zed 85  ->  Output: Alice',
        hint: 'Write `if (a.score != b.score) return a.score > b.score; return a.name < b.name;` in a lambda or `operator<`, then print `v[0].name`.',
        explanation: 'Custom comparators make ranking ties clean and bug-free without negating strings or packing tuples.',
        starterCode: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

struct Student {
    string name;
    int score;
};

int main() {
    int n;
    cin >> n;
    vector<Student> v(n);
    for (int i = 0; i < n; i++) cin >> v[i].name >> v[i].score;
    // Sort v (score descending, then name ascending) and print v[0].name
    
    return 0;
}`,
        testCases: [
          { id: 't1', name: 'Tie broken alphabetically', input: '3\nBob 90\nAlice 90\nZed 85\n', expectedOutput: 'Alice' },
          { id: 't2', name: 'Clear winner', input: '2\nAmy 70\nRaj 95\n', expectedOutput: 'Raj' },
          { id: 't3', name: 'Single student', input: '1\nSolo 10\n', expectedOutput: 'Solo', hidden: true },
        ],
      },
    ],
  },

  'p3-linked-lists': {
    extraPrerequisites: [
      {
        symbol: 'Node dummy(0); Node* tail = &dummy;',
        meaning: 'Creating a stack-allocated `dummy` node before building/merging lists eliminates EVERY empty-list / head-edge-case `if (!head)` branch!',
        example: 'Node dummy(0), *tail = &dummy; ... return dummy.next;',
      },
      {
        symbol: 'Fast & Slow: while (fast && fast->next)',
        meaning: 'Checking BOTH `fast` AND `fast->next` prevents segfaulting on `fast->next->next` when the list length is even/odd!',
        example: 'while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }',
      },
      {
        symbol: '3-Pointer Loop: nxt = cur->next; cur->next = prev;',
        meaning: 'Always save `nxt` FIRST before rewriting `cur->next` — otherwise the forward link to the rest of the list is lost permanently!',
        example: 'Node* nxt = cur->next; cur->next = prev; prev = cur; cur = nxt;',
      },
    ],
    masteryMap: [
      {
        pattern: 'In-Place Reversal (Iterative + K-Group Reversal)',
        triggerSignal: 'Reverse entire list, reverse `[left..right]`, or reverse nodes in K-groups',
        complexity: 'O(N) time, O(1) space',
        keyPitfall: 'Overwriting `cur->next` before saving `nxt`, or forgetting to reconnect the tail of reversed chunk!',
      },
      {
        pattern: "Fast & Slow Pointers (Middle, Kth-From-End, Floyd's Cycle Entry)",
        triggerSignal: 'Find middle in 1 pass, detect cycle, or locate cycle entry / duplicate number',
        complexity: 'O(N) time, O(1) space',
        keyPitfall: 'For Cycle Entry, once `slow == fast`, reset ONLY ONE pointer to `head` and step BOTH by 1 until they meet at the cycle start!',
      },
      {
        pattern: 'Dummy-Head Merge & Merge Sort on Linked List',
        triggerSignal: 'Merge 2 sorted lists, partition `< X`, remove `N`th from end, or `O(N log N)` list sort',
        complexity: 'O(N) merge / O(N log N) sort',
        keyPitfall: 'Forgetting to split left half cleanly (`midPrev->next = nullptr;`) before recursing in Merge Sort causes infinite recursion!',
      },
      {
        pattern: 'Doubly Linked List + HashMap (`O(1)` LRU / LFU Cache)',
        triggerSignal: '`get(key)` and `put(key, val)` with capacity eviction in `O(1)` strictly',
        complexity: 'O(1) get & put',
        keyPitfall: 'Using sentinel `head` + `tail` dummy nodes removes all `nullptr` checks when unlinking/inserting middle nodes!',
      },
    ],
    extraLessons: [
      {
        id: 'mm-p3-2',
        title: "Fast & Slow Pointers — Middle, Kth From End & Floyd's Cycle Entry Proof",
        plainEnglishWhy: 'Wait — once `fast` (`+2`) and `slow` (`+1`) collide inside a loop, WHY does resetting `slow = head` and walking BOTH by `+1` guarantee they meet at the exact cycle entrance?',
        analogy: 'Let distance before cycle = `A`, meeting offset past cycle start = `B`, cycle length = `C`. At collision, `fast` traveled `2 * (A + B)` while `slow` traveled `A + B`, so `A + B` equals a whole multiple of `C`! Walking `A` more steps from `head` AND `A` steps forward from meeting point `B` lands BOTH cleanly at `A + B + A` = cycle start!',
        summary: 'Use `while (fast && fast->next)` to find middle / detect cycle. On collision, keep `fast` at meeting point, reset `slow = head`, step BOTH `+1` until `slow == fast` -> cycle start!',
        sampleInput: '5\n1 2 3 4 5\n1',
        codeSnippet: `#include <iostream>
using namespace std;

struct Node {
    int val;
    Node *next = nullptr;
    Node(int v) : val(v) {}
};

Node* detectCycleEntry(Node *head) {
    Node *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            slow = head;
            while (slow != fast) {
                slow = slow->next;
                fast = fast->next;
            }
            return slow;
        }
    }
    return nullptr;
}`,
        codeLines: [
          { code: '    while (fast && fast->next) {', meaning: 'MUST test BOTH `fast` and `fast->next` before reading `fast->next->next`!' },
          { code: '        slow = slow->next; fast = fast->next->next;', meaning: 'Moves tortoise `+1` and hare `+2` — guaranteed to collide inside any cycle within 1 lap!' },
          { code: '        if (slow == fast) {', meaning: 'Cycle confirmed! Warning: this meeting point is inside the cycle, NOT necessarily the entrance.' },
          { code: '            slow = head;', meaning: 'Reset one pointer to `head`, keep the other at meeting node!' },
          { code: '            while (slow != fast) { slow = slow->next; fast = fast->next; }', meaning: 'Since `A + B ≡ 0 (mod C)`, advancing both `+1` meets at the EXACT entry node!' },
        ],
        commonMistake: 'Returning `slow == fast` meeting node directly as the cycle entrance without resetting `slow = head` and walking both `+1`!',
        keyTakeaway: 'Fast/Slow solves 1-pass Middle, Cycle Detection, Cycle Start, and Kth-From-End (`fast` N steps ahead, then move both `+1`) in `O(1)` extra memory.',
      },
      {
        id: 'mm-p3-3',
        title: 'The Dummy Head Pattern — Merge Sorted Lists & `O(N log N)` List Merge Sort',
        plainEnglishWhy: 'Handling whether `head` is `nullptr` or which of `l1` vs `l2` goes first clutters linked-list code with ugly duplicate `if` checks. One stack-allocated `Node dummy(0)` deletes 100% of those edge cases!',
        analogy: 'Attaching a temporary engine car `dummy` at the front lets you hook every winning boxcar cleanly onto `tail->next`, then simply return `dummy.next` (uncoupling the temporary engine) at the end!',
        summary: 'Create `Node dummy(0); Node *tail = &dummy;`. Hook chosen nodes via `tail->next = ...; tail = tail->next;`, attach leftover tail (`tail->next = l1 ? l1 : l2;`), return `dummy.next`. When Merge Sorting a list, ALWAYS cut `midPrev->next = nullptr`!',
        sampleInput: '3 3\n1 3 5\n2 4 6',
        codeSnippet: `#include <iostream>
using namespace std;

struct Node {
    int val; Node *next = nullptr;
    Node(int v) : val(v) {}
};

Node* mergeLists(Node *a, Node *b) {
    Node dummy(0), *tail = &dummy;
    while (a && b) {
        if (a->val <= b->val) { tail->next = a; a = a->next; }
        else                  { tail->next = b; b = b->next; }
        tail = tail->next;
    }
    tail->next = (a ? a : b); // attach remainder in O(1)!
    return dummy.next;
}`,
        codeLines: [
          { code: '    Node dummy(0), *tail = &dummy;', meaning: '`dummy` lives cleanly on stack (no `new`, no `delete` leak!), giving `tail` a guaranteed valid starting node.' },
          { code: '        if (a->val <= b->val) { tail->next = a; a = a->next; }', meaning: 'Links smaller node onto `tail` and advances `a`.' },
          { code: '        tail = tail->next;', meaning: 'Moves `tail` forward to the newly attached end node.' },
          { code: '    tail->next = (a ? a : b);', meaning: 'Unlike array Merge Sort, the remaining half is ALREADY linked — attach the rest in `O(1)`!' },
          { code: '    return dummy.next;', meaning: 'Skips the temporary dummy head cleanly.' },
        ],
        commonMistake: 'In Linked List Merge Sort, computing `mid` with Fast/Slow WITHOUT severing `prev->next = nullptr;` before recursing on the left half — causing infinite recursion!',
        keyTakeaway: 'Dummy head nodes eliminate `if (!head)` boilerplate across merge, partition, odd-even, and remove-Nth problems.',
      },
      {
        id: 'mm-p3-4',
        title: 'Doubly Linked List + HashMap = `O(1)` LRU Cache Architecture',
        plainEnglishWhy: 'LRU Cache is one of the most-asked interview systems problems because NO single standard structure gives `O(1)` key lookup AND `O(1)` move-to-front + eviction! Combining a **HashMap** (`key -> Node*`) with a **Doubly Linked List** (`prev`, `next`) nails `O(1)` for everything!',
        analogy: 'Think of a desk tray (`Doubly Linked List`) keeping recently touched folders on the left (`head->next`) and oldest unused folders on the right (`tail->prev`), PLUS an instant index phonebook (`unordered_map`) pointing straight to ANY folder’s node pointer so lifting it out takes `O(1)`!',
        summary: 'Allocate dummy `head` and `tail` sentinels (`head->next = tail; tail->prev = head;`). Every touch calls `unlink(node)` then `insertFront(node)`. Eviction pops `tail->prev` in `O(1)`.',
        sampleInput: '2\n1 10\n2 20\n3 30',
        codeSnippet: `#include <iostream>
#include <unordered_map>
using namespace std;

struct DNode {
    int key, val;
    DNode *prev = nullptr, *next = nullptr;
    DNode(int k, int v) : key(k), val(v) {}
};

class LRUCache {
    int cap;
    unordered_map<int, DNode*> mp;
    DNode *head, *tail;
    void unlink(DNode *n) { n->prev->next = n->next; n->next->prev = n->prev; }
    void pushFront(DNode *n) {
        n->next = head->next; n->prev = head;
        head->next->prev = n; head->next = n;
    }
public:
    LRUCache(int c) : cap(c), head(new DNode(-1, -1)), tail(new DNode(-1, -1)) {
        head->next = tail; tail->prev = head;
    }
    int get(int k) {
        if (!mp.count(k)) return -1;
        unlink(mp[k]); pushFront(mp[k]);
        return mp[k]->val;
    }
    void put(int k, int v) {
        if (mp.count(k)) { mp[k]->val = v; unlink(mp[k]); pushFront(mp[k]); return; }
        if ((int)mp.size() == cap) {
            DNode *lru = tail->prev;
            unlink(lru); mp.erase(lru->key); delete lru;
        }
        DNode *n = new DNode(k, v);
        mp[k] = n; pushFront(n);
    }
};`,
        codeLines: [
          { code: '    void unlink(DNode *n) { n->prev->next = n->next; n->next->prev = n->prev; }', meaning: 'Because dummy `head` & `tail` ALWAYS exist, `n->prev` and `n->next` are NEVER `nullptr`!' },
          { code: '    void pushFront(DNode *n) {', meaning: 'Inserts right after dummy `head` (most recently used position) in 4 pointer writes.' },
          { code: '        if (!mp.count(k)) return -1;', meaning: '`O(1)` lookup checks if `k` exists.' },
          { code: '        unlink(mp[k]); pushFront(mp[k]);', meaning: 'Calling `get` counts as usage -> promote `mp[k]` to MRU front!' },
          { code: '        if ((int)mp.size() == cap) {', meaning: 'When inserting a brand-new key at capacity, evict `tail->prev` AND remove `lru->key` from `mp`!' },
        ],
        commonMistake: 'Storing ONLY `val` inside `DNode` without `key` (you cannot call `mp.erase(lru->key)` during eviction unless `DNode` stores `key`!) OR forgetting `get(k)` refreshes MRU order!',
        keyTakeaway: 'Sentinel `head`/`tail` doubly linked list + `unordered_map<key, DNode*>` gives zero-branch `O(1)` LRU operations; always store `key` inside `DNode`.',
      },
    ],
    extraChecks: [
      {
        id: 'mc-p3-2',
        kind: 'spot-bug',
        prompt: 'What crashes this Fast & Slow pointer loop on a list of length `3`?',
        code: `while (fast->next != nullptr) {\n    slow = slow->next;\n    fast = fast->next->next;\n}`,
        hint: 'When `fast` lands on node 3 (`fast->next == nullptr`), it stops — wait: what about length `2` (`fast` hops from node 1 -> `nullptr`)?',
        options: [
          'On even-length lists (`fast` jumps onto `nullptr`), checking `fast->next` dereferences `nullptr` and segfaults! Write `while (fast && fast->next)`',
          '`slow` advances too quickly',
          'Missing dummy head',
        ],
        correctIndex: 0,
        explanation: 'Checking `fast != nullptr` BEFORE `fast->next != nullptr` handles both even and odd lengths safely!',
      },
      {
        id: 'mc-p3-3',
        kind: 'predict',
        prompt: "In Floyd's Cycle Entry algorithm, why do we reset ONLY ONE pointer (`slow = head`) after `slow == fast` instead of returning the meeting node?",
        code: `if (slow == fast) { slow = head; while (slow != fast) { slow = slow->next; fast = fast->next; } }`,
        hint: 'Think of distance `A` (head to cycle start) and meeting offset `B` inside the cycle.',
        options: [
          '`slow` and `fast` collide inside the cycle, NOT necessarily at the entrance; walking both by `+1` converges at the exact cycle start `A` steps ahead',
          'To count total nodes in the list',
          'Otherwise `slow == head` skips node 1',
        ],
        correctIndex: 0,
        explanation: 'Algebraic identity `2(A + B) - (A + B) = kC` guarantees `A` steps from `head` and `A` steps from the collision node land together at the cycle entry.',
      },
      {
        id: 'mc-p3-4',
        kind: 'spot-bug',
        prompt: 'Why MUST every `DNode` inside an `O(1)` LRU Cache store `key` in addition to `val`?',
        code: `struct DNode { int key, val; DNode *prev, *next; };`,
        hint: 'When capacity is full, which node do you evict, and what else must be updated alongside the list?',
        options: [
          'When evicting `tail->prev` (the LRU node), you need `lru->key` to call `mp.erase(lru->key)` on the HashMap in `O(1)`!',
          'Dummy nodes require positive keys',
          'Otherwise `prev` cannot point back',
        ],
        correctIndex: 0,
        explanation: 'The list only tells you WHICH node sits at `tail->prev`; storing `key` on `DNode` lets you delete that exact key from the HashMap immediately.',
      },
      {
        id: 'mc-p3-code',
        kind: 'mini-code',
        prompt: 'Complete `Node* reverseList(Node* head)` iteratively (`prev`, `curr`, `nxt`) so `main()` reverses the `n`-node linked list and prints its values.',
        code: '// Input: 4 / 1 2 3 4  ->  Output: 4 3 2 1',
        hint: 'Loop `while (curr) { Node* nxt = curr->next; curr->next = prev; prev = curr; curr = nxt; }` and `return prev;`!',
        explanation: 'Saving `curr->next` before reversing the link prevents losing the rest of the chain in `O(N)` time and `O(1)` memory.',
        starterCode: `#include <iostream>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v) : val(v), next(nullptr) {}
};

Node* reverseList(Node* head) {
    // Iteratively reverse links and return the new head
    return head;
}

int main() {
    int n;
    cin >> n;
    Node *head = nullptr, *tail = nullptr;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        Node* nd = new Node(x);
        if (!head) head = tail = nd;
        else { tail->next = nd; tail = nd; }
    }
    head = reverseList(head);
    for (Node* p = head; p; p = p->next) {
        if (p != head) cout << ' ';
        cout << p->val;
    }
    cout << "\\n";
    return 0;
}`,
        testCases: [
          { id: 't1', name: '4 elements', input: '4\n1 2 3 4\n', expectedOutput: '4 3 2 1' },
          { id: 't2', name: 'Single node', input: '1\n42\n', expectedOutput: '42' },
          { id: 't3', name: 'Negatives & zero', input: '3\n-5 0 9\n', expectedOutput: '9 0 -5', hidden: true },
        ],
      },
    ],
  },
};
