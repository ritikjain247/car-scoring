import React, { useMemo, useState } from 'react';
import { BadgeCheck, ChevronRight, Grid3x3, LayoutGrid, Search, Table2 } from 'lucide-react';
import { useScoring } from '../context/ScoringContext';
import { Segment } from '../types/car';
import { CoreScoresMatrix } from './CoreScoresMatrix';
import { PriceBracketMatrix } from './PriceBracketMatrix';
import { matchesSearchQuery } from '../engine/search';

const SEGMENTS: ('All' | Segment)[] = [
  'All',
  'Micro SUV',
  'Sub-Compact SUV',
  'Mid-Compact SUV',
  'EV',
  '7-Seater',
  'Sedan',
  'Hatchback',
];

type VehiclesViewMode = 'cards' | 'core' | 'matrix';

export const VehiclesDirectoryView: React.FC = () => {
  const { carSummaries, scoredVariants, navigate, weights, verifiedOnly, setVerifiedOnly } = useScoring();
  const [viewMode, setViewMode] = useState<VehiclesViewMode>('cards');
  const [segment, setSegment] = useState<'All' | Segment>('All');
  const [matrixSegment, setMatrixSegment] = useState<Segment>('Mid-Compact SUV');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'verified' | 'auto'>('all');
  const [query, setQuery] = useState('');

  const effectiveSourceFilter: 'all' | 'verified' | 'auto' = verifiedOnly ? 'verified' : sourceFilter;
  const handleSourceChange = (next: 'all' | 'verified' | 'auto') => {
    setSourceFilter(next);
    if (next !== 'verified' && verifiedOnly) {
      setVerifiedOnly(false);
    }
  };

  const verifiedModelCount = useMemo(
    () => carSummaries.filter((cs) => cs.hasVerified).length,
    [carSummaries]
  );

  const filtered = useMemo(() => {
    return carSummaries
      .filter((cs) => {
        if (effectiveSourceFilter === 'verified' && !cs.hasVerified) return false;
        if (effectiveSourceFilter === 'auto' && cs.hasVerified) return false;
        if (segment !== 'All' && !cs.car.segments.includes(segment)) return false;
        return matchesSearchQuery(
          query,
          cs.car.brand,
          cs.car.name,
          cs.car.bodyStyle,
          cs.car.primarySegment,
          ...cs.car.segments
        );
      })
      .sort((a, b) => b.topVariant.totalScore - a.topVariant.totalScore);
  }, [carSummaries, segment, effectiveSourceFilter, query]);

  const filteredVariants = useMemo(() => {
    return scoredVariants.filter((sv) => {
      if (effectiveSourceFilter === 'verified' && !sv.isVerified) return false;
      if (effectiveSourceFilter === 'auto' && sv.isVerified) return false;
      if (viewMode !== 'matrix' && segment !== 'All' && !sv.car.segments.includes(segment)) return false;
      return matchesSearchQuery(
        query,
        sv.car.brand,
        sv.car.name,
        sv.car.bodyStyle,
        sv.car.primarySegment,
        ...sv.car.segments,
        sv.variant.coreProfileName,
        sv.variant.fullName,
        sv.variant.variantName,
        sv.variant.powertrain,
        sv.variant.transmission
      );
    });
  }, [scoredVariants, viewMode, segment, effectiveSourceFilter, query]);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Vehicle Models Directory
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            All {carSummaries.length} Indian-market models ({verifiedModelCount} with verified trims) scored under your active{' '}
            <span className="font-mono tabular-nums font-semibold text-slate-900">
              {weights.pillars.core}:{weights.pillars.mustHave}:{weights.pillars.feelGood}
            </span>{' '}
            weight profile.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          <div
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200"
            role="group"
            aria-label="Vehicles display mode"
          >
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap transition-colors ${
                viewMode === 'cards'
                  ? 'bg-white text-slate-900 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Models
            </button>
            <button
              type="button"
              onClick={() => setViewMode('core')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap transition-colors ${
                viewMode === 'core'
                  ? 'bg-white text-slate-900 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              Core Scores
            </button>
            <button
              type="button"
              onClick={() => {
                if (segment !== 'All') setMatrixSegment(segment);
                setViewMode('matrix');
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap transition-colors ${
                viewMode === 'matrix'
                  ? 'bg-white text-slate-900 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Grid3x3 className="w-3.5 h-3.5" />
              Price Matrix
            </button>
          </div>

          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => handleSourceChange('all')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                effectiveSourceFilter === 'all' ? 'bg-white text-slate-900 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All ({carSummaries.length})
            </button>
            <button
              type="button"
              onClick={() => handleSourceChange('verified')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                effectiveSourceFilter === 'verified' ? 'bg-white text-emerald-800 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
              Verified ({verifiedModelCount})
            </button>
            <button
              type="button"
              onClick={() => handleSourceChange('auto')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                effectiveSourceFilter === 'auto' ? 'bg-white text-slate-900 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Auto ({carSummaries.length - verifiedModelCount})
            </button>
          </div>

          <div className="relative flex-1 md:w-64 min-w-[200px]">
            <Search
              className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                viewMode === 'core'
                  ? 'Filter car, profile, engine...'
                  : 'Filter by brand or model...'
              }
              className="w-full pl-8 pr-3 py-2 text-xs border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-slate-900"
            />
          </div>
        </div>
      </div>

      {/* Segment Filter Bar (hidden in Price Matrix where tabs live directly inside the matrix) */}
      {viewMode !== 'matrix' && (
        <div className="flex items-center gap-1.5 flex-wrap">
          {SEGMENTS.map((seg) => (
            <button
              key={seg}
              type="button"
              onClick={() => setSegment(seg)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                segment === seg
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {seg}
            </button>
          ))}
        </div>
      )}

      {/* Content */}
      {viewMode === 'matrix' ? (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <PriceBracketMatrix
            variants={filteredVariants}
            activeSegment={matrixSegment}
            onSelectSegment={(seg) => {
              setMatrixSegment(seg);
              setSegment(seg);
            }}
            onNavigateCar={(carId) => navigate({ view: 'car', carId })}
            onNavigateVariant={(variantId) => navigate({ view: 'variant', variantId })}
          />
        </section>
      ) : viewMode === 'core' ? (
        filteredVariants.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
            <p className="text-sm text-slate-600">No core profiles match this filter.</p>
            <button
              type="button"
              onClick={() => {
                setSegment('All');
                setSourceFilter('all');
                setQuery('');
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg cursor-pointer"
            >
              Show All Models
            </button>
          </div>
        ) : (
          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <CoreScoresMatrix
              variants={filteredVariants}
              weights={weights}
              onNavigateCar={(carId) => navigate({ view: 'car', carId })}
              onNavigateVariant={(variantId) => navigate({ view: 'variant', variantId })}
            />
          </section>
        )
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <p className="text-sm text-slate-600">No vehicle models match this filter.</p>
          <button
            type="button"
            onClick={() => {
              setSegment('All');
              setSourceFilter('all');
              setQuery('');
            }}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg cursor-pointer"
          >
            Show All Models
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((cs) => (
            <button
              key={cs.car.id}
              type="button"
              onClick={() => navigate({ view: 'car', carId: cs.car.id })}
              className="text-left bg-white border border-slate-200 hover:border-slate-400 rounded-xl p-5 transition-colors flex flex-col justify-between gap-4 cursor-pointer group"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs text-slate-500">
                      {cs.car.brand} · {cs.car.primarySegment} · {cs.car.bodyStyle}
                    </div>
                    <h2 className="font-display text-lg font-bold text-slate-900 mt-0.5 group-hover:underline flex items-center gap-1.5 flex-wrap">
                      <span>{cs.car.name}</span>
                      {cs.hasVerified ? (
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-sans font-medium text-emerald-700 no-underline">
                          <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
                          Verified ({cs.verifiedVariantCount})
                        </span>
                      ) : (
                        <span className="text-[11px] font-sans font-normal text-slate-400 no-underline">
                          Auto
                        </span>
                      )}
                    </h2>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-mono tabular-nums text-xl font-bold text-slate-900">
                      {cs.topVariant.totalScore.toFixed(1)}
                    </div>
                    <div className="text-[11px] text-slate-500">top /100</div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {cs.car.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="text-slate-600 space-x-2 font-mono tabular-nums">
                  <span>
                    {cs.minPriceLakhs === cs.maxPriceLakhs
                      ? `₹${cs.minPriceLakhs.toFixed(2)}L`
                      : `₹${cs.minPriceLakhs.toFixed(1)}–${cs.maxPriceLakhs.toFixed(1)}L`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{cs.car.groundClearanceMm} mm GC</span>
                  <span aria-hidden="true">·</span>
                  <span>{cs.variantCount} trims</span>
                </div>
                <span className="inline-flex items-center gap-1 font-medium text-slate-900">
                  Specs
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
