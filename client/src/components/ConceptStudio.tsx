import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  HelpCircle,
  Layers,
  Lightbulb,
  Play,
  Sparkles,
} from 'lucide-react';
import CodeMirror from '@uiw/react-codemirror';
import { cpp } from '@codemirror/lang-cpp';
import { oneDark } from '@codemirror/theme-one-dark';
import { MicroCheck, ModuleDefinition } from '../data/types';
import { VisualizerHost } from './visualizers/VisualizerHost';
import { RichText } from './RichText';
import { CodeDissector } from './CodeDissector';
import { runJudge } from '../api';

interface Props {
  module: ModuleDefinition;
  initialLessonIdx?: number;
  completedConcepts: string[];
  completedChecks: string[];
  onCompleteCheck: (checkId: string) => void;
  onCompleteConcept: (moduleId: string) => void;
  onStartPractice: () => void;
}

export const ConceptStudio: React.FC<Props> = ({
  module,
  initialLessonIdx,
  completedConcepts,
  completedChecks,
  onCompleteCheck,
  onCompleteConcept,
  onStartPractice,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [lessonIdx, setLessonIdx] = useState(initialLessonIdx ?? 0);
  const [showMasteryMap, setShowMasteryMap] = useState(true);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [miniCodes, setMiniCodes] = useState<Record<string, string>>({});
  const [miniVerdicts, setMiniVerdicts] = useState<Record<string, string>>({});
  const [runningId, setRunningId] = useState<string | null>(null);

  useEffect(() => {
    setStep(1);
    setLessonIdx(initialLessonIdx ?? 0);
  }, [module.id, initialLessonIdx]);

  const conceptDone = completedConcepts.includes(module.id);
  const passedCount = module.microChecks.filter((c) => completedChecks.includes(c.id)).length;
  const allChecksPassed = passedCount === module.microChecks.length;

  const lessons = module.mentalModels;
  const safeLessonIdx = Math.min(lessonIdx, Math.max(0, lessons.length - 1));
  const lesson = lessons[safeLessonIdx];

  const handleMcqSelect = (check: MicroCheck, idx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [check.id]: idx }));
    if (idx === check.correctIndex) {
      onCompleteCheck(check.id);
    }
  };

  const handleRunMiniCode = async (check: MicroCheck) => {
    if (!check.testCases) return;
    setRunningId(check.id);
    try {
      const code = miniCodes[check.id] ?? check.starterCode ?? '';
      const res = await runJudge({ code, testCases: check.testCases, timeLimitMs: 2000 });
      if (res.verdict === 'AC') {
        setMiniVerdicts((prev) => ({ ...prev, [check.id]: 'AC! All mini-tests passed.' }));
        onCompleteCheck(check.id);
      } else if (res.verdict === 'CE') {
        const tip = res.friendlyTips?.[0]?.title || 'Compile error';
        setMiniVerdicts((prev) => ({ ...prev, [check.id]: `CE: ${tip}` }));
      } else {
        const fail = res.results?.find((r) => r.verdict !== 'AC');
        setMiniVerdicts((prev) => ({
          ...prev,
          [check.id]: `${res.verdict} on ${fail?.name}: got "${fail?.actualOutput.trim()}", expected "${fail?.expectedOutput.trim()}"`,
        }));
      }
    } finally {
      setRunningId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono">
            <span>{module.playlistLectures}</span>
            <span>•</span>
            <span>CF {module.cfRange}</span>
          </div>
          <h2 className="text-2xl font-bold text-white mt-1">{module.title}</h2>
          <p className="text-sm text-slate-400 mt-1">
            <RichText text={module.subtitle} />
          </p>
        </div>
        {conceptDone && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
            <CheckCircle2 className="w-4 h-4" /> Concept Mastered
          </span>
        )}
      </div>

      {/* Gentle 3-Step Guided Flow */}
      <div className="grid sm:grid-cols-3 gap-2">
        <button
          onClick={() => setStep(1)}
          className={`px-4 py-3 rounded-xl border text-left transition-all ${
            step === 1
              ? 'bg-cyan-500/15 border-cyan-400 text-white'
              : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="text-[11px] font-mono text-cyan-400 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" /> STEP 1
          </div>
          <div className="text-xs font-bold mt-0.5">
            Learn Code Line-by-Line ({lessons.length} {lessons.length === 1 ? 'lesson' : 'lessons'})
          </div>
        </button>

        <button
          onClick={() => setStep(2)}
          className={`px-4 py-3 rounded-xl border text-left transition-all ${
            step === 2
              ? 'bg-cyan-500/15 border-cyan-400 text-white'
              : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="text-[11px] font-mono text-cyan-400 flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5" /> STEP 2
          </div>
          <div className="text-xs font-bold mt-0.5">See It Live (Visual Playground)</div>
        </button>

        <button
          onClick={() => setStep(3)}
          className={`px-4 py-3 rounded-xl border text-left transition-all ${
            step === 3
              ? 'bg-cyan-500/15 border-cyan-400 text-white'
              : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" /> STEP 3
          </div>
          <div className="text-xs font-bold mt-0.5">
            Quick Checks ({passedCount}/{module.microChecks.length} passed)
          </div>
        </button>
      </div>

      {/* STEP 1: Prerequisites + One Lesson at a Time with Line-by-Line Code Dissector */}
      {step === 1 && lesson && (
        <div className="space-y-4">
          {safeLessonIdx === 0 && module.prerequisites && module.prerequisites.length > 0 && (
            <div className="rounded-2xl bg-amber-950/20 border border-amber-500/30 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  Before You Code — Everything You Need Beforehand
                </div>
                <span className="text-[11px] text-amber-200/70">Zero prior guesswork</span>
              </div>
              <div
                className={
                  module.prerequisites.length === 4
                    ? 'grid md:grid-cols-2 gap-2.5'
                    : 'grid md:grid-cols-2 lg:grid-cols-3 gap-2.5'
                }
              >
                {module.prerequisites.map((pre, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 space-y-1.5 min-w-0"
                  >
                    <div className="font-mono text-xs font-bold text-cyan-300 break-words">{pre.symbol}</div>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      <RichText text={pre.meaning} />
                    </p>
                    <div className="rounded bg-slate-900/90 border border-slate-800/80 px-2 py-1 font-mono text-[11px] text-emerald-300 whitespace-pre-wrap overflow-x-auto">
                      {pre.example}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Complete Topic Coverage Map (Zero-Surprises Reference for Deeper Modules) */}
          {safeLessonIdx === 0 && module.masteryMap && module.masteryMap.length > 0 && (
            <div className="rounded-2xl bg-indigo-950/20 border border-indigo-500/30 p-4 space-y-3">
              <button
                type="button"
                onClick={() => setShowMasteryMap((v) => !v)}
                className="w-full flex items-center justify-between gap-2 text-left"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300">
                  <Layers className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>
                    Complete Topic Coverage Map ({module.masteryMap.length} Core Patterns — Zero Surprises)
                  </span>
                </div>
                {showMasteryMap ? (
                  <ChevronUp className="w-4 h-4 text-indigo-300 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-indigo-300 shrink-0" />
                )}
              </button>

              {showMasteryMap && (
                <div className="grid md:grid-cols-2 gap-2.5">
                  {module.masteryMap.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-slate-950/85 border border-slate-800 p-3 space-y-1.5 text-xs min-w-0"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-white">
                          <RichText text={item.pattern} />
                        </span>
                        <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/30 text-indigo-200">
                          {item.complexity}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-300 leading-relaxed">
                        <span className="text-cyan-300 font-semibold">Signal: </span>
                        <RichText text={item.triggerSignal} />
                      </div>
                      <div className="text-[11px] text-amber-200/90 leading-relaxed">
                        <span className="text-amber-400 font-semibold">Trap: </span>
                        <RichText text={item.keyPitfall} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Lesson Tabs */}
          {lessons.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400">Lessons:</span>
              {lessons.map((l, i) => (
                <button
                  key={l.id}
                  onClick={() => setLessonIdx(i)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border text-left ${
                    safeLessonIdx === i
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {i + 1}. <RichText text={l.title} />
                </button>
              ))}
            </div>
          )}

          <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4 sm:p-5 space-y-5 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-white">
                Lesson {safeLessonIdx + 1} of {lessons.length}: <RichText text={lesson.title} />
              </h3>
            </div>

            {lesson.plainEnglishWhy && (
              <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/30 space-y-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                  Why do we need this? (Zero Jargon)
                </div>
                <p className="text-sm text-slate-100 leading-relaxed">
                  <RichText text={lesson.plainEnglishWhy} />
                </p>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-cyan-950/25 border border-cyan-500/25 space-y-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">Everyday Analogy</div>
                <p className="text-xs text-cyan-100/90 leading-relaxed">
                  <RichText text={lesson.analogy} />
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">How It Works</div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  <RichText text={lesson.summary} />
                </p>
              </div>
            </div>

            {/* Interactive Line-by-Line Code Dissector */}
            <CodeDissector
              lessonId={lesson.id}
              codeLines={lesson.codeLines}
              fallbackCode={lesson.codeSnippet}
              sampleInput={lesson.sampleInput}
            />

            {/* Key Takeaway & Common Mistake */}
            <div className="grid md:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-xs text-emerald-200 flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold">Key Takeaway: </span>
                  <RichText text={lesson.keyTakeaway} />
                </div>
              </div>

              {lesson.commonMistake && (
                <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs text-amber-200 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold">Watch Out: </span>
                    <RichText text={lesson.commonMistake} />
                  </div>
                </div>
              )}
            </div>

            {/* Step 1 Footer Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
              <button
                onClick={() => setLessonIdx((i) => Math.max(0, i - 1))}
                disabled={safeLessonIdx === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 text-slate-200 text-xs disabled:opacity-40 hover:bg-slate-700"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Previous Lesson
              </button>

              {safeLessonIdx < lessons.length - 1 ? (
                <button
                  onClick={() => setLessonIdx((i) => i + 1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs"
                >
                  Next Lesson ({safeLessonIdx + 2}/{lessons.length}) <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs"
                >
                  Next: Try Visual Playground <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: Visual Playground */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 text-xs text-slate-300">
            Now that you know what each line means, experiment with the interactive playground below to watch the values change step by step.
          </div>

          <VisualizerHost
            type={module.visualizer.type}
            preset={module.visualizer.preset}
            caption={module.visualizer.caption}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 text-slate-200 text-xs hover:bg-slate-700"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Lessons
            </button>
            <button
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs"
            >
              Next: Quick Practice Checks <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Guided Quick Checks + Hints */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-200">
              Quick Practice Checks ({passedCount}/{module.microChecks.length} passed)
            </div>
            <button
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Playground
            </button>
          </div>

          {module.microChecks.map((check, idx) => {
            const isDone = completedChecks.includes(check.id);
            const picked = selectedAnswers[check.id];
            const showHint = Boolean(revealedHints[check.id]);

            return (
              <div
                key={check.id}
                className={`rounded-xl border p-4 space-y-3 ${
                  isDone ? 'bg-emerald-950/15 border-emerald-500/30' : 'bg-slate-900/70 border-slate-800'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-cyan-300">
                    Check {idx + 1}: {check.kind}
                  </span>
                  <div className="flex items-center gap-3">
                    {(check.hint || check.kind === 'mini-code') && (
                      <button
                        onClick={() => setRevealedHints((p) => ({ ...p, [check.id]: !p[check.id] }))}
                        className="inline-flex items-center gap-1 text-xs text-amber-300 hover:underline"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        {showHint ? 'Hide Hint' : 'Need a hint?'}
                      </button>
                    )}
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-medium">
                        <CheckCircle2 className="w-4 h-4" /> Passed
                      </span>
                    )}
                  </div>
                </div>

                {showHint && (
                  <div className="p-2.5 rounded-lg bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200 flex items-start gap-2">
                    <Lightbulb className="w-3.5 h-3.5 mt-0.5 shrink-0 text-amber-400" />
                    <RichText text={check.hint || check.explanation} />
                  </div>
                )}

                <p className="text-sm text-slate-100 font-medium">
                  <RichText text={check.prompt} />
                </p>
                {check.code && (
                  <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto">
                    {check.code}
                  </pre>
                )}

                {check.kind !== 'mini-code' && check.options && (
                  <div className="space-y-2">
                    {check.options.map((opt, optIdx) => {
                      const isPicked = picked === optIdx;
                      const isRight = optIdx === check.correctIndex;
                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleMcqSelect(check, optIdx)}
                          className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors ${
                            isPicked
                              ? isRight
                                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                                : 'bg-rose-500/20 border-rose-400 text-rose-200'
                              : isDone && isRight
                              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                              : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
                          }`}
                        >
                          <RichText text={opt} />
                        </button>
                      );
                    })}
                    {(picked !== undefined || isDone) && (
                      <p className="text-xs text-slate-300 bg-slate-950/80 border border-slate-800 rounded p-2.5">
                        <RichText text={check.explanation} />
                      </p>
                    )}
                  </div>
                )}

                {check.kind === 'mini-code' && (
                  <div className="space-y-2">
                    <div className="rounded-lg overflow-hidden border border-slate-800">
                      <CodeMirror
                        value={miniCodes[check.id] ?? check.starterCode ?? ''}
                        height="190px"
                        theme={oneDark}
                        extensions={[cpp()]}
                        onChange={(v) => setMiniCodes((prev) => ({ ...prev, [check.id]: v }))}
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => handleRunMiniCode(check)}
                        disabled={runningId === check.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-semibold text-xs hover:bg-cyan-400 disabled:opacity-50"
                      >
                        <Play className="w-3.5 h-3.5" /> {runningId === check.id ? 'Testing...' : 'Run Mini-Check (g++)'}
                      </button>
                      {miniVerdicts[check.id] && (
                        <span
                          className={`text-xs font-mono ${
                            miniVerdicts[check.id].startsWith('AC') ? 'text-emerald-300' : 'text-rose-300'
                          }`}
                        >
                          {miniVerdicts[check.id]}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Footer CTA to 10 Practice Problems */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
            <button
              onClick={() => onCompleteConcept(module.id)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold border ${
                conceptDone
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                  : allChecksPassed
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400 hover:bg-emerald-400'
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
              }`}
            >
              {conceptDone ? 'Concept Marked Complete ✓' : 'Mark Concept Complete'}
            </button>

            <button
              onClick={() => {
                if (!conceptDone) onCompleteConcept(module.id);
                onStartPractice();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm"
            >
              Go to 10 Practice Problems <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
