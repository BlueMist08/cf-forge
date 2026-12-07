import React, { useState } from 'react';
import { RotateCcw, StepForward } from 'lucide-react';

export const BinarySearchVisualizer: React.FC = () => {
  // Search space C in [5..15] for w = [1, 2, 3, 4, 5], d = 3
  const candidates = Array.from({ length: 11 }, (_, i) => i + 5); // 5..15
  const weights = [1, 2, 3, 4, 5];
  const d = 3;

  const canShip = (cap: number) => {
    let days = 1;
    let cur = 0;
    for (const w of weights) {
      if (cur + w > cap) {
        days++;
        cur = w;
      } else cur += w;
    }
    return days <= d;
  };

  const [lo, setLo] = useState(0); // index into candidates
  const [hi, setHi] = useState(candidates.length - 1);
  const [best, setBest] = useState<number | null>(null);
  const [steps, setSteps] = useState(0);

  const mid = lo <= hi ? Math.floor((lo + hi) / 2) : -1;

  const stepBs = () => {
    if (lo > hi) return;
    const cap = candidates[mid];
    setSteps((s) => s + 1);
    if (canShip(cap)) {
      setBest(cap);
      setHi(mid - 1);
    } else {
      setLo(mid + 1);
    }
  };

  const reset = () => {
    setLo(0);
    setHi(candidates.length - 1);
    setBest(null);
    setSteps(0);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="text-slate-300 font-mono">
          w = [1, 2, 3, 4, 5], d = 3 days | Search C in [5..15]
        </div>
        <div className="flex gap-2">
          <button
            onClick={stepBs}
            disabled={lo > hi}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-cyan-500 text-slate-950 font-semibold disabled:opacity-40"
          >
            <StepForward className="w-3.5 h-3.5" /> Check mid ({steps} steps)
          </button>
          <button onClick={reset} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-800 text-slate-300">
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-11 gap-1 font-mono text-xs">
        {candidates.map((cap, idx) => {
          const ok = canShip(cap);
          const inWindow = idx >= lo && idx <= hi;
          const isMid = idx === mid;
          return (
            <div
              key={cap}
              className={`p-2 rounded border text-center transition-all ${
                isMid
                  ? 'bg-cyan-500/30 border-cyan-300 text-white font-bold scale-105'
                  : !inWindow
                  ? 'bg-slate-950/50 border-slate-900 text-slate-600'
                  : ok
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                  : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
              }`}
            >
              <div>{cap}</div>
              <div className="text-[9px] mt-0.5">{ok ? 'YES' : 'NO'}</div>
            </div>
          );
        })}
      </div>

      <div className="text-xs font-mono bg-slate-950 border border-slate-800 rounded p-2.5 text-slate-300">
        {lo > hi ? (
          <span className="text-emerald-300">
            Converged in {steps} checks! Minimum capacity = <span className="font-bold">{best}</span>
          </span>
        ) : (
          <span>
            lo = {candidates[lo]}, mid = <span className="text-cyan-300 font-bold">{candidates[mid]}</span>, hi = {candidates[hi]} — canShip({candidates[mid]}) is{' '}
            <span className={canShip(candidates[mid]) ? 'text-emerald-300' : 'text-rose-300'}>
              {canShip(candidates[mid]) ? 'YES (save best, move hi = mid - 1)' : 'NO (move lo = mid + 1)'}
            </span>
          </span>
        )}
      </div>
    </div>
  );
};
