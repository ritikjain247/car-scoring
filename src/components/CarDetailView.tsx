import React, { useMemo, useState } from 'react';
import { ArrowLeft, BadgeCheck, Check, ChevronRight, GitCompare } from 'lucide-react';
import { useScoring } from '../context/ScoringContext';
import { CORE_META } from '../engine/scoring';

interface CarDetailViewProps {
  carId: string;
}

export const CarDetailView: React.FC<CarDetailViewProps> = ({ carId }) => {
  const { carSummariesById, navigate, weights, compareIds, toggleCompare } = useScoring();
  const [sortBy, setSortBy] = useState<'price' | 'score' | 'vfm' | 'trend'>('score');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'verified' | 'auto'>('all');

  const summary = carSummariesById[carId];
  const pillarSum = weights.pillars.core + weights.pillars.mustHave + weights.pillars.feelGood;
  const wCore = pillarSum > 0 ? weights.pillars.core / pillarSum : 0.7;
  const wMust = pillarSum > 0 ? weights.pillars.mustHave / pillarSum : 0.2;
  const wFeel = pillarSum > 0 ? weights.pillars.feelGood / pillarSum : 0.1;

  const sourceCounts = useMemo(() => {
    if (!summary) return { all: 0, verified: 0, auto: 0 };
    const verified = summary.allScoredVariants.filter((sv) => sv.isVerified).length;
    return {
      all: summary.allScoredVariants.length,
      verified,
      auto: summary.allScoredVariants.length - verified,
    };
  }, [summary]);

  const sortedVariants = useMemo(() => {
    if (!summary) return [];
    const list = summary.allScoredVariants.filter((sv) => {
      if (sourceFilter === 'verified' && !sv.isVerified) return false;
      if (sourceFilter === 'auto' && sv.isVerified) return false;
      return true;
    });
    if (sortBy === 'price') {
      return [...list].sort((a, b) => a.variant.onRoadPriceLakhs - b.variant.onRoadPriceLakhs);
    }
    if (sortBy === 'vfm') {
      return [...list].sort((a, b) => b.vfmRatio - a.vfmRatio);
    }
    if (sortBy === 'trend') {
      return [...list].sort((a, b) => b.vfmTrendScore - a.vfmTrendScore);
    }
    return [...list].sort((a, b) => b.totalScore - a.totalScore);
  }, [summary, sortBy, sourceFilter]);

  const powertrainOptions = useMemo(() => {
    if (!summary) return [];
    const order: Record<string, number> = {
      'NA Petrol': 0,
      'Turbo Petrol': 1,
      Diesel: 2,
      'Strong Hybrid': 3,
      CNG: 4,
      EV: 5,
    };
    const map = new Map<
      string,
      {
        key: string;
        powertrain: string;
        transmission: string;
        powerBhp: number;
        torqueNm: number;
        batteryKwh?: number;
        trimCount: number;
        verifiedCount: number;
        minPrice: number;
        maxPrice: number;
      }
    >();
    for (const sv of summary.allScoredVariants) {
      const v = sv.variant;
      const key = `${v.powertrain}|${v.transmission}|${v.powerBhp}|${v.torqueNm}|${v.batteryKwh ?? ''}`;
      const existing = map.get(key);
      if (existing) {
        existing.trimCount += 1;
        if (sv.isVerified) existing.verifiedCount += 1;
        existing.minPrice = Math.min(existing.minPrice, v.onRoadPriceLakhs);
        existing.maxPrice = Math.max(existing.maxPrice, v.onRoadPriceLakhs);
      } else {
        map.set(key, {
          key,
          powertrain: v.powertrain,
          transmission: v.transmission,
          powerBhp: v.powerBhp,
          torqueNm: v.torqueNm,
          batteryKwh: v.batteryKwh,
          trimCount: 1,
          verifiedCount: sv.isVerified ? 1 : 0,
          minPrice: v.onRoadPriceLakhs,
          maxPrice: v.onRoadPriceLakhs,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => {
      const pDiff = (order[a.powertrain] ?? 99) - (order[b.powertrain] ?? 99);
      if (pDiff !== 0) return pDiff;
      if (a.powerBhp !== b.powerBhp) return a.powerBhp - b.powerBhp;
      return a.transmission.localeCompare(b.transmission);
    });
  }, [summary]);

  if (!summary) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 text-center space-y-4">
        <h1 className="text-xl font-bold text-slate-900">Vehicle Not Found</h1>
        <p className="text-sm text-slate-600">
          The requested car model could not be found in the catalog.
        </p>
        <button
          type="button"
          onClick={() => navigate({ view: 'dashboard' })}
          className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg cursor-pointer"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const { car, topVariant, bestVfmVariant, bestVfmTrendVariant, minPriceLakhs, maxPriceLakhs } = summary;

  // Platform Core metrics (showing min–max range across variants for engine/tx/FE)
  const coreRanges = CORE_META.map((meta) => {
    const scores = summary.allScoredVariants.map((sv) => {
      const d = sv.details.find((x) => x.key === meta.key);
      return d ? d.rawScoreOutOf10 : 0;
    });
    const min = Math.min(...scores);
    const max = Math.max(...scores);
    const effWeights = summary.topVariant.details.find((x) => x.key === meta.key);
    return {
      meta,
      min,
      max,
      effectiveWeight: effWeights?.effectiveWeightPer1000 ?? 0,
    };
  });

  const coreByKey = Object.fromEntries(coreRanges.map((c) => [c.meta.key, c]));
  const spaceKeys = ['legroom', 'rearSeatWidth', 'headroom', 'bootspace'] as const;
  const rideHandlingKeys = ['rideComfort', 'handlingStability'] as const;
  const groupedKeySet = new Set<string>([...spaceKeys, ...rideHandlingKeys]);

  const spaceItems = spaceKeys.map((k) => coreByKey[k]).filter(Boolean);
  const rideHandlingItems = rideHandlingKeys.map((k) => coreByKey[k]).filter(Boolean);
  const standaloneItems = coreRanges.filter((c) => !groupedKeySet.has(c.meta.key));

  const calcGroupStats = (keys: readonly string[]) => {
    const weightSum = keys.reduce((s, k) => s + (weights.coreWeights[k as keyof typeof weights.coreWeights] ?? 0), 0);
    const effSum = keys.reduce((s, k) => s + (coreByKey[k]?.effectiveWeight ?? 0), 0);
    const variantAvgs = summary.allScoredVariants.map((sv) => {
      let weighted = 0;
      let wTotal = 0;
      for (const k of keys) {
        const w = weights.coreWeights[k as keyof typeof weights.coreWeights] ?? 0;
        const d = sv.details.find((x) => x.key === k);
        weighted += (d?.rawScoreOutOf10 ?? 0) * w;
        wTotal += w;
      }
      return wTotal > 0 ? weighted / wTotal : 0;
    });
    const min = Math.min(...variantAvgs);
    const max = Math.max(...variantAvgs);
    return { weightSum, effSum, min, max };
  };

  const spaceGroupStats = calcGroupStats(spaceKeys);
  const rideGroupStats = calcGroupStats(rideHandlingKeys);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <button
          type="button"
          onClick={() => navigate({ view: 'dashboard' })}
          className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Dashboard
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => navigate({ view: 'vehicles' })}
          className="hover:text-slate-900 cursor-pointer"
        >
          Vehicles
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 font-medium">
          {car.brand} {car.name}
        </span>
      </div>

      {/* Dark Slate Car Header & Key Metrics */}
      <section className="bg-slate-900 text-white rounded-xl p-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs text-slate-400 flex items-center gap-2 flex-wrap">
              <span>
                {car.brand} · {car.segments.join(' / ')} · {car.bodyStyle}
              </span>
              <span aria-hidden="true">·</span>
              {summary.hasVerified ? (
                <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Verified ({summary.verifiedVariantCount}/{summary.variantCount} trims)
                </span>
              ) : (
                <span className="text-slate-400">Auto-generated (unverified estimate)</span>
              )}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {car.brand} {car.name}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">{car.summary}</p>
          </div>

          <div className="flex items-center gap-6 shrink-0 bg-slate-800/70 border border-slate-700/80 rounded-lg px-5 py-4">
            <div>
              <div className="text-xs text-slate-400">Top Variant Score</div>
              <div className="font-mono tabular-nums text-3xl font-bold text-emerald-400">
                {topVariant.totalScore.toFixed(1)}
                <span className="text-sm font-normal text-slate-400"> / 100</span>
              </div>
              <button
                type="button"
                onClick={() => navigate({ view: 'variant', variantId: topVariant.variant.id })}
                className="text-xs text-slate-200 hover:underline mt-0.5 cursor-pointer"
              >
                {topVariant.variant.variantName}
              </button>
            </div>
            <div className="h-12 w-px bg-slate-700" />
            <div>
              <div className="text-xs text-slate-400">Best VFM %</div>
              <div className="font-mono tabular-nums text-2xl font-bold text-sky-400">
                {bestVfmVariant.vfmIndex.toFixed(0)}%
                <span className="text-xs font-normal text-slate-400">
                  {' '}
                  ({bestVfmVariant.vfmRatio.toFixed(2)}/L)
                </span>
              </div>
              <button
                type="button"
                onClick={() => navigate({ view: 'variant', variantId: bestVfmVariant.variant.id })}
                className="text-xs text-slate-200 hover:underline mt-0.5 cursor-pointer"
              >
                {bestVfmVariant.variant.variantName} · ₹
                {bestVfmVariant.variant.onRoadPriceLakhs.toFixed(2)}L
              </button>
            </div>
            <div className="h-12 w-px bg-slate-700" />
            <div>
              <div className="text-xs text-slate-400">Best VFM Trend</div>
              <div className="font-mono tabular-nums text-2xl font-bold text-amber-300">
                {bestVfmTrendVariant.vfmTrendScore > 0 ? '+' : ''}
                {bestVfmTrendVariant.vfmTrendScore.toFixed(1)}
                <span className="text-xs font-normal text-slate-400"> pts</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate({ view: 'variant', variantId: bestVfmTrendVariant.variant.id })
                }
                className="text-xs text-slate-200 hover:underline mt-0.5 cursor-pointer"
              >
                {bestVfmTrendVariant.variant.variantName} · Exp{' '}
                {bestVfmTrendVariant.expectedScore.toFixed(1)}
              </button>
            </div>
          </div>
        </div>

        {/* Core Hardware Specs Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-5 border-t border-slate-800 text-xs">
          <div>
            <div className="text-slate-400">On-Road Price Range</div>
            <div className="font-mono tabular-nums text-sm font-semibold text-white mt-0.5">
              {minPriceLakhs === maxPriceLakhs
                ? `₹${minPriceLakhs.toFixed(2)}L`
                : `₹${minPriceLakhs.toFixed(2)}–${maxPriceLakhs.toFixed(2)}L`}
            </div>
          </div>
          <div>
            <div className="text-slate-400">Ground Clearance</div>
            <div className="font-mono tabular-nums text-sm font-semibold text-white mt-0.5">
              {car.groundClearanceMm} mm
            </div>
          </div>
          <div>
            <div className="text-slate-400">Boot Space</div>
            <div className="font-mono tabular-nums text-sm font-semibold text-white mt-0.5">
              {car.bootSpaceL} L
            </div>
          </div>
          <div>
            <div className="text-slate-400">Seating</div>
            <div className="font-mono tabular-nums text-sm font-semibold text-white mt-0.5">
              {car.seatingCapacity}-Seater
            </div>
          </div>
          <div>
            <div className="text-slate-400">Safety Rating</div>
            <div className="text-sm font-semibold text-white mt-0.5">{car.ncapRating}</div>
          </div>
          <div>
            <div className="text-slate-400">Active Pillar Split</div>
            <div className="font-mono tabular-nums text-sm font-semibold text-white mt-0.5">
              {weights.pillars.core}:{weights.pillars.mustHave}:{weights.pillars.feelGood}
            </div>
          </div>
        </div>
        {car.dimensionsMm && (
          <div className="pt-3 border-t border-slate-800/70 text-xs text-slate-400 flex flex-wrap gap-x-5 gap-y-1 font-mono tabular-nums">
            <span>
              L × W × H: <strong className="text-slate-200">{car.dimensionsMm.length} × {car.dimensionsMm.width} × {car.dimensionsMm.height} mm</strong>
            </span>
            {car.dimensionsMm.wheelbase > 0 && (
              <span>
                Wheelbase: <strong className="text-slate-200">{car.dimensionsMm.wheelbase} mm</strong>
              </span>
            )}
          </div>
        )}
        {powertrainOptions.length > 0 && (
          <div className="pt-4 border-t border-slate-800/70 space-y-2.5">
            <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Engine &amp; Transmission Options ({powertrainOptions.length})
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
              {powertrainOptions.map((opt) => (
                <div
                  key={opt.key}
                  className="bg-slate-800/60 border border-slate-700/70 rounded-lg px-3 py-2 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-white">
                      {opt.powertrain} · {opt.transmission}
                    </span>
                    <span className="font-mono tabular-nums text-[11px] text-slate-400 shrink-0">
                      {opt.trimCount} {opt.trimCount === 1 ? 'trim' : 'trims'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-300 font-mono tabular-nums">
                    <span>
                      {opt.powerBhp} bhp / {opt.torqueNm} Nm
                      {opt.batteryKwh ? ` · ${opt.batteryKwh} kWh` : ''}
                    </span>
                    <span className="text-slate-400 shrink-0">
                      {opt.minPrice === opt.maxPrice
                        ? `₹${opt.minPrice.toFixed(1)}L`
                        : `₹${opt.minPrice.toFixed(1)}–${opt.maxPrice.toFixed(1)}L`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Core Mechanical Scores Breakdown */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              Core Mechanicals &amp; Platform Scores
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Weighted at {weights.pillars.core}% of Total Score · Normalized across {CORE_META.length} parameters
            </p>
          </div>
          <div className="text-xs font-mono tabular-nums text-slate-600">
            Top Core Score: <strong className="text-slate-900">{topVariant.corePct.toFixed(1)}%</strong>
          </div>
        </div>

        {/* Standalone Core Parameters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {standaloneItems.map(({ meta, min, max, effectiveWeight }) => {
            const avg = (min + max) / 2;
            const pct = Math.min(100, Math.max(0, avg * 10));
            return (
              <div key={meta.key} className="border border-slate-200 rounded-lg p-3.5 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-xs font-semibold text-slate-800">{meta.label}</div>
                  <span className="font-mono tabular-nums text-xs font-bold text-slate-900 shrink-0">
                    {min === max ? min.toFixed(1) : `${min.toFixed(1)}–${max.toFixed(1)}`}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-slate-900 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Weight: {weights.coreWeights[meta.key]}</span>
                  <span className="font-mono tabular-nums">Eff: {effectiveWeight.toFixed(1)}/1000</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Grouped Core Sub-Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Space & Dimensions Group */}
          <div className="lg:col-span-8 bg-slate-50/70 border border-slate-200 rounded-lg p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200/80">
              <div>
                <h3 className="text-xs font-bold text-slate-900">Space &amp; Dimensions</h3>
                <div className="text-[11px] text-slate-500 mt-0.5 font-mono tabular-nums">
                  Combined Weight: {spaceGroupStats.weightSum} · Eff: {spaceGroupStats.effSum.toFixed(1)}/1000
                </div>
              </div>
              <span className="font-mono tabular-nums text-xs font-bold text-slate-900">
                {spaceGroupStats.min === spaceGroupStats.max
                  ? `${spaceGroupStats.min.toFixed(2)} / 10`
                  : `${spaceGroupStats.min.toFixed(2)}–${spaceGroupStats.max.toFixed(2)} / 10`}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {spaceItems.map(({ meta, min, max, effectiveWeight }) => {
                const avg = (min + max) / 2;
                const pct = Math.min(100, Math.max(0, avg * 10));
                return (
                  <div key={meta.key} className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs font-semibold text-slate-800">{meta.label}</div>
                      <span className="font-mono tabular-nums text-xs font-bold text-slate-900 shrink-0">
                        {min === max ? min.toFixed(1) : `${min.toFixed(1)}–${max.toFixed(1)}`}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-slate-900 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>Weight: {weights.coreWeights[meta.key]}</span>
                      <span className="font-mono tabular-nums">Eff: {effectiveWeight.toFixed(1)}/1000</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ride & Handling Group */}
          <div className="lg:col-span-4 bg-slate-50/70 border border-slate-200 rounded-lg p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200/80">
              <div>
                <h3 className="text-xs font-bold text-slate-900">Ride &amp; Handling</h3>
                <div className="text-[11px] text-slate-500 mt-0.5 font-mono tabular-nums">
                  Combined Weight: {rideGroupStats.weightSum} · Eff: {rideGroupStats.effSum.toFixed(1)}/1000
                </div>
              </div>
              <span className="font-mono tabular-nums text-xs font-bold text-slate-900">
                {rideGroupStats.min === rideGroupStats.max
                  ? `${rideGroupStats.min.toFixed(2)} / 10`
                  : `${rideGroupStats.min.toFixed(2)}–${rideGroupStats.max.toFixed(2)} / 10`}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {rideHandlingItems.map(({ meta, min, max, effectiveWeight }) => {
                const avg = (min + max) / 2;
                const pct = Math.min(100, Math.max(0, avg * 10));
                return (
                  <div key={meta.key} className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs font-semibold text-slate-800">{meta.label}</div>
                      <span className="font-mono tabular-nums text-xs font-bold text-slate-900 shrink-0">
                        {min === max ? min.toFixed(1) : `${min.toFixed(1)}–${max.toFixed(1)}`}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-slate-900 rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>Weight: {weights.coreWeights[meta.key]}</span>
                      <span className="font-mono tabular-nums">Eff: {effectiveWeight.toFixed(1)}/1000</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* All Variants Matrix for This Car */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              {sourceFilter === 'all'
                ? `All ${summary.variantCount} Evaluated Variants`
                : `${sortedVariants.length} of ${summary.variantCount} Variants`}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Click any variant row to audit its Must Have, Feel Good, and Fuel Efficiency rubrics.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200"
              role="group"
              aria-label="Filter variants by verification status"
            >
              <button
                type="button"
                onClick={() => setSourceFilter('all')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                  sourceFilter === 'all'
                    ? 'bg-white text-slate-900 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All <span className="font-mono tabular-nums text-[11px] text-slate-400">({sourceCounts.all})</span>
              </button>
              <button
                type="button"
                onClick={() => setSourceFilter('verified')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                  sourceFilter === 'verified'
                    ? 'bg-white text-emerald-800 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                Verified <span className="font-mono tabular-nums text-[11px] text-slate-400">({sourceCounts.verified})</span>
              </button>
              <button
                type="button"
                onClick={() => setSourceFilter('auto')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                  sourceFilter === 'auto'
                    ? 'bg-white text-slate-900 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Auto <span className="font-mono tabular-nums text-[11px] text-slate-400">({sourceCounts.auto})</span>
              </button>
            </div>

            <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => setSortBy('score')}
                className={`px-3 py-1 text-xs font-medium rounded-md cursor-pointer ${
                  sortBy === 'score' ? 'bg-white text-slate-900 font-semibold shadow-xs' : 'text-slate-600'
                }`}
              >
                By Score
              </button>
              <button
                type="button"
                onClick={() => setSortBy('price')}
                className={`px-3 py-1 text-xs font-medium rounded-md cursor-pointer ${
                  sortBy === 'price' ? 'bg-white text-slate-900 font-semibold shadow-xs' : 'text-slate-600'
                }`}
              >
                By Price
              </button>
              <button
                type="button"
                onClick={() => setSortBy('vfm')}
                className={`px-3 py-1 text-xs font-medium rounded-md cursor-pointer ${
                  sortBy === 'vfm' ? 'bg-white text-slate-900 font-semibold shadow-xs' : 'text-slate-600'
                }`}
              >
                By VFM %
              </button>
              <button
                type="button"
                onClick={() => setSortBy('trend')}
                className={`px-3 py-1 text-xs font-medium rounded-md cursor-pointer ${
                  sortBy === 'trend' ? 'bg-white text-slate-900 font-semibold shadow-xs' : 'text-slate-600'
                }`}
              >
                By Trend
              </button>
            </div>
          </div>
        </div>

        {sortedVariants.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-sm text-slate-600">
              No {sourceFilter === 'verified' ? 'verified' : 'auto-generated'} variants found for this model.
            </p>
            <button
              type="button"
              onClick={() => setSourceFilter('all')}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg cursor-pointer"
            >
              Show All Variants
            </button>
          </div>
        ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-600">
                <th className="py-2.5 pl-4 pr-3">Variant &amp; Powertrain</th>
                <th className="py-2.5 px-3 text-right">On-Road</th>
                <th className="py-2.5 px-3 text-right">Fuel Eff.</th>
                <th className="py-2.5 px-3 text-right">Core %</th>
                <th className="py-2.5 px-3 text-right">Must Have %</th>
                <th className="py-2.5 px-3 text-right">Feel Good %</th>
                <th className="py-2.5 px-3 text-right">Total /100</th>
                <th className="py-2.5 px-3 text-right">VFM %</th>
                <th className="py-2.5 pl-3 pr-4 text-right">VFM Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {sortedVariants.map((sv) => {
                const isBestTotal = sv.variant.id === topVariant.variant.id;
                const isBestVfm = sv.variant.id === bestVfmVariant.variant.id;
                return (
                  <tr
                    key={sv.variant.id}
                    onClick={() => navigate({ view: 'variant', variantId: sv.variant.id })}
                    className="hover:bg-slate-50 transition-colors cursor-pointer group"
                  >
                    <td className="py-3 pl-4 pr-3">
                      <div className="font-semibold text-slate-900 flex items-center gap-2 flex-wrap">
                        <span>{sv.variant.variantName}</span>
                        {sv.isVerified ? (
                          <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-emerald-700">
                            <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
                            Verified
                          </span>
                        ) : (
                          <span className="text-[11px] font-normal text-slate-400">Auto</span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCompare(sv.variant.id);
                          }}
                          className={`inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-medium rounded border transition-colors cursor-pointer whitespace-nowrap ${
                            compareIds.includes(sv.variant.id)
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-900'
                          }`}
                        >
                          {compareIds.includes(sv.variant.id) ? (
                            <>
                              <Check className="w-3 h-3" aria-hidden="true" />
                              Comparing
                            </>
                          ) : (
                            <>
                              <GitCompare className="w-3 h-3" aria-hidden="true" />
                              Compare
                            </>
                          )}
                        </button>
                        {isBestTotal && (
                          <span className="text-[11px] font-medium text-emerald-700">
                            · Highest Score
                          </span>
                        )}
                        {isBestVfm && (
                          <span className="text-[11px] font-medium text-sky-700">
                            · Best VFM
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {sv.variant.powertrain} · {sv.variant.transmission} ·{' '}
                        <span className="font-mono tabular-nums">
                          {sv.variant.powerBhp} bhp / {sv.variant.torqueNm} Nm
                        </span>
                        {sv.variant.batteryKwh ? ` · ${sv.variant.batteryKwh} kWh` : ''}
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-xs font-medium text-slate-800 whitespace-nowrap">
                      ₹{sv.variant.onRoadPriceLakhs.toFixed(2)}L
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-xs text-slate-700">
                      {sv.fuelEfficiencyTrace.score.toFixed(2)} / 10
                    </td>
                    <td className="py-3 px-3 text-right whitespace-nowrap">
                      <div className="font-mono tabular-nums text-xs font-semibold text-slate-800">
                        {sv.corePct.toFixed(1)}%
                      </div>
                      <div className="font-mono tabular-nums text-[11px] text-slate-400">
                        {(sv.corePct * wCore).toFixed(1)} pts
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right whitespace-nowrap">
                      <div className="font-mono tabular-nums text-xs font-semibold text-slate-700">
                        {sv.mustHavePct.toFixed(1)}%
                      </div>
                      <div className="font-mono tabular-nums text-[11px] text-slate-400">
                        {(sv.mustHavePct * wMust).toFixed(1)} pts
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right whitespace-nowrap">
                      <div className="font-mono tabular-nums text-xs text-slate-600">
                        {sv.feelGoodPct.toFixed(1)}%
                      </div>
                      <div className="font-mono tabular-nums text-[11px] text-slate-400">
                        {(sv.feelGoodPct * wFeel).toFixed(1)} pts
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-sm font-bold text-slate-900">
                      {sv.totalScore.toFixed(1)}
                    </td>
                    <td className="py-3 px-3 text-right whitespace-nowrap">
                      <div className="font-mono tabular-nums text-xs font-semibold text-slate-900">
                        {sv.vfmIndex.toFixed(0)}%
                      </div>
                      <div className="font-mono tabular-nums text-[11px] text-slate-400">
                        {sv.vfmRatio.toFixed(2)} pts/L
                      </div>
                    </td>
                    <td className="py-3 pl-3 pr-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2 justify-end">
                        <div>
                          <div
                            className={`font-mono tabular-nums text-xs font-bold ${
                              sv.vfmTrendScore >= 3
                                ? 'text-emerald-700'
                                : sv.vfmTrendScore <= -3
                                  ? 'text-red-700'
                                  : 'text-slate-700'
                            }`}
                          >
                            {sv.vfmTrendScore > 0 ? '+' : ''}
                            {sv.vfmTrendScore.toFixed(1)}
                          </div>
                          <div className="font-mono tabular-nums text-[11px] text-slate-400">
                            Exp {sv.expectedScore.toFixed(1)}
                          </div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-600" />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        )}
      </section>
    </div>
  );
};
