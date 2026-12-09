import React from 'react';
import { BookOpen, Code2, EyeOff, PlayCircle } from 'lucide-react';
import {
  CustomVideoEntry,
  ModuleDefinition,
  ObservationEntry,
  UserProgress,
  VideoOverride,
} from '../data/types';
import { getProblemsForModule } from '../data/practice';
import { getModuleCfIds } from '../data/cfProblemIds';
import { getCuratedVideosForScope } from '../data/videos';
import { ConceptStudio } from './ConceptStudio';
import { PracticeBankView } from './PracticeBankView';
import { ModuleCodeforcesTab } from './ModuleCodeforcesTab';
import { VideoPlaylistPanel } from './VideoPlaylistPanel';

export type ModuleSubTab = 'videos' | 'learn' | 'practice' | 'cf-ids';

interface Props {
  module: ModuleDefinition;
  subTab: ModuleSubTab;
  progress: UserProgress;
  selectedProblemId?: string;
  initialLessonIdx?: number;
  initialColdMode?: boolean;
  onChangeSubTab: (tab: ModuleSubTab) => void;
  onCompleteCheck: (checkId: string) => void;
  onCompleteConcept: (moduleId: string) => void;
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

export const ModuleWorkspace: React.FC<Props> = ({
  module,
  subTab,
  progress,
  selectedProblemId,
  initialLessonIdx,
  initialColdMode,
  onChangeSubTab,
  onCompleteCheck,
  onCompleteConcept,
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
  const practiceList = getProblemsForModule(module.id);
  const solvedCount = practiceList.filter((p) => Boolean(progress.solvedLabs[p.id])).length;
  const cfIds = getModuleCfIds(module.id);
  const allScopeVideoIds = [
    ...getCuratedVideosForScope(module.id).map((v) => v.id),
    ...(progress.customVideos[module.id] ?? []).map((v) => v.id),
  ];
  const watchedCount = allScopeVideoIds.filter((id) =>
    progress.watchedVideoIds.includes(id)
  ).length;

  return (
    <div className="space-y-6">
      {/* Unified 4-Tab Module Switcher */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-slate-900/80 border border-slate-800">
        <button
          onClick={() => onChangeSubTab('videos')}
          className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            subTab === 'videos'
              ? 'bg-rose-500 text-slate-950'
              : 'text-slate-300 hover:bg-slate-800/70'
          }`}
        >
          <PlayCircle className="w-4 h-4 shrink-0" />
          <span>0. Watch Videos ({watchedCount}/{allScopeVideoIds.length})</span>
        </button>

        <button
          onClick={() => onChangeSubTab('learn')}
          className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            subTab === 'learn'
              ? 'bg-cyan-500 text-slate-950'
              : 'text-slate-300 hover:bg-slate-800/70'
          }`}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          <span>1. Learn &amp; Explain ({module.mentalModels.length})</span>
        </button>

        <button
          onClick={() => onChangeSubTab('practice')}
          className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            subTab === 'practice'
              ? 'bg-emerald-500 text-slate-950'
              : 'text-slate-300 hover:bg-slate-800/70'
          }`}
        >
          <Code2 className="w-4 h-4 shrink-0" />
          <span>2. Practice ({solvedCount}/{practiceList.length})</span>
        </button>

        <button
          onClick={() => onChangeSubTab('cf-ids')}
          className={`inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            subTab === 'cf-ids'
              ? 'bg-amber-400 text-slate-950'
              : 'text-slate-300 hover:bg-slate-800/70'
          }`}
        >
          <EyeOff className="w-4 h-4 shrink-0" />
          <span>3. CF IDs ({cfIds.length}, No Hints)</span>
        </button>
      </div>

      {subTab === 'videos' && (
        <VideoPlaylistPanel
          scopeId={module.id}
          scopeTitle={module.title}
          progress={progress}
          onToggleWatched={onToggleWatchedVideo}
          onSetOverride={onSetVideoOverride}
          onResetOverride={onResetVideoOverride}
          onAddCustomVideo={onAddCustomVideo}
          onDeleteCustomVideo={onDeleteCustomVideo}
          onContinueToLearn={() => onChangeSubTab('learn')}
          continueLabel="Go to 1. Learn & Explain"
          onOpenLogicVideos={onOpenLogicVideos}
        />
      )}

      {subTab === 'learn' && (
        <ConceptStudio
          module={module}
          initialLessonIdx={initialLessonIdx}
          completedConcepts={progress.completedConcepts}
          completedChecks={progress.completedChecks}
          onCompleteCheck={onCompleteCheck}
          onCompleteConcept={onCompleteConcept}
          onStartPractice={() => onChangeSubTab('practice')}
        />
      )}

      {subTab === 'practice' && (
        <PracticeBankView
          module={module}
          progress={progress}
          selectedProblemId={selectedProblemId}
          initialColdMode={initialColdMode}
          onSelectProblem={onSelectProblem}
          onUpdateDraft={onUpdateDraft}
          onSolveProblem={onSolveProblem}
          onFailedAttempt={onFailedAttempt}
          onCrackLogic={onCrackLogic}
          onAddObservation={onAddObservation}
        />
      )}

      {subTab === 'cf-ids' && (
        <ModuleCodeforcesTab
          module={module}
          progress={progress}
          onToggleManualSolved={onToggleManualCfSolved}
          onAddObservation={onAddObservation}
        />
      )}
    </div>
  );
};
