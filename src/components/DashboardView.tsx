import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  BadgeCheck,
  Check,
  ChevronRight,
  GitCompare,
  Grid3x3,
  LayoutGrid,
  List,
  ListFilter,
  Search,
  SlidersHorizontal,
  Table2,
  X,
} from 'lucide-react';
import { useScoring } from '../context/ScoringContext';
import {
  Powertrain,
  ScoredCarSummary,
  ScoredVariant,
  Segment,
  Transmission,
} from '../types/car';
import { matchesSearchQuery } from '../engine/search';
import { isDryClutchDct } from '../engine/quizWeights';
import { WeightSidebar } from './WeightSidebar';
import { CoreScoresMatrix } from './CoreScoresMatrix';
import { PriceBracketMatrix } from './PriceBracketMatrix';

type PricePresetId =
  | 'All'
  | 'under-8'
  | '8-10'
  | '10-12'
  | '12-15'
  | '15-20'
  | '20-25'
  | '25-plus'
  | 'custom';

const PRICE_SLIDER_MIN = 4;
const PRICE_SLIDER_MAX = 50;

const PRICE_PRESETS: Array<{
  id: Exclude<PricePresetId, 'custom'>;
  label: string;
  min: number | null;
  max: number | null;
}> = [
  { id: 'All', label: 'All', min: null, max: null },
  { id: 'under-8', label: 'Under 8L', min: null, max: 8 },
  { id: '8-10', label: '8 - 10L', min: 8, max: 10 },
  { id: '10-12', label: '10 - 12L', min: 10, max: 12 },
  { id: '12-15', label: '12 - 15L', min: 12, max: 15 },
  { id: '15-20', label: '15 - 20L', min: 15, max: 20 },
  { id: '20-25', label: '20 - 25L', min: 20, max: 25 },
  { id: '25-plus', label: '25L+', min: 25, max: null },
];

function matchesPriceFilter(
  priceLakhs: number,
  preset: PricePresetId,
  customMinRaw: string,
  customMaxRaw: string
): boolean {
  if (preset === 'All') return true;
  if (preset === 'custom') {
    const min = parseMinFilter(customMinRaw);
    const max = parseMinFilter(customMaxRaw);
    if (min !== null && priceLakhs < min) return false;
    if (max !== null && priceLakhs > max) return false;
    return true;
  }
  const found = PRICE_PRESETS.find((p) => p.id === preset);
  if (!found) return true;
  if (found.min !== null && priceLakhs < found.min) return false;
  if (found.max !== null && priceLakhs >= found.max) return false;
  return true;
}

function formatPriceFilterLabel(
  preset: PricePresetId,
  customMinRaw: string,
  customMaxRaw: string
): string {
  if (preset === 'custom') {
    const min = parseMinFilter(customMinRaw);
    const max = parseMinFilter(customMaxRaw);
    if (min !== null && max !== null) return `₹${min}L – ₹${max}L`;
    if (min !== null) return `≥ ₹${min}L`;
    if (max !== null) return `≤ ₹${max}L`;
    return 'Custom Price';
  }
  const found = PRICE_PRESETS.find((p) => p.id === preset);
  if (!found || found.id === 'All') return 'All';
  if (found.id === 'under-8') return 'Under ₹8L';
  return `₹${found.label}`;
}

type ViewMode = 'variants' | 'cars' | 'core' | 'matrix';
type SourceFilter = 'all' | 'verified' | 'auto';
type SortKey = 'total' | 'core' | 'mustHave' | 'feelGood' | 'price' | 'vfm' | 'vfmTrend';

const SEGMENTS: ('All' | Segment)[] = [
  'All',
  'Micro SUV',
  'Sub-Compact SUV',
  'Compact/Midsize SUV',
  'EV',
  '7-Seater',
  'Sedan',
  'Hatchback',
];

const POWERTRAIN_OPTIONS: Powertrain[] = [
  'NA Petrol',
  'Turbo Petrol',
  'Diesel',
  'Strong Hybrid',
  'CNG',
  'EV',
];

const SPECIFIC_TRANSMISSIONS: Transmission[] = [
  'TC',
  'CVT',
  'DCT',
  'e-CVT',
  'AMT',
  'EV',
  'iMT',
  'MT',
];

// Auto excludes EV and Hybrid (e-CVT), which have dedicated options.
const AUTO_TRANSMISSIONS: Transmission[] = ['TC', 'CVT', 'DCT', 'AMT'];
const MANUAL_TRANSMISSIONS: Transmission[] = ['MT', 'iMT'];

function transmissionDisplayLabel(tx: Transmission): string {
  return tx === 'e-CVT' ? 'Hybrid' : tx;
}

function matchesTransmissionSet(selected: Transmission[], target: Transmission[]): boolean {
  if (selected.length !== target.length) return false;
  return target.every((tx) => selected.includes(tx));
}

function parseMinFilter(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed || trimmed === '-' || trimmed === '+') return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : null;
}

function formatMinTrend(val: number): string {
  return val > 0 ? `+${val}` : `${val}`;
}

function scoreTextClass(score: number): string {
  if (score >= 82) return 'text-emerald-700';
  if (score >= 68) return 'text-slate-900';
  if (score >= 55) return 'text-amber-700';
  return 'text-red-700';
}

function trendTextClass(delta: number): string {
  if (delta >= 3) return 'text-emerald-700';
  if (delta <= -3) return 'text-red-700';
  return 'text-slate-700';
}

function formatTrendDelta(delta: number): string {
  const fixed = delta.toFixed(1);
  return delta > 0 ? `+${fixed}` : fixed;
}

export const DashboardView: React.FC = () => {
  const {
    scoredVariants,
    carSummaries,
    weights,
    activePresetId,
    allPresets,
    navigate,
    compareIds,
    toggleCompare,
    verifiedOnly,
    setVerifiedOnly,
    pendingDashboardFilters,
    setPendingDashboardFilters,
    dashboardFilters,
    setDashboardFilters,
  } = useScoring();

  const {
    viewMode,
    sourceFilter,
    segmentFilter,
    matrixSegment,
    pricePreset,
    customMinPrice,
    customMaxPrice,
    powertrainFilters,
    transmissionFilters,
    excludeDryDct,
    exclude7Seaters,
    excludeLowReliability,
    minTotal,
    minCore,
    minMustHave,
    minFeelGood,
    minVfmTrend,
    searchQuery,
    sortKey,
    sortAsc,
    quizBanner,
    quizCautionNote,
  } = dashboardFilters;

  const setViewMode = (val: ViewMode) => setDashboardFilters((p) => ({ ...p, viewMode: val }));
  const setSourceFilter = (val: SourceFilter) =>
    setDashboardFilters((p) => ({ ...p, sourceFilter: val }));
  const setSegmentFilter = (val: 'All' | Segment) =>
    setDashboardFilters((p) => ({ ...p, segmentFilter: val }));
  const setMatrixSegment = (val: Segment) =>
    setDashboardFilters((p) => ({ ...p, matrixSegment: val }));
  const setPricePreset = (val: PricePresetId) =>
    setDashboardFilters((p) => ({ ...p, pricePreset: val }));
  const setCustomMinPrice = (val: string) =>
    setDashboardFilters((p) => ({ ...p, customMinPrice: val }));
  const setCustomMaxPrice = (val: string) =>
    setDashboardFilters((p) => ({ ...p, customMaxPrice: val }));
  const setPowertrainFilters = (val: Powertrain[] | ((prev: Powertrain[]) => Powertrain[])) =>
    setDashboardFilters((p) => ({
      ...p,
      powertrainFilters: typeof val === 'function' ? val(p.powertrainFilters) : val,
    }));
  const setTransmissionFilters = (
    val: Transmission[] | ((prev: Transmission[]) => Transmission[])
  ) =>
    setDashboardFilters((p) => ({
      ...p,
      transmissionFilters: typeof val === 'function' ? val(p.transmissionFilters) : val,
    }));
  const setExcludeDryDct = (val: boolean) =>
    setDashboardFilters((p) => ({ ...p, excludeDryDct: val }));
  const setExclude7Seaters = (val: boolean) =>
    setDashboardFilters((p) => ({ ...p, exclude7Seaters: val }));
  const setExcludeLowReliability = (val: boolean) =>
    setDashboardFilters((p) => ({ ...p, excludeLowReliability: val }));
  const setMinTotal = (val: string) => setDashboardFilters((p) => ({ ...p, minTotal: val }));
  const setMinCore = (val: string) => setDashboardFilters((p) => ({ ...p, minCore: val }));
  const setMinMustHave = (val: string) => setDashboardFilters((p) => ({ ...p, minMustHave: val }));
  const setMinFeelGood = (val: string) => setDashboardFilters((p) => ({ ...p, minFeelGood: val }));
  const setMinVfmTrend = (val: string) => setDashboardFilters((p) => ({ ...p, minVfmTrend: val }));
  const setSearchQuery = (val: string) => setDashboardFilters((p) => ({ ...p, searchQuery: val }));
  const setSortKey = (val: SortKey) => setDashboardFilters((p) => ({ ...p, sortKey: val }));
  const setSortAsc = (val: boolean) => setDashboardFilters((p) => ({ ...p, sortAsc: val }));
  const setQuizBanner = (val: string | null) =>
    setDashboardFilters((p) => ({ ...p, quizBanner: val }));
  const setQuizCautionNote = (val: string | null) =>
    setDashboardFilters((p) => ({ ...p, quizCautionNote: val }));

  const effectiveSourceFilter: SourceFilter = verifiedOnly ? 'verified' : sourceFilter;
  const handleLocalSourceChange = (next: SourceFilter) => {
    setSourceFilter(next);
    if (next !== 'verified' && verifiedOnly) {
      setVerifiedOnly(false);
    }
  };

  const [mobileWeightsOpen, setMobileWeightsOpen] = useState<boolean>(false);
  const [filtersOpen, setFiltersOpen] = useState<boolean>(false);
  const [weightsHighlight, setWeightsHighlight] = useState<boolean>(false);
  const filtersRef = useRef<HTMLDivElement>(null);
  const desktopSidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pendingDashboardFilters) return;
    setDashboardFilters((prev) => ({
      ...prev,
      segmentFilter:
        pendingDashboardFilters.segment !== undefined
          ? pendingDashboardFilters.segment
          : prev.segmentFilter,
      pricePreset:
        pendingDashboardFilters.pricePreset !== undefined
          ? pendingDashboardFilters.pricePreset
          : prev.pricePreset,
      customMinPrice:
        pendingDashboardFilters.pricePreset !== undefined ? '' : prev.customMinPrice,
      customMaxPrice:
        pendingDashboardFilters.pricePreset !== undefined ? '' : prev.customMaxPrice,
      powertrainFilters:
        pendingDashboardFilters.powertrains !== undefined
          ? pendingDashboardFilters.powertrains
          : prev.powertrainFilters,
      transmissionFilters:
        pendingDashboardFilters.transmissions !== undefined
          ? pendingDashboardFilters.transmissions
          : prev.transmissionFilters,
      excludeDryDct: Boolean(pendingDashboardFilters.excludeDryDct),
      exclude7Seaters: Boolean(pendingDashboardFilters.exclude7Seaters),
      excludeLowReliability: Boolean(pendingDashboardFilters.excludeLowReliability),
      sourceFilter: !verifiedOnly ? 'all' : prev.sourceFilter,
      quizBanner: pendingDashboardFilters.summaryLabel ?? prev.quizBanner,
      quizCautionNote: pendingDashboardFilters.cautionNote ?? null,
    }));
    if (pendingDashboardFilters.focusWeights) {
      setWeightsHighlight(true);
      if (window.innerWidth < 1024) {
        setMobileWeightsOpen(true);
      } else {
        desktopSidebarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      window.setTimeout(() => setWeightsHighlight(false), 2600);
    }
    setPendingDashboardFilters(null);
  }, [pendingDashboardFilters, setPendingDashboardFilters, setDashboardFilters, verifiedOnly]);

  useEffect(() => {
    if (!filtersOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (filtersRef.current && !filtersRef.current.contains(e.target as Node)) {
        setFiltersOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFiltersOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [filtersOpen]);

  const sourceCounts = useMemo(() => {
    const verified = scoredVariants.filter((sv) => sv.isVerified).length;
    return {
      all: scoredVariants.length,
      verified,
      auto: scoredVariants.length - verified,
    };
  }, [scoredVariants]);

  const activePresetName = useMemo(() => {
    if (!activePresetId) return 'Custom Configuration';
    return allPresets.find((p) => p.id === activePresetId)?.name ?? 'Custom Configuration';
  }, [activePresetId, allPresets]);

  const pillarSum = weights.pillars.core + weights.pillars.mustHave + weights.pillars.feelGood;
  const wCore = pillarSum > 0 ? weights.pillars.core / pillarSum : 0.7;
  const wMust = pillarSum > 0 ? weights.pillars.mustHave / pillarSum : 0.2;
  const wFeel = pillarSum > 0 ? weights.pillars.feelGood / pillarSum : 0.1;

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(key === 'price'); // Price defaults low-to-high; scores default high-to-low
    }
  };

  const filteredVariants = useMemo(() => {
    const list = scoredVariants.filter((sv) => {
      if (effectiveSourceFilter === 'verified' && !sv.isVerified) return false;
      if (effectiveSourceFilter === 'auto' && sv.isVerified) return false;
      if (segmentFilter !== 'All' && !sv.car.segments.includes(segmentFilter)) return false;
      if (!matchesPriceFilter(sv.variant.onRoadPriceLakhs, pricePreset, customMinPrice, customMaxPrice)) {
        return false;
      }
      if (powertrainFilters.length > 0 && !powertrainFilters.includes(sv.variant.powertrain)) {
        return false;
      }
      if (transmissionFilters.length > 0 && !transmissionFilters.includes(sv.variant.transmission)) {
        return false;
      }
      if (excludeDryDct && isDryClutchDct(sv.variant)) {
        return false;
      }
      if (exclude7Seaters && segmentFilter !== '7-Seater' && sv.car.segments.includes('7-Seater')) {
        return false;
      }
      if (excludeLowReliability) {
        const rel = sv.details.find((d) => d.key === 'reliability')?.rawScoreOutOf10 ?? 0;
        if (rel < 7) return false;
      }
      const totalThreshold = parseMinFilter(minTotal);
      if (totalThreshold !== null && sv.totalScore < totalThreshold) return false;
      const coreThreshold = parseMinFilter(minCore);
      if (coreThreshold !== null && sv.corePct < coreThreshold) return false;
      const mustThreshold = parseMinFilter(minMustHave);
      if (mustThreshold !== null && sv.mustHavePct < mustThreshold) return false;
      const feelThreshold = parseMinFilter(minFeelGood);
      if (feelThreshold !== null && sv.feelGoodPct < feelThreshold) return false;
      const trendThreshold = parseMinFilter(minVfmTrend);
      if (trendThreshold !== null && sv.vfmTrendScore < trendThreshold) return false;
      return matchesSearchQuery(
        searchQuery,
        sv.car.brand,
        sv.car.name,
        sv.variant.fullName,
        sv.variant.variantName,
        sv.variant.powertrain,
        sv.variant.transmission,
        sv.car.primarySegment,
        ...sv.car.segments
      );
    });

    return [...list].sort((a, b) => {
      let diff = 0;
      switch (sortKey) {
        case 'total':
          diff = a.totalScore - b.totalScore;
          break;
        case 'core':
          diff = a.corePct - b.corePct;
          break;
        case 'mustHave':
          diff = a.mustHavePct - b.mustHavePct;
          break;
        case 'feelGood':
          diff = a.feelGoodPct - b.feelGoodPct;
          break;
        case 'price':
          diff = a.variant.onRoadPriceLakhs - b.variant.onRoadPriceLakhs;
          break;
        case 'vfm':
          diff = a.vfmRatio - b.vfmRatio;
          break;
        case 'vfmTrend':
          diff = a.vfmTrendScore - b.vfmTrendScore;
          break;
      }
      return sortAsc ? diff : -diff;
    });
  }, [
    scoredVariants,
    effectiveSourceFilter,
    segmentFilter,
    pricePreset,
    customMinPrice,
    customMaxPrice,
    powertrainFilters,
    transmissionFilters,
    excludeDryDct,
    exclude7Seaters,
    excludeLowReliability,
    minTotal,
    minCore,
    minMustHave,
    minFeelGood,
    minVfmTrend,
    searchQuery,
    sortKey,
    sortAsc,
  ]);

  // Matrix view applies all active filters except segment, so PriceBracketMatrix's
  // own segment tabs can switch freely across all 7 segments.
  const matrixVariants = useMemo(() => {
    return scoredVariants.filter((sv) => {
      if (effectiveSourceFilter === 'verified' && !sv.isVerified) return false;
      if (effectiveSourceFilter === 'auto' && sv.isVerified) return false;
      if (!matchesPriceFilter(sv.variant.onRoadPriceLakhs, pricePreset, customMinPrice, customMaxPrice)) {
        return false;
      }
      if (powertrainFilters.length > 0 && !powertrainFilters.includes(sv.variant.powertrain)) {
        return false;
      }
      if (transmissionFilters.length > 0 && !transmissionFilters.includes(sv.variant.transmission)) {
        return false;
      }
      if (excludeDryDct && isDryClutchDct(sv.variant)) {
        return false;
      }
      if (exclude7Seaters && sv.car.segments.includes('7-Seater')) {
        return false;
      }
      if (excludeLowReliability) {
        const rel = sv.details.find((d) => d.key === 'reliability')?.rawScoreOutOf10 ?? 0;
        if (rel < 7) return false;
      }
      const totalThreshold = parseMinFilter(minTotal);
      if (totalThreshold !== null && sv.totalScore < totalThreshold) return false;
      const coreThreshold = parseMinFilter(minCore);
      if (coreThreshold !== null && sv.corePct < coreThreshold) return false;
      const mustThreshold = parseMinFilter(minMustHave);
      if (mustThreshold !== null && sv.mustHavePct < mustThreshold) return false;
      const feelThreshold = parseMinFilter(minFeelGood);
      if (feelThreshold !== null && sv.feelGoodPct < feelThreshold) return false;
      const trendThreshold = parseMinFilter(minVfmTrend);
      if (trendThreshold !== null && sv.vfmTrendScore < trendThreshold) return false;
      return matchesSearchQuery(
        searchQuery,
        sv.car.brand,
        sv.car.name,
        sv.variant.coreProfileName,
        sv.variant.fullName,
        sv.variant.variantName,
        sv.variant.powertrain,
        sv.variant.transmission,
        sv.car.primarySegment,
        ...sv.car.segments
      );
    });
  }, [
    scoredVariants,
    effectiveSourceFilter,
    pricePreset,
    customMinPrice,
    customMaxPrice,
    powertrainFilters,
    transmissionFilters,
    excludeDryDct,
    exclude7Seaters,
    excludeLowReliability,
    minTotal,
    minCore,
    minMustHave,
    minFeelGood,
    minVfmTrend,
    searchQuery,
  ]);

  const coreProfileCount = useMemo(() => {
    const keys = new Set<string>();
    for (const sv of filteredVariants) {
      const profileKey =
        sv.variant.coreProfileName ||
        `${sv.car.id}::${sv.variant.powertrain}::${sv.variant.transmission}::${Math.round(sv.variant.batteryKwh ?? 0)}`;
      keys.add(`${sv.car.id}::${profileKey}`);
    }
    return keys.size;
  }, [filteredVariants]);

  const matrixModelCount = useMemo(() => {
    const ids = new Set<string>();
    for (const sv of matrixVariants) {
      if (sv.car.segments.includes(matrixSegment)) {
        ids.add(sv.car.id);
      }
    }
    return ids.size;
  }, [matrixVariants, matrixSegment]);

  const handleSelectViewMode = (next: ViewMode) => {
    if (next === 'matrix' && segmentFilter !== 'All') {
      setMatrixSegment(segmentFilter);
    }
    setViewMode(next);
  };

  const filteredCars = useMemo(() => {
    const list = carSummaries
      .map((cs) => {
        const matching = cs.allScoredVariants.filter((sv) => {
          if (effectiveSourceFilter === 'verified' && !sv.isVerified) return false;
          if (effectiveSourceFilter === 'auto' && sv.isVerified) return false;
          if (segmentFilter !== 'All' && !sv.car.segments.includes(segmentFilter)) return false;
          if (!matchesPriceFilter(sv.variant.onRoadPriceLakhs, pricePreset, customMinPrice, customMaxPrice)) {
            return false;
          }
          if (powertrainFilters.length > 0 && !powertrainFilters.includes(sv.variant.powertrain)) {
            return false;
          }
          if (transmissionFilters.length > 0 && !transmissionFilters.includes(sv.variant.transmission)) {
            return false;
          }
          if (excludeDryDct && isDryClutchDct(sv.variant)) {
            return false;
          }
          if (exclude7Seaters && segmentFilter !== '7-Seater' && sv.car.segments.includes('7-Seater')) {
            return false;
          }
          if (excludeLowReliability) {
            const rel = sv.details.find((d) => d.key === 'reliability')?.rawScoreOutOf10 ?? 0;
            if (rel < 7) return false;
          }
          const totalThreshold = parseMinFilter(minTotal);
          if (totalThreshold !== null && sv.totalScore < totalThreshold) return false;
          const coreThreshold = parseMinFilter(minCore);
          if (coreThreshold !== null && sv.corePct < coreThreshold) return false;
          const mustThreshold = parseMinFilter(minMustHave);
          if (mustThreshold !== null && sv.mustHavePct < mustThreshold) return false;
          const feelThreshold = parseMinFilter(minFeelGood);
          if (feelThreshold !== null && sv.feelGoodPct < feelThreshold) return false;
          const trendThreshold = parseMinFilter(minVfmTrend);
          if (trendThreshold !== null && sv.vfmTrendScore < trendThreshold) return false;
          return matchesSearchQuery(
            searchQuery,
            sv.car.brand,
            sv.car.name,
            sv.variant.fullName,
            sv.variant.variantName,
            sv.variant.powertrain,
            sv.variant.transmission,
            sv.car.primarySegment,
            ...sv.car.segments
          );
        });
        if (matching.length === 0) return null;
        const byTotal = [...matching].sort((a, b) => b.totalScore - a.totalScore);
        const byVfm = [...matching].sort((a, b) => b.vfmRatio - a.vfmRatio);
        const byTrend = [...matching].sort((a, b) => b.vfmTrendScore - a.vfmTrendScore);
        const matchedVerifiedCount = matching.filter((m) => m.isVerified).length;
        return {
          ...cs,
          variantCount: matching.length,
          verifiedVariantCount: matchedVerifiedCount,
          hasVerified: matchedVerifiedCount > 0,
          topVariant: byTotal[0],
          bestVfmVariant: byVfm[0],
          bestVfmTrendVariant: byTrend[0],
          minPriceLakhs: Math.min(...matching.map((m) => m.variant.onRoadPriceLakhs)),
          maxPriceLakhs: Math.max(...matching.map((m) => m.variant.onRoadPriceLakhs)),
        } as ScoredCarSummary;
      })
      .filter((item): item is ScoredCarSummary => item !== null);

    return list.sort((a, b) => {
      let diff = 0;
      switch (sortKey) {
        case 'total':
          diff = a.topVariant.totalScore - b.topVariant.totalScore;
          break;
        case 'core':
          diff = a.topVariant.corePct - b.topVariant.corePct;
          break;
        case 'mustHave':
          diff = a.topVariant.mustHavePct - b.topVariant.mustHavePct;
          break;
        case 'feelGood':
          diff = a.topVariant.feelGoodPct - b.topVariant.feelGoodPct;
          break;
        case 'price':
          diff = a.minPriceLakhs - b.minPriceLakhs;
          break;
        case 'vfm':
          diff = a.bestVfmVariant.vfmRatio - b.bestVfmVariant.vfmRatio;
          break;
        case 'vfmTrend':
          diff = a.bestVfmTrendVariant.vfmTrendScore - b.bestVfmTrendVariant.vfmTrendScore;
          break;
      }
      return sortAsc ? diff : -diff;
    });
  }, [
    carSummaries,
    effectiveSourceFilter,
    segmentFilter,
    pricePreset,
    customMinPrice,
    customMaxPrice,
    powertrainFilters,
    transmissionFilters,
    excludeDryDct,
    exclude7Seaters,
    excludeLowReliability,
    minTotal,
    minCore,
    minMustHave,
    minFeelGood,
    minVfmTrend,
    searchQuery,
    sortKey,
    sortAsc,
  ]);

  const topOverall: ScoredVariant | null = useMemo(() => {
    if (filteredVariants.length === 0) return null;
    return [...filteredVariants].sort((a, b) => b.totalScore - a.totalScore)[0];
  }, [filteredVariants]);

  const topVfm: ScoredVariant | null = useMemo(() => {
    if (filteredVariants.length === 0) return null;
    return [...filteredVariants].sort((a, b) => b.vfmRatio - a.vfmRatio)[0];
  }, [filteredVariants]);

  const topVfmTrend: ScoredVariant | null = useMemo(() => {
    if (filteredVariants.length === 0) return null;
    return [...filteredVariants].sort((a, b) => b.vfmTrendScore - a.vfmTrendScore)[0];
  }, [filteredVariants]);

  const minTotalVal = parseMinFilter(minTotal);
  const minCoreVal = parseMinFilter(minCore);
  const minMustHaveVal = parseMinFilter(minMustHave);
  const minFeelGoodVal = parseMinFilter(minFeelGood);
  const minVfmTrendVal = parseMinFilter(minVfmTrend);

  const hasPriceFilter =
    pricePreset !== 'All' &&
    (pricePreset !== 'custom' ||
      parseMinFilter(customMinPrice) !== null ||
      parseMinFilter(customMaxPrice) !== null);

  const sliderMinValue = Math.max(
    PRICE_SLIDER_MIN,
    Math.min(PRICE_SLIDER_MAX, parseMinFilter(customMinPrice) ?? PRICE_SLIDER_MIN)
  );
  const sliderMaxValue = Math.max(
    PRICE_SLIDER_MIN,
    Math.min(PRICE_SLIDER_MAX, parseMinFilter(customMaxPrice) ?? PRICE_SLIDER_MAX)
  );
  const sliderLowPct =
    ((Math.min(sliderMinValue, sliderMaxValue) - PRICE_SLIDER_MIN) /
      (PRICE_SLIDER_MAX - PRICE_SLIDER_MIN)) *
    100;
  const sliderHighPct =
    ((Math.max(sliderMinValue, sliderMaxValue) - PRICE_SLIDER_MIN) /
      (PRICE_SLIDER_MAX - PRICE_SLIDER_MIN)) *
    100;

  const handleSelectPricePreset = (nextPreset: PricePresetId) => {
    setPricePreset(nextPreset);
    if (nextPreset === 'All') {
      setCustomMinPrice('');
      setCustomMaxPrice('');
      return;
    }
    if (nextPreset === 'custom') return;
    const found = PRICE_PRESETS.find((p) => p.id === nextPreset);
    if (!found) return;
    setCustomMinPrice(found.min !== null ? String(found.min) : '');
    setCustomMaxPrice(found.max !== null ? String(found.max) : '');
  };

  const handleCustomPriceChange = (nextMin: string, nextMax: string) => {
    setCustomMinPrice(nextMin);
    setCustomMaxPrice(nextMax);
    const minVal = parseMinFilter(nextMin);
    const maxVal = parseMinFilter(nextMax);
    if (
      (minVal === null || minVal <= PRICE_SLIDER_MIN) &&
      (maxVal === null || maxVal >= PRICE_SLIDER_MAX) &&
      nextMin.trim() === '' &&
      nextMax.trim() === ''
    ) {
      setPricePreset('All');
    } else {
      setPricePreset('custom');
    }
  };

  const popupFilterCount =
    (hasPriceFilter ? 1 : 0) +
    (powertrainFilters.length > 0 ? 1 : 0) +
    (transmissionFilters.length > 0 ? 1 : 0) +
    (excludeDryDct ? 1 : 0) +
    (exclude7Seaters && segmentFilter !== '7-Seater' ? 1 : 0) +
    (excludeLowReliability ? 1 : 0) +
    (minTotalVal !== null ? 1 : 0) +
    (minCoreVal !== null ? 1 : 0) +
    (minMustHaveVal !== null ? 1 : 0) +
    (minFeelGoodVal !== null ? 1 : 0) +
    (minVfmTrendVal !== null ? 1 : 0);

  const hasActiveFilters =
    effectiveSourceFilter !== 'verified' ||
    segmentFilter !== 'All' ||
    popupFilterCount > 0 ||
    searchQuery.trim() !== '';

  const togglePowertrain = (pt: Powertrain) => {
    setPowertrainFilters((prev) =>
      prev.includes(pt) ? prev.filter((item) => item !== pt) : [...prev, pt]
    );
  };

  const toggleTransmission = (tx: Transmission) => {
    setTransmissionFilters((prev) =>
      prev.includes(tx) ? prev.filter((item) => item !== tx) : [...prev, tx]
    );
  };

  const clearPopupFilters = () => {
    setPricePreset('All');
    setCustomMinPrice('');
    setCustomMaxPrice('');
    setPowertrainFilters([]);
    setTransmissionFilters([]);
    setExcludeDryDct(false);
    setExclude7Seaters(false);
    setExcludeLowReliability(false);
    setMinTotal('');
    setMinCore('');
    setMinMustHave('');
    setMinFeelGood('');
    setMinVfmTrend('');
  };

  const clearFilters = () => {
    setSourceFilter('verified');
    setSegmentFilter('All');
    clearPopupFilters();
    setSearchQuery('');
  };

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) return <ArrowUpDown className="w-3 h-3 text-slate-400" />;
    return sortAsc ? (
      <ArrowUp className="w-3 h-3 text-slate-900" />
    ) : (
      <ArrowDown className="w-3 h-3 text-slate-900" />
    );
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6">
      <div className="flex flex-col lg:flex-row items-start gap-6">
        {/* Desktop Left Sidebar */}
        <div ref={desktopSidebarRef} className="hidden lg:block">
          <WeightSidebar highlight={weightsHighlight} collapseQuickProfiles={Boolean(quizBanner)} />
        </div>

        {/* Mobile Weights Slide-Over Drawer */}
        {mobileWeightsOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-slate-900/40"
              onClick={() => setMobileWeightsOpen(false)}
            />
            <div className="relative z-10 w-full max-w-xs bg-white h-full overflow-y-auto p-4 shadow-xl">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-slate-900">Scoring Weights</span>
                <button
                  type="button"
                  onClick={() => setMobileWeightsOpen(false)}
                  className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <WeightSidebar highlight={weightsHighlight} collapseQuickProfiles={Boolean(quizBanner)} />
            </div>
          </div>
        )}

        {/* Main Ranking Section */}
        <main className="flex-1 min-w-0 w-full space-y-5">
          {quizBanner && (
            <div className="flex flex-wrap items-start justify-between gap-3 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5 text-xs text-emerald-950">
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-semibold">Matched profile:</span>
                  <span>{quizBanner}</span>
                </div>
                {quizCautionNote && (
                  <div className="text-[11px] text-amber-800">{quizCautionNote}</div>
                )}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => navigate({ view: 'home' })}
                  className="font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-2 cursor-pointer"
                >
                  Retake Quiz
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuizBanner(null);
                    setQuizCautionNote(null);
                  }}
                  aria-label="Dismiss matched profile banner"
                  className="p-0.5 text-emerald-700 hover:text-emerald-950 rounded cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
          {/* Dark Accent Summary Strip */}
          <section className="bg-slate-900 text-white rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            <div className="space-y-1">
              <div className="text-xs text-slate-400">Active Model &amp; Scope</div>
              <div className="font-mono tabular-nums text-2xl font-bold tracking-tight">
                {weights.pillars.core} / {weights.pillars.mustHave} / {weights.pillars.feelGood}
              </div>
              <div className="text-xs text-slate-300 truncate">
                {activePresetName} · {filteredVariants.length} variants
              </div>
              <button
                type="button"
                onClick={() => navigate({ view: 'reference' })}
                className="text-[11px] font-medium text-slate-400 hover:text-white underline underline-offset-2 cursor-pointer transition-colors"
              >
                Scoring Reference
              </button>
            </div>

            <div className="space-y-1 sm:border-l sm:border-slate-800 sm:pl-5">
              <div className="text-xs text-slate-400">Top Overall Score</div>
              {topOverall ? (
                <button
                  type="button"
                  onClick={() => navigate({ view: 'variant', variantId: topOverall.variant.id })}
                  className="text-left group cursor-pointer w-full"
                >
                  <div className="font-mono tabular-nums text-2xl font-bold tracking-tight text-emerald-400">
                    {topOverall.totalScore.toFixed(1)}
                    <span className="text-sm font-normal text-slate-400"> / 100</span>
                  </div>
                  <div className="text-xs text-slate-200 group-hover:underline truncate">
                    {topOverall.car.brand} {topOverall.variant.fullName} · ₹
                    {topOverall.variant.onRoadPriceLakhs.toFixed(2)}L
                  </div>
                </button>
              ) : (
                <div className="text-sm text-slate-400 pt-1">No matching variants</div>
              )}
            </div>

            <div className="space-y-1 xl:border-l xl:border-slate-800 xl:pl-5">
              <div className="text-xs text-slate-400">Top VFM % (5.0 pts/₹L = 100%)</div>
              {topVfm ? (
                <button
                  type="button"
                  onClick={() => navigate({ view: 'variant', variantId: topVfm.variant.id })}
                  className="text-left group cursor-pointer w-full"
                >
                  <div className="font-mono tabular-nums text-2xl font-bold tracking-tight text-sky-400">
                    {topVfm.vfmIndex.toFixed(0)}%
                    <span className="text-sm font-normal text-slate-400">
                      {' '}
                      · {topVfm.vfmRatio.toFixed(2)}/₹L
                    </span>
                  </div>
                  <div className="text-xs text-slate-200 group-hover:underline truncate">
                    {topVfm.car.brand} {topVfm.variant.fullName} · ₹
                    {topVfm.variant.onRoadPriceLakhs.toFixed(2)}L
                  </div>
                </button>
              ) : (
                <div className="text-sm text-slate-400 pt-1">No matching variants</div>
              )}
            </div>

            <div className="space-y-1 sm:border-l sm:border-slate-800 sm:pl-5">
              <div className="text-xs text-slate-400">Top VFM Score (vs. Price)</div>
              {topVfmTrend ? (
                <button
                  type="button"
                  onClick={() => navigate({ view: 'variant', variantId: topVfmTrend.variant.id })}
                  className="text-left group cursor-pointer w-full"
                >
                  <div className="font-mono tabular-nums text-2xl font-bold tracking-tight text-amber-300">
                    {formatTrendDelta(topVfmTrend.vfmTrendScore)}
                    <span className="text-sm font-normal text-slate-400"> pts vs trend</span>
                  </div>
                  <div className="text-xs text-slate-200 group-hover:underline truncate">
                    {topVfmTrend.car.brand} {topVfmTrend.variant.fullName} · Exp{' '}
                    {topVfmTrend.expectedScore.toFixed(1)}
                  </div>
                </button>
              ) : (
                <div className="text-sm text-slate-400 pt-1">No matching variants</div>
              )}
            </div>
          </section>

          {/* Comparison View Switcher (4 Lenses) */}
          <nav
            role="tablist"
            aria-label="Dashboard comparison views"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden"
          >
            {(
              [
                {
                  id: 'variants' as ViewMode,
                  label: 'All Variants',
                  meta: `${filteredVariants.length} ${filteredVariants.length === 1 ? 'trim' : 'trims'}`,
                  description: 'Rank individual trims by score & value',
                  Icon: List,
                },
                {
                  id: 'cars' as ViewMode,
                  label: 'Car Models',
                  meta: `${filteredCars.length} ${filteredCars.length === 1 ? 'model' : 'models'}`,
                  description: 'One row per car with top trim & price range',
                  Icon: LayoutGrid,
                },
                {
                  id: 'core' as ViewMode,
                  label: 'Core Scores',
                  meta: `${coreProfileCount} ${coreProfileCount === 1 ? 'profile' : 'profiles'}`,
                  description: 'Specs, dimensions & mechanicals matrix',
                  Icon: Table2,
                },
                {
                  id: 'matrix' as ViewMode,
                  label: 'Price Matrix',
                  meta: `${matrixModelCount} in ${matrixSegment}`,
                  description: 'Trims mapped across ₹L budget tiers',
                  Icon: Grid3x3,
                },
              ]
            ).map(({ id, label, meta, description, Icon }) => {
              const active = viewMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectViewMode(id)}
                  className={`relative text-left px-4 py-3.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-slate-50 text-slate-900'
                      : 'bg-white text-slate-600 hover:bg-slate-50/70 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${active ? 'text-slate-900' : 'text-slate-400'}`}
                        aria-hidden="true"
                      />
                      {label}
                    </span>
                    <span
                      className={`font-mono tabular-nums text-[11px] whitespace-nowrap shrink-0 truncate max-w-[130px] ${
                        active ? 'text-slate-700 font-medium' : 'text-slate-400'
                      }`}
                    >
                      {meta}
                    </span>
                  </div>
                  <p className={`text-xs mt-1 leading-snug ${active ? 'text-slate-600' : 'text-slate-500'}`}>
                    {description}
                  </p>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-slate-900"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Controls & Filters Toolbar */}
          <section className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4 space-y-3">
            {/* Primary Row: Source Toggle + Search + Filters Popover */}
            <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-2.5">
              {/* Left: Source Toggle + Mobile Weights */}
              <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap shrink-0">

                <div
                  className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200 shrink-0"
                  role="group"
                  aria-label="Filter by data source"
                >
                  <button
                    type="button"
                    onClick={() => handleLocalSourceChange('verified')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      effectiveSourceFilter === 'verified'
                        ? 'bg-white text-emerald-800 shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    Verified{' '}
                    <span className="font-mono tabular-nums text-[11px] text-slate-400">
                      ({sourceCounts.verified})
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLocalSourceChange('auto')}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      effectiveSourceFilter === 'auto'
                        ? 'bg-white text-slate-900 shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Auto{' '}
                    <span className="font-mono tabular-nums text-[11px] text-slate-400">
                      ({sourceCounts.auto})
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLocalSourceChange('all')}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      effectiveSourceFilter === 'all'
                        ? 'bg-white text-slate-900 shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    All{' '}
                    <span className="font-mono tabular-nums text-[11px] text-slate-400">
                      ({sourceCounts.all})
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileWeightsOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Weights
                </button>
              </div>

              {/* Right: Search + Filters Popover Trigger */}
              <div className="flex items-center gap-2 flex-1 min-w-[200px] justify-end">
                <div className="relative flex-1 min-w-[140px] max-w-xs">
                  <Search
                    className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      viewMode === 'core'
                        ? 'Search car, profile, engine...'
                        : viewMode === 'matrix'
                          ? 'Filter matrix by brand, model, trim...'
                          : 'Search car, brand, variant...'
                    }
                    className="w-full pl-8 pr-7 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:border-slate-900"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {/* Filters Popover */}
                <div className="relative shrink-0" ref={filtersRef}>
                  <button
                    type="button"
                    onClick={() => setFiltersOpen((prev) => !prev)}
                    aria-expanded={filtersOpen}
                    aria-haspopup="dialog"
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      popupFilterCount > 0 || filtersOpen
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <ListFilter className="w-3.5 h-3.5 shrink-0" />
                    <span>Filters</span>
                    {popupFilterCount > 0 && (
                      <span className="font-mono tabular-nums text-[11px] leading-none bg-white/20 px-1.5 py-0.5 rounded">
                        {popupFilterCount}
                      </span>
                    )}
                  </button>

                  {filtersOpen && (
                    <div
                      role="dialog"
                      aria-label="Filter vehicles"
                      className="absolute right-0 top-full mt-2 w-[320px] sm:w-[376px] max-h-[80vh] overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-lg z-40 p-4 space-y-4"
                    >
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                        <span className="text-xs font-bold text-slate-900">Filter Vehicles</span>
                        <div className="flex items-center gap-2">
                          {popupFilterCount > 0 && (
                            <button
                              type="button"
                              onClick={clearPopupFilters}
                              className="text-[11px] font-medium text-slate-500 hover:text-slate-900 underline cursor-pointer"
                            >
                              Reset
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setFiltersOpen(false)}
                            aria-label="Close filters"
                            className="p-1 text-slate-400 hover:text-slate-800 rounded-md cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Price Bracket & Custom Range */}
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <label
                            htmlFor="filter-price-bracket"
                            className="block text-[11px] font-semibold text-slate-700"
                          >
                            Price Bracket (On-Road)
                          </label>
                          {hasPriceFilter && (
                            <span className="font-mono tabular-nums text-[10px] font-semibold text-slate-900">
                              {formatPriceFilterLabel(pricePreset, customMinPrice, customMaxPrice)}
                            </span>
                          )}
                        </div>
                        <select
                          id="filter-price-bracket"
                          value={pricePreset}
                          onChange={(e) => handleSelectPricePreset(e.target.value as PricePresetId)}
                          className="w-full px-2.5 py-2 text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-slate-900 cursor-pointer"
                        >
                          {PRICE_PRESETS.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.label}
                            </option>
                          ))}
                          {pricePreset === 'custom' && (
                            <option value="custom">
                              Custom ({formatPriceFilterLabel('custom', customMinPrice, customMaxPrice)})
                            </option>
                          )}
                        </select>

                        {/* Custom Range Selector (4L – 50L) */}
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 space-y-2">
                          <div className="flex items-center justify-between text-[10px] font-medium text-slate-500">
                            <span>Custom Range (₹4L – ₹50L)</span>
                            <span className="font-mono tabular-nums text-slate-700">
                              ₹{Math.min(sliderMinValue, sliderMaxValue)}L – ₹
                              {Math.max(sliderMinValue, sliderMaxValue)}L
                            </span>
                          </div>

                          {/* Dual Range Slider */}
                          <div className="relative h-5 flex items-center select-none">
                            <div className="absolute inset-x-0 h-1.5 bg-slate-200 rounded-full" />
                            <div
                              className="absolute h-1.5 bg-slate-900 rounded-full"
                              style={{
                                left: `${sliderLowPct}%`,
                                width: `${Math.max(0, sliderHighPct - sliderLowPct)}%`,
                              }}
                            />
                            <input
                              type="range"
                              aria-label="Minimum price slider in Lakhs"
                              min={PRICE_SLIDER_MIN}
                              max={PRICE_SLIDER_MAX}
                              step={0.5}
                              value={sliderMinValue}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                const clamped = Math.min(val, sliderMaxValue);
                                handleCustomPriceChange(
                                  clamped <= PRICE_SLIDER_MIN && sliderMaxValue >= PRICE_SLIDER_MAX
                                    ? ''
                                    : String(clamped),
                                  sliderMaxValue >= PRICE_SLIDER_MAX && customMaxPrice.trim() === ''
                                    ? ''
                                    : String(sliderMaxValue)
                                );
                              }}
                              className="absolute inset-x-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-slate-900 [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-slate-900 [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:cursor-pointer"
                            />
                            <input
                              type="range"
                              aria-label="Maximum price slider in Lakhs"
                              min={PRICE_SLIDER_MIN}
                              max={PRICE_SLIDER_MAX}
                              step={0.5}
                              value={sliderMaxValue}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                const clamped = Math.max(val, sliderMinValue);
                                handleCustomPriceChange(
                                  sliderMinValue <= PRICE_SLIDER_MIN && customMinPrice.trim() === ''
                                    ? ''
                                    : String(sliderMinValue),
                                  clamped >= PRICE_SLIDER_MAX && sliderMinValue <= PRICE_SLIDER_MIN
                                    ? ''
                                    : String(clamped)
                                );
                              }}
                              className="absolute inset-x-0 w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-slate-900 [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-slate-900 [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:cursor-pointer"
                            />
                          </div>

                          {/* Free-text numeric min/max inputs */}
                          <div className="grid grid-cols-2 gap-2">
                            <div className="relative">
                              <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 pointer-events-none">
                                Min ₹
                              </span>
                              <input
                                type="number"
                                inputMode="decimal"
                                min={PRICE_SLIDER_MIN}
                                max={PRICE_SLIDER_MAX}
                                step="0.5"
                                value={customMinPrice}
                                onChange={(e) => handleCustomPriceChange(e.target.value, customMaxPrice)}
                                placeholder="4"
                                className="w-full pl-11 pr-5 py-1 text-xs font-mono tabular-nums text-slate-800 bg-white border border-slate-200 rounded focus:outline-none focus:border-slate-900"
                              />
                              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 pointer-events-none">
                                L
                              </span>
                            </div>
                            <div className="relative">
                              <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 pointer-events-none">
                                Max ₹
                              </span>
                              <input
                                type="number"
                                inputMode="decimal"
                                min={PRICE_SLIDER_MIN}
                                max={PRICE_SLIDER_MAX}
                                step="0.5"
                                value={customMaxPrice}
                                onChange={(e) => handleCustomPriceChange(customMinPrice, e.target.value)}
                                placeholder="50"
                                className="w-full pl-11 pr-5 py-1 text-xs font-mono tabular-nums text-slate-800 bg-white border border-slate-200 rounded focus:outline-none focus:border-slate-900"
                              />
                              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 pointer-events-none">
                                L
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Powertrain (multi-select) */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-slate-700">
                            Powertrain
                          </span>
                          {powertrainFilters.length > 0 && (
                            <button
                              type="button"
                              onClick={() => setPowertrainFilters([])}
                              className="text-[11px] font-medium text-slate-500 hover:text-slate-900 underline cursor-pointer"
                            >
                              All ({powertrainFilters.length} selected)
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {POWERTRAIN_OPTIONS.map((pt) => {
                            const selected = powertrainFilters.includes(pt);
                            return (
                              <button
                                key={pt}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => togglePowertrain(pt)}
                                className={`py-1.5 px-2 text-[11px] font-medium rounded-md border transition-colors cursor-pointer text-center whitespace-nowrap ${
                                  selected
                                    ? 'bg-slate-900 text-white border-slate-900'
                                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                                }`}
                              >
                                {pt}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Gearbox / Transmission (multi-select) */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-slate-700">
                            Gearbox / Transmission
                          </span>
                          {transmissionFilters.length > 0 && (
                            <button
                              type="button"
                              onClick={() => setTransmissionFilters([])}
                              className="text-[11px] font-medium text-slate-500 hover:text-slate-900 underline cursor-pointer"
                            >
                              Clear ({transmissionFilters.length})
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-3 gap-1 p-0.5 bg-slate-100 rounded-lg border border-slate-200">
                          <button
                            type="button"
                            onClick={() => setTransmissionFilters([])}
                            className={`py-1.5 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                              transmissionFilters.length === 0
                                ? 'bg-white text-slate-900 font-semibold shadow-xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            All
                          </button>
                          <button
                            type="button"
                            title="Automatic gearboxes only (TC, CVT, DCT, AMT) — excludes EV & Hybrid"
                            onClick={() =>
                              setTransmissionFilters(
                                matchesTransmissionSet(transmissionFilters, AUTO_TRANSMISSIONS)
                                  ? []
                                  : [...AUTO_TRANSMISSIONS]
                              )
                            }
                            className={`py-1.5 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                              matchesTransmissionSet(transmissionFilters, AUTO_TRANSMISSIONS)
                                ? 'bg-white text-slate-900 font-semibold shadow-xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Auto
                          </button>
                          <button
                            type="button"
                            title="Manual gearboxes (MT, iMT)"
                            onClick={() =>
                              setTransmissionFilters(
                                matchesTransmissionSet(transmissionFilters, MANUAL_TRANSMISSIONS)
                                  ? []
                                  : [...MANUAL_TRANSMISSIONS]
                              )
                            }
                            className={`py-1.5 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                              matchesTransmissionSet(transmissionFilters, MANUAL_TRANSMISSIONS)
                                ? 'bg-white text-slate-900 font-semibold shadow-xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Manual
                          </button>
                        </div>
                        <div className="grid grid-cols-4 gap-1.5">
                          {SPECIFIC_TRANSMISSIONS.map((tx) => {
                            const selected = transmissionFilters.includes(tx);
                            return (
                              <button
                                key={tx}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => toggleTransmission(tx)}
                                className={`py-1.5 text-[11px] font-mono font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                                  selected
                                    ? 'bg-slate-900 text-white border-slate-900'
                                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                                }`}
                              >
                                {transmissionDisplayLabel(tx)}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Minimum Scores & VFM Score */}
                      <div className="space-y-3 pt-3 border-t border-slate-100">
                        <div className="text-[11px] font-semibold text-slate-700">
                          Minimum Scores &amp; VFM Score
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          <div className="space-y-1">
                            <label
                              htmlFor="filter-min-total"
                              className="block text-[11px] text-slate-500"
                            >
                              Total Score (/100)
                            </label>
                            <div className="relative">
                              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] font-mono text-slate-400 pointer-events-none">
                                ≥
                              </span>
                              <input
                                id="filter-min-total"
                                type="number"
                                min={0}
                                max={100}
                                step={1}
                                value={minTotal}
                                onChange={(e) => setMinTotal(e.target.value)}
                                placeholder="Any"
                                className="w-full pl-6 pr-2 py-1.5 text-xs font-mono tabular-nums text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-slate-900"
                              />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label
                              htmlFor="filter-min-core"
                              className="block text-[11px] text-slate-500"
                            >
                              Core Mechanicals %
                            </label>
                            <div className="relative">
                              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] font-mono text-slate-400 pointer-events-none">
                                ≥
                              </span>
                              <input
                                id="filter-min-core"
                                type="number"
                                min={0}
                                max={100}
                                step={1}
                                value={minCore}
                                onChange={(e) => setMinCore(e.target.value)}
                                placeholder="Any"
                                className="w-full pl-6 pr-6 py-1.5 text-xs font-mono tabular-nums text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-slate-900"
                              />
                              <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-mono text-slate-400 pointer-events-none">
                                %
                              </span>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label
                              htmlFor="filter-min-must"
                              className="block text-[11px] text-slate-500"
                            >
                              Must Have Features %
                            </label>
                            <div className="relative">
                              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] font-mono text-slate-400 pointer-events-none">
                                ≥
                              </span>
                              <input
                                id="filter-min-must"
                                type="number"
                                min={0}
                                max={100}
                                step={1}
                                value={minMustHave}
                                onChange={(e) => setMinMustHave(e.target.value)}
                                placeholder="Any"
                                className="w-full pl-6 pr-6 py-1.5 text-xs font-mono tabular-nums text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-slate-900"
                              />
                              <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-mono text-slate-400 pointer-events-none">
                                %
                              </span>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label
                              htmlFor="filter-min-feel"
                              className="block text-[11px] text-slate-500"
                            >
                              Feel Good Features %
                            </label>
                            <div className="relative">
                              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] font-mono text-slate-400 pointer-events-none">
                                ≥
                              </span>
                              <input
                                id="filter-min-feel"
                                type="number"
                                min={0}
                                max={100}
                                step={1}
                                value={minFeelGood}
                                onChange={(e) => setMinFeelGood(e.target.value)}
                                placeholder="Any"
                                className="w-full pl-6 pr-6 py-1.5 text-xs font-mono tabular-nums text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-slate-900"
                              />
                              <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-mono text-slate-400 pointer-events-none">
                                %
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="filter-min-vfm-trend"
                            className="block text-[11px] text-slate-500"
                          >
                            VFM Score (pts vs. price trendline)
                          </label>
                          <div className="flex items-center gap-2">
                            <div className="relative flex-1">
                              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] font-mono text-slate-400 pointer-events-none">
                                ≥
                              </span>
                              <input
                                id="filter-min-vfm-trend"
                                type="number"
                                step={0.5}
                                value={minVfmTrend}
                                onChange={(e) => setMinVfmTrend(e.target.value)}
                                placeholder="Any"
                                className="w-full pl-6 pr-2 py-1.5 text-xs font-mono tabular-nums text-slate-800 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-slate-900"
                              />
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              {[
                                { value: '0', label: '≥ 0' },
                                { value: '2', label: '≥ +2' },
                                { value: '4', label: '≥ +4' },
                              ].map((preset) => (
                                <button
                                  key={preset.value}
                                  type="button"
                                  onClick={() =>
                                    setMinVfmTrend(
                                      minVfmTrend === preset.value ? '' : preset.value
                                    )
                                  }
                                  className={`px-2 py-1.5 text-[11px] font-mono tabular-nums font-medium rounded-md border transition-colors cursor-pointer ${
                                    minVfmTrend === preset.value
                                      ? 'bg-slate-900 text-white border-slate-900'
                                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                                  }`}
                                >
                                  {preset.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
                        <span className="text-[11px] text-slate-500 font-mono tabular-nums">
                          {viewMode === 'variants'
                            ? `${filteredVariants.length} variants match`
                            : viewMode === 'cars'
                              ? `${filteredCars.length} models match`
                              : viewMode === 'core'
                                ? `${coreProfileCount} core profiles match`
                                : `${matrixVariants.length} trims match`}
                        </span>
                        <button
                          type="button"
                          onClick={() => setFiltersOpen(false)}
                          className="px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Segment Bar & Active Filter Indicators (segment tabs live inside PriceBracketMatrix in matrix mode) */}
            {(viewMode !== 'matrix' || popupFilterCount > 0 || hasActiveFilters) && (
            <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-slate-100 flex-wrap">
              {viewMode !== 'matrix' && (
              <div className="flex items-center gap-1 flex-wrap">
                {SEGMENTS.map((seg) => (
                  <button
                    key={seg}
                    type="button"
                    onClick={() => setSegmentFilter(seg)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      segmentFilter === seg
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {seg}
                  </button>
                ))}
              </div>
              )}

              {(popupFilterCount > 0 || hasActiveFilters) && (
                <div className="flex items-center gap-2 flex-wrap text-[11px]">
                  {hasPriceFilter && (
                    <button
                      type="button"
                      onClick={() => handleSelectPricePreset('All')}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200 hover:bg-slate-200 cursor-pointer"
                    >
                      <span>{formatPriceFilterLabel(pricePreset, customMinPrice, customMaxPrice)}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {powertrainFilters.map((pt) => (
                    <button
                      key={pt}
                      type="button"
                      onClick={() => togglePowertrain(pt)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200 hover:bg-slate-200 cursor-pointer"
                    >
                      <span>{pt}</span>
                      <X className="w-3 h-3" />
                    </button>
                  ))}
                  {excludeDryDct && (
                    <button
                      type="button"
                      onClick={() => setExcludeDryDct(false)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 text-amber-800 rounded border border-amber-200 hover:bg-amber-100 cursor-pointer"
                    >
                      <span>Excl. dry DCT</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {exclude7Seaters && segmentFilter !== '7-Seater' && (
                    <button
                      type="button"
                      onClick={() => setExclude7Seaters(false)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200 hover:bg-slate-200 cursor-pointer"
                    >
                      <span>Excl. 7-Seater</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {excludeLowReliability && (
                    <button
                      type="button"
                      onClick={() => setExcludeLowReliability(false)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-800 rounded border border-emerald-200 hover:bg-emerald-100 cursor-pointer"
                    >
                      <span>Min Rel. 7.0</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {transmissionFilters.length > 0 &&
                    (matchesTransmissionSet(transmissionFilters, AUTO_TRANSMISSIONS) ? (
                      <button
                        type="button"
                        onClick={() => setTransmissionFilters([])}
                        className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200 hover:bg-slate-200 cursor-pointer"
                      >
                        <span>Auto</span>
                        <X className="w-3 h-3" />
                      </button>
                    ) : matchesTransmissionSet(transmissionFilters, MANUAL_TRANSMISSIONS) ? (
                      <button
                        type="button"
                        onClick={() => setTransmissionFilters([])}
                        className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200 hover:bg-slate-200 cursor-pointer"
                      >
                        <span>Manual / iMT</span>
                        <X className="w-3 h-3" />
                      </button>
                    ) : (
                      transmissionFilters.map((tx) => (
                        <button
                          key={tx}
                          type="button"
                          onClick={() => toggleTransmission(tx)}
                          className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200 hover:bg-slate-200 cursor-pointer"
                        >
                          <span>{transmissionDisplayLabel(tx)}</span>
                          <X className="w-3 h-3" />
                        </button>
                      ))
                    ))}
                  {minTotalVal !== null && (
                    <button
                      type="button"
                      onClick={() => setMinTotal('')}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200 hover:bg-slate-200 cursor-pointer font-mono tabular-nums"
                    >
                      <span>Total ≥ {minTotalVal}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {minCoreVal !== null && (
                    <button
                      type="button"
                      onClick={() => setMinCore('')}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200 hover:bg-slate-200 cursor-pointer font-mono tabular-nums"
                    >
                      <span>Core ≥ {minCoreVal}%</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {minMustHaveVal !== null && (
                    <button
                      type="button"
                      onClick={() => setMinMustHave('')}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200 hover:bg-slate-200 cursor-pointer font-mono tabular-nums"
                    >
                      <span>Must ≥ {minMustHaveVal}%</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {minFeelGoodVal !== null && (
                    <button
                      type="button"
                      onClick={() => setMinFeelGood('')}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200 hover:bg-slate-200 cursor-pointer font-mono tabular-nums"
                    >
                      <span>Feel ≥ {minFeelGoodVal}%</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {minVfmTrendVal !== null && (
                    <button
                      type="button"
                      onClick={() => setMinVfmTrend('')}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200 hover:bg-slate-200 cursor-pointer font-mono tabular-nums"
                    >
                      <span>VFM Score ≥ {formatMinTrend(minVfmTrendVal)}</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 underline cursor-pointer ml-1"
                    >
                      Clear filters
                    </button>
                  )}
                </div>
              )}
            </div>
            )}
          </section>

          {/* Main Ranking / Comparison Table */}
          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            {viewMode === 'core' ? (
              filteredVariants.length === 0 ? (
                <div className="p-12 text-center space-y-3">
                  <p className="text-sm font-medium text-slate-700">
                    No core profiles match your current filters.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <CoreScoresMatrix
                  variants={filteredVariants}
                  weights={weights}
                  onNavigateCar={(carId) => navigate({ view: 'car', carId })}
                  onNavigateVariant={(variantId) => navigate({ view: 'variant', variantId })}
                />
              )
            ) : viewMode === 'matrix' ? (
              <PriceBracketMatrix
                variants={matrixVariants}
                activeSegment={matrixSegment}
                onSelectSegment={(seg) => {
                  setMatrixSegment(seg);
                  setSegmentFilter(seg);
                }}
                onNavigateCar={(carId) => navigate({ view: 'car', carId })}
                onNavigateVariant={(variantId) => navigate({ view: 'variant', variantId })}
              />
            ) : viewMode === 'variants' ? (
              filteredVariants.length === 0 ? (
                <div className="p-12 text-center space-y-3">
                  <p className="text-sm font-medium text-slate-700">
                    No variants match your current segment, price, or powertrain filters.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-600">
                        <th className="py-2.5 pl-4 pr-2 w-10 text-right">#</th>
                        <th className="py-2.5 px-3 min-w-[230px]">Vehicle &amp; Variant</th>
                        <th className="py-2.5 px-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleSort('price')}
                            className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                          >
                            On-Road {renderSortIcon('price')}
                          </button>
                        </th>
                        <th className="py-2.5 px-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleSort('core')}
                            className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                          >
                            Core ({weights.pillars.core}%) {renderSortIcon('core')}
                          </button>
                        </th>
                        <th className="py-2.5 px-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleSort('mustHave')}
                            className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                          >
                            Must Have ({weights.pillars.mustHave}%) {renderSortIcon('mustHave')}
                          </button>
                        </th>
                        <th className="py-2.5 px-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleSort('feelGood')}
                            className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                          >
                            Feel Good ({weights.pillars.feelGood}%) {renderSortIcon('feelGood')}
                          </button>
                        </th>
                        <th className="py-2.5 px-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleSort('total')}
                            className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                          >
                            Total /100 {renderSortIcon('total')}
                          </button>
                        </th>
                        <th className="py-2.5 pl-3 pr-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleSort('vfmTrend')}
                            className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                            title="Actual score minus expected trendline score at this price (active weights)"
                          >
                            VFM Score {renderSortIcon('vfmTrend')}
                          </button>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredVariants.map((sv, idx) => (
                        <tr
                          key={sv.variant.id}
                          onClick={() => navigate({ view: 'variant', variantId: sv.variant.id })}
                          className="hover:bg-slate-50/90 transition-colors cursor-pointer group"
                        >
                          <td className="py-2.5 pl-4 pr-2 text-right font-mono tabular-nums text-xs text-slate-400">
                            {idx + 1}
                          </td>
                          <td className="relative py-2.5 px-3">
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    navigate({ view: 'car', carId: sv.car.id });
                                  }}
                                  className="font-semibold text-slate-900 hover:underline cursor-pointer whitespace-nowrap"
                                >
                                  {sv.car.brand} {sv.car.name}
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    navigate({ view: 'variant', variantId: sv.variant.id });
                                  }}
                                  title={`Open ${sv.car.brand} ${sv.variant.fullName}`}
                                  className="text-slate-700 font-medium hover:text-slate-900 hover:underline underline-offset-2 cursor-pointer text-left"
                                >
                                  {sv.variant.variantName}
                                </button>
                                {sv.isVerified ? (
                                  <span
                                    className="inline-flex items-center gap-0.5 text-[11px] font-medium text-emerald-700 whitespace-nowrap"
                                    title="Verified variant scores"
                                  >
                                    <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
                                    Verified
                                  </span>
                                ) : (
                                  <span
                                    className="text-[11px] font-normal text-slate-400 whitespace-nowrap"
                                    title="Auto-generated rubric estimate"
                                  >
                                    Auto
                                  </span>
                                )}
                                {compareIds.includes(sv.variant.id) && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleCompare(sv.variant.id);
                                    }}
                                    aria-label={`Remove ${sv.variant.fullName} from comparison`}
                                    className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-medium rounded border bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100 transition-colors cursor-pointer whitespace-nowrap"
                                  >
                                    <Check className="w-3 h-3" aria-hidden="true" />
                                    Comparing
                                  </button>
                                )}
                                {!compareIds.includes(sv.variant.id) && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleCompare(sv.variant.id);
                                    }}
                                    aria-label={`Add ${sv.variant.fullName} to comparison`}
                                    className="sm:hidden inline-flex items-center gap-1 px-1.5 py-0.5 text-[11px] font-medium rounded border bg-white border-slate-200 text-slate-500 cursor-pointer whitespace-nowrap"
                                  >
                                    <GitCompare className="w-3 h-3" aria-hidden="true" />
                                    Compare
                                  </button>
                                )}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-x-1.5 gap-y-0.5 flex-wrap">
                                <span>{sv.car.primarySegment}</span>
                                <span aria-hidden="true">·</span>
                                <span>{sv.variant.powertrain}</span>
                                <span aria-hidden="true">·</span>
                                <span>{sv.variant.transmission}</span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums whitespace-nowrap">
                                  {sv.variant.powerBhp} bhp
                                </span>
                                {sv.variant.batteryKwh && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-mono tabular-nums whitespace-nowrap">
                                      {sv.variant.batteryKwh} kWh
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                            {!compareIds.includes(sv.variant.id) && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleCompare(sv.variant.id);
                                }}
                                aria-label={`Add ${sv.variant.fullName} to comparison`}
                                className="hidden sm:group-hover:inline-flex focus-visible:inline-flex absolute right-2 top-1/2 -translate-y-1/2 items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md border bg-white border-slate-300 text-slate-700 shadow-sm hover:border-slate-900 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap z-10"
                              >
                                <GitCompare className="w-3 h-3" aria-hidden="true" />
                                Compare
                              </button>
                            )}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono tabular-nums text-xs font-medium text-slate-800 whitespace-nowrap">
                            ₹{sv.variant.onRoadPriceLakhs.toFixed(2)}L
                            <div className="text-[11px] text-slate-400 font-sans">
                              {sv.variant.priceBracket}
                            </div>
                          </td>
                          <td className="py-2.5 px-3 text-right whitespace-nowrap">
                            <div className="font-mono tabular-nums text-xs font-semibold text-slate-800">
                              {sv.corePct.toFixed(1)}%
                            </div>
                            <div className="font-mono tabular-nums text-[11px] text-slate-400">
                              {(sv.corePct * wCore).toFixed(1)} pts
                            </div>
                          </td>
                          <td className="py-2.5 px-3 text-right whitespace-nowrap">
                            <div className="font-mono tabular-nums text-xs font-semibold text-slate-700">
                              {sv.mustHavePct.toFixed(1)}%
                            </div>
                            <div className="font-mono tabular-nums text-[11px] text-slate-400">
                              {(sv.mustHavePct * wMust).toFixed(1)} pts
                            </div>
                          </td>
                          <td className="py-2.5 px-3 text-right whitespace-nowrap">
                            <div className="font-mono tabular-nums text-xs text-slate-600">
                              {sv.feelGoodPct.toFixed(1)}%
                            </div>
                            <div className="font-mono tabular-nums text-[11px] text-slate-400">
                              {(sv.feelGoodPct * wFeel).toFixed(1)} pts
                            </div>
                          </td>
                          <td className="py-2.5 px-3 text-right">
                            <span
                              className={`font-mono tabular-nums text-sm font-bold ${scoreTextClass(
                                sv.totalScore
                              )}`}
                            >
                              {sv.totalScore.toFixed(1)}
                            </span>
                          </td>
                          <td className="py-2.5 pl-3 pr-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-2 justify-end">
                              <div>
                                <div
                                  className={`font-mono tabular-nums text-xs font-bold ${trendTextClass(
                                    sv.vfmTrendScore
                                  )}`}
                                >
                                  {formatTrendDelta(sv.vfmTrendScore)}
                                </div>
                                <div className="font-mono tabular-nums text-[11px] text-slate-400">
                                  Exp {sv.expectedScore.toFixed(1)}
                                </div>
                              </div>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-600 transition-colors" />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            ) : filteredCars.length === 0 ? (
              <div className="p-12 text-center space-y-3">
                <p className="text-sm font-medium text-slate-700">
                  No car models match your active filters.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-600">
                      <th className="py-2.5 pl-4 pr-2 w-10 text-right">#</th>
                      <th className="py-2.5 px-3 min-w-[230px]">Car Model &amp; Best Trim</th>
                      <th className="py-2.5 px-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleSort('price')}
                          className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                        >
                          Price Range {renderSortIcon('price')}
                        </button>
                      </th>
                      <th className="py-2.5 px-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleSort('core')}
                          className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                        >
                          Top Core % {renderSortIcon('core')}
                        </button>
                      </th>
                      <th className="py-2.5 px-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleSort('mustHave')}
                          className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                        >
                          Top Must Have % {renderSortIcon('mustHave')}
                        </button>
                      </th>
                      <th className="py-2.5 px-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleSort('feelGood')}
                          className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                        >
                          Top Feel Good % {renderSortIcon('feelGood')}
                        </button>
                      </th>
                      <th className="py-2.5 px-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleSort('total')}
                          className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                        >
                          Top Score {renderSortIcon('total')}
                        </button>
                      </th>
                      <th className="py-2.5 pl-3 pr-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleSort('vfmTrend')}
                          className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                          title="Best score delta vs. active price trendline"
                        >
                          Best VFM Score {renderSortIcon('vfmTrend')}
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredCars.map((cs, idx) => (
                      <tr
                        key={cs.car.id}
                        onClick={() => navigate({ view: 'car', carId: cs.car.id })}
                        className="hover:bg-slate-50/90 transition-colors cursor-pointer group"
                      >
                        <td className="py-2.5 pl-4 pr-2 text-right font-mono tabular-nums text-xs text-slate-400">
                          {idx + 1}
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="font-semibold text-slate-900 flex items-center gap-1.5 flex-wrap">
                            <span>
                              {cs.car.brand} {cs.car.name}
                            </span>
                            {cs.hasVerified ? (
                              <span
                                className="inline-flex items-center gap-0.5 text-[11px] font-medium text-emerald-700"
                                title="Contains verified trims"
                              >
                                <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
                                Verified ({cs.verifiedVariantCount}/{cs.variantCount})
                              </span>
                            ) : (
                              <span
                                className="text-[11px] font-normal text-slate-400"
                                title="Auto-generated rubric estimates"
                              >
                                Auto
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5 flex-wrap">
                            <span>{cs.car.primarySegment}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {cs.variantCount} {cs.variantCount === 1 ? 'variant' : 'variants'}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              Top trim:{' '}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate({
                                    view: 'variant',
                                    variantId: cs.topVariant.variant.id,
                                  });
                                }}
                                className="text-slate-700 font-medium hover:underline cursor-pointer"
                              >
                                {cs.topVariant.variant.variantName}
                              </button>
                            </span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums text-xs font-medium text-slate-800 whitespace-nowrap">
                          {cs.minPriceLakhs === cs.maxPriceLakhs
                            ? `₹${cs.minPriceLakhs.toFixed(2)}L`
                            : `₹${cs.minPriceLakhs.toFixed(1)}–${cs.maxPriceLakhs.toFixed(1)}L`}
                        </td>
                        <td className="py-2.5 px-3 text-right whitespace-nowrap">
                          <div className="font-mono tabular-nums text-xs font-semibold text-slate-800">
                            {cs.topVariant.corePct.toFixed(1)}%
                          </div>
                          <div className="font-mono tabular-nums text-[11px] text-slate-400">
                            {(cs.topVariant.corePct * wCore).toFixed(1)} pts
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-right whitespace-nowrap">
                          <div className="font-mono tabular-nums text-xs font-semibold text-slate-700">
                            {cs.topVariant.mustHavePct.toFixed(1)}%
                          </div>
                          <div className="font-mono tabular-nums text-[11px] text-slate-400">
                            {(cs.topVariant.mustHavePct * wMust).toFixed(1)} pts
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-right whitespace-nowrap">
                          <div className="font-mono tabular-nums text-xs text-slate-600">
                            {cs.topVariant.feelGoodPct.toFixed(1)}%
                          </div>
                          <div className="font-mono tabular-nums text-[11px] text-slate-400">
                            {(cs.topVariant.feelGoodPct * wFeel).toFixed(1)} pts
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <span
                            className={`font-mono tabular-nums text-sm font-bold ${scoreTextClass(
                              cs.topVariant.totalScore
                            )}`}
                          >
                            {cs.topVariant.totalScore.toFixed(1)}
                          </span>
                        </td>
                        <td className="py-2.5 pl-3 pr-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-2 justify-end">
                            <div>
                              <div
                                className={`font-mono tabular-nums text-xs font-bold ${trendTextClass(
                                  cs.bestVfmTrendVariant.vfmTrendScore
                                )}`}
                              >
                                {formatTrendDelta(cs.bestVfmTrendVariant.vfmTrendScore)}
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate({
                                    view: 'variant',
                                    variantId: cs.bestVfmTrendVariant.variant.id,
                                  });
                                }}
                                title={`Open ${cs.car.brand} ${cs.bestVfmTrendVariant.variant.fullName}`}
                                className="text-[11px] text-slate-500 hover:text-slate-900 hover:underline underline-offset-2 cursor-pointer"
                              >
                                {cs.bestVfmTrendVariant.variant.variantName}
                              </button>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-600 transition-colors" />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
};
