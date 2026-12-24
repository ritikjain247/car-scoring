import React from 'react';
import { ArrowRight, GitCompare, X } from 'lucide-react';
import { MAX_COMPARE_SLOTS, useScoring } from '../context/ScoringContext';

export const CompareTray: React.FC = () => {
  const {
    route,
    compareIds,
    scoredVariantsById,
    toggleCompare,
    clearCompare,
    navigate,
  } = useScoring();

  // Only show floating tray when 1+ variants queued and not already on Compare view
  if (compareIds.length === 0 || route.view === 'compare') {
    return null;
  }

  return (
    <div className="fixed bottom-4 inset-x-0 z-40 px-4 pointer-events-none flex justify-center">
      <div className="pointer-events-auto w-full max-w-3xl bg-slate-900 text-white border border-slate-700 rounded-xl shadow-lg px-4 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0">
            <GitCompare className="w-4 h-4 text-emerald-400" aria-hidden="true" />
            <span className="font-mono tabular-nums">{compareIds.length}/{MAX_COMPARE_SLOTS}</span>
            <span>selected</span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto min-w-0 py-0.5">
            {compareIds.map((id) => {
              const sv = scoredVariantsById[id];
              const label = sv ? `${sv.car.name} ${sv.variant.variantName}` : id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleCompare(id)}
                  title={`Remove ${label}`}
                  className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  <span className="max-w-[140px] truncate">{label}</span>
                  <X className="w-3 h-3 text-slate-400" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={clearCompare}
            className="px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer whitespace-nowrap"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={() => navigate({ view: 'compare', ids: compareIds })}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg cursor-pointer whitespace-nowrap transition-colors"
          >
            Compare
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
