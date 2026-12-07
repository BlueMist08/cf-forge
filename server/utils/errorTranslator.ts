export interface FriendlyTip {
  line?: number;
  title: string;
  explanation: string;
}

export function translateCompilerErrors(rawError: string): FriendlyTip[] {
  const tips: FriendlyTip[] = [];
  const seen = new Set<string>();
  const lines = rawError.split(/\r?\n/);

  const addTip = (key: string, tip: FriendlyTip) => {
    if (!seen.has(key)) {
      seen.add(key);
      tips.push(tip);
    }
  };

  for (const line of lines) {
    const lineMatch = line.match(/main\.cpp:(\d+):(\d+):\s*(error|warning):\s*(.+)/);
    const lineNum = lineMatch ? Number(lineMatch[1]) : undefined;
    const msg = lineMatch ? lineMatch[4] : line;

    if (/expected .*';'/.test(msg)) {
      addTip(`semi-${lineNum}`, {
        line: lineNum,
        title: 'Missing semicolon (;)',
        explanation:
          'Every C++ statement needs a `;` at the end. Check this line or the very end of the line right above it.',
      });
    } else if (/was not declared in this scope/.test(msg)) {
      const sym = msg.match(/'([^']+)'/)?.[1] ?? 'symbol';
      const headerHint = ['vector', 'sort', 'string', 'map', 'set', 'queue', 'stack', 'pair', 'max', 'min', 'gcd'].some((h) =>
        sym.includes(h)
      )
        ? ` If \`${sym}\` is from the C++ standard library, make sure you included the right header (e.g. \`<vector>\`, \`<algorithm>\`, \`<string>\`, or \`<bits/stdc++.h>\`) and wrote \`using namespace std;\`.`
        : ' Check for a typo in the variable/function name or declare it before using it.';
      addTip(`undeclared-${sym}-${lineNum}`, {
        line: lineNum,
        title: `Unknown name: \`${sym}\``,
        explanation: `C++ cannot find \`${sym}\` here.${headerHint}`,
      });
    } else if (/no match for 'operator>>'/.test(msg) || /no match for 'operator<<'/.test(msg)) {
      addTip(`stream-${lineNum}`, {
        line: lineNum,
        title: 'Wrong `cin` / `cout` arrow or unprintable type',
        explanation:
          'Remember: `cin >> x` reads IN (arrows point to the variable), and `cout << x` prints OUT (arrows point to `cout`). Also, you cannot `cout << vec` directly on a `vector`—print elements in a loop!',
      });
    } else if (/suggest parentheses around assignment used as truth value/.test(msg)) {
      addTip(`assign-if-${lineNum}`, {
        line: lineNum,
        title: 'Used `=` instead of `==` in condition',
        explanation:
          'Inside `if (...)` or `while (...)`, `=` assigns a value while `==` compares two values. You almost certainly want `==` here.',
      });
    } else if (/control reaches end of non-void function/.test(msg) || /no return statement/.test(msg)) {
      addTip(`return-${lineNum}`, {
        line: lineNum,
        title: 'Missing `return` statement',
        explanation:
          'A function whose return type is not `void` (like `int` or `bool`) must return a value on every branch.',
      });
    } else if (/expected '\}' at end of input/.test(msg) || /expected '\)'/.test(msg)) {
      addTip(`brace-${lineNum}`, {
        line: lineNum,
        title: 'Unmatched bracket or brace',
        explanation:
          'You opened a `{` or `(` that was never closed. Match your indentation from top to bottom to find the missing closing brace.',
      });
    } else if (/invalid types .* for array subscript/.test(msg)) {
      addTip(`subscript-${lineNum}`, {
        line: lineNum,
        title: 'Cannot index `[...]` on this variable',
        explanation:
          'Only arrays, `vector`, `string`, or `map` can use `[i]`. Check if the variable was declared as a plain `int` or `long long` by mistake.',
      });
    } else if (/overflow in conversion/.test(msg) || /integer constant is too large/.test(msg)) {
      addTip(`overflow-${lineNum}`, {
        line: lineNum,
        title: 'Number too big for `int`',
        explanation:
          '`int` only holds up to ~2×10^9. Use `long long` (and `1LL` for literals) for larger numbers.',
      });
    }
  }

  if (tips.length === 0 && rawError.trim()) {
    tips.push({
      title: 'Compiler Syntax/Type Error',
      explanation:
        'Read the first error line in the raw compiler output carefully—fixing the very first error often clears several follow-on messages below it.',
    });
  }

  return tips;
}
