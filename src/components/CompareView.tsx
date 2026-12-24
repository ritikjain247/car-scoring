import React, { useEffect, useMemo, useState } from 'react';
import {
  BadgeCheck,
  ChevronDown,
  ChevronRight,
  GitCompare,
  Plus,
  Search,
  Share2,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { MAX_COMPARE_SLOTS, useScoring } from '../context/ScoringContext';
import { CORE_META, FEEL_GOOD_META, MUST_HAVE_META } from '../engine/scoring';
import { matchesSearchQuery } from '../engine/search';
import { ScoredVariant } from '../types/car';

type PriceRangeFilter =
  | 'all'
  | 'under_8'
  | '8_10'
  | '10_12'
  | '12_15'
  | '15_20'
  | '20_25'
  | '25_plus';
type StatusFilter = 'all' | 'verified' | 'auto';

function matchesPriceRange(priceLakhs: number, range: PriceRangeFilter): boolean {
  if (range === 'all') return true;
  if (range === 'under_8') return priceLakhs < 8;
  if (range === '8_10') return priceLakhs >= 8 && priceLakhs < 10;
  if (range === '10_12') return priceLakhs >= 10 && priceLakhs < 12;
  if (range === '12_15') return priceLakhs >= 12 && priceLakhs < 15;
  if (range === '15_20') return priceLakhs >= 15 && priceLakhs < 20;
  if (range === '20_25') return priceLakhs >= 20 && priceLakhs < 25;
  return priceLakhs >= 25;
}

interface CompareViewProps {
  initialIds?: string[];
}

interface CompareRow {
  id: string;
  label: string;
  subLabel?: string;
  values: (string | number)[];
  displayValues: string[];
  secondaryValues?: (string | undefined)[];
  /** 'high' = highest numeric value wins, 'low' = lowest numeric value wins, 'none' = text only */
  winnerMode: 'high' | 'low' | 'none';
}

function areValuesDifferent(values: (string | number)[]): boolean {
  if (values.length <= 1) return false;
  const first = String(values[0]).toLowerCase();
  return values.some((v) => String(v).toLowerCase() !== first);
}

function getWinnerIndices(values: (string | number)[], mode: 'high' | 'low' | 'none'): Set<number> {
  const winners = new Set<number>();
  if (mode === 'none' || values.length < 2) return winners;
  const nums = values.map((v) => (typeof v === 'number' && Number.isFinite(v) ? v : null));
  const validNums = nums.filter((n): n is number => n !== null);
  if (validNums.length < 2) return winners;
  const best = mode === 'high' ? Math.max(...validNums) : Math.min(...validNums);
  const allEqual = validNums.every((n) => Math.abs(n - best) < 1e-6);
  if (allEqual) return winners;
  nums.forEach((n, idx) => {
    if (n !== null && Math.abs(n - best) < 1e-6) winners.add(idx);
  });
  return winners;
}

function formatSafetyRating(raw: string): { label: string; scores?: string } {
  const trimmed = (raw || '').trim();
  if (!trimmed) return { label: 'Untested' };
  const scoreMatch = trimmed.match(/^(.*?)\s*\(\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*\)\s*$/);
  if (!scoreMatch) {
    return { label: trimmed };
  }
  const label = scoreMatch[1].trim() || 'Untested';
  const adult = scoreMatch[2];
  const child = scoreMatch[3];
  return {
    label,
    scores: `Adult: ${adult} · Child: ${child}`,
  };
}

function formatMaxPoints(maxPts: number): string {
  return Number.isInteger(maxPts) ? String(maxPts) : maxPts.toFixed(1).replace(/\.0$/, '');
}

export const CompareView: React.FC<CompareViewProps> = ({ initialIds }) => {
  const {
    scoredVariants,
    scoredVariantsById,
    compareIds,
    setCompareIds,
    clearCompare,
    weights,
    navigate,
    showToast,
    verifiedOnly,
  } = useScoring();

  const [differencesOnly, setDifferencesOnly] = useState(false);
  const [pickerOpenSlot, setPickerOpenSlot] = useState<number | null>(null);
  const [pickerQuery, setPickerQuery] = useState('');
  const [pickerSegment, setPickerSegment] = useState<string>('all');
  const [pickerPowertrain, setPickerPowertrain] = useState<string>('all');
  const [pickerTransmission, setPickerTransmission] = useState<string>('all');
  const [pickerPriceRange, setPickerPriceRange] = useState<PriceRangeFilter>('all');
  const [pickerStatus, setPickerStatus] = useState<StatusFilter>('all');
  const [showPickerFilters, setShowPickerFilters] = useState(true);
  const [openGroups, setOpenGroups] = useState({
    specs: true,
    pillars: true,
    core: true,
    mustHave: true,
    feelGood: true,
  });

  const resetPickerState = () => {
    setPickerQuery('');
    setPickerSegment('all');
    setPickerPowertrain('all');
    setPickerTransmission('all');
    setPickerPriceRange('all');
    setPickerStatus('all');
  };

  const openPickerForSlot = (slotIdx: number) => {
    resetPickerState();
    setPickerOpenSlot(slotIdx);
  };

  useEffect(() => {
    if (pickerOpenSlot === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPickerOpenSlot(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pickerOpenSlot]);

  // Hydrate compareIds from URL hash query param when present
  useEffect(() => {
    if (initialIds && initialIds.length > 0) {
      const valid = initialIds.filter((id) => Boolean(scoredVariantsById[id])).slice(0, MAX_COMPARE_SLOTS);
      if (valid.length > 0 && valid.join(',') !== compareIds.join(',')) {
        setCompareIds(valid);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialIds?.join(',')]);

  const selectedVariants = useMemo(
    () =>
      compareIds
        .map((id) => scoredVariantsById[id])
        .filter((sv): sv is ScoredVariant => Boolean(sv)),
    [compareIds, scoredVariantsById]
  );

  const pillarSum = weights.pillars.core + weights.pillars.mustHave + weights.pillars.feelGood;
  const wCore = pillarSum > 0 ? weights.pillars.core / pillarSum : 0.7;
  const wMust = pillarSum > 0 ? weights.pillars.mustHave / pillarSum : 0.2;
  const wFeel = pillarSum > 0 ? weights.pillars.feelGood / pillarSum : 0.1;

  const pickerFilterOptions = useMemo(() => {
    const segments = new Set<string>();
    const powertrains = new Set<string>();
    const transmissions = new Set<string>();
    scoredVariants.forEach((sv) => {
      segments.add(sv.car.primarySegment);
      sv.car.segments.forEach((seg) => segments.add(seg));
      powertrains.add(sv.variant.powertrain);
      transmissions.add(sv.variant.transmission);
    });
    return {
      segments: Array.from(segments).sort(),
      powertrains: Array.from(powertrains).sort(),
      transmissions: Array.from(transmissions).sort(),
    };
  }, [scoredVariants]);

  const activePickerFilterCount = useMemo(() => {
    let count = 0;
    if (pickerSegment !== 'all') count += 1;
    if (pickerPowertrain !== 'all') count += 1;
    if (pickerTransmission !== 'all') count += 1;
    if (pickerPriceRange !== 'all') count += 1;
    if (pickerStatus !== 'all') count += 1;
    return count;
  }, [pickerSegment, pickerPowertrain, pickerTransmission, pickerPriceRange, pickerStatus]);

  const pickerFilteredVariants = useMemo(() => {
    const list = scoredVariants.filter((sv) => {
      if (verifiedOnly && !sv.isVerified) return false;
      if (pickerStatus === 'verified' && !sv.isVerified) return false;
      if (pickerStatus === 'auto' && sv.isVerified) return false;
      if (
        pickerSegment !== 'all' &&
        sv.car.primarySegment !== pickerSegment &&
        !sv.car.segments.includes(pickerSegment as ScoredVariant['car']['primarySegment'])
      ) {
        return false;
      }
      if (pickerPowertrain !== 'all' && sv.variant.powertrain !== pickerPowertrain) return false;
      if (pickerTransmission !== 'all' && sv.variant.transmission !== pickerTransmission) return false;
      if (!matchesPriceRange(sv.variant.onRoadPriceLakhs, pickerPriceRange)) return false;
      return matchesSearchQuery(
        pickerQuery,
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
      if (a.isVerified !== b.isVerified) return a.isVerified ? -1 : 1;
      return b.totalScore - a.totalScore;
    });
  }, [
    scoredVariants,
    pickerQuery,
    pickerSegment,
    pickerPowertrain,
    pickerTransmission,
    pickerPriceRange,
    pickerStatus,
    verifiedOnly,
  ]);

  const pickerRelatedContext = useMemo(() => {
    if (pickerOpenSlot === null) return { label: '', items: [] as ScoredVariant[] };

    const swapTarget =
      pickerOpenSlot < compareIds.length ? scoredVariantsById[compareIds[pickerOpenSlot]] : undefined;
    const anchors = swapTarget ? [swapTarget] : selectedVariants;
    if (anchors.length === 0) return { label: '', items: [] as ScoredVariant[] };

    const primarySegments = new Set(anchors.map((a) => a.car.primarySegment));
    const allSegments = new Set<string>();
    anchors.forEach((a) => {
      allSegments.add(a.car.primarySegment);
      a.car.segments.forEach((seg) => allSegments.add(seg));
    });
    const avgPrice =
      anchors.reduce((sum, a) => sum + a.variant.onRoadPriceLakhs, 0) / anchors.length;
    const avgScore = anchors.reduce((sum, a) => sum + a.totalScore, 0) / anchors.length;
    const selectedSet = new Set(compareIds);

    const ranked = pickerFilteredVariants
      .filter((sv) => !selectedSet.has(sv.variant.id))
      .map((sv) => {
        const segmentPenalty = primarySegments.has(sv.car.primarySegment)
          ? 0
          : allSegments.has(sv.car.primarySegment) ||
              sv.car.segments.some((seg) => allSegments.has(seg))
            ? 0.35
            : 1.4;
        const priceDiff = Math.abs(sv.variant.onRoadPriceLakhs - avgPrice);
        const scoreDiff = Math.abs(sv.totalScore - avgScore);
        // Weighted distance combining segment match, on-road price (₹4L scale), and total points (10 pt scale)
        const distance = segmentPenalty * 2.0 + (priceDiff / 4.0) * 1.15 + (scoreDiff / 10.0) * 1.0;
        return { sv, distance, priceDiff };
      })
      .sort((a, b) => {
        if (Math.abs(a.distance - b.distance) > 1e-6) return a.distance - b.distance;
        if (a.sv.isVerified !== b.sv.isVerified) return a.sv.isVerified ? -1 : 1;
        return a.priceDiff - b.priceDiff;
      });

    // Prefer distinct car models first so users see 5 varied rivals, then fill if needed
    const picked: ScoredVariant[] = [];
    const seenCars = new Set<string>();
    const pickedIds = new Set<string>();
    const anchorCarIds = swapTarget ? new Set([swapTarget.car.id]) : new Set<string>();

    // First pass: distinct rival models (excluding the swapped car itself)
    for (const entry of ranked) {
      if (picked.length >= 5) break;
      if (anchorCarIds.has(entry.sv.car.id)) continue;
      if (seenCars.has(entry.sv.car.id)) continue;
      seenCars.add(entry.sv.car.id);
      picked.push(entry.sv);
      pickedIds.add(entry.sv.variant.id);
    }

    // Second pass: allow remaining closest variants if fewer than 5 distinct rivals exist
    if (picked.length < 5) {
      for (const entry of ranked) {
        if (picked.length >= 5) break;
        if (pickedIds.has(entry.sv.variant.id)) continue;
        picked.push(entry.sv);
        pickedIds.add(entry.sv.variant.id);
      }
    }

    const label = swapTarget
      ? `Similar to ${swapTarget.car.name} ${swapTarget.variant.variantName}`
      : `Based on ${Array.from(primarySegments).slice(0, 2).join(', ')} · ~₹${avgPrice.toFixed(1)}L · ~${avgScore.toFixed(1)} pts`;

    return { label, items: picked };
  }, [pickerOpenSlot, compareIds, scoredVariantsById, selectedVariants, pickerFilteredVariants]);

  const pickerAllResults = useMemo(
    () => pickerFilteredVariants.slice(0, 80),
    [pickerFilteredVariants]
  );

  const handleAssignSlot = (slotIdx: number, variantId: string) => {
    const next = [...compareIds];
    if (next.includes(variantId) && next[slotIdx] !== variantId) {
      showToast('Variant is already in this comparison', 'warning');
      return;
    }
    if (slotIdx < next.length) {
      next[slotIdx] = variantId;
    } else {
      next.push(variantId);
    }
    setCompareIds(next.slice(0, MAX_COMPARE_SLOTS));
    setPickerOpenSlot(null);
    resetPickerState();
  };

  const handleRemoveSlot = (variantId: string) => {
    setCompareIds(compareIds.filter((id) => id !== variantId));
  };

  const handleCopyShareLink = async () => {
    const shareHash =
      selectedVariants.length > 0
        ? `#/compare?ids=${selectedVariants.map((sv) => encodeURIComponent(sv.variant.id)).join(',')}`
        : '#/compare';
    const fullUrl = `${window.location.origin}${window.location.pathname}${shareHash}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      showToast('Comparison link copied to clipboard', 'success');
    } catch {
      window.history.replaceState(null, '', shareHash);
      showToast('URL updated — copy it from your browser address bar', 'neutral');
    }
  };

  const toggleGroup = (key: keyof typeof openGroups) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const suggestedPresets = useMemo(() => {
    const verified = [...scoredVariants]
      .filter((sv) => sv.isVerified)
      .sort((a, b) => b.totalScore - a.totalScore);
    const byVfm = [...scoredVariants]
      .filter((sv) => sv.isVerified)
      .sort((a, b) => b.vfmTrendScore - a.vfmTrendScore);
    return {
      topThree: verified.slice(0, 3).map((s) => s.variant.id),
      valueLeaders: byVfm.slice(0, 3).map((s) => s.variant.id),
    };
  }, [scoredVariants]);

  const specRows: CompareRow[] = useMemo(() => {
    if (selectedVariants.length === 0) return [];
    const safetyFormatted = selectedVariants.map((s) => formatSafetyRating(s.car.ncapRating));
    const list: CompareRow[] = [
      {
        id: 'price',
        label: 'On-Road Price',
        values: selectedVariants.map((s) => s.variant.onRoadPriceLakhs),
        displayValues: selectedVariants.map((s) => `₹${s.variant.onRoadPriceLakhs.toFixed(2)}L`),
        secondaryValues: selectedVariants.map((s) => s.variant.priceBracket),
        winnerMode: 'low',
      },
      {
        id: 'segment',
        label: 'Segment',
        values: selectedVariants.map((s) => `${s.car.primarySegment} · ${s.car.bodyStyle}`),
        displayValues: selectedVariants.map((s) => s.car.primarySegment),
        secondaryValues: selectedVariants.map((s) => s.car.bodyStyle),
        winnerMode: 'none',
      },
      {
        id: 'seating',
        label: 'Seating Capacity',
        values: selectedVariants.map((s) => s.car.seatingCapacity),
        displayValues: selectedVariants.map((s) => `${s.car.seatingCapacity}-Seater`),
        winnerMode: 'high',
      },
      {
        id: 'powertrain',
        label: 'Powertrain',
        values: selectedVariants.map((s) => s.variant.powertrain),
        displayValues: selectedVariants.map((s) => s.variant.powertrain),
        winnerMode: 'none',
      },
      {
        id: 'gearbox',
        label: 'Gearbox',
        values: selectedVariants.map((s) => s.variant.transmission),
        displayValues: selectedVariants.map((s) => s.variant.transmission),
        winnerMode: 'none',
      },
      {
        id: 'power',
        label: 'Max Power',
        values: selectedVariants.map((s) => s.variant.powerBhp),
        displayValues: selectedVariants.map((s) => `${s.variant.powerBhp} bhp`),
        winnerMode: 'high',
      },
      {
        id: 'torque',
        label: 'Max Torque',
        values: selectedVariants.map((s) => s.variant.torqueNm),
        displayValues: selectedVariants.map((s) => `${s.variant.torqueNm} Nm`),
        winnerMode: 'high',
      },
      {
        id: 'dims',
        label: 'Dimensions (L × W × H)',
        values: selectedVariants.map((s) =>
          s.car.dimensionsMm
            ? `${s.car.dimensionsMm.length} × ${s.car.dimensionsMm.width} × ${s.car.dimensionsMm.height} mm`
            : '—'
        ),
        displayValues: selectedVariants.map((s) =>
          s.car.dimensionsMm
            ? `${s.car.dimensionsMm.length}×${s.car.dimensionsMm.width}×${s.car.dimensionsMm.height} mm`
            : '—'
        ),
        winnerMode: 'none',
      },
      {
        id: 'wheelbase',
        label: 'Wheelbase',
        values: selectedVariants.map((s) => s.car.dimensionsMm?.wheelbase ?? '—'),
        displayValues: selectedVariants.map((s) =>
          s.car.dimensionsMm?.wheelbase ? `${s.car.dimensionsMm.wheelbase} mm` : '—'
        ),
        winnerMode: 'high',
      },
      {
        id: 'gc',
        label: 'Ground Clearance',
        values: selectedVariants.map((s) => s.car.groundClearanceMm),
        displayValues: selectedVariants.map((s) => `${s.car.groundClearanceMm} mm`),
        winnerMode: 'high',
      },
      {
        id: 'boot',
        label: 'Boot Space',
        values: selectedVariants.map((s) => s.car.bootSpaceL),
        displayValues: selectedVariants.map((s) => `${s.car.bootSpaceL} L`),
        winnerMode: 'high',
      },
      {
        id: 'ncap',
        label: 'Safety Rating',
        values: selectedVariants.map((s) => s.car.ncapRating),
        displayValues: safetyFormatted.map((f) => f.label),
        secondaryValues: safetyFormatted.map((f) => f.scores),
        winnerMode: 'none',
      },
    ];
    return differencesOnly ? list.filter((r) => areValuesDifferent(r.values)) : list;
  }, [selectedVariants, differencesOnly]);

  const pillarRows: CompareRow[] = useMemo(() => {
    if (selectedVariants.length === 0) return [];
    const maxCore = wCore * 100;
    const maxMust = wMust * 100;
    const maxFeel = wFeel * 100;
    const list: CompareRow[] = [
      {
        id: 'corePct',
        label: 'Core Mechanicals',
        values: selectedVariants.map((s) => s.corePct),
        displayValues: selectedVariants.map((s) => `${s.corePct.toFixed(1)}%`),
        secondaryValues: selectedVariants.map(
          (s) => `${(s.corePct * wCore).toFixed(1)} / ${formatMaxPoints(maxCore)}`
        ),
        winnerMode: 'high',
      },
      {
        id: 'mustHavePct',
        label: 'Must Have Features',
        values: selectedVariants.map((s) => s.mustHavePct),
        displayValues: selectedVariants.map((s) => `${s.mustHavePct.toFixed(1)}%`),
        secondaryValues: selectedVariants.map(
          (s) => `${(s.mustHavePct * wMust).toFixed(1)} / ${formatMaxPoints(maxMust)}`
        ),
        winnerMode: 'high',
      },
      {
        id: 'feelGoodPct',
        label: 'Feel Good Features',
        values: selectedVariants.map((s) => s.feelGoodPct),
        displayValues: selectedVariants.map((s) => `${s.feelGoodPct.toFixed(1)}%`),
        secondaryValues: selectedVariants.map(
          (s) => `${(s.feelGoodPct * wFeel).toFixed(1)} / ${formatMaxPoints(maxFeel)}`
        ),
        winnerMode: 'high',
      },
      {
        id: 'totalScore',
        label: 'Total Score',
        values: selectedVariants.map((s) => s.totalScore),
        displayValues: selectedVariants.map((s) => `${s.totalScore.toFixed(1)} / 100`),
        winnerMode: 'high',
      },
      {
        id: 'vfmTrend',
        label: 'VFM Score (vs Price)',
        values: selectedVariants.map((s) => s.vfmTrendScore),
        displayValues: selectedVariants.map(
          (s) => `${s.vfmTrendScore > 0 ? '+' : ''}${s.vfmTrendScore.toFixed(1)}`
        ),
        secondaryValues: selectedVariants.map((s) => `Exp ${s.expectedScore.toFixed(1)}`),
        winnerMode: 'high',
      },
    ];
    return differencesOnly ? list.filter((r) => areValuesDifferent(r.values)) : list;
  }, [selectedVariants, wCore, wMust, wFeel, differencesOnly]);

  const buildPillarDetailRows = (
    pillar: 'core' | 'mustHave' | 'feelGood',
    metaList: { key: string; label: string; subGroup: string }[]
  ): CompareRow[] => {
    if (selectedVariants.length === 0) return [];
    const list = metaList.map((meta) => {
      const details = selectedVariants.map((sv) => sv.details.find((d) => d.key === meta.key));
      const rawVals = details.map((d) => Math.round((d?.rawScoreOutOf10 ?? 0) * 100) / 100);
      const weightPt =
        pillar === 'core'
          ? weights.coreWeights[meta.key as keyof typeof weights.coreWeights]
          : pillar === 'mustHave'
            ? weights.mustHaveWeights[meta.key as keyof typeof weights.mustHaveWeights]
            : weights.feelGoodWeights[meta.key as keyof typeof weights.feelGoodWeights];
      return {
        id: meta.key,
        label: meta.label,
        subLabel: `${meta.subGroup} · Wt ${weightPt}`,
        values: rawVals,
        displayValues: rawVals.map((v) => v.toFixed(1)),
        secondaryValues: details.map((d) => d?.statusLabel),
        winnerMode: 'high' as const,
      };
    });
    return differencesOnly ? list.filter((r) => areValuesDifferent(r.values)) : list;
  };

  const coreRows = useMemo(
    () => buildPillarDetailRows('core', CORE_META),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedVariants, weights.coreWeights, differencesOnly]
  );
  const mustHaveRows = useMemo(
    () => buildPillarDetailRows('mustHave', MUST_HAVE_META),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedVariants, weights.mustHaveWeights, differencesOnly]
  );
  const feelGoodRows = useMemo(
    () => buildPillarDetailRows('feelGood', FEEL_GOOD_META),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedVariants, weights.feelGoodWeights, differencesOnly]
  );

  const renderMatrixRows = (rows: CompareRow[]) => {
    if (rows.length === 0) {
      return (
        <tr>
          <td
            colSpan={selectedVariants.length + (selectedVariants.length < MAX_COMPARE_SLOTS ? 2 : 1)}
            className="py-5 px-4 text-xs text-slate-500 text-center"
          >
            All parameters in this section are identical across selected variants.
          </td>
        </tr>
      );
    }
    return rows.map((row) => {
      const winners = getWinnerIndices(row.values, row.winnerMode);
      return (
        <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
          <td className="py-2.5 pl-4 pr-3 align-top border-r border-slate-100 min-w-[210px]">
            <div className="text-xs font-medium text-slate-800">{row.label}</div>
            {row.subLabel && <div className="text-[11px] text-slate-400 mt-0.5">{row.subLabel}</div>}
          </td>
          {row.displayValues.map((val, idx) => {
            const isWin = winners.has(idx);
            const secondary = row.secondaryValues?.[idx];
            return (
              <td
                key={`${row.id}-${idx}`}
                className={`py-2.5 px-4 align-top text-xs whitespace-nowrap ${
                  isWin ? 'bg-emerald-50/60' : ''
                }`}
              >
                <div
                  className={`font-mono tabular-nums ${
                    isWin ? 'font-bold text-emerald-800' : 'font-medium text-slate-900'
                  }`}
                >
                  {val}
                </div>
                {secondary && (
                  <div className="text-[11px] text-slate-500 mt-0.5 max-w-[200px] truncate" title={secondary}>
                    {secondary}
                  </div>
                )}
              </td>
            );
          })}
          {selectedVariants.length < MAX_COMPARE_SLOTS && <td className="py-2.5 px-3 bg-slate-50/30" />}
        </tr>
      );
    });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Page Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Variant Comparison
          </h1>
          <p className="text-sm text-slate-600">
            Compare 2 to {MAX_COMPARE_SLOTS} variants side by side across specs, weighted pillars, VFM metrics, and
            every sub-category score.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg cursor-pointer select-none whitespace-nowrap">
            <input
              type="checkbox"
              checked={differencesOnly}
              onChange={(e) => setDifferencesOnly(e.target.checked)}
              className="accent-slate-900"
            />
            Differences only
          </label>
          <button
            type="button"
            onClick={handleCopyShareLink}
            disabled={selectedVariants.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-slate-400 disabled:opacity-40 cursor-pointer whitespace-nowrap"
          >
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            Copy Share Link
          </button>
          {selectedVariants.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap"
            >
              Clear All
            </button>
          )}
        </div>
      </header>

      {/* Empty State */}
      {selectedVariants.length === 0 ? (
        <section className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-5">
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-slate-100 text-slate-600 mx-auto">
            <GitCompare className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="font-display text-lg font-bold text-slate-900">
              No variants selected yet
            </h2>
            <p className="text-sm text-slate-600">
              Pick 2 to {MAX_COMPARE_SLOTS} variants directly below, or click <strong>Compare</strong> on any row in
              the Dashboard or Car Detail pages.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => openPickerForSlot(0)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Add Variant
            </button>
            {suggestedPresets.topThree.length >= 2 && (
              <button
                type="button"
                onClick={() => setCompareIds(suggestedPresets.topThree)}
                className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-400 rounded-lg cursor-pointer"
              >
                Compare Top 3 Verified
              </button>
            )}
            {suggestedPresets.valueLeaders.length >= 2 && (
              <button
                type="button"
                onClick={() => setCompareIds(suggestedPresets.valueLeaders)}
                className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-400 rounded-lg cursor-pointer"
              >
                Compare Top 3 VFM Score
              </button>
            )}
          </div>
        </section>
      ) : (
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          {selectedVariants.length === 1 && (
            <div className="px-4 py-2.5 bg-amber-50 border-b border-amber-200 text-xs text-amber-800 flex items-center justify-between gap-3">
              <span>Add at least one more variant to highlight differences and row winners.</span>
              <button
                type="button"
                onClick={() => openPickerForSlot(1)}
                className="font-semibold underline cursor-pointer whitespace-nowrap"
              >
                + Add Variant
              </button>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              {/* Sticky Variant Summary Header */}
              <thead>
                <tr className="bg-slate-900 text-white border-b border-slate-800">
                  <th className="py-4 pl-4 pr-3 align-bottom min-w-[210px] border-r border-slate-800">
                    <div className="text-[11px] font-medium text-slate-400">Active Split</div>
                    <div className="font-mono tabular-nums text-sm font-bold mt-0.5">
                      {weights.pillars.core}:{weights.pillars.mustHave}:{weights.pillars.feelGood}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      {selectedVariants.length} of {MAX_COMPARE_SLOTS} slots filled
                    </div>
                  </th>
                  {selectedVariants.map((sv, idx) => (
                    <th key={sv.variant.id} className="py-4 px-3.5 align-top min-w-[180px] font-normal">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                            <span>{sv.car.brand}</span>
                            <span aria-hidden="true">·</span>
                            {sv.isVerified ? (
                              <span className="inline-flex items-center gap-0.5 text-emerald-400 font-medium">
                                <BadgeCheck className="w-3 h-3" />
                                Verified
                              </span>
                            ) : (
                              <span>Auto</span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => navigate({ view: 'variant', variantId: sv.variant.id })}
                            className="font-display text-sm font-bold text-white hover:underline text-left mt-0.5 block cursor-pointer"
                          >
                            {sv.car.name} {sv.variant.variantName}
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveSlot(sv.variant.id)}
                          title="Remove variant"
                          className="p-1 text-slate-400 hover:text-white rounded cursor-pointer shrink-0"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="mt-3 flex items-baseline justify-between gap-3">
                        <div>
                          <div className="text-[10px] text-slate-400">Total</div>
                          <div className="font-mono tabular-nums text-xl font-bold text-emerald-400">
                            {sv.totalScore.toFixed(1)}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400">On-Road</div>
                          <div className="font-mono tabular-nums text-xs font-semibold text-white">
                            ₹{sv.variant.onRoadPriceLakhs.toFixed(2)}L
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => openPickerForSlot(idx)}
                          className="text-[11px] font-medium text-slate-300 hover:text-white underline underline-offset-2 cursor-pointer"
                        >
                          Swap
                        </button>
                      </div>
                    </th>
                  ))}
                  {selectedVariants.length < MAX_COMPARE_SLOTS && (
                    <th className="py-4 px-3.5 align-middle min-w-[155px] bg-slate-800/60">
                      <button
                        type="button"
                        onClick={() => openPickerForSlot(selectedVariants.length)}
                        className="w-full py-5 px-3 border border-dashed border-slate-600 hover:border-slate-400 rounded-lg text-xs font-medium text-slate-300 hover:text-white flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                        <span>Add Variant</span>
                      </button>
                    </th>
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {/* Key Specs & Powertrain */}
                <tr className="bg-slate-50 border-y border-slate-200">
                  <td colSpan={selectedVariants.length + (selectedVariants.length < MAX_COMPARE_SLOTS ? 2 : 1)} className="p-0">
                    <button
                      type="button"
                      onClick={() => toggleGroup('specs')}
                      className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-slate-900 cursor-pointer hover:bg-slate-100/80"
                    >
                      <span className="inline-flex items-center gap-2">
                        {openGroups.specs ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        Key Specs &amp; Powertrain
                      </span>
                      <span className="font-mono tabular-nums text-[11px] font-normal text-slate-500">
                        {specRows.length} rows
                      </span>
                    </button>
                  </td>
                </tr>
                {openGroups.specs && renderMatrixRows(specRows)}

                {/* Pillar Summary */}
                <tr className="bg-slate-50 border-y border-slate-200">
                  <td colSpan={selectedVariants.length + (selectedVariants.length < MAX_COMPARE_SLOTS ? 2 : 1)} className="p-0">
                    <button
                      type="button"
                      onClick={() => toggleGroup('pillars')}
                      className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-slate-900 cursor-pointer hover:bg-slate-100/80"
                    >
                      <span className="inline-flex items-center gap-2">
                        {openGroups.pillars ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        Pillar Summary &amp; Value Metrics
                      </span>
                      <span className="font-mono tabular-nums text-[11px] font-normal text-slate-500">
                        {pillarRows.length} rows
                      </span>
                    </button>
                  </td>
                </tr>
                {openGroups.pillars && renderMatrixRows(pillarRows)}

                {/* Core Breakdown */}
                <tr className="bg-slate-50 border-y border-slate-200">
                  <td colSpan={selectedVariants.length + (selectedVariants.length < MAX_COMPARE_SLOTS ? 2 : 1)} className="p-0">
                    <button
                      type="button"
                      onClick={() => toggleGroup('core')}
                      className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-slate-900 cursor-pointer hover:bg-slate-100/80"
                    >
                      <span className="inline-flex items-center gap-2">
                        {openGroups.core ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        Core Mechanicals (0–10 Raw Scale)
                      </span>
                      <span className="font-mono tabular-nums text-[11px] font-normal text-slate-500">
                        {coreRows.length} rows
                      </span>
                    </button>
                  </td>
                </tr>
                {openGroups.core && renderMatrixRows(coreRows)}

                {/* Must Have Breakdown */}
                <tr className="bg-slate-50 border-y border-slate-200">
                  <td colSpan={selectedVariants.length + (selectedVariants.length < MAX_COMPARE_SLOTS ? 2 : 1)} className="p-0">
                    <button
                      type="button"
                      onClick={() => toggleGroup('mustHave')}
                      className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-slate-900 cursor-pointer hover:bg-slate-100/80"
                    >
                      <span className="inline-flex items-center gap-2">
                        {openGroups.mustHave ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        Must Have Features (0–10 Raw Scale)
                      </span>
                      <span className="font-mono tabular-nums text-[11px] font-normal text-slate-500">
                        {mustHaveRows.length} rows
                      </span>
                    </button>
                  </td>
                </tr>
                {openGroups.mustHave && renderMatrixRows(mustHaveRows)}

                {/* Feel Good Breakdown */}
                <tr className="bg-slate-50 border-y border-slate-200">
                  <td colSpan={selectedVariants.length + (selectedVariants.length < MAX_COMPARE_SLOTS ? 2 : 1)} className="p-0">
                    <button
                      type="button"
                      onClick={() => toggleGroup('feelGood')}
                      className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-slate-900 cursor-pointer hover:bg-slate-100/80"
                    >
                      <span className="inline-flex items-center gap-2">
                        {openGroups.feelGood ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                        Feel Good Features (0–10 Raw Scale)
                      </span>
                      <span className="font-mono tabular-nums text-[11px] font-normal text-slate-500">
                        {feelGoodRows.length} rows
                      </span>
                    </button>
                  </td>
                </tr>
                {openGroups.feelGood && renderMatrixRows(feelGoodRows)}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Searchable Variant Picker Modal */}
      {pickerOpenSlot !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[1px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-picker-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPickerOpenSlot(null);
          }}
        >
          <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden flex flex-col max-h-[85vh]">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 id="compare-picker-title" className="text-sm font-bold text-slate-900">
                {pickerOpenSlot < compareIds.length ? 'Swap Variant' : 'Add Variant to Comparison'}
              </h2>
              <button
                type="button"
                onClick={() => setPickerOpenSlot(null)}
                aria-label="Close picker"
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search & Filters */}
            <div className="p-4 border-b border-slate-200 space-y-2.5 bg-white">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    autoFocus
                    value={pickerQuery}
                    onChange={(e) => setPickerQuery(e.target.value)}
                    placeholder="Search model, variant, segment, powertrain, gearbox..."
                    className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setShowPickerFilters((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border rounded-lg cursor-pointer shrink-0 transition-colors ${
                    showPickerFilters || activePickerFilterCount > 0
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Filters</span>
                  {activePickerFilterCount > 0 && (
                    <span className="font-mono tabular-nums text-[10px] opacity-90">
                      ({activePickerFilterCount})
                    </span>
                  )}
                </button>
              </div>

              {showPickerFilters && (
                <div className="space-y-2 pt-0.5">
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    <select
                      aria-label="Filter by segment"
                      value={pickerSegment}
                      onChange={(e) => setPickerSegment(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-[11px] font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                    >
                      <option value="all">All Segments</option>
                      {pickerFilterOptions.segments.map((seg) => (
                        <option key={seg} value={seg}>
                          {seg}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Filter by powertrain"
                      value={pickerPowertrain}
                      onChange={(e) => setPickerPowertrain(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-[11px] font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                    >
                      <option value="all">All Powertrains</option>
                      {pickerFilterOptions.powertrains.map((pt) => (
                        <option key={pt} value={pt}>
                          {pt}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Filter by gearbox"
                      value={pickerTransmission}
                      onChange={(e) => setPickerTransmission(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-[11px] font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                    >
                      <option value="all">All Gearboxes</option>
                      {pickerFilterOptions.transmissions.map((tr) => (
                        <option key={tr} value={tr}>
                          {tr}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Filter by on-road price"
                      value={pickerPriceRange}
                      onChange={(e) => setPickerPriceRange(e.target.value as PriceRangeFilter)}
                      className="w-full px-2.5 py-1.5 text-[11px] font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                    >
                      <option value="all">All Prices</option>
                      <option value="under_8">Under 8L</option>
                      <option value="8_10">8 - 10L</option>
                      <option value="10_12">10 - 12L</option>
                      <option value="12_15">12 - 15L</option>
                      <option value="15_20">15 - 20L</option>
                      <option value="20_25">20 - 25L</option>
                      <option value="25_plus">25L+</option>
                    </select>

                    <select
                      aria-label="Filter by verification status"
                      value={pickerStatus}
                      onChange={(e) => setPickerStatus(e.target.value as StatusFilter)}
                      className="col-span-2 sm:col-span-1 w-full px-2.5 py-1.5 text-[11px] font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                    >
                      <option value="all">All Status</option>
                      <option value="verified">Verified Only</option>
                      <option value="auto">Auto Only</option>
                    </select>
                  </div>

                  {(activePickerFilterCount > 0 || pickerQuery.trim() !== '') && (
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="font-mono tabular-nums">
                        {pickerFilteredVariants.length} matching variants
                      </span>
                      <button
                        type="button"
                        onClick={resetPickerState}
                        className="font-medium text-slate-700 hover:text-slate-900 underline underline-offset-2 cursor-pointer"
                      >
                        Reset filters
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="overflow-y-auto flex-1">
              {/* Related Cars Section */}
              {pickerRelatedContext.items.length > 0 && (
                <div className="border-b border-slate-200 bg-slate-50/70">
                  <div className="px-5 py-2.5 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-700">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Related Cars</span>
                    </div>
                    <span className="text-[11px] text-slate-500 truncate max-w-[340px]">
                      {pickerRelatedContext.label}
                    </span>
                  </div>
                  <div className="divide-y divide-slate-200/70">
                    {pickerRelatedContext.items.map((sv) => (
                      <button
                        key={`related-${sv.variant.id}`}
                        type="button"
                        onClick={() => handleAssignSlot(pickerOpenSlot, sv.variant.id)}
                        className="w-full px-5 py-3 text-left bg-white/75 hover:bg-emerald-50/50 flex items-center justify-between gap-3 cursor-pointer transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                            <span className="truncate">
                              {sv.car.brand} {sv.car.name} {sv.variant.variantName}
                            </span>
                            {sv.isVerified ? (
                              <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            ) : (
                              <span className="text-[10px] font-normal text-slate-400">Auto</span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                            {sv.car.primarySegment} · {sv.variant.powertrain} ·{' '}
                            {sv.variant.transmission} ·{' '}
                            <span className="font-mono tabular-nums">
                              ₹{sv.variant.onRoadPriceLakhs.toFixed(2)}L
                            </span>
                          </div>
                        </div>
                        <div className="font-mono tabular-nums text-xs font-bold text-slate-900 shrink-0">
                          {sv.totalScore.toFixed(1)}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* All Matching Variants */}
              <div className="px-5 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
                  All Variants
                </span>
                <span className="font-mono tabular-nums text-[11px] text-slate-500">
                  {pickerFilteredVariants.length > pickerAllResults.length
                    ? `Top ${pickerAllResults.length} of ${pickerFilteredVariants.length}`
                    : pickerFilteredVariants.length}
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {pickerAllResults.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500 space-y-2">
                    <div>No matching variants found.</div>
                    {(activePickerFilterCount > 0 || pickerQuery.trim() !== '') && (
                      <button
                        type="button"
                        onClick={resetPickerState}
                        className="text-slate-800 font-medium underline underline-offset-2 cursor-pointer"
                      >
                        Reset search &amp; filters
                      </button>
                    )}
                  </div>
                ) : (
                  pickerAllResults.map((sv) => {
                    const alreadyIn = compareIds.includes(sv.variant.id);
                    return (
                      <button
                        key={sv.variant.id}
                        type="button"
                        onClick={() => handleAssignSlot(pickerOpenSlot, sv.variant.id)}
                        className="w-full px-5 py-3 text-left hover:bg-slate-50 flex items-center justify-between gap-3 cursor-pointer transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                            <span className="truncate">
                              {sv.car.brand} {sv.car.name} {sv.variant.variantName}
                            </span>
                            {sv.isVerified ? (
                              <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            ) : (
                              <span className="text-[10px] font-normal text-slate-400">Auto</span>
                            )}
                            {alreadyIn && (
                              <span className="text-[10px] font-medium text-emerald-700">
                                · Selected
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                            {sv.car.primarySegment} · {sv.variant.powertrain} ·{' '}
                            {sv.variant.transmission} ·{' '}
                            <span className="font-mono tabular-nums">
                              ₹{sv.variant.onRoadPriceLakhs.toFixed(2)}L
                            </span>
                          </div>
                        </div>
                        <div className="font-mono tabular-nums text-xs font-bold text-slate-900 shrink-0">
                          {sv.totalScore.toFixed(1)}
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
