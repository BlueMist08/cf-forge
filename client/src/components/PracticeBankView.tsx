import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  HelpCircle,
  Lightbulb,
  ShieldAlert,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import { ModuleDefinition, ObservationEntry, PracticeProblem, UserProgress } from '../data/types';
import { getProblemsForModule } from '../data/practice';
import { getPracticeProblemRating, getRatingBadgeClass } from '../data/cfRatings';
import { CrackLogicCard } from './CrackLogicCard';
import { CppEditorPanel } from './editor/CppEditorPanel';
import { RichText } from './RichText';
import { JudgeResponse } from '../api';

interface Props {
  module: ModuleDefinition;
  progress: UserProgress;
  selectedProblemId?: string;
  initialColdMode?: boolean;
  onSelectProblem: (problemId: string) => void;
  onUpdateDraft: (problemKey: string, code: string) => void;
  onSolveProblem: (payload: {
    problemId: string;
    coldMode: boolean;
    timeSec: number;
    usedHints: number;
    skippedToCode: boolean;
    attempts: number;
  }) => void;
  onFailedAttempt: (problemId: string, verdict: string) => void;
  onCrackLogic: (problemId: string) => void;
  onAddObservation: (entry: ObservationEntry) => void;
}

export const PracticeBankView: React.FC<Props> = ({
  module,
  progress,
  selectedProblemId,
  initialColdMode = false,
  onSelectProblem,
  onUpdateDraft,
  onSolveProblem,
  onFailedAttempt,
  onCrackLogic,
  onAddObservation,
}) => {
  const problems: PracticeProblem[] = getProblemsForModule(module.id);
  const activeProblem =
    problems.find((p) => p.id === selectedProblemId) ?? problems[0];

  const [coldMode, setColdMode] = useState(initialColdMode);
  const [lockEditor, setLockEditor] = useState(false);
  const [revealedHintCount, setRevealedHintCount] = useState(0);
  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [solvedBanner, setSolvedBanner] = useState<string | null>(null);

  useEffect(() => {
    setColdMode(initialColdMode);
  }, [initialColdMode, module.id]);

  useEffect(() => {
    setRevealedHintCount(0);
    setShowWalkthrough(false);
    setAttempts(0);
    setElapsedSec(0);
    setSolvedBanner(null);
  }, [activeProblem?.id, coldMode]);

  useEffect(() => {
    const id = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [activeProblem?.id, coldMode]);

  if (!activeProblem) {
    return <div className="text-sm text-slate-400">No practice problems found for this module.</div>;
  }

  const solvedCount = problems.filter((p) => Boolean(progress.solvedLabs[p.id])).length;
  const activeRating = getPracticeProblemRating(activeProblem);
  const activeIdx = Math.max(0, problems.findIndex((p) => p.id === activeProblem.id));
  const nextUnsolved = (() => {
    for (let step = 1; step < problems.length; step++) {
      const candidate = problems[(activeIdx + step) % problems.length];
      if (!progress.solvedLabs[candidate.id]) return candidate;
    }
    return undefined;
  })();
  const draftKey = coldMode ? `${activeProblem.id}__cold` : activeProblem.id;
  const formatClock = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  const handleJudgeResult = (res: JudgeResponse) => {
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (res.verdict === 'AC') {
      setSolvedBanner(
        coldMode
          ? `COLD-SOLVED in ${Math.floor(elapsedSec / 60)}m ${elapsedSec % 60}s!`
          : 'ACCEPTED (AC)! All visible and hidden edge-case tests passed.'
      );
      onSolveProblem({
        problemId: activeProblem.id,
        coldMode,
        timeSec: elapsedSec,
        usedHints: revealedHintCount,
        skippedToCode: false,
        attempts: nextAttempts,
      });
    } else if (res.verdict === 'WA' || res.verdict === 'TLE' || res.verdict === 'RE') {
      onFailedAttempt(activeProblem.id, res.verdict);
    }
  };

  return (
    <div className="space-y-5">
      {/* 10-Question Selector Strip */}
      <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
            Practice Bank — {problems.length} Original Problems (Non-Codeforces)
          </span>
          <span className="text-xs font-mono text-emerald-300">
            {solvedCount} / {problems.length} Solved
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {problems.map((p) => {
            const isSelected = p.id === activeProblem.id;
            const isSolved = Boolean(progress.solvedLabs[p.id]);
            const isCold = Boolean(progress.coldSolved[p.id]);
            return (
              <button
                key={p.id}
                onClick={() => onSelectProblem(p.id)}
                className={`text-left p-2.5 rounded-xl border transition-all flex flex-col justify-between gap-1.5 min-w-0 ${
                  isSelected
                    ? 'bg-cyan-500/20 border-cyan-400 text-white'
                    : isSolved
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-slate-200 hover:border-emerald-400'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                  <div className="flex items-center gap-1 min-w-0">
                    <span
                      className={`px-1.5 py-0.5 rounded shrink-0 ${
                        p.difficulty === 'Warmup'
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : p.difficulty === 'Core'
                          ? 'bg-cyan-500/15 text-cyan-300'
                          : 'bg-amber-500/15 text-amber-300'
                      }`}
                    >
                      #{p.order} {p.difficulty}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded border text-[10px] font-semibold shrink-0 ${getRatingBadgeClass(getPracticeProblemRating(p))}`}
                    >
                      ~{getPracticeProblemRating(p)}
                    </span>
                  </div>
                  {isCold ? (
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  ) : isSolved ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : null}
                </div>
                <div className="text-xs font-semibold line-clamp-2 leading-snug">{p.title}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Problem Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Problem {activeProblem.order} of {problems.length} • {activeProblem.difficulty}
            </span>
            <span className={`px-2 py-0.5 rounded border font-semibold ${getRatingBadgeClass(activeRating)}`}>
              ~CF {activeRating}
            </span>
            <span className="text-slate-400">{activeProblem.playlistRef}</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1.5">{activeProblem.title}</h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-slate-300">
            <Timer className="w-3.5 h-3.5 text-cyan-400" /> {formatClock(elapsedSec)}
          </div>
          <button
            onClick={() => setColdMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              coldMode
                ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            {coldMode ? 'Cold-Solve Active (No Hints)' : 'Cold-Solve Mode'}
          </button>
        </div>
      </div>

      {solvedBanner && (
        <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{solvedBanner}</span>
          </div>
          {nextUnsolved ? (
            <button
              type="button"
              onClick={() => onSelectProblem(nextUnsolved.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-bold transition-colors"
            >
              Next Unsolved (#{nextUnsolved.order}) <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-xs text-emerald-200">
              All {problems.length} solved!
            </span>
          )}
        </div>
      )}

      {/* Statement, I/O & Examples */}
      <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4 space-y-3 min-w-0">
        <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line break-words">
          <RichText text={activeProblem.statement} />
        </p>
        <div className="grid md:grid-cols-3 gap-3 text-xs pt-1">
          <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 min-w-0 break-words">
            <div className="text-slate-500 font-semibold mb-1">Input</div>
            <div className="text-slate-300">
              <RichText text={activeProblem.inputFormat} />
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 min-w-0 break-words">
            <div className="text-slate-500 font-semibold mb-1">Output</div>
            <div className="text-slate-300">
              <RichText text={activeProblem.outputFormat} />
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 min-w-0 break-words">
            <div className="text-slate-500 font-semibold mb-1">Constraints</div>
            <div className="font-mono text-cyan-300 break-words">{activeProblem.constraintsText}</div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-3 pt-1">
          {activeProblem.examples.map((ex, i) => (
            <div key={i} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs space-y-1 min-w-0 overflow-x-auto">
              <div className="text-slate-500">Example {i + 1}</div>
              <div className="text-slate-300">
                <span className="text-slate-500">In: </span>
                <pre className="inline whitespace-pre-wrap">{ex.input}</pre>
              </div>
              <div className="text-emerald-300">
                <span className="text-slate-500">Out: </span>
                <pre className="inline whitespace-pre-wrap">{ex.output}</pre>
              </div>
              {ex.note && <div className="text-[11px] font-sans text-slate-400 pt-1">{ex.note}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* On-Demand Progressive Hints & Logic Walkthrough (hidden in Cold-Solve) */}
      {!coldMode && (
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4" /> Stuck? Reveal hints one at a time (optional)
            </span>
            <div className="flex flex-wrap gap-2">
              {revealedHintCount < activeProblem.hints.length && (
                <button
                  onClick={() => setRevealedHintCount((c) => c + 1)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs font-semibold hover:bg-amber-500/25"
                >
                  <Lightbulb className="w-3.5 h-3.5" /> Reveal Hint {revealedHintCount + 1} of {activeProblem.hints.length}
                </button>
              )}
              <button
                onClick={() => setShowWalkthrough((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium hover:bg-slate-700"
              >
                <Eye className="w-3.5 h-3.5" /> {showWalkthrough ? 'Hide Logic Walkthrough' : 'Show Logic Walkthrough'}
              </button>
            </div>
          </div>

          {revealedHintCount > 0 && (
            <div className="space-y-2">
              {activeProblem.hints.slice(0, revealedHintCount).map((h, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-amber-950/25 border border-amber-500/30 text-xs text-amber-100">
                  <span className="font-semibold text-amber-300">Hint {i + 1}: </span>
                  <RichText text={h} />
                </div>
              ))}
            </div>
          )}

          {showWalkthrough && (
            <div className="p-3 rounded-lg bg-cyan-950/25 border border-cyan-500/30 space-y-1.5">
              <div className="text-xs font-semibold text-cyan-300">Step-by-Step Logic Walkthrough</div>
              <ol className="list-decimal list-inside space-y-1 text-xs text-slate-200">
                {activeProblem.logicWalkthrough.map((step, i) => (
                  <li key={i}>
                    <RichText text={step} />
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      )}

      {/* Crack the Logic Pre-Code Trainer */}
      <CrackLogicCard
        problem={activeProblem}
        cracked={progress.crackedLogicIds.includes(activeProblem.id)}
        coldMode={coldMode}
        lockEditor={lockEditor}
        onToggleLockEditor={() => setLockEditor((v) => !v)}
        onMarkCracked={onCrackLogic}
        onAddObservation={onAddObservation}
      />

      {/* C++ Editor + Local g++ Judge */}
      <div className="relative">
        {lockEditor && !coldMode && !progress.crackedLogicIds.includes(activeProblem.id) && (
          <div className="absolute inset-0 z-10 rounded-xl bg-slate-950/90 backdrop-blur-[2px] border border-amber-500/40 flex flex-col items-center justify-center p-6 text-center gap-3">
            <div className="text-sm font-bold text-amber-200">
              Editor Locked — Crack the Logic Above First!
            </div>
            <p className="text-xs text-slate-400 max-w-md">
              Answer the 3 thinking steps (or finish the guided checklist) above before touching the keyboard.
            </p>
            <button
              type="button"
              onClick={() => setLockEditor(false)}
              className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200"
            >
              Unlock Editor Anyway
            </button>
          </div>
        )}
        <CppEditorPanel
          key={`${activeProblem.id}-${coldMode ? 'cold' : 'guided'}`}
          problemId={activeProblem.id}
          problemTitle={activeProblem.title}
          constraintsText={activeProblem.constraintsText}
          starterCode={
            coldMode
              ? `#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    \n    return 0;\n}`
              : activeProblem.starterCode
          }
          cpTemplateCode={activeProblem.cpTemplateCode}
          initialDraft={progress.drafts[draftKey]}
          testCases={activeProblem.testCases}
          timeLimitMs={activeProblem.timeLimitMs}
          coldSolveMode={coldMode}
          cpTemplateUnlocked={progress.settings.cpTemplateUnlocked}
          geminiApiKey={progress.settings.geminiApiKey}
          onCodeChange={(c) => onUpdateDraft(draftKey, c)}
          onJudgeResult={handleJudgeResult}
        />
      </div>
    </div>
  );
};
