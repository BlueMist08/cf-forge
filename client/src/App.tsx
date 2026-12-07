import React, { useEffect, useRef, useState } from 'react';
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
  PlaySquare,
  Settings,
  Target,
  Trophy,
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
import { RoadmapView } from './components/dashboard/RoadmapView';
import { PlaylistMapView } from './components/dashboard/PlaylistMapView';
import { ModuleSubTab, ModuleWorkspace } from './components/ModuleWorkspace';
import { MathStudioView, MathSubTab } from './components/MathStudioView';
import { LogicLabView, LogicSubTab } from './components/LogicLabView';
import { PatternArenaView } from './components/PatternArenaView';
import { CodeforcesSyncView } from './components/CodeforcesSyncView';
import { SettingsView } from './components/SettingsView';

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
  },
};

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('today');
  const [activeModuleId, setActiveModuleId] = useState<string>(ALL_MODULES[0].id);
  const [moduleSubTab, setModuleSubTab] = useState<ModuleSubTab>('learn');
  const [selectedProblemId, setSelectedProblemId] = useState<string | undefined>(undefined);
  const [activeMathTierId, setActiveMathTierId] = useState<MathRatingTierId>(MATH_TIERS[0].id);
  const [mathSubTab, setMathSubTab] = useState<MathSubTab>('teach');
  const [selectedMathProblemId, setSelectedMathProblemId] = useState<string | undefined>(undefined);
  const [logicSubTab, setLogicSubTab] = useState<LogicSubTab>('proofs');

  const [progress, setProgress] = useState<UserProgress>(INITIAL_PROGRESS);
  const progressRef = useRef<UserProgress>(INITIAL_PROGRESS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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

  const handleOpenModule = (moduleId: string, subTab: ModuleSubTab = 'learn', problemId?: string) => {
    setActiveModuleId(moduleId);
    setModuleSubTab(subTab);
    if (problemId) {
      setSelectedProblemId(problemId);
    } else {
      const firstProb = getProblemsForModule(moduleId)[0];
      setSelectedProblemId(firstProb?.id);
    }
    setActiveTab('module');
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

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900/90 border-b md:border-b-0 md:border-r border-slate-800 p-4 flex flex-col justify-between gap-4 shrink-0">
        <div className="space-y-5">
          <div className="flex items-center gap-2.5 px-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center text-slate-950 font-black">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-white leading-tight">CF Forge</div>
              <div className="text-[11px] text-cyan-400 font-mono">Zero-to-CF Studio</div>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition ${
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
          <div className="space-y-1.5 pt-2 border-t border-slate-800">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 px-1 flex items-center gap-1">
              <Layers className="w-3 h-3" /> Active Module
            </label>
            <select
              value={activeModule.id}
              onChange={(e) => handleOpenModule(e.target.value, moduleSubTab)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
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
        <div className="space-y-2.5 pt-3 border-t border-slate-800">
          <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3 space-y-1.5 text-[11px]">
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
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-cyan-300"
          >
            <Download className="w-3.5 h-3.5" />
            Backup (.json)
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 md:p-7 overflow-y-auto">
        {loading ? (
          <div className="text-sm text-slate-400">Loading CF Forge workspace...</div>
        ) : (
          <div className="max-w-6xl mx-auto">
            {activeTab === 'today' && (
              <TodaySession
                progress={progress}
                onOpenModule={handleOpenModule}
                onOpenMath={handleOpenMath}
                onOpenLogic={(sub = 'proofs') => {
                  setLogicSubTab(sub);
                  setActiveTab('logic');
                }}
                onOpenPatterns={() => setActiveTab('patterns')}
                onOpenPlaylist={() => setActiveTab('playlist')}
                onOpenBackup={() => setActiveTab('settings')}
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
                onOpenLogicVideos={() => {
                  setLogicSubTab('videos');
                  setActiveTab('logic');
                }}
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
                onOpenLogicVideos={() => {
                  setLogicSubTab('videos');
                  setActiveTab('logic');
                }}
              />
            )}

            {activeTab === 'logic' && (
              <LogicLabView
                subTab={logicSubTab}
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
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
