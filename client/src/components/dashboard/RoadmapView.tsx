import React from 'react';
import { BookOpen, CheckCircle2, Code2, EyeOff, PlayCircle } from 'lucide-react';
import { CP_MODULES, DSA_MODULES } from '../../data/curriculum';
import { getProblemsForModule } from '../../data/practice';
import { getModuleCfIds } from '../../data/cfProblemIds';
import { getCuratedVideosForScope } from '../../data/videos';
import { ModuleDefinition, UserProgress } from '../../data/types';
import { ModuleSubTab } from '../ModuleWorkspace';
import { RichText } from '../RichText';

interface Props {
  progress: UserProgress;
  onOpenModule: (moduleId: string, subTab: ModuleSubTab, problemId?: string) => void;
}

export const RoadmapView: React.FC<Props> = ({ progress, onOpenModule }) => {
  const cfSolvedSet = new Set([...progress.cfSolvedIds, ...progress.cfManualSolvedIds]);

  const renderSection = (title: string, subtitle: string, modules: ModuleDefinition[]) => (
    <div className="space-y-3">
      <div>
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <p className="text-xs text-slate-400">{subtitle}</p>
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        {modules.map((m) => {
          const conceptDone = progress.completedConcepts.includes(m.id);
          const problems = getProblemsForModule(m.id);
          const solvedCount = problems.filter((p) => Boolean(progress.solvedLabs[p.id])).length;
          const cfIds = getModuleCfIds(m.id);
          const cfSolvedCount = cfIds.filter((id) => cfSolvedSet.has(id)).length;
          const totalVideos =
            getCuratedVideosForScope(m.id).length + (progress.customVideos[m.id]?.length ?? 0);

          return (
            <div
              key={m.id}
              className={`rounded-2xl border p-4 space-y-3 ${
                conceptDone
                  ? 'bg-emerald-950/10 border-emerald-500/30'
                  : 'bg-slate-900/70 border-slate-800'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                    <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                      {m.id.split('-')[0].toUpperCase()}
                    </span>
                    <span>{m.playlistLectures}</span>
                    <span>•</span>
                    <span>CF {m.cfRange}</span>
                  </div>
                  <h4 className="text-base font-bold text-white mt-1.5">{m.title}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    <RichText text={m.subtitle} />
                  </p>
                </div>
                {conceptDone && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono text-slate-300">
                <span>
                  Lessons: <strong className="text-cyan-300">{m.mentalModels.length}</strong>
                </span>
                <span>•</span>
                <span>
                  Practice: <strong className="text-emerald-300">{solvedCount}/{problems.length}</strong>
                </span>
                <span>•</span>
                <span>
                  CF IDs: <strong className="text-amber-300">{cfSolvedCount}/{cfIds.length}</strong>
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                <button
                  onClick={() => onOpenModule(m.id, 'videos')}
                  className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-200 text-xs font-semibold whitespace-nowrap"
                >
                  <PlayCircle className="w-3.5 h-3.5 shrink-0" />
                  {totalVideos > 0 ? `Watch (${totalVideos})` : 'Videos'}
                </button>
                <button
                  onClick={() => onOpenModule(m.id, 'learn')}
                  className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-200 text-xs font-semibold whitespace-nowrap"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  Learn ({m.mentalModels.length})
                </button>
                <button
                  onClick={() => onOpenModule(m.id, 'practice')}
                  className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-200 text-xs font-semibold whitespace-nowrap"
                >
                  <Code2 className="w-3.5 h-3.5 shrink-0" />
                  Practice ({problems.length})
                </button>
                <button
                  onClick={() => onOpenModule(m.id, 'cf-ids')}
                  className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-200 text-xs font-semibold whitespace-nowrap"
                >
                  <EyeOff className="w-3.5 h-3.5 shrink-0" />
                  CF IDs ({cfIds.length})
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white">Full 16-Module CP & DSA Roadmap</h2>
        <p className="text-sm text-slate-400 mt-1">
          Every module includes beginner prerequisites, line-by-line explanations, 10–12 non-Codeforces practice problems with optional hints, and a large spoiler-free Codeforces ID set.
        </p>
      </div>

      {renderSection(
        'Track A — Competitive Programming Core (Modules 0–12)',
        'Takes you from zero C++ knowledge to Codeforces 1400+ rating with full intuition.',
        CP_MODULES
      )}

      {renderSection(
        'Track B — Placement & Classic DSA Extensions (Modules P1–P3)',
        'Covers Lectures 25–30 & 42–53 of the Love Babbar playlist: Pointers & Dynamic Memory, OOPs & C++ Internals, and Linked Lists.',
        DSA_MODULES
      )}
    </div>
  );
};
