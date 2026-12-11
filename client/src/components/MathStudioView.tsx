import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  Code2,
  ExternalLink,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  PlayCircle,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Timer,
  X,
} from 'lucide-react';
import { JudgeResponse } from '../api';
import { cfIdToUrl } from '../data/cfProblemIds';
import {
  getCfRating,
  getPracticeProblemRating,
  getRatingBadgeClass,
} from '../data/cfRatings';
import {
  MATH_TIERS,
  getCumulativeMathCfIds,
  getMathProblemsForTier,
  getMathTierById,
} from '../data/math';
import { getCuratedVideosForScope } from '../data/videos';
import {
  CustomVideoEntry,
  MathRatingTierId,
  MathTierDefinition,
  MicroCheck,
  ObservationEntry,
  UserProgress,
  VideoOverride,
} from '../data/types';
import { CodeDissector } from './CodeDissector';
import { CrackLogicCard } from './CrackLogicCard';
import { CppEditorPanel } from './editor/CppEditorPanel';
import { RichText } from './RichText';
import { VideoPlaylistPanel } from './VideoPlaylistPanel';

export type MathSubTab = 'videos' | 'teach' | 'drills' | 'practice' | 'cf-ids';

interface Props {
  activeTierId: MathRatingTierId;
  subTab: MathSubTab;
  progress: UserProgress;
  selectedProblemId?: string;
  onSelectTier: (tierId: MathRatingTierId) => void;
  onChangeSubTab: (tab: MathSubTab) => void;
  onCompleteCheck: (checkId: string) => void;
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
  onToggleManualCfSolved: (cfId: string) => void;
  onToggleWatchedVideo: (videoId: string) => void;
  onSetVideoOverride: (videoId: string, override: VideoOverride) => void;
  onResetVideoOverride: (videoId: string) => void;
  onAddCustomVideo: (scopeId: string, entry: CustomVideoEntry) => void;
  onDeleteCustomVideo: (scopeId: string, videoId: string) => void;
  onCrackLogic: (problemId: string) => void;
  onAddObservation: (entry: ObservationEntry) => void;
  onOpenLogicVideos?: () => void;
}

const ACCENT_STYLES: Record<
  MathTierDefinition['accent'],
  { borderActive: string; badge: string; text: string }
> = {
  emerald: {
    borderActive: 'border-emerald-400 bg-emerald-500/15',
    badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    text: 'text-emerald-300',
  },
  cyan: {
    borderActive: 'border-cyan-400 bg-cyan-500/15',
    badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    text: 'text-cyan-300',
  },
  violet: {
    borderActive: 'border-violet-400 bg-violet-500/15',
    badge: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
    text: 'text-violet-300',
  },
  amber: {
    borderActive: 'border-amber-400 bg-amber-500/15',
    badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    text: 'text-amber-300',
  },
};

export const MathStudioView: React.FC<Props> = ({
  activeTierId,
  subTab,
  progress,
  selectedProblemId,
  onSelectTier,
  onChangeSubTab,
  onCompleteCheck,
  onSelectProblem,
  onUpdateDraft,
  onSolveProblem,
  onFailedAttempt,
  onToggleManualCfSolved,
  onToggleWatchedVideo,
  onSetVideoOverride,
  onResetVideoOverride,
  onAddCustomVideo,
  onDeleteCustomVideo,
  onCrackLogic,
  onAddObservation,
  onOpenLogicVideos,
}) => {
  const tier = getMathTierById(activeTierId) ?? MATH_TIERS[0];
  const tierVideoIds = [
    ...getCuratedVideosForScope(tier.id).map((v) => v.id),
    ...(progress.customVideos[tier.id] ?? []).map((v) => v.id),
  ];
  const tierWatchedCount = tierVideoIds.filter((id) =>
    progress.watchedVideoIds.includes(id)
  ).length;
  const problems = getMathProblemsForTier(tier.id);
  const activeProblem = problems.find((p) => p.id === selectedProblemId) ?? problems[0];

  const [lessonIdx, setLessonIdx] = useState(0);
  const [showCheatSheet, setShowCheatSheet] = useState(false);

  // Drill state
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});
  const [drillHints, setDrillHints] = useState<Record<string, boolean>>({});

  // Practice state
  const [coldMode, setColdMode] = useState(false);
  const [lockEditor, setLockEditor] = useState(false);
  const [revealedHintCount, setRevealedHintCount] = useState(0);
  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [solvedBanner, setSolvedBanner] = useState<string | null>(null);

  // Spoiler-free CF IDs scope
  const [cfScope, setCfScope] = useState<'tier' | 'cumulative'>('tier');
  const [sortByRating, setSortByRating] = useState(false);

  const solvedCfSet = useMemo(
    () => new Set([...progress.cfSolvedIds, ...progress.cfManualSolvedIds]),
    [progress.cfSolvedIds, progress.cfManualSolvedIds]
  );

  // Automatically close Cheat Sheet when entering spoiler-free CF IDs or Cold-Solve Mode
  const cheatSheetAllowed = subTab !== 'cf-ids' && !(subTab === 'practice' && coldMode);

  useEffect(() => {
    setLessonIdx(0);
    setColdMode(false);
  }, [tier.id]);

  useEffect(() => {
    if (!cheatSheetAllowed) setShowCheatSheet(false);
  }, [cheatSheetAllowed]);

  useEffect(() => {
    setRevealedHintCount(0);
    setShowWalkthrough(false);
    setAttempts(0);
    setElapsedSec(0);
    setSolvedBanner(null);
  }, [activeProblem?.id, coldMode]);

  useEffect(() => {
    if (subTab !== 'practice') return;
    const id = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [subTab, activeProblem?.id, coldMode]);

  const safeLessonIdx = Math.min(lessonIdx, Math.max(0, tier.lessons.length - 1));
  const lesson = tier.lessons[safeLessonIdx];

  const tierDrillsSolved = tier.drills.filter((d) => progress.completedChecks.includes(d.id)).length;
  const tierPracticeSolved = problems.filter((p) => Boolean(progress.solvedLabs[p.id])).length;
  const rawTierCfIds = cfScope === 'tier' ? tier.cfProblemIds : getCumulativeMathCfIds(tier.id);
  const tierCfIds = sortByRating
    ? [...rawTierCfIds].sort((a, b) => {
        const diff = (getCfRating(a) ?? 9999) - (getCfRating(b) ?? 9999);
        return diff !== 0 ? diff : a.localeCompare(b, undefined, { numeric: true });
      })
    : rawTierCfIds;
  const cfSolvedInView = tierCfIds.filter((id) => solvedCfSet.has(id)).length;

  const formatClock = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  const handleDrillPick = (drill: MicroCheck, optIdx: number) => {
    setDrillAnswers((prev) => ({ ...prev, [drill.id]: optIdx }));
    if (optIdx === drill.correctIndex) {
      onCompleteCheck(drill.id);
    }
  };

  const handleJudgeResult = (res: JudgeResponse) => {
    if (!activeProblem) return;
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (res.verdict === 'AC') {
      setSolvedBanner(
        coldMode
          ? `COLD-SOLVED in ${Math.floor(elapsedSec / 60)}m ${elapsedSec % 60}s!`
          : 'ACCEPTED (AC)! All visible and hidden math edge-case tests passed.'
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
    <div className="space-y-6">
      {/* Studio Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Calculator className="w-5 h-5 text-cyan-400" />
            CF Maths Studio — Learn & Practice by Codeforces Rating
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Master every math idea needed from 800 up to 1900+: plain-English lessons, runnable C++ code dissectors, 20 quick drills, 40 original C++ problems, and 70 spoiler-free Codeforces IDs.
          </p>
        </div>

        {cheatSheetAllowed && (
          <button
            onClick={() => setShowCheatSheet((v) => !v)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition ${
              showCheatSheet
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-cyan-500/50'
            }`}
          >
            {showCheatSheet ? <X className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5 text-cyan-400" />}
            {showCheatSheet ? 'Hide Formula Cheat Sheet' : 'Formula Cheat Sheet (All Ratings)'}
          </button>
        )}
      </div>

      {/* Collapsible Formula Cheat Sheet */}
      {cheatSheetAllowed && showCheatSheet && (
        <div className="rounded-2xl bg-slate-900/90 border border-cyan-500/30 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              All-Ratings CF Math Formula Cheat Sheet (Hidden automatically on Cold-Solve & CF IDs)
            </div>
            <button
              onClick={() => setShowCheatSheet(false)}
              className="text-xs text-slate-400 hover:text-white"
            >
              Close
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {MATH_TIERS.flatMap((t) =>
              t.formulas.map((f) => (
                <div
                  key={f.id}
                  className="rounded-xl bg-slate-950/90 border border-slate-800 p-3.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">{f.title}</span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                        ACCENT_STYLES[t.accent].badge
                      }`}
                    >
                      CF {f.ratingBadge}
                    </span>
                  </div>
                  <div className="font-mono text-xs text-emerald-300 bg-slate-900 rounded px-2 py-1 border border-slate-800/80">
                    {f.formula}
                  </div>
                  <div className="text-[11px] text-slate-300">
                    <span className="text-slate-500 font-semibold">Use when: </span>
                    <RichText text={f.whenToUse} />
                  </div>
                  <div className="text-[11px] text-amber-200/90">
                    <span className="text-amber-400 font-semibold">C++ trap: </span>
                    <RichText text={f.cppTrap} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 4 Rating Tier Selector Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {MATH_TIERS.map((t) => {
          const isSelected = t.id === tier.id;
          const style = ACCENT_STYLES[t.accent];
          const tProbs = getMathProblemsForTier(t.id);
          const tSolvedProbs = tProbs.filter((p) => Boolean(progress.solvedLabs[p.id])).length;
          const tSolvedDrills = t.drills.filter((d) => progress.completedChecks.includes(d.id)).length;
          const tSolvedCf = t.cfProblemIds.filter((id) => solvedCfSet.has(id)).length;

          return (
            <button
              key={t.id}
              onClick={() => onSelectTier(t.id)}
              className={`text-left rounded-2xl border p-4 space-y-2 transition ${
                isSelected
                  ? style.borderActive
                  : 'bg-slate-900/70 border-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className={`font-mono text-sm font-bold whitespace-nowrap ${style.text}`}>
                  CF {t.ratingRange}
                </span>
                <span className={`text-[10px] px-2 py-0.5 rounded border whitespace-nowrap ${style.badge}`}>
                  {t.rankLabel}
                </span>
              </div>
              <div className="text-xs font-semibold text-white leading-snug">{t.title}</div>
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1">
                <span>Drills {tSolvedDrills}/{t.drills.length}</span>
                <span>C++ {tSolvedProbs}/{tProbs.length}</span>
                <span>CF {tSolvedCf}/{t.cfProblemIds.length}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Tier Banner + 4 Sub-Tabs */}
      <div className="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className={`px-2 py-0.5 rounded border ${ACCENT_STYLES[tier.accent].badge}`}>
                CF {tier.ratingRange} • {tier.rankLabel}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white mt-1.5">{tier.title}</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              <RichText text={tier.subtitle} />
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          <button
            onClick={() => onChangeSubTab('videos')}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold border transition whitespace-nowrap ${
              subTab === 'videos'
                ? 'bg-rose-500 text-slate-950 border-rose-400'
                : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <PlayCircle className="w-3.5 h-3.5 shrink-0" />
            <span>0. Videos ({tierWatchedCount}/{tierVideoIds.length})</span>
          </button>

          <button
            onClick={() => onChangeSubTab('teach')}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold border transition whitespace-nowrap ${
              subTab === 'teach'
                ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>1. Teach ({tier.lessons.length})</span>
          </button>

          <button
            onClick={() => onChangeSubTab('drills')}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold border transition whitespace-nowrap ${
              subTab === 'drills'
                ? 'bg-indigo-400 text-slate-950 border-indigo-300'
                : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5 shrink-0" />
            <span>2. Drills ({tierDrillsSolved}/{tier.drills.length})</span>
          </button>

          <button
            onClick={() => onChangeSubTab('practice')}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold border transition whitespace-nowrap ${
              subTab === 'practice'
                ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5 shrink-0" />
            <span>3. Practice ({tierPracticeSolved}/{problems.length})</span>
          </button>

          <button
            onClick={() => onChangeSubTab('cf-ids')}
            className={`col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold border transition whitespace-nowrap ${
              subTab === 'cf-ids'
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <EyeOff className="w-3.5 h-3.5 shrink-0" />
            <span>4. CF IDs ({tier.cfProblemIds.length}, No Hints)</span>
          </button>
        </div>
      </div>

      {/* ==================== TAB 0: WATCH VIDEOS ==================== */}
      {subTab === 'videos' && (
        <VideoPlaylistPanel
          scopeId={tier.id}
          scopeTitle={`CF ${tier.ratingRange} Maths`}
          progress={progress}
          onToggleWatched={onToggleWatchedVideo}
          onSetOverride={onSetVideoOverride}
          onResetOverride={onResetVideoOverride}
          onAddCustomVideo={onAddCustomVideo}
          onDeleteCustomVideo={onDeleteCustomVideo}
          onContinueToLearn={() => onChangeSubTab('teach')}
          continueLabel="Go to 1. Teach & Dissect"
          onOpenLogicVideos={onOpenLogicVideos}
        />
      )}

      {/* ==================== TAB 1: TEACH & DISSECT ==================== */}
      {subTab === 'teach' && lesson && (
        <div className="space-y-5">
          {/* Math Prerequisites */}
          <div className="rounded-2xl bg-amber-950/20 border border-amber-500/30 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                Before You Start — Math & C++ Prerequisites ({tier.ratingRange})
              </div>
              <span className="text-[11px] text-amber-200/70">Everything needed beforehand</span>
            </div>

            <div className="grid md:grid-cols-2 gap-2.5">
              {tier.prerequisites.map((pre, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-slate-950/85 border border-slate-800 p-3 space-y-1.5"
                >
                  <div className="font-mono text-xs font-bold text-cyan-300">{pre.symbol}</div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    <RichText text={pre.meaning} />
                  </p>
                  <div className="rounded bg-slate-900 border border-slate-800/80 px-2 py-1 font-mono text-[11px] text-emerald-300 whitespace-pre-wrap">
                    {pre.example}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tier Key Formula Cards */}
          <div className="grid md:grid-cols-2 gap-3">
            {tier.formulas.map((f) => (
              <div
                key={f.id}
                className="rounded-xl bg-slate-900/70 border border-slate-800 p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">{f.title}</span>
                  <span className="text-[10px] font-mono text-slate-400">CF {f.ratingBadge}</span>
                </div>
                <div className="font-mono text-xs text-cyan-300 bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-800">
                  {f.formula}
                </div>
                <p className="text-[11px] text-slate-300">
                  <RichText text={f.whenToUse} />
                </p>
                <p className="text-[11px] text-slate-400 font-mono">Ex: {f.example}</p>
              </div>
            ))}
          </div>

          {/* Lesson Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400">Lessons:</span>
            {tier.lessons.map((l, i) => (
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

          {/* Active Lesson Card */}
          <div className="rounded-2xl bg-slate-900/75 border border-slate-800 p-5 space-y-5 min-w-0">
            <h4 className="text-lg font-bold text-white">
              Lesson {safeLessonIdx + 1} of {tier.lessons.length}: <RichText text={lesson.title} />
            </h4>

            {lesson.plainEnglishWhy && (
              <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/30 space-y-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300">
                  Why Codeforces Uses This (Zero Jargon)
                </div>
                <p className="text-sm text-slate-100 leading-relaxed">
                  <RichText text={lesson.plainEnglishWhy} />
                </p>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-cyan-950/25 border border-cyan-500/25 space-y-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                  Intuition / Analogy
                </div>
                <p className="text-xs text-cyan-100/90 leading-relaxed">
                  <RichText text={lesson.analogy} />
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Exact Algorithm
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  <RichText text={lesson.summary} />
                </p>
              </div>
            </div>

            <CodeDissector
              lessonId={lesson.id}
              codeLines={lesson.codeLines}
              fallbackCode={lesson.codeSnippet}
              sampleInput={lesson.sampleInput}
            />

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
                    <span className="font-semibold">Common Trap: </span>
                    <RichText text={lesson.commonMistake} />
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
              <div className="flex gap-2">
                {safeLessonIdx > 0 && (
                  <button
                    onClick={() => setLessonIdx(safeLessonIdx - 1)}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200"
                  >
                    Previous Lesson
                  </button>
                )}
                {safeLessonIdx < tier.lessons.length - 1 && (
                  <button
                    onClick={() => setLessonIdx(safeLessonIdx + 1)}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-semibold"
                  >
                    Next Lesson →
                  </button>
                )}
              </div>

              <button
                onClick={() => onChangeSubTab('drills')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-bold text-sm"
              >
                Test Yourself: {tier.drills.length} Quick Math Drills <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: QUICK MATH DRILLS ==================== */}
      {subTab === 'drills' && (
        <div className="space-y-4">
          <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-sm font-bold text-white">
                Quick Concept & Trap Drills ({tier.ratingRange})
              </div>
              <p className="text-xs text-slate-400">
                Spot overflow bugs and verify formulas mentally before writing C++ code.
              </p>
            </div>
            <span className="text-xs font-mono text-emerald-300 font-semibold">
              {tierDrillsSolved} / {tier.drills.length} Mastered
            </span>
          </div>

          {tier.drills.map((d, idx) => {
            const passed = progress.completedChecks.includes(d.id);
            const picked = drillAnswers[d.id];
            const hintOpen = Boolean(drillHints[d.id]);

            return (
              <div
                key={d.id}
                className={`rounded-2xl border p-5 space-y-3 ${
                  passed
                    ? 'bg-emerald-950/15 border-emerald-500/35'
                    : 'bg-slate-900/70 border-slate-800'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono text-indigo-300">
                    Drill {idx + 1} • {d.kind === 'spot-bug' ? 'Spot the Math/C++ Trap' : 'Predict Output / Formula'}
                  </span>
                  <div className="flex items-center gap-2">
                    {d.hint && (
                      <button
                        onClick={() => setDrillHints((prev) => ({ ...prev, [d.id]: !prev[d.id] }))}
                        className="text-xs text-amber-300 hover:text-amber-200 underline"
                      >
                        {hintOpen ? 'Hide hint' : 'Need a hint?'}
                      </button>
                    )}
                    {passed && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">
                        <CheckCircle2 className="w-4 h-4" /> Passed
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm font-medium text-white">
                  <RichText text={d.prompt} />
                </p>

                {d.code && (
                  <pre className="rounded-xl bg-slate-950 border border-slate-800 p-3 font-mono text-xs text-emerald-300 overflow-x-auto">
                    {d.code}
                  </pre>
                )}

                {hintOpen && d.hint && (
                  <div className="rounded-lg bg-amber-950/25 border border-amber-500/30 p-2.5 text-xs text-amber-200">
                    <span className="font-semibold">Hint: </span>
                    <RichText text={d.hint} />
                  </div>
                )}

                {d.options && (
                  <div className="grid md:grid-cols-2 gap-2">
                    {d.options.map((opt, oIdx) => {
                      const isPicked = picked === oIdx;
                      const isRight = oIdx === d.correctIndex;
                      let cls =
                        'bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-600';
                      if (picked !== undefined) {
                        if (isRight) cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
                        else if (isPicked) cls = 'bg-rose-500/20 border-rose-400 text-rose-200';
                      }
                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleDrillPick(d, oIdx)}
                          className={`text-left px-3.5 py-2.5 rounded-xl border text-xs transition ${cls}`}
                        >
                          <RichText text={opt} />
                        </button>
                      );
                    })}
                  </div>
                )}

                {picked !== undefined && (
                  <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 text-xs text-slate-200">
                    <span className="font-semibold text-cyan-300">Explanation: </span>
                    <RichText text={d.explanation} />
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex justify-end pt-2">
            <button
              onClick={() => onChangeSubTab('practice')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm"
            >
              Go to {problems.length} C++ Practice Problems <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ==================== TAB 3: 10 NON-CF C++ PRACTICE PROBLEMS ==================== */}
      {subTab === 'practice' && activeProblem && (
        <div className="space-y-5">
          {/* Selector Grid */}
          <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                CF {tier.ratingRange} Practice Bank — {problems.length} Original Problems (Non-Codeforces)
              </span>
              <span className="text-xs font-mono text-emerald-300">
                {tierPracticeSolved} / {problems.length} Solved
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {problems.map((p) => {
                const isSelected = p.id === activeProblem.id;
                const isSolved = Boolean(progress.solvedLabs[p.id]);
                return (
                  <button
                    key={p.id}
                    onClick={() => onSelectProblem(p.id)}
                    className={`text-left px-3 py-2 rounded-lg border text-xs transition-all min-w-0 flex flex-col justify-between gap-1 ${
                      isSelected
                        ? 'bg-emerald-500/20 border-emerald-400 text-white'
                        : isSolved
                        ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200 hover:border-emerald-400/50'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1 min-w-0">
                        <span className="font-mono text-[10px] text-slate-400 shrink-0">
                          #{p.order} {p.difficulty}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded border text-[10px] font-mono font-semibold shrink-0 ${getRatingBadgeClass(getPracticeProblemRating(p))}`}
                        >
                          ~{getPracticeProblemRating(p)}
                        </span>
                      </div>
                      {isSolved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                    </div>
                    <div className="font-semibold line-clamp-2 leading-snug mt-0.5">{p.title}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Problem Header & Cold-Solve Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-mono">
                <span>Problem {activeProblem.order} of {problems.length}</span>
                <span
                  className={`px-1.5 py-0.5 rounded border text-[11px] font-semibold ${getRatingBadgeClass(getPracticeProblemRating(activeProblem))}`}
                >
                  ~CF {getPracticeProblemRating(activeProblem)}
                </span>
                <span>•</span>
                <span className="text-cyan-300">{activeProblem.playlistRef}</span>
              </div>
              <h4 className="text-lg font-bold text-white flex items-center gap-2 mt-0.5">
                {activeProblem.title}
                {progress.coldSolved[activeProblem.id] && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-xs font-normal">
                    <ShieldCheck className="w-3.5 h-3.5" /> Cold-Solved
                  </span>
                )}
              </h4>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs font-mono text-slate-300 bg-slate-900 px-2.5 py-1.5 rounded-lg border border-slate-800">
                <Timer className="w-3.5 h-3.5 text-cyan-400" />
                {formatClock(elapsedSec)}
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

          {solvedBanner && (() => {
            const activeIdx = Math.max(0, problems.findIndex((p) => p.id === activeProblem.id));
            let nextUnsolved = undefined as (typeof problems)[number] | undefined;
            for (let step = 1; step < problems.length; step++) {
              const cand = problems[(activeIdx + step) % problems.length];
              if (!progress.solvedLabs[cand.id]) {
                nextUnsolved = cand;
                break;
              }
            }
            return (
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
                  <button
                    type="button"
                    onClick={() => onChangeSubTab('cf-ids')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-bold transition-colors"
                  >
                    Try CF {tier.ratingRange} IDs <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })()}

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
                <div
                  key={i}
                  className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs space-y-1"
                >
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

          {/* Progressive Hints & Logic Walkthrough */}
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
                      <Lightbulb className="w-3.5 h-3.5" /> Reveal Hint {revealedHintCount + 1} of{' '}
                      {activeProblem.hints.length}
                    </button>
                  )}
                  <button
                    onClick={() => setShowWalkthrough((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium hover:bg-slate-700"
                  >
                    <Eye className="w-3.5 h-3.5" />{' '}
                    {showWalkthrough ? 'Hide Logic Walkthrough' : 'Show Logic Walkthrough'}
                  </button>
                </div>
              </div>

              {revealedHintCount > 0 && (
                <div className="space-y-2">
                  {activeProblem.hints.slice(0, revealedHintCount).map((h, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-lg bg-amber-950/25 border border-amber-500/30 text-xs text-amber-100"
                    >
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

          {/* Local g++ Editor */}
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
              initialDraft={progress.drafts[coldMode ? `${activeProblem.id}__cold` : activeProblem.id]}
              testCases={activeProblem.testCases}
              timeLimitMs={activeProblem.timeLimitMs}
              coldSolveMode={coldMode}
              cpTemplateUnlocked={progress.settings.cpTemplateUnlocked}
              geminiApiKey={progress.settings.geminiApiKey}
              onCodeChange={(c) =>
                onUpdateDraft(coldMode ? `${activeProblem.id}__cold` : activeProblem.id, c)
              }
              onJudgeResult={handleJudgeResult}
            />
          </div>
        </div>
      )}

      {/* ==================== TAB 4: SPOILER-FREE CODEFORCES IDs ==================== */}
      {subTab === 'cf-ids' && (
        <div className="space-y-5">
          <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300">
                <EyeOff className="w-3.5 h-3.5" /> Spoiler-Free Codeforces Problem IDs (Zero Hints)
              </div>
              <p className="text-xs text-slate-400">
                Real Codeforces problems for{' '}
                {cfScope === 'tier' ? `rating band ${tier.ratingRange}` : `all math bands up through ${tier.ratingRange}`}. Only raw Problem IDs are displayed — zero names, tags, or technique spoilers!
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setCfScope('tier')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  cfScope === 'tier'
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                This Rating Tier Only ({tier.cfProblemIds.length})
              </button>
              <button
                onClick={() => setCfScope('cumulative')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  cfScope === 'cumulative'
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                All Math IDs Up To This Rating ({getCumulativeMathCfIds(tier.id).length})
              </button>
              <button
                type="button"
                onClick={() => setSortByRating((v) => !v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap ${
                  sortByRating
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {sortByRating ? 'Rating ↑' : 'Sort: Default'}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span>Click any ID to open directly on Codeforces. Use checkboxes to mark completed IDs.</span>
            <span className="font-mono text-emerald-300 font-semibold">
              {cfSolvedInView} / {tierCfIds.length} Solved
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
            {tierCfIds.map((cfId) => {
              const isSolved = solvedCfSet.has(cfId);
              const rating = getCfRating(cfId);
              return (
                <div
                  key={cfId}
                  className={`rounded-xl border p-2.5 flex items-center justify-between gap-2 transition-colors min-w-0 ${
                    isSolved
                      ? 'bg-emerald-950/25 border-emerald-500/40'
                      : 'bg-slate-900/70 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <a
                      href={cfIdToUrl(cfId)}
                      target="_blank"
                      rel="noreferrer"
                      className={`font-mono text-sm font-bold inline-flex items-center gap-1 hover:underline truncate ${
                        isSolved ? 'text-emerald-300' : 'text-cyan-300'
                      }`}
                    >
                      {cfId}
                      <ExternalLink className="w-3 h-3 opacity-60 shrink-0" />
                    </a>
                    {rating !== undefined && (
                      <span
                        className={`px-1.5 py-0.5 rounded border text-[10px] font-mono font-semibold shrink-0 ${getRatingBadgeClass(rating)}`}
                      >
                        {rating}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => onToggleManualCfSolved(cfId)}
                    title={isSolved ? 'Marked solved' : 'Mark as solved'}
                    className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                      isSolved
                        ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                        : 'bg-slate-950 border-slate-700 text-transparent hover:border-slate-500'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
