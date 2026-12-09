import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookmarkPlus,
  Brain,
  CheckCircle2,
  Compass,
  PlayCircle,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { PROOF_CARDS } from '../data/logic/proofCards';
import { THINKING_VIDEO_TIERS, ThinkingVideoTierMeta } from '../data/logic/thinkingVideos';
import { getCuratedVideosForScope } from '../data/videos';
import {
  CustomVideoEntry,
  ObservationEntry,
  ProofCard,
  UserProgress,
  VideoOverride,
  VideoRatingTier,
} from '../data/types';
import { RichText } from './RichText';
import { VideoPlaylistPanel } from './VideoPlaylistPanel';
import { ModuleSubTab } from './ModuleWorkspace';

export type LogicSubTab = 'proofs' | 'videos' | 'journal';

interface Props {
  subTab: LogicSubTab;
  initialProofId?: string;
  progress: UserProgress;
  onChangeSubTab: (tab: LogicSubTab) => void;
  onCompleteCheck: (checkId: string) => void;
  onToggleWatchedVideo: (videoId: string) => void;
  onSetVideoOverride: (videoId: string, override: VideoOverride) => void;
  onResetVideoOverride: (videoId: string) => void;
  onAddCustomVideo: (scopeId: string, entry: CustomVideoEntry) => void;
  onDeleteCustomVideo: (scopeId: string, videoId: string) => void;
  onAddObservation: (entry: ObservationEntry) => void;
  onDeleteObservation: (id: string) => void;
  onOpenModule?: (moduleId: string, subTab?: ModuleSubTab) => void;
}

const PROOF_CATEGORIES: Array<'All' | ProofCard['category']> = [
  'All',
  'Invariants',
  'Greedy Proof',
  'Two Pointers',
  'Binary Search',
  'Math & Counting',
  'DP & Graphs',
];

const OBS_CATEGORIES = [
  'Invariant / Parity',
  'Greedy / Sorting',
  'Binary Search',
  'Math / Mod',
  'Two Pointers',
  'DP / Graph',
  'Edge Case',
  'Other',
];

const TIER_CARD_STYLES: Record<
  ThinkingVideoTierMeta['accent'],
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

export const LogicLabView: React.FC<Props> = ({
  subTab,
  initialProofId,
  progress,
  onChangeSubTab,
  onCompleteCheck,
  onToggleWatchedVideo,
  onSetVideoOverride,
  onResetVideoOverride,
  onAddCustomVideo,
  onDeleteCustomVideo,
  onAddObservation,
  onDeleteObservation,
  onOpenModule,
}) => {
  const [proofCat, setProofCat] = useState<'All' | ProofCard['category']>('All');
  const [highlightedProofId, setHighlightedProofId] = useState<string | undefined>(initialProofId);
  const [checkAnswers, setCheckAnswers] = useState<Record<string, number>>({});
  const [videoRatingTier, setVideoRatingTier] = useState<'All' | VideoRatingTier>('All');

  React.useEffect(() => {
    if (initialProofId) {
      setProofCat('All');
      setHighlightedProofId(initialProofId);
      const el = document.getElementById(`proof-card-${initialProofId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [initialProofId]);

  // Observation Journal state
  const [problemRef, setProblemRef] = useState('');
  const [obsCategory, setObsCategory] = useState(OBS_CATEGORIES[0]);
  const [obsText, setObsText] = useState('');
  const [journalFilterCat, setJournalFilterCat] = useState<string>('All');
  const [journalQuery, setJournalQuery] = useState('');

  const proofsPassedCount = PROOF_CARDS.filter((c) =>
    progress.completedChecks.includes(c.check.id)
  ).length;

  const curatedThinkingVideos = useMemo(
    () => getCuratedVideosForScope('logic-thinking-videos'),
    []
  );
  const customThinkingVideos = progress.customVideos['logic-thinking-videos'] ?? [];
  const watchedSet = useMemo(
    () => new Set(progress.watchedVideoIds),
    [progress.watchedVideoIds]
  );
  const logicVideoIds = [
    ...curatedThinkingVideos.map((v) => v.id),
    ...customThinkingVideos.map((v) => v.id),
  ];
  const logicVideosWatched = logicVideoIds.filter((id) => watchedSet.has(id)).length;

  const visibleProofs = useMemo(
    () =>
      proofCat === 'All'
        ? PROOF_CARDS
        : PROOF_CARDS.filter((p) => p.category === proofCat),
    [proofCat]
  );

  const visibleObservations = useMemo(() => {
    const q = journalQuery.trim().toLowerCase();
    return progress.observationLog.filter((entry) => {
      if (journalFilterCat !== 'All' && entry.category !== journalFilterCat) return false;
      if (!q) return true;
      return (
        entry.problemRef.toLowerCase().includes(q) ||
        entry.observation.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q)
      );
    });
  }, [progress.observationLog, journalFilterCat, journalQuery]);

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanObs = obsText.trim();
    if (!cleanObs) return;
    onAddObservation({
      id: `obs-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      problemRef: problemRef.trim() || 'General Insight',
      category: obsCategory,
      observation: cleanObs,
      createdAt: new Date().toISOString(),
    });
    setProblemRef('');
    setObsText('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Brain className="w-5 h-5 text-indigo-400" />
            Logic &amp; Thinking Lab — From Problem Statement to Idea
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Train how strong coders derive algorithms before writing C++: "Why It Works" proofs, live editorial thought-process videos, and your 1-line Missed Observation Log.
          </p>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-3.5">
          <div className="text-xs text-slate-400">Proof Checks</div>
          <div className="text-xl font-bold font-mono text-indigo-300 mt-1">
            {proofsPassedCount} / {PROOF_CARDS.length}
          </div>
        </div>
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-3.5">
          <div className="text-xs text-slate-400">Problems Cracked</div>
          <div className="text-xl font-bold font-mono text-emerald-300 mt-1">
            {progress.crackedLogicIds.length}
          </div>
        </div>
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-3.5">
          <div className="text-xs text-slate-400">Intuition Videos</div>
          <div className="text-xl font-bold font-mono text-rose-300 mt-1">
            {logicVideosWatched} / {logicVideoIds.length}
          </div>
        </div>
        <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-3.5">
          <div className="text-xs text-slate-400">Missed Observations</div>
          <div className="text-xl font-bold font-mono text-cyan-300 mt-1">
            {progress.observationLog.length}
          </div>
        </div>
      </div>

      {/* No-Keyboard First 10 Minutes Discipline Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-950/40 via-slate-900 to-cyan-950/30 border border-indigo-500/30 p-4 space-y-2">
        <div className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
          <Compass className="w-4 h-4" />
          The "No-Keyboard First 10 Minutes" Rule
        </div>
        <div className="grid md:grid-cols-3 gap-2.5 text-xs text-slate-200">
          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-2.5">
            <strong className="text-cyan-300">1. What never changes?</strong>{' '}
            <RichText text="Trace `n = 1, 2, 3, 4` and check parity (`sum % 2`), order, or `gcd` invariance." />
          </div>
          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-2.5">
            <strong className="text-emerald-300">2. Can greedy break?</strong> Try constructing a 3-element counterexample before coding any greedy hunch.
          </div>
          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-2.5">
            <strong className="text-amber-300">3. Flip min/max to YES/NO?</strong>{' '}
            <RichText text="Ask if testing a candidate threshold `mid` is much easier than optimizing directly." />
          </div>
        </div>
      </div>

      {/* 3 Sub-Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-900/80 border border-slate-800">
        <button
          onClick={() => onChangeSubTab('proofs')}
          className={`flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
            subTab === 'proofs'
              ? 'bg-indigo-400 text-slate-950'
              : 'text-slate-300 hover:bg-slate-800/70'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          1. &ldquo;Why It Works&rdquo; Proofs ({PROOF_CARDS.length})
        </button>

        <button
          onClick={() => onChangeSubTab('videos')}
          className={`flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
            subTab === 'videos'
              ? 'bg-rose-500 text-slate-950'
              : 'text-slate-300 hover:bg-slate-800/70'
          }`}
        >
          <PlayCircle className="w-4 h-4" />
          2. Problem-Solving Videos ({logicVideosWatched}/{logicVideoIds.length})
        </button>

        <button
          onClick={() => onChangeSubTab('journal')}
          className={`flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
            subTab === 'journal'
              ? 'bg-cyan-500 text-slate-950'
              : 'text-slate-300 hover:bg-slate-800/70'
          }`}
        >
          <BookmarkPlus className="w-4 h-4" />
          3. Missed Observation Log ({progress.observationLog.length})
        </button>
      </div>

      {/* ==================== TAB 1: WHY IT WORKS PROOFS ==================== */}
      {subTab === 'proofs' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {PROOF_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setProofCat(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  proofCat === cat
                    ? 'bg-indigo-500/25 border-indigo-400 text-indigo-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {visibleProofs.map((card) => {
              const passed = progress.completedChecks.includes(card.check.id);
              const picked = checkAnswers[card.id];
              return (
                <div
                  key={card.id}
                  id={`proof-card-${card.id}`}
                  className={`rounded-2xl border p-5 space-y-4 ${
                    highlightedProofId === card.id
                      ? 'bg-indigo-950/30 border-indigo-400 ring-1 ring-indigo-400/50'
                      : passed
                      ? 'bg-emerald-950/15 border-emerald-500/35'
                      : 'bg-slate-900/70 border-slate-800'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/30 text-indigo-300">
                        {card.category}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        CF {card.ratingRange}
                      </span>
                      <h3 className="text-base font-bold text-white">
                        <RichText text={card.title} />
                      </h3>
                    </div>
                    {passed && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">
                        <CheckCircle2 className="w-4 h-4" /> Proof Mastered
                      </span>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                        Pattern Signal (When to Think of This)
                      </div>
                      <p className="text-slate-200 leading-relaxed">
                        <RichText text={card.signal} />
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                        Small-Case Experiment on Paper
                      </div>
                      <p className="text-slate-200 leading-relaxed">
                        <RichText text={card.smallCaseExperiment} />
                      </p>
                    </div>

                    <div className="rounded-xl bg-emerald-950/20 border border-emerald-500/30 p-3 space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                        Why It Is Guaranteed to Work (Plain-English Proof)
                      </div>
                      <p className="text-emerald-100/90 leading-relaxed">
                        <RichText text={card.whyItWorks} />
                      </p>
                    </div>

                    <div className="rounded-xl bg-amber-950/20 border border-amber-500/30 p-3 space-y-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" /> Counterexample Breaking Naive Thinking
                      </div>
                      <p className="text-amber-100/90 leading-relaxed">
                        <RichText text={card.counterexample} />
                      </p>
                    </div>
                  </div>

                  {/* Interactive Proof Check */}
                  <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3.5 space-y-2.5">
                    <div className="text-xs font-semibold text-white">
                      Quick Check: <RichText text={card.check.prompt} />
                    </div>
                    <div className="grid md:grid-cols-2 gap-2">
                      {card.check.options.map((opt, idx) => {
                        const chosen = picked === idx;
                        const isRight = idx === card.check.correctIndex;
                        let cls =
                          'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600';
                        if (picked !== undefined) {
                          if (isRight) cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
                          else if (chosen) cls = 'bg-rose-500/20 border-rose-400 text-rose-200';
                        }
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setCheckAnswers((prev) => ({ ...prev, [card.id]: idx }));
                              if (isRight) onCompleteCheck(card.check.id);
                            }}
                            className={`text-left px-3 py-2 rounded-lg border text-xs transition ${cls}`}
                          >
                            <RichText text={opt} />
                          </button>
                        );
                      })}
                    </div>
                    {picked !== undefined && (
                      <div className="text-xs text-cyan-200 pt-1">
                        <RichText text={card.check.explanation} />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== TAB 2: PROBLEM-SOLVING VIDEOS ==================== */}
      {subTab === 'videos' && (
        <div className="space-y-4">
          {/* Codeforces Rating Tier Filter Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            <button
              type="button"
              onClick={() => setVideoRatingTier('All')}
              className={`text-left rounded-2xl border p-3.5 space-y-1.5 transition ${
                videoRatingTier === 'All'
                  ? 'border-rose-400 bg-rose-500/15'
                  : 'bg-slate-900/70 border-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-rose-300">All Ratings</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded border bg-rose-500/20 text-rose-300 border-rose-500/30">
                  All 4 Tiers
                </span>
              </div>
              <div className="text-[11px] text-slate-300 leading-snug">
                Full intuition progression from 800 to 1900+
              </div>
              <div className="text-[11px] font-mono text-slate-400 pt-0.5">
                {logicVideosWatched} / {logicVideoIds.length} watched
              </div>
            </button>

            {THINKING_VIDEO_TIERS.map((t) => {
              const isSelected = videoRatingTier === t.id;
              const style = TIER_CARD_STYLES[t.accent];
              const tierVideos = curatedThinkingVideos.filter((v) => v.ratingTier === t.id);
              const tierWatched = tierVideos.filter((v) => watchedSet.has(v.id)).length;

              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setVideoRatingTier(t.id)}
                  className={`text-left rounded-2xl border p-3.5 space-y-1.5 transition ${
                    isSelected
                      ? style.borderActive
                      : 'bg-slate-900/70 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className={`font-mono text-xs font-bold whitespace-nowrap ${style.text}`}>
                      CF {t.label}
                    </span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded border whitespace-nowrap ${style.badge}`}>
                      {t.rankLabel}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-300 leading-snug line-clamp-2">
                    {t.focus}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 pt-0.5">
                    {tierWatched} / {tierVideos.length} watched
                  </div>
                </button>
              );
            })}
          </div>

          <VideoPlaylistPanel
            scopeId="logic-thinking-videos"
            scopeTitle="Problem-Solving & Intuition Walkthroughs (Errichto, William Lin, Priyansh, Colin Galen)"
            progress={progress}
            activeRatingTier={videoRatingTier}
            activeRatingLabel={
              videoRatingTier === 'All'
                ? undefined
                : `CF ${THINKING_VIDEO_TIERS.find((t) => t.id === videoRatingTier)?.label}`
            }
            onToggleWatched={onToggleWatchedVideo}
            onSetOverride={onSetVideoOverride}
            onResetOverride={onResetVideoOverride}
            onAddCustomVideo={onAddCustomVideo}
            onDeleteCustomVideo={onDeleteCustomVideo}
            onContinueToLearn={() => onChangeSubTab('proofs')}
            continueLabel="Go to 1. Why It Works Proofs"
            onOpenRelatedModule={(modId) => onOpenModule?.(modId, 'practice')}
            onOpenRelatedProof={(proofId) => {
              setProofCat('All');
              setHighlightedProofId(proofId);
              onChangeSubTab('proofs');
              setTimeout(() => {
                document
                  .getElementById(`proof-card-${proofId}`)
                  ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }, 80);
            }}
          />
        </div>
      )}

      {/* ==================== TAB 3: MISSED OBSERVATION LOG ==================== */}
      {subTab === 'journal' && (
        <div className="space-y-5">
          <form
            onSubmit={handleAddEntry}
            className="rounded-2xl bg-slate-900/75 border border-cyan-500/30 p-5 space-y-3"
          >
            <div>
              <h3 className="text-sm font-bold text-white">
                Add a 1-Line &ldquo;Missed Observation&rdquo;
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Whenever you read an editorial or hint after getting stuck, write ONLY the core 1-sentence insight you missed — not the code.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-3">
              <input
                value={problemRef}
                onChange={(e) => setProblemRef(e.target.value)}
                placeholder="Problem ID / Title (e.g. CF 1374B)"
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
              <select
                value={obsCategory}
                onChange={(e) => setObsCategory(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                {OBS_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input
                value={obsText}
                onChange={(e) => setObsText(e.target.value)}
                placeholder="One sentence: What trick or invariant did I miss?"
                className="md:col-span-2 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <button
              type="submit"
              disabled={!obsText.trim()}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs"
            >
              Save Insight to Log
            </button>
          </form>

          {/* Search & Category Filter */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
              <input
                value={journalQuery}
                onChange={(e) => setJournalQuery(e.target.value)}
                placeholder="Search saved observations or problem IDs..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <select
              value={journalFilterCat}
              onChange={(e) => setJournalFilterCat(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200"
            >
              <option value="All">All Categories</option>
              {OBS_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {visibleObservations.length === 0 ? (
            <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-8 text-center text-xs text-slate-400">
              No observations logged yet matching your filter. Save your first 1-line takeaway above (or click &ldquo;+ Log 1-Line Observation&rdquo; right inside any Practice or Codeforces tab!).
            </div>
          ) : (
            <div className="space-y-2">
              {visibleObservations.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-xl bg-slate-900/75 border border-slate-800 p-3.5 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
                        {entry.problemRef}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {entry.category}
                      </span>
                      <span className="text-slate-500">
                        {new Date(entry.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-100 leading-relaxed">{entry.observation}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteObservation(entry.id)}
                    title="Delete entry"
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-300 hover:bg-rose-500/10 shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
