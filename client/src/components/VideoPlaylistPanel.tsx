import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Lightbulb,
  Link2,
  PlayCircle,
  Plus,
  RotateCcw,
  Trash2,
  Video,
} from 'lucide-react';
import {
  getCuratedVideosForScope,
  parseYouTubeUrl,
  youtubeEmbedUrl,
  youtubeWatchUrl,
} from '../data/videos';
import {
  CustomVideoEntry,
  UserProgress,
  VideoOverride,
  VideoRatingTier,
} from '../data/types';
import { RichText } from './RichText';

interface Props {
  scopeId: string;
  scopeTitle: string;
  progress: UserProgress;
  activeRatingTier?: 'All' | VideoRatingTier;
  activeRatingLabel?: string;
  onToggleWatched: (videoId: string) => void;
  onSetOverride: (videoId: string, override: VideoOverride) => void;
  onResetOverride: (videoId: string) => void;
  onAddCustomVideo: (scopeId: string, entry: CustomVideoEntry) => void;
  onDeleteCustomVideo: (scopeId: string, videoId: string) => void;
  onContinueToLearn: () => void;
  continueLabel?: string;
  onOpenLogicVideos?: () => void;
  onOpenRelatedModule?: (moduleId: string) => void;
  onOpenRelatedProof?: (proofId: string) => void;
}

interface MergedVideoItem {
  id: string;
  order: number;
  topic: string;
  title: string;
  channel: string;
  duration: string;
  language: 'EN' | 'HI' | 'Custom';
  youtubeId: string;
  startSec?: number;
  ratingTier?: VideoRatingTier;
  ratingTag?: string;
  relatedModuleId?: string;
  relatedProofId?: string;
  note?: string;
  isCustom: boolean;
  isOverridden: boolean;
}

function getRatingBadgeClasses(tier?: VideoRatingTier): string {
  switch (tier) {
    case '800-1000':
      return 'bg-emerald-500/20 border-emerald-500/35 text-emerald-300';
    case '1100-1300':
      return 'bg-cyan-500/20 border-cyan-500/35 text-cyan-300';
    case '1400-1600':
      return 'bg-violet-500/20 border-violet-500/35 text-violet-300';
    case '1700-1900':
      return 'bg-amber-500/20 border-amber-500/35 text-amber-300';
    default:
      return 'bg-slate-800 border-slate-700 text-slate-300';
  }
}

export const VideoPlaylistPanel: React.FC<Props> = ({
  scopeId,
  scopeTitle,
  progress,
  activeRatingTier = 'All',
  activeRatingLabel,
  onToggleWatched,
  onSetOverride,
  onResetOverride,
  onAddCustomVideo,
  onDeleteCustomVideo,
  onContinueToLearn,
  continueLabel = 'Go to 1. Learn & Explain',
  onOpenLogicVideos,
  onOpenRelatedModule,
  onOpenRelatedProof,
}) => {
  const videos: MergedVideoItem[] = useMemo(() => {
    const curated = getCuratedVideosForScope(scopeId).map((v) => {
      const ov = progress.videoOverrides[v.id];
      return {
        id: v.id,
        order: v.order,
        topic: v.topic,
        title: ov?.title?.trim() ? ov.title.trim() : v.title,
        channel: ov ? `${v.channel} (Custom Link)` : v.channel,
        duration: v.duration,
        language: v.language,
        youtubeId: ov ? ov.youtubeId : v.youtubeId,
        startSec: ov ? ov.startSec : v.startSec,
        ratingTier: v.ratingTier,
        ratingTag: v.ratingTag,
        relatedModuleId: v.relatedModuleId,
        relatedProofId: v.relatedProofId,
        note: v.note,
        isCustom: false,
        isOverridden: Boolean(ov),
      };
    });

    const customs = (progress.customVideos[scopeId] ?? []).map((c, idx) => ({
      id: c.id,
      order: curated.length + idx + 1,
      topic: c.topic,
      title: c.title,
      channel: 'My Video',
      duration: c.duration || 'Custom',
      language: 'Custom' as const,
      youtubeId: c.youtubeId,
      startSec: c.startSec,
      isCustom: true,
      isOverridden: false,
    }));

    const merged: MergedVideoItem[] = [...curated, ...customs];
    if (activeRatingTier && activeRatingTier !== 'All') {
      return merged.filter((v) => v.isCustom || v.ratingTier === activeRatingTier);
    }
    return merged;
  }, [scopeId, progress.videoOverrides, progress.customVideos, activeRatingTier]);

  const [selectedVideoId, setSelectedVideoId] = useState<string>('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [addUrl, setAddUrl] = useState('');
  const [addTopic, setAddTopic] = useState('');
  const [addTitle, setAddTitle] = useState('');
  const [addError, setAddError] = useState<string | null>(null);

  const [showSwapForm, setShowSwapForm] = useState(false);
  const [swapUrl, setSwapUrl] = useState('');
  const [swapTitle, setSwapTitle] = useState('');
  const [swapError, setSwapError] = useState<string | null>(null);

  useEffect(() => {
    setSelectedVideoId(videos[0]?.id ?? '');
    setShowAddForm(false);
    setShowSwapForm(false);
    setAddError(null);
    setSwapError(null);
  }, [scopeId]);

  useEffect(() => {
    if (videos.length > 0 && !videos.some((v) => v.id === selectedVideoId)) {
      setSelectedVideoId(videos[0].id);
      setShowSwapForm(false);
    }
  }, [activeRatingTier, videos, selectedVideoId]);

  const activeIdx = Math.max(
    0,
    videos.findIndex((v) => v.id === selectedVideoId)
  );
  const activeVideo = videos[activeIdx] ?? videos[0];

  const watchedSet = useMemo(
    () => new Set(progress.watchedVideoIds),
    [progress.watchedVideoIds]
  );
  const watchedCount = videos.filter((v) => watchedSet.has(v.id)).length;

  const handleSaveCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseYouTubeUrl(addUrl);
    if (!parsed) {
      setAddError('Paste a valid YouTube URL (watch?v=..., youtu.be/..., shorts/..., or 11-char video ID).');
      return;
    }
    const cleanTitle = addTitle.trim();
    const cleanTopic = addTopic.trim() || 'Custom Topic';
    if (!cleanTitle) {
      setAddError('Please enter a short title for this video.');
      return;
    }
    const newId = `vid-custom-${Date.now()}`;
    onAddCustomVideo(scopeId, {
      id: newId,
      topic: cleanTopic,
      title: cleanTitle,
      youtubeId: parsed.youtubeId,
      startSec: parsed.startSec,
    });
    setSelectedVideoId(newId);
    setAddUrl('');
    setAddTopic('');
    setAddTitle('');
    setAddError(null);
    setShowAddForm(false);
  };

  const handleSaveSwap = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeVideo) return;
    const parsed = parseYouTubeUrl(swapUrl);
    if (!parsed) {
      setSwapError('Paste a valid YouTube URL or 11-character video ID.');
      return;
    }
    onSetOverride(activeVideo.id, {
      youtubeId: parsed.youtubeId,
      startSec: parsed.startSec,
      title: swapTitle.trim() || undefined,
    });
    setSwapUrl('');
    setSwapTitle('');
    setSwapError(null);
    setShowSwapForm(false);
  };

  const handleDeleteCustom = (videoId: string) => {
    const remaining = videos.filter((v) => v.id !== videoId);
    onDeleteCustomVideo(scopeId, videoId);
    if (selectedVideoId === videoId) {
      setSelectedVideoId(remaining[0]?.id ?? '');
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Strip */}
      <div className="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-mono text-rose-300 flex items-center gap-1.5">
            <Video className="w-3.5 h-3.5" />
            Ordered Short Video Playlist • {scopeTitle}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Watch topics in order when you want a visual walkthrough before reading code or solving problems.
          </p>
          {onOpenLogicVideos && scopeId !== 'logic-thinking-videos' && (
            <button
              type="button"
              onClick={onOpenLogicVideos}
              className="mt-1.5 text-[11px] text-indigo-300 hover:text-indigo-200 underline text-left"
            >
              Want thought-process walkthroughs instead of C++ syntax? Open Problem-Solving Videos →
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-emerald-300">
            {watchedCount} / {videos.length} Watched{activeRatingLabel ? ` • ${activeRatingLabel}` : ''}
          </span>

          <button
            type="button"
            onClick={() => {
              setShowAddForm((v) => !v);
              setAddError(null);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-cyan-300"
          >
            <Plus className="w-3.5 h-3.5" />
            Add My Video
          </button>

          <button
            type="button"
            onClick={onContinueToLearn}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold"
          >
            {continueLabel}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Inline Add Custom Video Form */}
      {showAddForm && (
        <form
          onSubmit={handleSaveCustom}
          className="rounded-2xl bg-slate-900/90 border border-cyan-500/35 p-4 space-y-3"
        >
          <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
            Add Your Own YouTube Video to This Playlist
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            <input
              value={addUrl}
              onChange={(e) => setAddUrl(e.target.value)}
              placeholder="YouTube URL (https://youtu.be/... or watch?v=...)"
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
            />
            <input
              value={addTopic}
              onChange={(e) => setAddTopic(e.target.value)}
              placeholder="Topic label (e.g. Prefix Sums)"
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
            />
            <input
              value={addTitle}
              onChange={(e) => setAddTitle(e.target.value)}
              placeholder="Video title"
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
            />
          </div>
          {addError && <div className="text-xs text-rose-300">{addError}</div>}
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold"
            >
              Save Video
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false);
                setAddError(null);
              }}
              className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Empty State */}
      {videos.length === 0 || !activeVideo ? (
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-8 text-center space-y-3">
          <PlayCircle className="w-10 h-10 text-cyan-400 mx-auto opacity-80" />
          <div className="text-base font-bold text-white">
            No videos pinned here yet
          </div>
          <p className="text-xs text-slate-400 max-w-lg mx-auto">
            Click <strong className="text-cyan-300">+ Add My Video</strong> above to add any YouTube link!
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-cyan-300"
            >
              <Plus className="w-3.5 h-3.5" /> Add My Own Video
            </button>
            <button
              type="button"
              onClick={onContinueToLearn}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold"
            >
              {continueLabel} <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Left 7 Cols: Embedded Player + Controls */}
          <div className="lg:col-span-7 min-w-0 space-y-3">
            <div className="rounded-2xl overflow-hidden bg-black border border-slate-800 aspect-video shadow-lg">
              <iframe
                key={`${activeVideo.id}-${activeVideo.youtubeId}-${activeVideo.startSec ?? 0}`}
                src={youtubeEmbedUrl(activeVideo.youtubeId, activeVideo.startSec)}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>

            <div className="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                    {activeVideo.ratingTag && (
                      <span
                        className={`px-2 py-0.5 rounded border font-semibold ${getRatingBadgeClasses(
                          activeVideo.ratingTier
                        )}`}
                      >
                        {activeVideo.ratingTag}
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
                      #{activeIdx + 1} • {activeVideo.topic}
                    </span>
                    <span className="text-slate-400">{activeVideo.channel}</span>
                    <span className="text-slate-500">• {activeVideo.duration}</span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                      {activeVideo.language}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white mt-1.5">{activeVideo.title}</h4>
                  {activeVideo.note && (
                    <div className="mt-3 rounded-xl bg-indigo-950/35 border border-indigo-500/30 p-3 space-y-2">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5" />
                        Core Intuition Taught
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        <RichText text={activeVideo.note} />
                      </p>
                      {(activeVideo.relatedModuleId || activeVideo.relatedProofId) && (
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          {activeVideo.relatedProofId && onOpenRelatedProof && (
                            <button
                              type="button"
                              onClick={() => onOpenRelatedProof(activeVideo.relatedProofId!)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/40 text-[11px] font-semibold text-indigo-200"
                            >
                              Read Matching Proof Card →
                            </button>
                          )}
                          {activeVideo.relatedModuleId && onOpenRelatedModule && (
                            <button
                              type="button"
                              onClick={() => onOpenRelatedModule(activeVideo.relatedModuleId!)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-[11px] font-semibold text-emerald-200"
                            >
                              Practice Related Module →
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleWatched(activeVideo.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      watchedSet.has(activeVideo.id)
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                        : 'bg-slate-800 border-slate-700 text-slate-200 hover:border-emerald-500/50'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    {watchedSet.has(activeVideo.id) ? 'Watched ✓' : 'Mark Watched'}
                  </button>

                  <a
                    href={youtubeWatchUrl(activeVideo.youtubeId, activeVideo.startSec)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200"
                  >
                    Open on YouTube
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  {!activeVideo.isCustom ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setShowSwapForm((v) => !v);
                          setSwapError(null);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-amber-200"
                      >
                        <Link2 className="w-3.5 h-3.5" />
                        Swap URL
                      </button>

                      {activeVideo.isOverridden && (
                        <button
                          type="button"
                          onClick={() => onResetOverride(activeVideo.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Reset Default
                        </button>
                      )}
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleDeleteCustom(activeVideo.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-xs text-rose-200"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={activeIdx <= 0}
                    onClick={() => setSelectedVideoId(videos[activeIdx - 1].id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs text-slate-200"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    disabled={activeIdx >= videos.length - 1}
                    onClick={() => setSelectedVideoId(videos[activeIdx + 1].id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs text-cyan-300 font-semibold"
                  >
                    Next Video
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Inline Swap URL Form */}
              {showSwapForm && !activeVideo.isCustom && (
                <form
                  onSubmit={handleSaveSwap}
                  className="pt-3 border-t border-slate-800 space-y-2.5"
                >
                  <div className="text-[11px] font-semibold text-amber-300">
                    Replace video URL for #{activeIdx + 1} ({activeVideo.topic})
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    <input
                      value={swapUrl}
                      onChange={(e) => setSwapUrl(e.target.value)}
                      placeholder="New YouTube URL or 11-char ID"
                      className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                    <input
                      value={swapTitle}
                      onChange={(e) => setSwapTitle(e.target.value)}
                      placeholder="Optional custom title"
                      className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  {swapError && <div className="text-xs text-rose-300">{swapError}</div>}
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold"
                    >
                      Save Swapped Link
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowSwapForm(false);
                        setSwapError(null);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right 5 Cols: Ordered Video Queue */}
          <div className="lg:col-span-5 rounded-2xl bg-slate-900/75 border border-slate-800 p-3 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1 pb-1">
              {activeRatingLabel ? `${activeRatingLabel} Playlist` : 'In-Order Playlist'} ({videos.length} Videos)
            </div>
            <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
              {videos.map((v, idx) => {
                const isSelected = v.id === activeVideo.id;
                const isWatched = watchedSet.has(v.id);
                return (
                  <div
                    key={v.id}
                    className={`rounded-xl border p-3 flex items-start gap-2.5 transition ${
                      isSelected
                        ? 'bg-cyan-500/15 border-cyan-400/70'
                        : isWatched
                        ? 'bg-emerald-950/20 border-emerald-500/30 hover:border-emerald-400/50'
                        : 'bg-slate-950/90 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleWatched(v.id)}
                      title={isWatched ? 'Mark unwatched' : 'Mark watched'}
                      className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition ${
                        isWatched
                          ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                          : 'bg-slate-900 border-slate-700 text-transparent hover:border-slate-500'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedVideoId(v.id);
                        setShowSwapForm(false);
                      }}
                      className="flex-1 text-left space-y-1 min-w-0"
                    >
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                        <span className="text-cyan-300 font-bold">#{idx + 1}</span>
                        {v.ratingTag && (
                          <span
                            className={`px-1.5 py-0.5 rounded border font-semibold ${getRatingBadgeClasses(
                              v.ratingTier
                            )}`}
                          >
                            {v.ratingTag}
                          </span>
                        )}
                        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 truncate max-w-[180px]">
                          {v.topic}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">
                          {v.language}
                        </span>
                        {v.isOverridden && (
                          <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                            Swapped
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-semibold text-white leading-snug line-clamp-2">
                        {v.title}
                      </div>
                      {v.note && (
                        <p className="text-[11px] text-slate-300/85 leading-snug line-clamp-2">
                          <RichText text={v.note} />
                        </p>
                      )}
                      <div className="text-[11px] text-slate-400">
                        {v.channel} • {v.duration}
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
