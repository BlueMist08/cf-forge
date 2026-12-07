import React, { useState } from 'react';
import { Plus, Trash2, RotateCcw } from 'lucide-react';

interface Props {
  preset: string;
}

type ContainerKind = 'vector' | 'set' | 'stack' | 'queue' | 'priority_queue';

export const StlContainerInspector: React.FC<Props> = ({ preset }) => {
  const defaultKind: ContainerKind = preset === 'stack-queue-heap' ? 'stack' : 'vector';
  const [kind, setKind] = useState<ContainerKind>(defaultKind);
  const [items, setItems] = useState<number[]>([5, 2, 9, 2]);
  const [inputVal, setInputVal] = useState('7');

  const pushItem = () => {
    const val = Number(inputVal);
    if (Number.isNaN(val)) return;
    setItems((prev) => [...prev, val]);
    setInputVal(String((Math.abs(val) * 3 + 4) % 25));
  };

  const popItem = () => {
    if (items.length === 0) return;
    if (kind === 'queue') {
      setItems((prev) => prev.slice(1));
    } else if (kind === 'priority_queue') {
      const maxVal = Math.max(...items);
      const idx = items.indexOf(maxVal);
      setItems((prev) => prev.filter((_, i) => i !== idx));
    } else if (kind === 'set') {
      const uniq = Array.from(new Set(items)).sort((a, b) => a - b);
      const smallest = uniq[0];
      setItems((prev) => prev.filter((x) => x !== smallest));
    } else {
      setItems((prev) => prev.slice(0, -1));
    }
  };

  const displayItems =
    kind === 'set'
      ? Array.from(new Set(items)).sort((a, b) => a - b)
      : kind === 'priority_queue'
      ? [...items].sort((a, b) => b - a)
      : items;

  const vectorCap = items.length === 0 ? 0 : Math.pow(2, Math.ceil(Math.log2(Math.max(1, items.length))));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {(['vector', 'set', 'stack', 'queue', 'priority_queue'] as ContainerKind[]).map((k) => (
          <button
            key={k}
            onClick={() => setKind(k)}
            className={`px-3 py-1 rounded text-xs font-mono border ${
              kind === k
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white'
            }`}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          type="number"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="w-20 px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 font-mono text-xs text-slate-100"
        />
        <button
          onClick={pushItem}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono hover:bg-emerald-500/30"
        >
          <Plus className="w-3.5 h-3.5" /> {kind === 'vector' ? 'push_back' : kind === 'set' ? 'insert' : 'push'}({inputVal})
        </button>
        <button
          onClick={popItem}
          disabled={items.length === 0}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-mono hover:bg-rose-500/30 disabled:opacity-40"
        >
          <Trash2 className="w-3.5 h-3.5" /> {kind === 'vector' ? 'pop_back()' : kind === 'set' ? 'erase(begin)' : 'pop()'}
        </button>
        <button
          onClick={() => setItems([5, 2, 9, 2])}
          className="ml-auto inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-800 text-slate-300 text-xs"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
          <span>
            {kind === 'vector' && `size = ${items.length}, capacity = ${vectorCap} (doubles when full!)`}
            {kind === 'set' && `unique sorted elements = ${displayItems.length} (duplicates ignored automatically)`}
            {kind === 'stack' && `LIFO — next .top() = ${displayItems.length ? displayItems[displayItems.length - 1] : 'empty'}`}
            {kind === 'queue' && `FIFO — next .front() = ${displayItems.length ? displayItems[0] : 'empty'}`}
            {kind === 'priority_queue' && `Max-Heap — next .top() = ${displayItems.length ? displayItems[0] : 'empty'}`}
          </span>
        </div>

        <div className="flex flex-wrap gap-2 min-h-[44px] items-center">
          {displayItems.length === 0 ? (
            <span className="text-xs text-slate-600 font-mono">[empty]</span>
          ) : (
            displayItems.map((val, idx) => {
              const isNextOut =
                (kind === 'stack' && idx === displayItems.length - 1) ||
                ((kind === 'queue' || kind === 'priority_queue') && idx === 0);
              return (
                <div
                  key={`${val}-${idx}`}
                  className={`px-3 py-1.5 rounded font-mono text-xs border ${
                    isNextOut
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                      : 'bg-slate-900 border-slate-700 text-slate-200'
                  }`}
                >
                  {val}
                  {isNextOut && <span className="ml-1 text-[10px] text-amber-400">★</span>}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
