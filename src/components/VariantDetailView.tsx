import React, { useMemo, useState } from 'react';
import { ArrowLeft, BadgeCheck, BookOpen, Check, ChevronDown, ChevronRight, ExternalLink, GitCompare } from 'lucide-react';
import { useScoring } from '../context/ScoringContext';
import { CORE_META, FEEL_GOOD_META, MUST_HAVE_META } from '../engine/scoring';
import { RubricBreakdown } from '../types/car';

interface VariantDetailViewProps {
  variantId: string;
}

export const VariantDetailView: React.FC<VariantDetailViewProps> = ({ variantId }) => {
  const { scoredVariantsById, carSummariesById, navigate, weights, compareIds, toggleCompare } = useScoring();
  const [pillarTab, setPillarTab] = useState<'all' | 'core' | 'mustHave' | 'feelGood'>('all');
  const [rubricsOpen, setRubricsOpen] = useState<boolean>(false);

  const sv = scoredVariantsById[variantId];

  const filteredDetails = useMemo(() => {
    if (!sv) return [];
    if (pillarTab === 'all') return sv.details;
    return sv.details.filter((d) => d.pillar === pillarTab);
  }, [sv, pillarTab]);

  const breakdownTotals = useMemo(() => {
    let earned = 0;
    let max = 0;
    let eff = 0;
    for (const row of filteredDetails) {
      earned += row.earnedWeightPoints;
      max += row.maxWeightPoints;
      eff += row.effectiveWeightPer1000;
    }
    return { earned, max, eff };
  }, [filteredDetails]);

  if (!sv) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-12 text-center space-y-4">
        <h1 className="text-xl font-bold text-slate-900">Variant Not Found</h1>
        <p className="text-sm text-slate-600">
          The requested car variant could not be located.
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

  const {
    variant,
    car,
    reliabilityTrace,
    enginePerformanceTrace,
    transmissionTrace,
    fuelEfficiencyTrace,
    rubricBreakdowns,
  } = sv;
  const siblingVariants = carSummariesById[car.id]?.allScoredVariants ?? [];

  const rubricCards: { title: string; weightLabel: string; rubric: RubricBreakdown }[] = [
    {
      title: 'Infotainment System Rubric',
      weightLabel: `Must Have · Wt ${weights.mustHaveWeights.infotainment}`,
      rubric: rubricBreakdowns.infotainment,
    },
    {
      title: 'Wheels & Spare Rubric',
      weightLabel: `Must Have · Wt ${weights.mustHaveWeights.alloyWheels}`,
      rubric: rubricBreakdowns.wheels,
    },
    {
      title: 'Lighting Rubric',
      weightLabel: `Must Have · Wt ${weights.mustHaveWeights.ledHeadlamps}`,
      rubric: rubricBreakdowns.lighting,
    },
    {
      title: 'ADAS (Unified w/ ACC) Rubric',
      weightLabel: `Feel Good · Wt ${weights.feelGoodWeights.adas}`,
      rubric: rubricBreakdowns.adas,
    },
    {
      title: 'Electric Tailgate Rubric',
      weightLabel: `Feel Good · Wt ${weights.feelGoodWeights.electricTailgate}`,
      rubric: rubricBreakdowns.electricTailgate,
    },
  ];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Breadcrumb + Variant Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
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
            onClick={() => navigate({ view: 'car', carId: car.id })}
            className="hover:text-slate-900 cursor-pointer"
          >
            {car.brand} {car.name}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 font-medium">{variant.variantName}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => toggleCompare(variant.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              compareIds.includes(variant.id)
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400 hover:text-slate-900'
            }`}
          >
            {compareIds.includes(variant.id) ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                In Comparison
              </>
            ) : (
              <>
                <GitCompare className="w-3.5 h-3.5" aria-hidden="true" />
                + Compare
              </>
            )}
          </button>
          {!sv.isVerified && (
            <button
              type="button"
              onClick={() => navigate({ view: 'verify', variantId: variant.id })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap"
            >
              <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              Review &amp; Verify
            </button>
          )}
          {variant.sourceUrl && (
            <a
              href={variant.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              CarWale
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            </a>
          )}
          {siblingVariants.length > 1 && (
            <div className="flex items-center gap-2">
              <label htmlFor="sibling-trim-select" className="text-xs text-slate-500">
                Switch Trim:
              </label>
              <select
                id="sibling-trim-select"
                value={variant.id}
                onChange={(e) => navigate({ view: 'variant', variantId: e.target.value })}
                className="px-2.5 py-1.5 text-xs font-medium text-slate-800 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900 cursor-pointer"
              >
                {siblingVariants.map((sib) => (
                  <option key={sib.variant.id} value={sib.variant.id}>
                    {sib.variant.variantName} — ₹{sib.variant.onRoadPriceLakhs.toFixed(2)}L (
                    {sib.totalScore.toFixed(1)})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Dark Slate Variant Score Hero */}
      <section className="bg-slate-900 text-white rounded-xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="text-xs text-slate-400 flex items-center gap-2 flex-wrap">
              <span>
                {car.brand} {car.name} · {car.primarySegment} · {variant.priceBracket}
              </span>
              <span aria-hidden="true">·</span>
              {sv.isVerified ? (
                <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Verified
                </span>
              ) : (
                <span className="text-slate-400">Auto-generated (Rubric Estimate)</span>
              )}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {variant.fullName}
            </h1>
            <div className="text-xs text-slate-300 flex items-center gap-2 flex-wrap pt-1">
              <span className="font-mono tabular-nums font-semibold text-white">
                ₹{variant.onRoadPriceLakhs.toFixed(2)}L On-Road
              </span>
              <span aria-hidden="true">·</span>
              <span>{variant.powertrain}</span>
              <span aria-hidden="true">·</span>
              <span>{variant.transmission}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {variant.powerBhp} bhp / {variant.torqueNm} Nm
              </span>
              {variant.batteryKwh && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{variant.batteryKwh} kWh pack</span>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 bg-slate-800/70 border border-slate-700/80 rounded-lg p-4 shrink-0">
            <div>
              <div className="text-[11px] text-slate-400">Total Score</div>
              <div className="font-mono tabular-nums text-2xl font-bold text-emerald-400">
                {sv.totalScore.toFixed(1)}
              </div>
              <div className="text-[11px] text-slate-400">out of 100</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">
                Core Mechanicals ({weights.pillars.core}%)
              </div>
              <div className="font-mono tabular-nums text-xl font-bold text-white">
                {sv.corePct.toFixed(1)}%
              </div>
              <div className="font-mono tabular-nums text-[11px] text-slate-400">
                +{(sv.corePct * (weights.pillars.core / 100)).toFixed(1)} pts
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">
                Must Have Features ({weights.pillars.mustHave}%)
              </div>
              <div className="font-mono tabular-nums text-xl font-bold text-white">
                {sv.mustHavePct.toFixed(1)}%
              </div>
              <div className="font-mono tabular-nums text-[11px] text-slate-400">
                +{(sv.mustHavePct * (weights.pillars.mustHave / 100)).toFixed(1)} pts
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">
                Feel Good Features ({weights.pillars.feelGood}%)
              </div>
              <div className="font-mono tabular-nums text-xl font-bold text-white">
                {sv.feelGoodPct.toFixed(1)}%
              </div>
              <div className="font-mono tabular-nums text-[11px] text-slate-400">
                +{(sv.feelGoodPct * (weights.pillars.feelGood / 100)).toFixed(1)} pts
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">VFM %</div>
              <div className="font-mono tabular-nums text-xl font-bold text-sky-400">
                {sv.vfmIndex.toFixed(0)}%
              </div>
              <div className="font-mono tabular-nums text-[11px] text-slate-400">
                {sv.vfmRatio.toFixed(2)} pts/₹L
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">VFM Score (vs ln Price)</div>
              <div
                className={`font-mono tabular-nums text-xl font-bold ${
                  sv.vfmTrendScore >= 3
                    ? 'text-emerald-400'
                    : sv.vfmTrendScore <= -3
                      ? 'text-rose-400'
                      : 'text-amber-300'
                }`}
              >
                {sv.vfmTrendScore > 0 ? '+' : ''}
                {sv.vfmTrendScore.toFixed(1)}
              </div>
              <div className="font-mono tabular-nums text-[11px] text-slate-400">
                Exp {sv.expectedScore.toFixed(1)} ({sv.vfmTrendPct.toFixed(0)}%)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sheet Reviewer Note (when present from segment CSVs) */}
      {variant.reviewerNote && (
        <section className="bg-white border border-slate-200 rounded-xl px-5 py-4 space-y-1.5 text-xs">
          <div className="font-semibold text-slate-900">Sheet Reviewer Note</div>
          {variant.reviewerNote.missing && variant.reviewerNote.missing.length > 0 && (
            <p className="text-slate-700 leading-relaxed">
              <span className="font-semibold text-amber-800">Missing (NO):</span>{' '}
              {variant.reviewerNote.missing.join(', ')}
            </p>
          )}
          {variant.reviewerNote.highlights && variant.reviewerNote.highlights.length > 0 && (
            <p className="text-slate-700 leading-relaxed">
              <span className="font-semibold text-emerald-800">Includes (YES):</span>{' '}
              {variant.reviewerNote.highlights.join(', ')}
            </p>
          )}
        </section>
      )}

      {/* Complete Sub-Category Audit Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              Complete Category &amp; Sub-Category Breakdown
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              All {sv.details.length} parameters with earned points, section weight, and effective /1000 impact
            </p>
          </div>
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200">
            {(
              [
                { id: 'all', label: `All (${sv.details.length})` },
                { id: 'core', label: `Core Mechanicals (${CORE_META.length})` },
                { id: 'mustHave', label: `Must Have Features (${MUST_HAVE_META.length})` },
                { id: 'feelGood', label: `Feel Good Features (${FEEL_GOOD_META.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPillarTab(tab.id)}
                className={`px-3 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                  pillarTab === tab.id
                    ? 'bg-white text-slate-900 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-600">
                <th className="py-2.5 pl-4 pr-3">Pillar &amp; Sub-Group</th>
                <th className="py-2.5 px-3">Parameter / Feature</th>
                <th className="py-2.5 px-3">Spec / Tier Status</th>
                <th className="py-2.5 px-3 text-right">Raw /10</th>
                <th className="py-2.5 px-3 text-right">Section Pts</th>
                <th className="py-2.5 pl-3 pr-4 text-right">Eff. Wt (/1000)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredDetails.map((row) => {
                const ratio = row.maxWeightPoints > 0 ? row.earnedWeightPoints / row.maxWeightPoints : 0;
                const pillarLabel =
                  row.pillar === 'core'
                    ? 'Core Mechanicals'
                    : row.pillar === 'mustHave'
                      ? 'Must Have Features'
                      : 'Feel Good Features';
                return (
                  <tr key={row.key} className="hover:bg-slate-50/80">
                    <td className="py-2.5 pl-4 pr-3 text-slate-500 whitespace-nowrap">
                      <span className="font-semibold text-slate-700">{pillarLabel}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{row.subGroup}</span>
                    </td>
                    <td className="py-2.5 px-3 font-medium text-slate-900">
                      {row.label}
                      {row.isRubric && (
                        <span className="ml-1.5 text-[11px] text-slate-400 font-normal">
                          · Rubric
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3">
                      <span
                        className={
                          ratio >= 0.8
                            ? 'text-emerald-700 font-medium'
                            : ratio > 0
                              ? 'text-amber-700 font-medium'
                              : 'text-slate-400'
                        }
                      >
                        {row.statusLabel}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700">
                      {row.rawScoreOutOf10.toFixed(1)}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-slate-900">
                      {row.earnedWeightPoints.toFixed(1)}{' '}
                      <span className="text-slate-400 font-normal">/ {row.maxWeightPoints}</span>
                    </td>
                    <td className="py-2.5 pl-3 pr-4 text-right font-mono tabular-nums text-slate-600">
                      {row.effectiveWeightPer1000.toFixed(1)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              {pillarTab === 'all' ? (
                <tr className="bg-slate-50 border-t-2 border-slate-900 text-xs font-bold text-slate-900">
                  <td className="py-3 pl-4 pr-3 whitespace-nowrap">Total Score</td>
                  <td className="py-3 px-3">
                    Weighted ({weights.pillars.core}:{weights.pillars.mustHave}:{weights.pillars.feelGood})
                  </td>
                  <td className="py-3 px-3 font-mono tabular-nums font-medium text-slate-600">
                    Core {sv.corePct.toFixed(1)}% · MH {sv.mustHavePct.toFixed(1)}% · FG {sv.feelGoodPct.toFixed(1)}%
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-500">
                    {(sv.totalScore / 10).toFixed(2)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-sm text-emerald-700 whitespace-nowrap">
                    {sv.totalScore.toFixed(2)}{' '}
                    <span className="text-xs font-normal text-slate-500">/ 100</span>
                  </td>
                  <td className="py-3 pl-3 pr-4 text-right font-mono tabular-nums text-slate-900">
                    {breakdownTotals.eff.toFixed(1)}
                  </td>
                </tr>
              ) : (
                <tr className="bg-slate-50 border-t-2 border-slate-900 text-xs font-bold text-slate-900">
                  <td className="py-3 pl-4 pr-3 whitespace-nowrap">
                    {pillarTab === 'core'
                      ? 'Core Total'
                      : pillarTab === 'mustHave'
                        ? 'Must Have Total'
                        : 'Feel Good Total'}
                  </td>
                  <td className="py-3 px-3">{filteredDetails.length} parameters</td>
                  <td className="py-3 px-3 font-mono tabular-nums font-medium text-slate-600">
                    {(pillarTab === 'core'
                      ? sv.corePct
                      : pillarTab === 'mustHave'
                        ? sv.mustHavePct
                        : sv.feelGoodPct
                    ).toFixed(2)}
                    % of pillar max
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700">
                    {(breakdownTotals.max > 0 ? (breakdownTotals.earned / breakdownTotals.max) * 10 : 0).toFixed(2)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-sm text-slate-900 whitespace-nowrap">
                    {breakdownTotals.earned.toFixed(1)}{' '}
                    <span className="text-xs font-normal text-slate-500">/ {breakdownTotals.max}</span>
                  </td>
                  <td className="py-3 pl-3 pr-4 text-right font-mono tabular-nums text-slate-900">
                    {breakdownTotals.eff.toFixed(1)}
                  </td>
                </tr>
              )}
            </tfoot>
          </table>
        </div>
      </section>

      {/* Collapsible Standardized Rubric & Formula Traces (collapsed by default) */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div
          role="button"
          tabIndex={0}
          aria-expanded={rubricsOpen}
          onClick={() => setRubricsOpen((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setRubricsOpen((prev) => !prev);
            }
          }}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer select-none"
        >
          <div className="flex items-start gap-2.5 min-w-0">
            {rubricsOpen ? (
              <ChevronDown className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
            ) : (
              <ChevronRight className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
            )}
            <div className="min-w-0">
              <h2 className="font-display text-base font-bold text-slate-900">
                Standardized Rubric &amp; Formula Traces (0–10 Scale)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {sv.isVerified
                  ? 'Verified scores are preserved in the breakdown table above. Expand to inspect matching rubric formulas.'
                  : 'Expand to inspect the rule-based formula traces feeding into Core, Must Have, and Feel Good pillars.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              navigate({ view: 'reference' });
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 underline cursor-pointer shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5" />
            View Full Rubrics
          </button>
        </div>

        {rubricsOpen && (
          <div className="p-4 sm:p-5 pt-0 border-t border-slate-100 bg-slate-50/40">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pt-4">
              {/* Reliability & Peace of Mind Trace */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-100">
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">
                      Reliability &amp; Peace of Mind
                    </h3>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Core · Wt {weights.coreWeights.reliability}
                    </div>
                  </div>
                  <span className="font-mono tabular-nums text-base font-bold text-slate-900">
                    {reliabilityTrace.score.toFixed(2)} / 10
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-600">Brand ({reliabilityTrace.brandReason})</span>
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      {reliabilityTrace.brandScore.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-600">Engine ({reliabilityTrace.engineReason})</span>
                    <span
                      className={`font-mono tabular-nums font-semibold ${
                        reliabilityTrace.engineModifier < 0 ? 'text-red-700' : 'text-slate-600'
                      }`}
                    >
                      {reliabilityTrace.engineModifier > 0 ? '+' : ''}
                      {reliabilityTrace.engineModifier.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-600">Gearbox ({reliabilityTrace.gearboxReason})</span>
                    <span
                      className={`font-mono tabular-nums font-semibold ${
                        reliabilityTrace.gearboxModifier < 0 ? 'text-red-700' : 'text-slate-600'
                      }`}
                    >
                      {reliabilityTrace.gearboxModifier > 0 ? '+' : ''}
                      {reliabilityTrace.gearboxModifier.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Engine Performance Trace */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-100">
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">
                      Engine Performance
                    </h3>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Core · Wt {weights.coreWeights.enginePerformance}
                    </div>
                  </div>
                  <span className="font-mono tabular-nums text-base font-bold text-slate-900">
                    {enginePerformanceTrace.score.toFixed(2)} / 10
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-600">{variant.powerBhp} bhp × 0.028</span>
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      +{enginePerformanceTrace.bhpContribution.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-600">{variant.torqueNm} Nm × 0.018</span>
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      +{enginePerformanceTrace.torqueContribution.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-600">
                      Transmission ({enginePerformanceTrace.transmissionReason})
                    </span>
                    <span
                      className={`font-mono tabular-nums font-semibold ${
                        enginePerformanceTrace.transmissionModifier > 0
                          ? 'text-emerald-700'
                          : enginePerformanceTrace.transmissionModifier < 0
                            ? 'text-red-700'
                            : 'text-slate-600'
                      }`}
                    >
                      {enginePerformanceTrace.transmissionModifier >= 0 ? '+' : ''}
                      {enginePerformanceTrace.transmissionModifier.toFixed(2)}
                    </span>
                  </div>
                  {enginePerformanceTrace.cngModifier !== 0 && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-600">CNG Mod ({enginePerformanceTrace.cngReason})</span>
                      <span className="font-mono tabular-nums font-semibold text-red-700">
                        {enginePerformanceTrace.cngModifier.toFixed(2)}
                      </span>
                    </div>
                  )}
                  {enginePerformanceTrace.brandModifier !== 0 && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-600">Brand Mod ({enginePerformanceTrace.brandReason})</span>
                      <span className="font-mono tabular-nums font-semibold text-emerald-700">
                        {enginePerformanceTrace.brandModifier >= 0 ? '+' : ''}
                        {enginePerformanceTrace.brandModifier.toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Transmission Rubric Trace */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-100">
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">Transmission Rubric</h3>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Core · Wt {weights.coreWeights.transmission}
                    </div>
                  </div>
                  <span className="font-mono tabular-nums text-base font-bold text-slate-900">
                    {transmissionTrace.score.toFixed(2)} / 10
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-600">Type: {transmissionTrace.label}</span>
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      {transmissionTrace.displayScore.toFixed(1)}
                    </span>
                  </div>
                  {transmissionTrace.note && (
                    <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                      {transmissionTrace.note}
                    </div>
                  )}
                </div>
              </div>

              {/* Fuel Efficiency Trace */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-100">
                  <div>
                    <h3 className="text-xs font-bold text-slate-900">
                      Real-World Fuel Efficiency Formula
                    </h3>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Core · Wt {weights.coreWeights.fuelEfficiency}
                    </div>
                  </div>
                  <span className="font-mono tabular-nums text-base font-bold text-slate-900">
                    {fuelEfficiencyTrace.score.toFixed(2)} / 10
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-600">Powertrain Base ({fuelEfficiencyTrace.baseReason})</span>
                    <span className="font-mono tabular-nums font-semibold text-slate-900">
                      {fuelEfficiencyTrace.baseScore.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-600">Brand ({fuelEfficiencyTrace.brandReason})</span>
                    <span
                      className={`font-mono tabular-nums font-semibold ${
                        fuelEfficiencyTrace.brandModifier > 0
                          ? 'text-emerald-700'
                          : fuelEfficiencyTrace.brandModifier < 0
                            ? 'text-red-700'
                            : 'text-slate-600'
                      }`}
                    >
                      {fuelEfficiencyTrace.brandModifier >= 0 ? '+' : ''}
                      {fuelEfficiencyTrace.brandModifier.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-600">
                      Transmission ({fuelEfficiencyTrace.transmissionReason})
                    </span>
                    <span
                      className={`font-mono tabular-nums font-semibold ${
                        fuelEfficiencyTrace.transmissionModifier > 0
                          ? 'text-emerald-700'
                          : fuelEfficiencyTrace.transmissionModifier < 0
                            ? 'text-red-700'
                            : 'text-slate-600'
                      }`}
                    >
                      {fuelEfficiencyTrace.transmissionModifier >= 0 ? '+' : ''}
                      {fuelEfficiencyTrace.transmissionModifier.toFixed(2)}
                    </span>
                  </div>
                  {fuelEfficiencyTrace.clampedReason && (
                    <div className="pt-1.5 border-t border-slate-100 text-[11px] text-amber-700 font-medium">
                      Guardrail applied: {fuelEfficiencyTrace.clampedReason} (raw{' '}
                      {fuelEfficiencyTrace.unclamped.toFixed(2)})
                    </div>
                  )}
                </div>
              </div>

              {/* Other 5 Rubrics */}
              {rubricCards.map((card) => (
                <div
                  key={card.title}
                  className="bg-white border border-slate-200 rounded-xl p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-100">
                    <div>
                      <h3 className="text-xs font-bold text-slate-900">{card.title}</h3>
                      <div className="text-[11px] text-slate-500 mt-0.5">{card.weightLabel}</div>
                    </div>
                    <span className="font-mono tabular-nums text-base font-bold text-slate-900">
                      {card.rubric.score.toFixed(2)} / 10
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    {card.rubric.items.map((item) => (
                      <div key={item.label} className="flex items-start justify-between gap-2">
                        <div className="text-slate-600">
                          <span className="font-medium text-slate-800">{item.label}:</span>{' '}
                          {item.selection}
                        </div>
                        <span
                          className={`font-mono tabular-nums font-semibold shrink-0 ${
                            item.points < 0 ? 'text-red-700' : 'text-slate-900'
                          }`}
                        >
                          {item.points > 0 ? `+${item.points.toFixed(2)}` : item.points.toFixed(2)}
                        </span>
                      </div>
                    ))}
                    {card.rubric.floorApplied && (
                      <div className="pt-1.5 border-t border-slate-100 text-[11px] text-amber-700 font-medium">
                        Floored at 1.00 minimum per Wheels rubric
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
