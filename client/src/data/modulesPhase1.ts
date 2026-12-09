import { ModuleDefinition } from './types';

export const MODULES_PHASE_1: ModuleDefinition[] = [
  {
    id: 'm0-cpp-zero',
    order: 0,
    track: 'cp',
    title: 'Module 0: Computational Thinking & C++ Zero',
    subtitle: 'Variables as memory boxes, cin/cout, conditionals, and dry-running from absolute scratch.',
    playlistLectures: 'L1 – L4',
    cfRange: '800',
    prerequisites: [
      { symbol: '#include <iostream>', meaning: 'Imports `cin` (input) and `cout` (output).', example: '#include <iostream>' },
      { symbol: 'int / long long', meaning: '`int` holds up to ~2×10^9; `long long` holds up to ~9×10^18.', example: 'long long x = 10000000000;' },
      { symbol: 'cin >> / cout <<', meaning: '`>>` reads into variables; `<<` prints out to screen.', example: 'cin >> a >> b; cout << a + b;' },
      { symbol: '== vs =', meaning: '`=` stores a value; `==` compares two values.', example: 'if (x % 2 == 0)' },
    ],
    visualizer: {
      type: 'memory-loop',
      preset: 'variables-branch',
      caption: 'Step through lines to see how variables live inside labeled RAM boxes and how if/else picks one branch.',
    },
    mentalModels: [
      {
        id: 'mm-0-1',
        title: 'Your First C++ Program & Variables',
        plainEnglishWhy: 'Before solving any coding problem, you need to know what the skeleton of every C++ program means and how a computer remembers numbers.',
        analogy: 'Imagine labeled storage lockers in memory (RAM). `int a = 5;` writes "5" on a slip of paper and puts it inside a box named `a`.',
        summary: 'Every C++ program starts at `main()`, reads from top to bottom line by line, creates typed boxes (`int` for whole numbers up to 2 billion, `long long` for huge numbers), and ends with `return 0;`.',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int a = 5;
    int b = 12;
    int sum = a + b;
    cout << sum << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '#include <iostream>', meaning: 'Loads C++\'s input/output toolbox so we are allowed to read input (`cin`) and print text (`cout`).', state: 'Toolbox ready' },
          { code: 'using namespace std;', meaning: 'Shortcut so we can write `cout` instead of typing `std::cout` every single time.', state: 'Shortcut active' },
          { code: 'int main() {', meaning: 'The official starting door of EVERY C++ program. The computer always begins running inside `{ ... }`.', state: 'Program starts' },
          { code: '    int a = 5;', meaning: 'Creates a whole-number box named `a` and puts `5` inside it. `;` ends the sentence.', state: 'Memory: a = 5' },
          { code: '    int b = 12;', meaning: 'Creates a second whole-number box named `b` and puts `12` inside it.', state: 'Memory: a = 5, b = 12' },
          { code: '    int sum = a + b;', meaning: 'Looks inside `a` (5) and `b` (12), adds them (17), and stores `17` in a new box named `sum`.', state: 'Memory: sum = 17' },
          { code: '    cout << sum << "\\n";', meaning: 'Sends the value inside `sum` (17) out to the screen, then `"\\n"` moves to a new line.', state: 'Screen prints: 17' },
          { code: '    return 0;', meaning: 'Tells the judge "My program finished cleanly with zero errors!"', state: 'Exit code 0' },
          { code: '}', meaning: 'Closes the `main()` block.', state: 'Program ends' },
        ],
        commonMistake: 'Forgetting `;` at the end of a line, or using a box like `int x;` without putting a starting number in it.',
        keyTakeaway: 'Always initialize variables (`int sum = 0;`) and end every statement with `;`.',
      },
      {
        id: 'mm-0-2',
        title: 'Reading Input (cin >>) vs Printing (cout <<)',
        plainEnglishWhy: 'Competitive programming judges test your code with hidden numbers typed into your program automatically—so you must read inputs dynamically instead of hardcoding `a = 5`.',
        analogy: 'Watch the arrows! `cin >> x` pushes input INTO box `x`. `cout << x` pushes `x` OUT to the screen.',
        summary: 'On Codeforces, never print friendly messages like `"Enter a number:"`. Only read raw values with `cin >>` and print the exact answer with `cout <<`.',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int x, y;
    cin >> x >> y;
    cout << x + y << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '#include <iostream>', meaning: 'Includes input (`cin`) and output (`cout`).' },
          { code: 'using namespace std;', meaning: 'Lets us write `cin` and `cout` directly.' },
          { code: 'int main() {', meaning: 'Start of the program.' },
          { code: '    int x, y;', meaning: 'Creates two empty integer boxes named `x` and `y` waiting to be filled.', state: 'Memory: x = ?, y = ?' },
          { code: '    cin >> x >> y;', meaning: 'Reads the first number from input into `x`, and the second number into `y`.', state: 'If input is "4 9": x = 4, y = 9' },
          { code: '    cout << x + y << "\\n";', meaning: 'Computes `x + y` and prints the result followed by a newline.', state: 'Screen prints: 13' },
          { code: '    return 0;', meaning: 'Finishes the program cleanly.' },
          { code: '}', meaning: 'Closes `main()`.' },
        ],
        sampleInput: '4 9\n',
        commonMistake: 'Flipping the arrows (`cout >> x` or `cin << x`) or printing extra words like `"Sum = "`.',
        keyTakeaway: '`cin >>` points INTO your variable; `cout <<` points OUT toward `cout`.',
      },
      {
        id: 'mm-0-3',
        title: 'Decisions (if / else) & Even/Odd (%)',
        plainEnglishWhy: 'Programs need to make choices based on the input—like printing YES for even numbers and NO for odd numbers.',
        analogy: '`n % 2` gives the remainder after dividing by 2—like pairing socks: `0` left over means EVEN, `1` left over means ODD.',
        summary: 'Use `==` to ask "are these equal?" (`=` overwrites instead!). Combine two checks with `&&` (BOTH must be true) or `||` (AT LEAST ONE true).',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int w;
    cin >> w;
    if (w > 2 && w % 2 == 0) {
        cout << "YES\\n";
    } else {
        cout << "NO\\n";
    }
    return 0;
}`,
        codeLines: [
          { code: '#include <iostream>', meaning: 'Loads `cin` and `cout`.' },
          { code: 'using namespace std;', meaning: 'Enables short names `cin` and `cout`.' },
          { code: 'int main() {', meaning: 'Program starts here.' },
          { code: '    int w;', meaning: 'Creates box `w` to hold the input weight.', state: 'Memory: w = ?' },
          { code: '    cin >> w;', meaning: 'Reads the input number into `w`.', state: 'Suppose w = 8' },
          { code: '    if (w > 2 && w % 2 == 0) {', meaning: 'Asks TWO questions: Is `w` bigger than 2, AND is `w` remainder 2 equal to 0? Both must be true!', state: '8 > 2 (true) && 0 == 0 (true) -> TRUE' },
          { code: '        cout << "YES\\n";', meaning: 'Runs ONLY if the `if (...)` condition above was true.', state: 'Screen prints: YES' },
          { code: '    } else {', meaning: 'Otherwise, if the condition was false, jump here instead.' },
          { code: '        cout << "NO\\n";', meaning: 'Runs ONLY when the condition was false (e.g. `w = 2` or `w = 7`).', state: 'Skipped when w = 8' },
          { code: '    }', meaning: 'Ends the `if / else` decision.' },
          { code: '    return 0;', meaning: 'Finishes cleanly.' },
          { code: '}', meaning: 'Ends `main()`.' },
        ],
        sampleInput: '8\n',
        commonMistake: 'Writing `if (w % 2 = 0)` (single `=`) instead of `==`.',
        keyTakeaway: 'Always test small boundary inputs like `w = 1` and `w = 2` by hand before trusting your `if` rule.',
      },
    ],
    microChecks: [
      {
        id: 'mc-0-1',
        kind: 'predict',
        prompt: 'What does this snippet print?',
        code: `int a = 7, b = 2;
cout << a / b << " " << a % b;`,
        hint: 'In C++, `/` between two whole `int`s throws away the decimal part, and `%` gives the leftover remainder.',
        options: ['3.5 1', '3 1', '3 0', '4 1'],
        correctIndex: 1,
        explanation: 'In C++, dividing two `int`s truncates the decimal (`7 / 2 == 3`), and `%` gives the remainder (`7 % 2 == 1`).',
      },
      {
        id: 'mc-0-2',
        kind: 'spot-bug',
        prompt: 'A beginner wrote this to check if `x` equals 10, but it ALWAYS prints "Ten!". Why?',
        code: `int x = 5;
if (x = 10) {
    cout << "Ten!";
}`,
        hint: 'Look closely at the symbol inside `if (x = 10)`. Is that comparing or overwriting?',
        options: [
          'cout needs endl instead of semicolon',
          '`x = 10` assigns 10 to x (non-zero = true) instead of comparing with `==`',
          'x cannot be 5 and 10',
          'Missing parentheses around 10',
        ],
        correctIndex: 1,
        explanation: '`=` assigns 10 into `x`, and any non-zero number evaluates to `true` in `if (...)`. Always use `==` for equality!',
      },
      {
        id: 'mc-0-3',
        kind: 'mini-code',
        prompt: 'Write a complete C++ program that reads two integers `a` and `b` and prints the larger one.',
        code: `// Input: 4 9  ->  Output: 9`,
        hint: 'Inside `main()` after `cin >> a >> b;`, write: `if (a > b) cout << a << "\\n"; else cout << b << "\\n";`',
        explanation: 'Read `a` and `b` with `cin`, then compare `if (a > b) cout << a; else cout << b;`.',
        starterCode: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    // Print the larger of a and b
    
    return 0;
}`,
        testCases: [
          { id: 't1', name: 'b larger', input: '4 9\n', expectedOutput: '9' },
          { id: 't2', name: 'a larger', input: '15 -3\n', expectedOutput: '15' },
          { id: 't3', name: 'equal', input: '7 7\n', expectedOutput: '7' },
        ],
      },
    ],
    labs: [
      {
        id: 'lab-m0-watermelon',
        moduleId: 'm0-cpp-zero',
        title: 'Even Split Challenge (Watermelon)',
        cfRating: 800,
        tags: ['math', 'conditionals', 'parity'],
        playlistRef: 'L3: Conditionals & Parity',
        statement:
          'You bought a watermelon weighing `w` kilograms. You want to divide it into **two** parts such that **each** of the two parts has a **positive even** integer weight (they do not have to be equal). Print `YES` if possible, otherwise print `NO`.',
        inputFormat: 'A single integer `w` (1 <= w <= 100).',
        outputFormat: 'Print `YES` or `NO`.',
        constraintsText: '1 <= w <= 100',
        examples: [
          { input: '8', output: 'YES', note: '8 can be split into 2 + 6 (both positive and even).' },
          { input: '2', output: 'NO', note: '2 can only split into 1 + 1 (odd!).' },
        ],
        stage1Constraints: {
          question: 'With `w <= 100`, what time complexity and data type do we need?',
          options: [
            'O(1) arithmetic/if-check with `int`',
            'O(w^2) nested loops with `long long`',
            'O(2^w) recursion',
          ],
          correctIndex: 0,
          explanation: 'A single number up to 100 fits comfortably in `int` and only needs an `O(1)` condition check.',
          targetComplexity: 'O(1)',
          dataTypeTip: '`int` holds up to 2×10^9, plenty for `w <= 100`.',
        },
        stage2DryRun: {
          prompt: 'Test small weights `w = 1, 2, 3, 4, 6` below before writing any code.',
          initialArray: [1, 2, 3, 4, 5, 6],
          targetLabel: 'Possible weights w',
          stepQuestions: [
            {
              prompt: 'For `w = 6`, can we write it as two positive even numbers?',
              options: ['Yes: 2 + 4', 'No: 3 + 3 are odd'],
              correctIndex: 0,
              explanation: 'We only need AT LEAST ONE valid split (`2 + 4`), not that all splits are even!',
            },
            {
              prompt: 'What happens at `w = 2` (even, small)?',
              options: ['YES (0 + 2)', 'NO (only 1 + 1 works, 0 is not positive)'],
              correctIndex: 1,
              explanation: 'Both parts must be strictly POSITIVE (> 0), so `0 + 2` is invalid. `w = 2` MUST output `NO`!',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-1',
            prompt: 'Even + Even always equals what kind of number?',
            options: ['Always Even', 'Sometimes Odd', 'Always Divisible by 4'],
            correctIndex: 0,
            hint: 'Try 2 + 4 = 6, 2 + 6 = 8.',
            takeaway: 'So `w` MUST satisfy `w % 2 == 0`.',
          },
          {
            id: 'obs-2',
            prompt: 'What is the SMALLEST possible sum of two positive even integers?',
            options: ['2 (0 + 2)', '4 (2 + 2)', '6 (2 + 4)'],
            correctIndex: 1,
            hint: 'Smallest positive even integer is 2.',
            takeaway: 'Any even `w >= 4` splits into `2 + (w - 2)`, where `w - 2 >= 2` is positive and even!',
          },
        ],
        starterCode: `#include <iostream>
using namespace std;

int main() {
    int w;
    cin >> w;
    // Write your O(1) condition here
    
    return 0;
}`,
        cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int w;
    cin >> w;
    
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Sample 8', input: '8\n', expectedOutput: 'YES' },
          { id: 'tc2', name: 'Trap w=2', input: '2\n', expectedOutput: 'NO' },
          { id: 'tc3', name: 'Smallest YES w=4', input: '4\n', expectedOutput: 'YES' },
          { id: 'tc4', name: 'Odd w=7', input: '7\n', expectedOutput: 'NO' },
          { id: 'tc5', name: 'Max w=100', input: '100\n', expectedOutput: 'YES', hidden: true },
          { id: 'tc6', name: 'Min w=1', input: '1\n', expectedOutput: 'NO', hidden: true },
        ],
      },
      {
        id: 'lab-m0-team-cold',
        moduleId: 'm0-cpp-zero',
        title: 'Team Vote Counter (Cold-Solve)',
        cfRating: 800,
        tags: ['implementation', 'counting'],
        playlistRef: 'L3-L4: Loops & Conditionals',
        statement:
          'Three friends are deciding which of `n` problems to implement. For each problem, you are given 3 integers (`a`, `b`, `c`), each `1` if that friend is sure about the solution and `0` otherwise. They implement a problem if **at least two** friends are sure. Print how many problems they will implement.',
        inputFormat: 'First line: integer `n` (1 <= n <= 1000). Next `n` lines: three integers `a b c` (0 or 1).',
        outputFormat: 'A single integer: the count of implemented problems.',
        constraintsText: '1 <= n <= 1000; a, b, c in {0, 1}',
        examples: [
          { input: '3\n1 1 0\n1 1 1\n1 0 0', output: '2' },
        ],
        stage1Constraints: {
          question: 'With `n <= 1000`, what complexity is reading `n` rows and checking each?',
          options: ['O(n)', 'O(n^2)', 'O(1)'],
          correctIndex: 0,
          explanation: 'We process each of the `n` lines once in a loop -> `O(n)`.',
          targetComplexity: 'O(n)',
          dataTypeTip: 'Counter and `a + b + c` easily fit in `int`.',
        },
        stage2DryRun: {
          prompt: 'Notice `a + b + c` equals the number of friends who said 1.',
          initialArray: [1, 1, 0],
          targetLabel: 'Votes [a, b, c]',
          stepQuestions: [
            {
              prompt: 'For row `1 0 0`, what is `a + b + c`?',
              options: ['1 (skip)', '2 (implement)'],
              correctIndex: 0,
              explanation: 'Sum is 1 < 2, so they skip it.',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-team',
            prompt: 'Which condition cleanly checks "at least two out of three are 1"?',
            options: ['a + b + c >= 2', 'a + b + c == 3', 'a == 1 || b == 1'],
            correctIndex: 0,
            hint: 'Because every value is 0 or 1, the sum counts the 1s!',
            takeaway: 'Loop `n` times, read `a, b, c`, and increment `ans` whenever `a + b + c >= 2`.',
          },
        ],
        starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int ans = 0;
    for (int i = 0; i < n; i++) {
        int a, b, c;
        cin >> a >> b >> c;
        // Check if at least two are 1
        
    }
    cout << ans << "\\n";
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
        int a, b, c;
        cin >> a >> b >> c;
        if (a + b + c >= 2) ans++;
    }
    cout << ans << "\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Sample 3', input: '3\n1 1 0\n1 1 1\n1 0 0\n', expectedOutput: '2' },
          { id: 'tc2', name: 'None valid', input: '2\n0 0 0\n0 1 0\n', expectedOutput: '0' },
          { id: 'tc3', name: 'All valid', input: '3\n1 0 1\n0 1 1\n1 1 1\n', expectedOutput: '3', hidden: true },
        ],
      },
    ],
    coldSolveProblemId: 'lab-m0-team-cold',
  },
  {
    id: 'm1-loops-patterns',
    order: 1,
    track: 'cp',
    title: 'Module 1: Loops, Patterns & Bitwise Foundations',
    subtitle: 'Nested-loop grid thinking, digit extraction, binary numbers, and XOR/bitwise tricks.',
    playlistLectures: 'L4 – L8',
    cfRange: '800',
    prerequisites: [
      { symbol: 'for (init; cond; step)', meaning: 'Repeats code a known number of times.', example: 'for (int i = 0; i < n; i++)' },
      { symbol: 'while (cond)', meaning: 'Repeats as long as `cond` stays true (great for `n > 0` digits).', example: 'while (n > 0) { n /= 10; }' },
      { symbol: 'break / continue', meaning: '`break` exits the loop now; `continue` skips to next round.', example: 'if (x < 0) break;' },
      { symbol: '& | ^ << >>', meaning: 'Bitwise AND, OR, XOR, left-shift (`*2^k`), right-shift (`/2^k`).', example: 'if ((n & 1) == 0)' },
    ],
    visualizer: {
      type: 'memory-loop',
      preset: 'nested-pattern',
      caption: 'Watch outer loop `row` and inner loop `col` paint a pattern cell-by-cell in real time.',
    },
    mentalModels: [
      {
        id: 'mm-1-1',
        title: 'Loops & Nested Grids (Row, Column)',
        plainEnglishWhy: 'Instead of copy-pasting `cout` 100 times, a `for` loop repeats an action automatically—and putting one loop inside another builds 2D tables or patterns.',
        analogy: 'The outer loop picks which floor of a building you are on (`row`), and the inner loop walks through every room (`col`) on that floor.',
        summary: 'A `for (int i = 1; i <= n; i++)` loop has 3 parts: start (`i = 1`), keep-going rule (`i <= n`), and step (`i++` adds 1).',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    int n = 3;
    for (int row = 1; row <= n; row++) {
        for (int col = 1; col <= row; col++) {
            cout << "*";
        }
        cout << "\\n";
    }
    return 0;
}`,
        codeLines: [
          { code: '#include <iostream>', meaning: 'Loads `cout` so we can print stars.' },
          { code: 'using namespace std;', meaning: 'Shortcut so we can write `cout` directly.' },
          { code: 'int main() {', meaning: 'Program starts here.' },
          { code: '    int n = 3;', meaning: 'We want a triangle with 3 rows.', state: 'n = 3' },
          { code: '    for (int row = 1; row <= n; row++) {', meaning: 'Outer loop: starts `row = 1`, runs while `row <= 3`, adds 1 each round (`1, 2, 3`).', state: 'Round 1: row = 1' },
          { code: '        for (int col = 1; col <= row; col++) {', meaning: 'Inner loop: prints `row` stars! On row 1 prints 1 star; on row 2 prints 2 stars.', state: 'col goes 1..row' },
          { code: '            cout << "*";', meaning: 'Prints one `*` without starting a new line yet.', state: 'Row 1: "*", Row 2: "**", Row 3: "***"' },
          { code: '        }', meaning: 'Ends the inner `col` loop for this row.' },
          { code: '        cout << "\\n";', meaning: 'Moves down to the next line AFTER finishing all stars on the current row.', state: 'Newline printed' },
          { code: '    }', meaning: 'Ends the outer `row` loop.' },
          { code: '    return 0;', meaning: 'Program finishes cleanly.' },
          { code: '}', meaning: 'Closes `main()`.' },
        ],
        commonMistake: 'Printing `"\\n"` inside the inner `col` loop instead of after it (which puts every star on its own line).',
        keyTakeaway: 'Write down how many items each `row` prints before coding the inner loop.',
      },
      {
        id: 'mm-1-2',
        title: 'Digit Extraction With % 10 and / 10',
        plainEnglishWhy: 'When you receive an integer like `472` (not a string), you cannot index `472[0]`. Modulo `10` and division by `10` peel off its digits one by one.',
        analogy: '`n % 10` reads the last digit on the right; `n /= 10` chops off that last digit so the next digit moves to the right end.',
        summary: 'A `while (n > 0)` loop repeats as long as `n` still has digits left, taking at most 10 steps for any `int`.',
        codeSnippet: `int sum = 0;
while (n > 0) {
    int digit = n % 10;
    sum += digit;
    n /= 10;
}`,
        codeLines: [
          { code: 'int sum = 0;', meaning: 'Start the running total at `0` before the loop begins.', state: 'Suppose n = 472, sum = 0' },
          { code: 'while (n > 0) {', meaning: 'Keep looping as long as `n` has at least one non-zero digit left.', state: '472 > 0 -> enter loop' },
          { code: '    int digit = n % 10;', meaning: 'Remainder after dividing by 10 is ALWAYS the last digit!', state: '472 % 10 = 2' },
          { code: '    sum += digit;', meaning: 'Short for `sum = sum + digit`. Adds that digit to our total.', state: 'sum = 0 + 2 = 2' },
          { code: '    n /= 10;', meaning: 'Short for `n = n / 10`. Drops the last digit (`472 / 10 = 47`).', state: 'n becomes 47, then 4, then 0' },
          { code: '}', meaning: 'Goes back to check `while (n > 0)`. When `n` hits `0`, the loop stops!', state: 'Final sum = 2 + 7 + 4 = 13' },
        ],
        commonMistake: 'Initializing a digit product to `0` instead of `1` (`0 * anything` stays `0` forever!).',
        keyTakeaway: 'Remember: `% 10` gets the last digit, `/ 10` removes the last digit.',
      },
      {
        id: 'mm-1-3',
        title: 'Bitwise Operators & The XOR Magic Trick',
        plainEnglishWhy: 'Computers store every number as `0`s and `1`s (bits). Bitwise operators work directly on those bits—making odd/even checks and finding unique numbers super fast.',
        analogy: 'XOR (`^`) is like a light switch: flipping it twice brings you right back (`x ^ x = 0`, `x ^ 0 = x`).',
        summary: '`(n & 1)` checks the last bit (1 = odd, 0 = even). `1LL << k` shifts `1` left `k` times to compute `2^k`. XORing a list cancels out every duplicate pair!',
        codeSnippet: `int ans = 0;
for (int x : arr) {
    ans ^= x;
}`,
        codeLines: [
          { code: 'int ans = 0;', meaning: 'Start `ans` at `0` because `0 ^ x` always equals `x`.', state: 'ans = 0, arr = [4, 1, 4]' },
          { code: 'for (int x : arr) {', meaning: 'Range-based `for` loop: visits every element in `arr` one by one and calls it `x`.', state: 'Visits 4, then 1, then 4' },
          { code: '    ans ^= x;', meaning: 'XORs `x` into `ans`. When `4` appears twice, `4 ^ 4` turns into `0` and disappears!', state: '0^4=4 -> 4^1=5 -> 5^4=1!' },
          { code: '}', meaning: 'After the loop, only the single unpaired number remains in `ans`.', state: 'Final ans = 1' },
        ],
        commonMistake: 'Writing `if (n & 1 == 0)` without parentheses—`==` runs BEFORE `&` in C++!',
        keyTakeaway: 'Always wrap bitwise checks in parentheses: `if ((n & 1) == 0)`.',
      },
    ],
    microChecks: [
      {
        id: 'mc-1-1',
        kind: 'predict',
        prompt: 'What does `(5 & 3)` evaluate to in binary?',
        code: `// 5 in binary = 101
// 3 in binary = 011
cout << (5 & 3);`,
        hint: '`&` compares each bit column and outputs `1` ONLY when BOTH bits are `1`.',
        options: ['7', '1', '6', '0'],
        correctIndex: 1,
        explanation: '`101 & 011 = 001` (only the rightmost bit is 1 in both), which is `1`.',
      },
      {
        id: 'mc-1-2',
        kind: 'spot-bug',
        prompt: 'Why does `if (n & 1 == 0)` behave wrongly for `n = 4`?',
        code: `int n = 4;
if (n & 1 == 0) cout << "Even";`,
        hint: 'Which operator runs first in C++: `==` or `&`?',
        options: [
          '`==` binds tighter than `&`, so C++ parses `n & (1 == 0)` which is `n & 0 = 0`!',
          '& only works on bool',
          '4 is odd in binary',
          'Missing else block',
        ],
        correctIndex: 0,
        explanation: 'Always put parentheses around bitwise expressions: `if ((n & 1) == 0)`.',
      },
      {
        id: 'mc-1-3',
        kind: 'mini-code',
        prompt: 'Read `n` (`1 <= n <= 10^9`) and print the sum of its digits.',
        code: `// Input: 472 -> Output: 13`,
        hint: 'Write `while (n > 0) { sum += n % 10; n /= 10; }` right before `cout << sum << "\\n";`.',
        explanation: 'Loop `while (n > 0) { sum += n % 10; n /= 10; }`.',
        starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int sum = 0;
    // Extract digits and add to sum
    
    cout << sum << "\\n";
    return 0;
}`,
        testCases: [
          { id: 't1', name: '472', input: '472\n', expectedOutput: '13' },
          { id: 't2', name: '1000', input: '1000\n', expectedOutput: '1' },
          { id: 't3', name: '99999', input: '99999\n', expectedOutput: '45' },
        ],
      },
    ],
    labs: [
      {
        id: 'lab-m1-digit-balance',
        moduleId: 'm1-loops-patterns',
        title: 'Digit Product Minus Sum (Multi-Test Loop)',
        cfRating: 800,
        tags: ['loops', 'math', 'digits'],
        playlistRef: 'L5: Bitwise & Digit Extraction',
        statement:
          'You are given `t` test cases. For each integer `n`, compute the **product of its digits minus the sum of its digits**.',
        inputFormat: 'First line: `t` (1 <= t <= 100). Next `t` lines: one integer `n` (1 <= n <= 10^5).',
        outputFormat: 'For each test case, print `product - sum` on its own line.',
        constraintsText: '1 <= t <= 100, 1 <= n <= 10^5',
        examples: [
          { input: '2\n234\n105', output: '15\n-6', note: '2*3*4 - (2+3+4) = 24 - 9 = 15. For 105: 1*0*5 - (1+0+5) = -6.' },
        ],
        stage1Constraints: {
          question: 'How many iterations does the inner digit loop run for `n <= 10^5`?',
          options: ['At most 6 iterations (O(log10 n))', 'Up to 10^5 iterations', 'O(n^2) iterations'],
          correctIndex: 0,
          explanation: 'Dividing by 10 strips one digit per step, so `10^5` takes only 6 steps!',
          targetComplexity: 'O(t log10 n)',
          dataTypeTip: 'Max digit product for 99999 is 9^5 = 59049, which fits in `int`.',
        },
        stage2DryRun: {
          prompt: 'Trace `n = 105` step by step.',
          initialArray: [1, 0, 5],
          targetLabel: 'Digits of 105',
          stepQuestions: [
            {
              prompt: 'What MUST `prod` be initialized to before multiplying digits?',
              options: ['0', '1'],
              correctIndex: 1,
              explanation: 'Initializing `prod = 0` would keep `prod * digit == 0` forever! Initialize `prod = 1`, `sum = 0`.',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-1',
            prompt: 'Why should `prod = 1` and `sum = 0` be reset INSIDE the `while (t--)` loop?',
            options: [
              'So previous test cases do not leak into the next test case',
              'C++ forbids variables outside loops',
              'To save memory',
            ],
            correctIndex: 0,
            hint: 'In Codeforces multi-test problems, forgetting to reset variables between `t` cases is the #1 beginner WA!',
            takeaway: 'Reset per-testcase variables inside the `t` loop every time.',
          },
        ],
        starterCode: `#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        int prod = 1, sum = 0;
        // Extract digits and print prod - sum
        
    }
    return 0;
}`,
        cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        int prod = 1, sum = 0;
        while (n > 0) {
            int d = n % 10;
            prod *= d;
            sum += d;
            n /= 10;
        }
        cout << prod - sum << "\\n";
    }
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Samples', input: '2\n234\n105\n', expectedOutput: '15\n-6' },
          { id: 'tc2', name: 'Single digit & 4421', input: '2\n9\n4421\n', expectedOutput: '0\n21' },
          { id: 'tc3', name: 'Max 99999', input: '1\n99999\n', expectedOutput: '59004', hidden: true },
        ],
      },
      {
        id: 'lab-m1-unique-xor',
        moduleId: 'm1-loops-patterns',
        title: 'Lone Survivor via XOR (Cold-Solve)',
        cfRating: 800,
        tags: ['bitwise', 'xor'],
        playlistRef: 'L7: Bitwise & Unique Element',
        statement:
          'You are given an odd integer `n` and `n` numbers where every number appears **exactly twice**, except one number that appears **once**. Find and print that unique number using `O(1)` extra memory.',
        inputFormat: 'First line: `n` (1 <= n <= 10^5, odd). Second line: `n` integers (`0 <= x <= 10^9`).',
        outputFormat: 'Print the single unique integer.',
        constraintsText: '1 <= n <= 10^5',
        examples: [{ input: '5\n4 1 2 1 2', output: '4' }],
        stage1Constraints: {
          question: 'With `O(1)` extra space and `n <= 10^5`, what single pass works?',
          options: ['XOR accumulator in O(n)', 'Nested loops in O(n^2)', 'Create array of size 10^9'],
          correctIndex: 0,
          explanation: 'XORing all numbers in one loop runs in `O(n)` time and `O(1)` memory.',
          targetComplexity: 'O(n)',
          dataTypeTip: 'Store the XOR accumulator in `int` or `long long`.',
        },
        stage2DryRun: {
          prompt: 'Trace `4 ^ 1 ^ 2 ^ 1 ^ 2`.',
          initialArray: [4, 1, 2, 1, 2],
          targetLabel: 'Pairs cancel',
          stepQuestions: [
            {
              prompt: 'What is `1 ^ 2 ^ 1 ^ 2`?',
              options: ['0', '3'],
              correctIndex: 0,
              explanation: 'Order does not matter: `(1 ^ 1) ^ (2 ^ 2) = 0 ^ 0 = 0`, leaving `4 ^ 0 = 4`.',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-xor',
            prompt: 'What is the initial value of the XOR accumulator?',
            options: ['0', '1', '-1'],
            correctIndex: 0,
            hint: '`0 ^ x == x`.',
            takeaway: 'Start `int ans = 0;`, loop `n` times reading `x`, do `ans ^= x;`.',
          },
        ],
        starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int ans = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        // Combine x into ans
        
    }
    cout << ans << "\\n";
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
        int x;
        cin >> x;
        ans ^= x;
    }
    cout << ans << "\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Sample 5', input: '5\n4 1 2 1 2\n', expectedOutput: '4' },
          { id: 'tc2', name: 'Single element', input: '1\n99\n', expectedOutput: '99' },
          { id: 'tc3', name: 'With zero', input: '5\n7 0 7 3 3\n', expectedOutput: '0', hidden: true },
        ],
      },
    ],
    coldSolveProblemId: 'lab-m1-unique-xor',
  },
  {
    id: 'm2-functions-complexity',
    order: 2,
    track: 'cp',
    title: 'Module 2: Functions, Complexity & Overflow Intuition',
    subtitle: 'Pass-by-reference (`&`), the 10^8 ops/sec rule, `int` vs `long long`, and O(1) formulas.',
    playlistLectures: 'L8, L16 – L18',
    cfRange: '800 – 900',
    prerequisites: [
      { symbol: '10^8 ops/sec', meaning: 'Judge runs ~10^8 simple steps in 1s -> `N <= 10^5` forbids `O(N^2)`.', example: 'N=10^5 -> O(N log N)' },
      { symbol: '1LL * a * b', meaning: 'Forces 64-bit math BEFORE multiplying two `int`s.', example: '1LL * n * (n + 1) / 2' },
      { symbol: 'Type& ref', meaning: '`&` passes the real variable/vector (`O(1)`), not a copy.', example: 'void clamp(int& x)' },
      { symbol: '(a + b - 1) / b', meaning: 'Exact integer ceiling division without floats.', example: '(items + cap - 1) / cap' },
    ],
    visualizer: {
      type: 'memory-loop',
      preset: 'overflow-complexity',
      caption: 'Toggle `int` vs `long long` and watch when 32-bit integers wrap around vs stay exact.',
    },
    mentalModels: [
      {
        id: 'mm-2-1',
        title: 'The 10^8 Operations Per Second Rule',
        plainEnglishWhy: 'On Codeforces, even a 100% logically correct loop fails with Time Limit Exceeded (TLE) if it runs too many steps for the 1-second limit.',
        analogy: 'Imagine your computer can do roughly 100,000,000 (`10^8`) tiny steps per second. If `N = 100,000`, a nested loop (`N × N = 10^10` steps) needs ~100 seconds -> TLE!',
        summary: 'Look at `N` in the problem constraints FIRST: `N <= 20` allows `2^N`; `N <= 5,000` allows `N^2`; `N <= 200,000` needs `O(N log N)` or `O(N)`; `N <= 10^9` needs `O(sqrt(N))`, `O(log N)`, or `O(1)`.',
        codeSnippet: `#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long sum = n * (n + 1) / 2;
    cout << sum << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '#include <iostream>', meaning: 'Loads `cin` and `cout`.' },
          { code: 'using namespace std;', meaning: 'Allows short names `cin` and `cout`.' },
          { code: 'int main() {', meaning: 'Program starts.' },
          { code: '    long long n;', meaning: 'Uses a 64-bit box (`long long`) because `n` and `n*(n+1)/2` can be huge!', state: '64-bit integer box' },
          { code: '    cin >> n;', meaning: 'Reads `n` from input.', state: 'Suppose n = 100000' },
          { code: '    long long sum = n * (n + 1) / 2;', meaning: 'Gauss formula! Computes `1 + 2 + ... + n` in ONE step (`O(1)`) instead of looping `n` times.', state: 'sum = 5000050000 (instant!)' },
          { code: '    cout << sum << "\\n";', meaning: 'Prints the exact total.', state: 'Prints 5000050000' },
          { code: '    return 0;', meaning: 'Finishes cleanly.' },
          { code: '}', meaning: 'Closes `main()`.' },
        ],
        sampleInput: '100000\n',
        commonMistake: 'Writing a `for (int i = 1; i <= n; i++)` loop when `n` can be `10^9` (which takes ~10 seconds and gets TLE!).',
        keyTakeaway: 'Constraints immediately tell you what Big-O budget you are allowed.',
      },
      {
        id: 'mm-2-2',
        title: 'The Silent `int * int` Overflow Trap',
        plainEnglishWhy: 'A normal `int` box breaks once a number passes ~2 billion (`2×10^9`) and silently wraps into a wrong negative number!',
        analogy: 'Think of a 4-digit car odometer: after `9999`, adding `1` wraps around to `0000`! Even if the destination box is huge (`long long`), multiplying two `int`s overflows BEFORE it gets stored.',
        summary: 'Use `long long` for variables AND multiply by `1LL *` whenever a product might exceed `2×10^9`.',
        codeSnippet: `int a = 100000;
long long bad = a * a;          // OVERFLOWS!
long long good = 1LL * a * a;   // SAFE: 10000000000`,
        codeLines: [
          { code: 'int a = 100000;', meaning: 'Stores `100000` in a small 32-bit `int` box.', state: 'a = 100000' },
          { code: 'long long bad = a * a;          // OVERFLOWS!', meaning: 'C++ computes `a * a` as a 32-bit `int` FIRST (`10^10` overflows `2.14×10^9`), then stores the broken result!', state: 'bad = 1410065408 (WRONG!)' },
          { code: 'long long good = 1LL * a * a;   // SAFE: 10000000000', meaning: '`1LL` is a 64-bit `1`, forcing C++ to upgrade the whole multiplication to 64-bit BEFORE multiplying!', state: 'good = 10000000000 (EXACT!)' },
        ],
        commonMistake: 'Thinking `long long x = a * b;` is safe when `a` and `b` are still `int`s.',
        keyTakeaway: 'When in doubt on Codeforces sums or products, declare variables as `long long`.',
      },
      {
        id: 'mm-2-3',
        title: 'Functions: Value vs Reference (`&`)',
        plainEnglishWhy: 'Functions let you reuse helper logic cleanly—but forgetting `&` copies entire arrays or prevents your helper from updating a variable!',
        analogy: 'Pass-by-value photocopies the whole notebook (slow for big lists, and edits only touch the photocopy). Adding `&` shares a bookmark to the REAL notebook.',
        summary: 'Put `&` after the type (`int& x` or `const vector<int>& a`) when you want to edit the caller\'s variable OR avoid slow copying.',
        codeSnippet: `#include <iostream>
using namespace std;

void addTen(int& x) {
    x += 10;
}

int main() {
    int score = 5;
    addTen(score);
    cout << score << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '#include <iostream>', meaning: 'Loads `cout`.' },
          { code: 'using namespace std;', meaning: 'Allows writing `cout` directly.' },
          { code: 'void addTen(int& x) {', meaning: 'Defines a helper named `addTen`. `void` means it does not return a value. `int& x` links `x` directly to the caller\'s box!', state: 'x is an alias, not a copy' },
          { code: '    x += 10;', meaning: 'Adds `10` directly inside the original variable that was passed in.', state: 'Original box += 10' },
          { code: '}', meaning: 'Ends the helper function.' },
          { code: 'int main() {', meaning: 'Program starts here.' },
          { code: '    int score = 5;', meaning: 'Creates `score = 5`.', state: 'score = 5' },
          { code: '    addTen(score);', meaning: 'Calls `addTen`, giving it a direct reference to `score`.', state: 'score becomes 15!' },
          { code: '    cout << score << "\\n";', meaning: 'Prints `15`. Without `&`, it would have printed `5`!', state: 'Screen prints: 15' },
          { code: '    return 0;', meaning: 'Ends cleanly.' },
          { code: '}', meaning: 'Closes `main()`.' },
        ],
        commonMistake: 'Passing `vector<int> a` (without `&`) into a helper function called `N` times—copying the vector each time turns `O(N)` into `O(N^2)` TLE!',
        keyTakeaway: 'Always pass large containers as `const vector<int>& a` (or `vector<int>& a` if modifying).',
      },
    ],
    microChecks: [
      {
        id: 'mc-2-1',
        kind: 'predict',
        prompt: 'If `n = 2 × 10^5` and time limit is `1.0s`, which complexity will TLE?',
        code: `// n = 200,000`,
        hint: 'Square `200,000` (`2×10^5 * 2×10^5`) and compare against the `10^8` operations/sec rule.',
        options: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(log n)'],
        correctIndex: 2,
        explanation: '(2×10^5)^2 = 4×10^10 operations (~400 seconds!), way over 1 second.',
      },
      {
        id: 'mc-2-2',
        kind: 'spot-bug',
        prompt: 'Why does this fail for `n = 100000` even though `ans` is `long long`?',
        code: `int n = 100000;
long long ans = n * (n + 1) / 2;`,
        hint: 'What type is `n` on the right side of `=` before the answer gets stored in `ans`?',
        options: [
          '`n * (n + 1)` is computed as 32-bit `int` BEFORE assigning to `ans`, causing overflow!',
          'Division by 2 fails on odd numbers',
          '`long long` cannot hold 5×10^9',
          'Missing `return`',
        ],
        correctIndex: 0,
        explanation: 'Fix it with `1LL * n * (n + 1) / 2` or declare `long long n;`.',
      },
      {
        id: 'mc-2-3',
        kind: 'mini-code',
        prompt: 'Write a `long long` program that reads `n` (`1 <= n <= 10^9`) and prints `1 + 2 + ... + n` in `O(1)`.',
        code: `// Input: 100000 -> Output: 5000050000`,
        hint: 'Since `n` is already `long long`, write: `cout << n * (n + 1) / 2 << "\\n";`',
        explanation: 'Use `long long n; cin >> n; cout << n * (n + 1) / 2;`.',
        starterCode: `#include <iostream>
using namespace std;

int main() {
    long long n;
    cin >> n;
    // Print sum 1..n in O(1)
    
    return 0;
}`,
        testCases: [
          { id: 't1', name: 'n=5', input: '5\n', expectedOutput: '15' },
          { id: 't2', name: 'Overflow trap n=100000', input: '100000\n', expectedOutput: '5000050000' },
        ],
      },
    ],
    labs: [
      {
        id: 'lab-m2-soldier-bananas',
        moduleId: 'm2-functions-complexity',
        title: 'Arithmetic Series Borrow (Soldier & Bananas)',
        cfRating: 800,
        tags: ['math', 'overflow', 'O(1)'],
        playlistRef: 'L16-L18: Complexity & Overflow',
        statement:
          'A soldier wants to buy `w` bananas. The first banana costs `k` dollars, the second costs `2k`, ..., the `w`-th costs `w*k`. He currently has `n` dollars. Print how many dollars he must borrow (or `0` if he already has enough).',
        inputFormat: 'Three integers `k n w` (1 <= k, w <= 10^5; 0 <= n <= 10^9).',
        outputFormat: 'Single integer: amount to borrow.',
        constraintsText: '1 <= k, w <= 10^5, 0 <= n <= 10^9',
        examples: [
          { input: '3 17 4', output: '13', note: 'Total cost = 3*(1+2+3+4) = 30. Borrow 30 - 17 = 13.' },
        ],
        stage1Constraints: {
          question: 'Notice `k` and `w` up to `10^5`! How big can `k * w * (w + 1) / 2` be?',
          options: [
            'Around 5×10^14 — MUST use `long long`!',
            'Fits in `int` (< 2×10^9)',
            'Requires a loop of size 10^14',
          ],
          correctIndex: 0,
          explanation: '10^5 * (10^5)^2 / 2 ~ 5×10^14, which overflows `int` (`2×10^9`) immediately!',
          targetComplexity: 'O(1)',
          dataTypeTip: 'Read `k, n, w` directly as `long long`.',
        },
        stage2DryRun: {
          prompt: 'Check `k=3, n=17, w=4` and also what happens when `n=50` (more than cost).',
          initialArray: [3, 6, 9, 12],
          targetLabel: 'Banana prices for k=3, w=4',
          stepQuestions: [
            {
              prompt: 'If total cost is 30 and `n = 50`, what should we print?',
              options: ['-20', '0'],
              correctIndex: 1,
              explanation: 'Never print a negative borrow amount! Use `max(0LL, cost - n)`.',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-1',
            prompt: 'What is the closed-form total cost of `k + 2k + ... + wk`?',
            options: ['k * w * (w + 1) / 2', 'k * w * w', '(k + w) * 2'],
            correctIndex: 0,
            hint: 'Factor out `k`: `k * (1 + 2 + ... + w)`.',
            takeaway: 'Compute `cost = k * w * (w + 1) / 2` in `long long`, then `cout << max(0LL, cost - n)`.',
          },
        ],
        starterCode: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    long long k, n, w;
    cin >> k >> n >> w;
    // Compute total cost and borrow amount
    
    return 0;
}`,
        cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long k, n, w;
    cin >> k >> n >> w;
    long long cost = k * w * (w + 1) / 2;
    cout << max(0LL, cost - n) << "\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Sample', input: '3 17 4\n', expectedOutput: '13' },
          { id: 'tc2', name: 'Enough money', input: '3 50 4\n', expectedOutput: '0' },
          { id: 'tc3', name: 'Large overflow test', input: '10000 0 10000\n', expectedOutput: '500050000000', hidden: true },
        ],
      },
      {
        id: 'lab-m2-ceiling-steps',
        moduleId: 'm2-functions-complexity',
        title: 'Ceiling Division Steps (Cold-Solve)',
        cfRating: 800,
        tags: ['math', 'ceiling-division'],
        playlistRef: 'L16: O(1) Math Formula',
        statement:
          'An elephant starts at coordinate `0` and wants to reach coordinate `x` (`x >= 1`). In one step it can move `1, 2, 3, 4,` or `5` units forward. Print the minimum number of steps needed.',
        inputFormat: 'A single integer `x` (1 <= x <= 10^9).',
        outputFormat: 'Single integer: minimum steps.',
        constraintsText: '1 <= x <= 10^9',
        examples: [
          { input: '12', output: '3', note: '5 + 5 + 2 = 12 -> 3 steps.' },
        ],
        stage1Constraints: {
          question: 'With `x <= 10^9`, can we simulate `x -= 5` in a loop? Should we?',
          options: ['Yes, 2×10^8 steps fits, OR O(1) `(x + 4) / 5` is instant and safer!', 'Must use O(x^2)'],
          correctIndex: 0,
          explanation: 'Integer ceiling division `(x + d - 1) / d` solves any step size in `O(1)` without floating-point rounding bugs!',
          targetComplexity: 'O(1)',
          dataTypeTip: 'Use `long long` or check `x + 4` stays under `2×10^9`.',
        },
        stage2DryRun: {
          prompt: 'Check `x = 5`, `x = 6`, `x = 12`.',
          initialArray: [5, 6, 10, 12],
          targetLabel: 'Test values of x',
          stepQuestions: [
            {
              prompt: 'What does `(x + 4) / 5` give for `x = 5` and `x = 6`?',
              options: ['1 and 2', '2 and 2'],
              correctIndex: 0,
              explanation: '`(5+4)/5 = 9/5 = 1`, `(6+4)/5 = 10/5 = 2`. Exact ceiling without floats!',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-ceil',
            prompt: 'General integer ceiling of `a / b` (for positive integers) is:',
            options: ['(a + b - 1) / b', 'a / b + 1', '(a - 1) / b'],
            correctIndex: 0,
            hint: '`a / b + 1` fails when `a` is already divisible by `b`!',
            takeaway: 'Memorize `(a + b - 1) / b`—never use `ceil()` on doubles for large integers.',
          },
        ],
        starterCode: `#include <iostream>
using namespace std;

int main() {
    long long x;
    cin >> x;
    // Print minimum steps in O(1)
    
    return 0;
}`,
        cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long x;
    cin >> x;
    cout << (x + 4) / 5 << "\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: '12', input: '12\n', expectedOutput: '3' },
          { id: 'tc2', name: 'Exact 5', input: '5\n', expectedOutput: '1' },
          { id: 'tc3', name: 'Min 1', input: '1\n', expectedOutput: '1' },
          { id: 'tc4', name: 'Max 10^9', input: '1000000000\n', expectedOutput: '200000000', hidden: true },
        ],
      },
    ],
    coldSolveProblemId: 'lab-m2-ceiling-steps',
  },
  {
    id: 'm3-arrays-strings',
    order: 3,
    track: 'cp',
    title: 'Module 3: Arrays, Strings & Prefix Sums',
    subtitle: '0-based indexing, `std::string`, 26-letter frequency arrays, and O(1) prefix-sum range queries.',
    playlistLectures: 'L9 – L11, L20 – L23',
    cfRange: '800 – 1100',
    prerequisites: [
      { symbol: 's[i] & s.size()', meaning: '0-based character access & string length (`0 .. size()-1`).', example: 's[0] = \'A\';' },
      { symbol: 'toupper / tolower', meaning: 'From `<cctype>`: converts one `char` to upper/lowercase.', example: 's[i] = tolower(s[i]);' },
      { symbol: 's.substr(pos, len)', meaning: 'Extracts substring of length `len` starting at `pos`.', example: 's.substr(0, 3)' },
      { symbol: 'pref[r] - pref[l-1]', meaning: 'Answers any 1-indexed `[l, r]` range sum in `O(1)`.', example: 'pref[i+1] = pref[i] + a[i]' },
    ],
    visualizer: {
      type: 'array-prefix',
      preset: 'prefix-sums',
      caption: 'Watch `pref[i]` build once in O(N), then click any `[L, R]` range to compute its sum in O(1)!',
    },
    mentalModels: [
      {
        id: 'mm-3-0',
        title: 'std::string Basics: Selecting Characters, Case & Slicing',
        plainEnglishWhy: 'Before doing frequency tricks on strings, you need the everyday tools: how to grab one character (`s[i]`), check its length (`s.size()`), capitalize or lowercase letters (`toupper`/`tolower`), and slice substrings.',
        analogy: 'Think of a `string` as a row of numbered letter tiles starting at `0`. `s[0]` is the first tile, `s[s.size() - 1]` is the last tile, and `<cctype>` gives you `toupper` / `tolower` stamps.',
        summary: 'Read a word with `cin >> s;`. Access any character with `s[i]`, change case with `toupper(c)` / `tolower(c)` (from `<cctype>`), and slice with `s.substr(start, length)`.',
        codeSnippet: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    string s;
    cin >> s;
    s[0] = toupper(s[0]);
    for (int i = 1; i < (int)s.size(); i++) {
        s[i] = tolower(s[i]);
    }
    cout << s << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '#include <iostream>', meaning: 'Loads `cin` and `cout`.' },
          { code: '#include <string>', meaning: 'Loads `std::string` so we can store and edit text.' },
          { code: '#include <cctype>', meaning: 'Loads character helpers: `toupper(c)`, `tolower(c)`, `isdigit(c)`, `isalpha(c)`.' },
          { code: 'using namespace std;', meaning: 'Allows writing `string`, `cin`, `cout` directly.' },
          { code: 'int main() {', meaning: 'Program starts here.' },
          { code: '    string s;', meaning: 'Creates an empty text variable `s`.' },
          { code: '    cin >> s;', meaning: 'Reads one word (stops at space/newline) into `s`.', state: 'Suppose input is "cOde"' },
          { code: '    s[0] = toupper(s[0]);', meaning: 'Grabs the first character `s[0]` (`\'c\'`) and overwrites it with its uppercase version (`\'C\'`).', state: 's becomes "COde"' },
          { code: '    for (int i = 1; i < (int)s.size(); i++) {', meaning: 'Loops from index `1` to `s.size() - 1` (the rest of the word).' },
          { code: '        s[i] = tolower(s[i]);', meaning: 'Turns each remaining letter lowercase.', state: 's becomes "Code"' },
          { code: '    }', meaning: 'Ends the loop.' },
          { code: '    cout << s << "\\n";', meaning: 'Prints the capitalized word.', state: 'Screen prints: Code' },
          { code: '    return 0;', meaning: 'Finishes cleanly.' },
          { code: '}', meaning: 'Closes `main()`.' },
        ],
        sampleInput: 'cOde\n',
        commonMistake: 'Forgetting that `s[0]` is a `char` (single quotes `\'a\'`), NOT a `string` (double quotes `"a"`), or accessing `s[s.size()]` which is out of bounds.',
        keyTakeaway: 'Use `s[i]` to read/edit a character, `s.size()` for length, `toupper`/`tolower` for case, and `s.substr(pos, len)` to slice.',
      },
      {
        id: 'mm-3-1',
        title: 'Prefix Sums = Pre-Computed Running Totals',
        plainEnglishWhy: 'If you get asked 100,000 times for the sum from index `L` to `R`, looping from `L` to `R` every time is way too slow. Prefix sums answer EVERY range sum in 1 subtraction!',
        analogy: 'Instead of walking from mile marker `L` to `R` counting steps every time, record total miles from Mile 0 once (`pref[i]`). Distance `L..R` is just `pref[R] - pref[L - 1]`.',
        summary: 'Make `pref` of size `n + 1` with `pref[0] = 0`. Then `pref[i + 1] = pref[i] + a[i]`. Any 1-indexed `[l, r]` sum is `pref[r] - pref[l - 1]` in `O(1)`.',
        codeSnippet: `vector<long long> pref(n + 1, 0);
for (int i = 0; i < n; i++) {
    pref[i + 1] = pref[i] + a[i];
}
long long rangeSum = pref[r] - pref[l - 1];`,
        codeLines: [
          { code: 'vector<long long> pref(n + 1, 0);', meaning: 'Creates a list of `n + 1` `long long` boxes all starting at `0`. Index `0` stays `0` as an anchor!', state: 'Suppose a = [2, -1, 5], pref = [0, 0, 0, 0]' },
          { code: 'for (int i = 0; i < n; i++) {', meaning: 'Walks through each item `a[i]` from left to right once (`O(N)`).' },
          { code: '    pref[i + 1] = pref[i] + a[i];', meaning: 'Running total up to position `i + 1` = previous total `pref[i]` plus new element `a[i]`.', state: 'pref becomes [0, 2, 1, 6]' },
          { code: '}', meaning: 'Now `pref` is built forever!' },
          { code: 'long long rangeSum = pref[r] - pref[l - 1];', meaning: 'To get sum from 1-indexed `l` to `r`, take total up to `r` and subtract everything BEFORE `l` (`l - 1`).', state: 'For [2, 3]: pref[3] - pref[1] = 6 - 2 = 4 (-1+5)' },
        ],
        commonMistake: 'Subtracting `pref[l]` instead of `pref[l - 1]` (which accidentally chops off `a[l]` itself!), or using `int` instead of `long long`.',
        keyTakeaway: 'Making `pref` size `n + 1` with `pref[0] = 0` eliminates special `if (l == 1)` cases!',
      },
      {
        id: 'mm-3-2',
        title: 'Strings & Character Frequency Bucket (`cnt[26]`)',
        plainEnglishWhy: 'Counting how many times each letter (`a`..`z`) appears lets you check anagrams or letter counts in one fast pass without sorting.',
        analogy: 'Imagine 26 labeled jars numbered `0` (`a`) through `25` (`z`). Every letter `c` drops into jar `c - \'a\'`.',
        summary: 'In C++, characters are stored as numbers (`\'a\'`..`\'z\'` are consecutive!). Subtracting `\'a\'` turns `\'a\'` into `0`, `\'b\'` into `1`, ..., `\'z\'` into `25`.',
        codeSnippet: `int cnt[26] = {};
for (char c : s) {
    cnt[c - 'a']++;
}`,
        codeLines: [
          { code: 'int cnt[26] = {};', meaning: 'Creates 26 integer buckets (indices `0..25`), ALL initialized to `0` thanks to `= {}`.', state: 'All 26 counts = 0' },
          { code: 'for (char c : s) {', meaning: 'Visits every character in string `s` one by one and calls it `c`.', state: 'Suppose s = "aba"' },
          { code: "    cnt[c - 'a']++;", meaning: '`' + "c - 'a'" + '` converts `\'a\'` -> `0`, `\'b\'` -> `1`, etc., then adds `1` to that letter\'s bucket.', state: 'cnt[0] = 2 (a), cnt[1] = 1 (b)' },
          { code: '}', meaning: 'After the loop, `cnt[i]` tells you the exact frequency of each letter!' },
        ],
        commonMistake: 'Writing `int cnt[26];` WITHOUT `= {}` (leaving random garbage values inside the buckets!).',
        keyTakeaway: 'Two lowercase strings are anagrams iff their `cnt[26]` arrays are identical!',
      },
    ],
    microChecks: [
      {
        id: 'mc-3-1',
        kind: 'predict',
        prompt: 'Given `a = [3, 1, 4, 2]`, `pref = [0, 3, 4, 8, 10]`, what is `pref[4] - pref[1]`?',
        code: `// 1-indexed sum from L=2 to R=4`,
        hint: 'Look at `pref[4]` (`10`) and `pref[1]` (`3`), then subtract `10 - 3`.',
        options: ['7', '10', '5', '8'],
        correctIndex: 0,
        explanation: '`pref[4] - pref[1] = 10 - 3 = 7`, which equals `1 + 4 + 2`!',
      },
      {
        id: 'mc-3-2',
        kind: 'spot-bug',
        prompt: 'Why might `int sum = pref[r] - pref[l-1]` fail when `N = 2×10^5` and `a[i] <= 10^9`?',
        code: `vector<int> pref(n + 1, 0);`,
        hint: 'Multiply `2×10^5` elements by `10^9` each. Does `2×10^14` fit inside `int`?',
        options: [
          'Prefix sum can reach 2×10^14, overflowing `int`! `pref` must be `vector<long long>`',
          '`pref` must start at index -1',
          'Strings cannot use vectors',
          'Needs sorting first',
        ],
        correctIndex: 0,
        explanation: 'Always store prefix sums in `long long` whenever `N * max(a[i])` can exceed `2×10^9`.',
      },
      {
        id: 'mc-3-3',
        kind: 'mini-code',
        prompt: 'Read a lowercase string `s` and print `"YES"` if it is a palindrome, `"NO"` otherwise.',
        code: `// Input: racecar -> YES, hello -> NO`,
        hint: 'Keep `int l = 0, r = (int)s.size() - 1;`. While `l < r`, if `s[l] != s[r]` print `"NO\\n"` and `return 0;`, else `l++; r--;`. After the loop print `"YES\\n"`.',
        explanation: 'Compare `s[l]` and `s[r]` moving inward while `l < r`.',
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    // Check palindrome
    
    return 0;
}`,
        testCases: [
          { id: 't1', name: 'racecar', input: 'racecar\n', expectedOutput: 'YES' },
          { id: 't2', name: 'hello', input: 'hello\n', expectedOutput: 'NO' },
          { id: 't3', name: 'single', input: 'a\n', expectedOutput: 'YES' },
        ],
      },
    ],
    labs: [
      {
        id: 'lab-m3-range-queries',
        moduleId: 'm3-arrays-strings',
        title: 'Static Range Sum Queries',
        cfRating: 1000,
        tags: ['prefix-sums', 'arrays', 'long-long'],
        playlistRef: 'L10 & CP Boost: Prefix Sums',
        statement:
          'You are given an array of `n` integers and `q` queries. Each query gives two 1-indexed integers `l` and `r` (`1 <= l <= r <= n`). Print the sum of elements from position `l` to `r` for each query.',
        inputFormat: 'Line 1: `n q` (`1 <= n, q <= 10^5`). Line 2: `n` integers (`-10^9 <= a[i] <= 10^9`). Next `q` lines: `l r`.',
        outputFormat: 'Print `q` lines with each range sum.',
        constraintsText: '1 <= n, q <= 10^5, |a[i]| <= 10^9',
        examples: [{ input: '5 2\n2 -1 5 3 -2\n1 3\n2 5', output: '6\n5' }],
        stage1Constraints: {
          question: 'With `n, q <= 10^5`, why does looping `i = l..r` inside each query fail?',
          options: [
            'Worst case O(n * q) = 10^10 ops -> TLE! Need O(n + q) via prefix sums',
            'It uses too much RAM',
            'Because negative numbers cannot be added',
          ],
          correctIndex: 0,
          explanation: 'Precomputing `pref` in `O(n)` makes each query `O(1)`, total `O(n + q)`.',
          targetComplexity: 'O(n + q)',
          dataTypeTip: 'Use `vector<long long> pref(n + 1, 0)` and fast I/O.',
        },
        stage2DryRun: {
          prompt: 'Verify `pref` on `[2, -1, 5, 3, -2]`.',
          initialArray: [2, -1, 5, 3, -2],
          targetLabel: 'Array a[1..5]',
          stepQuestions: [
            {
              prompt: 'With `pref = [0, 2, 1, 6, 9, 7]`, what is query `2 5`?',
              options: ['pref[5] - pref[1] = 7 - 2 = 5', 'pref[5] - pref[2] = 7 - 1 = 6'],
              correctIndex: 0,
              explanation: 'For 1-indexed `[l, r]`, subtract `pref[l - 1]` so element `l` stays included!',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-pref',
            prompt: 'Why add `ios::sync_with_stdio(false); cin.tie(nullptr);` and `\'\\n\'` instead of `endl`?',
            options: [
              'Reading & printing 10^5 lines with `endl` flushes 10^5 times and can TLE!',
              'It changes `int` into `long long`',
              'Otherwise `vector` does not compile',
            ],
            correctIndex: 0,
            hint: '`endl` forces a slow disk/stream flush on every line.',
            takeaway: 'In multi-line `10^5` I/O problems, always use `\'\\n\'` + fast I/O.',
          },
        ],
        starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> pref(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        // Build prefix sum
        
    }
    while (q--) {
        int l, r;
        cin >> l >> r;
        // Print sum [l, r]
        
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
    vector<long long> pref(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        pref[i] = pref[i - 1] + x;
    }
    while (q--) {
        int l, r;
        cin >> l >> r;
        cout << pref[r] - pref[l - 1] << "\\n";
    }
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Sample', input: '5 2\n2 -1 5 3 -2\n1 3\n2 5\n', expectedOutput: '6\n5' },
          { id: 'tc2', name: 'Single element', input: '1 1\n1000000000\n1 1\n', expectedOutput: '1000000000' },
          { id: 'tc3', name: 'Overflow check', input: '3 1\n1000000000 1000000000 1000000000\n1 3\n', expectedOutput: '3000000000', hidden: true },
        ],
      },
      {
        id: 'lab-m3-anagram-check',
        moduleId: 'm3-arrays-strings',
        title: 'Anagram Frequency Balance (Cold-Solve)',
        cfRating: 800,
        tags: ['strings', 'frequency-array'],
        playlistRef: 'L22: Strings & Character Arrays',
        statement:
          'Given two lowercase strings `s` and `t`, print `YES` if `t` is an anagram of `s` (uses the exact same characters with the exact same counts), otherwise `NO`.',
        inputFormat: 'Two lines containing lowercase strings `s` and `t` (`1 <= |s|, |t| <= 10^5`).',
        outputFormat: '`YES` or `NO`.',
        constraintsText: '1 <= |s|, |t| <= 10^5',
        examples: [{ input: 'listen\nsilent', output: 'YES' }],
        stage1Constraints: {
          question: 'Can we avoid `O(N log N)` sorting and solve it in `O(N)`?',
          options: ['Yes, using a 26-element frequency array', 'No, sorting is the only way'],
          correctIndex: 0,
          explanation: 'Count `+1` for each char in `s` and `-1` for each char in `t`; all 26 buckets must be 0!',
          targetComplexity: 'O(N)',
          dataTypeTip: 'Always check `if (s.size() != t.size())` early!',
        },
        stage2DryRun: {
          prompt: 'Check `aab` vs `aba`.',
          initialArray: [2, 1, 0],
          targetLabel: 'Counts [a, b, c]',
          stepQuestions: [
            {
              prompt: 'After adding `s` and subtracting `t`, what should all 26 entries be for `YES`?',
              options: ['All 0', 'All positive'],
              correctIndex: 0,
              explanation: 'Every `+1` from `s` cancels with a `-1` from `t`.',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-ana',
            prompt: 'Why is `cnt[26]` faster than `sort(s); sort(t);`?',
            options: ['O(N) vs O(N log N)', 'Because strings cannot be sorted'],
            correctIndex: 0,
            hint: '26 fixed buckets takes constant space and linear time.',
            takeaway: 'Check lengths first, then maintain `int cnt[26] = {};`.',
          },
        ],
        starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s, t;
    cin >> s >> t;
    // Check if s and t are anagrams
    
    return 0;
}`,
        cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    cin >> s >> t;
    if (s.size() != t.size()) {
        cout << "NO\\n";
        return 0;
    }
    int cnt[26] = {};
    for (char c : s) cnt[c - 'a']++;
    for (char c : t) cnt[c - 'a']--;
    for (int x : cnt) {
        if (x != 0) {
            cout << "NO\\n";
            return 0;
        }
    }
    cout << "YES\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'listen/silent', input: 'listen\nsilent\n', expectedOutput: 'YES' },
          { id: 'tc2', name: 'rat/car', input: 'rat\ncar\n', expectedOutput: 'NO' },
          { id: 'tc3', name: 'diff lengths', input: 'aa\na\n', expectedOutput: 'NO', hidden: true },
        ],
      },
    ],
    coldSolveProblemId: 'lab-m3-anagram-check',
  },
  {
    id: 'm4-stl-powerup',
    order: 4,
    track: 'cp',
    title: 'Module 4: STL Power-Up & Fast CP I/O',
    subtitle: '`vector`, `pair`, `sort`, `map`, `set`, `priority_queue` — and unlocks the 1-click CP Fast Template!',
    playlistLectures: 'L19 + CP Essentials',
    cfRange: '800 – 1200',
    unlocksCpTemplate: true,
    prerequisites: [
      { symbol: 'vector<T>', meaning: 'Resizable array (`push_back`, `pop_back`, `back`, `size`, `empty`).', example: 'vector<int> a(n);' },
      { symbol: 'sort(begin, end)', meaning: 'Sorts in `O(N log N)`. Use `rbegin(), rend()` for descending.', example: 'sort(a.begin(), a.end());' },
      { symbol: 'pair<A, B>', meaning: 'Pairs two values (`.first`, `.second`); sorts by `.first` then `.second`.', example: 'pair<int, string> p = {9, "a"};' },
      { symbol: 'set / map / pq', meaning: '`set`: unique sorted; `map`: key->val counts; `priority_queue`: max top.', example: 'map<long long, int> freq;' },
    ],
    visualizer: {
      type: 'stl',
      preset: 'stl-playground',
      caption: 'Push/pop elements interactively inside `vector`, `set`, `map`, and `priority_queue` to see internal ordering.',
    },
    mentalModels: [
      {
        id: 'mm-4-1',
        title: '`vector` + `sort` = Your Smart Array',
        plainEnglishWhy: 'Plain C arrays have a fixed size and do not know how long they are. `std::vector` grows automatically, knows `.size()`, and pairs seamlessly with `sort()`.',
        analogy: 'Think of `vector` as an elastic accordion folder that automatically expands as you add items, and `sort()` sorts all pages alphabetically or numerically in `O(N log N)`.',
        summary: 'Declare `vector<int> a(n);` to create `n` slots. Read into it with `for (int& x : a) cin >> x;` (notice `&` so `cin` fills the real vector!), then sort with `sort(a.begin(), a.end())`.',
        codeSnippet: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    sort(a.begin(), a.end());
    for (int x : a) cout << x << " ";
    return 0;
}`,
        codeLines: [
          { code: '#include <iostream>', meaning: 'Loads `cin` and `cout`.' },
          { code: '#include <vector>', meaning: 'Loads `std::vector` (smart array).' },
          { code: '#include <algorithm>', meaning: 'Loads `std::sort` and `min` / `max`.' },
          { code: 'using namespace std;', meaning: 'Allows using `vector`, `sort`, `cin`, `cout` without `std::`.' },
          { code: 'int main() {', meaning: 'Program starts.' },
          { code: '    int n;', meaning: 'Variable to store how many numbers are coming.' },
          { code: '    cin >> n;', meaning: 'Reads `n`.', state: 'Suppose input: 4 / 9 2 7 1' },
          { code: '    vector<int> a(n);', meaning: 'Creates a `vector` of `n` integers (`a[0]` through `a[n-1]`).', state: 'a = [0, 0, 0, 0]' },
          { code: '    for (int& x : a) cin >> x;', meaning: 'Reads each number directly into `a`. Notice `&`—without `&`, `cin` would write into a temporary copy!', state: 'a = [9, 2, 7, 1]' },
          { code: '    sort(a.begin(), a.end());', meaning: 'Sorts from start (`begin()`) to end (`end()`) ascending in `O(N log N)`.', state: 'a = [1, 2, 7, 9]' },
          { code: '    for (int x : a) cout << x << " ";', meaning: 'Prints each sorted number separated by a space.', state: 'Prints: 1 2 7 9' },
          { code: '    return 0;', meaning: 'Ends cleanly.' },
          { code: '}', meaning: 'Closes `main()`.' },
        ],
        sampleInput: '4\n9 2 7 1\n',
        commonMistake: 'Writing `for (int x : a) cin >> x;` WITHOUT `&`—leaving `a` full of zeros!',
        keyTakeaway: 'Completing this module unlocks the `<bits/stdc++.h>` CP Fast Template in the editor!',
      },
      {
        id: 'mm-4-1b',
        title: 'Dynamic vector Methods & pair<A, B>',
        plainEnglishWhy: 'Often you do not know the final list size upfront, or you need to store two linked values together (like `{score, name}` or `{start, end}`).',
        analogy: '`push_back(x)` appends to the end of your `vector`, `pop_back()` removes the last item, and `pair<int, int>` glues two values into one unit (`.first` and `.second`).',
        summary: 'Use `v.push_back(x)`, `v.pop_back()`, `v.back()`, `v.empty()`, and `v.size()`. For pairs, write `pair<int, int> p = {a, b};` and read `p.first` / `p.second`.',
        codeSnippet: `#include <iostream>
#include <vector>
#include <utility>
using namespace std;

int main() {
    vector<int> v;
    v.push_back(10);
    v.push_back(20);
    v.pop_back();
    pair<int, string> p = {95, "Aadi"};
    cout << v.back() << " " << p.first << " " << p.second << "\\n";
    return 0;
}`,
        codeLines: [
          { code: '#include <iostream>', meaning: 'Loads `cout`.' },
          { code: '#include <vector>', meaning: 'Loads `std::vector`.' },
          { code: '#include <utility>', meaning: 'Loads `std::pair`.' },
          { code: 'using namespace std;', meaning: 'Allows short names `vector`, `pair`, `cout`.' },
          { code: 'int main() {', meaning: 'Program starts.' },
          { code: '    vector<int> v;', meaning: 'Starts an empty vector of size `0`.', state: 'v = []' },
          { code: '    v.push_back(10);', meaning: 'Appends `10` to the end.', state: 'v = [10]' },
          { code: '    v.push_back(20);', meaning: 'Appends `20` to the end.', state: 'v = [10, 20]' },
          { code: '    v.pop_back();', meaning: 'Removes the last element (`20`).', state: 'v = [10]' },
          { code: '    pair<int, string> p = {95, "Aadi"};', meaning: 'Glues an `int` and a `string` together into one `pair` `p`.', state: 'p.first = 95, p.second = "Aadi"' },
          { code: '    cout << v.back() << " " << p.first << " " << p.second << "\\n";', meaning: '`v.back()` reads the last element (`10`), and `p.first` / `p.second` read the pair.', state: 'Prints: 10 95 Aadi' },
          { code: '    return 0;', meaning: 'Finishes cleanly.' },
          { code: '}', meaning: 'Closes `main()`.' },
        ],
        commonMistake: 'Calling `v.back()` or `v.pop_back()` when `v.empty()` is true (undefined behavior / crash).',
        keyTakeaway: '`vector` grows with `.push_back(x)`, shrinks with `.pop_back()`, and `pair` bundles two values with `.first` and `.second`.',
      },
      {
        id: 'mm-4-2',
        title: '`map` vs `set` vs `priority_queue`',
        plainEnglishWhy: 'When values can be up to `10^9` or negative, you cannot make an array of size `10^9`. `map` and `set` store only the numbers that actually appear!',
        analogy: '`set` = drawer that auto-sorts and removes duplicates; `map` = dictionary pairing huge keys to counts; `priority_queue` = VIP line where the biggest number is always at `.top()`.',
        summary: 'All three do insert/lookup in fast `O(log N)` time. `map<long long, int>` keeps keys sorted automatically from smallest to largest.',
        codeSnippet: `map<long long, int> freq;
for (long long x : a) {
    freq[x]++;
}`,
        codeLines: [
          { code: 'map<long long, int> freq;', meaning: 'Creates an empty dictionary mapping `long long` numbers -> `int` counts.', state: 'freq = {}' },
          { code: 'for (long long x : a) {', meaning: 'Loops over every number `x` in `a`.', state: 'Suppose a = [1000000000, 5, 5]' },
          { code: '    freq[x]++;', meaning: 'If `x` is not in `freq` yet, `map` auto-creates it with `0`, then adds `1`!', state: 'freq = {5: 2, 1000000000: 1}' },
          { code: '}', meaning: 'Notice keys are automatically sorted (`5` comes before `1000000000`)!' },
        ],
        commonMistake: 'Using `unordered_map` on Codeforces without a custom hash (adversarial tests can slow it down to `O(N^2)` TLE).',
        keyTakeaway: 'Prefer `map` or sorting a `vector` on Codeforces—both are safe against hacks.',
      },
    ],
    microChecks: [
      {
        id: 'mc-4-1',
        kind: 'predict',
        prompt: 'What does `priority_queue<int>` pop first by default in C++?',
        code: `priority_queue<int> pq;
pq.push(3); pq.push(10); pq.push(5);
cout << pq.top();`,
        hint: 'By default in C++, `priority_queue` puts the LARGEST number at `.top()` (a max-heap).',
        options: ['3 (smallest)', '10 (largest)', '5 (middle)', 'Compile error'],
        correctIndex: 1,
        explanation: 'In C++, `priority_queue<int>` is a MAX-heap by default, so `.top()` is the largest element (`10`).',
      },
      {
        id: 'mc-4-2',
        kind: 'spot-bug',
        prompt: 'What is wrong with `sort(a, a + n)` when `a` is a `vector<int>`?',
        code: `vector<int> a = {3, 1, 2};
sort(a, a + 3);`,
        hint: 'Vectors use `.begin()` and `.end()` iterators instead of pointer math `a + 3`.',
        options: [
          'Vectors use iterators `sort(a.begin(), a.end())`, not `a + n`',
          '`sort` only works on strings',
          'Missing `reverse`',
          'Nothing is wrong',
        ],
        correctIndex: 0,
        explanation: 'Plain C arrays use `a, a + n`, while `std::vector` uses `a.begin(), a.end()`.',
      },
      {
        id: 'mc-4-3',
        kind: 'mini-code',
        prompt: 'Read `n` integers and print how many DISTINCT integers appear (using `std::set`).',
        code: `// Input: 5 \\n 2 5 2 8 5  -> Output: 3`,
        hint: 'Inside the `for` loop after `cin >> x;`, write `s.insert(x);`. Sets ignore duplicates automatically!',
        explanation: 'Insert every number into `set<int> s;`, then print `s.size()`.',
        starterCode: `#include <iostream>
#include <set>
using namespace std;

int main() {
    int n;
    cin >> n;
    set<int> s;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        // Insert into set
        
    }
    cout << s.size() << "\\n";
    return 0;
}`,
        testCases: [
          { id: 't1', name: '5 elements', input: '5\n2 5 2 8 5\n', expectedOutput: '3' },
          { id: 't2', name: 'All same', input: '4\n7 7 7 7\n', expectedOutput: '1' },
        ],
      },
    ],
    labs: [
      {
        id: 'lab-m4-mode-freq',
        moduleId: 'm4-stl-powerup',
        title: 'Most Frequent Value (Huge Values)',
        cfRating: 1000,
        tags: ['stl', 'map', 'sorting'],
        playlistRef: 'L19: STL map & pair',
        statement:
          'Given `n` integers (each up to `10^9`), print the integer that appears **most frequently**. If there is a tie, print the **smallest** such integer.',
        inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers (`-10^9 <= a[i] <= 10^9`).',
        outputFormat: 'Single integer: the most frequent value (smallest on tie).',
        constraintsText: '1 <= n <= 10^5, |a[i]| <= 10^9',
        examples: [{ input: '6\n1000000000 5 1000000000 5 9 5', output: '5' }],
        stage1Constraints: {
          question: 'Why can we NOT use `int cnt[1000000001]` here?',
          options: [
            'It uses 4 GB of RAM (MLE) and ignores negative numbers! Use `map<long long, int>` or `sort`',
            'Arrays cannot hold 0',
            'Because `n` is too small',
          ],
          correctIndex: 0,
          explanation: 'A `map<long long, int>` stores only the `<= 10^5` distinct keys in sorted order (`O(N log N)`).',
          targetComplexity: 'O(N log N)',
          dataTypeTip: '`map` iterates keys in strictly increasing order, making tie-breaking automatic!',
        },
        stage2DryRun: {
          prompt: 'Check tie-breaking on `[5, 2, 5, 2]`.',
          initialArray: [5, 2, 5, 2],
          targetLabel: 'Sorted map keys: 2->2, 5->2',
          stepQuestions: [
            {
              prompt: 'Because `map` visits `2` before `5`, which comparison keeps the smallest key on ties?',
              options: ['if (count > bestCount)', 'if (count >= bestCount)'],
              correctIndex: 0,
              explanation: 'Strictly `>` only updates when a larger frequency is found, preserving the smaller key on ties!',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-map',
            prompt: 'How do you loop over `[key, count]` pairs in a C++17/20 `map`?',
            options: [
              'for (auto [val, cnt] : freq)',
              'for (int i = 0; i < freq; i++)',
            ],
            correctIndex: 0,
            hint: 'Structured bindings `auto [val, cnt]` work cleanly in `-std=c++20`!',
            takeaway: 'Use `map<long long, int> freq;` and update `best` only when `cnt > bestCnt`.',
          },
        ],
        starterCode: `#include <iostream>
#include <map>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    map<long long, int> freq;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        freq[x]++;
    }
    long long bestVal = 0;
    int bestCnt = -1;
    // Find max count (smallest value on tie)
    
    cout << bestVal << "\\n";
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
        long long x;
        cin >> x;
        freq[x]++;
    }
    long long bestVal = 0;
    int bestCnt = -1;
    for (auto [val, cnt] : freq) {
        if (cnt > bestCnt) {
            bestCnt = cnt;
            bestVal = val;
        }
    }
    cout << bestVal << "\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Sample', input: '6\n1000000000 5 1000000000 5 9 5\n', expectedOutput: '5' },
          { id: 'tc2', name: 'Tie breaker', input: '4\n10 -3 10 -3\n', expectedOutput: '-3' },
          { id: 'tc3', name: 'Single', input: '1\n42\n', expectedOutput: '42', hidden: true },
        ],
      },
      {
        id: 'lab-m4-helpful-maths',
        moduleId: 'm4-stl-powerup',
        title: 'Sort Expression Summands (Cold-Solve)',
        cfRating: 800,
        tags: ['stl', 'strings', 'sort'],
        playlistRef: 'L19 + CF 339A',
        statement:
          'Given a mathematical sum string made only of digits `1`, `2`, `3` separated by `+` (e.g. `3+2+1`), rearrange the digits in non-decreasing order and print the new sum string (`1+2+3`).',
        inputFormat: 'A non-empty string `s` of length <= 100.',
        outputFormat: 'The sorted sum string.',
        constraintsText: '1 <= |s| <= 100',
        examples: [{ input: '3+2+1', output: '1+2+3' }],
        stage1Constraints: {
          question: 'What STL container + algorithm handles this in 5 lines?',
          options: ['vector<char> + sort()', 'priority_queue of pairs', '2D matrix'],
          correctIndex: 0,
          explanation: 'Push every non-`+` char into a `vector`, `sort`, and print with `+` between elements.',
          targetComplexity: 'O(N log N)',
          dataTypeTip: 'Remember not to print a trailing `+` after the last digit!',
        },
        stage2DryRun: {
          prompt: 'Check single-digit string `"2"`.',
          initialArray: [3, 2, 1],
          targetLabel: 'Digits extracted',
          stepQuestions: [
            {
              prompt: 'For input `"2"`, what must the output be?',
              options: ['2', '2+'],
              correctIndex: 0,
              explanation: 'Print `+` only when `i > 0` (before elements 1..k-1).',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-hm',
            prompt: 'How do you print `v` separated by `+` without a trailing `+`?',
            options: ['Print `+` before `v[i]` when `i > 0`', 'Print `+` after every `v[i]`'],
            correctIndex: 0,
            hint: '`if (i > 0) cout << "+"; cout << v[i];`',
            takeaway: 'Clean separator printing pattern (`if (i > 0) cout << sep;`) avoids trailing-symbol WA!',
          },
        ],
        starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    // Extract digits, sort, and print with '+'
    
    return 0;
}`,
        cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    vector<char> d;
    for (char c : s) if (c != '+') d.push_back(c);
    sort(d.begin(), d.end());
    for (int i = 0; i < (int)d.size(); i++) {
        if (i > 0) cout << '+';
        cout << d[i];
    }
    cout << "\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: '3+2+1', input: '3+2+1\n', expectedOutput: '1+2+3' },
          { id: 'tc2', name: 'Single 2', input: '2\n', expectedOutput: '2' },
          { id: 'tc3', name: 'Repeated', input: '1+1+3+1+3\n', expectedOutput: '1+1+1+3+3', hidden: true },
        ],
      },
    ],
    coldSolveProblemId: 'lab-m4-helpful-maths',
  },
  {
    id: 'm5-math-number-theory',
    order: 5,
    track: 'cp',
    title: 'Module 5: Basic Math & Number Theory for CF',
    subtitle: 'Sieve of Eratosthenes, GCD/LCM (`std::gcd`), O(sqrt(N)) divisors, and modular arithmetic.',
    playlistLectures: 'L24 + CP Math',
    cfRange: '800 – 1200',
    prerequisites: [
      { symbol: 'std::gcd(a, b)', meaning: 'From `<numeric>`: fast `O(log min(a, b))` GCD.', example: 'long long g = gcd(a, b);' },
      { symbol: '(a / g) * b', meaning: 'Overflow-safe LCM: always divide BEFORE multiplying.', example: '(a / gcd(a, b)) * b' },
      { symbol: 'Sieve (p*p)', meaning: 'Marks composites up to `10^6` in ~15ms (`O(N log log N)`).', example: 'for (m = p*p; m <= n; m += p)' },
      { symbol: '((x % M) + M) % M', meaning: 'Keeps negative C++ modulo values inside `[0, M - 1]`.', example: '((a - b) % M + M) % M' },
    ],
    visualizer: {
      type: 'array-prefix',
      preset: 'sieve-primes',
      caption: 'Watch the Sieve of Eratosthenes cross off multiples of 2, 3, 5... in O(N log log N) time.',
    },
    mentalModels: [
      {
        id: 'mm-5-1',
        title: 'Sieve of Eratosthenes = Crossing Off Multiples',
        plainEnglishWhy: 'Testing every number up to `10^6` one-by-one for primality is slow. The Sieve finds ALL primes up to `10^6` in one tiny ~15ms sweep!',
        analogy: 'Write down `2..N`. Circle `2` (prime!), then cross out all multiples of `2` (`4, 6, 8...`). Move to the next uncrossed number (`3`), circle it, and cross out its multiples starting at `3*3 = 9`!',
        summary: 'Create a `vector<bool> isPrime(n + 1, true)`, mark `0` and `1` false, and for each prime `p <= sqrt(n)`, mark `p*p, p*p + p, ...` false.',
        codeSnippet: `vector<bool> isPrime(n + 1, true);
isPrime[0] = isPrime[1] = false;
for (int p = 2; 1LL * p * p <= n; p++) {
    if (isPrime[p]) {
        for (int m = p * p; m <= n; m += p) {
            isPrime[m] = false;
        }
    }
}`,
        codeLines: [
          { code: 'vector<bool> isPrime(n + 1, true);', meaning: 'Assumes every number from `0` to `n` is prime until proven otherwise.', state: 'isPrime = [T, T, T, ...]' },
          { code: 'isPrime[0] = isPrime[1] = false;', meaning: 'By definition, `0` and `1` are NOT prime numbers.', state: 'isPrime[0]=F, isPrime[1]=F' },
          { code: 'for (int p = 2; 1LL * p * p <= n; p++) {', meaning: 'Checks potential prime factors `p` up to `sqrt(n)` (using `1LL` so `p * p` cannot overflow!).', state: 'p starts at 2' },
          { code: '    if (isPrime[p]) {', meaning: 'If `p` was never crossed out earlier, `p` MUST be prime!', state: 'p = 2 is prime' },
          { code: '        for (int m = p * p; m <= n; m += p) {', meaning: 'Jumps across multiples of `p` starting at `p * p` (smaller ones like `2*p` were already crossed off!).', state: 'm = 4, 6, 8, 10...' },
          { code: '            isPrime[m] = false;', meaning: 'Crosses off `m` as composite (not prime).', state: 'isPrime[4] = false' },
          { code: '        }', meaning: 'Finishes crossing off multiples of `p`.' },
          { code: '    }', meaning: 'Moves to next candidate `p`.' },
          { code: '}', meaning: 'Every remaining `true` index `>= 2` is guaranteed prime!' },
        ],
        commonMistake: 'Forgetting `isPrime[1] = false;`—meaning `1` gets wrongly counted as a prime!',
        keyTakeaway: 'Inner loop starts at `p * p` because smaller multiples `2p, 3p...` were already crossed off by smaller primes.',
      },
      {
        id: 'mm-5-2',
        title: 'Euclid GCD & Overflow-Safe LCM',
        plainEnglishWhy: 'Many Codeforces math problems ask for the Greatest Common Divisor or Least Common Multiple of huge numbers up to `10^9` or `10^18`.',
        analogy: '`gcd(a, b)` replaces `(a, b)` with `(b, a % b)` repeatedly—like shrinking two wooden sticks by chopping the larger by the smaller until one hits 0.',
        summary: 'In C++17/20 `<numeric>`, `std::gcd(a, b)` is built-in (`O(log min(a, b))`). To compute LCM safely without overflow, divide BEFORE multiplying: `(a / gcd(a, b)) * b`.',
        codeSnippet: `long long g = std::gcd(a, b);
long long l = (a / g) * b;
cout << g << " " << l << "\\n";`,
        codeLines: [
          { code: 'long long g = std::gcd(a, b);', meaning: 'Built-in C++20 Euclid algorithm finding the largest integer that divides both `a` and `b`.', state: 'If a=12, b=18: g = 6' },
          { code: 'long long l = (a / g) * b;', meaning: 'Divides `a` by `g` FIRST so the intermediate number stays small and does not overflow before multiplying by `b`!', state: '(12 / 6) * 18 = 36' },
          { code: 'cout << g << " " << l << "\\n";', meaning: 'Prints both GCD and overflow-safe LCM together.' },
        ],
        commonMistake: 'Writing `(a * b) / gcd(a, b)`—`a * b` can overflow `long long` when `a, b ~ 10^12` even if the final LCM fits!',
        keyTakeaway: 'Always divide first: `(a / gcd(a, b)) * b`.',
      },
    ],
    microChecks: [
      {
        id: 'mc-5-1',
        kind: 'predict',
        prompt: 'In the Sieve of Eratosthenes, when `p = 5`, at what number can the inner loop start crossing off?',
        code: `for (int m = ???; m <= n; m += 5)`,
        hint: '`5*2=10`, `5*3=15`, and `5*4=20` were already crossed off by `p=2` and `p=3`. What is `p * p`?',
        options: ['10', '15', '25', '5'],
        correctIndex: 2,
        explanation: 'Multiples `10, 15, 20` already have prime factors 2 or 3, so they were already crossed out earlier. Start at `p * p = 25`!',
      },
      {
        id: 'mc-5-2',
        kind: 'spot-bug',
        prompt: 'Why is `(a - b) % MOD` dangerous in C++ when `a < b`?',
        code: `const int MOD = 1e9 + 7;
long long diff = (a - b) % MOD;`,
        hint: 'Try `-3 % 7` in C++. Does C++ wrap negative remainders into positive `0..6` automatically?',
        options: [
          'C++ `%` can return a NEGATIVE remainder when `a - b < 0`! Use `((a - b) % MOD + MOD) % MOD`',
          'MOD must be even',
          '`long long` does not support `%`',
          'Nothing is wrong',
        ],
        correctIndex: 0,
        explanation: 'In C++, `-3 % 7` is `-3`, NOT `4`! Always add `+ MOD` before the final `% MOD`.',
      },
      {
        id: 'mc-5-3',
        kind: 'mini-code',
        prompt: 'Read `t` pairs `a b` and print `gcd(a, b)` for each pair.',
        code: `// Input: 2 \\n 12 18 \\n 7 13 -> Output: 6 \\n 1`,
        hint: 'Inside `while (t--)`, after `cin >> a >> b;`, write: `cout << std::gcd(a, b) << "\\n";`',
        explanation: 'Use `std::gcd(a, b)` from `<numeric>` (or write Euclid `while(b) { a %= b; swap(a, b); }`).',
        starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        // Print gcd(a, b)
        
    }
    return 0;
}`,
        testCases: [
          { id: 't1', name: 'Samples', input: '2\n12 18\n7 13\n', expectedOutput: '6\n1' },
          { id: 't2', name: 'Equal', input: '1\n1000000000 1000000000\n', expectedOutput: '1000000000' },
        ],
      },
    ],
    labs: [
      {
        id: 'lab-m5-divisibility-moves',
        moduleId: 'm5-math-number-theory',
        title: 'Minimum Increments for Divisibility',
        cfRating: 800,
        tags: ['math', 'modulo', 'O(1)'],
        playlistRef: 'L24 & CF 1328A',
        statement:
          'You are given `t` test cases with two positive integers `a` and `b`. In one move you can increase `a` by `1`. Print the minimum number of moves required so that `a` becomes divisible by `b`.',
        inputFormat: 'Line 1: `t` (`1 <= t <= 10^4`). Next `t` lines: `a b` (`1 <= a, b <= 10^9`).',
        outputFormat: 'Print the minimum moves for each test case.',
        constraintsText: '1 <= t <= 10^4, 1 <= a, b <= 10^9',
        examples: [{ input: '3\n10 4\n13 9\n100 10', output: '2\n5\n0' }],
        stage1Constraints: {
          question: 'Why does `while (a % b != 0) { a++; moves++; }` get TLE?',
          options: [
            'If `t = 10^4` and `b = 10^9`, it takes up to `10^13` operations!',
            'Because `%` is slow',
            'Because `a` overflows `long long`',
          ],
          correctIndex: 0,
          explanation: 'We need an `O(1)` modulo formula per test case.',
          targetComplexity: 'O(t)',
          dataTypeTip: '`int` or `long long` works; `long long` keeps arithmetic safe.',
        },
        stage2DryRun: {
          prompt: 'Check `a = 10, b = 4` (remainder 2) and `a = 100, b = 10` (remainder 0).',
          initialArray: [10, 4, 2],
          targetLabel: 'a=10, b=4, rem=2 -> need +2',
          stepQuestions: [
            {
              prompt: 'If `a % b == 0`, how many moves are needed?',
              options: ['0', 'b'],
              correctIndex: 0,
              explanation: 'Careful! `b - (a % b)` gives `b` when `a % b == 0`, so wrap it one more time: `(b - a % b) % b`!',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-mod',
            prompt: 'Which one-liner handles BOTH `a % b == 0` and `a % b > 0`?',
            options: ['(b - a % b) % b', 'b - a % b', 'a % b'],
            correctIndex: 0,
            hint: 'Test `a = 100, b = 10`: `(10 - 0) % 10 = 0`!',
            takeaway: 'Always test the `remainder == 0` case on modulo formulas.',
          },
        ],
        starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        // Print minimum moves in O(1)
        
    }
    return 0;
}`,
        cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        cout << (b - a % b) % b << "\\n";
    }
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Samples', input: '3\n10 4\n13 9\n100 10\n', expectedOutput: '2\n5\n0' },
          { id: 'tc2', name: 'Large b', input: '1\n1 1000000000\n', expectedOutput: '999999999', hidden: true },
        ],
      },
      {
        id: 'lab-m5-prime-count',
        moduleId: 'm5-math-number-theory',
        title: 'Count Primes With Sieve (Cold-Solve)',
        cfRating: 1000,
        tags: ['sieve', 'primes', 'math'],
        playlistRef: 'L24: Sieve of Eratosthenes',
        statement:
          'Given an integer `n` (`1 <= n <= 10^6`), print the number of prime integers `p` such that `2 <= p <= n`.',
        inputFormat: 'Single integer `n` (`1 <= n <= 10^6`).',
        outputFormat: 'Single integer: count of primes <= `n`.',
        constraintsText: '1 <= n <= 10^6',
        examples: [{ input: '10', output: '4', note: 'Primes <= 10 are 2, 3, 5, 7.' }],
        stage1Constraints: {
          question: 'What complexity handles `n = 10^6` comfortably?',
          options: ['O(n log log n) Sieve', 'O(n^2)', 'O(2^n)'],
          correctIndex: 0,
          explanation: 'Sieve of Eratosthenes runs ~3×10^6 ops for `n = 10^6`, well under 50ms.',
          targetComplexity: 'O(n log log n)',
          dataTypeTip: 'Use `1LL * p * p <= n` so `p * p` cannot overflow.',
        },
        stage2DryRun: {
          prompt: 'Check `n = 1` and `n = 2`.',
          initialArray: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
          targetLabel: 'Numbers 1..10',
          stepQuestions: [
            {
              prompt: 'How many primes are <= 1?',
              options: ['0 (1 is NOT prime!)', '1'],
              correctIndex: 0,
              explanation: '1 is neither prime nor composite. Set `isPrime[0] = isPrime[1] = false`.',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-sieve',
            prompt: 'Starting inner loop at `m = p * p` instead of `2 * p` works because:',
            options: ['Smaller multiples of `p` were already marked by primes < `p`', 'It is just a random guess'],
            correctIndex: 0,
            hint: 'Every composite `< p^2` has a prime factor `< p`.',
            takeaway: 'Sieve + `isPrime[1] = false` gives all primes up to `n` cleanly.',
          },
        ],
        starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // Count primes <= n using Sieve
    
    return 0;
}`,
        cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    if (n < 2) {
        cout << 0 << "\\n";
        return 0;
    }
    vector<bool> isPrime(n + 1, true);
    isPrime[0] = isPrime[1] = false;
    for (int p = 2; 1LL * p * p <= n; p++) {
        if (isPrime[p]) {
            for (int m = p * p; m <= n; m += p) isPrime[m] = false;
        }
    }
    int cnt = 0;
    for (int i = 2; i <= n; i++) if (isPrime[i]) cnt++;
    cout << cnt << "\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'n=10', input: '10\n', expectedOutput: '4' },
          { id: 'tc2', name: 'Trap n=1', input: '1\n', expectedOutput: '0' },
          { id: 'tc3', name: 'n=2', input: '2\n', expectedOutput: '1' },
          { id: 'tc4', name: 'n=1000000', input: '1000000\n', expectedOutput: '78498', hidden: true },
        ],
      },
    ],
    coldSolveProblemId: 'lab-m5-prime-count',
  },
  {
    id: 'm6-greedy-twopointers',
    order: 6,
    track: 'cp',
    title: 'Module 6: Greedy, Constructive & Two Pointers',
    subtitle: 'Sorting + greedy exchange arguments, invariants, and shrinking-window two pointers (CF 900–1200).',
    playlistLectures: 'L139 – L149 (Promoted Early!) + CF Patterns',
    cfRange: '900 – 1200',
    prerequisites: [
      { symbol: 'Sort First', meaning: 'Ordering elements often reveals the optimal greedy pick.', example: 'sort(a.rbegin(), a.rend());' },
      { symbol: 'Counterexample Test', meaning: 'Before coding greedy, try a tiny `{1, 3, 4}` case to check it.', example: 'Does biggest-first fail?' },
      { symbol: 'while (l < r)', meaning: 'Two pointers from opposite ends; strictly `<` keeps indices distinct.', example: 'if (sum < X) l++; else r--;' },
      { symbol: 'Sliding Window', meaning: 'Expand `r`, shrink `l` while invalid (`O(N)` total).', example: 'while (sum > K) sum -= a[l++];' },
    ],
    visualizer: {
      type: 'array-prefix',
      preset: 'two-pointers',
      caption: 'Watch Left (`L`) and Right (`R`) pointers squeeze toward the target sum in O(N) instead of O(N^2)!',
    },
    mentalModels: [
      {
        id: 'mm-6-1',
        title: 'Sort + Greedy Choice Property',
        plainEnglishWhy: 'When you want the fewest coins or maximum tasks, checking every subset takes `2^N` (impossible!). Sorting first often lets you make the obvious best pick at every step in `O(N)`.',
        analogy: 'To beat a money goal using the FEWEST bills, always grab the BIGGEST bills ($100s before $1s) first!',
        summary: 'Sort descending with `sort(a.rbegin(), a.rend())` (`rbegin`/`rend` = reverse iterators), accumulate `mine += x`, and stop (`break`) as soon as `mine > total - mine`.',
        codeSnippet: `sort(a.rbegin(), a.rend());
long long mine = 0;
int cnt = 0;
for (int x : a) {
    mine += x;
    cnt++;
    if (mine > total - mine) break;
}`,
        codeLines: [
          { code: 'sort(a.rbegin(), a.rend());', meaning: 'Sorts `a` from LARGEST to smallest (`r` = reverse).', state: 'Suppose total = 6, a = [4, 1, 1]' },
          { code: 'long long mine = 0;', meaning: 'Tracks the sum of coins you have taken so far.', state: 'mine = 0' },
          { code: 'int cnt = 0;', meaning: 'Counts how many coins you took.', state: 'cnt = 0' },
          { code: 'for (int x : a) {', meaning: 'Picks the biggest remaining coin `x` on each round.' },
          { code: '    mine += x;', meaning: 'Adds coin `x` to your pile.', state: 'Round 1: mine = 4' },
          { code: '    cnt++;', meaning: 'Adds 1 to your coin count.', state: 'cnt = 1' },
          { code: '    if (mine > total - mine) break;', meaning: '`total - mine` is what remains for the other pile. As soon as your pile is strictly larger, `break` stops the loop!', state: '4 > (6 - 4 = 2) -> TRUE! Stops with 1 coin' },
          { code: '}', meaning: 'Loop ends.' },
        ],
        commonMistake: 'Using `>=` instead of `>` when the problem asks for STRICTLY greater, or forgetting to test if a small counterexample breaks greedy.',
        keyTakeaway: 'Always try to invent ONE tiny counterexample (`{1, 3, 4}`) before trusting a greedy rule.',
      },
      {
        id: 'mm-6-2',
        title: 'Two Pointers = Monotonic Squeeze',
        plainEnglishWhy: 'Checking every pair `(i, j)` in a list takes `N^2` (`10^10` for `N=10^5` -> TLE!). Two pointers on a sorted array find a pair summing to `target` in ONE linear pass!',
        analogy: 'Start `L` at the smallest number and `R` at the largest. If `a[L] + a[R]` is too big, move `R` left to shrink the sum; if too small, move `L` right to grow it!',
        summary: 'After sorting (`O(N log N)`), `L` only moves right and `R` only moves left, so the `while (l < r)` loop runs at most `N` steps (`O(N)`).',
        codeSnippet: `int l = 0, r = n - 1;
while (l < r) {
    long long s = a[l] + a[r];
    if (s == target) { found = true; break; }
    if (s < target) l++;
    else r--;
}`,
        codeLines: [
          { code: 'int l = 0, r = n - 1;', meaning: '`l` starts at the leftmost (smallest) index, `r` at the rightmost (largest) index.', state: 'Suppose a = [1, 3, 5, 8], target = 8 -> l=0 (1), r=3 (8)' },
          { code: 'while (l < r) {', meaning: 'Strictly `l < r` guarantees we never pair an element with itself!', state: '0 < 3 -> enter' },
          { code: '    long long s = a[l] + a[r];', meaning: 'Computes current pair sum in `long long` to prevent overflow.', state: 's = 1 + 8 = 9' },
          { code: '    if (s == target) { found = true; break; }', meaning: 'Exact match! Mark found and exit immediately.', state: '9 != 8' },
          { code: '    if (s < target) l++;', meaning: 'Sum is too small -> moving `l` right increases the sum.', state: 'Skipped (9 > 8)' },
          { code: '    else r--;', meaning: 'Sum is too big -> moving `r` left decreases the sum!', state: 'r moves to 2 (a[2]=5). Next round: 1 + 5 = 6 < 8 -> l++, then 3 + 5 = 8 MATCH!' },
          { code: '}', meaning: 'If `l` meets `r` without matching, no valid pair exists.' },
        ],
        commonMistake: 'Writing `while (l <= r)`—when `l == r`, it falsely pairs `a[l]` with itself (`4 + 4 == 8`)!',
        keyTakeaway: 'Always write `while (l < r)` when the two chosen indices must be distinct.',
      },
    ],
    microChecks: [
      {
        id: 'mc-6-1',
        kind: 'predict',
        prompt: 'On sorted `[1, 3, 5, 8, 12]` with `target = 13`, what does `L=0, R=4` (`1 + 12`) do?',
        code: `// a = [1, 3, 5, 8, 12], target = 13`,
        hint: 'Add `a[0]` (`1`) and `a[4]` (`12`) together and compare to `target = 13`.',
        options: ['Matches immediately (1 + 12 == 13)', 'Moves L to 1', 'Moves R to 3'],
        correctIndex: 0,
        explanation: '`1 + 12 == 13` immediately hits the target!',
      },
      {
        id: 'mc-6-2',
        kind: 'spot-bug',
        prompt: 'Why does `while (l <= r)` break Two-Sum on `[4, 9]` with `target = 8`?',
        code: `while (l <= r) {
    if (a[l] + a[r] == 8) return true;
}`,
        hint: 'What happens when `r` moves left onto index `0`, so BOTH `l` and `r` point to `a[0] = 4`?',
        options: [
          'When `l == r == 0`, it pairs `a[0]` with ITSELF (`4 + 4 == 8`) instead of two distinct elements!',
          'Because 8 is even',
          'Missing `sort`',
          'Overflow',
        ],
        correctIndex: 0,
        explanation: 'Distinct elements require strictly `l < r`.',
      },
      {
        id: 'mc-6-3',
        kind: 'mini-code',
        prompt: 'Given `n` coin values and `target`, print the MINIMUM number of coins needed to reach sum >= `target` (or `-1` if impossible).',
        code: `// Input: 4 10 \\n 2 6 1 5  -> Output: 2 (6+5 >= 10)`,
        hint: 'Use `sort(a.rbegin(), a.rend());`, then loop over `a`, adding `sum += x; cnt++;`, and if `sum >= target` print `cnt` and `return 0;`. After the loop print `-1`.',
        explanation: 'Sort descending (`sort(a.rbegin(), a.rend())`) and accumulate until `sum >= target`.',
        starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; long long target;
    cin >> n >> target;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    // Sort descending and greedily pick coins
    
    return 0;
}`,
        testCases: [
          { id: 't1', name: 'Sample', input: '4 10\n2 6 1 5\n', expectedOutput: '2' },
          { id: 't2', name: 'Impossible', input: '3 20\n1 2 3\n', expectedOutput: '-1' },
        ],
      },
    ],
    labs: [
      {
        id: 'lab-m6-twins',
        moduleId: 'm6-greedy-twopointers',
        title: 'Minimum Coins to Beat the Rest (Twins)',
        cfRating: 900,
        tags: ['greedy', 'sorting'],
        playlistRef: 'L139 + CF 160A',
        statement:
          'You have `n` coins with values `a[0..n-1]`. Find the **minimum number of coins** you must take so that the sum of your coins is **strictly greater** than the sum of the remaining coins.',
        inputFormat: 'Line 1: `n` (`1 <= n <= 10^5`). Line 2: `n` integers (`1 <= a[i] <= 10^9`).',
        outputFormat: 'Single integer: minimum coins needed.',
        constraintsText: '1 <= n <= 10^5, 1 <= a[i] <= 10^9',
        examples: [{ input: '3\n2 1 2', output: '2', note: 'Take 2 + 2 = 4 > remaining 1.' }],
        stage1Constraints: {
          question: 'With `n <= 10^5`, what complexity does sorting + greedy take?',
          options: ['O(n log n)', 'O(n^2)', 'O(2^n)'],
          correctIndex: 0,
          explanation: '`sort` takes `O(n log n)` and the single pass takes `O(n)`.',
          targetComplexity: 'O(n log n)',
          dataTypeTip: 'Sum of `10^5` coins up to `10^9` needs `long long`!',
        },
        stage2DryRun: {
          prompt: 'Check `[3, 3]` (equal coins!).',
          initialArray: [3, 3],
          targetLabel: 'Total = 6',
          stepQuestions: [
            {
              prompt: 'After taking one `3`, your sum is `3` and remaining is `3`. Can we stop?',
              options: ['No! Must be STRICTLY greater (`3 > 3` is false), so take both (2 coins)', 'Yes, 1 coin'],
              correctIndex: 0,
              explanation: 'Strict inequality `mine > total - mine` (or `2 * mine > total`) requires 2 coins here!',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-twins',
            prompt: 'Why is picking largest coins first provably optimal?',
            options: [
              'Swapping any smaller picked coin with a larger unpicked coin strictly increases your sum without adding more coins',
              'Because largest is always at index 0',
            ],
            correctIndex: 0,
            hint: 'That is the classic Greedy Exchange Argument!',
            takeaway: 'Sort descending, track `mine += a[i]`, stop as soon as `mine > total - mine`.',
          },
        ],
        starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    long long total = 0;
    for (auto& x : a) {
        cin >> x;
        total += x;
    }
    // Sort descending and greedily pick coins until mine > total - mine
    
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
    for (auto& x : a) {
        cin >> x;
        total += x;
    }
    sort(a.rbegin(), a.rend());
    long long mine = 0;
    for (int i = 0; i < n; i++) {
        mine += a[i];
        if (mine > total - mine) {
            cout << i + 1 << "\\n";
            return 0;
        }
    }
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Sample 2 1 2', input: '3\n2 1 2\n', expectedOutput: '2' },
          { id: 'tc2', name: 'Equal 3 3', input: '2\n3 3\n', expectedOutput: '2' },
          { id: 'tc3', name: 'Single coin', input: '1\n100\n', expectedOutput: '1' },
          { id: 'tc4', name: 'One big coin', input: '4\n1 1 1 10\n', expectedOutput: '1', hidden: true },
        ],
      },
      {
        id: 'lab-m6-two-pointers-sum',
        moduleId: 'm6-greedy-twopointers',
        title: 'Pair Sum With Two Pointers (Cold-Solve)',
        cfRating: 1000,
        tags: ['two-pointers', 'sorting'],
        playlistRef: 'CF Two Pointers Pattern',
        statement:
          'Given `n` integers (not necessarily sorted) and a target `x`, print `YES` if there exist two **distinct** indices `i != j` such that `a[i] + a[j] == x`, otherwise print `NO`.',
        inputFormat: 'Line 1: `n x` (`1 <= n <= 2×10^5`, `-10^9 <= x <= 10^9`). Line 2: `n` integers (`|a[i]| <= 10^9`).',
        outputFormat: '`YES` or `NO`.',
        constraintsText: '1 <= n <= 2×10^5, |a[i]|, |x| <= 10^9',
        examples: [{ input: '4 8\n2 7 5 1', output: 'YES', note: '7 + 1 = 8.' }],
        stage1Constraints: {
          question: 'With `n = 2×10^5`, what avoids `O(n^2)` TLE and `unordered_map` hash hacks?',
          options: ['Sort + Two Pointers in O(n log n)', 'Nested loops O(n^2)', 'Recursion O(2^n)'],
          correctIndex: 0,
          explanation: 'Sorting takes `O(n log n)` and Two Pointers finds the pair in `O(n)`.',
          targetComplexity: 'O(n log n)',
          dataTypeTip: 'Store `a[i]` and `sum = a[l] + a[r]` in `long long` (`10^9 + 10^9 = 2×10^9` is close to `int` max!).',
        },
        stage2DryRun: {
          prompt: 'Check `n = 1` or `[4]` with `x = 8`.',
          initialArray: [1, 2, 5, 7],
          targetLabel: 'Sorted [1, 2, 5, 7], target 8',
          stepQuestions: [
            {
              prompt: 'With `l = 0, r = 3`, `1 + 7 == 8`. What if `a = [4], x = 8`?',
              options: ['`while (l < r)` skips immediately and prints NO', 'Prints YES'],
              correctIndex: 0,
              explanation: 'For `n = 1`, `l = 0` and `r = 0`, so `l < r` is false and it safely prints `NO`.',
            },
          ],
        },
        stage3Observations: [
          {
            id: 'obs-tp',
            prompt: 'When `a[l] + a[r] < x`, why move `l++` instead of `r--`?',
            options: ['We need a LARGER sum, and since array is sorted, moving `l` right increases the sum', 'Moving `r--` increases the sum'],
            correctIndex: 0,
            hint: 'Left side has smaller values, right side has larger values.',
            takeaway: 'Sort `a`, start `l = 0, r = n - 1`, loop `while (l < r)`.',
          },
        ],
        starterCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long x;
    cin >> n >> x;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    // Sort and run two pointers
    
    return 0;
}`,
        cpTemplateCode: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long x;
    cin >> n >> x;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    sort(a.begin(), a.end());
    int l = 0, r = n - 1;
    while (l < r) {
        long long s = a[l] + a[r];
        if (s == x) {
            cout << "YES\\n";
            return 0;
        }
        if (s < x) l++;
        else r--;
    }
    cout << "NO\\n";
    return 0;
}`,
        testCases: [
          { id: 'tc1', name: 'Sample', input: '4 8\n2 7 5 1\n', expectedOutput: 'YES' },
          { id: 'tc2', name: 'Self-pair trap', input: '2 8\n4 9\n', expectedOutput: 'NO' },
          { id: 'tc3', name: 'Duplicate 4+4', input: '3 8\n4 9 4\n', expectedOutput: 'YES', hidden: true },
          { id: 'tc4', name: 'Negatives', input: '4 -5\n-10 3 5 1\n', expectedOutput: 'YES', hidden: true },
        ],
      },
    ],
    coldSolveProblemId: 'lab-m6-two-pointers-sum',
  },
];
