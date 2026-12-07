import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Search, Youtube } from 'lucide-react';
import { PLAYLIST_MAP } from '../../data/playlistMap';
import { UserProgress } from '../../data/types';

interface Props {
  progress: UserProgress;
  onOpenModule: (moduleId: string) => void;
}

export const PlaylistMapView: React.FC<Props> = ({ progress, onOpenModule }) => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'Core CF' | 'High-Value CF' | 'Placement DSA'>('ALL');

  const filtered = PLAYLIST_MAP.filter((entry) => {
    if (filter !== 'ALL' && entry.cpPriority !== filter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      entry.lectureRange.toLowerCase().includes(q) ||
      entry.title.toLowerCase().includes(q) ||
      entry.phase.toLowerCase().includes(q) ||
      entry.topics.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs text-rose-400 font-mono">
            <Youtube className="w-4 h-4" /> CodeHelp (Love Babbar) 149-Lecture Sync Map
          </div>
          <h2 className="text-2xl font-bold text-white mt-1">Friends Playlist Sync Directory</h2>
          <p className="text-sm text-slate-400 mt-1">
            When your friends mention a lecture number or topic from the playlist, search it here to jump straight to our interactive module.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lecture # or topic (L19, DP, Graphs)..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['ALL', 'Core CF', 'High-Value CF', 'Placement DSA'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                filter === f
                  ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((entry) => {
          const conceptDone = progress.completedConcepts.includes(entry.moduleId);
          return (
            <div
              key={entry.lectureRange}
              className="rounded-xl bg-slate-900/70 border border-slate-800 p-4 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded bg-slate-800 font-mono text-cyan-300 font-semibold">
                    {entry.lectureRange}
                  </span>
                  <span className="text-slate-500">{entry.phase}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                      entry.cpPriority === 'Core CF'
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : entry.cpPriority === 'High-Value CF'
                        ? 'bg-cyan-500/15 text-cyan-300'
                        : 'bg-indigo-500/15 text-indigo-300'
                    }`}
                  >
                    {entry.cpPriority}
                  </span>
                  {conceptDone && (
                    <span className="inline-flex items-center gap-1 text-emerald-400 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Concept Learned
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-white text-sm">{entry.title}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {entry.topics.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[11px] text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onOpenModule(entry.moduleId)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shrink-0"
              >
                Open {entry.moduleTitle.split(':')[0]} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
