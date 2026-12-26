import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  Calculator,
  Check,
  Pencil,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { useScoring } from '../context/ScoringContext';
import {
  BUILT_IN_PRESETS,
  scoreAllVariantsWithRegression,
} from '../engine/scoring';
import { WeightReferenceTables } from './WeightReferenceTables';
import {
  buildQuizWeights,
  DEFAULT_QUIZ_ANSWERS,
  isDryClutchDct,
  QuizAnswers,
  QuizBudgetId,
  QuizDriveEnvId,
  QuizFeaturesId,
  QuizGearboxPref,
  QuizGoalId,
  QuizPassengersId,
  QuizRunningId,
  QuizTradeoffId,
} from '../engine/quizWeights';
import {
  CoreKey,
  FeelGoodKey,
  MustHaveKey,
  PillarWeights,
  Segment,
  WeightConfig,
} from '../types/car';

function sliderFillStyle(value: number, min: number, max: number): React.CSSProperties {
  const span = Math.max(1, max - min);
  const pct = Math.max(0, Math.min(100, ((value - min) / span) * 100));
  return {
    background: `linear-gradient(to right, #0f172a 0%, #0f172a ${pct}%, #e2e8f0 ${pct}%, #e2e8f0 100%)`,
  };
}

function rebalancePillars(
  current: PillarWeights,
  key: keyof PillarWeights,
  rawVal: number
): PillarWeights {
  const clamped = Math.max(0, Math.min(100, Math.round(rawVal)));
  const remaining = 100 - clamped;
  const others = (['core', 'mustHave', 'feelGood'] as const).filter((k) => k !== key);
  const otherSum = others.reduce((acc, k) => acc + current[k], 0);
  const next: PillarWeights = { ...current, [key]: clamped };
  if (otherSum <= 0) {
    next[others[0]] = Math.floor(remaining / 2);
    next[others[1]] = remaining - next[others[0]];
  } else {
    const first = Math.round((current[others[0]] / otherSum) * remaining);
    next[others[0]] = first;
    next[others[1]] = remaining - first;
  }
  return next;
}

function formatTrendDelta(val: number): string {
  const rounded = Math.round(val * 10) / 10;
  return `${rounded >= 0 ? '+' : ''}${rounded.toFixed(1)}`;
}

const TOTAL_STEPS = 7;

const GOAL_OPTIONS: { id: QuizGoalId; title: string; desc: string }[] = [
  {
    id: 'balanced',
    title: 'Balanced All-Rounder',
    desc: 'Even mix of reliability, comfort, drive feel, and everyday features.',
  },
  {
    id: 'city',
    title: 'Easy City Commuter',
    desc: 'Stress-free traffic driving, smooth automatics, and tight-spot cameras.',
  },
  {
    id: 'mileage',
    title: 'Mileage & Peace of Mind',
    desc: 'Low running costs, proven dependability, and minimal workshop headaches.',
  },
  {
    id: 'performance',
    title: 'Enthusiast Drive',
    desc: 'Stronger engines, sharper high-speed poise, and engaging dynamics.',
  },
  {
    id: 'luxe',
    title: 'Features & Cabin Tech',
    desc: 'Modern screens, sunroofs, ventilated seats, and ADAS convenience.',
  },
];

const DRIVE_ENV_OPTIONS: { id: QuizDriveEnvId; title: string; desc: string }[] = [
  {
    id: 'city',
    title: 'Mostly City Traffic (70/30)',
    desc: 'Daily commutes, bumper-to-bumper crawls, and occasional highway runs.',
  },
  {
    id: 'mixed',
    title: 'Mixed City & Highway (50/50)',
    desc: 'Weekday town runs paired evenly with regular expressway trips.',
  },
  {
    id: 'highway',
    title: 'Highway & Hill Trips (30/70)',
    desc: 'Long distances where stability, overtaking power, and headlamps count.',
  },
  {
    id: 'rough',
    title: 'Rough Roads & Speed Breakers',
    desc: 'Broken patches, monsoons, and rural stretches needing clearance.',
  },
];

const RUNNING_OPTIONS: { id: QuizRunningId; title: string; desc: string }[] = [
  {
    id: 'under_800',
    title: '< 800 km / month',
    desc: 'Light usage—mostly short weekday drives and weekend errands.',
  },
  {
    id: '800_1500',
    title: '800 – 1,500 km / month',
    desc: 'Regular daily commuting with steady monthly mileage.',
  },
  {
    id: '1500_plus',
    title: '1,500+ km / month',
    desc: 'Heavy running where fuel cost savings pay back quickly.',
  },
];

const PASSENGER_OPTIONS: { id: QuizPassengersId; title: string; desc: string }[] = [
  {
    id: 'solo',
    title: 'Mostly Solo or Couple',
    desc: 'Prioritize front-seat ergonomics and driving feel over the rear bench.',
  },
  {
    id: 'small_family',
    title: 'Small Family (3–4)',
    desc: 'Balanced rear legroom, ride comfort, and practical weekend boot space.',
  },
  {
    id: 'full_family',
    title: 'Full Family (5+)',
    desc: 'Wide rear seat, generous headroom, AC vents, and larger luggage space.',
  },
];

const TRADEOFF_OPTIONS: { id: QuizTradeoffId; title: string; desc: string }[] = [
  {
    id: 'reliability',
    title: 'Reliability',
    desc: 'Pins Reliability & Peace of Mind at the top of Core Mechanicals.',
  },
  {
    id: 'efficiency',
    title: 'Real-World Mileage',
    desc: 'Pins Fuel Efficiency at 100 to reward frugal powertrains.',
  },
  {
    id: 'safety',
    title: 'Safety',
    desc: 'Pins safety rating at 100 and boosts discs, hill assist, TPMS, visibility & ADAS.',
  },
  {
    id: 'comfort',
    title: 'Ride quality & Cabin experience',
    desc: 'Prioritizes suspension, NVH, interior quality, and must-have cabin features.',
  },
  {
    id: 'performance',
    title: 'Performance & Handling',
    desc: 'Lifts engine performance, stability, and paddle shifters.',
  },
];

const FEATURE_OPTIONS: { id: QuizFeaturesId; title: string; desc: string }[] = [
  {
    id: 'essentials',
    title: 'Just the Essentials',
    desc: 'Keep fundamentals dominant and trim weight on sunroofs and flash tech.',
  },
  {
    id: 'sweet_spot',
    title: 'Smart Sweet Spot',
    desc: 'Reward useful daily features without overshadowing core driving quality.',
  },
  {
    id: 'tech_luxe',
    title: 'Love Modern Tech',
    desc: 'Give extra influence to ADAS, ventilated seats, sunroofs, and dual-zone AC.',
  },
];

const BUDGET_OPTIONS: { id: QuizBudgetId; label: string; min: number | null; max: number | null }[] = [
  { id: 'All', label: 'Any Budget', min: null, max: null },
  { id: 'under-8', label: 'Under ₹8L', min: null, max: 8 },
  { id: '8-10', label: '₹8 – 10L', min: 8, max: 10 },
  { id: '10-12', label: '₹10 – 12L', min: 10, max: 12 },
  { id: '12-15', label: '₹12 – 15L', min: 12, max: 15 },
  { id: '15-20', label: '₹15 – 20L', min: 15, max: 20 },
  { id: '20-25', label: '₹20 – 25L', min: 20, max: 25 },
  { id: '25-plus', label: '₹25L+', min: 25, max: null },
];

const SEGMENT_OPTIONS: ('All' | Segment)[] = [
  'All',
  'Micro SUV',
  'Sub-Compact SUV',
  'Compact/Midsize SUV',
  'EV',
  '7-Seater',
  'Sedan',
  'Hatchback',
];

const GEARBOX_OPTIONS: { id: QuizGearboxPref; label: string }[] = [
  { id: 'any', label: 'Any Gearbox' },
  { id: 'auto', label: 'Automatic Only' },
  { id: 'manual', label: 'Manual Only' },
];

function matchesBudget(priceLakhs: number, budgetId: QuizBudgetId): boolean {
  if (budgetId === 'All') return true;
  const opt = BUDGET_OPTIONS.find((b) => b.id === budgetId);
  if (!opt) return true;
  if (opt.min !== null && priceLakhs < opt.min) return false;
  if (opt.max !== null && priceLakhs >= opt.max) return false;
  return true;
}

function formatBudgetShort(budgetId: QuizBudgetId): string {
  return BUDGET_OPTIONS.find((b) => b.id === budgetId)?.label ?? 'Any Budget';
}

export const HomeView: React.FC = () => {
  const {
    weights,
    allVariants,
    allCarsById,
    rubricTiers,
    variantOverrides,
    verifiedOnly,
    applyPreset,
    applyCustomWeights,
    markOnboardingSeen,
    setPendingDashboardFilters,
    setSavePresetModalOpen,
    navigate,
  } = useScoring();

  const [answers, setAnswers] = useState<QuizAnswers>(DEFAULT_QUIZ_ANSWERS);
  const [step, setStep] = useState<number>(1);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [isEditingFromResults, setIsEditingFromResults] = useState<boolean>(false);
  const [highlightScoring, setHighlightScoring] = useState<boolean>(false);
  const [isFineTuning, setIsFineTuning] = useState<boolean>(false);
  const [customDraftWeights, setCustomDraftWeights] = useState<WeightConfig | null>(null);
  const [highlightRefSheet, setHighlightRefSheet] = useState<boolean>(false);
  const quizRef = useRef<HTMLElement>(null);
  const howScoringRef = useRef<HTMLElement>(null);
  const refSheetRef = useRef<HTMLDivElement>(null);

  const highlightTimerRef = useRef<number | null>(null);
  const refSheetTimerRef = useRef<number | null>(null);

  const scrollToHowScoring = () => {
    howScoringRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setHighlightScoring(true);
    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightScoring(false);
      highlightTimerRef.current = null;
    }, 2400);
  };

  const scrollToFineTuneSheet = () => {
    setIsFineTuning(true);
    refSheetRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setHighlightRefSheet(true);
    if (refSheetTimerRef.current !== null) {
      window.clearTimeout(refSheetTimerRef.current);
    }
    refSheetTimerRef.current = window.setTimeout(() => {
      setHighlightRefSheet(false);
      refSheetTimerRef.current = null;
    }, 2400);
  };

  const quizResult = useMemo(() => buildQuizWeights(answers), [answers]);
  const baseRefWeights = showResults ? quizResult.weights : weights;
  const activeRefWeights = customDraftWeights ?? baseRefWeights;

  const updateDraftPillar = (key: keyof PillarWeights, value: number) => {
    setCustomDraftWeights((prev) => {
      const base = prev ?? baseRefWeights;
      return {
        ...base,
        pillars: rebalancePillars(base.pillars, key, value),
      };
    });
  };

  const updateDraftCore = (key: CoreKey, value: number) => {
    setCustomDraftWeights((prev) => {
      const base = prev ?? baseRefWeights;
      return {
        ...base,
        coreWeights: { ...base.coreWeights, [key]: value },
      };
    });
  };

  const updateDraftMustHave = (key: MustHaveKey, value: number) => {
    setCustomDraftWeights((prev) => {
      const base = prev ?? baseRefWeights;
      return {
        ...base,
        mustHaveWeights: { ...base.mustHaveWeights, [key]: value },
      };
    });
  };

  const updateDraftFeelGood = (key: FeelGoodKey, value: number) => {
    setCustomDraftWeights((prev) => {
      const base = prev ?? baseRefWeights;
      return {
        ...base,
        feelGoodWeights: { ...base.feelGoodWeights, [key]: value },
      };
    });
  };

  // Compute live Top 5 distinct matching cars (highest-scoring trim per car)
  const previewMatches = useMemo(() => {
    const { scoredVariants } = scoreAllVariantsWithRegression(
      allVariants,
      allCarsById,
      activeRefWeights,
      rubricTiers,
      variantOverrides
    );

    const filterList = (
      list: typeof scoredVariants,
      strictPowertrain: boolean,
      allowDryDctOverride = false
    ) =>
      list
        .filter((sv) => {
          if (answers.segment !== 'All' && !sv.car.segments.includes(answers.segment)) {
            return false;
          }
          if (!matchesBudget(sv.variant.onRoadPriceLakhs, answers.budget)) {
            return false;
          }
          if (
            strictPowertrain &&
            quizResult.recommendedPowertrains.length > 0 &&
            !quizResult.recommendedPowertrains.includes(sv.variant.powertrain)
          ) {
            return false;
          }
          if (
            strictPowertrain &&
            !allowDryDctOverride &&
            quizResult.avoidDryDct &&
            isDryClutchDct(sv.variant)
          ) {
            return false;
          }
          if (strictPowertrain && quizResult.exclude7Seaters && sv.car.segments.includes('7-Seater')) {
            return false;
          }
          if (strictPowertrain && quizResult.excludeLowReliability) {
            const rel = sv.details.find((d) => d.key === 'reliability')?.rawScoreOutOf10 ?? 0;
            if (rel < 7) return false;
          }
          if (
            quizResult.transmissions.length > 0 &&
            !quizResult.transmissions.includes(sv.variant.transmission)
          ) {
            return false;
          }
          return true;
        })
        .sort((a, b) => b.totalScore - a.totalScore);

    const pickUniqueCars = (list: typeof scoredVariants) => {
      const seen = new Set<string>();
      const unique: typeof scoredVariants = [];
      for (const sv of list) {
        if (!seen.has(sv.car.id)) {
          seen.add(sv.car.id);
          unique.push(sv);
        }
      }
      return unique;
    };

    const basePool = verifiedOnly
      ? scoredVariants.filter((sv) => sv.isVerified)
      : scoredVariants;

    const strictScoped = pickUniqueCars(filterList(basePool, true));
    if (strictScoped.length > 0) {
      return {
        topMatches: strictScoped.slice(0, 5),
        totalCount: strictScoped.length,
        fallbackReason: null as string | null,
      };
    }

    // Fallback 1: broaden to all catalog entries while keeping recommended powertrain & dry-DCT rules
    if (verifiedOnly) {
      const strictBroader = pickUniqueCars(filterList(scoredVariants, true));
      if (strictBroader.length > 0) {
        return {
          topMatches: strictBroader.slice(0, 5),
          totalCount: strictBroader.length,
          fallbackReason:
            'No verified-only variants matched this exact combo, so showing matches across the full catalog.',
        };
      }
    }

    // Fallback 2: include dry-clutch DCT with a warning if no CVT/TC/wet-DCT matched
    if (quizResult.avoidDryDct) {
      const withDryDct = pickUniqueCars(filterList(scoredVariants, true, true));
      if (withDryDct.length > 0) {
        return {
          topMatches: withDryDct.slice(0, 5),
          totalCount: withDryDct.length,
          fallbackReason:
            'No CVT, TC, or wet-clutch DCT options matched your filters—including dry-clutch DCT variants below. Be mindful of clutch heat in heavy stop-go traffic.',
        };
      }
    }

    // Fallback 3: relax recommended powertrain filter if budget/segment combo has none
    const relaxed = pickUniqueCars(filterList(scoredVariants, false, true));
    if (relaxed.length > 0) {
      return {
        topMatches: relaxed.slice(0, 5),
        totalCount: relaxed.length,
        fallbackReason: `No ${quizResult.recommendedPowertrainLabel} variants matched your selected budget/segment, so showing top overall matches instead.`,
      };
    }

    return { topMatches: [], totalCount: 0, fallbackReason: null as string | null };
  }, [
    allVariants,
    allCarsById,
    activeRefWeights,
    quizResult.transmissions,
    quizResult.recommendedPowertrains,
    quizResult.recommendedPowertrainLabel,
    quizResult.avoidDryDct,
    quizResult.exclude7Seaters,
    quizResult.excludeLowReliability,
    rubricTiers,
    variantOverrides,
    answers.segment,
    answers.budget,
    verifiedOnly,
  ]);

  const scrollToQuiz = () => {
    setShowResults(false);
    quizRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSkipToDashboard = () => {
    markOnboardingSeen();
    navigate({ view: 'dashboard' });
  };

  const handleSelectPresetShortcut = (presetId: string) => {
    applyPreset(presetId);
    markOnboardingSeen();
    navigate({ view: 'dashboard' });
  };

  const toggleTradeoff = (id: QuizTradeoffId) => {
    setAnswers((prev) => {
      if (prev.tradeoffs.includes(id)) {
        return { ...prev, tradeoffs: prev.tradeoffs.filter((t) => t !== id) };
      }
      if (prev.tradeoffs.length >= 2) {
        return { ...prev, tradeoffs: [prev.tradeoffs[1], id] };
      }
      return { ...prev, tradeoffs: [...prev.tradeoffs, id] };
    });
  };

  const buildSummaryLabel = (): string => {
    const parts = [quizResult.basePresetName];
    if (quizResult.recommendedPowertrainLabel) parts.push(quizResult.recommendedPowertrainLabel);
    if (answers.budget !== 'All') parts.push(formatBudgetShort(answers.budget));
    if (answers.segment !== 'All') parts.push(answers.segment);
    if (answers.gearbox === 'auto') parts.push('Automatic');
    if (answers.gearbox === 'manual') parts.push('Manual');
    return parts.join(' · ');
  };

  const handleApplyAndExplore = (options?: { focusWeights?: boolean; openSave?: boolean }) => {
    applyCustomWeights(activeRefWeights, {
      presetId: null,
      label: customDraftWeights
        ? `Custom ${quizResult.basePresetName} profile`
        : `Matched ${quizResult.basePresetName} profile`,
    });
    setPendingDashboardFilters({
      segment: answers.segment,
      pricePreset: answers.budget,
      powertrains: quizResult.recommendedPowertrains,
      transmissions: quizResult.transmissions,
      excludeDryDct: quizResult.avoidDryDct,
      exclude7Seaters: quizResult.exclude7Seaters,
      excludeLowReliability: quizResult.excludeLowReliability,
      cautionNote: quizResult.cautionNotes.join(' '),
      focusWeights: options?.focusWeights,
      summaryLabel: buildSummaryLabel(),
    });
    markOnboardingSeen();
    navigate({ view: 'dashboard' });
    if (options?.openSave) {
      setTimeout(() => setSavePresetModalOpen(true), 50);
    }
  };

  const handleGoToDashboardFromSheet = () => {
    if (showResults) {
      handleApplyAndExplore();
      return;
    }
    if (customDraftWeights) {
      applyCustomWeights(customDraftWeights, { presetId: null });
    }
    markOnboardingSeen();
    navigate({ view: 'dashboard' });
  };

  const openStepToEdit = (targetStep: number) => {
    setCustomDraftWeights(null);
    setStep(targetStep);
    setIsEditingFromResults(true);
    setShowResults(false);
    quizRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleReturnToResults = () => {
    setCustomDraftWeights(null);
    setIsEditingFromResults(false);
    setShowResults(true);
  };

  const handleRetake = () => {
    setAnswers(DEFAULT_QUIZ_ANSWERS);
    setCustomDraftWeights(null);
    setIsFineTuning(false);
    setIsEditingFromResults(false);
    setStep(1);
    setShowResults(false);
    quizRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const progressPct = showResults ? 100 : (step / TOTAL_STEPS) * 100;

  return (
    <div className="bg-slate-50">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-16 space-y-16">
        {/* Split Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold tracking-wider uppercase text-emerald-700">
              Weighted Car Scoring Studio · Indian Market
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.08] [text-wrap:balance]">
              Rank Indian cars around how you actually drive
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Answer 7 quick questions about your driving mix, monthly running, family, and
              trade-offs. AutoMetric recommends the right powertrain and turns your priorities into
              transparent scoring weights you can fine-tune anytime.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={scrollToQuiz}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              >
                Start Preference Quiz
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleSkipToDashboard}
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              >
                Skip to Dashboard
              </button>
            </div>
          </div>

          {/* Visual Scoring Formula Preview */}
          <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 sm:p-7 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
              <span className="text-xs font-medium text-slate-400">How one car score adds up</span>
              <span className="font-mono tabular-nums text-xs text-emerald-400">Total / 100</span>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-white">Example Pillar Split</span>
                <span className="font-mono tabular-nums text-sm font-bold text-slate-200">
                  70 : 20 : 10
                </span>
              </div>
              <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-800">
                <div className="h-full bg-emerald-500" style={{ width: '70%' }} />
                <div className="h-full bg-sky-400" style={{ width: '20%' }} />
                <div className="h-full bg-amber-400" style={{ width: '10%' }} />
              </div>
              <div className="grid grid-cols-3 gap-2 text-[11px] text-slate-300 pt-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span>Core 70%</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-sky-400 shrink-0" />
                  <span>Must Have 20%</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                  <span>Feel Good 10%</span>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-4 space-y-3">
              <div className="text-xs text-slate-400">Fixed sub-category scales inside each pillar</div>
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-200">Core Mechanicals (14 items)</span>
                  <span className="font-mono tabular-nums text-slate-300">0 – 100</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-200">Must Have Features (23 items)</span>
                  <span className="font-mono tabular-nums text-slate-300">0 – 50</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-200">Feel Good Features (22 items)</span>
                  <span className="font-mono tabular-nums text-slate-300">0 – 50</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
                A slider at <span className="font-mono text-slate-200">100</span> counts twice as
                much as <span className="font-mono text-slate-200">50</span> inside the same pillar.
                Set any item to <span className="font-mono text-slate-200">0</span> to ignore it.
              </p>
            </div>
          </div>
        </section>

        {/* 7-Step Interactive Preference Questionnaire */}
        <section
          ref={quizRef}
          id="preference-quiz"
          className="scroll-mt-20 bg-white border border-slate-200 rounded-2xl overflow-hidden"
        >
          {/* Progress header */}
          <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-slate-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                  {showResults ? 'Your personalized scoring profile' : 'Find your buyer profile'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  {showResults
                    ? quizResult.summaryLine
                    : `Step ${step} of ${TOTAL_STEPS} · Takes under a minute`}
                </p>
              </div>
              {!showResults && (
                <button
                  type="button"
                  onClick={handleReturnToResults}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  {isEditingFromResults ? 'Back to Results' : 'Skip to result'}
                </button>
              )}
            </div>

            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {!showResults ? (
              <div className="space-y-8">
                {/* Step 1: Primary Goal */}
                {step === 1 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        What matters most in your next car?
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        We start from the closest built-in profile, then refine it using your next
                        answers.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {GOAL_OPTIONS.map((opt) => {
                        const selected = answers.goal === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setAnswers((p) => ({ ...p, goal: opt.id }))}
                            className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                              selected
                                ? 'border-slate-900 bg-slate-900 text-white'
                                : 'border-slate-200 bg-white hover:border-slate-400 text-slate-900'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold">{opt.title}</span>
                              {selected && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                            </div>
                            <p
                              className={`text-xs mt-1.5 leading-relaxed ${
                                selected ? 'text-slate-300' : 'text-slate-500'
                              }`}
                            >
                              {opt.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 2: Driving Environment */}
                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        Where will you do most of your driving?
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        Tunes suspension, ground clearance, camera visibility, and highway stability.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {DRIVE_ENV_OPTIONS.map((opt) => {
                        const selected = answers.driveEnv === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setAnswers((p) => ({ ...p, driveEnv: opt.id }))}
                            className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                              selected
                                ? 'border-slate-900 bg-slate-900 text-white'
                                : 'border-slate-200 bg-white hover:border-slate-400 text-slate-900'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold">{opt.title}</span>
                              {selected && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                            </div>
                            <p
                              className={`text-xs mt-1.5 leading-relaxed ${
                                selected ? 'text-slate-300' : 'text-slate-500'
                              }`}
                            >
                              {opt.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 3: Monthly Running */}
                {step === 3 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        What is your typical monthly running?
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        Combined with where you drive, this guides whether NA Petrol, Turbo,
                        Hybrid, EV, CNG, or Diesel fits best.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {RUNNING_OPTIONS.map((opt) => {
                        const selected = answers.monthlyRunning === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setAnswers((p) => ({ ...p, monthlyRunning: opt.id }))}
                            className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                              selected
                                ? 'border-slate-900 bg-slate-900 text-white'
                                : 'border-slate-200 bg-white hover:border-slate-400 text-slate-900'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold font-mono tabular-nums">
                                {opt.title}
                              </span>
                              {selected && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                            </div>
                            <p
                              className={`text-xs mt-1.5 leading-relaxed ${
                                selected ? 'text-slate-300' : 'text-slate-500'
                              }`}
                            >
                              {opt.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 4: Typical Passengers */}
                {step === 4 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        Who rides with you most often?
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        Adjusts how strongly rear legroom, shoulder width, boot space, and rear AC
                        influence rankings.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {PASSENGER_OPTIONS.map((opt) => {
                        const selected = answers.passengers === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setAnswers((p) => ({ ...p, passengers: opt.id }))}
                            className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                              selected
                                ? 'border-slate-900 bg-slate-900 text-white'
                                : 'border-slate-200 bg-white hover:border-slate-400 text-slate-900'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold">{opt.title}</span>
                              {selected && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                            </div>
                            <p
                              className={`text-xs mt-1.5 leading-relaxed ${
                                selected ? 'text-slate-300' : 'text-slate-500'
                              }`}
                            >
                              {opt.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 5: Trade-offs (multi-select up to 2) */}
                {step === 5 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        Pick up to 2 non-negotiables
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        Selected {answers.tradeoffs.length} of 2 · Optional, skip if you want a
                        balanced blend.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {TRADEOFF_OPTIONS.map((opt) => {
                        const selected = answers.tradeoffs.includes(opt.id);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => toggleTradeoff(opt.id)}
                            className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                              selected
                                ? 'border-emerald-700 bg-emerald-50 text-slate-900'
                                : 'border-slate-200 bg-white hover:border-slate-400 text-slate-900'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold">{opt.title}</span>
                              <span
                                className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                  selected
                                    ? 'bg-emerald-700 border-emerald-700 text-white'
                                    : 'border-slate-300 bg-white'
                                }`}
                              >
                                {selected && <Check className="w-3 h-3" />}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                              {opt.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 6: Features & Tech Appetite */}
                {step === 6 && (
                  <div className="space-y-5">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        How much do modern features sway you?
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        Balances Core Mechanicals against Must Have and Feel Good feature pillars.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {FEATURE_OPTIONS.map((opt) => {
                        const selected = answers.features === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setAnswers((p) => ({ ...p, features: opt.id }))}
                            className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                              selected
                                ? 'border-slate-900 bg-slate-900 text-white'
                                : 'border-slate-200 bg-white hover:border-slate-400 text-slate-900'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold">{opt.title}</span>
                              {selected && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                            </div>
                            <p
                              className={`text-xs mt-1.5 leading-relaxed ${
                                selected ? 'text-slate-300' : 'text-slate-500'
                              }`}
                            >
                              {opt.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 7: Optional Budget / Segment / Gearbox */}
                {step === 7 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        Optional filters for your first shortlist
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        These pre-filter the Dashboard when you view results—you can change them
                        anytime.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <div className="text-xs font-semibold text-slate-700">On-road budget</div>
                      <div className="flex flex-wrap gap-2">
                        {BUDGET_OPTIONS.map((b) => {
                          const selected = answers.budget === b.id;
                          return (
                            <button
                              key={b.id}
                              type="button"
                              onClick={() => setAnswers((p) => ({ ...p, budget: b.id }))}
                              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                              }`}
                            >
                              {b.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div className="text-xs font-semibold text-slate-700">Body style / segment</div>
                      <div className="flex flex-wrap gap-2">
                        {SEGMENT_OPTIONS.map((seg) => {
                          const selected = answers.segment === seg;
                          return (
                            <button
                              key={seg}
                              type="button"
                              onClick={() => setAnswers((p) => ({ ...p, segment: seg }))}
                              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                              }`}
                            >
                              {seg === 'All' ? 'All Segments' : seg}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div className="text-xs font-semibold text-slate-700">Gearbox preference</div>
                      <div className="flex flex-wrap gap-2">
                        {GEARBOX_OPTIONS.map((gb) => {
                          const selected = answers.gearbox === gb.id;
                          return (
                            <button
                              key={gb.id}
                              type="button"
                              onClick={() => setAnswers((p) => ({ ...p, gearbox: gb.id }))}
                              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                              }`}
                            >
                              {gb.label}
                            </button>
                          );
                        })}
                      </div>
                      {answers.gearbox === 'manual' && (
                        <p className="text-xs text-slate-500">
                          Choosing Manual sets the Transmission penalty weight to 0 so manuals are
                          judged purely on merit.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Navigation footer */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-200">
                  <button
                    type="button"
                    disabled={step === 1}
                    onClick={() => setStep((s) => Math.max(1, s - 1))}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-35 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    Back
                  </button>

                  <div className="flex flex-wrap items-center gap-3">
                    {isEditingFromResults && step < TOTAL_STEPS && (
                      <button
                        type="button"
                        onClick={handleReturnToResults}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Back to Results
                      </button>
                    )}
                    {step < TOTAL_STEPS ? (
                      <button
                        type="button"
                        onClick={() => setStep((s) => Math.min(TOTAL_STEPS, s + 1))}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                      >
                        Next Question
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleReturnToResults}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
                      >
                        See My Matches
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              /* Personalized Results Summary */
              <div className="space-y-6">
                {/* Editable answer strip */}
                {(() => {
                  const goalLabel =
                    GOAL_OPTIONS.find((o) => o.id === answers.goal)?.title ?? answers.goal;
                  const envShort: Record<QuizDriveEnvId, string> = {
                    city: 'City (70/30)',
                    mixed: 'Mixed (50/50)',
                    highway: 'Highway (30/70)',
                    rough: 'Rough roads',
                  };
                  const runShort: Record<QuizRunningId, string> = {
                    under_800: '< 800 km/mo',
                    '800_1500': '800–1,500 km',
                    '1500_plus': '1,500+ km/mo',
                  };
                  const passShort: Record<QuizPassengersId, string> = {
                    solo: 'Solo / Couple',
                    small_family: 'Small (3–4)',
                    full_family: 'Full (5+)',
                  };
                  const tradeoffLabel =
                    answers.tradeoffs.length > 0
                      ? answers.tradeoffs
                          .map((id) => {
                            if (id === 'comfort') return 'Ride & Cabin';
                            if (id === 'performance') return 'Perf. & Handling';
                            return TRADEOFF_OPTIONS.find((o) => o.id === id)?.title ?? id;
                          })
                          .join(', ')
                      : 'None';
                  const featLabel =
                    FEATURE_OPTIONS.find((o) => o.id === answers.features)?.title ??
                    answers.features;
                  const filterParts: string[] = [];
                  if (answers.budget !== 'All') filterParts.push(formatBudgetShort(answers.budget));
                  if (answers.segment !== 'All') filterParts.push(answers.segment);
                  if (answers.gearbox === 'auto') filterParts.push('Auto');
                  if (answers.gearbox === 'manual') filterParts.push('Manual');
                  const filterLabel = filterParts.length > 0 ? filterParts.join(' · ') : 'Any';

                  const summaryItems = [
                    { stepNum: 1, label: 'Priority', value: goalLabel },
                    { stepNum: 2, label: 'Driving', value: envShort[answers.driveEnv] },
                    { stepNum: 3, label: 'Running', value: runShort[answers.monthlyRunning] },
                    { stepNum: 4, label: 'Seating', value: passShort[answers.passengers] },
                    { stepNum: 5, label: 'Must-haves', value: tradeoffLabel },
                    { stepNum: 6, label: 'Features', value: featLabel },
                    { stepNum: 7, label: 'Filters', value: filterLabel },
                  ];

                  return (
                    <div className="space-y-2 pb-5 border-b border-slate-200">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                          Your answers · click any to edit
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                        {summaryItems.map((item) => (
                          <button
                            key={item.stepNum}
                            type="button"
                            onClick={() => openStepToEdit(item.stepNum)}
                            className="group text-left px-2.5 py-2 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-slate-900 transition-colors cursor-pointer min-w-0"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[10px] font-medium text-slate-500 truncate">
                                {item.stepNum} · {item.label}
                              </span>
                              <Pencil
                                className="w-2.5 h-2.5 text-slate-300 group-hover:text-slate-700 shrink-0 transition-colors"
                                aria-hidden="true"
                              />
                            </div>
                            <div className="text-xs font-semibold text-slate-900 truncate mt-0.5">
                              {item.value}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })()}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Matched Pillar Split & Key Adjustments */}
                  <div className="lg:col-span-6 space-y-5">
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-emerald-700">
                        {customDraftWeights
                          ? `Fine-tuned · ${quizResult.basePresetName}`
                          : `Base profile · ${quizResult.basePresetName}`}
                      </div>
                      <div className="font-mono tabular-nums text-3xl font-bold text-slate-900 tracking-tight">
                        {activeRefWeights.pillars.core} : {activeRefWeights.pillars.mustHave} :{' '}
                        {activeRefWeights.pillars.feelGood}
                      </div>
                      <div className="text-xs text-slate-500">
                        Core Mechanicals : Must Have Features : Feel Good Features
                      </div>
                    </div>

                    <div className="h-3.5 w-full rounded-full overflow-hidden flex bg-slate-100">
                      <div
                        className="h-full bg-slate-900 transition-all duration-200"
                        style={{ width: `${activeRefWeights.pillars.core}%` }}
                      />
                      <div
                        className="h-full bg-emerald-600 transition-all duration-200"
                        style={{ width: `${activeRefWeights.pillars.mustHave}%` }}
                      />
                      <div
                        className="h-full bg-amber-500 transition-all duration-200"
                        style={{ width: `${activeRefWeights.pillars.feelGood}%` }}
                      />
                    </div>

                    <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-900" />
                        Core {activeRefWeights.pillars.core}%
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                        Must Have {activeRefWeights.pillars.mustHave}%
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                        Feel Good {activeRefWeights.pillars.feelGood}%
                      </span>
                    </div>

                    {/* Recommended Powertrain from driving mix × monthly running */}
                    <div className="border-t border-slate-200 pt-4 space-y-2">
                      <div className="text-xs font-semibold text-slate-700">
                        Recommended powertrain
                      </div>
                      <div className="text-sm font-bold text-slate-900">
                        {quizResult.recommendedPowertrainLabel}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {quizResult.runningRecommendationReason}
                      </p>
                      {quizResult.cautionNotes.length > 0 && (
                        <div className="space-y-1.5 pt-1">
                          {quizResult.cautionNotes.map((note) => (
                            <div
                              key={note}
                              className="flex items-start gap-2 text-[11px] text-amber-800 leading-relaxed"
                            >
                              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
                              <span>{note}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {quizResult.highlights.length > 0 && (
                      <div className="border-t border-slate-200 pt-4 space-y-2">
                        <div className="text-xs font-semibold text-slate-700">
                          What your answers tuned
                        </div>
                        <ul className="space-y-1.5">
                          {quizResult.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                            >
                              <Check className="w-3.5 h-3.5 text-emerald-700 mt-0.5 shrink-0" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Right: Live Top 5 Matching Cars Preview */}
                  <div className="lg:col-span-6 space-y-2.5 lg:border-l lg:border-slate-200 lg:pl-8">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">
                        Top 5 matching cars right now
                      </h3>
                      <span className="font-mono tabular-nums text-[11px] text-slate-500">
                        {previewMatches.totalCount} cars matched
                      </span>
                    </div>
                    {previewMatches.fallbackReason && (
                      <p className="text-[11px] text-amber-700">
                        {previewMatches.fallbackReason}
                      </p>
                    )}

                    {previewMatches.topMatches.length > 0 ? (
                      <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                        {previewMatches.topMatches.map((sv, idx) => (
                          <button
                            key={sv.car.id}
                            type="button"
                            onClick={() => {
                              applyCustomWeights(activeRefWeights, { presetId: null });
                              markOnboardingSeen();
                              navigate({ view: 'variant', variantId: sv.variant.id });
                            }}
                            className="w-full py-2.5 flex items-center justify-between gap-4 text-left hover:bg-slate-50 px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
                          >
                            <div className="min-w-0 flex items-baseline gap-3">
                              <span className="font-mono tabular-nums text-xs font-semibold text-slate-400 shrink-0">
                                #{idx + 1}
                              </span>
                              <div className="min-w-0">
                                <div className="text-sm font-bold text-slate-900 truncate">
                                  {sv.car.brand} {sv.variant.fullName}
                                </div>
                                <div className="text-xs text-slate-500 mt-0.5 truncate">
                                  ₹{sv.variant.onRoadPriceLakhs.toFixed(2)}L ·{' '}
                                  {sv.variant.powertrain} ·{' '}
                                  {sv.variant.transmission === 'e-CVT'
                                    ? 'Hybrid'
                                    : sv.variant.transmission}
                                </div>
                              </div>
                            </div>
                            <div className="text-right shrink-0">
                              <div className="font-mono tabular-nums text-base font-bold text-emerald-700">
                                {sv.totalScore.toFixed(1)}
                                <span className="text-[11px] font-normal text-slate-400">
                                  {' '}
                                  /100
                                </span>
                              </div>
                              <div
                                className={`font-mono tabular-nums text-[11px] font-semibold ${
                                  sv.vfmTrendScore >= 0 ? 'text-emerald-700' : 'text-slate-500'
                                }`}
                              >
                                VFM {formatTrendDelta(sv.vfmTrendScore)}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="py-8 text-sm text-slate-500 border-t border-b border-slate-200">
                        No cars match that exact budget, segment, and gearbox combination. Try
                        loosening a filter in Step 7 or explore all cars on the Dashboard.
                      </div>
                    )}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-200">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleApplyAndExplore()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                    >
                      Explore Ranked Cars
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={scrollToFineTuneSheet}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-900 rounded-lg transition-colors cursor-pointer"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                      Fine-Tune Weights
                    </button>
                    <button
                      type="button"
                      onClick={scrollToHowScoring}
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-emerald-700 hover:text-emerald-900 transition-colors cursor-pointer"
                    >
                      <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                      How scores are calculated
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyAndExplore({ openSave: true })}
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                      Save as Preset
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => openStepToEdit(1)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                      Edit Answers
                    </button>
                    <button
                      type="button"
                      onClick={handleRetake}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      Retake Quiz
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Ready-made profile shortcuts (moved below buyer profile quiz) */}
        <section className="border-t border-slate-200 pt-10 space-y-5">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              Or jump straight into a ready-made profile
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Click any profile to load its weights and open the ranked Dashboard right away.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {BUILT_IN_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPresetShortcut(preset.id)}
                className="text-left bg-white border border-slate-200 hover:border-slate-900 rounded-xl p-4 transition-colors cursor-pointer group flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {preset.name}
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {preset.description}
                  </p>
                </div>
                <div className="font-mono tabular-nums text-[11px] font-semibold text-slate-600 pt-2 border-t border-slate-100">
                  {preset.config.pillars.core} : {preset.config.pillars.mustHave} :{' '}
                  {preset.config.pillars.feelGood}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* How Scoring Works (with live Total Score formula & weight reference sheet) */}
        {(() => {
          const refWeights = activeRefWeights;
          const pSum =
            refWeights.pillars.core + refWeights.pillars.mustHave + refWeights.pillars.feelGood;
          const wCore = pSum > 0 ? refWeights.pillars.core / pSum : 0.7;
          const wMust = pSum > 0 ? refWeights.pillars.mustHave / pSum : 0.2;
          const wFeel = pSum > 0 ? refWeights.pillars.feelGood / pSum : 0.1;

          return (
            <section
              ref={howScoringRef}
              id="how-scoring-works"
              className={`scroll-mt-20 border rounded-2xl p-4 sm:p-5 space-y-4 bg-white ring-2 transition-colors duration-300 ${
                highlightScoring
                  ? 'border-emerald-500 ring-emerald-500/30'
                  : 'border-slate-200 ring-transparent'
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                    How scoring works in 30 seconds
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Same formula for every car, tuned solely by your priorities.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'reference' })}
                  className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-4 cursor-pointer shrink-0"
                >
                  Read full Scoring Reference
                </button>
              </div>

              {/* Step 1: The 3 Pillars */}
              <div className="space-y-2.5 border-t border-slate-100 pt-3.5">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="font-mono tabular-nums text-xs font-semibold text-emerald-700">
                    01
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">
                    3 pillars (totaling 100%)
                  </h3>
                  <span className="text-xs text-slate-500">
                    — Right now yours is{' '}
                    <span className="font-mono tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                      {refWeights.pillars.core}% / {refWeights.pillars.mustHave}% /{' '}
                      {refWeights.pillars.feelGood}%
                    </span>
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="bg-slate-50/70 border border-slate-200/80 rounded-lg px-3.5 py-2.5 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900">Core Mechanicals</span>
                      <span className="font-mono tabular-nums text-xs font-semibold text-slate-700">
                        {refWeights.pillars.core}%
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      Drive, reliability, ride &amp; space — e.g. Engine, Mileage, Safety, Legroom, Boot.
                    </p>
                  </div>

                  <div className="bg-slate-50/70 border border-slate-200/80 rounded-lg px-3.5 py-2.5 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900">Must Have Features</span>
                      <span className="font-mono tabular-nums text-xs font-semibold text-emerald-700">
                        {refWeights.pillars.mustHave}%
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      Everyday usability &amp; safety — e.g. 360° Camera, Rear AC, Auto AC, Cruise, Discs.
                    </p>
                  </div>

                  <div className="bg-slate-50/70 border border-slate-200/80 rounded-lg px-3.5 py-2.5 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900">Feel Good Features</span>
                      <span className="font-mono tabular-nums text-xs font-semibold text-amber-700">
                        {refWeights.pillars.feelGood}%
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      Comfort &amp; tech extras — e.g. Sunroof, Ventilated Seats, ADAS, Dual-Zone AC.
                    </p>
                  </div>
                </div>
              </div>

              {/* Steps 2 & 3 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 border-t border-slate-100 pt-3.5">
                <div className="space-y-1">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono tabular-nums text-xs font-semibold text-emerald-700">
                      02
                    </span>
                    <h3 className="text-sm font-bold text-slate-900">
                      Sub-category weights (not %)
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Sliders (<span className="font-mono">0–100</span> Core,{' '}
                    <span className="font-mono">0–50</span> Features) set relative importance: a{' '}
                    <span className="font-mono">100</span> counts twice as much as{' '}
                    <span className="font-mono">50</span>, and <span className="font-mono">0</span>{' '}
                    ignores an item.
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono tabular-nums text-xs font-semibold text-emerald-700">
                      03
                    </span>
                    <h3 className="text-sm font-bold text-slate-900">
                      0–10 rating per variant
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Each trim is rated <span className="font-mono">0–10</span> across all 59 items
                    using consistent specs—engine output, mileage, reliability, ride comfort, and
                    features.
                  </p>
                </div>
              </div>

              {/* Step 4: Plain-English Final Score Formula + Live Worked Example */}
              {(() => {
                const exCore = 80;
                const exMust = 75;
                const exFeel = 60;
                const partCore = exCore * wCore;
                const partMust = exMust * wMust;
                const partFeel = exFeel * wFeel;
                const exTotal = partCore + partMust + partFeel;

                return (
                  <div className="bg-slate-900 text-white rounded-xl p-4 sm:p-5 space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-mono tabular-nums text-xs font-semibold text-emerald-400">
                          04
                        </span>
                        <h3 className="font-display text-sm sm:text-base font-bold">
                          Final Score Formula
                        </h3>
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-300">
                        <span className="text-slate-400 font-semibold">Each pillar out of 100:</span>{' '}
                        weighted average of <span className="font-mono text-emerald-400">0–10</span>{' '}
                        ratings × <span className="font-mono text-emerald-400">10</span>
                      </p>
                    </div>

                    <div className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3.5 sm:px-5 sm:py-4">
                      <p className="text-base sm:text-lg lg:text-xl text-slate-100 leading-relaxed tracking-tight">
                        <span className="text-emerald-400 font-bold">Final Score</span> ={' '}
                        <span className="whitespace-nowrap">
                          (Core Mechanicals ×{' '}
                          <span className="font-mono tabular-nums font-bold text-white">
                            {refWeights.pillars.core}%
                          </span>
                          )
                        </span>{' '}
                        +{' '}
                        <span className="whitespace-nowrap">
                          (Must Have ×{' '}
                          <span className="font-mono tabular-nums font-bold text-white">
                            {refWeights.pillars.mustHave}%
                          </span>
                          )
                        </span>{' '}
                        +{' '}
                        <span className="whitespace-nowrap">
                          (Feel Good ×{' '}
                          <span className="font-mono tabular-nums font-bold text-white">
                            {refWeights.pillars.feelGood}%
                          </span>
                          )
                        </span>
                      </p>
                    </div>

                    <div className="text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                      <span className="text-slate-400 font-semibold mr-1.5">Example:</span>
                      <span className="font-mono tabular-nums text-white">{exCore}</span> Core,{' '}
                      <span className="font-mono tabular-nums text-white">{exMust}</span> Must Have,{' '}
                      <span className="font-mono tabular-nums text-white">{exFeel}</span> Feel Good →{' '}
                      <span className="font-mono tabular-nums text-white">
                        {partCore.toFixed(1)} + {partMust.toFixed(1)} + {partFeel.toFixed(1)}
                      </span>{' '}
                      ={' '}
                      <span className="font-mono tabular-nums font-bold text-emerald-400">
                        {exTotal.toFixed(1)} / 100
                      </span>
                    </div>
                  </div>
                );
              })()}

              {/* Full 59-parameter weight reference sheet */}
              <div
                ref={refSheetRef}
                id="weight-reference-sheet"
                className={`scroll-mt-20 space-y-3 rounded-xl p-3 -mx-3 ring-2 transition-colors duration-300 ${
                  highlightRefSheet
                    ? 'ring-emerald-500/35 bg-emerald-50/30'
                    : 'ring-transparent bg-transparent'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <h3 className="text-sm font-bold text-slate-900">
                      Sub-Category Weight Reference Sheet
                    </h3>
                    <span className="text-xs text-slate-500">
                      {customDraftWeights
                        ? `Fine-tuned (${refWeights.pillars.core}:${refWeights.pillars.mustHave}:${refWeights.pillars.feelGood})`
                        : showResults
                          ? `Previewing your quiz profile (${refWeights.pillars.core}:${refWeights.pillars.mustHave}:${refWeights.pillars.feelGood})`
                          : `Showing active weights (${refWeights.pillars.core}:${refWeights.pillars.mustHave}:${refWeights.pillars.feelGood})`}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {customDraftWeights && (
                      <button
                        type="button"
                        onClick={() => setCustomDraftWeights(null)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" aria-hidden="true" />
                        Reset
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setIsFineTuning((v) => !v)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        isFineTuning
                          ? 'bg-slate-900 text-white border-slate-900 hover:bg-slate-800'
                          : 'bg-white text-slate-800 border-slate-300 hover:border-slate-900'
                      }`}
                    >
                      {isFineTuning ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Done Fine-Tuning
                        </>
                      ) : (
                        <>
                          <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                          Fine-Tune Weights
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {isFineTuning && (
                  <div className="space-y-3">
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 grid grid-cols-1 md:grid-cols-3 gap-5">
                      {(
                        [
                          { key: 'core', label: 'Core Mechanicals' },
                          { key: 'mustHave', label: 'Must Have Features' },
                          { key: 'feelGood', label: 'Feel Good Features' },
                        ] as const
                      ).map((item) => {
                        const val = refWeights.pillars[item.key];
                        return (
                          <div key={item.key} className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-semibold text-slate-800">{item.label}</span>
                              <span className="font-mono tabular-nums font-bold text-slate-900">
                                {val}%
                              </span>
                            </div>
                            <input
                              type="range"
                              min={0}
                              max={100}
                              step={1}
                              value={val}
                              aria-label={`${item.label} pillar weight`}
                              style={sliderFillStyle(val, 0, 100)}
                              onChange={(e) => updateDraftPillar(item.key, Number(e.target.value))}
                              className="w-full studio-slider cursor-pointer"
                            />
                          </div>
                        );
                      })}
                    </div>

                    {/* Live Top 5 preview directly visible while fine-tuning */}
                    <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900">
                          Live Top 5 matching cars
                        </span>
                        <span className="font-mono tabular-nums text-[11px] text-slate-500">
                          {previewMatches.totalCount} cars matched
                        </span>
                      </div>
                      {previewMatches.topMatches.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                          {previewMatches.topMatches.map((sv, idx) => (
                            <button
                              key={sv.car.id}
                              type="button"
                              onClick={() => {
                                applyCustomWeights(activeRefWeights, { presetId: null });
                                markOnboardingSeen();
                                navigate({ view: 'variant', variantId: sv.variant.id });
                              }}
                              className="text-left px-2.5 py-2 rounded-lg border border-slate-200 hover:border-slate-900 bg-slate-50/60 hover:bg-white transition-colors cursor-pointer min-w-0"
                            >
                              <div className="flex items-baseline justify-between gap-1">
                                <span className="font-mono tabular-nums text-[10px] font-semibold text-slate-400">
                                  #{idx + 1}
                                </span>
                                <span className="font-mono tabular-nums text-xs font-bold text-emerald-700">
                                  {sv.totalScore.toFixed(1)}
                                </span>
                              </div>
                              <div className="text-xs font-semibold text-slate-900 truncate mt-0.5">
                                {sv.car.brand} {sv.variant.fullName}
                              </div>
                              <div className="flex items-baseline justify-between gap-1 text-[10px] text-slate-500 mt-0.5">
                                <span className="truncate">₹{sv.variant.onRoadPriceLakhs.toFixed(1)}L</span>
                                <span
                                  className={`font-mono tabular-nums font-semibold shrink-0 ${
                                    sv.vfmTrendScore >= 0 ? 'text-emerald-700' : 'text-slate-500'
                                  }`}
                                >
                                  VFM {formatTrendDelta(sv.vfmTrendScore)}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-500">
                          No cars match your current filters.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <WeightReferenceTables
                  weights={refWeights}
                  editable={isFineTuning}
                  onUpdateCore={updateDraftCore}
                  onUpdateMustHave={updateDraftMustHave}
                  onUpdateFeelGood={updateDraftFeelGood}
                />

                {/* Post-reference-sheet CTA */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <span className="text-xs text-slate-500">
                    {customDraftWeights
                      ? 'Your adjusted weights will be applied when you open the Dashboard.'
                      : 'Ready to rank every car using these weights?'}
                  </span>
                  <button
                    type="button"
                    onClick={handleGoToDashboardFromSheet}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                  >
                    {showResults ? 'Explore Ranked Cars' : 'Go to Dashboard'}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </section>
          );
        })()}
      </div>
    </div>
  );
};
