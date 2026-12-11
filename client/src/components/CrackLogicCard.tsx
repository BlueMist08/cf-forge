import React, { useEffect, useState } from 'react';
import {
  BookmarkPlus,
  Brain,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lock,
  NotebookPen,
  Unlock,
} from 'lucide-react';
import { getCrackLogicForProblem } from '../data/logic/crackLogicMap';
import { ObservationEntry, PracticeProblem } from '../data/types';
import { RichText } from './RichText';

interface Props {
  problem: PracticeProblem;
  cracked: boolean;
  coldMode: boolean;
  lockEditor: boolean;
  onToggleLockEditor: () => void;
  onMarkCracked: (problemId: string) => void;
  onAddObservation: (entry: ObservationEntry) => void;
}

const OBSERVATION_CATEGORIES = [
  'Invariant / Parity',
  'Greedy / Sorting',
  'Binary Search',
  'Math / Mod',
  'Two Pointers',
  'DP / Graph',
  'Edge Case',
  'Other',
];

export const CrackLogicCard: React.FC<Props> = ({
  problem,
  cracked,
  coldMode,
  lockEditor,
  onToggleLockEditor,
  onMarkCracked,
  onAddObservation,
}) => {
  const steps = getCrackLogicForProblem(problem.id);

  const [pickedByStep, setPickedByStep] = useState<Record<number, number>>({});
  const [checklist, setChecklist] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [scratchText, setScratchText] = useState('');
  const [showQuickObs, setShowQuickObs] = useState(false);
  const [obsCategory, setObsCategory] = useState(OBSERVATION_CATEGORIES[0]);
  const [obsText, setObsText] = useState('');
  const [obsSavedToast, setObsSavedToast] = useState(false);

  useEffect(() => {
    setPickedByStep({});
    setChecklist([false, false, false]);
    setScratchText('');
    setShowQuickObs(false);
    setObsText('');
    setObsSavedToast(false);
  }, [problem.id]);

  const correctCount = steps
    ? steps.filter((s, idx) => pickedByStep[idx] === s.correctIndex).length
    : checklist.filter(Boolean).length;

  const handlePickOption = (stepIdx: number, optIdx: number) => {
    if (!steps) return;
    const next = { ...pickedByStep, [stepIdx]: optIdx };
    setPickedByStep(next);
    const allSolved = steps.every((s, idx) => next[idx] === s.correctIndex);
    if (allSolved && !cracked) {
      onMarkCracked(problem.id);
    }
  };

  const handleSaveObservation = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = obsText.trim();
    if (!clean) return;
    onAddObservation({
      id: `obs-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      problemRef: problem.title,
      category: obsCategory,
      observation: clean,
      createdAt: new Date().toISOString(),
    });
    setObsText('');
    setShowQuickObs(false);
    setObsSavedToast(true);
    setTimeout(() => setObsSavedToast(false), 2500);
  };

  return (
    <div
      className={`rounded-2xl border p-4 space-y-3 transition ${
        cracked
          ? 'bg-emerald-950/15 border-emerald-500/35'
          : 'bg-indigo-950/20 border-indigo-500/35'
      }`}
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Brain className={`w-4 h-4 ${cracked ? 'text-emerald-400' : 'text-indigo-300'}`} />
          <span className="text-xs font-bold uppercase tracking-wider text-white">
            Crack the Logic — Think Before Coding
          </span>
          {!coldMode && (
            <span
              className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                cracked
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                  : 'bg-indigo-500/15 border-indigo-400/30 text-indigo-200'
              }`}
            >
              {cracked ? 'Logic Cracked ✓' : `Step ${Math.min(3, correctCount)}/3`}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!coldMode && !cracked && (
            <button
              type="button"
              onClick={onToggleLockEditor}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition ${
                lockEditor
                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                  : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
              }`}
              title="Strict mode: keep the C++ editor locked until all 3 logic steps are cracked"
            >
              {lockEditor ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
              {lockEditor ? 'Editor Locked Until Cracked' : 'Lock Editor Until Cracked'}
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowScratchpad((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 hover:border-slate-500 text-[11px] text-slate-200"
          >
            <NotebookPen className="w-3 h-3 text-cyan-300" />
            Scratchpad
            {showScratchpad ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          <button
            type="button"
            onClick={() => setShowQuickObs((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-500/40 text-[11px] text-cyan-300 font-semibold"
          >
            <BookmarkPlus className="w-3 h-3" />
            + Log 1-Line Observation
          </button>
        </div>
      </div>

      {obsSavedToast && (
        <div className="rounded-lg bg-emerald-500/15 border border-emerald-500/40 px-3 py-1.5 text-xs text-emerald-200 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          Saved to your Missed Observation Log in Logic &amp; Thinking Lab!
        </div>
      )}

      {/* Optional Quick 1-Line Observation Form */}
      {showQuickObs && (
        <form
          onSubmit={handleSaveObservation}
          className="rounded-xl bg-slate-950/90 border border-cyan-500/30 p-3 space-y-2"
        >
          <div className="flex flex-wrap gap-2">
            <select
              value={obsCategory}
              onChange={(e) => setObsCategory(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200"
            >
              {OBSERVATION_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              value={obsText}
              onChange={(e) => setObsText(e.target.value)}
              placeholder={`e.g. "I missed that sorting doesn't break the answer on ${problem.title}"`}
              className="flex-1 min-w-0 sm:min-w-[220px] bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold"
            >
              Save
            </button>
          </div>
        </form>
      )}

      {/* Collapsible No-Keyboard Paper Scratchpad */}
      {showScratchpad && (
        <div className="space-y-1.5">
          <div className="text-[11px] text-slate-400">
            <RichText text="No-Keyboard Scratchpad — trace `n = 1, 2, 3`, invariants, or edge cases before typing C++:" />
          </div>
          <textarea
            value={scratchText}
            onChange={(e) => setScratchText(e.target.value)}
            rows={3}
            placeholder="Small test n=1, n=2, n=3 -> invariant/pattern -> edge case..."
            className="w-full rounded-xl bg-slate-950 border border-slate-800 p-2.5 font-mono text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
          />
        </div>
      )}

      {/* Pre-code Logic Steps (Hidden during Cold-Solve to stay 100% spoiler-free) */}
      {coldMode ? (
        <p className="text-xs text-slate-400">
          Cold-Solve Mode active: guided MCQs are hidden. Use the Scratchpad above for your first 10 minutes on paper!
        </p>
      ) : steps ? (
        <div className="grid lg:grid-cols-3 gap-3 pt-1">
          {steps.map((step, sIdx) => {
            const picked = pickedByStep[sIdx];
            const isRight = picked === step.correctIndex;
            return (
              <div
                key={sIdx}
                className={`rounded-xl border p-3 space-y-2 min-w-0 ${
                  isRight
                    ? 'bg-emerald-950/20 border-emerald-500/35'
                    : 'bg-slate-950/85 border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                    {sIdx + 1}. {step.stage}
                  </span>
                  {isRight && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>

                <div className="text-xs font-medium text-slate-100 leading-snug">
                  <RichText text={step.prompt} />
                </div>

                <div className="space-y-1.5">
                  {step.options.map((opt, oIdx) => {
                    const chosen = picked === oIdx;
                    const optIsCorrect = oIdx === step.correctIndex;
                    let cls =
                      'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600';
                    if (picked !== undefined) {
                      if (optIsCorrect) {
                        cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
                      } else if (chosen) {
                        cls = 'bg-rose-500/20 border-rose-400 text-rose-200';
                      }
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => handlePickOption(sIdx, oIdx)}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg border text-[11px] leading-snug transition break-words whitespace-normal ${cls}`}
                      >
                        <RichText text={opt} />
                      </button>
                    );
                  })}
                </div>

                {picked !== undefined && (
                  <div className="text-[11px] text-cyan-200/90 bg-slate-900/90 border border-slate-800 rounded-lg p-2">
                    <RichText text={step.explanation} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-200">
            {[
              '1. Trace Example 1 by hand on small numbers',
              `2. Match constraints (${problem.constraintsText}) to target O(...)`,
              '3. Note boundary/edge cases (min/max inputs, overflow, negatives, ties) in Scratchpad',
            ].map((label, idx) => {
              const checked = checklist[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    const next: [boolean, boolean, boolean] = [...checklist] as [
                      boolean,
                      boolean,
                      boolean,
                    ];
                    next[idx] = !next[idx];
                    setChecklist(next);
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition ${
                    checked
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded border flex items-center justify-center ${
                      checked
                        ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                        : 'border-slate-600 text-transparent'
                    }`}
                  >
                    <Check className="w-3 h-3" />
                  </span>
                  <span>
                    <RichText text={label} />
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onMarkCracked(problem.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
              cracked
                ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                : 'bg-indigo-500 hover:bg-indigo-400 text-slate-950'
            }`}
          >
            {cracked ? 'Logic Cracked ✓' : 'Mark Logic Cracked ✓'}
          </button>
        </div>
      )}
    </div>
  );
};
