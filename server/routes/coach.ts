import { Router } from 'express';
import { readProgress } from './progress.js';

export const coachRouter = Router();

interface CoachRequest {
  problemTitle?: string;
  constraints?: string;
  userCode?: string;
  verdict?: string;
  failingInput?: string;
  userOutput?: string;
  expectedOutput?: string;
  userQuestion?: string;
  geminiApiKey?: string;
}

function runDeterministicSocraticCheck(body: CoachRequest): string[] {
  const nudges: string[] = [];
  const code = body.userCode || '';
  const constraints = body.constraints || '';

  if ((/10\^9|1e9|10\^18|1e18|1000000000/i.test(constraints)) && !/\blong\s+long\b|\bll\b/.test(code)) {
    nudges.push(
      'Overflow check: Look at the problem constraints—can intermediate sums or products exceed 2×10⁹? What happens if you replace `int` with `long long`?'
    );
  }

  if (/\bfor\s*\([^;]*;\s*\w+\s*<=\s*\w+\.size\(\)/.test(code) || /\bfor\s*\([^;]*;\s*\w+\s*<=\s*n\b/.test(code)) {
    nudges.push(
      'Index bounds check: Notice your loop uses `<=`. In 0-indexed C++ arrays/vectors (`0` to `n-1`), accessing `a[n]` reads garbage memory!'
    );
  }

  if (/\/\s*2\b|\/\s*\w+/.test(code) && body.verdict === 'WA') {
    nudges.push(
      'Integer division check: In C++, `5 / 2` evaluates to `2` (truncates toward zero). If you needed ceiling division `(a + b - 1) / b` or floating point, check your formula.'
    );
  }

  if (/\bint\s+\w+\s*;/.test(code) && !/cin\s*>>/.test(code.split(';')[0])) {
    nudges.push(
      'Uninitialized variable check: Local variables like `int sum;` start with random garbage in C++ unless you write `int sum = 0;`.'
    );
  }

  if (body.verdict === 'TLE') {
    if ((/10\^5|1e5|2\s*\*\s*10\^5/i.test(constraints)) && (code.match(/\bfor\s*\(/g)?.length ?? 0) >= 2) {
      nudges.push(
        'Complexity check: With `N ~ 10⁵`, an `O(N²)` nested loop does `10¹⁰` operations (~100 seconds). Can you precompute with sorting, a frequency map, prefix sums, or two pointers to reach `O(N log N)` or `O(N)`?'
      );
    } else if (!/sync_with_stdio/.test(code) && /10\^5|1e5/i.test(constraints)) {
      nudges.push(
        'I/O speed check: For large input (`N >= 10⁵`), add `ios::sync_with_stdio(false); cin.tie(nullptr);` and use `\'\\n\'` instead of `endl`.'
      );
    }
  }

  if (body.verdict === 'WA' && body.failingInput) {
    nudges.push(
      `Trace your variables by hand on the failing input:\n\`${body.failingInput.trim()}\`\nYour code printed \`${(body.userOutput || '').trim()}\`, while expected is \`${(body.expectedOutput || '').trim()}\`. At which exact line did your mental trace diverge from what the code actually did?`
    );
  }

  if (nudges.length === 0) {
    nudges.push(
      'Walk through a tiny edge case on paper first (`n = 1`, all elements equal, or minimum/maximum bounds). Does your invariant still hold at step 1 and at the final step?'
    );
  }

  return nudges;
}

coachRouter.post('/', async (req, res) => {
  const body = req.body as CoachRequest;
  const saved = await readProgress();
  const apiKey = body.geminiApiKey?.trim() || saved.settings.geminiApiKey?.trim() || process.env.GEMINI_API_KEY?.trim();

  const offlineNudges = runDeterministicSocraticCheck(body);

  if (!apiKey) {
    res.json({
      mode: 'offline',
      reply: offlineNudges.join('\n\n'),
      nudges: offlineNudges,
    });
    return;
  }

  try {
    const prompt = [
      'You are a Socratic Competitive Programming C++ Coach for a beginner.',
      'STRICT RULES: Never give the full C++ solution or paste working answer code. Only ask 1-2 short, crisp guiding questions, point out a conceptual bug or counterexample in their logic, or clarify a C++ trap.',
      `Problem: ${body.problemTitle || 'Unknown'}`,
      `Constraints: ${body.constraints || 'Unknown'}`,
      `Current Verdict: ${body.verdict || 'Not run yet'}`,
      body.failingInput ? `Failing Input: ${body.failingInput}` : '',
      body.userOutput !== undefined ? `User Output: ${body.userOutput}` : '',
      body.expectedOutput !== undefined ? `Expected Output: ${body.expectedOutput}` : '',
      body.userQuestion ? `Student Question: ${body.userQuestion}` : '',
      `Student C++ Code:\n\`\`\`cpp\n${body.userCode || ''}\n\`\`\``,
    ]
      .filter(Boolean)
      .join('\n');

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 350 },
        }),
      }
    );

    if (!response.ok) {
      res.json({
        mode: 'offline-fallback',
        reply: `(Gemini API unavailable: HTTP ${response.status} — showing offline Socratic analysis)\n\n${offlineNudges.join('\n\n')}`,
        nudges: offlineNudges,
      });
      return;
    }

    const data = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    res.json({
      mode: 'gemini',
      reply: text || offlineNudges.join('\n\n'),
      nudges: offlineNudges,
    });
  } catch {
    res.json({
      mode: 'offline-fallback',
      reply: offlineNudges.join('\n\n'),
      nudges: offlineNudges,
    });
  }
});
