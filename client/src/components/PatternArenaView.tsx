import React, { useEffect, useState } from 'react';
import { Flame, RotateCcw, Target, Timer } from 'lucide-react';
import { PATTERN_ARENA_DRILLS } from '../data/patternArena';
import { UserProgress } from '../data/types';

interface Props {
  progress: UserProgress;
  onRecordAnswer: (correct: boolean) => void;
}

export const PatternArenaView: React.FC<Props> = ({ progress, onRecordAnswer }) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [sprintActive, setSprintActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);

  const drill = PATTERN_ARENA_DRILLS[idx % PATTERN_ARENA_DRILLS.length];

  useEffect(() => {
    if (!sprintActive) return;
    if (secondsLeft <= 0) {
      setSprintActive(false);
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [sprintActive, secondsLeft]);

  const choose = (optIdx: number) => {
    if (picked !== null) return;
    setPicked(optIdx);
    onRecordAnswer(optIdx === drill.correctIndex);
  };

  const nextDrill = () => {
    setPicked(null);
    setIdx((i) => (i + 1) % PATTERN_ARENA_DRILLS.length);
  };

  return (
    <div className="space-y-5 max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs text-rose-400 font-mono">
            <Target className="w-4 h-4" /> Rapid Intuition Training
          </div>
          <h2 className="text-2xl font-bold text-white mt-1">Pattern Recognition Arena</h2>
          <p className="text-sm text-slate-400">
            Spot the right algorithm, Big-O complexity, and trap edge case before writing a single line of code.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-amber-400" />
            Streak: <span className="text-white font-bold">{progress.patternArenaStats.currentStreak}</span> (Best:{' '}
            {progress.patternArenaStats.bestStreak})
          </div>
          <button
            onClick={() => {
              setSecondsLeft(60);
              setSprintActive((s) => !s);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
              sprintActive
                ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                : 'bg-slate-800 border-slate-700 text-slate-200'
            }`}
          >
            <Timer className="w-3.5 h-3.5" /> {sprintActive ? `${secondsLeft}s Sprint` : 'Start 60s Sprint'}
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
          <span>
            Drill {(idx % PATTERN_ARENA_DRILLS.length) + 1} / {PATTERN_ARENA_DRILLS.length}
          </span>
          <span className="text-cyan-300">Constraints: {drill.constraints}</span>
        </div>

        <h3 className="text-lg font-bold text-white">{drill.title}</h3>
        <p className="text-sm text-slate-200 leading-relaxed">{drill.summary}</p>

        <div className="space-y-2 pt-1">
          {drill.options.map((opt, optIdx) => {
            const isPicked = picked === optIdx;
            const isRight = optIdx === drill.correctIndex;
            return (
              <button
                key={optIdx}
                onClick={() => choose(optIdx)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-xs font-medium transition-colors ${
                  picked !== null
                    ? isRight
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : isPicked
                      ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                      : 'bg-slate-950 border-slate-800 text-slate-500'
                    : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-cyan-500/50'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
            <div className="text-emerald-300 font-mono font-semibold">Target Complexity: {drill.targetComplexity}</div>
            <p className="text-slate-300">{drill.explanation}</p>
            <div className="text-amber-300/90">
              <span className="font-semibold">Trap Edge Case: </span>
              {drill.trapEdgeCase}
            </div>
            <div className="pt-2 flex justify-end">
              <button
                onClick={nextDrill}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Next Drill →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
