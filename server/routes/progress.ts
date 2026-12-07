import { Router } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR = path.resolve(__dirname, '../data');
export const PROGRESS_FILE = path.join(DATA_DIR, 'user-progress.json');
export const BACKUPS_DIR = path.join(DATA_DIR, 'backups');

export interface ReviewItem {
  problemId: string;
  dueAt: string;
  intervalDays: number;
  reason: string;
}

export interface SolvedLabRecord {
  solvedAt: string;
  usedHints: number;
  skippedToCode: boolean;
  attempts: number;
}

export interface VideoOverride {
  youtubeId: string;
  startSec?: number;
  title?: string;
}

export interface CustomVideoEntry {
  id: string;
  title: string;
  topic: string;
  youtubeId: string;
  startSec?: number;
  duration?: string;
}

export interface ObservationEntry {
  id: string;
  problemRef: string;
  category: string;
  observation: string;
  createdAt: string;
}

export interface UserProgress {
  completedConcepts: string[];
  completedChecks: string[];
  solvedLabs: Record<string, SolvedLabRecord>;
  coldSolved: Record<string, { solvedAt: string; timeSec: number }>;
  patternArenaStats: {
    answered: number;
    correct: number;
    bestStreak: number;
    currentStreak: number;
  };
  reviewQueue: ReviewItem[];
  drafts: Record<string, string>;
  cfHandle: string;
  cfSolvedIds: string[];
  cfManualSolvedIds: string[];
  watchedVideoIds: string[];
  videoOverrides: Record<string, VideoOverride>;
  customVideos: Record<string, CustomVideoEntry[]>;
  crackedLogicIds: string[];
  observationLog: ObservationEntry[];
  settings: {
    geminiApiKey: string;
    cpTemplateUnlocked: boolean;
    preferCpTemplate: boolean;
  };
}

export const DEFAULT_PROGRESS: UserProgress = {
  completedConcepts: [],
  completedChecks: [],
  solvedLabs: {},
  coldSolved: {},
  patternArenaStats: {
    answered: 0,
    correct: 0,
    bestStreak: 0,
    currentStreak: 0,
  },
  reviewQueue: [],
  drafts: {},
  cfHandle: '',
  cfSolvedIds: [],
  cfManualSolvedIds: [],
  watchedVideoIds: [],
  videoOverrides: {},
  customVideos: {},
  crackedLogicIds: [],
  observationLog: [],
  settings: {
    geminiApiKey: '',
    cpTemplateUnlocked: false,
    preferCpTemplate: false,
  },
};

function mergeProgress(parsed: Partial<UserProgress>): UserProgress {
  return {
    ...DEFAULT_PROGRESS,
    ...parsed,
    completedConcepts: Array.isArray(parsed.completedConcepts) ? parsed.completedConcepts : [],
    completedChecks: Array.isArray(parsed.completedChecks) ? parsed.completedChecks : [],
    solvedLabs: parsed.solvedLabs && typeof parsed.solvedLabs === 'object' ? parsed.solvedLabs : {},
    coldSolved: parsed.coldSolved && typeof parsed.coldSolved === 'object' ? parsed.coldSolved : {},
    reviewQueue: Array.isArray(parsed.reviewQueue) ? parsed.reviewQueue : [],
    drafts: parsed.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {},
    cfSolvedIds: Array.isArray(parsed.cfSolvedIds) ? parsed.cfSolvedIds : [],
    cfManualSolvedIds: Array.isArray(parsed.cfManualSolvedIds) ? parsed.cfManualSolvedIds : [],
    watchedVideoIds: Array.isArray(parsed.watchedVideoIds) ? parsed.watchedVideoIds : [],
    videoOverrides:
      parsed.videoOverrides && typeof parsed.videoOverrides === 'object' ? parsed.videoOverrides : {},
    customVideos:
      parsed.customVideos && typeof parsed.customVideos === 'object' ? parsed.customVideos : {},
    crackedLogicIds: Array.isArray(parsed.crackedLogicIds) ? parsed.crackedLogicIds : [],
    observationLog: Array.isArray(parsed.observationLog) ? parsed.observationLog : [],
    patternArenaStats: {
      ...DEFAULT_PROGRESS.patternArenaStats,
      ...(parsed.patternArenaStats ?? {}),
    },
    settings: {
      ...DEFAULT_PROGRESS.settings,
      ...(parsed.settings ?? {}),
    },
  };
}

export async function readProgress(): Promise<UserProgress> {
  try {
    const raw = await fs.readFile(PROGRESS_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return mergeProgress(parsed);
  } catch {
    return structuredClone(DEFAULT_PROGRESS);
  }
}

// Serialize writes so rapid requests never race on Windows / OneDrive file locks
let writeQueue: Promise<void> = Promise.resolve();

export function writeProgress(data: UserProgress): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const serialized = JSON.stringify(data, null, 2);
    const tmpFile = `${PROGRESS_FILE}.${Date.now()}.${Math.random().toString(36).slice(2)}.tmp`;

    try {
      await fs.writeFile(tmpFile, serialized, 'utf8');
      let renamed = false;
      for (let attempt = 0; attempt < 5; attempt++) {
        try {
          await fs.rename(tmpFile, PROGRESS_FILE);
          renamed = true;
          break;
        } catch (err: unknown) {
          const code = (err as { code?: string }).code;
          if (code !== 'EPERM' && code !== 'EBUSY' && code !== 'EACCES') throw err;
          await new Promise((r) => setTimeout(r, 40 * (attempt + 1)));
        }
      }
      if (!renamed) {
        await fs.writeFile(PROGRESS_FILE, serialized, 'utf8');
      }
    } finally {
      await fs.rm(tmpFile, { force: true }).catch(() => {});
    }
  });
  return writeQueue;
}

export const progressRouter = Router();

progressRouter.get('/', async (_req, res, next) => {
  try {
    const data = await readProgress();
    res.json(data);
  } catch (err) {
    next(err);
  }
});

progressRouter.put('/', async (req, res, next) => {
  try {
    const incoming = req.body as Partial<UserProgress>;
    const merged = mergeProgress(incoming);
    await writeProgress(merged);
    res.json(merged);
  } catch (err) {
    next(err);
  }
});

progressRouter.post('/reset', async (_req, res, next) => {
  try {
    const fresh = structuredClone(DEFAULT_PROGRESS);
    await writeProgress(fresh);
    res.json(fresh);
  } catch (err) {
    next(err);
  }
});

progressRouter.post('/backup', async (_req, res, next) => {
  try {
    await fs.mkdir(BACKUPS_DIR, { recursive: true });
    const current = await readProgress();
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `cf-forge-backup-${stamp}.json`;
    const target = path.join(BACKUPS_DIR, filename);
    await fs.writeFile(target, JSON.stringify(current, null, 2), 'utf8');
    const stat = await fs.stat(target);
    res.json({
      ok: true,
      filename,
      createdAt: stat.mtime.toISOString(),
      sizeBytes: stat.size,
    });
  } catch (err) {
    next(err);
  }
});

progressRouter.get('/backups', async (_req, res, next) => {
  try {
    await fs.mkdir(BACKUPS_DIR, { recursive: true });
    const entries = await fs.readdir(BACKUPS_DIR, { withFileTypes: true });
    const list = await Promise.all(
      entries
        .filter((e) => e.isFile() && /^cf-forge-backup-[a-zA-Z0-9._-]+\.json$/.test(e.name))
        .map(async (e) => {
          const stat = await fs.stat(path.join(BACKUPS_DIR, e.name));
          return {
            filename: e.name,
            createdAt: stat.mtime.toISOString(),
            sizeBytes: stat.size,
          };
        })
    );
    list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    res.json({ backups: list });
  } catch (err) {
    next(err);
  }
});

progressRouter.post('/restore', async (req, res, next) => {
  try {
    const { filename, progress } = req.body as {
      filename?: string;
      progress?: Partial<UserProgress>;
    };

    let restored: UserProgress;
    if (typeof filename === 'string' && filename.length > 0) {
      if (!/^cf-forge-backup-[a-zA-Z0-9._-]+\.json$/.test(filename)) {
        res.status(400).json({ error: 'Invalid backup filename.' });
        return;
      }
      const resolved = path.resolve(BACKUPS_DIR, filename);
      if (!resolved.startsWith(BACKUPS_DIR + path.sep)) {
        res.status(400).json({ error: 'Invalid backup path.' });
        return;
      }
      const raw = await fs.readFile(resolved, 'utf8');
      restored = mergeProgress(JSON.parse(raw) as Partial<UserProgress>);
    } else if (progress && typeof progress === 'object') {
      restored = mergeProgress(progress);
    } else {
      res.status(400).json({ error: 'Provide either a backup filename or a progress JSON object.' });
      return;
    }

    await writeProgress(restored);
    res.json(restored);
  } catch (err) {
    next(err);
  }
});
