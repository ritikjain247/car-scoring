import React, { useEffect, useMemo, useState } from 'react';
import {
  BadgeCheck,
  ChevronDown,
  ChevronRight,
  RotateCcw,
  Save,
  Search,
} from 'lucide-react';
import { useScoring } from '../context/ScoringContext';
import { CORE_META, FEEL_GOOD_META, MUST_HAVE_META } from '../engine/scoring';
import { ScoredVariant, Segment, SubCategoryKey } from '../types/car';

interface VerifyViewProps {
  initialVariantId?: string;
}

type QueueTab = 'auto' | 'drafts' | 'verified';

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

function fmtTier(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1).replace(/\.0$/, '');
}

export const VerifyView: React.FC<VerifyViewProps> = ({ initialVariantId }) => {
  const {
    scoredVariants,
    variantOverrides,
    weights,
    rubricTiers,
    vfmRegression,
    saveVariantOverride,
    verifyVariant,
    revertVariantToAuto,
    clearVariantOverride,
    navigate,
    showToast,
  } = useScoring();

  const [tab, setTab] = useState<QueueTab>('auto');
  const [searchQuery, setSearchQuery] = useState('');
  const [segmentFilter, setSegmentFilter] = useState<'All' | Segment>('All');
  const [brandFilter, setBrandFilter] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(initialVariantId ?? null);
  const [editingScores, setEditingScores] = useState<Record<SubCategoryKey, number> | null>(null);
  const [editingNotes, setEditingNotes] = useState('');

  const tierHints = useMemo(() => {
    const t = rubricTiers;
    return {
      transmission: `EV/Hyb ${fmtTier(t.transmission.evHybrid)} · TC ${fmtTier(t.transmission.tc)} · CVT ${fmtTier(t.transmission.cvt)} · DCT ${fmtTier(t.transmission.wetDct)}/${fmtTier(t.transmission.dryDct)} · AMT ${fmtTier(t.transmission.amt)} · MT ${fmtTier(t.transmission.mt)}`,
      camera360: `360 ${fmtTier(t.camera360.surround)} · Rev+G ${fmtTier(t.camera360.reverseGuidance)} · Rev ${fmtTier(t.camera360.reverseOnly)} · None 0`,
      epbAutoHold: `Both ${fmtTier(t.epbAutoHold.both)} · EPB ${fmtTier(t.epbAutoHold.epbOnly)} · None 0`,
      autoFoldingOrvm: `Auto ${fmtTier(t.autoFoldingOrvm.auto)} · Elec ${fmtTier(t.autoFoldingOrvm.electric)} · None 0`,
      armrest: `F&R ${fmtTier(t.armrest.frontRear)} · Front ${fmtTier(t.armrest.frontOnly)} · None 0`,
      fogLights: `F&R ${fmtTier(t.fogLights.frontRear)} · Front ${fmtTier(t.fogLights.frontOnly)} · None 0`,
      panoramicSunroof: `Pano ${fmtTier(t.panoramicSunroof.panoramic)} · Std ${fmtTier(t.panoramicSunroof.standard)} · None 0`,
      paddleShifter: `Both ${fmtTier(t.paddleShifter.both)} · Single ${fmtTier(t.paddleShifter.single)} · None 0`,
      typeCWirelessCharger: `All ${fmtTier(t.typeCWirelessCharger.both)} · Partial ${fmtTier(t.typeCWirelessCharger.partial)} · None 0`,
      adas: `L2+ ${fmtTier(t.adas.l2RadarStopGo)} · L2 ${fmtTier(t.adas.l2CamOrNoStopGo)} · L1 ${fmtTier(t.adas.l1Basic)} · None 0`,
      electricSeatMemory: `Mem ${fmtTier(t.electricSeatMemory.memory)} · Elec ${fmtTier(t.electricSeatMemory.electricOnly)} · None 0`,
      electricTailgate: `Gesture ${fmtTier(t.electricTailgate.poweredGesture)} · Btn ${fmtTier(t.electricTailgate.poweredButton)} · None 0`,
      oneTouchWindows: `All ${fmtTier(t.oneTouchWindows.all)} · Driver ${fmtTier(t.oneTouchWindows.driver)} · None 0`,
    } as Partial<Record<SubCategoryKey, string>>;
  }, [rubricTiers]);

  const counts = useMemo(() => {
    const verified = scoredVariants.filter((s) => s.isVerified).length;
    const drafts = scoredVariants.filter(
      (s) => !s.isVerified && variantOverrides[s.variant.id]?.rawOverrides
    ).length;
    return {
      total: scoredVariants.length,
      verified,
      auto: scoredVariants.length - verified,
      drafts,
    };
  }, [scoredVariants, variantOverrides]);

  const brands = useMemo(() => {
    const set = new Set(scoredVariants.map((s) => s.car.brand));
    return ['All', ...Array.from(set).sort()];
  }, [scoredVariants]);

  const openEditor = (sv: ScoredVariant) => {
    const initial = {} as Record<SubCategoryKey, number>;
    sv.details.forEach((d) => {
      initial[d.key] = Math.round(d.rawScoreOutOf10 * 100) / 100;
    });
    setExpandedId(sv.variant.id);
    setEditingScores(initial);
    setEditingNotes(variantOverrides[sv.variant.id]?.notes ?? '');
  };

  useEffect(() => {
    if (!initialVariantId) return;
    const match = scoredVariants.find((s) => s.variant.id === initialVariantId);
    if (match) {
      setTab(match.isVerified ? 'verified' : 'auto');
      openEditor(match);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialVariantId]);

  const filteredList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return scoredVariants
      .filter((sv) => {
        if (tab === 'auto' && sv.isVerified) return false;
        if (tab === 'verified' && !sv.isVerified) return false;
        if (tab === 'drafts' && (sv.isVerified || !variantOverrides[sv.variant.id]?.rawOverrides)) {
          return false;
        }
        if (segmentFilter !== 'All' && !sv.car.segments.includes(segmentFilter)) return false;
        if (brandFilter !== 'All' && sv.car.brand !== brandFilter) return false;
        if (q) {
          const hit =
            sv.car.brand.toLowerCase().includes(q) ||
            sv.car.name.toLowerCase().includes(q) ||
            sv.variant.variantName.toLowerCase().includes(q) ||
            sv.variant.powertrain.toLowerCase().includes(q) ||
            sv.variant.transmission.toLowerCase().includes(q);
          if (!hit) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (a.car.brand !== b.car.brand) return a.car.brand.localeCompare(b.car.brand);
        if (a.car.name !== b.car.name) return a.car.name.localeCompare(b.car.name);
        return a.variant.onRoadPriceLakhs - b.variant.onRoadPriceLakhs;
      });
  }, [scoredVariants, variantOverrides, tab, segmentFilter, brandFilter, searchQuery]);

  const calcPreview = (sv: ScoredVariant, rawMap: Record<SubCategoryKey, number>) => {
    const coreSum = CORE_META.reduce((s, m) => s + weights.coreWeights[m.key], 0);
    const coreEarned = CORE_META.reduce(
      (s, m) => s + ((rawMap[m.key] ?? 0) / 10) * weights.coreWeights[m.key],
      0
    );
    const mustSum = MUST_HAVE_META.reduce((s, m) => s + weights.mustHaveWeights[m.key], 0);
    const mustEarned = MUST_HAVE_META.reduce(
      (s, m) => s + ((rawMap[m.key] ?? 0) / 10) * weights.mustHaveWeights[m.key],
      0
    );
    const feelSum = FEEL_GOOD_META.reduce((s, m) => s + weights.feelGoodWeights[m.key], 0);
    const feelEarned = FEEL_GOOD_META.reduce(
      (s, m) => s + ((rawMap[m.key] ?? 0) / 10) * weights.feelGoodWeights[m.key],
      0
    );

    const corePct = coreSum > 0 ? (coreEarned / coreSum) * 100 : 0;
    const mustPct = mustSum > 0 ? (mustEarned / mustSum) * 100 : 0;
    const feelPct = feelSum > 0 ? (feelEarned / feelSum) * 100 : 0;
    const pSum = weights.pillars.core + weights.pillars.mustHave + weights.pillars.feelGood;
    const total =
      pSum > 0
        ? (corePct * weights.pillars.core + mustPct * weights.pillars.mustHave + feelPct * weights.pillars.feelGood) /
          pSum
        : 0;
    const price = Math.max(0.1, sv.variant.onRoadPriceLakhs);
    const vfmRatio = total / price;
    const vfmIndex = (vfmRatio / 5) * 100;
    const expected = vfmRegression.intercept + vfmRegression.slope * Math.log(price);
    const trend = total - expected;
    return { corePct, mustPct, feelPct, total, vfmIndex, trend };
  };

  const buildDiffOverrides = (sv: ScoredVariant, rawMap: Record<SubCategoryKey, number>) => {
    const out: Partial<Record<SubCategoryKey, number>> = {};
    const existingOv = variantOverrides[sv.variant.id]?.rawOverrides ?? {};
    sv.details.forEach((d) => {
      const nextVal = rawMap[d.key];
      const baseChanged = Math.abs(nextVal - d.rawScoreOutOf10) > 1e-4;
      if (baseChanged || existingOv[d.key] !== undefined) {
        out[d.key] = nextVal;
      }
    });
    return out;
  };

  const handleSaveDraft = (sv: ScoredVariant) => {
    if (!editingScores) return;
    const diff = buildDiffOverrides(sv, editingScores);
    saveVariantOverride(sv.variant.id, diff, sv.isVerified ? 'verified' : 'auto', editingNotes.trim() || undefined);
    showToast(`Saved draft edits for ${sv.car.name} ${sv.variant.variantName}`, 'success');
  };

  const handleApproveVerify = (sv: ScoredVariant) => {
    if (!editingScores) return;
    const diff = buildDiffOverrides(sv, editingScores);
    verifyVariant(sv.variant.id, diff, editingNotes.trim() || undefined);
    setExpandedId(null);
    setEditingScores(null);
  };

  const verifiedPct = counts.total > 0 ? Math.round((counts.verified / counts.total) * 100) : 0;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header & Progress */}
      <header className="border-b border-slate-200 pb-5 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Verification Queue
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Review auto-generated variants inline, adjust any raw 0–10 rubric score, and approve
            trims to promote them into the Verified catalog and logarithmic VFM trendline.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 min-w-[260px] space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-emerald-700 font-mono tabular-nums">
              {counts.verified} Verified
            </span>
            <span className="text-slate-500 font-mono tabular-nums">
              {counts.auto} Auto Remaining
            </span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 rounded-full transition-all"
              style={{ width: `${verifiedPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>{verifiedPct}% catalog verified</span>
            <button
              type="button"
              onClick={() => navigate({ view: 'reference' })}
              className="hover:text-slate-800 underline cursor-pointer"
            >
              Scoring Reference
            </button>
          </div>
        </div>
      </header>

      {/* Filter & Queue Toolbar */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center p-0.5 bg-slate-100 border border-slate-200 rounded-lg text-xs shrink-0">
          <button
            type="button"
            onClick={() => setTab('auto')}
            className={`px-3 py-1.5 rounded-md font-medium cursor-pointer whitespace-nowrap ${
              tab === 'auto' ? 'bg-white text-slate-900 font-semibold shadow-xs' : 'text-slate-600'
            }`}
          >
            Auto Queue <span className="font-mono tabular-nums text-slate-400">({counts.auto})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('drafts')}
            className={`px-3 py-1.5 rounded-md font-medium cursor-pointer whitespace-nowrap ${
              tab === 'drafts' ? 'bg-white text-amber-800 font-semibold shadow-xs' : 'text-slate-600'
            }`}
          >
            Saved Edits <span className="font-mono tabular-nums text-slate-400">({counts.drafts})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('verified')}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-md font-medium cursor-pointer whitespace-nowrap ${
              tab === 'verified' ? 'bg-white text-emerald-800 font-semibold shadow-xs' : 'text-slate-600'
            }`}
          >
            <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
            Verified <span className="font-mono tabular-nums text-slate-400">({counts.verified})</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 flex-1 justify-end min-w-[240px]">
          <div className="relative flex-1 max-w-xs min-w-[180px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search model or trim..."
              className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
            />
          </div>
          <select
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value)}
            className="px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white cursor-pointer"
          >
            {brands.map((b) => (
              <option key={b} value={b}>{b === 'All' ? 'All Brands' : b}</option>
            ))}
          </select>
          <select
            value={segmentFilter}
            onChange={(e) => setSegmentFilter(e.target.value as 'All' | Segment)}
            className="px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white cursor-pointer"
          >
            {SEGMENTS.map((s) => (
              <option key={s} value={s}>{s === 'All' ? 'All Segments' : s}</option>
            ))}
          </select>
        </div>
      </section>

      {/* Queue List */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {filteredList.length === 0 ? (
          <div className="p-10 text-center space-y-2.5">
            <p className="text-sm font-medium text-slate-700">
              No variants in this view match your filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setBrandFilter('All');
                setSegmentFilter('All');
              }}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 rounded-lg cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredList.map((sv) => {
              const isExpanded = expandedId === sv.variant.id;
              const ov = variantOverrides[sv.variant.id];
              const hasLocalOverride = Boolean(ov && (ov.rawOverrides || ov.status !== (sv.variant.isVerified ? 'verified' : 'auto')));
              const preview = isExpanded && editingScores ? calcPreview(sv, editingScores) : null;
              const totalDelta = preview ? preview.total - sv.totalScore : 0;

              return (
                <div key={sv.variant.id} className={isExpanded ? 'bg-slate-50/70' : 'bg-white'}>
                  <div
                    onClick={() => {
                      if (isExpanded) {
                        setExpandedId(null);
                        setEditingScores(null);
                      } else {
                        openEditor(sv);
                      }
                    }}
                    className="px-4 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <span className="text-slate-400 shrink-0">
                        {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-900 flex items-center gap-2 flex-wrap">
                          <span>
                            {sv.car.brand} {sv.car.name} {sv.variant.variantName}
                          </span>
                          {sv.isVerified ? (
                            <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-emerald-700">
                              <BadgeCheck className="w-3.5 h-3.5" />
                              Verified
                            </span>
                          ) : (
                            <span className="text-[11px] font-normal text-slate-400">Auto</span>
                          )}
                          {hasLocalOverride && (
                            <span className="text-[11px] font-medium text-amber-700">· Edited</span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {sv.car.primarySegment} · {sv.variant.powertrain} · {sv.variant.transmission} ·{' '}
                          <span className="font-mono tabular-nums">₹{sv.variant.onRoadPriceLakhs.toFixed(2)}L</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-5 shrink-0 text-right">
                      <div className="hidden md:block">
                        <div className="text-[10px] text-slate-400">Core / Must / Feel</div>
                        <div className="font-mono tabular-nums text-[11px] text-slate-700">
                          {sv.corePct.toFixed(1)}% · {sv.mustHavePct.toFixed(1)}% · {sv.feelGoodPct.toFixed(1)}%
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400">Total</div>
                        <div className="font-mono tabular-nums text-xs font-bold text-slate-900">
                          {sv.totalScore.toFixed(1)}
                        </div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400">VFM Trend</div>
                        <div
                          className={`font-mono tabular-nums text-xs font-semibold ${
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
                      </div>
                      <span className="px-2.5 py-1 text-[11px] font-semibold text-slate-700 bg-white border border-slate-200 rounded-md">
                        {isExpanded ? 'Close' : 'Review'}
                      </span>
                    </div>
                  </div>

                  {/* Expanded Inline Editor */}
                  {isExpanded && editingScores && preview && (
                    <div className="px-4 sm:px-6 pb-5 pt-2 border-t border-slate-200 space-y-4">
                      {/* Live Before -> After Bar */}
                      <div className="bg-slate-900 text-white rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-4 text-xs">
                        <div className="flex flex-wrap items-center gap-5">
                          <div>
                            <div className="text-[10px] text-slate-400">Core</div>
                            <div className="font-mono tabular-nums">
                              {sv.corePct.toFixed(1)}% → <strong className="text-white">{preview.corePct.toFixed(1)}%</strong>
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] text-slate-400">Must Have</div>
                            <div className="font-mono tabular-nums">
                              {sv.mustHavePct.toFixed(1)}% → <strong className="text-white">{preview.mustPct.toFixed(1)}%</strong>
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] text-slate-400">Feel Good</div>
                            <div className="font-mono tabular-nums">
                              {sv.feelGoodPct.toFixed(1)}% → <strong className="text-white">{preview.feelPct.toFixed(1)}%</strong>
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] text-slate-400">Total Score</div>
                            <div className="font-mono tabular-nums">
                              {sv.totalScore.toFixed(1)} → <strong className="text-emerald-400">{preview.total.toFixed(1)}</strong>{' '}
                              {Math.abs(totalDelta) >= 0.05 && (
                                <span className={totalDelta > 0 ? 'text-emerald-400' : 'text-red-400'}>
                                  ({totalDelta > 0 ? '+' : ''}
                                  {totalDelta.toFixed(1)})
                                </span>
                              )}
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] text-slate-400">VFM Trend</div>
                            <div className="font-mono tabular-nums">
                              {sv.vfmTrendScore > 0 ? '+' : ''}
                              {sv.vfmTrendScore.toFixed(1)} →{' '}
                              <strong>
                                {preview.trend > 0 ? '+' : ''}
                                {preview.trend.toFixed(1)}
                              </strong>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {sv.isVerified && (
                            <button
                              type="button"
                              onClick={() => revertVariantToAuto(sv.variant.id)}
                              className="px-2.5 py-1.5 text-[11px] font-medium text-amber-300 hover:text-amber-200 cursor-pointer"
                            >
                              Revert to Auto
                            </button>
                          )}
                          {hasLocalOverride && (
                            <button
                              type="button"
                              onClick={() => {
                                clearVariantOverride(sv.variant.id);
                                setExpandedId(null);
                                setEditingScores(null);
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium text-slate-300 hover:text-white cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" />
                              Reset
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleSaveDraft(sv)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-medium text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-md cursor-pointer"
                          >
                            <Save className="w-3 h-3" />
                            Save Draft
                          </button>
                          <button
                            type="button"
                            onClick={() => handleApproveVerify(sv)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-md cursor-pointer"
                          >
                            <BadgeCheck className="w-3.5 h-3.5 text-emerald-700" />
                            {sv.isVerified ? 'Save Verified' : 'Approve & Verify'}
                          </button>
                        </div>
                      </div>

                      {/* 3-Column Inline Sub-Category Editor */}
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 bg-white border border-slate-200 rounded-lg p-4">
                        {[
                          { title: 'Core (0–10)', meta: CORE_META, wMap: weights.coreWeights },
                          { title: 'Must Have (0–10)', meta: MUST_HAVE_META, wMap: weights.mustHaveWeights },
                          { title: 'Feel Good (0–10)', meta: FEEL_GOOD_META, wMap: weights.feelGoodWeights },
                        ].map((col) => (
                          <div key={col.title} className="space-y-1.5">
                            <h3 className="text-xs font-bold text-slate-900 pb-1.5 border-b border-slate-100">
                              {col.title}
                            </h3>
                            <div className="space-y-1.5 max-h-[380px] overflow-y-auto pr-1">
                              {col.meta.map((m) => {
                                const orig =
                                  sv.details.find((d) => d.key === m.key)?.rawScoreOutOf10 ?? 0;
                                const curr = editingScores[m.key];
                                const changed = Math.abs(curr - orig) > 1e-4;
                                const hint = tierHints[m.key];
                                return (
                                  <div key={m.key} className="flex items-start justify-between gap-2 py-1 text-xs">
                                    <div className="min-w-0">
                                      <div className={`truncate ${changed ? 'text-amber-800 font-semibold' : 'text-slate-800'}`} title={m.label}>
                                        {m.label}
                                      </div>
                                      <div className="text-[10px] text-slate-400 truncate" title={hint}>
                                        Wt {(col.wMap as Record<string, number>)[m.key]}
                                        {hint ? ` · ${hint}` : ''}
                                      </div>
                                    </div>
                                    <input
                                      type="number"
                                      step="0.1"
                                      min="0"
                                      max="12"
                                      value={curr}
                                      onChange={(e) => {
                                        const val = Math.max(0, Math.min(12, Number(e.target.value)));
                                        setEditingScores((prev) =>
                                          prev
                                            ? { ...prev, [m.key]: Number.isFinite(val) ? val : 0 }
                                            : null
                                        );
                                      }}
                                      className={`w-16 px-2 py-1 text-right font-mono tabular-nums text-xs border rounded focus:outline-none focus:border-slate-900 shrink-0 ${
                                        changed ? 'border-amber-400 bg-amber-50' : 'border-slate-300 bg-white'
                                      }`}
                                    />
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <input
                          type="text"
                          value={editingNotes}
                          onChange={(e) => setEditingNotes(e.target.value)}
                          placeholder="Optional verification note (e.g., checked brochure specs, wheel size, camera res)..."
                          className="flex-1 min-w-[240px] px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                        />
                        <button
                          type="button"
                          onClick={() => navigate({ view: 'variant', variantId: sv.variant.id })}
                          className="text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-2 cursor-pointer"
                        >
                          Open Full Variant Audit
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
