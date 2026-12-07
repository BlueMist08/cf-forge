import React, { useEffect, useState } from 'react';
import { Brain, CheckCircle2, Compass, FastForward, Lightbulb, ShieldAlert, Timer } from 'lucide-react';
import { ThinkingProblem, UserProgress } from '../data/types';
import { CppEditorPanel } from './editor/CppEditorPanel';
import { RichText } from './RichText';
import { JudgeResponse } from '../api';

interface Props {
  problem: ThinkingProblem;
  progress: UserProgress;
  initialColdMode?: boolean;
  onUpdateDraft: (problemId: string, code: string) => void;
  onSolveProblem: (payload: {
    problemId: string;
    coldMode: boolean;
    timeSec: number;
    usedHints: number;
    skippedToCode: boolean;
    attempts: number;
  }) => void;
  onFailedAttempt: (problemId: string, verdict: string) => void;
}

export const ThinkingLab: React.FC<Props> = ({
  problem,
  progress,
  initialColdMode = false,
  onUpdateDraft,
  onSolveProblem,
  onFailedAttempt,
}) => {
  const [coldMode, setColdMode] = useState(initialColdMode);
  const [stage, setStage] = useState<1 | 2 | 3 | 4>(initialColdMode ? 4 : 1);
  const [lastGuidedStage, setLastGuidedStage] = useState<1 | 2 | 3 | 4>(1);
  const [stage1Choice, setStage1Choice] = useState<number | null>(null);
  const [dryAnswers, setDryAnswers] = useState<Record<number, number>>({});
  const [obsAnswers, setObsAnswers] = useState<Record<string, number>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [scratchNotes, setScratchNotes] = useState('');
  const [highlightedIdx, setHighlightedIdx] = useState<number[]>([]);
  const [skippedToCode, setSkippedToCode] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [solvedBanner, setSolvedBanner] = useState<string | null>(null);

  useEffect(() => {
    setColdMode(initialColdMode);
    setStage(initialColdMode ? 4 : 1);
    setLastGuidedStage(1);
    setStage1Choice(null);
    setDryAnswers({});
    setObsAnswers({});
    setRevealedHints({});
    setSkippedToCode(false);
    setAttempts(0);
    setElapsedSec(0);
    setSolvedBanner(null);
    setHighlightedIdx([]);
  }, [problem.id, initialColdMode]);

  useEffect(() => {
    const id = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [problem.id, coldMode]);

  const usedHintCount = Object.values(revealedHints).filter(Boolean).length;
  const stage1Passed = stage1Choice === problem.stage1Constraints.correctIndex;
  const stage2Passed = problem.stage2DryRun.stepQuestions.every(
    (q, idx) => dryAnswers[idx] === q.correctIndex
  );
  const stage3Passed = problem.stage3Observations.every(
    (o) => obsAnswers[o.id] === o.correctIndex
  );

  const handleJudgeResult = (res: JudgeResponse) => {
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (res.verdict === 'AC') {
      setSolvedBanner(
        coldMode
          ? `COLD-SOLVED in ${Math.floor(elapsedSec / 60)}m ${elapsedSec % 60}s! Mastery upgraded.`
          : 'ACCEPTED (AC)! Logic + Implementation verified.'
      );
      onSolveProblem({
        problemId: problem.id,
        coldMode,
        timeSec: elapsedSec,
        usedHints: usedHintCount,
        skippedToCode,
        attempts: nextAttempts,
      });
    } else if (res.verdict === 'WA' || res.verdict === 'TLE' || res.verdict === 'RE') {
      onFailedAttempt(problem.id, res.verdict);
    }
  };

  const toggleIdx = (i: number) => {
    setHighlightedIdx((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  };

  const setGuidedStage = (s: 1 | 2 | 3 | 4) => {
    setLastGuidedStage(s);
    setStage(s);
  };

  const draftKey = coldMode ? `${problem.id}__cold` : problem.id;

  const formatClock = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              CF ~{problem.cfRating}
            </span>
            <span className="text-slate-400">{problem.playlistRef}</span>
            {problem.tags.map((t) => (
              <span key={t} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                #{t}
              </span>
            ))}
          </div>
          <h2 className="text-xl font-bold text-white mt-1.5">{problem.title}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-slate-300">
            <Timer className="w-3.5 h-3.5 text-cyan-400" /> {formatClock(elapsedSec)}
          </div>
          <button
            onClick={() => {
              const nextCold = !coldMode;
              if (nextCold && !coldMode) {
                setLastGuidedStage(stage);
              }
              setColdMode(nextCold);
              setStage(nextCold ? 4 : lastGuidedStage);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              coldMode
                ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            {coldMode ? 'Cold-Solve Active (No Hints)' : 'Switch to Cold-Solve'}
          </button>
          {!coldMode && stage < 4 && (
            <button
              onClick={() => {
                setSkippedToCode(true);
                setGuidedStage(4);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-xs hover:bg-indigo-500/30"
            >
              <FastForward className="w-3.5 h-3.5" /> I Got It — Jump to Code
            </button>
          )}
        </div>
      </div>

      {solvedBanner && (
        <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 flex items-center gap-2 text-sm font-semibold">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{solvedBanner}</span>
        </div>
      )}

      {/* Problem Statement */}
      <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4 space-y-3">
        <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line">
          <RichText text={problem.statement} />
        </p>
        <div className="grid md:grid-cols-3 gap-3 text-xs pt-1">
          <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
            <div className="text-slate-500 font-semibold mb-1">Input</div>
            <div className="text-slate-300">
              <RichText text={problem.inputFormat} />
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
            <div className="text-slate-500 font-semibold mb-1">Output</div>
            <div className="text-slate-300">
              <RichText text={problem.outputFormat} />
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
            <div className="text-slate-500 font-semibold mb-1">Constraints</div>
            <div className="font-mono text-cyan-300">{problem.constraintsText}</div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-3 pt-1">
          {problem.examples.map((ex, i) => (
            <div key={i} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs space-y-1">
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

      {/* 4-Stage Stepper (hidden in Cold-Solve Mode) */}
      {!coldMode && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            { num: 1 as const, label: '1. Constraint -> Big-O', done: stage1Passed },
            { num: 2 as const, label: '2. Dry-Run Scratchpad', done: stage2Passed },
            { num: 3 as const, label: '3. Observation Ladder', done: stage3Passed },
            { num: 4 as const, label: '4. C++ Code & Judge', done: Boolean(progress.solvedLabs[problem.id]) },
          ].map((s) => (
            <button
              key={s.num}
              onClick={() => setGuidedStage(s.num)}
              className={`px-3 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
                stage === s.num
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : s.done
                  ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>{s.label}</span>
              {s.done && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
            </button>
          ))}
        </div>
      )}

      {/* Stage 1: Constraint Decoder */}
      {!coldMode && stage === 1 && (
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-5 space-y-4">
          <div className="flex items-center gap-2 text-cyan-300 font-semibold text-sm">
            <Compass className="w-4 h-4" /> Stage 1: Decode Constraints Before Thinking of Code
          </div>
          <p className="text-sm text-slate-100">
            <RichText text={problem.stage1Constraints.question} />
          </p>
          <div className="space-y-2">
            {problem.stage1Constraints.options.map((opt, idx) => {
              const picked = stage1Choice === idx;
              const correct = idx === problem.stage1Constraints.correctIndex;
              return (
                <button
                  key={idx}
                  onClick={() => setStage1Choice(idx)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs ${
                    picked
                      ? correct
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                        : 'bg-rose-500/20 border-rose-400 text-rose-200'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <RichText text={opt} />
                </button>
              );
            })}
          </div>
          {stage1Choice !== null && (
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs space-y-1.5">
              <div className="text-emerald-300 font-mono font-semibold">
                Target Budget: {problem.stage1Constraints.targetComplexity}
              </div>
              <p className="text-slate-300">
                <RichText text={problem.stage1Constraints.explanation} />
              </p>
              <p className="text-amber-300/90">
                Type tip: <RichText text={problem.stage1Constraints.dataTypeTip} />
              </p>
            </div>
          )}
          <div className="flex justify-end">
            <button
              onClick={() => setGuidedStage(2)}
              className="px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400"
            >
              Next: Dry-Run Scratchpad →
            </button>
          </div>
        </div>
      )}

      {/* Stage 2: Interactive Dry-Run Scratchpad */}
      {!coldMode && stage === 2 && (
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-5 space-y-4">
          <div className="flex items-center gap-2 text-cyan-300 font-semibold text-sm">
            <Brain className="w-4 h-4" /> Stage 2: Interactive Dry-Run &amp; Paper Scratchpad
          </div>
          <p className="text-sm text-slate-200">
            <RichText text={problem.stage2DryRun.prompt} />
          </p>

          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
            <div className="text-[11px] text-slate-400 font-mono">
              {problem.stage2DryRun.targetLabel || 'Click elements to mark/highlight during your manual trace:'}
            </div>
            <div className="flex flex-wrap gap-2">
              {problem.stage2DryRun.initialArray.map((val, i) => {
                const active = highlightedIdx.includes(i);
                return (
                  <button
                    key={i}
                    onClick={() => toggleIdx(i)}
                    className={`px-3 py-2 rounded-lg border font-mono text-sm transition-all ${
                      active
                        ? 'bg-cyan-500/25 border-cyan-400 text-cyan-100 font-bold'
                        : 'bg-slate-900 border-slate-700 text-slate-300'
                    }`}
                  >
                    <span className="text-[10px] text-slate-500 mr-1.5">[{i}]</span>
                    {val}
                  </button>
                );
              })}
            </div>
            <textarea
              value={scratchNotes}
              onChange={(e) => setScratchNotes(e.target.value)}
              rows={2}
              placeholder="Jot down your pattern or boundary trace here..."
              className="w-full mt-2 p-2.5 rounded bg-slate-900 border border-slate-800 text-xs font-mono text-slate-200"
            />
          </div>

          {problem.stage2DryRun.stepQuestions.map((q, qIdx) => {
            const picked = dryAnswers[qIdx];
            return (
              <div key={qIdx} className="space-y-2">
                <p className="text-xs font-semibold text-slate-100">
                  <RichText text={q.prompt} />
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt, optIdx) => (
                    <button
                      key={optIdx}
                      onClick={() => setDryAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))}
                      className={`text-left px-3 py-2 rounded-lg border text-xs ${
                        picked === optIdx
                          ? optIdx === q.correctIndex
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                            : 'bg-rose-500/20 border-rose-400 text-rose-200'
                          : 'bg-slate-950 border-slate-800 text-slate-300'
                      }`}
                    >
                      <RichText text={opt} />
                    </button>
                  ))}
                </div>
                {picked !== undefined && (
                  <p className="text-xs text-slate-300">
                    <RichText text={q.explanation} />
                  </p>
                )}
              </div>
            );
          })}

          <div className="flex justify-between">
            <button onClick={() => setGuidedStage(1)} className="px-3 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs">
              ← Back
            </button>
            <button
              onClick={() => setGuidedStage(3)}
              className="px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400"
            >
              Next: Observation Ladder →
            </button>
          </div>
        </div>
      )}

      {/* Stage 3: Socratic Observation Ladder */}
      {!coldMode && stage === 3 && (
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-5 space-y-4">
          <div className="flex items-center gap-2 text-cyan-300 font-semibold text-sm">
            <Lightbulb className="w-4 h-4" /> Stage 3: Deduce the Core Observation &amp; Invariant
          </div>

          {problem.stage3Observations.map((obs, idx) => {
            const picked = obsAnswers[obs.id];
            const isCorrect = picked === obs.correctIndex;
            return (
              <div key={obs.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-400">Observation {idx + 1}</span>
                  <button
                    onClick={() => setRevealedHints((p) => ({ ...p, [obs.id]: !p[obs.id] }))}
                    className="text-xs text-amber-300 hover:underline"
                  >
                    {revealedHints[obs.id] ? 'Hide Hint' : 'Need a small nudge?'}
                  </button>
                </div>
                {revealedHints[obs.id] && (
                  <div className="p-2 rounded bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200">
                    Hint: <RichText text={obs.hint} />
                  </div>
                )}
                <p className="text-sm text-slate-100">
                  <RichText text={obs.prompt} />
                </p>
                <div className="space-y-2">
                  {obs.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      onClick={() => setObsAnswers((p) => ({ ...p, [obs.id]: oIdx }))}
                      className={`w-full text-left px-3 py-2 rounded-lg border text-xs ${
                        picked === oIdx
                          ? oIdx === obs.correctIndex
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                            : 'bg-rose-500/20 border-rose-400 text-rose-200'
                          : 'bg-slate-900 border-slate-800 text-slate-300'
                      }`}
                    >
                      <RichText text={opt} />
                    </button>
                  ))}
                </div>
                {isCorrect && (
                  <div className="p-2.5 rounded bg-emerald-950/30 border border-emerald-500/30 text-xs text-emerald-200">
                    Takeaway locked: <RichText text={obs.takeaway} />
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex justify-between">
            <button onClick={() => setGuidedStage(2)} className="px-3 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs">
              ← Back
            </button>
            <button
              onClick={() => setGuidedStage(4)}
              className="px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400"
            >
              Unlock C++ Editor &amp; Test Suite →
            </button>
          </div>
        </div>
      )}

      {/* Stage 4: C++ Editor + Local g++ Judge */}
      {(coldMode || stage === 4) && (
        <div className="space-y-3">
          {!coldMode && stage3Passed && (
            <div className="p-3 rounded-xl bg-slate-900/70 border border-cyan-500/30 text-xs text-cyan-200">
              <span className="font-semibold">Your Blueprint: </span>
              <RichText text={problem.stage3Observations.map((o) => o.takeaway).join(' • ')} />
            </div>
          )}

          <CppEditorPanel
            key={`${problem.id}-${coldMode ? 'cold' : 'guided'}`}
            problemId={problem.id}
            problemTitle={problem.title}
            constraintsText={problem.constraintsText}
            starterCode={
              coldMode
                ? `#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    \n    return 0;\n}`
                : problem.starterCode
            }
            cpTemplateCode={problem.cpTemplateCode}
            initialDraft={progress.drafts[draftKey]}
            testCases={problem.testCases}
            timeLimitMs={problem.timeLimitMs}
            coldSolveMode={coldMode}
            cpTemplateUnlocked={progress.settings.cpTemplateUnlocked}
            geminiApiKey={progress.settings.geminiApiKey}
            onCodeChange={(c) => onUpdateDraft(draftKey, c)}
            onJudgeResult={handleJudgeResult}
          />
        </div>
      )}
    </div>
  );
};
