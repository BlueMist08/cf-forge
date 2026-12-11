import { Router } from 'express';

export const codeforcesRouter = Router();

interface CacheEntry {
  fetchedAt: number;
  solvedIds: string[];
  handle: string;
}

const handleCache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 5 * 60 * 1000;

codeforcesRouter.get('/user/:handle', async (req, res) => {
  const handle = req.params.handle.trim();
  if (!handle) {
    res.status(400).json({ ok: false, error: 'Handle is required' });
    return;
  }

  const cached = handleCache.get(handle.toLowerCase());
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    res.json({ ok: true, cached: true, handle: cached.handle, solvedIds: cached.solvedIds });
    return;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    const url = `https://codeforces.com/api/user.status?handle=${encodeURIComponent(handle)}&from=1&count=10000`;
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);

    if (!response.ok) {
      res.json({
        ok: false,
        offline: false,
        error: `Codeforces API returned HTTP ${response.status}`,
        solvedIds: [],
      });
      return;
    }

    const payload = (await response.json()) as {
      status: string;
      comment?: string;
      result?: Array<{
        verdict?: string;
        problem?: { contestId?: number; index?: string };
      }>;
    };

    if (payload.status !== 'OK' || !Array.isArray(payload.result)) {
      res.json({
        ok: false,
        offline: false,
        error: payload.comment || 'Handle not found on Codeforces',
        solvedIds: [],
      });
      return;
    }

    const solvedSet = new Set<string>();
    for (const sub of payload.result) {
      if (sub.verdict === 'OK' && sub.problem?.contestId && sub.problem?.index) {
        solvedSet.add(`${sub.problem.contestId}${sub.problem.index}`);
      }
    }

    const solvedIds = Array.from(solvedSet);
    handleCache.set(handle.toLowerCase(), {
      fetchedAt: Date.now(),
      solvedIds,
      handle,
    });

    res.json({ ok: true, cached: false, handle, solvedIds });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Network error';
    res.json({
      ok: false,
      offline: true,
      error: `Offline or unreachable (${message}). Built-in labs work 100% offline!`,
      solvedIds: [],
    });
  }
});
