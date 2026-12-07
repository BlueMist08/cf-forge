import { Router } from 'express';
import { execFile, spawn } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { translateCompilerErrors, FriendlyTip } from '../utils/errorTranslator.js';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SANDBOX_ROOT = path.resolve(__dirname, '../sandbox');

export const judgeRouter = Router();

interface TestCaseInput {
  id?: string;
  name?: string;
  input: string;
  expectedOutput: string;
  hidden?: boolean;
}

interface JudgeCaseResult {
  id: string;
  name: string;
  verdict: 'AC' | 'WA' | 'TLE' | 'RE';
  timeMs: number;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  stderr: string;
  hidden?: boolean;
}

function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/\s+$/g, ''))
    .join('\n')
    .trimEnd();
}

async function resolveGpp(): Promise<string> {
  try {
    await execFileAsync('g++', ['--version'], { timeout: 3000 });
    return 'g++';
  } catch {
    return 'C:\\mingw64\\bin\\g++.exe';
  }
}

async function killProcessTree(pid: number | undefined): Promise<void> {
  if (!pid) return;
  if (process.platform === 'win32') {
    await new Promise<void>((resolve) => {
      execFile('taskkill', ['/pid', String(pid), '/T', '/F'], { timeout: 1500 }, () => resolve());
    });
  } else {
    try {
      process.kill(-pid, 'SIGKILL');
    } catch {
      try {
        process.kill(pid, 'SIGKILL');
      } catch {
        // already exited
      }
    }
  }
}

async function runBinaryWithTimeout(
  exePath: string,
  input: string,
  timeLimitMs: number
): Promise<{ stdout: string; stderr: string; exitCode: number | null; timedOut: boolean; timeMs: number }> {
  const MAX_BYTES = 512 * 1024;
  return new Promise((resolve) => {
    const start = performance.now();
    const child = spawn(exePath, [], {
      cwd: path.dirname(exePath),
      windowsHide: true,
    });

    let stdout = '';
    let stderr = '';
    let timedOut = false;
    let settled = false;

    const finish = (exitCode: number | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      const timeMs = Math.round(performance.now() - start);
      resolve({ stdout, stderr, exitCode, timedOut, timeMs });
    };

    const timer = setTimeout(() => {
      timedOut = true;
      try {
        child.kill('SIGKILL');
      } catch {
        // ignore
      }
      killProcessTree(child.pid).finally(() => {
        finish(-1);
      });
    }, timeLimitMs);

    child.stdout.on('data', (chunk: Buffer) => {
      if (stdout.length < MAX_BYTES) {
        stdout += chunk.toString('utf8').slice(0, MAX_BYTES - stdout.length);
      }
    });

    child.stderr.on('data', (chunk: Buffer) => {
      if (stderr.length < MAX_BYTES) {
        stderr += chunk.toString('utf8').slice(0, MAX_BYTES - stderr.length);
      }
    });

    child.on('error', (err) => {
      stderr += err.message;
      finish(1);
    });

    child.on('close', (code) => {
      finish(code);
    });

    try {
      child.stdin.write(input ?? '');
      child.stdin.end();
    } catch {
      // process may have exited immediately
    }
  });
}

async function cleanupDir(dir: string): Promise<void> {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      await fs.rm(dir, { recursive: true, force: true });
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 80));
    }
  }
}

judgeRouter.post('/', async (req, res) => {
  const { code, testCases, timeLimitMs = 2000, customInput } = req.body as {
    code?: string;
    testCases?: TestCaseInput[];
    timeLimitMs?: number;
    customInput?: string;
  };

  if (typeof code !== 'string' || !code.trim()) {
    res.status(400).json({ error: 'C++ source code is required.' });
    return;
  }

  const clampedLimit = Math.min(Math.max(Number(timeLimitMs) || 2000, 200), 5000);
  const runId = crypto.randomUUID();
  const runDir = path.join(SANDBOX_ROOT, runId);
  const cppPath = path.join(runDir, 'main.cpp');
  const exePath = path.join(runDir, process.platform === 'win32' ? 'main.exe' : 'main');

  try {
    await fs.mkdir(runDir, { recursive: true });
    await fs.writeFile(cppPath, code, 'utf8');

    const gpp = await resolveGpp();
    let compileWarnings = '';
    try {
      const { stderr } = await execFileAsync(
        gpp,
        ['-std=c++20', '-O2', '-Wall', '-Wextra', '-o', exePath, cppPath],
        { timeout: 15000, maxBuffer: 1024 * 1024 }
      );
      compileWarnings = stderr || '';
    } catch (err: unknown) {
      const compileErr = err as { stderr?: string; message?: string };
      const rawError = compileErr.stderr || compileErr.message || 'Compilation failed';
      const friendlyTips: FriendlyTip[] = translateCompilerErrors(rawError);
      res.json({
        verdict: 'CE',
        rawError,
        friendlyTips,
        passedCount: 0,
        totalCount: testCases?.length ?? 0,
        maxTimeMs: 0,
        results: [],
      });
      return;
    }

    // Custom input run mode
    if (typeof customInput === 'string') {
      const run = await runBinaryWithTimeout(exePath, customInput, clampedLimit);
      const verdict = run.timedOut ? 'TLE' : run.exitCode !== 0 ? 'RE' : 'OK';
      res.json({
        verdict,
        compileWarnings,
        customResult: {
          verdict,
          stdout: run.stdout,
          stderr: run.stderr,
          timeMs: run.timeMs,
          exitCode: run.exitCode,
        },
      });
      return;
    }

    const cases = Array.isArray(testCases) ? testCases : [];
    const results: JudgeCaseResult[] = [];
    let passedCount = 0;
    let maxTimeMs = 0;
    let overallVerdict: 'AC' | 'WA' | 'TLE' | 'RE' = 'AC';

    for (let i = 0; i < cases.length; i++) {
      const tc = cases[i];
      const run = await runBinaryWithTimeout(exePath, tc.input, clampedLimit);
      maxTimeMs = Math.max(maxTimeMs, run.timeMs);

      let caseVerdict: 'AC' | 'WA' | 'TLE' | 'RE' = 'AC';
      if (run.timedOut) {
        caseVerdict = 'TLE';
      } else if (run.exitCode !== 0) {
        caseVerdict = 'RE';
      } else if (normalizeOutput(run.stdout) !== normalizeOutput(tc.expectedOutput)) {
        caseVerdict = 'WA';
      } else {
        passedCount++;
      }

      if (overallVerdict === 'AC' && caseVerdict !== 'AC') {
        overallVerdict = caseVerdict;
      }

      results.push({
        id: tc.id || `tc-${i + 1}`,
        name: tc.name || `Test ${i + 1}`,
        verdict: caseVerdict,
        timeMs: run.timeMs,
        input: tc.hidden ? '[Hidden edge-case test]' : tc.input,
        expectedOutput: tc.hidden && caseVerdict === 'AC' ? '[Hidden]' : tc.expectedOutput,
        actualOutput: tc.hidden && caseVerdict === 'AC' ? '[Hidden]' : run.stdout,
        stderr: run.stderr,
        hidden: tc.hidden,
      });
    }

    res.json({
      verdict: overallVerdict,
      compileWarnings,
      passedCount,
      totalCount: cases.length,
      maxTimeMs,
      results,
    });
  } finally {
    await cleanupDir(runDir);
  }
});
