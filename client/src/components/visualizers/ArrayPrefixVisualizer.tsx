import React, { useState } from 'react';
import { RotateCcw, StepForward } from 'lucide-react';

interface Props {
  preset: string;
}

export const ArrayPrefixVisualizer: React.FC<Props> = ({ preset }) => {
  // Prefix sum state
  const arr = [2, -1, 5, 3, -2, 4];
  const pref = [0];
  for (const x of arr) pref.push(pref[pref.length - 1] + x);
  const [range, setRange] = useState<[number, number]>([2, 5]);

  // Sieve state
  const [crossedBy, setCrossedBy] = useState<Record<number, number>>({});
  const [currentPrime, setCurrentPrime] = useState<number | null>(null);

  // Two pointers state
  const sorted = [1, 3, 5, 8, 11, 14];
  const [target, setTarget] = useState(13);
  const [tpL, setTpL] = useState(0);
  const [tpR, setTpR] = useState(sorted.length - 1);

  if (preset === 'sieve-primes') {
    const nums = Array.from({ length: 29 }, (_, i) => i + 2);
    const runPrime = (p: number) => {
      setCurrentPrime(p);
      setCrossedBy((prev) => {
        const next = { ...prev };
        for (let m = p * p; m <= 30; m += p) {
          if (!next[m]) next[m] = p;
        }
        return next;
      });
    };

    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400">Cross multiples starting at p²:</span>
          {[2, 3, 5].map((p) => (
            <button
              key={p}
              onClick={() => runPrime(p)}
              className={`px-3 py-1 rounded text-xs font-mono border ${
                currentPrime === p
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                  : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-cyan-500/50'
              }`}
            >
              p = {p} (start {p * p})
            </button>
          ))}
          <button
            onClick={() => {
              setCrossedBy({});
              setCurrentPrime(null);
            }}
            className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 text-slate-300 text-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        <div className="grid grid-cols-10 gap-1.5 font-mono text-xs">
          {nums.map((num) => {
            const crossed = crossedBy[num];
            return (
              <div
                key={num}
                className={`p-2 rounded text-center border transition-all ${
                  crossed
                    ? 'bg-rose-950/40 border-rose-500/30 text-rose-400/60 line-through'
                    : currentPrime === num
                    ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200 font-bold'
                    : 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300'
                }`}
              >
                {num}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (preset === 'two-pointers') {
    const sum = sorted[tpL] + sorted[tpR];
    const done = tpL >= tpR || sum === target;

    const stepTp = () => {
      if (done) return;
      if (sum < target) setTpL((l) => l + 1);
      else setTpR((r) => r - 1);
    };

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs text-slate-400">Target sum:</span>
          {[11, 13, 19, 10].map((t) => (
            <button
              key={t}
              onClick={() => {
                setTarget(t);
                setTpL(0);
                setTpR(sorted.length - 1);
              }}
              className={`px-2.5 py-1 rounded text-xs font-mono border ${
                target === t ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' : 'bg-slate-900 text-slate-300 border-slate-700'
              }`}
            >
              {t}
            </button>
          ))}
          <button
            onClick={stepTp}
            disabled={done}
            className="ml-auto inline-flex items-center gap-1.5 px-3 py-1 rounded bg-cyan-500 text-slate-950 font-semibold text-xs disabled:opacity-40"
          >
            <StepForward className="w-3.5 h-3.5" /> Step Pointer
          </button>
          <button
            onClick={() => {
              setTpL(0);
              setTpR(sorted.length - 1);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 text-slate-300 text-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        <div className="grid grid-cols-6 gap-2 font-mono">
          {sorted.map((v, i) => (
            <div
              key={i}
              className={`p-2.5 rounded-lg border text-center ${
                i === tpL && i === tpR
                  ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                  : i === tpL
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : i === tpR
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                  : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              <div className="text-[10px] text-slate-500">idx {i}</div>
              <div className="text-base font-bold">{v}</div>
              <div className="text-[10px] h-3.5 font-semibold">
                {i === tpL ? 'L' : ''} {i === tpR ? 'R' : ''}
              </div>
            </div>
          ))}
        </div>

        <div className="text-xs font-mono bg-slate-950 border border-slate-800 rounded p-2.5">
          {tpL >= tpR ? (
            <span className="text-rose-300">L &gt;= R -&gt; No distinct pair sums to {target} (NO)</span>
          ) : sum === target ? (
            <span className="text-emerald-300">
              FOUND! a[{tpL}] + a[{tpR}] = {sorted[tpL]} + {sorted[tpR]} == {target} (YES)
            </span>
          ) : (
            <span className="text-slate-300">
              a[{tpL}] + a[{tpR}] = {sum} {sum < target ? `< ${target} -> move L++` : `> ${target} -> move R--`}
            </span>
          )}
        </div>
      </div>
    );
  }

  // Default: prefix-sums
  const [l, r] = range;
  const rangeSum = pref[r] - pref[l - 1];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-slate-400">Query range [L, R] (1-indexed):</span>
        {(
          [
            [1, 3],
            [2, 5],
            [3, 6],
            [1, 6],
          ] as Array<[number, number]>
        ).map(([ql, qr]) => (
          <button
            key={`${ql}-${qr}`}
            onClick={() => setRange([ql, qr])}
            className={`px-2.5 py-1 rounded font-mono border ${
              l === ql && r === qr
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                : 'bg-slate-900 text-slate-300 border-slate-700'
            }`}
          >
            [{ql}, {qr}]
          </button>
        ))}
      </div>

      <div className="space-y-2 font-mono text-xs">
        <div className="text-slate-400">Array a[1..6]:</div>
        <div className="grid grid-cols-7 gap-1.5">
          <div className="p-2 rounded bg-slate-900/40 border border-slate-800 text-center text-slate-600">—</div>
          {arr.map((v, idx) => {
            const pos = idx + 1;
            const inRange = pos >= l && pos <= r;
            return (
              <div
                key={pos}
                className={`p-2 rounded border text-center ${
                  inRange ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold' : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                <div className="text-[10px] text-slate-500">a[{pos}]</div>
                <div>{v}</div>
              </div>
            );
          })}
        </div>

        <div className="text-slate-400 pt-1">Prefix sums pref[0..6]:</div>
        <div className="grid grid-cols-7 gap-1.5">
          {pref.map((v, idx) => {
            const isSub = idx === l - 1;
            const isAdd = idx === r;
            return (
              <div
                key={idx}
                className={`p-2 rounded border text-center ${
                  isAdd
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold'
                    : isSub
                    ? 'bg-rose-500/20 border-rose-400 text-rose-200 font-bold'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                <div className="text-[10px] text-slate-500">pref[{idx}]</div>
                <div>{v}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-2.5 rounded bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-300">
        O(1) Query [{l}, {r}] = pref[{r}] - pref[{l - 1}] = {pref[r]} - ({pref[l - 1]}) = <span className="font-bold">{rangeSum}</span>
      </div>
    </div>
  );
};
