import React from 'react';
import {
  Archive,
  ArrowRight,
  BookOpen,
  Brain,
  Calculator,
  Code2,
  EyeOff,
  Flame,
  PlayCircle,
  PlaySquare,
  RotateCcw,
  Target,
  Trophy,
} from 'lucide-react';
import { ALL_MODULES, CP_MODULES } from '../../data/curriculum';
import { ALL_PRACTICE_PROBLEMS, getProblemsForModule, getPracticeProblemById } from '../../data/practice';
import { ALL_MATH_PROBLEMS, MATH_TIERS, getMathProblemById } from '../../data/math';
import { PROOF_CARDS } from '../../data/logic/proofCards';
import { getAllUniqueCfIds, getModuleCfIds } from '../../data/cfProblemIds';
import { MathRatingTierId, UserProgress } from '../../data/types';
import { LogicSubTab } from '../LogicLabView';
import { ModuleSubTab } from '../ModuleWorkspace';
import { MathSubTab } from '../MathStudioView';

interface Props {
  progress: UserProgress;
  onOpenModule: (moduleId: string, subTab?: ModuleSubTab, problemId?: string) => void;
  onOpenMath: (tierId: MathRatingTierId, subTab?: MathSubTab, problemId?: string) => void;
  onOpenLogic: (subTab?: LogicSubTab) => void;
  onOpenPatterns: () => void;
  onOpenPlaylist: () => void;
  onOpenBackup: () => void;
}

export const TodaySession: React.FC<Props> = ({
  progress,
  onOpenModule,
  onOpenMath,
  onOpenLogic,
  onOpenPatterns,
  onOpenPlaylist,
  onOpenBackup,
}) => {
  const nextModule =
    ALL_MODULES.find((m) => !progress.completedConcepts.includes(m.id)) ||
    CP_MODULES[0];

  const nextModuleProblems = getProblemsForModule(nextModule.id);
  const nextModuleSolved = nextModuleProblems.filter((p) => Boolean(progress.solvedLabs[p.id])).length;
  const nextModuleCfIds = getModuleCfIds(nextModule.id);

  const totalSolvedPractice = ALL_PRACTICE_PROBLEMS.filter((p) =>
    Boolean(progress.solvedLabs[p.id])
  ).length;
  const totalPracticeCount = ALL_PRACTICE_PROBLEMS.length;
  const solvedMathCount = ALL_MATH_PROBLEMS.filter((p) =>
    Boolean(progress.solvedLabs[p.id])
  ).length;
  const allCfIds = getAllUniqueCfIds();
  const cfSolvedSet = new Set([...progress.cfSolvedIds, ...progress.cfManualSolvedIds]);
  const totalSolvedCf = allCfIds.filter((id) => cfSolvedSet.has(id)).length;

  const nextUnsolvedProblem =
    nextModuleProblems.find((p) => !progress.solvedLabs[p.id]) || nextModuleProblems[0];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 border border-slate-800 p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-full">
            Today's Study Loop • Explain → Practice 10 → Blind CF Solve
          </div>
          <h2 className="text-2xl font-bold text-white">
            Up Next: <span className="text-cyan-300">{nextModule.title}</span>
          </h2>
          <p className="text-sm text-slate-300">
            Start with "Before You Code" prerequisites and line-by-line explanations, solve {nextModuleProblems.length} original non-Codeforces problems with optional hints, then tackle {nextModuleCfIds.length} spoiler-free Codeforces IDs.
          </p>
        </div>

        <button
          onClick={onOpenBackup}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950/90 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-cyan-300"
        >
          <Archive className="w-4 h-4" />
          Backup / Restore Progress
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4">
          <div className="text-xs text-slate-400">Modules Explained</div>
          <div className="text-2xl font-bold font-mono text-cyan-300 mt-1">
            {progress.completedConcepts.length} / {ALL_MODULES.length}
          </div>
        </div>
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4">
          <div className="text-xs text-slate-400">Practice Bank Solved</div>
          <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
            {totalSolvedPractice} / {totalPracticeCount}
          </div>
        </div>
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4">
          <div className="text-xs text-slate-400 flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            CF IDs Solved
          </div>
          <div className="text-2xl font-bold font-mono text-amber-300 mt-1">
            {totalSolvedCf} / {allCfIds.length}
          </div>
        </div>
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4">
          <div className="text-xs text-slate-400 flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            Pattern Streak
          </div>
          <div className="text-2xl font-bold font-mono text-white mt-1">
            {progress.patternArenaStats.currentStreak}{' '}
            <span className="text-xs text-slate-500 font-normal">
              (best {progress.patternArenaStats.bestStreak})
            </span>
          </div>
        </div>
      </div>

      {/* Next Module Launchpad */}
      <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-mono text-slate-400">{nextModule.playlistLectures} • CF {nextModule.cfRange}</div>
            <h3 className="text-lg font-bold text-white mt-0.5">{nextModule.title}</h3>
            <p className="text-xs text-slate-400 mt-1">{nextModule.subtitle}</p>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-emerald-300">
            {nextModuleSolved} / {nextModuleProblems.length} practice solved
          </span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={() => onOpenModule(nextModule.id, 'videos')}
            className="text-left rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-rose-500/40 p-4 space-y-1.5 transition"
          >
            <div className="flex items-center justify-between text-rose-300 font-semibold text-sm">
              <span className="flex items-center gap-1.5"><PlayCircle className="w-4 h-4" /> 0. Watch Videos</span>
              <ArrowRight className="w-4 h-4" />
            </div>
            <p className="text-xs text-slate-400">
              Ordered short videos covering this module visually, or pin your own YouTube links.
            </p>
          </button>

          <button
            onClick={() => onOpenModule(nextModule.id, 'learn')}
            className="text-left rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-500/40 p-4 space-y-1.5 transition"
          >
            <div className="flex items-center justify-between text-cyan-300 font-semibold text-sm">
              <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" /> 1. Learn & Explain</span>
              <ArrowRight className="w-4 h-4" />
            </div>
            <p className="text-xs text-slate-400">
              Prerequisites, everyday analogy, and interactive line-by-line code dissector.
            </p>
          </button>

          <button
            onClick={() => onOpenModule(nextModule.id, 'practice', nextUnsolvedProblem?.id)}
            className="text-left rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-emerald-500/40 p-4 space-y-1.5 transition"
          >
            <div className="flex items-center justify-between text-emerald-300 font-semibold text-sm">
              <span className="flex items-center gap-1.5"><Code2 className="w-4 h-4" /> 2. Practice ({nextModuleProblems.length})</span>
              <ArrowRight className="w-4 h-4" />
            </div>
            <p className="text-xs text-slate-400">
              10 original non-Codeforces problems with progressive hints & instant `g++` judging.
            </p>
          </button>

          <button
            onClick={() => onOpenModule(nextModule.id, 'cf-ids')}
            className="text-left rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-amber-500/40 p-4 space-y-1.5 transition"
          >
            <div className="flex items-center justify-between text-amber-300 font-semibold text-sm">
              <span className="flex items-center gap-1.5"><EyeOff className="w-4 h-4" /> 3. CF IDs ({nextModuleCfIds.length})</span>
              <ArrowRight className="w-4 h-4" />
            </div>
            <p className="text-xs text-slate-400">
              Large spoiler-free list of Codeforces Problem IDs solvable with what you know now.
            </p>
          </button>
        </div>
      </div>

      {/* Review Queue + Secondary Drills */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 space-y-3">
          <div className="text-sm font-bold text-white flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-amber-400" />
            Spaced Review Queue ({progress.reviewQueue.length})
          </div>
          {progress.reviewQueue.length === 0 ? (
            <p className="text-xs text-slate-400">
              Nothing due for review right now. Problems solved with hints or multiple failed runs appear here automatically.
            </p>
          ) : (
            <div className="space-y-2">
              {progress.reviewQueue.slice(0, 4).map((item) => {
                const modProb = getPracticeProblemById(item.problemId);
                const mathProb = !modProb ? getMathProblemById(item.problemId) : undefined;
                const prob = modProb ?? mathProb;
                if (!prob) return null;
                return (
                  <div
                    key={item.problemId}
                    className="flex items-center justify-between gap-2 rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-xs"
                  >
                    <div>
                      <div className="font-semibold text-slate-200">{prob.title}</div>
                      <div className="text-[11px] text-slate-500">{item.reason}</div>
                    </div>
                    <button
                      onClick={() =>
                        modProb
                          ? onOpenModule(modProb.moduleId, 'practice', modProb.id)
                          : onOpenMath(
                              (mathProb!.moduleId as MathRatingTierId),
                              'practice',
                              mathProb!.id
                            )
                      }
                      className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 font-semibold shrink-0"
                    >
                      Retry
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 space-y-3">
          <div className="text-sm font-bold text-white">Logic Lab, Rating Maths &amp; Warmups</div>
          <div className="grid grid-cols-1 gap-2.5">
            <button
              onClick={() => onOpenLogic('proofs')}
              className="flex items-center justify-between rounded-xl bg-indigo-950/35 hover:bg-indigo-950/55 border border-indigo-500/35 px-4 py-3 text-left"
            >
              <div className="flex items-center gap-2.5">
                <Brain className="w-4 h-4 text-indigo-400" />
                <div>
                  <div className="text-xs font-semibold text-white">Logic &amp; Thinking Lab</div>
                  <div className="text-[11px] text-indigo-200/80">
                    {PROOF_CARDS.filter((p) => progress.completedChecks.includes(p.check.id)).length}/
                    {PROOF_CARDS.length} proofs • {progress.observationLog.length} insights logged
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-indigo-400" />
            </button>

            <button
              onClick={() => onOpenMath(MATH_TIERS[0].id, 'teach')}
              className="flex items-center justify-between rounded-xl bg-cyan-950/30 hover:bg-cyan-950/50 border border-cyan-500/30 px-4 py-3 text-left"
            >
              <div className="flex items-center gap-2.5">
                <Calculator className="w-4 h-4 text-cyan-400" />
                <div>
                  <div className="text-xs font-semibold text-white">CF Maths Studio (800 – 1900+)</div>
                  <div className="text-[11px] text-cyan-200/80">
                    {solvedMathCount} / {ALL_MATH_PROBLEMS.length} solved across 4 rating tiers
                  </div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-cyan-400" />
            </button>

            <button
              onClick={onOpenPlaylist}
              className="flex items-center justify-between rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 px-4 py-3 text-left"
            >
              <div className="flex items-center gap-2.5">
                <PlaySquare className="w-4 h-4 text-cyan-400" />
                <div>
                  <div className="text-xs font-semibold text-white">Love Babbar Playlist Map (1–149)</div>
                  <div className="text-[11px] text-slate-400">Every YouTube lecture mapped to your modules</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500" />
            </button>

            <button
              onClick={onOpenPatterns}
              className="flex items-center justify-between rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 px-4 py-3 text-left"
            >
              <div className="flex items-center gap-2.5">
                <Target className="w-4 h-4 text-emerald-400" />
                <div>
                  <div className="text-xs font-semibold text-white">Pattern Recognition Arena</div>
                  <div className="text-[11px] text-slate-400">Constraint-to-algorithm speed drills</div>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
