import React, { useState } from 'react';
import { BookmarkPlus, Check, CheckCircle2, ExternalLink, EyeOff } from 'lucide-react';
import { ModuleDefinition, ObservationEntry, UserProgress } from '../data/types';
import { cfIdToUrl, getCumulativeCfIds, getModuleCfIds } from '../data/cfProblemIds';
import { getCfRating, getRatingBadgeClass } from '../data/cfRatings';

interface Props {
  module: ModuleDefinition;
  progress: UserProgress;
  onToggleManualSolved: (cfId: string) => void;
  onAddObservation?: (entry: ObservationEntry) => void;
}

export const ModuleCodeforcesTab: React.FC<Props> = ({
  module,
  progress,
  onToggleManualSolved,
  onAddObservation,
}) => {
  const [scope, setScope] = useState<'module' | 'cumulative'>('module');
  const [sortByRating, setSortByRating] = useState(false);
  const [showObsForm, setShowObsForm] = useState(false);
  const [cfRefInput, setCfRefInput] = useState('');
  const [obsInput, setObsInput] = useState('');
  const [obsSavedToast, setObsSavedToast] = useState(false);

  const rawIds = scope === 'module' ? getModuleCfIds(module.id) : getCumulativeCfIds(module.id);
  const ids = sortByRating
    ? [...rawIds].sort((a, b) => {
        const diff = (getCfRating(a) ?? 9999) - (getCfRating(b) ?? 9999);
        return diff !== 0 ? diff : a.localeCompare(b, undefined, { numeric: true });
      })
    : rawIds;
  const solvedSet = new Set([...progress.cfSolvedIds, ...progress.cfManualSolvedIds]);
  const solvedInView = ids.filter((id) => solvedSet.has(id)).length;

  const handleSaveCfObs = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onAddObservation || !obsInput.trim()) return;
    onAddObservation({
      id: `obs-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      problemRef: cfRefInput.trim() ? `CF ${cfRefInput.trim().toUpperCase()}` : module.title,
      category: 'Other',
      observation: obsInput.trim(),
      createdAt: new Date().toISOString(),
    });
    setCfRefInput('');
    setObsInput('');
    setShowObsForm(false);
    setObsSavedToast(true);
    setTimeout(() => setObsSavedToast(false), 2500);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300">
            <EyeOff className="w-3.5 h-3.5" /> Spoiler-Free Codeforces Problem IDs (Zero Hints)
          </div>
          <p className="text-xs text-slate-400">
            Real Codeforces problems solvable using the knowledge you have learned {scope === 'module' ? 'in this module' : 'from Module 0 up through this module'}. No tags or technique hints are shown so you practice pure thinking!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onAddObservation && (
            <button
              type="button"
              onClick={() => setShowObsForm((v) => !v)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border bg-slate-950 border-slate-700 text-cyan-300 hover:border-cyan-500/40"
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              + Log 1-Line Observation
            </button>
          )}
          <button
            onClick={() => setScope('module')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              scope === 'module'
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            This Module Only ({getModuleCfIds(module.id).length})
          </button>
          <button
            onClick={() => setScope('cumulative')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              scope === 'cumulative'
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            All Solvable Up To Here ({getCumulativeCfIds(module.id).length})
          </button>
          <button
            type="button"
            onClick={() => setSortByRating((v) => !v)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap ${
              sortByRating
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {sortByRating ? 'Rating ↑' : 'Sort: Default'}
          </button>
        </div>
      </div>

      {obsSavedToast && (
        <div className="rounded-lg bg-emerald-500/15 border border-emerald-500/40 px-3 py-1.5 text-xs text-emerald-200 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          Observation saved to Logic &amp; Thinking Lab!
        </div>
      )}

      {showObsForm && (
        <form
          onSubmit={handleSaveCfObs}
          className="rounded-xl bg-slate-900/80 border border-cyan-500/35 p-3 flex flex-wrap gap-2"
        >
          <input
            value={cfRefInput}
            onChange={(e) => setCfRefInput(e.target.value)}
            placeholder="CF ID (e.g. 1374B)"
            className="w-32 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white"
          />
          <input
            value={obsInput}
            onChange={(e) => setObsInput(e.target.value)}
            placeholder="One line: What key observation did the editorial use?"
            className="flex-1 min-w-[220px] bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
          />
          <button
            type="submit"
            className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold"
          >
            Save
          </button>
        </form>
      )}

      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>Click any ID to open directly on Codeforces. Click the check box to track your solved count.</span>
        <span className="font-mono text-emerald-300 font-semibold">
          {solvedInView} / {ids.length} Solved
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
        {ids.map((id) => {
          const isSolved = solvedSet.has(id);
          const rating = getCfRating(id);
          return (
            <div
              key={id}
              className={`rounded-xl border p-2.5 flex items-center justify-between gap-2 transition-colors min-w-0 ${
                isSolved
                  ? 'bg-emerald-950/25 border-emerald-500/40'
                  : 'bg-slate-900/70 border-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <a
                  href={cfIdToUrl(id)}
                  target="_blank"
                  rel="noreferrer"
                  className={`font-mono text-sm font-bold inline-flex items-center gap-1 hover:underline truncate ${
                    isSolved ? 'text-emerald-300' : 'text-cyan-300'
                  }`}
                >
                  {id}
                  <ExternalLink className="w-3 h-3 opacity-60 shrink-0" />
                </a>
                {rating !== undefined && (
                  <span
                    className={`px-1.5 py-0.5 rounded border text-[10px] font-mono font-semibold shrink-0 ${getRatingBadgeClass(rating)}`}
                  >
                    {rating}
                  </span>
                )}
              </div>

              <button
                onClick={() => onToggleManualSolved(id)}
                title={isSolved ? 'Marked solved' : 'Mark as solved'}
                className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                  isSolved
                    ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                    : 'bg-slate-950 border-slate-700 text-transparent hover:border-slate-500'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
