import express from 'express';
import cors from 'cors';
import { judgeRouter } from './routes/judge.js';
import { progressRouter } from './routes/progress.js';
import { codeforcesRouter } from './routes/codeforces.js';
import { coachRouter } from './routes/coach.js';

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'cp-forge-server', compiler: 'g++ (C++20)' });
});

app.use('/api/judge', judgeRouter);
app.use('/api/progress', progressRouter);
app.use('/api/codeforces', codeforcesRouter);
app.use('/api/coach', coachRouter);

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[CP Forge Server Error]', err);
  res.status(500).json({ error: err instanceof Error ? err.message : 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`[CP Forge Server] running on http://localhost:${PORT}`);
});
