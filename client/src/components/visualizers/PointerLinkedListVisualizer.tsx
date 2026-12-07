import React, { useState } from 'react';
import { RotateCcw, StepForward } from 'lucide-react';

interface Props {
  preset: string;
}

export const PointerLinkedListVisualizer: React.FC<Props> = ({ preset }) => {
  const [x, setX] = useState(10);

  // Linked list reversal steps
  const [llStep, setLlStep] = useState(0);
  const llSteps = [
    { prev: 'nullptr', curr: '10', nxt: '?', links: ['10 -> 20', '20 -> 30', '30 -> null'], note: 'Initial: prev = nullptr, curr = head (10).' },
    { prev: '10', curr: '20', nxt: '20', links: ['10 -> null', '20 -> 30', '30 -> null'], note: 'Saved nxt=20, pointed 10->nullptr, shifted prev=10, curr=20.' },
    { prev: '20', curr: '30', nxt: '30', links: ['20 -> 10 -> null', '30 -> null'], note: 'Saved nxt=30, pointed 20->10, shifted prev=20, curr=30.' },
    { prev: '30', curr: 'nullptr', nxt: 'nullptr', links: ['30 -> 20 -> 10 -> null'], note: 'Done! curr == nullptr, so prev (30) is the new head!' },
  ];

  if (preset === 'linked-list-reverse') {
    const s = llSteps[llStep];
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="font-mono text-slate-300">
            prev=<span className="text-emerald-300">{s.prev}</span> | curr=<span className="text-cyan-300">{s.curr}</span> | nxt=
            <span className="text-amber-300">{s.nxt}</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setLlStep((v) => Math.min(llSteps.length - 1, v + 1))}
              disabled={llStep >= llSteps.length - 1}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-cyan-500 text-slate-950 font-semibold disabled:opacity-40"
            >
              <StepForward className="w-3.5 h-3.5" /> Step Pointer ({llStep + 1}/{llSteps.length})
            </button>
            <button onClick={() => setLlStep(0)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-800 text-slate-300">
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 bg-slate-950 border border-slate-800 rounded-lg p-3 font-mono text-xs">
          {s.links.map((chain, i) => (
            <span key={i} className="px-3 py-1.5 rounded bg-slate-900 border border-slate-700 text-emerald-300">
              {chain}
            </span>
          ))}
        </div>

        <div className="text-xs font-mono text-cyan-200 bg-slate-950 border border-slate-800 rounded p-2.5">{s.note}</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 text-xs font-mono">
        <button onClick={() => setX((v) => v + 5)} className="px-3 py-1.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
          *p += 5;
        </button>
        <button onClick={() => setX(99)} className="px-3 py-1.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
          *p = 99;
        </button>
        <button onClick={() => setX(10)} className="px-3 py-1.5 rounded bg-slate-800 text-slate-300">
          Reset (x = 10)
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className="p-3 rounded-lg bg-slate-950 border border-cyan-500/40">
          <div className="text-slate-500 text-[10px]">Address: 0x100 | int x</div>
          <div className="text-2xl font-bold text-cyan-300 mt-1">{x}</div>
        </div>
        <div className="p-3 rounded-lg bg-slate-950 border border-amber-500/40">
          <div className="text-slate-500 text-[10px]">Address: 0x108 | int* p = &amp;x</div>
          <div className="text-lg font-bold text-amber-300 mt-1">0x100</div>
          <div className="text-[11px] text-slate-400 mt-1">Dereferencing *p reads/writes 0x100 ({x})</div>
        </div>
      </div>
    </div>
  );
};
