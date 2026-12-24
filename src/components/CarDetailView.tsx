import React, { useMemo, useState } from 'react';
import { ArrowLeft, BadgeCheck, Check, ChevronDown, ChevronRight, ExternalLink, GitCompare, X } from 'lucide-react';
import { useScoring } from '../context/ScoringContext';
import { CORE_META } from '../engine/scoring';
import { getSegmentClassification } from '../engine/segments';

interface CarDetailViewProps {
  carId: string;
}

export const CarDetailView: React.FC<CarDetailViewProps> = ({ carId }) => {
  const { carSummariesById, navigate, weights, compareIds, toggleCompare, verifiedOnly, setVerifiedOnly } = useScoring();
  const [sortBy, setSortBy] = useState<'price' | 'score' | 'vfm' | 'trend'>('score');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'verified' | 'auto'>('all');
  const [selectedPowertrainKey, setSelectedPowertrainKey] = useState<string | null>(null);
  const [coreSectionOpen, setCoreSectionOpen] = useState<boolean>(true);

  const effectiveSourceFilter: 'all' | 'verified' | 'auto' = verifiedOnly ? 'verified' : sourceFilter;
  const handleSourceChange = (next: 'all' | 'verified' | 'auto') => {
    setSourceFilter(next);
    if (next !== 'verified' && verifiedOnly) {
      setVerifiedOnly(false);
    }
  };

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

  const getPowertrainKey = (v: {
    powertrain: string;
    transmission: string;
    powerBhp: number;
    torqueNm: number;
    batteryKwh?: number;
  }) => `${v.powertrain}|${v.transmission}|${v.powerBhp}|${v.torqueNm}|${v.batteryKwh ?? ''}`;

  const sortedVariants = useMemo(() => {
    if (!summary) return [];
    const list = summary.allScoredVariants.filter((sv) => {
      if (effectiveSourceFilter === 'verified' && !sv.isVerified) return false;
      if (effectiveSourceFilter === 'auto' && sv.isVerified) return false;
      if (selectedPowertrainKey && getPowertrainKey(sv.variant) !== selectedPowertrainKey) {
        return false;
      }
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
  }, [summary, sortBy, effectiveSourceFilter, selectedPowertrainKey]);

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
        shortLabel: string;
        powertrain: string;
        transmission: string;
        powerBhp: number;
        torqueNm: number;
        batteryKwh?: number;
        trimCount: number;
        verifiedCount: number;
        minPrice: number;
        maxPrice: number;
        rep: (typeof summary.allScoredVariants)[number];
      }
    >();
    for (const sv of summary.allScoredVariants) {
      const v = sv.variant;
      const key = `${v.powertrain}|${v.transmission}|${v.powerBhp}|${v.torqueNm}|${v.batteryKwh ?? ''}`;
      const ptShort =
        v.powertrain === 'Turbo Petrol'
          ? 'Turbo'
          : v.powertrain === 'NA Petrol'
            ? 'NA'
            : v.powertrain === 'Strong Hybrid'
              ? 'Hybrid'
              : v.powertrain;
      const shortLabel =
        v.powertrain === 'EV'
          ? v.batteryKwh
            ? `EV ${Math.round(v.batteryKwh)} kWh`
            : 'EV'
          : v.powertrain === 'Strong Hybrid' && v.transmission === 'e-CVT'
            ? 'Hybrid'
            : `${ptShort} ${v.transmission}`;
      const existing = map.get(key);
      if (existing) {
        existing.trimCount += 1;
        if (sv.isVerified) existing.verifiedCount += 1;
        existing.minPrice = Math.min(existing.minPrice, v.onRoadPriceLakhs);
        existing.maxPrice = Math.max(existing.maxPrice, v.onRoadPriceLakhs);
        if (
          (sv.isVerified && !existing.rep.isVerified) ||
          (sv.isVerified === existing.rep.isVerified && sv.totalScore > existing.rep.totalScore)
        ) {
          existing.rep = sv;
        }
      } else {
        map.set(key, {
          key,
          shortLabel,
          powertrain: v.powertrain,
          transmission: v.transmission,
          powerBhp: v.powerBhp,
          torqueNm: v.torqueNm,
          batteryKwh: v.batteryKwh,
          trimCount: 1,
          verifiedCount: sv.isVerified ? 1 : 0,
          minPrice: v.onRoadPriceLakhs,
          maxPrice: v.onRoadPriceLakhs,
          rep: sv,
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
  const lengthClass = getSegmentClassification(car.dimensionsMm?.length);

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
  const cabinSafetyKeys = ['interiorQuality', 'nvhLevels', 'safety', 'groundClearance'] as const;
  const powertrainKeys = [
    'reliability',
    'enginePerformance',
    'fuelEfficiency',
    'transmission',
  ] as const;

  const shortCoreLabel: Record<string, string> = {
    reliability: 'Reliability',
    enginePerformance: 'Engine Performance',
    fuelEfficiency: 'Fuel Efficiency',
    transmission: 'Transmission',
    interiorQuality: 'Interior Quality & Fit',
    nvhLevels: 'NVH / Cabin Silence',
    safety: 'Structural Safety',
    groundClearance: 'Ground Clearance',
    legroom: 'Legroom',
    rearSeatWidth: 'Rear Seat Width',
    headroom: 'Headroom',
    bootspace: 'Bootspace',
    rideComfort: 'Ride Comfort',
    handlingStability: 'Handling & Stability',
  };

  const scoreToneClass = (val: number) => {
    if (val >= 9.0) return 'text-emerald-700 font-semibold';
    if (val >= 7.5) return 'text-slate-900 font-semibold';
    if (val >= 6.0) return 'text-slate-700 font-medium';
    if (val >= 4.5) return 'text-amber-700 font-medium';
    return 'text-red-700 font-medium';
  };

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
  const cabinGroupStats = calcGroupStats(cabinSafetyKeys);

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
              {lengthClass && (
                <>
                  <span aria-hidden="true">·</span>
                  <span
                    className="font-mono tabular-nums text-slate-200 font-medium cursor-help"
                    title={`${lengthClass.title} (${lengthClass.rangeLabel}) — ${lengthClass.description}`}
                  >
                    {lengthClass.code}
                    {car.dimensionsMm?.length ? ` (${car.dimensionsMm.length} mm)` : ''}
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              {summary.hasVerified ? (
                <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Verified ({summary.verifiedVariantCount}/{summary.variantCount} trims)
                </span>
              ) : (
                <span className="text-slate-400">Auto-generated (unverified estimate)</span>
              )}
              {car.sourceUrl && (
                <>
                  <span aria-hidden="true">·</span>
                  <a
                    href={car.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200 hover:underline font-medium"
                  >
                    CarWale
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </>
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
              <div className="text-xs text-slate-400">Best VFM Score</div>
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-slate-800 text-xs">
          <div>
            <div className="text-slate-400">On-Road Price Range</div>
            <div className="font-mono tabular-nums text-sm font-semibold text-white mt-0.5">
              {minPriceLakhs === maxPriceLakhs
                ? `₹${minPriceLakhs.toFixed(2)}L`
                : `₹${minPriceLakhs.toFixed(2)}–${maxPriceLakhs.toFixed(2)}L`}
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
        </div>

        {/* Dimensions, Wheelbase, Ground Clearance & Boot Space */}
        <div className="pt-3 border-t border-slate-800/70 text-xs text-slate-400 flex flex-wrap gap-x-6 gap-y-1.5 font-mono tabular-nums">
          {car.dimensionsMm && (
            <>
              <span>
                L × W × H:{' '}
                <strong className="text-slate-200">
                  {car.dimensionsMm.length} × {car.dimensionsMm.width} × {car.dimensionsMm.height} mm
                </strong>
              </span>
              {car.dimensionsMm.wheelbase > 0 && (
                <span>
                  Wheelbase: <strong className="text-slate-200">{car.dimensionsMm.wheelbase} mm</strong>
                </span>
              )}
            </>
          )}
          <span>
            Ground Clearance: <strong className="text-slate-200">{car.groundClearanceMm} mm</strong>
          </span>
          <span>
            Boot Space: <strong className="text-slate-200">{car.bootSpaceL} L</strong>
          </span>
        </div>

        {powertrainOptions.length > 0 && (
          <div className="pt-4 border-t border-slate-800/70 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                Engine &amp; Transmission Options ({powertrainOptions.length}) ·{' '}
                <span className="normal-case tracking-normal text-slate-500">
                  Click to filter trims
                </span>
              </div>
              {selectedPowertrainKey && (
                <button
                  type="button"
                  onClick={() => setSelectedPowertrainKey(null)}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300 hover:text-emerald-200 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                  Clear trim filter
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
              {powertrainOptions.map((opt) => {
                const isSelected = selectedPowertrainKey === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setSelectedPowertrainKey((prev) => (prev === opt.key ? null : opt.key))
                    }
                    className={`text-left rounded-lg px-3 py-2 text-xs space-y-1 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-950/70 border-emerald-400 ring-1 ring-emerald-400/40'
                        : 'bg-slate-800/60 border-slate-700/70 hover:bg-slate-800 hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-white">
                        {opt.powertrain} · {opt.transmission}
                      </span>
                      <span
                        className={`font-mono tabular-nums text-[11px] shrink-0 ${
                          isSelected ? 'text-emerald-300 font-semibold' : 'text-slate-400'
                        }`}
                      >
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
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Core Mechanical Scores Breakdown — Collapsible, Open by Default */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <button
          type="button"
          onClick={() => setCoreSectionOpen((open) => !open)}
          aria-expanded={coreSectionOpen}
          className={`w-full px-5 py-4 text-left flex flex-wrap items-center justify-between gap-2 hover:bg-slate-50/70 transition-colors cursor-pointer ${
            coreSectionOpen ? 'border-b border-slate-200' : ''
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-slate-400 shrink-0">
              {coreSectionOpen ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                Core Mechanicals &amp; Platform Scores
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {weights.pillars.core}% of Total Score · Split into shared platform metrics and exact engine/gearbox scores
              </p>
            </div>
          </div>
          <div className="text-xs font-mono tabular-nums text-slate-600 shrink-0">
            Top Core Mechanicals: <strong className="text-slate-900">{topVariant.corePct.toFixed(1)}%</strong>
          </div>
        </button>

        {coreSectionOpen && (
        <div className="grid grid-cols-1 xl:grid-cols-12 divide-y xl:divide-y-0 xl:divide-x divide-slate-200">
          {/* Left: Shared Platform Scores (compact rows, no nested cards or clipped bars) */}
          <div className="xl:col-span-6 p-5 space-y-5">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Shared Platform Scores
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              {/* Group: Space & Dimensions */}
              <div>
                <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-slate-200">
                  <span className="text-xs font-bold text-slate-900">Space &amp; Dimensions</span>
                  <span className="font-mono tabular-nums text-xs font-semibold text-slate-800">
                    {spaceGroupStats.min === spaceGroupStats.max
                      ? `${spaceGroupStats.min.toFixed(1)}`
                      : `${spaceGroupStats.min.toFixed(1)}–${spaceGroupStats.max.toFixed(1)}`}
                    <span className="text-[10px] font-normal text-slate-400 ml-1">
                      wt {spaceGroupStats.weightSum}
                    </span>
                  </span>
                </div>
                <div className="divide-y divide-slate-100">
                  {spaceKeys.map((k) => {
                    const item = coreByKey[k];
                    if (!item) return null;
                    const display =
                      item.min === item.max
                        ? item.min.toFixed(1)
                        : `${item.min.toFixed(1)}–${item.max.toFixed(1)}`;
                    return (
                      <div key={k} className="flex items-center justify-between gap-3 py-2 text-xs">
                        <span className="text-slate-700">{shortCoreLabel[k] ?? item.meta.label}</span>
                        <div className="flex items-baseline gap-2.5 shrink-0 font-mono tabular-nums">
                          <span className="text-[10px] text-slate-400">
                            wt {weights.coreWeights[item.meta.key]}
                          </span>
                          <span className={`w-12 text-right ${scoreToneClass(item.max)}`}>
                            {display}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Group: Ride & Handling + Cabin & Safety */}
              <div className="space-y-5">
                <div>
                  <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-slate-200">
                    <span className="text-xs font-bold text-slate-900">Ride &amp; Handling</span>
                    <span className="font-mono tabular-nums text-xs font-semibold text-slate-800">
                      {rideGroupStats.min === rideGroupStats.max
                        ? `${rideGroupStats.min.toFixed(1)}`
                        : `${rideGroupStats.min.toFixed(1)}–${rideGroupStats.max.toFixed(1)}`}
                      <span className="text-[10px] font-normal text-slate-400 ml-1">
                        wt {rideGroupStats.weightSum}
                      </span>
                    </span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {rideHandlingKeys.map((k) => {
                      const item = coreByKey[k];
                      if (!item) return null;
                      const display =
                        item.min === item.max
                          ? item.min.toFixed(1)
                          : `${item.min.toFixed(1)}–${item.max.toFixed(1)}`;
                      return (
                        <div key={k} className="flex items-center justify-between gap-3 py-2 text-xs">
                          <span className="text-slate-700">{shortCoreLabel[k] ?? item.meta.label}</span>
                          <div className="flex items-baseline gap-2.5 shrink-0 font-mono tabular-nums">
                            <span className="text-[10px] text-slate-400">
                              wt {weights.coreWeights[item.meta.key]}
                            </span>
                            <span className={`w-12 text-right ${scoreToneClass(item.max)}`}>
                              {display}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-slate-200">
                    <span className="text-xs font-bold text-slate-900">Cabin, Safety &amp; Clearance</span>
                    <span className="font-mono tabular-nums text-xs font-semibold text-slate-800">
                      {cabinGroupStats.min === cabinGroupStats.max
                        ? `${cabinGroupStats.min.toFixed(1)}`
                        : `${cabinGroupStats.min.toFixed(1)}–${cabinGroupStats.max.toFixed(1)}`}
                      <span className="text-[10px] font-normal text-slate-400 ml-1">
                        wt {cabinGroupStats.weightSum}
                      </span>
                    </span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {cabinSafetyKeys.map((k) => {
                      const item = coreByKey[k];
                      if (!item) return null;
                      const display =
                        item.min === item.max
                          ? item.min.toFixed(1)
                          : `${item.min.toFixed(1)}–${item.max.toFixed(1)}`;
                      return (
                        <div key={k} className="flex items-center justify-between gap-3 py-2 text-xs">
                          <span className="text-slate-700">{shortCoreLabel[k] ?? item.meta.label}</span>
                          <div className="flex items-baseline gap-2.5 shrink-0 font-mono tabular-nums">
                            <span className="text-[10px] text-slate-400">
                              wt {weights.coreWeights[item.meta.key]}
                            </span>
                            <span className={`w-12 text-right ${scoreToneClass(item.max)}`}>
                              {display}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Powertrain-Dependent Scores (exact per engine/gearbox, no vague ranges) */}
          <div className="xl:col-span-6 p-5 space-y-3 bg-slate-50/40">
            <div className="flex items-center justify-between gap-2">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                By Engine &amp; Gearbox ({powertrainOptions.length})
              </div>
              <span className="text-[11px] text-slate-400">
                Click a column to inspect its top trim
              </span>
            </div>

            <div className="overflow-x-auto -mx-1 px-1">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="py-2 pr-3 font-medium text-slate-500 whitespace-nowrap align-bottom">
                      Metric
                    </th>
                    {powertrainOptions.map((opt) => (
                      <th
                        key={opt.key}
                        className="py-2 px-2.5 text-right whitespace-nowrap align-bottom"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            navigate({ view: 'variant', variantId: opt.rep.variant.id })
                          }
                          className="group cursor-pointer text-right inline-block"
                          title={`Open ${opt.rep.car.brand} ${opt.rep.variant.fullName}`}
                        >
                          <div className="font-semibold text-slate-900 group-hover:underline">
                            {opt.shortLabel}
                          </div>
                          <div className="font-mono tabular-nums text-[10px] font-normal text-slate-400">
                            {opt.powerBhp} bhp
                          </div>
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {powertrainKeys.map((k) => {
                    const values = powertrainOptions.map((opt) => {
                      const d = opt.rep.details.find((x) => x.key === k);
                      return d ? d.rawScoreOutOf10 : 0;
                    });
                    const bestVal = Math.max(...values);
                    const hasSpread = values.length > 1 && Math.max(...values) - Math.min(...values) > 0.05;
                    return (
                      <tr key={k}>
                        <td className="py-2.5 pr-3 whitespace-nowrap">
                          <div className="text-slate-700 font-medium">{shortCoreLabel[k]}</div>
                          <div className="font-mono tabular-nums text-[10px] text-slate-400">
                            wt {weights.coreWeights[k]}
                          </div>
                        </td>
                        {powertrainOptions.map((opt, idx) => {
                          const val = values[idx];
                          const isBest = hasSpread && Math.abs(val - bestVal) < 0.01;
                          return (
                            <td
                              key={opt.key}
                              className="py-2.5 px-2.5 text-right font-mono tabular-nums whitespace-nowrap"
                            >
                              <span
                                className={`${
                                  isBest ? 'text-emerald-700 font-bold' : scoreToneClass(val)
                                }`}
                              >
                                {val.toFixed(1)}
                              </span>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                  <tr className="border-t border-slate-300 bg-white/70">
                    <td className="py-2.5 pr-3 whitespace-nowrap font-bold text-slate-900">
                      Core Total %
                    </td>
                    {powertrainOptions.map((opt) => {
                      const bestCorePct = Math.max(...powertrainOptions.map((o) => o.rep.corePct));
                      const isBest =
                        powertrainOptions.length > 1 &&
                        Math.abs(opt.rep.corePct - bestCorePct) < 0.01;
                      return (
                        <td
                          key={opt.key}
                          className="py-2.5 px-2.5 text-right font-mono tabular-nums whitespace-nowrap"
                        >
                          <div
                            className={`font-bold ${
                              isBest ? 'text-emerald-700' : 'text-slate-900'
                            }`}
                          >
                            {opt.rep.corePct.toFixed(1)}%
                          </div>
                          <div className="text-[10px] font-normal text-slate-400">
                            {opt.trimCount} {opt.trimCount === 1 ? 'trim' : 'trims'}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        )}
      </section>

      {/* All Variants Matrix for This Car */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 flex items-center gap-2 flex-wrap">
              <span>
                {effectiveSourceFilter === 'all' && !selectedPowertrainKey
                  ? `All ${summary.variantCount} Evaluated Variants`
                  : `${sortedVariants.length} of ${summary.variantCount} Variants`}
              </span>
              {selectedPowertrainKey && (() => {
                const activeOpt = powertrainOptions.find((o) => o.key === selectedPowertrainKey);
                if (!activeOpt) return null;
                return (
                  <button
                    type="button"
                    onClick={() => setSelectedPowertrainKey(null)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-sans font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md hover:bg-emerald-100 cursor-pointer"
                  >
                    {activeOpt.powertrain} · {activeOpt.transmission} ({activeOpt.powerBhp} bhp)
                    <X className="w-3 h-3" />
                  </button>
                );
              })()}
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
                onClick={() => handleSourceChange('all')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                  effectiveSourceFilter === 'all'
                    ? 'bg-white text-slate-900 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All <span className="font-mono tabular-nums text-[11px] text-slate-400">({sourceCounts.all})</span>
              </button>
              <button
                type="button"
                onClick={() => handleSourceChange('verified')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                  effectiveSourceFilter === 'verified'
                    ? 'bg-white text-emerald-800 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                Verified <span className="font-mono tabular-nums text-[11px] text-slate-400">({sourceCounts.verified})</span>
              </button>
              <button
                type="button"
                onClick={() => handleSourceChange('auto')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                  effectiveSourceFilter === 'auto'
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
                By VFM Score
              </button>
            </div>
          </div>
        </div>

        {sortedVariants.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-sm text-slate-600">
              {effectiveSourceFilter === 'verified' && sourceCounts.verified === 0
                ? 'No verified variants exist for this model yet.'
                : 'No variants match the active filters.'}
            </p>
            <button
              type="button"
              onClick={() => {
                handleSourceChange('all');
                setSelectedPowertrainKey(null);
              }}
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
                <th className="py-2.5 px-3 text-right">Core Mechanicals %</th>
                <th className="py-2.5 px-3 text-right">Must Have Features %</th>
                <th className="py-2.5 px-3 text-right">Feel Good Features %</th>
                <th className="py-2.5 px-3 text-right">Total /100</th>
                <th className="py-2.5 px-3 text-right">VFM %</th>
                <th className="py-2.5 pl-3 pr-4 text-right">VFM Score</th>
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
                      {sv.variant.reviewerNote && (
                        <div className="mt-1 text-[11px] leading-snug text-slate-600 max-w-md space-y-0.5">
                          {sv.variant.reviewerNote.missing &&
                            sv.variant.reviewerNote.missing.length > 0 && (
                              <div className="truncate" title={`Missing: ${sv.variant.reviewerNote.missing.join(', ')}`}>
                                <span className="font-semibold text-amber-800">NO:</span>{' '}
                                {sv.variant.reviewerNote.missing.join(', ')}
                              </div>
                            )}
                          {sv.variant.reviewerNote.highlights &&
                            sv.variant.reviewerNote.highlights.length > 0 && (
                              <div className="truncate" title={`Includes: ${sv.variant.reviewerNote.highlights.join(', ')}`}>
                                <span className="font-semibold text-emerald-800">YES:</span>{' '}
                                {sv.variant.reviewerNote.highlights.join(', ')}
                              </div>
                            )}
                        </div>
                      )}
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
