import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  BadgeCheck,
  ChevronRight,
} from 'lucide-react';
import {
  CoreKey,
  ScoredVariant,
  WeightConfig,
} from '../types/car';

interface CoreScoresMatrixProps {
  variants: ScoredVariant[];
  weights: WeightConfig;
  onNavigateCar: (carId: string) => void;
  onNavigateVariant: (variantId: string) => void;
}

type ColumnGroupFilter = 'all' | 'specs' | 'scores';

type CoreSortKey =
  | 'name'
  | 'powerBhp'
  | 'torqueNm'
  | 'lengthMm'
  | 'widthMm'
  | 'heightMm'
  | 'wheelbaseMm'
  | 'groundClearanceMm'
  | 'bootSpaceL'
  | 'engine'
  | 'gearbox'
  | `core:${CoreKey}`
  | 'corePoints'
  | 'corePct';

interface CoreProfileRow {
  key: string;
  profileName: string;
  rep: ScoredVariant;
  variantCount: number;
  verifiedCount: number;
  minPriceLakhs: number;
  maxPriceLakhs: number;
  engineLabel: string;
  gearboxLabel: string;
  rawScores: Record<CoreKey, number>;
  weightedScores: Record<CoreKey, number>;
  coreWeightedTotal: number;
  corePillarPoints: number;
}

interface CoreColDef {
  key: CoreKey;
  label: string;
  group: 'before' | 'space' | 'after';
  decimals?: number;
}

const CORE_COLUMNS: CoreColDef[] = [
  { key: 'reliability', label: 'Reliability', group: 'before', decimals: 2 },
  { key: 'enginePerformance', label: 'Engine Perf.', group: 'before', decimals: 2 },
  { key: 'legroom', label: 'Legroom', group: 'space', decimals: 2 },
  { key: 'rearSeatWidth', label: 'Rear Width', group: 'space', decimals: 1 },
  { key: 'headroom', label: 'Headroom', group: 'space', decimals: 1 },
  { key: 'bootspace', label: 'Bootspace', group: 'space', decimals: 1 },
  { key: 'interiorQuality', label: 'Interior Qual.', group: 'after', decimals: 2 },
  { key: 'rideComfort', label: 'Ride Comfort', group: 'after', decimals: 2 },
  { key: 'handlingStability', label: 'Handling', group: 'after', decimals: 2 },
  { key: 'fuelEfficiency', label: 'Fuel Eff.', group: 'after', decimals: 2 },
  { key: 'nvhLevels', label: 'NVH Levels', group: 'after', decimals: 2 },
  { key: 'safety', label: 'Safety', group: 'after', decimals: 2 },
  { key: 'groundClearance', label: 'Ground Clr.', group: 'after', decimals: 1 },
  { key: 'transmission', label: 'Transmission', group: 'after', decimals: 1 },
];

const BEFORE_SPACE_COLS = CORE_COLUMNS.filter((c) => c.group === 'before');
const SPACE_COLS = CORE_COLUMNS.filter((c) => c.group === 'space');
const AFTER_SPACE_COLS = CORE_COLUMNS.filter((c) => c.group === 'after');

function formatEngineLabel(sv: ScoredVariant): string {
  const { powertrain, powerBhp, cylinders } = sv.variant;
  if (powertrain === 'EV') return 'EV';
  if (powertrain === 'Strong Hybrid') return 'Hybrid';
  const inferredCyl =
    cylinders ??
    (powertrain === 'Turbo Petrol' && powerBhp <= 125
      ? 3
      : powertrain === 'NA Petrol' && powerBhp <= 95
        ? 3
        : 4);
  if (powertrain === 'Turbo Petrol') return `${inferredCyl}C Turbo`;
  if (powertrain === 'Diesel') return `${inferredCyl}C Diesel`;
  if (powertrain === 'CNG') return `${inferredCyl}C CNG`;
  return `${inferredCyl}C NA`;
}

function formatGearboxLabel(sv: ScoredVariant): string {
  const { powertrain, transmission, dctClutchType, powerBhp } = sv.variant;
  if (powertrain === 'Strong Hybrid') return 'Hybrid';
  if (transmission === 'DCT') {
    const isWet = dctClutchType === 'wet' || (dctClutchType === undefined && powerBhp >= 150);
    return isWet ? 'DCT wet' : 'DCT dry';
  }
  return transmission;
}

function buildDefaultProfileName(sv: ScoredVariant): string {
  if (sv.variant.coreProfileName) return sv.variant.coreProfileName;
  const ptShort =
    sv.variant.powertrain === 'EV'
      ? 'EV'
      : sv.variant.powertrain === 'Strong Hybrid'
        ? 'Hybrid'
        : sv.variant.powertrain === 'Turbo Petrol'
          ? 'Turbo'
          : sv.variant.powertrain === 'NA Petrol'
            ? 'NA'
            : sv.variant.powertrain;
  const suffix =
    sv.variant.powertrain === 'EV'
      ? sv.variant.batteryKwh
        ? `${Math.round(sv.variant.batteryKwh)}`
        : ''
      : sv.variant.powertrain === 'Strong Hybrid' && sv.variant.transmission === 'e-CVT'
        ? ''
        : sv.variant.transmission;
  return [sv.car.name, ptShort, suffix].filter(Boolean).join(' ');
}

function rawScoreColorClass(score: number): string {
  if (score >= 9.0) return 'text-emerald-700 font-semibold';
  if (score >= 7.5) return 'text-slate-900 font-medium';
  if (score >= 6.0) return 'text-slate-700';
  if (score >= 4.5) return 'text-amber-700';
  return 'text-red-700';
}

function pctColorClass(pct: number): string {
  if (pct >= 82) return 'text-emerald-700';
  if (pct >= 68) return 'text-slate-900';
  if (pct >= 55) return 'text-amber-700';
  return 'text-red-700';
}

function compactNcap(rating: string): string {
  if (!rating || /untested|not listed/i.test(rating)) return 'Untested';
  return rating
    .replace(/Adult/gi, 'A')
    .replace(/Child/gi, 'C')
    .replace(/\s*\/\s*/g, '/');
}

function formatNum(value: number | undefined): string {
  if (value === undefined || !Number.isFinite(value) || value <= 0) return '—';
  return value.toLocaleString('en-IN');
}

export const CoreScoresMatrix: React.FC<CoreScoresMatrixProps> = ({
  variants,
  weights,
  onNavigateCar,
  onNavigateVariant,
}) => {
  const [columnGroup, setColumnGroup] = useState<ColumnGroupFilter>('all');
  const [showWeighted, setShowWeighted] = useState<boolean>(true);
  const [sortKey, setSortKey] = useState<CoreSortKey>('corePct');
  const [sortAsc, setSortAsc] = useState<boolean>(false);

  const coreWeightSum = useMemo(
    () => CORE_COLUMNS.reduce((acc, col) => acc + (weights.coreWeights[col.key] ?? 0), 0),
    [weights.coreWeights]
  );

  const spaceWeightSum = useMemo(
    () => SPACE_COLS.reduce((acc, col) => acc + (weights.coreWeights[col.key] ?? 0), 0),
    [weights.coreWeights]
  );

  const pillarSum = weights.pillars.core + weights.pillars.mustHave + weights.pillars.feelGood;
  const activeCorePillarScale =
    pillarSum > 0 ? (weights.pillars.core / pillarSum) * 100 : weights.pillars.core;

  const rows = useMemo<CoreProfileRow[]>(() => {
    // First pass: map known canonical coreProfileNames by car + powertrain + transmission
    // so already-published custom variants without coreProfileName merge with their siblings.
    const knownProfiles: Array<{
      carId: string;
      powertrain: string;
      transmission: string;
      powerBhp: number;
      batteryKwh?: number;
      profileName: string;
    }> = [];
    const seenKnown = new Set<string>();
    for (const sv of variants) {
      if (!sv.variant.coreProfileName) continue;
      const sig = `${sv.car.id}::${sv.variant.powertrain}::${sv.variant.transmission}::${Math.round(sv.variant.batteryKwh ?? 0)}::${sv.variant.coreProfileName}`;
      if (!seenKnown.has(sig)) {
        seenKnown.add(sig);
        knownProfiles.push({
          carId: sv.car.id,
          powertrain: sv.variant.powertrain,
          transmission: sv.variant.transmission,
          powerBhp: sv.variant.powerBhp,
          batteryKwh: sv.variant.batteryKwh,
          profileName: sv.variant.coreProfileName,
        });
      }
    }

    const resolveProfileName = (sv: ScoredVariant): string | null => {
      if (sv.variant.coreProfileName) return sv.variant.coreProfileName;
      const match = knownProfiles.find((kp) => {
        if (kp.carId !== sv.car.id) return false;
        if (kp.powertrain !== sv.variant.powertrain || kp.transmission !== sv.variant.transmission) {
          return false;
        }
        if (sv.variant.powertrain === 'EV') {
          return Math.round(kp.batteryKwh ?? 0) === Math.round(sv.variant.batteryKwh ?? 0);
        }
        return Math.abs(kp.powerBhp - sv.variant.powerBhp) <= 5;
      });
      return match ? match.profileName : null;
    };

    const groups = new Map<string, ScoredVariant[]>();
    for (const sv of variants) {
      const canonical = resolveProfileName(sv);
      const profileKey = canonical
        ? `profile:${canonical}`
        : `auto:${sv.car.id}::${sv.variant.powertrain}::${sv.variant.transmission}::${sv.variant.powerBhp}::${sv.variant.torqueNm}`;
      const existing = groups.get(profileKey);
      if (existing) {
        existing.push(sv);
      } else {
        groups.set(profileKey, [sv]);
      }
    }

    const built: CoreProfileRow[] = [];
    groups.forEach((groupVariants, key) => {
      const sorted = [...groupVariants].sort((a, b) => {
        if (a.isVerified !== b.isVerified) return a.isVerified ? -1 : 1;
        if (Boolean(a.variant.coreProfileName) !== Boolean(b.variant.coreProfileName)) {
          return a.variant.coreProfileName ? -1 : 1;
        }
        return b.totalScore - a.totalScore;
      });
      const rep = sorted[0];

      const rawScores = {} as Record<CoreKey, number>;
      const weightedScores = {} as Record<CoreKey, number>;
      let coreWeightedTotal = 0;

      for (const col of CORE_COLUMNS) {
        const detail = rep.details.find((d) => d.pillar === 'core' && d.key === col.key);
        const raw = detail ? detail.rawScoreOutOf10 : 0;
        const wt = weights.coreWeights[col.key] ?? 0;
        const weighted = raw * wt;
        rawScores[col.key] = raw;
        weightedScores[col.key] = weighted;
        coreWeightedTotal += weighted;
      }

      built.push({
        key,
        profileName: buildDefaultProfileName(rep),
        rep,
        variantCount: groupVariants.length,
        verifiedCount: groupVariants.filter((v) => v.isVerified).length,
        minPriceLakhs: Math.min(...groupVariants.map((v) => v.variant.onRoadPriceLakhs)),
        maxPriceLakhs: Math.max(...groupVariants.map((v) => v.variant.onRoadPriceLakhs)),
        engineLabel: formatEngineLabel(rep),
        gearboxLabel: formatGearboxLabel(rep),
        rawScores,
        weightedScores,
        coreWeightedTotal,
        corePillarPoints: (rep.corePct * activeCorePillarScale) / 100,
      });
    });

    return built.sort((a, b) => {
      let diff = 0;
      if (sortKey === 'name') {
        diff = a.profileName.localeCompare(b.profileName);
      } else if (sortKey === 'powerBhp') {
        diff = a.rep.variant.powerBhp - b.rep.variant.powerBhp;
      } else if (sortKey === 'torqueNm') {
        diff = a.rep.variant.torqueNm - b.rep.variant.torqueNm;
      } else if (sortKey === 'lengthMm') {
        diff = (a.rep.car.dimensionsMm?.length ?? 0) - (b.rep.car.dimensionsMm?.length ?? 0);
      } else if (sortKey === 'widthMm') {
        diff = (a.rep.car.dimensionsMm?.width ?? 0) - (b.rep.car.dimensionsMm?.width ?? 0);
      } else if (sortKey === 'heightMm') {
        diff = (a.rep.car.dimensionsMm?.height ?? 0) - (b.rep.car.dimensionsMm?.height ?? 0);
      } else if (sortKey === 'wheelbaseMm') {
        diff = (a.rep.car.dimensionsMm?.wheelbase ?? 0) - (b.rep.car.dimensionsMm?.wheelbase ?? 0);
      } else if (sortKey === 'groundClearanceMm') {
        diff = a.rep.car.groundClearanceMm - b.rep.car.groundClearanceMm;
      } else if (sortKey === 'bootSpaceL') {
        diff = a.rep.car.bootSpaceL - b.rep.car.bootSpaceL;
      } else if (sortKey === 'engine') {
        diff = a.engineLabel.localeCompare(b.engineLabel);
      } else if (sortKey === 'gearbox') {
        diff = a.gearboxLabel.localeCompare(b.gearboxLabel);
      } else if (sortKey === 'corePoints') {
        diff = a.corePillarPoints - b.corePillarPoints;
      } else if (sortKey === 'corePct') {
        diff = a.rep.corePct - b.rep.corePct;
      } else if (sortKey.startsWith('core:')) {
        const coreKey = sortKey.slice(5) as CoreKey;
        diff = (a.rawScores[coreKey] ?? 0) - (b.rawScores[coreKey] ?? 0);
      }
      if (diff === 0) {
        return b.rep.corePct - a.rep.corePct;
      }
      return sortAsc ? diff : -diff;
    });
  }, [variants, weights.coreWeights, activeCorePillarScale, sortKey, sortAsc]);

  const handleSort = (key: CoreSortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(key === 'name' || key === 'engine' || key === 'gearbox');
    }
  };

  const renderSortIcon = (key: CoreSortKey) => {
    if (sortKey !== key) return <ArrowUpDown className="w-3 h-3 text-slate-300 shrink-0" />;
    return sortAsc ? (
      <ArrowUp className="w-3 h-3 text-slate-900 shrink-0" />
    ) : (
      <ArrowDown className="w-3 h-3 text-slate-900 shrink-0" />
    );
  };

  const showSpecs = columnGroup === 'all' || columnGroup === 'specs';
  const showScores = columnGroup === 'all' || columnGroup === 'scores';

  return (
    <div>
      {/* Matrix Sub-toolbar */}
      <div className="px-4 py-2.5 bg-slate-50/70 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          <div
            className="inline-flex items-center p-0.5 bg-slate-200/70 rounded-lg border border-slate-200"
            role="group"
            aria-label="Core matrix column view"
          >
            {(
              [
                { id: 'all', label: 'Specs + Scores' },
                { id: 'specs', label: 'Specs Only' },
                { id: 'scores', label: 'Scores Only' },
              ] as { id: ColumnGroupFilter; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setColumnGroup(opt.id)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  columnGroup === opt.id
                    ? 'bg-white text-slate-900 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {showScores && (
            <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 select-none cursor-pointer pl-1">
              <input
                type="checkbox"
                checked={showWeighted}
                onChange={(e) => setShowWeighted(e.target.checked)}
                className="w-3.5 h-3.5 rounded border-slate-300 text-slate-900 accent-slate-900 cursor-pointer"
              />
              Show weighted points
            </label>
          )}
        </div>

        <div className="text-[11px] text-slate-500 font-mono tabular-nums">
          {rows.length} {rows.length === 1 ? 'core profile' : 'core profiles'} · Core weight sum{' '}
          {coreWeightSum} · Pillar {weights.pillars.core}%
        </div>
      </div>

      {/* Scrollable Core Comparison Matrix */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            {/* Group Header Row */}
            <tr className="bg-slate-100/80 border-b border-slate-200 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              <th
                colSpan={2}
                className="py-1.5 pl-4 pr-3 sticky left-0 z-20 bg-slate-100 border-r border-slate-200"
              >
                Core Profile
              </th>
              {showSpecs && (
                <th
                  colSpan={10}
                  className="py-1.5 px-3 text-center border-r border-slate-200 whitespace-nowrap"
                >
                  Specs &amp; Dimensions
                </th>
              )}
              {showScores && (
                <>
                  <th
                    colSpan={BEFORE_SPACE_COLS.length}
                    className="py-1.5 px-2 text-center border-r border-slate-200 whitespace-nowrap"
                  >
                    Powertrain &amp; Trust
                  </th>
                  <th
                    colSpan={SPACE_COLS.length}
                    className="py-1.5 px-2 text-center border-r border-slate-200 whitespace-nowrap"
                  >
                    Space &amp; Dimensions · {spaceWeightSum}
                  </th>
                  <th
                    colSpan={AFTER_SPACE_COLS.length}
                    className="py-1.5 px-2 text-center border-r border-slate-200 whitespace-nowrap"
                  >
                    Cabin, Ride &amp; Safety
                  </th>
                </>
              )}
              <th colSpan={2} className="py-1.5 px-3 text-center whitespace-nowrap">
                Core Total
              </th>
            </tr>

            {/* Column Header Row */}
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-600 align-bottom">
              <th className="py-2 pl-3 pr-1.5 w-9 text-right sticky left-0 z-20 bg-slate-50">
                #
              </th>
              <th className="py-2 px-3 min-w-[200px] sticky left-9 z-20 bg-slate-50 border-r border-slate-200 shadow-[2px_0_4px_-2px_rgba(15,23,42,0.06)]">
                <button
                  type="button"
                  onClick={() => handleSort('name')}
                  className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                >
                  Car / Profile {renderSortIcon('name')}
                </button>
              </th>

              {showSpecs && (
                <>
                  <th className="py-2 px-2 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('powerBhp')}
                      className="inline-flex items-center gap-0.5 hover:text-slate-900 cursor-pointer"
                    >
                      Power {renderSortIcon('powerBhp')}
                    </button>
                    <div className="text-[10px] font-normal text-slate-400">bhp</div>
                  </th>
                  <th className="py-2 px-2 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('torqueNm')}
                      className="inline-flex items-center gap-0.5 hover:text-slate-900 cursor-pointer"
                    >
                      Torque {renderSortIcon('torqueNm')}
                    </button>
                    <div className="text-[10px] font-normal text-slate-400">Nm</div>
                  </th>
                  <th className="py-2 px-2 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('lengthMm')}
                      className="inline-flex items-center gap-0.5 hover:text-slate-900 cursor-pointer"
                    >
                      Length {renderSortIcon('lengthMm')}
                    </button>
                    <div className="text-[10px] font-normal text-slate-400">mm</div>
                  </th>
                  <th className="py-2 px-2 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('widthMm')}
                      className="inline-flex items-center gap-0.5 hover:text-slate-900 cursor-pointer"
                    >
                      Width {renderSortIcon('widthMm')}
                    </button>
                    <div className="text-[10px] font-normal text-slate-400">mm</div>
                  </th>
                  <th className="py-2 px-2 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('heightMm')}
                      className="inline-flex items-center gap-0.5 hover:text-slate-900 cursor-pointer"
                    >
                      Height {renderSortIcon('heightMm')}
                    </button>
                    <div className="text-[10px] font-normal text-slate-400">mm</div>
                  </th>
                  <th className="py-2 px-2 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('wheelbaseMm')}
                      className="inline-flex items-center gap-0.5 hover:text-slate-900 cursor-pointer"
                    >
                      Wheelbase {renderSortIcon('wheelbaseMm')}
                    </button>
                    <div className="text-[10px] font-normal text-slate-400">mm</div>
                  </th>
                  <th className="py-2 px-2 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('groundClearanceMm')}
                      className="inline-flex items-center gap-0.5 hover:text-slate-900 cursor-pointer"
                    >
                      GC {renderSortIcon('groundClearanceMm')}
                    </button>
                    <div className="text-[10px] font-normal text-slate-400">mm</div>
                  </th>
                  <th className="py-2 px-2 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('bootSpaceL')}
                      className="inline-flex items-center gap-0.5 hover:text-slate-900 cursor-pointer"
                    >
                      Boot {renderSortIcon('bootSpaceL')}
                    </button>
                    <div className="text-[10px] font-normal text-slate-400">L</div>
                  </th>
                  <th className="py-2 px-2 text-left whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleSort('engine')}
                      className="inline-flex items-center gap-0.5 hover:text-slate-900 cursor-pointer"
                    >
                      Engine {renderSortIcon('engine')}
                    </button>
                  </th>
                  <th className="py-2 px-2 text-left whitespace-nowrap border-r border-slate-200">
                    <button
                      type="button"
                      onClick={() => handleSort('gearbox')}
                      className="inline-flex items-center gap-0.5 hover:text-slate-900 cursor-pointer"
                    >
                      Gearbox {renderSortIcon('gearbox')}
                    </button>
                  </th>
                </>
              )}

              {showScores &&
                CORE_COLUMNS.map((col, i) => {
                  const isGroupEnd =
                    i === BEFORE_SPACE_COLS.length - 1 ||
                    i === BEFORE_SPACE_COLS.length + SPACE_COLS.length - 1 ||
                    i === CORE_COLUMNS.length - 1;
                  const sKey = `core:${col.key}` as CoreSortKey;
                  return (
                    <th
                      key={col.key}
                      className={`py-2 px-2 text-right whitespace-nowrap ${
                        isGroupEnd ? 'border-r border-slate-200' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSort(sKey)}
                        className="inline-flex items-center gap-0.5 hover:text-slate-900 cursor-pointer"
                      >
                        {col.label} {renderSortIcon(sKey)}
                      </button>
                      <div className="text-[10px] font-mono font-normal text-slate-400">
                        wt {weights.coreWeights[col.key]}
                      </div>
                    </th>
                  );
                })}

              <th className="py-2 px-2.5 text-right whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleSort('corePoints')}
                  className="inline-flex items-center gap-0.5 hover:text-slate-900 cursor-pointer"
                >
                  Score {renderSortIcon('corePoints')}
                </button>
                <div className="text-[10px] font-mono font-normal text-slate-400">
                  /{activeCorePillarScale.toFixed(0)}
                </div>
              </th>
              <th className="py-2 pl-2.5 pr-4 text-right whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => handleSort('corePct')}
                  className="inline-flex items-center gap-0.5 hover:text-slate-900 cursor-pointer"
                >
                  Core % {renderSortIcon('corePct')}
                </button>
                <div className="text-[10px] font-normal text-slate-400">of 100%</div>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-xs">
            {rows.map((row, idx) => (
              <tr
                key={row.key}
                onClick={() => onNavigateCar(row.rep.car.id)}
                className="hover:bg-slate-50/90 transition-colors cursor-pointer group"
              >
                <td className="py-2.5 pl-3 pr-1.5 text-right font-mono tabular-nums text-[11px] text-slate-400 sticky left-0 z-10 bg-white group-hover:bg-slate-50">
                  {idx + 1}
                </td>
                <td className="py-2.5 px-3 sticky left-9 z-10 bg-white group-hover:bg-slate-50 border-r border-slate-200 shadow-[2px_0_4px_-2px_rgba(15,23,42,0.06)]">
                  <div className="flex items-center gap-1.5 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigateCar(row.rep.car.id);
                      }}
                      className="font-semibold text-slate-900 hover:underline cursor-pointer"
                    >
                      {row.profileName}
                    </button>
                    {row.verifiedCount > 0 ? (
                      <span
                        className="inline-flex items-center shrink-0"
                        title="Verified core profile"
                      >
                        <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400">Auto</span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-1 whitespace-nowrap">
                    <span>{row.rep.car.brand}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {row.minPriceLakhs === row.maxPriceLakhs
                        ? `₹${row.minPriceLakhs.toFixed(1)}L`
                        : `₹${row.minPriceLakhs.toFixed(1)}–${row.maxPriceLakhs.toFixed(1)}L`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigateVariant(row.rep.variant.id);
                      }}
                      title={`Open ${row.rep.car.brand} ${row.rep.variant.fullName}`}
                      className="text-slate-500 hover:text-slate-900 hover:underline underline-offset-2 cursor-pointer"
                    >
                      {row.variantCount} {row.variantCount === 1 ? 'trim' : 'trims'}
                    </button>
                  </div>
                </td>

                {showSpecs && (
                  <>
                    <td className="py-2.5 px-2 text-right font-mono tabular-nums text-slate-800 whitespace-nowrap">
                      {row.rep.variant.powerBhp}
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono tabular-nums text-slate-800 whitespace-nowrap">
                      {row.rep.variant.torqueNm}
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono tabular-nums text-slate-700 whitespace-nowrap">
                      {formatNum(row.rep.car.dimensionsMm?.length)}
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono tabular-nums text-slate-700 whitespace-nowrap">
                      {formatNum(row.rep.car.dimensionsMm?.width)}
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono tabular-nums text-slate-700 whitespace-nowrap">
                      {formatNum(row.rep.car.dimensionsMm?.height)}
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono tabular-nums text-slate-700 whitespace-nowrap">
                      {formatNum(row.rep.car.dimensionsMm?.wheelbase)}
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono tabular-nums text-slate-800 whitespace-nowrap">
                      {row.rep.car.groundClearanceMm}
                    </td>
                    <td className="py-2.5 px-2 text-right font-mono tabular-nums text-slate-800 whitespace-nowrap">
                      {row.rep.car.bootSpaceL}
                    </td>
                    <td className="py-2.5 px-2 text-left text-slate-700 whitespace-nowrap">
                      {row.engineLabel}
                    </td>
                    <td className="py-2.5 px-2 text-left text-slate-700 whitespace-nowrap border-r border-slate-200">
                      {row.gearboxLabel}
                    </td>
                  </>
                )}

                {showScores &&
                  CORE_COLUMNS.map((col, i) => {
                    const isGroupEnd =
                      i === BEFORE_SPACE_COLS.length - 1 ||
                      i === BEFORE_SPACE_COLS.length + SPACE_COLS.length - 1 ||
                      i === CORE_COLUMNS.length - 1;
                    const raw = row.rawScores[col.key] ?? 0;
                    const weighted = row.weightedScores[col.key] ?? 0;
                    return (
                      <td
                        key={col.key}
                        className={`py-2.5 px-2 text-right whitespace-nowrap ${
                          isGroupEnd ? 'border-r border-slate-200' : ''
                        }`}
                      >
                        <div
                          className={`font-mono tabular-nums ${rawScoreColorClass(raw)}`}
                        >
                          {raw.toFixed(col.decimals ?? 2)}
                        </div>
                        {showWeighted && (
                          <div className="font-mono tabular-nums text-[10px] text-slate-400">
                            {col.key === 'safety'
                              ? `${weighted.toFixed(0)} · ${compactNcap(row.rep.car.ncapRating)}`
                              : weighted.toFixed(1)}
                          </div>
                        )}
                        {!showWeighted && col.key === 'safety' && (
                          <div className="text-[10px] text-slate-400">
                            {compactNcap(row.rep.car.ncapRating)}
                          </div>
                        )}
                      </td>
                    );
                  })}

                <td className="py-2.5 px-2.5 text-right font-mono tabular-nums text-xs font-semibold text-slate-800 whitespace-nowrap">
                  {row.corePillarPoints.toFixed(2)}
                </td>
                <td className="py-2.5 pl-2.5 pr-4 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5 justify-end">
                    <span
                      className={`font-mono tabular-nums text-xs font-bold ${pctColorClass(
                        row.rep.corePct
                      )}`}
                    >
                      {row.rep.corePct.toFixed(2)}%
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-600 transition-colors" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
