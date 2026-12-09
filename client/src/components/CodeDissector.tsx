import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, List, Play, Terminal } from 'lucide-react';
import { CodeLineNote } from '../data/types';
import { RichText } from './RichText';
import { runJudge } from '../api';

interface Props {
  lessonId: string;
  codeLines?: CodeLineNote[];
  fallbackCode: string;
  sampleInput?: string;
}

export const CodeDissector: React.FC<Props> = ({ lessonId, codeLines, fallbackCode, sampleInput }) => {
  const lines: CodeLineNote[] = useMemo(() => {
    if (codeLines && codeLines.length > 0) return codeLines;
    return fallbackCode.split('\n').map((code) => ({
      code,
      meaning: 'Read this line carefully alongside the analogy above.',
    }));
  }, [codeLines, fallbackCode]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [stdinText, setStdinText] = useState(sampleInput ?? '');
  const [running, setRunning] = useState(false);
  const [liveOutput, setLiveOutput] = useState<string | null>(null);
  const [liveError, setLiveError] = useState<string | null>(null);

  useEffect(() => {
    setActiveIdx(0);
    setShowAll(false);
    setStdinText(sampleInput ?? '');
    setLiveOutput(null);
    setLiveError(null);
  }, [lessonId, sampleInput]);

  const fullCode = useMemo(() => lines.map((l) => l.code).join('\n'), [lines]);
  const isRunnable = /\bint\s+main\s*\(/.test(fullCode);
  const current = lines[Math.min(activeIdx, lines.length - 1)];

  const handleRunLive = async () => {
    setRunning(true);
    setLiveOutput(null);
    setLiveError(null);
    try {
      const res = await runJudge({ code: fullCode, customInput: stdinText, timeLimitMs: 2000 });
      if (res.verdict === 'CE') {
        setLiveError(res.rawError || 'Compilation error');
      } else if (res.customResult) {
        setLiveOutput(res.customResult.stdout || '(Program finished with empty output)');
        if (res.customResult.stderr) setLiveError(res.customResult.stderr);
      }
    } catch {
      setLiveError('Could not reach local g++ server on port 3001.');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
          Interactive Code Breakdown — Click Any Line
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAll((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium ${
              showAll
                ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
            }`}
          >
            <List className="w-3.5 h-3.5" /> {showAll ? 'Single-Line Focus' : 'Show All Lines Explained'}
          </button>
        </div>
      </div>

      {showAll ? (
        <div className="rounded-xl bg-slate-950 border border-slate-800 divide-y divide-slate-800/80 overflow-hidden">
          {lines.map((line, i) => (
            <div key={i} className="p-3 grid md:grid-cols-2 gap-3 items-start hover:bg-slate-900/40">
              <div className="font-mono text-xs flex items-start gap-2.5">
                <span className="text-slate-600 select-none w-5 text-right shrink-0">{i + 1}</span>
                <pre className="text-emerald-300 whitespace-pre-wrap break-words">{line.code || ' '}</pre>
              </div>
              <div className="text-xs space-y-1">
                <div className="text-slate-200 leading-relaxed">
                  <RichText text={line.meaning} />
                </div>
                {line.state && (
                  <div className="inline-block px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30 font-mono text-[11px] text-cyan-300">
                    {line.state}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-3 items-stretch">
          {/* Left: Clickable Code Lines */}
          <div className="lg:col-span-6 min-w-0 rounded-xl bg-slate-950 border border-slate-800 p-2 font-mono text-xs overflow-x-auto">
            {lines.map((line, i) => {
              const isActive = i === activeIdx;
              return (
                <button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-start gap-2.5 transition-colors ${
                    isActive
                      ? 'bg-cyan-500/20 border border-cyan-400/50 text-white'
                      : 'border border-transparent text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <span className={`select-none w-5 text-right shrink-0 ${isActive ? 'text-cyan-300 font-bold' : 'text-slate-600'}`}>
                    {i + 1}
                  </span>
                  <span className={`whitespace-pre ${isActive ? 'text-cyan-100 font-semibold' : 'text-emerald-300/90'}`}>
                    {line.code || ' '}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Plain English Explanation */}
          <div className="lg:col-span-6 min-w-0 rounded-xl bg-slate-950 border border-cyan-500/30 p-4 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-cyan-300">
                  Line {activeIdx + 1} of {lines.length}
                </span>
                <span className="text-[11px] text-slate-500">Click any line on the left</span>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto">
                {current.code.trim() || '(blank / closing block)'}
              </div>

              <div className="space-y-1">
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  What this line does (Plain English)
                </div>
                <p className="text-sm text-slate-100 leading-relaxed">
                  <RichText text={current.meaning} />
                </p>
              </div>

              {current.state && (
                <div className="p-2.5 rounded-lg bg-cyan-950/40 border border-cyan-500/30 font-mono text-xs text-cyan-200">
                  {current.state}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <button
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                disabled={activeIdx === 0}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs disabled:opacity-40 hover:bg-slate-700"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Prev Line
              </button>
              <button
                onClick={() => setActiveIdx((i) => Math.min(lines.length - 1, i + 1))}
                disabled={activeIdx >= lines.length - 1}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs disabled:opacity-40 hover:bg-cyan-400"
              >
                Next Line <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Optional Live Runner for standalone main() snippets */}
      {isRunnable && (
        <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-300 inline-flex items-center gap-1.5 font-medium">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" /> Test this example with real C++ (
              <code className="text-cyan-300 font-mono">g++</code>):
            </span>
            <button
              onClick={handleRunLive}
              disabled={running}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5" /> {running ? 'Running...' : 'Run Example Live'}
            </button>
          </div>

          {sampleInput !== undefined && (
            <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
              <div>
                <div className="text-[11px] text-slate-400 mb-1">Input given to program (editable):</div>
                <textarea
                  rows={2}
                  value={stdinText}
                  onChange={(e) => setStdinText(e.target.value)}
                  className="w-full p-2 rounded-lg bg-slate-900 border border-slate-700 font-mono text-xs text-slate-100"
                />
              </div>
              <div>
                <div className="text-[11px] text-slate-400 mb-1">Program Output:</div>
                <pre className="w-full min-h-[54px] p-2 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-300 whitespace-pre-wrap">
                  {liveOutput ?? liveError ?? '(Click "Run Example Live" to see output)'}
                </pre>
              </div>
            </div>
          )}

          {sampleInput === undefined && (liveOutput || liveError) && (
            <pre className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-300 whitespace-pre-wrap">
              {liveOutput ?? liveError}
            </pre>
          )}
        </div>
      )}
    </div>
  );
};
