import React, { useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { cpp } from '@codemirror/lang-cpp';
import { oneDark } from '@codemirror/theme-one-dark';
import { Play, Terminal, CheckCircle2, XCircle, Clock, AlertTriangle, Sparkles, Zap, RotateCcw } from 'lucide-react';
import { TestCase } from '../../data/types';
import { askSocraticCoach, JudgeResponse, runJudge } from '../../api';
import { RichText } from '../RichText';

interface Props {
  problemId: string;
  problemTitle: string;
  constraintsText: string;
  starterCode: string;
  cpTemplateCode?: string;
  initialDraft?: string;
  testCases: TestCase[];
  timeLimitMs?: number;
  coldSolveMode?: boolean;
  cpTemplateUnlocked?: boolean;
  geminiApiKey?: string;
  onCodeChange: (code: string) => void;
  onJudgeResult: (res: JudgeResponse) => void;
}

export const CppEditorPanel: React.FC<Props> = ({
  problemTitle,
  constraintsText,
  starterCode,
  cpTemplateCode,
  initialDraft,
  testCases,
  timeLimitMs = 2000,
  coldSolveMode = false,
  cpTemplateUnlocked = false,
  geminiApiKey,
  onCodeChange,
  onJudgeResult,
}) => {
  const [code, setCode] = useState(initialDraft || starterCode);
  const [customInput, setCustomInput] = useState(testCases[0]?.input ?? '');
  const [running, setRunning] = useState(false);
  const [judgeRes, setJudgeRes] = useState<JudgeResponse | null>(null);
  const [activeTab, setActiveTab] = useState<'tests' | 'custom' | 'coach'>('tests');
  const [coachQuestion, setCoachQuestion] = useState('');
  const [coachReply, setCoachReply] = useState<string | null>(null);
  const [coachLoading, setCoachLoading] = useState(false);

  const handleCodeEdit = (val: string) => {
    setCode(val);
    onCodeChange(val);
  };

  const handleRunAll = async () => {
    setRunning(true);
    setActiveTab('tests');
    try {
      const res = await runJudge({ code, testCases, timeLimitMs });
      setJudgeRes(res);
      onJudgeResult(res);
    } catch {
      setJudgeRes({
        verdict: 'CE',
        rawError: 'Could not reach local g++ judge server on port 3001.',
      });
    } finally {
      setRunning(false);
    }
  };

  const handleRunCustom = async () => {
    setRunning(true);
    setActiveTab('custom');
    try {
      const res = await runJudge({ code, customInput, timeLimitMs });
      setJudgeRes(res);
    } finally {
      setRunning(false);
    }
  };

  const handleAskCoach = async () => {
    setCoachLoading(true);
    setActiveTab('coach');
    try {
      const failing = judgeRes?.results?.find((r) => r.verdict !== 'AC');
      const res = await askSocraticCoach({
        problemTitle,
        constraints: constraintsText,
        userCode: code,
        verdict: judgeRes?.verdict,
        failingInput: failing?.hidden ? undefined : failing?.input,
        userOutput: failing?.hidden ? undefined : failing?.actualOutput,
        expectedOutput: failing?.hidden ? undefined : failing?.expectedOutput,
        userQuestion: coachQuestion,
        geminiApiKey,
      });
      setCoachReply(res.reply);
    } finally {
      setCoachLoading(false);
    }
  };

  return (
    <div className="space-y-3 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleCodeEdit(starterCode)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Starter
          </button>
          {!coldSolveMode && cpTemplateUnlocked && cpTemplateCode && (
            <button
              onClick={() =>
                handleCodeEdit(`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    return 0;
}`)
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 hover:bg-indigo-500/30 text-xs"
            >
              <Zap className="w-3.5 h-3.5" /> Load CP Fast Template
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleRunCustom}
            disabled={running}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 disabled:opacity-50"
          >
            <Terminal className="w-3.5 h-3.5" /> Run Custom
          </button>
          <button
            onClick={handleRunAll}
            disabled={running}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5" /> {running ? 'Compiling & Running...' : 'Compile & Judge (g++)'}
          </button>
        </div>
      </div>

      <div className="rounded-xl overflow-hidden border border-slate-800 min-w-0">
        <CodeMirror
          value={code}
          height="320px"
          theme={oneDark}
          extensions={[cpp()]}
          onChange={handleCodeEdit}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLine: true,
            autocompletion: !coldSolveMode,
            bracketMatching: true,
          }}
        />
      </div>

      {/* Output / Custom / Coach Tabs */}
      <div className="rounded-xl bg-slate-950 border border-slate-800 overflow-hidden min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-3 bg-slate-900/60">
          <div className="flex flex-wrap gap-1">
            <button
              onClick={() => setActiveTab('tests')}
              className={`px-3 py-2 text-xs font-medium border-b-2 ${
                activeTab === 'tests' ? 'border-cyan-400 text-cyan-300' : 'border-transparent text-slate-400'
              }`}
            >
              Judge Verdicts ({testCases.length})
            </button>
            <button
              onClick={() => setActiveTab('custom')}
              className={`px-3 py-2 text-xs font-medium border-b-2 ${
                activeTab === 'custom' ? 'border-cyan-400 text-cyan-300' : 'border-transparent text-slate-400'
              }`}
            >
              Custom Input
            </button>
            {!coldSolveMode && (
              <button
                onClick={() => setActiveTab('coach')}
                className={`px-3 py-2 text-xs font-medium border-b-2 inline-flex items-center gap-1 ${
                  activeTab === 'coach' ? 'border-amber-400 text-amber-300' : 'border-transparent text-slate-400'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" /> Socratic Coach
              </button>
            )}
          </div>

          {judgeRes && judgeRes.verdict !== 'OK' && (
            <span
              className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${
                judgeRes.verdict === 'AC'
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : judgeRes.verdict === 'WA'
                  ? 'bg-rose-500/20 text-rose-300'
                  : 'bg-amber-500/20 text-amber-300'
              }`}
            >
              {judgeRes.verdict}
              {judgeRes.totalCount ? ` (${judgeRes.passedCount}/${judgeRes.totalCount})` : ''}
              {judgeRes.maxTimeMs !== undefined ? ` • ${judgeRes.maxTimeMs}ms` : ''}
            </span>
          )}
        </div>

        <div className="p-4 text-xs">
          {activeTab === 'tests' && (
            <div className="space-y-3">
              {!judgeRes && <p className="text-slate-500">Click "Compile &amp; Judge (g++)" to run your C++20 code against all visible + hidden edge-case tests.</p>}

              {judgeRes?.verdict === 'CE' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-amber-300 font-semibold">
                    <AlertTriangle className="w-4 h-4" /> Compilation Error
                  </div>
                  {!coldSolveMode && judgeRes.friendlyTips && judgeRes.friendlyTips.length > 0 && (
                    <div className="space-y-2">
                      {judgeRes.friendlyTips.map((tip, i) => (
                        <div key={i} className="p-2.5 rounded-lg bg-amber-950/30 border border-amber-500/30 text-amber-100">
                          <div className="font-semibold">
                            {tip.line ? `Line ${tip.line}: ` : ''}
                            {tip.title}
                          </div>
                          <div className="text-amber-200/80 mt-0.5">{tip.explanation}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  <pre className="p-3 rounded bg-slate-900 border border-slate-800 text-rose-300 font-mono overflow-x-auto whitespace-pre-wrap">
                    {judgeRes.rawError}
                  </pre>
                </div>
              )}

              {judgeRes?.results && (
                <div className="space-y-2">
                  {judgeRes.results.map((r) => (
                    <div
                      key={r.id}
                      className={`p-3 rounded-lg border ${
                        r.verdict === 'AC'
                          ? 'bg-emerald-950/20 border-emerald-500/30'
                          : 'bg-rose-950/20 border-rose-500/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 font-medium">
                          {r.verdict === 'AC' ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : r.verdict === 'TLE' ? (
                            <Clock className="w-4 h-4 text-amber-400" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-400" />
                          )}
                          <span>{r.name}</span>
                        </div>
                        <span className="font-mono text-slate-400">
                          {r.verdict} • {r.timeMs}ms
                        </span>
                      </div>

                      {r.verdict !== 'AC' && (
                        <div className="grid md:grid-cols-3 gap-2 mt-2 font-mono text-[11px]">
                          <div className="p-2 rounded bg-slate-900/90">
                            <div className="text-slate-500 mb-1">Input</div>
                            <pre className="whitespace-pre-wrap text-slate-200">{r.input}</pre>
                          </div>
                          <div className="p-2 rounded bg-slate-900/90">
                            <div className="text-slate-500 mb-1">Your Output</div>
                            <pre className="whitespace-pre-wrap text-rose-300">{r.actualOutput || (r.verdict === 'TLE' ? '[Timed out]' : '[Empty]')}</pre>
                          </div>
                          <div className="p-2 rounded bg-slate-900/90">
                            <div className="text-slate-500 mb-1">Expected Output</div>
                            <pre className="whitespace-pre-wrap text-emerald-300">{r.expectedOutput}</pre>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'custom' && (
            <div className="grid md:grid-cols-2 gap-3">
              <div>
                <div className="text-slate-400 mb-1">stdin (Custom Input)</div>
                <textarea
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  rows={6}
                  className="w-full p-2.5 rounded bg-slate-900 border border-slate-700 font-mono text-xs text-slate-100"
                />
              </div>
              <div>
                <div className="text-slate-400 mb-1">
                  stdout {judgeRes?.customResult ? `(${judgeRes.customResult.verdict}, ${judgeRes.customResult.timeMs}ms)` : ''}
                </div>
                <pre className="w-full min-h-[128px] p-2.5 rounded bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-300 whitespace-pre-wrap">
                  {judgeRes?.customResult?.stdout || judgeRes?.rawError || '(Click "Run Custom" to see output)'}
                </pre>
              </div>
            </div>
          )}

          {activeTab === 'coach' && !coldSolveMode && (
            <div className="space-y-3">
              <p className="text-slate-400">
                Runs offline static diagnostics by default (checking overflow, loop bounds, complexity, and counter-examples), or uses your Gemini API key if set in Settings.
              </p>
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={coachQuestion}
                  onChange={(e) => setCoachQuestion(e.target.value)}
                  placeholder="Optional: ask what's confusing you (e.g., why did test 2 fail?)"
                  className="flex-1 min-w-[200px] px-3 py-2 rounded bg-slate-900 border border-slate-700 text-xs text-slate-100"
                />
                <button
                  onClick={handleAskCoach}
                  disabled={coachLoading}
                  className="shrink-0 px-3 py-2 rounded bg-amber-500 text-slate-950 font-semibold text-xs hover:bg-amber-400 disabled:opacity-50"
                >
                  {coachLoading ? 'Analyzing...' : 'Get Socratic Nudge'}
                </button>
              </div>
              {coachReply && (
                <div className="p-3 rounded-lg bg-amber-950/20 border border-amber-500/30 text-amber-100 whitespace-pre-wrap leading-relaxed break-words">
                  <RichText text={coachReply} />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
