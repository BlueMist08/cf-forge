import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Brain,
  Calculator,
  Compass,
  Download,
  Flame,
  GraduationCap,
  Layers,
  Map,
  Menu,
  PlaySquare,
  Search,
  Settings,
  Target,
  Trophy,
  X,
} from 'lucide-react';
import { fetchProgress, resetProgressApi, saveProgress } from './api';
import { ALL_MODULES, getModuleById } from './data/curriculum';
import { ALL_PRACTICE_PROBLEMS, getProblemsForModule } from './data/practice';
import { ALL_MATH_PROBLEMS, MATH_TIERS, getMathProblemsForTier } from './data/math';
import {
  CustomVideoEntry,
  MathRatingTierId,
  ObservationEntry,
  UserProgress,
  VideoOverride,
} from './data/types';
import { TodaySession } from './components/dashboard/TodaySession';
import type { ModuleSubTab } from './components/ModuleWorkspace';
import type { MathSubTab } from './components/MathStudioView';
import type { LogicSubTab } from './components/LogicLabView';

const RoadmapView = lazy(() =>
  import('./components/dashboard/RoadmapView').then((m) => ({ default: m.RoadmapView }))
);
const PlaylistMapView = lazy(() =>
  import('./components/dashboard/PlaylistMapView').then((m) => ({ default: m.PlaylistMapView }))
);
const ModuleWorkspace = lazy(() =>
  import('./components/ModuleWorkspace').then((m) => ({ default: m.ModuleWorkspace }))
);
const MathStudioView = lazy(() =>
  import('./components/MathStudioView').then((m) => ({ default: m.MathStudioView }))
);
const LogicLabView = lazy(() =>
  import('./components/LogicLabView').then((m) => ({ default: m.LogicLabView }))
);
const PatternArenaView = lazy(() =>
  import('./components/PatternArenaView').then((m) => ({ default: m.PatternArenaView }))
);
const CodeforcesSyncView = lazy(() =>
  import('./components/CodeforcesSyncView').then((m) => ({ default: m.CodeforcesSyncView }))
);
const SettingsView = lazy(() =>
  import('./components/SettingsView').then((m) => ({ default: m.SettingsView }))
);
const GlobalSearchModal = lazy(() =>
  import('./components/GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal }))
);

type TabId =
  | 'today'
  | 'roadmap'
  | 'module'
  | 'maths'
  | 'logic'
  | 'playlist'
  | 'patterns'
  | 'codeforces'
  | 'settings';

const INITIAL_PROGRESS: UserProgress = {
  completedConcepts: [],
  completedChecks: [],
  solvedLabs: {},
  coldSolved: {},
  patternArenaStats: {
    answered: 0,
    correct: 0,
    bestStreak: 0,
    currentStreak: 0,
  },
  reviewQueue: [],
  drafts: {},
  cfHandle: '',
  cfSolvedIds: [],
  cfManualSolvedIds: [],
  watchedVideoIds: [],
  videoOverrides: {},
  customVideos: {},
  crackedLogicIds: [],
  observationLog: [],
  settings: {
    geminiApiKey: '',
    cpTemplateUnlocked: false,
    preferCpTemplate: false,
    dailyGoal: 3,
  },
};

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('today');
  const [activeModuleId, setActiveModuleId] = useState<string>(ALL_MODULES[0].id);
  const [moduleSubTab, setModuleSubTab] = useState<ModuleSubTab>('learn');
  const [selectedProblemId, setSelectedProblemId] = useState<string | undefined>(undefined);
  const [initialLessonIdx, setInitialLessonIdx] = useState<number | undefined>(undefined);
  const [activeMathTierId, setActiveMathTierId] = useState<MathRatingTierId>(MATH_TIERS[0].id);
  const [mathSubTab, setMathSubTab] = useState<MathSubTab>('teach');
  const [selectedMathProblemId, setSelectedMathProblemId] = useState<string | undefined>(undefined);
  const [logicSubTab, setLogicSubTab] = useState<LogicSubTab>('proofs');
  const [initialProofId, setInitialProofId] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const [progress, setProgress] = useState<UserProgress>(INITIAL_PROGRESS);
  const progressRef = useRef<UserProgress>(INITIAL_PROGRESS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    let mounted = true;
    fetchProgress()
      .then((data) => {
        if (!mounted) return;
        const normalized: UserProgress = {
          ...INITIAL_PROGRESS,
          ...data,
          cfManualSolvedIds: data.cfManualSolvedIds ?? [],
          watchedVideoIds: data.watchedVideoIds ?? [],
          videoOverrides: data.videoOverrides ?? {},
          customVideos: data.customVideos ?? {},
          crackedLogicIds: data.crackedLogicIds ?? [],
          observationLog: data.observationLog ?? [],
          settings: {
            ...INITIAL_PROGRESS.settings,
            ...(data.settings ?? {}),
          },
        };
        progressRef.current = normalized;
        setProgress(normalized);
        const upNext = ALL_MODULES.find((m) => !normalized.completedConcepts.includes(m.id));
        if (upNext) setActiveModuleId(upNext.id);
      })
      .catch(() => {
        // Fallback to initial state if server temporarily unreachable
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const persistProgress = async (next: UserProgress) => {
    setSaving(true);
    try {
      await saveProgress(next);
    } catch {
      // Keep UI responsive; subsequent writes will sync full state
    } finally {
      setSaving(false);
    }
  };

  const updateProgress = (updater: (prev: UserProgress) => UserProgress) => {
    const next = updater(progressRef.current);
    progressRef.current = next;
    setProgress(next);
    void persistProgress(next);
  };

  const handleOpenModule = (
    moduleId: string,
    subTab: ModuleSubTab = 'learn',
    problemId?: string,
    lessonIdx?: number
  ) => {
    setActiveModuleId(moduleId);
    setModuleSubTab(subTab);
    setInitialLessonIdx(lessonIdx);
    if (problemId) {
      setSelectedProblemId(problemId);
    } else {
      const firstProb = getProblemsForModule(moduleId)[0];
      setSelectedProblemId(firstProb?.id);
    }
    setActiveTab('module');
    setMobileMenuOpen(false);
  };

  const handleOpenMath = (tierId: MathRatingTierId, subTab: MathSubTab = 'teach', problemId?: string) => {
    setActiveMathTierId(tierId);
    setMathSubTab(subTab);
    if (problemId) {
      setSelectedMathProblemId(problemId);
    } else {
      const firstProb = getMathProblemsForTier(tierId)[0];
      setSelectedMathProblemId(firstProb?.id);
    }
    setActiveTab('maths');
    setMobileMenuOpen(false);
  };

  const handleOpenLogic = (subTab: LogicSubTab = 'proofs', proofId?: string) => {
    setLogicSubTab(subTab);
    setInitialProofId(proofId);
    setActiveTab('logic');
    setMobileMenuOpen(false);
  };

  const handleCompleteCheck = (checkId: string) => {
    updateProgress((prev) => {
      if (prev.completedChecks.includes(checkId)) return prev;
      return {
        ...prev,
        completedChecks: [...prev.completedChecks, checkId],
      };
    });
  };

  const handleCompleteConcept = (moduleId: string) => {
    updateProgress((prev) => {
      if (prev.completedConcepts.includes(moduleId)) return prev;
      return {
        ...prev,
        completedConcepts: [...prev.completedConcepts, moduleId],
      };
    });
  };

  const handleUpdateDraft = (problemKey: string, code: string) => {
    updateProgress((prev) => ({
      ...prev,
      drafts: {
        ...prev.drafts,
        [problemKey]: code,
      },
    }));
  };

  const handleSolveProblem = (payload: {
    problemId: string;
    coldMode: boolean;
    timeSec: number;
    usedHints: number;
    skippedToCode: boolean;
    attempts: number;
  }) => {
    updateProgress((prev) => {
      const existing = prev.solvedLabs[payload.problemId];
      const nextSolvedLabs = {
        ...prev.solvedLabs,
        [payload.problemId]: {
          solvedAt: new Date().toISOString(),
          usedHints: existing ? Math.min(existing.usedHints, payload.usedHints) : payload.usedHints,
          skippedToCode: existing ? existing.skippedToCode && payload.skippedToCode : payload.skippedToCode,
          attempts: (existing?.attempts ?? 0) + payload.attempts,
        },
      };

      const nextCold = payload.coldMode
        ? {
            ...prev.coldSolved,
            [payload.problemId]: { solvedAt: new Date().toISOString(), timeSec: payload.timeSec },
          }
        : prev.coldSolved;

      let nextQueue = prev.reviewQueue.filter((r) => r.problemId !== payload.problemId);
      if (payload.usedHints >= 2 || payload.skippedToCode || payload.attempts >= 3) {
        const due = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString();
        nextQueue = [
          ...nextQueue,
          {
            problemId: payload.problemId,
            dueAt: due,
            intervalDays: 2,
            reason:
              payload.usedHints >= 2
                ? `Solved using ${payload.usedHints} hints — revisit cold later`
                : 'Multiple attempts needed — revisit cold',
          },
        ];
      }

      const unlockedTemplate =
        prev.settings.cpTemplateUnlocked || Object.keys(nextSolvedLabs).length >= 5;

      return {
        ...prev,
        solvedLabs: nextSolvedLabs,
        coldSolved: nextCold,
        reviewQueue: nextQueue,
        settings: {
          ...prev.settings,
          cpTemplateUnlocked: unlockedTemplate,
        },
      };
    });
  };

  const handleFailedAttempt = (problemId: string, verdict: string) => {
    updateProgress((prev) => {
      if (prev.reviewQueue.some((r) => r.problemId === problemId)) return prev;
      return {
        ...prev,
        reviewQueue: [
          ...prev.reviewQueue,
          {
            problemId,
            dueAt: new Date().toISOString(),
            intervalDays: 1,
            reason: `Last attempt returned ${verdict}`,
          },
        ],
      };
    });
  };

  const handleToggleManualCfSolved = (cfId: string) => {
    updateProgress((prev) => {
      const exists = prev.cfManualSolvedIds.includes(cfId);
      return {
        ...prev,
        cfManualSolvedIds: exists
          ? prev.cfManualSolvedIds.filter((id) => id !== cfId)
          : [...prev.cfManualSolvedIds, cfId],
      };
    });
  };

  const handleRecordPatternAnswer = (correct: boolean) => {
    updateProgress((prev) => {
      const stats = prev.patternArenaStats;
      const nextStreak = correct ? stats.currentStreak + 1 : 0;
      return {
        ...prev,
        patternArenaStats: {
          answered: stats.answered + 1,
          correct: stats.correct + (correct ? 1 : 0),
          currentStreak: nextStreak,
          bestStreak: Math.max(stats.bestStreak, nextStreak),
        },
      };
    });
  };

  const handleSaveCfSync = (handle: string, solvedIds: string[]) => {
    updateProgress((prev) => ({
      ...prev,
      cfHandle: handle,
      cfSolvedIds: solvedIds,
    }));
  };

  const handleUpdateSettings = (partial: Partial<UserProgress['settings']>, cfHandle?: string) => {
    updateProgress((prev) => ({
      ...prev,
      cfHandle: cfHandle !== undefined ? cfHandle : prev.cfHandle,
      settings: {
        ...prev.settings,
        ...partial,
      },
    }));
  };

  const handleProgressReplaced = (next: UserProgress) => {
    const normalized: UserProgress = {
      ...INITIAL_PROGRESS,
      ...next,
      cfManualSolvedIds: next.cfManualSolvedIds ?? [],
      watchedVideoIds: next.watchedVideoIds ?? [],
      videoOverrides: next.videoOverrides ?? {},
      customVideos: next.customVideos ?? {},
      crackedLogicIds: next.crackedLogicIds ?? [],
      observationLog: next.observationLog ?? [],
      settings: {
        ...INITIAL_PROGRESS.settings,
        ...(next.settings ?? {}),
      },
    };
    progressRef.current = normalized;
    setProgress(normalized);
  };

  const handleToggleWatchedVideo = (videoId: string) => {
    updateProgress((prev) => {
      const exists = prev.watchedVideoIds.includes(videoId);
      return {
        ...prev,
        watchedVideoIds: exists
          ? prev.watchedVideoIds.filter((id) => id !== videoId)
          : [...prev.watchedVideoIds, videoId],
      };
    });
  };

  const handleSetVideoOverride = (videoId: string, override: VideoOverride) => {
    updateProgress((prev) => ({
      ...prev,
      videoOverrides: {
        ...prev.videoOverrides,
        [videoId]: override,
      },
    }));
  };

  const handleResetVideoOverride = (videoId: string) => {
    updateProgress((prev) => {
      const next = { ...prev.videoOverrides };
      delete next[videoId];
      return {
        ...prev,
        videoOverrides: next,
      };
    });
  };

  const handleAddCustomVideo = (scopeId: string, entry: CustomVideoEntry) => {
    updateProgress((prev) => {
      const existing = prev.customVideos[scopeId] ?? [];
      return {
        ...prev,
        customVideos: {
          ...prev.customVideos,
          [scopeId]: [...existing, entry],
        },
      };
    });
  };

  const handleDeleteCustomVideo = (scopeId: string, videoId: string) => {
    updateProgress((prev) => {
      const nextList = (prev.customVideos[scopeId] ?? []).filter((v) => v.id !== videoId);
      const nextCustom = { ...prev.customVideos };
      if (nextList.length === 0) delete nextCustom[scopeId];
      else nextCustom[scopeId] = nextList;
      return {
        ...prev,
        watchedVideoIds: prev.watchedVideoIds.filter((id) => id !== videoId),
        customVideos: nextCustom,
      };
    });
  };

  const handleCrackLogic = (problemId: string) => {
    updateProgress((prev) => {
      if (prev.crackedLogicIds.includes(problemId)) return prev;
      return {
        ...prev,
        crackedLogicIds: [...prev.crackedLogicIds, problemId],
      };
    });
  };

  const handleAddObservation = (entry: ObservationEntry) => {
    updateProgress((prev) => ({
      ...prev,
      observationLog: [entry, ...prev.observationLog],
    }));
  };

  const handleDeleteObservation = (id: string) => {
    updateProgress((prev) => ({
      ...prev,
      observationLog: prev.observationLog.filter((o) => o.id !== id),
    }));
  };

  const handleResetProgress = async () => {
    const fresh = await resetProgressApi();
    handleProgressReplaced(fresh);
  };

  const handleQuickDownloadBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'cf-forge',
      progress: progressRef.current,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cf-forge-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeModule = getModuleById(activeModuleId) ?? ALL_MODULES[0];
  const solvedPracticeCount = ALL_PRACTICE_PROBLEMS.filter((p) =>
    Boolean(progress.solvedLabs[p.id])
  ).length;
  const solvedMathPracticeCount = ALL_MATH_PROBLEMS.filter((p) =>
    Boolean(progress.solvedLabs[p.id])
  ).length;

  const navItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'today', label: "Today's Session", icon: <Compass className="w-4 h-4" /> },
    { id: 'roadmap', label: 'CP & DSA Roadmap', icon: <Map className="w-4 h-4" /> },
    { id: 'module', label: 'Module Workspace', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'maths', label: 'CF Maths Studio', icon: <Calculator className="w-4 h-4" /> },
    { id: 'logic', label: 'Logic & Thinking Lab', icon: <Brain className="w-4 h-4" /> },
    { id: 'playlist', label: 'Playlist Map (1–149)', icon: <PlaySquare className="w-4 h-4" /> },
    { id: 'patterns', label: 'Pattern Arena', icon: <Target className="w-4 h-4" /> },
    { id: 'codeforces', label: 'Codeforces IDs (No Hints)', icon: <Trophy className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings & Backup', icon: <Settings className="w-4 h-4" /> },
  ];

  const activeTabLabel = navItems.find((i) => i.id === activeTab)?.label ?? 'CF Forge';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col lg:flex-row">
      {/* Mobile / Tablet Sticky Top Bar */}
      <header className="lg:hidden sticky top-0 z-30 h-14 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-3.5 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="p-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-slate-200 shrink-0"
          >
            <Menu className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <div className="text-xs font-bold text-white leading-tight truncate">
              CF Forge • <span className="text-cyan-300">{activeTabLabel}</span>
            </div>
            <div className="text-[10px] font-mono text-emerald-400 truncate">
              Practice {solvedPracticeCount}/{ALL_PRACTICE_PROBLEMS.length} • Maths {solvedMathPracticeCount}/{ALL_MATH_PROBLEMS.length}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="Search curriculum"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 shrink-0"
        >
          <Search className="w-3.5 h-3.5 text-cyan-400" />
          <span>Search</span>
        </button>
      </header>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/75 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar (Slide-over on < lg, Sticky full-height on >= lg) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 lg:w-64 lg:static lg:sticky lg:top-0 lg:h-screen overflow-y-auto bg-slate-900/95 border-r border-slate-800 p-3.5 flex flex-col justify-between gap-3 shrink-0 transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 px-1.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center text-slate-950 font-black">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <div className="font-bold text-sm text-white leading-tight">CF Forge</div>
                <div className="text-[10px] text-cyan-400 font-mono">Zero-to-CF Studio</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setSearchOpen(true);
            }}
            className="w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-slate-950/90 hover:bg-slate-800 border border-slate-800 text-xs text-slate-400 hover:text-white transition"
          >
            <span className="inline-flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-cyan-400" /> Quick Search...
            </span>
            <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-400">
              Ctrl+K
            </kbd>
          </button>

          <nav className="space-y-0.5">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                    active
                      ? 'bg-cyan-500/15 text-cyan-200 border border-cyan-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60 border border-transparent'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Module Quick Switcher */}
          <div className="space-y-1 pt-2 border-t border-slate-800">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 px-1 flex items-center gap-1">
              <Layers className="w-3 h-3" /> Active Module
            </label>
            <select
              value={activeModule.id}
              onChange={(e) => handleOpenModule(e.target.value, moduleSubTab)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              {ALL_MODULES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Footer Progress + 1-Click Backup */}
        <div className="space-y-2 pt-2.5 border-t border-slate-800">
          <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-2.5 space-y-1 text-[11px]">
            <div className="flex items-center justify-between text-slate-300">
              <span>Practice Bank</span>
              <span className="font-mono text-emerald-400">
                {solvedPracticeCount}/{ALL_PRACTICE_PROBLEMS.length}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>CF Maths</span>
              <span className="font-mono text-cyan-300">
                {solvedMathPracticeCount}/{ALL_MATH_PROBLEMS.length}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span className="flex items-center gap-1">
                <Flame className="w-3 h-3 text-orange-400" /> Pattern Streak
              </span>
              <span className="font-mono text-white">{progress.patternArenaStats.currentStreak}</span>
            </div>
            <div className="text-[10px] text-slate-500">
              {loading ? 'Loading local save...' : saving ? 'Saving to disk...' : 'All changes saved locally'}
            </div>
          </div>

          <button
            onClick={handleQuickDownloadBackup}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-cyan-300"
          >
            <Download className="w-3.5 h-3.5" />
            Backup (.json)
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-5 lg:p-7 overflow-y-auto overflow-x-hidden">
        {loading ? (
          <div className="text-sm text-slate-400">Loading CF Forge workspace...</div>
        ) : (
          <div className="max-w-6xl mx-auto">
            <Suspense
              fallback={
                <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 text-xs font-mono text-slate-400">
                  Loading workspace view...
                </div>
              }
            >
              {activeTab === 'today' && (
                <TodaySession
                  progress={progress}
                  onOpenModule={handleOpenModule}
                  onOpenMath={handleOpenMath}
                  onOpenLogic={(sub = 'proofs', proofId) => handleOpenLogic(sub, proofId)}
                  onOpenPatterns={() => setActiveTab('patterns')}
                  onOpenPlaylist={() => setActiveTab('playlist')}
                  onOpenBackup={() => setActiveTab('settings')}
                  onUpdateDailyGoal={(dailyGoal) => handleUpdateSettings({ dailyGoal })}
                />
              )}

              {activeTab === 'roadmap' && (
                <RoadmapView
                  progress={progress}
                  onOpenModule={(modId, subTab, probId) => handleOpenModule(modId, subTab, probId)}
                />
              )}

              {activeTab === 'module' && (
                <ModuleWorkspace
                  module={activeModule}
                  subTab={moduleSubTab}
                  progress={progress}
                  selectedProblemId={selectedProblemId}
                  initialLessonIdx={initialLessonIdx}
                  onChangeSubTab={setModuleSubTab}
                  onCompleteCheck={handleCompleteCheck}
                  onCompleteConcept={handleCompleteConcept}
                  onSelectProblem={(pid) => setSelectedProblemId(pid)}
                  onUpdateDraft={handleUpdateDraft}
                  onSolveProblem={handleSolveProblem}
                  onFailedAttempt={handleFailedAttempt}
                  onToggleManualCfSolved={handleToggleManualCfSolved}
                  onToggleWatchedVideo={handleToggleWatchedVideo}
                  onSetVideoOverride={handleSetVideoOverride}
                  onResetVideoOverride={handleResetVideoOverride}
                  onAddCustomVideo={handleAddCustomVideo}
                  onDeleteCustomVideo={handleDeleteCustomVideo}
                  onCrackLogic={handleCrackLogic}
                  onAddObservation={handleAddObservation}
                  onOpenLogicVideos={() => handleOpenLogic('videos')}
                />
              )}

              {activeTab === 'maths' && (
                <MathStudioView
                  activeTierId={activeMathTierId}
                  subTab={mathSubTab}
                  progress={progress}
                  selectedProblemId={selectedMathProblemId}
                  onSelectTier={(tid) => handleOpenMath(tid, mathSubTab)}
                  onChangeSubTab={setMathSubTab}
                  onCompleteCheck={handleCompleteCheck}
                  onSelectProblem={(pid) => setSelectedMathProblemId(pid)}
                  onUpdateDraft={handleUpdateDraft}
                  onSolveProblem={handleSolveProblem}
                  onFailedAttempt={handleFailedAttempt}
                  onToggleManualCfSolved={handleToggleManualCfSolved}
                  onToggleWatchedVideo={handleToggleWatchedVideo}
                  onSetVideoOverride={handleSetVideoOverride}
                  onResetVideoOverride={handleResetVideoOverride}
                  onAddCustomVideo={handleAddCustomVideo}
                  onDeleteCustomVideo={handleDeleteCustomVideo}
                  onCrackLogic={handleCrackLogic}
                  onAddObservation={handleAddObservation}
                  onOpenLogicVideos={() => handleOpenLogic('videos')}
                />
              )}

              {activeTab === 'logic' && (
                <LogicLabView
                  subTab={logicSubTab}
                  initialProofId={initialProofId}
                  progress={progress}
                  onChangeSubTab={setLogicSubTab}
                  onCompleteCheck={handleCompleteCheck}
                  onToggleWatchedVideo={handleToggleWatchedVideo}
                  onSetVideoOverride={handleSetVideoOverride}
                  onResetVideoOverride={handleResetVideoOverride}
                  onAddCustomVideo={handleAddCustomVideo}
                  onDeleteCustomVideo={handleDeleteCustomVideo}
                  onAddObservation={handleAddObservation}
                  onDeleteObservation={handleDeleteObservation}
                  onOpenModule={(modId, sub = 'learn') => handleOpenModule(modId, sub)}
                />
              )}

              {activeTab === 'playlist' && (
                <PlaylistMapView
                  progress={progress}
                  onOpenModule={(modId) => handleOpenModule(modId, 'learn')}
                />
              )}

              {activeTab === 'patterns' && (
                <PatternArenaView
                  progress={progress}
                  onRecordAnswer={handleRecordPatternAnswer}
                />
              )}

              {activeTab === 'codeforces' && (
                <CodeforcesSyncView
                  cfHandle={progress.cfHandle}
                  cfSolvedIds={progress.cfSolvedIds}
                  cfManualSolvedIds={progress.cfManualSolvedIds}
                  onSaveSync={handleSaveCfSync}
                  onToggleManualSolved={handleToggleManualCfSolved}
                  onOpenModule={(modId) => handleOpenModule(modId, 'cf-ids')}
                />
              )}

              {activeTab === 'settings' && (
                <SettingsView
                  progress={progress}
                  onUpdateSettings={handleUpdateSettings}
                  onProgressReplaced={handleProgressReplaced}
                  onResetProgress={handleResetProgress}
                />
              )}
            </Suspense>
          </div>
        )}
      </main>

      {searchOpen && (
        <Suspense fallback={null}>
          <GlobalSearchModal
            isOpen={searchOpen}
            onClose={() => setSearchOpen(false)}
            onOpenModule={handleOpenModule}
            onOpenMath={(tierId, sub = 'teach', probId) => handleOpenMath(tierId, sub, probId)}
            onOpenLogic={(sub, proofId) => handleOpenLogic(sub, proofId)}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
