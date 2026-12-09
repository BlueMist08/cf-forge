import React, { useEffect, useRef, useState } from 'react';
import {
  Archive,
  CheckCircle2,
  Download,
  HardDrive,
  KeyRound,
  Loader2,
  RotateCcw,
  Settings,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  BackupEntry,
  createServerBackup,
  listServerBackups,
  restoreServerBackup,
} from '../api';
import { UserProgress } from '../data/types';
import { ALL_MODULES } from '../data/curriculum';
import { ALL_PRACTICE_PROBLEMS } from '../data/practice';
import { ALL_MATH_PROBLEMS } from '../data/math';
import { getAllUniqueCfIds } from '../data/cfProblemIds';
import { RichText } from './RichText';

interface Props {
  progress: UserProgress;
  onUpdateSettings: (partial: Partial<UserProgress['settings']>, cfHandle?: string) => void;
  onProgressReplaced: (next: UserProgress) => void;
  onResetProgress: () => void;
}

export const SettingsView: React.FC<Props> = ({
  progress,
  onUpdateSettings,
  onProgressReplaced,
  onResetProgress,
}) => {
  const [apiKey, setApiKey] = useState(progress.settings.geminiApiKey);
  const [cfHandle, setCfHandle] = useState(progress.cfHandle);
  const [preferCpTemplate, setPreferCpTemplate] = useState(progress.settings.preferCpTemplate);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const [backups, setBackups] = useState<BackupEntry[]>([]);
  const [loadingBackups, setLoadingBackups] = useState(false);
  const [backupBusy, setBackupBusy] = useState(false);
  const [backupMsg, setBackupMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const loadBackups = async () => {
    setLoadingBackups(true);
    try {
      const list = await listServerBackups();
      setBackups(list);
    } catch {
      // Ignore if offline or endpoint busy
    } finally {
      setLoadingBackups(false);
    }
  };

  useEffect(() => {
    loadBackups();
  }, []);

  useEffect(() => {
    setApiKey(progress.settings.geminiApiKey);
    setCfHandle(progress.cfHandle);
    setPreferCpTemplate(progress.settings.preferCpTemplate);
  }, [progress.settings.geminiApiKey, progress.cfHandle, progress.settings.preferCpTemplate]);

  const handleSaveSettings = () => {
    onUpdateSettings(
      {
        geminiApiKey: apiKey.trim(),
        preferCpTemplate,
      },
      cfHandle.trim()
    );
    setSavedMsg('Settings saved locally.');
    setTimeout(() => setSavedMsg(null), 2500);
  };

  const handleDownloadJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'cf-forge',
      progress,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cf-forge-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMsg({ kind: 'ok', text: 'Downloaded progress backup (.json) to your computer.' });
  };

  const handleCreateSnapshot = async () => {
    setBackupBusy(true);
    setBackupMsg(null);
    try {
      const res = await createServerBackup();
      setBackupMsg({ kind: 'ok', text: `Saved disk snapshot: ${res.filename}` });
      await loadBackups();
    } catch {
      setBackupMsg({ kind: 'err', text: 'Failed to create server snapshot.' });
    } finally {
      setBackupBusy(false);
    }
  };

  const handleRestoreSnapshot = async (filename: string) => {
    setBackupBusy(true);
    setBackupMsg(null);
    try {
      const restored = await restoreServerBackup({ filename });
      onProgressReplaced(restored);
      setBackupMsg({ kind: 'ok', text: `Restored progress from ${filename}.` });
    } catch {
      setBackupMsg({ kind: 'err', text: `Failed to restore ${filename}.` });
    } finally {
      setBackupBusy(false);
    }
  };

  const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBackupBusy(true);
    setBackupMsg(null);
    try {
      const raw = await file.text();
      const parsed = JSON.parse(raw);
      const candidate =
        parsed && typeof parsed === 'object' && parsed.progress && typeof parsed.progress === 'object'
          ? parsed.progress
          : parsed;
      const restored = await restoreServerBackup({ progress: candidate });
      onProgressReplaced(restored);
      setBackupMsg({ kind: 'ok', text: `Restored progress from uploaded file "${file.name}".` });
    } catch {
      setBackupMsg({ kind: 'err', text: 'Invalid backup JSON file. Could not restore.' });
    } finally {
      setBackupBusy(false);
    }
  };

  const activePracticeSolved = ALL_PRACTICE_PROBLEMS.filter((p) =>
    Boolean(progress.solvedLabs[p.id])
  ).length;
  const activeMathSolved = ALL_MATH_PROBLEMS.filter((p) =>
    Boolean(progress.solvedLabs[p.id])
  ).length;
  const activeModuleCompleted = ALL_MODULES.filter((m) =>
    progress.completedConcepts.includes(m.id)
  ).length;
  const allCfIds = getAllUniqueCfIds();
  const cfSolvedSet = new Set([...progress.cfSolvedIds, ...progress.cfManualSolvedIds]);
  const cfTotalCount = allCfIds.filter((id) => cfSolvedSet.has(id)).length;
  const draftsCount = Object.keys(progress.drafts).length;

  return (
    <div className="max-w-3xl space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Settings className="w-5 h-5 text-cyan-400" />
          Settings &amp; Progress Backup
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Back up or restore all learning progress, code drafts, solved problems, and configure local preferences.
        </p>
      </div>

      {/* Backup & Restore Card */}
      <div className="rounded-2xl bg-slate-900/75 border border-cyan-500/30 p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Archive className="w-4 h-4 text-cyan-400" />
              Backup &amp; Restore Progress
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              <RichText text="Export your complete progress as a `.json` file or save snapshots inside `server/data/backups/`." />
            </p>
          </div>
          <div className="text-[11px] font-mono text-slate-300 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5">
            {activeModuleCompleted}/{ALL_MODULES.length} modules • {activePracticeSolved}/{ALL_PRACTICE_PROBLEMS.length} practice • {activeMathSolved}/{ALL_MATH_PROBLEMS.length} maths • {cfTotalCount}/{allCfIds.length} CF • {progress.watchedVideoIds.length} videos • {draftsCount} drafts
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs"
          >
            <Download className="w-4 h-4" />
            Download Backup (.json)
          </button>

          <button
            onClick={handleCreateSnapshot}
            disabled={backupBusy}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-200 font-semibold text-xs disabled:opacity-50"
          >
            {backupBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <HardDrive className="w-4 h-4" />}
            Save Disk Snapshot Now
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={backupBusy}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-xs disabled:opacity-50"
          >
            <Upload className="w-4 h-4" />
            Restore from .json File
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleUploadFile}
            className="hidden"
          />
        </div>

        {backupMsg && (
          <div
            className={`rounded-xl px-3.5 py-2 text-xs flex items-center gap-2 border ${
              backupMsg.kind === 'ok'
                ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-300'
                : 'bg-rose-950/35 border-rose-500/40 text-rose-300'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{backupMsg.text}</span>
          </div>
        )}

        {/* Saved Server Snapshots */}
        <div className="space-y-2 pt-2 border-t border-slate-800/80">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-semibold text-slate-300">Saved Local Disk Snapshots</span>
            <button
              onClick={loadBackups}
              className="text-cyan-400 hover:text-cyan-300 underline"
            >
              Refresh list
            </button>
          </div>

          {loadingBackups ? (
            <div className="text-xs text-slate-500 py-2">Loading snapshots...</div>
          ) : backups.length === 0 ? (
            <div className="text-xs text-slate-500 py-2">
              No disk snapshots saved yet. Click "Save Disk Snapshot Now" above before big milestones.
            </div>
          ) : (
            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
              {backups.map((b) => (
                <div
                  key={b.filename}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-xs"
                >
                  <div>
                    <div className="font-mono text-slate-200">{b.filename}</div>
                    <div className="text-[11px] text-slate-500">
                      {new Date(b.createdAt).toLocaleString()} • {(b.sizeBytes / 1024).toFixed(1)} KB
                    </div>
                  </div>
                  <button
                    onClick={() => handleRestoreSnapshot(b.filename)}
                    disabled={backupBusy}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 font-semibold"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Restore
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* General Preferences */}
      <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
            Gemini API Key (Optional — for Socratic Coach fallback)
          </label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="AIza..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
          />
          <p className="text-[11px] text-slate-500">
            <RichText text="Stored only in your local `progress.json` file. Without it, the built-in heuristic coach still provides hints and debugging checks." />
          </p>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Default Codeforces Handle</label>
          <input
            value={cfHandle}
            onChange={(e) => setCfHandle(e.target.value)}
            placeholder="e.g. your_cf_handle"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
          />
        </div>

        <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer pt-1">
          <input
            type="checkbox"
            checked={preferCpTemplate}
            onChange={(e) => setPreferCpTemplate(e.target.checked)}
            className="mt-0.5 accent-cyan-500"
          />
          <span>
            <RichText text="Enable fast I/O (`ios::sync_with_stdio(false)`) starter template by default" />
          </span>
        </label>

        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={handleSaveSettings}
            className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs"
          >
            Save Preferences
          </button>
          {savedMsg && <span className="text-xs text-emerald-400">{savedMsg}</span>}
        </div>
      </div>

      {/* Danger Zone */}
      <div className="rounded-2xl bg-rose-950/15 border border-rose-500/30 p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-rose-300">Reset All Progress</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Clears completed modules, practice solves, drafts, and manual CF checkboxes. Save a backup first!
          </p>
        </div>

        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-200 text-xs font-semibold"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Reset Progress
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
            >
              Confirm Wipe
            </button>
            <button
              onClick={() => setConfirmReset(false)}
              className="px-3 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
