import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Code2,
  PlayCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { ALL_MODULES } from '../data/curriculum';
import { ALL_PRACTICE_PROBLEMS } from '../data/practice';
import { ALL_MATH_PROBLEMS, MATH_TIERS } from '../data/math';
import { PROOF_CARDS } from '../data/logic/proofCards';
import { CURATED_VIDEOS_BY_SCOPE } from '../data/videos';
import { MathRatingTierId } from '../data/types';
import { ModuleSubTab } from './ModuleWorkspace';
import { RichText } from './RichText';

type SearchKind = 'all' | 'lesson' | 'problem' | 'video' | 'proof';

interface SearchResultItem {
  id: string;
  kind: Exclude<SearchKind, 'all'>;
  title: string;
  subtitle: string;
  badge: string;
  haystack: string;
  onPick: () => void;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onOpenModule: (moduleId: string, subTab?: ModuleSubTab, problemId?: string, lessonIdx?: number) => void;
  onOpenMath: (tierId: MathRatingTierId, subTab?: 'teach' | 'practice', problemId?: string) => void;
  onOpenLogic: (subTab: 'proofs' | 'videos', proofId?: string) => void;
}

export const GlobalSearchModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onOpenModule,
  onOpenMath,
  onOpenLogic,
}) => {
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<SearchKind>('all');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setKindFilter('all');
    const t = setTimeout(() => inputRef.current?.focus(), 30);
    return () => clearTimeout(t);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const index: SearchResultItem[] = useMemo(() => {
    const items: SearchResultItem[] = [];

    for (const m of ALL_MODULES) {
      items.push({
        id: `mod-${m.id}`,
        kind: 'lesson',
        title: m.title,
        subtitle: m.subtitle,
        badge: `${m.playlistLectures} • Module`,
        haystack: `${m.title} ${m.subtitle} ${m.playlistLectures} ${m.cfRange} ${(m.masteryMap ?? [])
          .map((x) => `${x.pattern} ${x.triggerSignal}`)
          .join(' ')}`.toLowerCase(),
        onPick: () => {
          onOpenModule(m.id, 'learn', undefined, 0);
          onClose();
        },
      });

      m.mentalModels.forEach((l, idx) => {
        items.push({
          id: `les-${l.id}`,
          kind: 'lesson',
          title: l.title,
          subtitle: `${m.title} • Lesson ${idx + 1}`,
          badge: 'Lesson',
          haystack: `${l.title} ${l.summary} ${l.keyTakeaway} ${m.title}`.toLowerCase(),
          onPick: () => {
            onOpenModule(m.id, 'learn', undefined, idx);
            onClose();
          },
        });
      });
    }

    for (const p of ALL_PRACTICE_PROBLEMS) {
      items.push({
        id: `prob-${p.id}`,
        kind: 'problem',
        title: p.title,
        subtitle: `${p.difficulty} • ${p.playlistRef}`,
        badge: 'Practice Bank',
        haystack: `${p.title} ${p.playlistRef} ${p.statement}`.toLowerCase(),
        onPick: () => {
          onOpenModule(p.moduleId, 'practice', p.id);
          onClose();
        },
      });
    }

    for (const mp of ALL_MATH_PROBLEMS) {
      const tier = MATH_TIERS.find((t) => t.id === mp.moduleId);
      items.push({
        id: `math-${mp.id}`,
        kind: 'problem',
        title: mp.title,
        subtitle: `CF ${tier?.ratingRange ?? ''} • ${mp.difficulty}`,
        badge: 'CF Maths',
        haystack: `${mp.title} ${mp.playlistRef} ${tier?.ratingRange ?? ''} ${mp.statement}`.toLowerCase(),
        onPick: () => {
          onOpenMath(mp.moduleId as MathRatingTierId, 'practice', mp.id);
          onClose();
        },
      });
    }

    for (const pc of PROOF_CARDS) {
      items.push({
        id: `proof-${pc.id}`,
        kind: 'proof',
        title: pc.title,
        subtitle: `${pc.category} • CF ${pc.ratingRange}`,
        badge: 'Proof Card',
        haystack: `${pc.title} ${pc.category} ${pc.signal} ${pc.whyItWorks}`.toLowerCase(),
        onPick: () => {
          onOpenLogic('proofs', pc.id);
          onClose();
        },
      });
    }

    for (const [scopeId, vids] of Object.entries(CURATED_VIDEOS_BY_SCOPE)) {
      const isLogic = scopeId === 'logic-thinking-videos';
      const isMath = scopeId.startsWith('math-');
      for (const v of vids) {
        items.push({
          id: `vid-${v.id}`,
          kind: 'video',
          title: v.title,
          subtitle: `${v.topic} • ${v.channel} (${v.duration})`,
          badge: v.ratingTag ?? (isLogic ? 'Thinking Video' : isMath ? 'Maths Video' : 'Video'),
          haystack: `${v.title} ${v.topic} ${v.channel} ${v.ratingTag ?? ''} ${v.note ?? ''}`.toLowerCase(),
          onPick: () => {
            if (isLogic) {
              onOpenLogic('videos');
            } else if (isMath) {
              onOpenMath(scopeId as MathRatingTierId, 'teach');
            } else {
              onOpenModule(scopeId, 'videos');
            }
            onClose();
          },
        });
      }
    }

    return items;
  }, [onClose, onOpenLogic, onOpenMath, onOpenModule]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = index.filter((item) => {
      if (kindFilter !== 'all' && item.kind !== kindFilter) return false;
      if (!q) return item.id.startsWith('mod-') || item.kind === 'proof';
      return item.haystack.includes(q);
    });
    return filtered.slice(0, 30);
  }, [index, kindFilter, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-start justify-center p-4 pt-12 sm:pt-20"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-slate-800">
          <Search className="w-4 h-4 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lessons, patterns (Dijkstra, Bitmask, LRU), problems, videos, or proofs..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none min-w-0"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 px-4 py-2 border-b border-slate-800/80 bg-slate-950/60 text-[11px]">
          {(
            [
              ['all', 'All'],
              ['lesson', 'Modules & Lessons'],
              ['problem', 'Practice Problems'],
              ['video', 'Videos'],
              ['proof', 'Proof Cards'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setKindFilter(id)}
              className={`px-2.5 py-1 rounded-lg border font-medium transition ${
                kindFilter === id
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="overflow-y-auto p-2 space-y-1">
          {results.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              No matching lessons, problems, videos, or proofs found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.onPick}
                className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-slate-800/75 flex items-start justify-between gap-3 transition"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <span className="mt-0.5 shrink-0">
                    {item.kind === 'lesson' && <BookOpen className="w-4 h-4 text-cyan-400" />}
                    {item.kind === 'problem' && <Code2 className="w-4 h-4 text-emerald-400" />}
                    {item.kind === 'video' && <PlayCircle className="w-4 h-4 text-rose-400" />}
                    {item.kind === 'proof' && <Sparkles className="w-4 h-4 text-indigo-400" />}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-white truncate">
                      <RichText text={item.title} />
                    </div>
                    <div className="text-[11px] text-slate-400 truncate">
                      <RichText text={item.subtitle} />
                    </div>
                  </div>
                </div>
                <span className="shrink-0 text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300">
                  {item.badge}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
