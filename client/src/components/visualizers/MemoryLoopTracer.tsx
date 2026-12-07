import React, { useState } from 'react';
import { Play, RotateCcw, StepForward } from 'lucide-react';

interface Props {
  preset: string;
}

export const MemoryLoopTracer: React.FC<Props> = ({ preset }) => {
  const [w, setW] = useState(8);
  const [step, setStep] = useState(0);

  // Nested pattern state
  const [patN, setPatN] = useState(4);
  const [patStep, setPatStep] = useState(0);

  // Overflow state
  const [nVal, setNVal] = useState(50000);

  if (preset === 'nested-pattern') {
    const cells: Array<{ r: number; c: number; star: boolean }> = [];
    for (let r = 1; r <= patN; r++) {
      for (let c = 1; c <= r; c++) {
        cells.push({ r, c, star: true });
      }
    }
    const clampedStep = Math.min(patStep, cells.length);
    const active = clampedStep > 0 ? cells[clampedStep - 1] : null;

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-xs text-slate-400">
            Grid size N = <span className="text-cyan-300 font-mono font-bold">{patN}</span>
          </label>
          <input
            type="range"
            min={2}
            max={6}
            value={patN}
            onChange={(e) => {
              setPatN(Number(e.target.value));
              setPatStep(0);
            }}
            className="accent-cyan-400"
          />
          <button
            onClick={() => setPatStep((s) => Math.min(cells.length, s + 1))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-medium hover:bg-cyan-500/30"
          >
            <StepForward className="w-3.5 h-3.5" /> Step Inner Loop ({clampedStep}/{cells.length})
          </button>
          <button
            onClick={() => setPatStep(cells.length)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 text-xs hover:bg-slate-700"
          >
            <Play className="w-3.5 h-3.5" /> Fill All
          </button>
          <button
            onClick={() => setPatStep(0)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-400 text-xs hover:text-slate-200"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-4 items-center">
          <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 font-mono text-xs space-y-1">
            <div className="text-slate-400">
              row = <span className="text-amber-300">{active ? active.r : '—'}</span>, col ={' '}
              <span className="text-cyan-300">{active ? active.c : '—'}</span>
            </div>
            <div className="text-slate-300 pt-1">
              for (int row = 1; row &lt;= {patN}; row++) {'{'}
            </div>
            <div className="pl-4 text-cyan-300">for (int col = 1; col &lt;= row; col++) cout &lt;&lt; &quot;*&quot;;</div>
            <div className="pl-4 text-slate-300">cout &lt;&lt; &quot;\n&quot;;</div>
            <div className="text-slate-300">{'}'}</div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 font-mono text-sm">
            {Array.from({ length: patN }, (_, rIdx) => {
              const r = rIdx + 1;
              return (
                <div key={r} className="flex items-center gap-2 h-7">
                  <span className="text-[11px] text-slate-500 w-10">r={r}</span>
                  <div className="flex gap-1.5">
                    {Array.from({ length: r }, (__, cIdx) => {
                      const c = cIdx + 1;
                      const idx = cells.findIndex((x) => x.r === r && x.c === c) + 1;
                      const painted = idx <= clampedStep;
                      const isCur = idx === clampedStep;
                      return (
                        <span
                          key={c}
                          className={`w-6 h-6 rounded flex items-center justify-center border text-xs transition-all ${
                            isCur
                              ? 'bg-cyan-500 text-slate-950 border-cyan-300 font-bold scale-110'
                              : painted
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : 'bg-slate-900 text-slate-700 border-slate-800'
                          }`}
                        >
                          {painted ? '*' : '·'}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (preset === 'overflow-complexity') {
    const exactSum = (BigInt(nVal) * BigInt(nVal + 1)) / 2n;
    // Simulate signed 32-bit int wraparound on n * (n + 1) BEFORE / 2
    const prod32 = BigInt.asIntN(32, BigInt(nVal) * BigInt(nVal + 1));
    const intBrokenSum = prod32 / 2n;
    const opsN2 = BigInt(nVal) * BigInt(nVal);
    const tles = opsN2 > 100_000_000n;

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-4">
          <label className="text-xs text-slate-300">
            Input <span className="font-mono text-cyan-300 font-bold">n = {nVal.toLocaleString()}</span>
          </label>
          <input
            type="range"
            min={1000}
            max={200000}
            step={1000}
            value={nVal}
            onChange={(e) => setNVal(Number(e.target.value))}
            className="w-56 accent-cyan-400"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-rose-950/30 border border-rose-500/30">
            <div className="text-xs font-semibold text-rose-300 mb-1">
              32-bit <code>int</code> trap: <code>int sum = n * (n + 1) / 2</code>
            </div>
            <div className="font-mono text-sm text-rose-200">{intBrokenSum.toString()}</div>
            <div className="text-[11px] text-rose-300/80 mt-1">
              {intBrokenSum !== exactSum ? 'OVERFLOWED! Wrapped around 2^31-1 (~2.14e9).' : 'Still fits in 32-bit int for this n.'}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/30">
            <div className="text-xs font-semibold text-emerald-300 mb-1">
              64-bit <code>long long</code>: <code>1LL * n * (n + 1) / 2</code>
            </div>
            <div className="font-mono text-sm text-emerald-200">{exactSum.toString()}</div>
            <div className="text-[11px] text-emerald-300/80 mt-1">Exact up to ~9×10^18!</div>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <span className="text-slate-400">O(n²) operations: </span>
            <span className={`font-mono font-bold ${tles ? 'text-rose-400' : 'text-emerald-400'}`}>
              {opsN2.toLocaleString()}
            </span>
          </div>
          <span
            className={`px-2 py-0.5 rounded font-mono font-semibold ${
              tles ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'
            }`}
          >
            {tles ? 'TLE (> 10^8 ops/sec!)' : 'Passes 1s'}
          </span>
        </div>
      </div>
    );
  }

  // Default: variables-branch
  const isEven = w % 2 === 0;
  const valid = w > 2 && isEven;
  const lines = [
    `int w = ${w};`,
    `bool even = (w % 2 == 0); // ${isEven ? 'true' : 'false'}`,
    `if (w > 2 && even) -> ${valid ? '"YES"' : '"NO"'}`,
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-400">
          Pick test weight <code className="px-1 py-0.5 rounded bg-slate-800 text-cyan-300 font-mono">w</code>:
        </span>
        {[1, 2, 4, 7, 8].map((val) => (
          <button
            key={val}
            onClick={() => {
              setW(val);
              setStep(0);
            }}
            className={`px-2.5 py-1 rounded text-xs font-mono border ${
              w === val
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-slate-200'
            }`}
          >
            w = {val}
          </button>
        ))}
        <button
          onClick={() => setStep((s) => (s + 1) % 4)}
          className="ml-auto inline-flex items-center gap-1.5 px-3 py-1 rounded bg-cyan-500 text-slate-950 font-semibold text-xs hover:bg-cyan-400"
        >
          <StepForward className="w-3.5 h-3.5" /> Step Execution ({step}/3)
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 font-mono text-xs space-y-2">
          {lines.map((ln, idx) => (
            <div
              key={idx}
              className={`px-2 py-1.5 rounded transition-colors ${
                step === idx + 1 ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40' : 'text-slate-400'
              }`}
            >
              {idx + 1}. {ln}
            </div>
          ))}
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-2">
          <div className="text-[11px] uppercase tracking-wider text-slate-500">RAM Memory Boxes</div>
          <div className="grid grid-cols-3 gap-2 font-mono text-xs">
            <div className="p-2 rounded bg-slate-900 border border-slate-700">
              <div className="text-slate-400 text-[10px]">int w</div>
              <div className="text-lg font-bold text-cyan-300">{step >= 1 ? w : '?'}</div>
            </div>
            <div className="p-2 rounded bg-slate-900 border border-slate-700">
              <div className="text-slate-400 text-[10px]">bool even</div>
              <div className="text-lg font-bold text-amber-300">{step >= 2 ? String(isEven) : '?'}</div>
            </div>
            <div className="p-2 rounded bg-slate-900 border border-slate-700">
              <div className="text-slate-400 text-[10px]">cout</div>
              <div className={`text-lg font-bold ${valid ? 'text-emerald-400' : 'text-rose-400'}`}>
                {step >= 3 ? (valid ? 'YES' : 'NO') : '?'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
