import { TestCase, UserProgress } from './data/types';

export interface FriendlyTip {
  line?: number;
  title: string;
  explanation: string;
}

export interface JudgeCaseResult {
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

export interface JudgeResponse {
  verdict: 'AC' | 'WA' | 'TLE' | 'RE' | 'CE' | 'OK';
  rawError?: string;
  friendlyTips?: FriendlyTip[];
  compileWarnings?: string;
  passedCount?: number;
  totalCount?: number;
  maxTimeMs?: number;
  results?: JudgeCaseResult[];
  customResult?: {
    verdict: 'OK' | 'TLE' | 'RE';
    stdout: string;
    stderr: string;
    timeMs: number;
    exitCode: number | null;
  };
}

export interface BackupEntry {
  filename: string;
  createdAt: string;
  sizeBytes: number;
}

export async function fetchProgress(): Promise<UserProgress> {
  const res = await fetch('/api/progress');
  if (!res.ok) throw new Error('Failed to load progress');
  return res.json();
}

export async function saveProgress(progress: UserProgress): Promise<UserProgress> {
  const res = await fetch('/api/progress', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(progress),
  });
  if (!res.ok) throw new Error('Failed to save progress');
  return res.json();
}

export async function resetProgressApi(): Promise<UserProgress> {
  const res = await fetch('/api/progress/reset', { method: 'POST' });
  if (!res.ok) throw new Error('Failed to reset progress');
  return res.json();
}

export async function createServerBackup(): Promise<{ ok: boolean; filename: string; createdAt: string; sizeBytes: number }> {
  const res = await fetch('/api/progress/backup', { method: 'POST' });
  if (!res.ok) throw new Error('Failed to create backup');
  return res.json();
}

export async function listServerBackups(): Promise<BackupEntry[]> {
  const res = await fetch('/api/progress/backups');
  if (!res.ok) throw new Error('Failed to list backups');
  const data = (await res.json()) as { backups: BackupEntry[] };
  return data.backups || [];
}

export async function restoreServerBackup(payload: {
  filename?: string;
  progress?: Partial<UserProgress>;
}): Promise<UserProgress> {
  const res = await fetch('/api/progress/restore', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to restore backup');
  return res.json();
}

export async function runJudge(payload: {
  code: string;
  testCases?: TestCase[];
  timeLimitMs?: number;
  customInput?: string;
}): Promise<JudgeResponse> {
  const res = await fetch('/api/judge', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Judge server error');
  return res.json();
}

export async function syncCodeforcesHandle(handle: string): Promise<{
  ok: boolean;
  offline?: boolean;
  error?: string;
  solvedIds: string[];
}> {
  const res = await fetch(`/api/codeforces/user/${encodeURIComponent(handle)}`);
  return res.json();
}

export async function askSocraticCoach(payload: {
  problemTitle: string;
  constraints: string;
  userCode: string;
  verdict?: string;
  failingInput?: string;
  userOutput?: string;
  expectedOutput?: string;
  userQuestion?: string;
  geminiApiKey?: string;
}): Promise<{ mode: string; reply: string; nudges: string[] }> {
  const res = await fetch('/api/coach', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}
