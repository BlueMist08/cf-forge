import React from 'react';
import { VisualizerType } from '../../data/types';
import { RichText } from '../RichText';
import { MemoryLoopTracer } from './MemoryLoopTracer';
import { ArrayPrefixVisualizer } from './ArrayPrefixVisualizer';
import { StlContainerInspector } from './StlContainerInspector';
import { BinarySearchVisualizer } from './BinarySearchVisualizer';
import { RecursionTreeVisualizer } from './RecursionTreeVisualizer';
import { GraphDpVisualizer } from './GraphDpVisualizer';
import { PointerLinkedListVisualizer } from './PointerLinkedListVisualizer';

interface Props {
  type: VisualizerType;
  preset: string;
  caption: string;
}

export const VisualizerHost: React.FC<Props> = ({ type, preset, caption }) => {
  return (
    <div className="rounded-xl bg-slate-900/70 border border-slate-800 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">Interactive Visual Playground</span>
        <span className="text-[11px] text-slate-400">
          <RichText text={caption} />
        </span>
      </div>
      <div>
        {type === 'memory-loop' && <MemoryLoopTracer preset={preset} />}
        {type === 'array-prefix' && <ArrayPrefixVisualizer preset={preset} />}
        {type === 'stl' && <StlContainerInspector preset={preset} />}
        {type === 'binary-search' && <BinarySearchVisualizer />}
        {type === 'recursion-tree' && <RecursionTreeVisualizer />}
        {type === 'graph-dp' && <GraphDpVisualizer preset={preset} />}
        {type === 'pointer-ll' && <PointerLinkedListVisualizer preset={preset} />}
      </div>
    </div>
  );
};
