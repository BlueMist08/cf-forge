import React, { useState } from 'react';
import { RotateCcw, StepForward } from 'lucide-react';

interface TraceFrame {
  label: string;
  stack: string[];
  note: string;
  hit?: boolean;
}

const FRAMES: TraceFrame[] = [
  { label: 'dfs(i=0, sum=0)', stack: ['dfs(0, 0)'], note: 'Start at index 0 with sum = 0. Try PICKING 3.' },
  { label: 'dfs(i=1, sum=3)', stack: ['dfs(0, 0)', 'dfs(1, 3)'], note: 'Picked 3! Now at index 1 (4). Try PICKING 4.' },
  { label: 'dfs(i=2, sum=7)', stack: ['dfs(0, 0)', 'dfs(1, 3)', 'dfs(2, 7)'], note: 'Picked 4! Try PICKING 5 -> sum=12 != 9 (false).' },
  { label: 'dfs(i=2, sum=7) -> skip 5', stack: ['dfs(0, 0)', 'dfs(1, 3)', 'dfs(2, 7)'], note: 'Skipped 5 -> sum=7 != 9 (false). Backtrack!' },
  { label: 'dfs(i=1, sum=3) -> skip 4', stack: ['dfs(0, 0)', 'dfs(1, 3)'], note: 'Back at (1, 3). Skip 4 -> next check 5 -> 3+5=8 (false).' },
  { label: 'dfs(i=0, sum=0) -> skip 3', stack: ['dfs(0, 0)'], note: 'Back at root! Now try SKIPPING 3.' },
  { label: 'dfs(i=1, sum=0) -> pick 4', stack: ['dfs(0, 0)', 'dfs(1, 0)', 'dfs(2, 4)'], note: 'Skipped 3, picked 4 -> sum=4. Now pick 5...' },
  { label: 'dfs(i=3, sum=9) == TARGET!', stack: ['dfs(0, 0)', 'dfs(1, 0)', 'dfs(2, 4)', 'dfs(3, 9)'], note: 'BASE CASE HIT! 4 + 5 == 9 -> returns TRUE!', hit: true },
];

export const RecursionTreeVisualizer: React.FC = () => {
  const [step, setStep] = useState(0);
  const frame = FRAMES[step];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-mono text-slate-300">Array = [3, 4, 5], Target S = 9</span>
        <div className="flex gap-2">
          <button
            onClick={() => setStep((s) => Math.min(FRAMES.length - 1, s + 1))}
            disabled={step >= FRAMES.length - 1}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-cyan-500 text-slate-950 font-semibold disabled:opacity-40"
          >
            <StepForward className="w-3.5 h-3.5" /> Step Call ({step + 1}/{FRAMES.length})
          </button>
          <button
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-800 text-slate-300"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 mb-2">Live Call Stack (Top = Active)</div>
          {[...frame.stack].reverse().map((s, idx) => (
            <div
              key={idx}
              className={`px-3 py-1.5 rounded font-mono text-xs border ${
                idx === 0
                  ? frame.hit
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold'
                    : 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                  : 'bg-slate-900 border-slate-800 text-slate-400'
              }`}
            >
              {s}
            </div>
          ))}
        </div>

        <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex flex-col justify-center">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 mb-1">Current State</div>
          <div className="font-mono text-sm text-cyan-300 font-semibold">{frame.label}</div>
          <p className={`text-xs mt-2 ${frame.hit ? 'text-emerald-300 font-medium' : 'text-slate-300'}`}>{frame.note}</p>
        </div>
      </div>
    </div>
  );
};
