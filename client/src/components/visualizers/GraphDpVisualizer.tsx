import React, { useState } from 'react';
import { RotateCcw, StepForward } from 'lucide-react';

interface Props {
  preset: string;
}

export const GraphDpVisualizer: React.FC<Props> = ({ preset }) => {
  // DP coins state: coins = [1, 3, 4], S = 6
  const [dpStep, setDpStep] = useState(0);
  const dpSnapshots = [
    { x: 0, dp: [0, 99, 99, 99, 99, 99, 99], note: 'Base case: dp[0] = 0 coins needed for sum 0.' },
    { x: 1, dp: [0, 1, 99, 99, 99, 99, 99], note: 'dp[1] = dp[1-1] + 1 = 1' },
    { x: 2, dp: [0, 1, 2, 99, 99, 99, 99], note: 'dp[2] = dp[2-1] + 1 = 2' },
    { x: 3, dp: [0, 1, 2, 1, 99, 99, 99], note: 'dp[3] = min(dp[2]+1, dp[0]+1) = 1 (using coin 3!)' },
    { x: 4, dp: [0, 1, 2, 1, 1, 99, 99], note: 'dp[4] = min(dp[3]+1, dp[1]+1, dp[0]+1) = 1 (coin 4!)' },
    { x: 5, dp: [0, 1, 2, 1, 1, 2, 99], note: 'dp[5] = min(dp[4]+1, dp[2]+1, dp[1]+1) = 2' },
    { x: 6, dp: [0, 1, 2, 1, 1, 2, 2], note: 'dp[6] = min(dp[5]+1=3, dp[3]+1=2, dp[2]+1=3) = 2 (3+3 beats greedy 4+1+1!)' },
  ];

  // BFS graph state: 1-2, 1-3, 2-4, 3-4, 4-5
  const [bfsStep, setBfsStep] = useState(0);
  const bfsFrames = [
    { active: 1, dist: [0, -1, -1, -1, -1], queue: [1], note: 'Start: dist[1] = 0, push 1 into queue.' },
    { active: 1, dist: [0, 1, 1, -1, -1], queue: [2, 3], note: 'Pop 1 -> discover neighbors 2 & 3 at dist = 1.' },
    { active: 2, dist: [0, 1, 1, 2, -1], queue: [3, 4], note: 'Pop 2 -> discover neighbor 4 at dist = 2.' },
    { active: 3, dist: [0, 1, 1, 2, -1], queue: [4], note: 'Pop 3 -> neighbor 4 already has dist != -1, skip!' },
    { active: 4, dist: [0, 1, 1, 2, 3], queue: [5], note: 'Pop 4 -> discover node 5 at shortest distance 3!' },
  ];

  if (preset === 'dp-coins') {
    const snap = dpSnapshots[dpStep];
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono text-slate-300">coins = {'{1, 3, 4}'}, target S = 6</span>
          <div className="flex gap-2">
            <button
              onClick={() => setDpStep((s) => Math.min(dpSnapshots.length - 1, s + 1))}
              disabled={dpStep >= dpSnapshots.length - 1}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-cyan-500 text-slate-950 font-semibold disabled:opacity-40"
            >
              <StepForward className="w-3.5 h-3.5" /> Compute dp[{Math.min(6, dpStep + 1)}]
            </button>
            <button onClick={() => setDpStep(0)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-800 text-slate-300">
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 font-mono text-xs">
          {snap.dp.map((val, idx) => (
            <div
              key={idx}
              className={`p-2.5 rounded-lg border text-center ${
                idx === snap.x
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                  : val < 99
                  ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300'
                  : 'bg-slate-950 border-slate-800 text-slate-600'
              }`}
            >
              <div className="text-[10px] text-slate-500">dp[{idx}]</div>
              <div className="text-base">{val === 99 ? 'INF' : val}</div>
            </div>
          ))}
        </div>

        <div className="p-2.5 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-200">{snap.note}</div>
      </div>
    );
  }

  // BFS / Tree DFS SVG
  const frame = bfsFrames[bfsStep];
  const coords: Record<number, [number, number]> = {
    1: [55, 70],
    2: [165, 30],
    3: [165, 110],
    4: [285, 70],
    5: [395, 70],
  };
  const edges: Array<[number, number]> = [
    [1, 2],
    [1, 3],
    [2, 4],
    [3, 4],
    [4, 5],
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-mono text-slate-300">Queue: [{frame.queue.join(', ')}]</span>
        <div className="flex gap-2">
          <button
            onClick={() => setBfsStep((s) => Math.min(bfsFrames.length - 1, s + 1))}
            disabled={bfsStep >= bfsFrames.length - 1}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-cyan-500 text-slate-950 font-semibold disabled:opacity-40"
          >
            <StepForward className="w-3.5 h-3.5" /> Step BFS ({bfsStep + 1}/{bfsFrames.length})
          </button>
          <button onClick={() => setBfsStep(0)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-800 text-slate-300">
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 overflow-x-auto">
        <svg viewBox="0 0 450 140" className="w-full max-w-md h-36 mx-auto">
          {edges.map(([u, v]) => (
            <line
              key={`${u}-${v}`}
              x1={coords[u][0]}
              y1={coords[u][1]}
              x2={coords[v][0]}
              y2={coords[v][1]}
              stroke="#334155"
              strokeWidth="2.5"
            />
          ))}
          {[1, 2, 3, 4, 5].map((u) => {
            const d = frame.dist[u - 1];
            const isActive = frame.active === u;
            return (
              <g key={u}>
                <circle
                  cx={coords[u][0]}
                  cy={coords[u][1]}
                  r="20"
                  fill={isActive ? '#0891b2' : d >= 0 ? '#065f46' : '#0f172a'}
                  stroke={isActive ? '#67e8f9' : d >= 0 ? '#34d399' : '#475569'}
                  strokeWidth="2.5"
                />
                <text x={coords[u][0]} y={coords[u][1] + 4} textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="bold">
                  {u}
                </text>
                <text x={coords[u][0]} y={coords[u][1] + 32} textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                  d={d === -1 ? '∞' : d}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="text-xs font-mono text-cyan-200 bg-slate-950 border border-slate-800 rounded p-2.5">{frame.note}</div>
    </div>
  );
};
