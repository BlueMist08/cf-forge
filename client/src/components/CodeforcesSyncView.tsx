import React, { useMemo, useState } from 'react';
import {
  CheckSquare,
  ExternalLink,
  EyeOff,
  Filter,
  Loader2,
  RefreshCw,
  Square,
  Trophy,
  WifiOff,
} from 'lucide-react';
import { syncCodeforcesHandle } from '../api';
import { ALL_MODULES } from '../data/curriculum';
import { cfIdToUrl, getAllUniqueCfIds, getModuleCfIds } from '../data/cfProblemIds';
import { getCfRating, getRatingBadgeClass } from '../data/cfRatings';

interface Props {
  cfHandle: string;
  cfSolvedIds: string[];
  cfManualSolvedIds: string[];
  onSaveSync: (handle: string, solvedIds: string[]) => void;
  onToggleManualSolved: (cfId: string) => void;
  onOpenModule?: (moduleId: string) => void;
}

export const CodeforcesSyncView: React.FC<Props> = ({
  cfHandle,
  cfSolvedIds,
  cfManualSolvedIds,
  onSaveSync,
  onToggleManualSolved,
  onOpenModule,
}) => {
  const [handleInput, setHandleInput] = useState(cfHandle);
  const [syncing, setSyncing] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [offline, setOffline] = useState(false);
  const [filterModuleId, setFilterModuleId] = useState<string>('all');
  const [hideSolved, setHideSolved] = useState(false);
  const [sortByRating, setSortByRating] = useState(false);

  const solvedSet = useMemo(
    () => new Set([...cfSolvedIds, ...cfManualSolvedIds]),
    [cfSolvedIds, cfManualSolvedIds]
  );

  const allUniqueIds = useMemo(() => getAllUniqueCfIds(), []);
  const totalSolved = allUniqueIds.filter((id) => solvedSet.has(id)).length;

  const visibleModules = useMemo(() => {
    const base = filterModuleId === 'all' ? ALL_MODULES : ALL_MODULES.filter((m) => m.id === filterModuleId);
    return base.map((m) => {
      const ids = getModuleCfIds(m.id);
      const solvedCount = ids.filter((id) => solvedSet.has(id)).length;
      let filteredIds = hideSolved ? ids.filter((id) => !solvedSet.has(id)) : ids;
      if (sortByRating) {
        filteredIds = [...filteredIds].sort((a, b) => {
          const diff = (getCfRating(a) ?? 9999) - (getCfRating(b) ?? 9999);
          return diff !== 0 ? diff : a.localeCompare(b, undefined, { numeric: true });
        });
      }
      return { module: m, allIds: ids, visibleIds: filteredIds, solvedCount };
    });
  }, [filterModuleId, hideSolved, sortByRating, solvedSet]);

  const handleSync = async () => {
    const clean = handleInput.trim();
    if (!clean) return;
    setSyncing(true);
    setStatus(null);
    setOffline(false);
    try {
      const res = await syncCodeforcesHandle(clean);
      if (res.offline) {
        setOffline(true);
        setStatus(res.error || 'Codeforces API unreachable offline. Check boxes manually as you solve.');
        onSaveSync(clean, cfSolvedIds);
      } else if (!res.ok) {
        setStatus(res.error || 'Handle not found on Codeforces.');
      } else {
        onSaveSync(clean, res.solvedIds);
        setStatus(`Synced "${clean}" — ${res.solvedIds.length} total Codeforces ACs fetched.`);
      }
    } catch {
      setStatus('Failed to contact local server.');
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400 shrink-0" />
            Codeforces ID Index (Zero Hints • Zero Spoilers)
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Only raw Problem IDs organized by cumulative module readiness. No problem names, tags, or hints are shown so you train real pattern recognition from scratch.
          </p>
        </div>

        <div className="rounded-xl bg-slate-900 border border-slate-800 px-4 py-2 text-left sm:text-right shrink-0">
          <div className="text-xs text-slate-400">Index Progress</div>
          <div className="text-lg font-bold font-mono text-emerald-400 whitespace-nowrap">
            {totalSolved} / {allUniqueIds.length} IDs
          </div>
        </div>
      </div>

      {/* Zero-spoiler guarantee banner + Handle Sync */}
      <div className="rounded-xl bg-indigo-950/25 border border-indigo-500/30 p-3 text-xs text-indigo-200 flex items-center gap-2">
        <EyeOff className="w-4 h-4 text-indigo-300 shrink-0" />
        <span>
          Spoiler-Free Mode active: clicking any ID opens the official Codeforces problem directly. You decide what data structure or algorithm fits!
        </span>
      </div>

      <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 flex flex-wrap items-center gap-3">
        <input
          value={handleInput}
          onChange={(e) => setHandleInput(e.target.value)}
          placeholder="Codeforces handle (e.g. tourist)"
          className="flex-1 min-w-[220px] bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
        />
        <button
          onClick={handleSync}
          disabled={syncing || !handleInput.trim()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-semibold text-sm"
        >
          {syncing ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
          Sync CF Handle
        </button>

        {status && (
          <div className="w-full text-xs text-slate-300 flex items-center gap-2 pt-1">
            {offline && <WifiOff className="w-4 h-4 text-amber-400 shrink-0" />}
            <span>{status}</span>
          </div>
        )}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filterModuleId}
            onChange={(e) => setFilterModuleId(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="all">All 16 Modules ({allUniqueIds.length} unique IDs)</option>
            {ALL_MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.title} ({getModuleCfIds(m.id).length} IDs)
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={sortByRating}
              onChange={(e) => setSortByRating(e.target.checked)}
              className="accent-cyan-500"
            />
            Sort by rating ↑
          </label>
          <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={hideSolved}
              onChange={(e) => setHideSolved(e.target.checked)}
              className="accent-emerald-500"
            />
            Hide already solved IDs
          </label>
        </div>
      </div>

      {/* Per-module ID grids (strictly IDs only) */}
      <div className="space-y-4">
        {visibleModules.map(({ module, allIds, visibleIds, solvedCount }) => (
          <div key={module.id} className="rounded-2xl bg-slate-900/60 border border-slate-800 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-300">
                  {module.id.split('-')[0].toUpperCase()}
                </span>
                <span className="text-sm font-semibold text-white">{module.title}</span>
                <span className="text-xs font-mono text-emerald-400">
                  ({solvedCount}/{allIds.length} solved)
                </span>
              </div>
              {onOpenModule && (
                <button
                  onClick={() => onOpenModule(module.id)}
                  className="text-xs text-cyan-400 hover:text-cyan-300 underline"
                >
                  Open Module →
                </button>
              )}
            </div>

            {visibleIds.length === 0 ? (
              <div className="text-xs text-emerald-400/90 py-2">All problems in this bucket are solved!</div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {visibleIds.map((cfId) => {
                  const isSolved = solvedSet.has(cfId);
                  const rating = getCfRating(cfId);
                  return (
                    <div
                      key={`${module.id}-${cfId}`}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-mono transition ${
                        isSolved
                          ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-300'
                          : 'bg-slate-950/90 border-slate-800 text-slate-200 hover:border-cyan-500/50'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleManualSolved(cfId)}
                        title={isSolved ? 'Mark unsolved' : 'Mark solved'}
                        className="text-slate-400 hover:text-emerald-400"
                      >
                        {isSolved ? (
                          <CheckSquare className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Square className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <a
                        href={cfIdToUrl(cfId)}
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold hover:text-cyan-300 inline-flex items-center gap-1"
                      >
                        {cfId}
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </a>
                      {rating !== undefined && (
                        <span
                          className={`px-1.5 py-0.5 rounded border text-[10px] font-semibold ${getRatingBadgeClass(rating)}`}
                        >
                          {rating}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
