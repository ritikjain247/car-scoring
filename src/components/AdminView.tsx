import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { useScoring } from '../context/ScoringContext';
import {
  CORE_META,
  countModifiedRubricTiers,
  createDefaultRubricTiers,
  createDefaultWeights,
  DEFAULT_RUBRIC_TIERS,
  FEEL_GOOD_META,
  MUST_HAVE_META,
  scoreAllVariantsWithRegression,
} from '../engine/scoring';
import { RubricTierConfig, WeightConfig } from '../types/car';
import { IngestView } from './IngestView';
import { VerifyView } from './VerifyView';

export type AdminSection = 'weights' | 'tiers' | 'ingest' | 'verify';

interface AdminViewProps {
  initialSection?: AdminSection;
  initialVariantId?: string;
}

interface TierField {
  key: string;
  label: string;
  min?: number;
  max?: number;
  step?: number;
}

interface TierGroupDef {
  id: keyof RubricTierConfig;
  title: string;
  subtitle: string;
  fields: TierField[];
}

const TIER_GROUPS: TierGroupDef[] = [
  {
    id: 'transmission',
    title: 'Transmission Rubric (Core Mechanicals)',
    subtitle: 'Raw 0–10 points by gearbox type',
    fields: [
      { key: 'evHybrid', label: 'EV / Hybrid (e-CVT)' },
      { key: 'tc', label: 'Torque Converter (TC)' },
      { key: 'cvt', label: 'CVT (default 28/3 ≈ 9.33)' },
      { key: 'wetDct', label: 'Wet DCT (default 25/3 ≈ 8.33)' },
      { key: 'dryDct', label: 'Dry DCT' },
      { key: 'amt', label: 'AMT' },
      { key: 'imt', label: 'iMT' },
      { key: 'mt', label: 'Manual (MT)' },
    ],
  },
  {
    id: 'infotainment',
    title: 'Infotainment System (Additive)',
    subtitle: 'Screen + connectivity + cluster + audio + lag penalty',
    fields: [
      { key: 'screen12', label: '12"+ smooth screen' },
      { key: 'screen10', label: '10"+ smooth screen' },
      { key: 'screen8_9', label: '8–9" smooth screen' },
      { key: 'screenUnder8', label: '<8" basic screen' },
      { key: 'screenNone', label: 'No touchscreen' },
      { key: 'laggyPenalty', label: 'Laggy UI penalty', min: -5, max: 0 },
      { key: 'connWireless', label: 'Wireless AA & CarPlay' },
      { key: 'connWired', label: 'Wired AA & CarPlay' },
      { key: 'connBluetooth', label: 'Bluetooth only' },
      { key: 'cluster10Nav', label: '10"+ digital cluster w/ nav' },
      { key: 'cluster7Digital', label: '7" digital / TFT cluster' },
      { key: 'clusterSemiDigital', label: 'Semi-digital / 4" MID' },
      { key: 'clusterAnalogue', label: 'Analogue cluster' },
      { key: 'audioBranded8Sub', label: 'Branded 8+ spk + Sub / Atmos' },
      { key: 'audioBranded6_8', label: 'Branded 6–8 spk (no sub)' },
      { key: 'audioStandard6', label: 'Standard 6 speakers' },
      { key: 'audioStandard4', label: 'Standard 4 speakers' },
    ],
  },
  {
    id: 'wheels',
    title: 'Wheels & Spare (Base + Modifiers)',
    subtitle: 'Size base points, rim/spare modifiers, and floor',
    fields: [
      { key: 'size18', label: '18"+ base size' },
      { key: 'size17', label: '17" base size' },
      { key: 'size16', label: '16" base size' },
      { key: 'size15', label: '15" base size' },
      { key: 'rimAlloy', label: 'Alloy rim modifier', min: -5, max: 2 },
      { key: 'rimStyledSteel', label: 'Styled steel modifier', min: -6, max: 0 },
      { key: 'rimStandardSteel', label: 'Standard steel modifier', min: -6, max: 0 },
      { key: 'spareFull', label: 'Full-size spare modifier', min: -4, max: 1 },
      { key: 'spareSpaceSaver', label: 'Space saver modifier', min: -4, max: 0 },
      { key: 'spareNoneKit', label: 'No spare / kit modifier', min: -5, max: 0 },
      { key: 'floor', label: 'Minimum floor score', min: 0, max: 5 },
    ],
  },
  {
    id: 'lighting',
    title: 'Lighting Rubric (Additive)',
    subtitle: 'Headlamps + LED DRLs + taillights',
    fields: [
      { key: 'headBiLed', label: 'Bi-LED / Dual / Quad projector' },
      { key: 'headSingleLed', label: 'Single LED / multi-reflector' },
      { key: 'headHalogenProj', label: 'Halogen projector' },
      { key: 'headHalogenRef', label: 'Halogen reflector' },
      { key: 'drlLed', label: 'LED DRLs' },
      { key: 'drlNone', label: 'No LED DRLs' },
      { key: 'tailConnectedLed', label: 'Connected LED taillamps' },
      { key: 'tailLed', label: 'Non-connected LED taillamps' },
      { key: 'tailHalogen', label: 'Halogen taillamps' },
    ],
  },
  {
    id: 'camera360',
    title: '360° Camera',
    subtitle: 'Must Have · Important tier points',
    fields: [
      { key: 'surround', label: '360° surround camera' },
      { key: 'reverseGuidance', label: 'Reverse + dynamic guidance' },
      { key: 'reverseOnly', label: 'Reverse only' },
      { key: 'none', label: 'Sensors only / none' },
    ],
  },
  {
    id: 'autoFoldingOrvm',
    title: 'Auto Folding ORVM',
    subtitle: 'Must Have · Important tier points',
    fields: [
      { key: 'auto', label: 'Auto folding (lock/unlock)' },
      { key: 'electric', label: 'Electric folding (switch)' },
      { key: 'none', label: 'Manual / adjust only' },
    ],
  },
  {
    id: 'armrest',
    title: 'Armrest (Front & Rear)',
    subtitle: 'Must Have · Important tier points',
    fields: [
      { key: 'frontRear', label: 'Front & rear armrest' },
      { key: 'frontOnly', label: 'Front only' },
      { key: 'none', label: 'None' },
    ],
  },
  {
    id: 'epbAutoHold',
    title: 'EPB + Auto Hold',
    subtitle: 'Must Have · Important tier points',
    fields: [
      { key: 'both', label: 'EPB + Auto Hold' },
      { key: 'epbOnly', label: 'EPB or Auto Hold only' },
      { key: 'none', label: 'Manual handbrake' },
    ],
  },
  {
    id: 'fogLights',
    title: 'Fog Lights',
    subtitle: 'Must Have · Safety Useful tier points',
    fields: [
      { key: 'frontRear', label: 'Front & rear fog lamps (LED)' },
      { key: 'frontOnly', label: 'Front fog lamps only (LED)' },
      { key: 'none', label: 'None' },
      { key: 'halogenPenalty', label: 'Halogen fog lights penalty', min: -5, max: 0, step: 0.25 },
    ],
  },
  {
    id: 'panoramicSunroof',
    title: 'Sunroof',
    subtitle: 'Feel Good · Good to Have tier points',
    fields: [
      { key: 'panoramic', label: 'Panoramic sunroof' },
      { key: 'standard', label: 'Standard sunroof' },
      { key: 'none', label: 'No sunroof' },
    ],
  },
  {
    id: 'paddleShifter',
    title: 'Paddle Shifter + Manual Override',
    subtitle: 'Feel Good · Good to Have tier points',
    fields: [
      { key: 'both', label: 'Paddles + manual override' },
      { key: 'single', label: 'Single (paddle or override)' },
      { key: 'none', label: 'None / MT' },
    ],
  },
  {
    id: 'typeCWirelessCharger',
    title: 'Type-C & Wireless Charger',
    subtitle: 'Feel Good · Good to Have tier points',
    fields: [
      { key: 'both', label: 'F&R Type-C + Wireless' },
      { key: 'partial', label: 'Partial charging' },
      { key: 'none', label: 'Basic USB / 12V' },
    ],
  },
  {
    id: 'adas',
    title: 'ADAS Unified w/ ACC',
    subtitle: 'Feel Good · Luxe tier points',
    fields: [
      { key: 'l2RadarStopGo', label: 'Level 2 (Radar+Cam Stop&Go)' },
      { key: 'l2CamOrNoStopGo', label: 'Level 2 (Cam-only / no Stop&Go)' },
      { key: 'l1Basic', label: 'Level 1 / Basic ADAS' },
      { key: 'none', label: 'No ADAS' },
    ],
  },
  {
    id: 'electricSeatMemory',
    title: 'Electric Seat w/ Memory',
    subtitle: 'Feel Good · Luxe tier points',
    fields: [
      { key: 'memory', label: 'Powered + memory' },
      { key: 'electricOnly', label: 'Powered (no memory)' },
      { key: 'none', label: 'Manual adjustment' },
    ],
  },
  {
    id: 'electricTailgate',
    title: 'Electric Tailgate',
    subtitle: 'Feel Good · Luxe tier points',
    fields: [
      { key: 'poweredGesture', label: 'Powered w/ gesture control' },
      { key: 'poweredButton', label: 'Button-based powered' },
      { key: 'manual', label: 'Manual / latch release' },
    ],
  },
  {
    id: 'oneTouchWindows',
    title: 'One-Touch Up/Down Windows',
    subtitle: 'Feel Good · Luxe tier points',
    fields: [
      { key: 'all', label: 'All 4 windows' },
      { key: 'driver', label: 'Driver window only' },
      { key: 'none', label: 'None' },
    ],
  },
  {
    id: 'partialDisplay',
    title: 'Partial-Score Reference Tiers',
    subtitle: 'Syncs with Scoring Reference table',
    fields: [
      { key: 'autoAcToggle', label: 'Auto AC: Toggle/touch manual' },
      { key: 'autoAcManual', label: 'Auto AC: Basic manual' },
      { key: 'hillStartOnly', label: 'Hill Start only (no Descent)' },
      { key: 'tpmsIndirect', label: 'TPMS: Indirect warning' },
      { key: 'corneringFogAssist', label: 'Cornering: Fog-lamp assist' },
      { key: 'driveModesStandard', label: 'Drive Modes: 2–3 standard' },
      { key: 'driveModesBasic', label: 'Drive Modes: Single Eco' },
      { key: 'ventilatedPartial', label: 'Ventilated Seats: Partial' },
      { key: 'leatheretteSemi', label: 'Leatherette: Semi/mix' },
      { key: 'ambientMulti', label: 'Ambient: Multi-color' },
      { key: 'ambientSingle', label: 'Ambient: Single-color' },
      { key: 'ambientBasic', label: 'Ambient: Basic footwell' },
    ],
  },
];

export const AdminView: React.FC<AdminViewProps> = ({
  initialSection = 'weights',
  initialVariantId,
}) => {
  const {
    weights,
    rubricTiers,
    allVariants,
    allCarsById,
    variantOverrides,
    scoredVariants,
    ingestDrafts,
    applyAdminConfig,
    resetRubricDefaults,
    exportBackupJson,
    importBackupJson,
    navigate,
  } = useScoring();

  const [tab, setTab] = useState<AdminSection>(initialSection);

  useEffect(() => {
    setTab(initialSection);
  }, [initialSection]);

  const autoRemainingCount = useMemo(
    () => scoredVariants.filter((sv) => !sv.isVerified).length,
    [scoredVariants]
  );

  const isScoringTab = tab === 'weights' || tab === 'tiers';
  const [draftWeights, setDraftWeights] = useState<WeightConfig>(
    () => JSON.parse(JSON.stringify(weights)) as WeightConfig
  );
  const [draftTiers, setDraftTiers] = useState<RubricTierConfig>(
    () => JSON.parse(JSON.stringify(rubricTiers)) as RubricTierConfig
  );
  const [restoreError, setRestoreError] = useState<string | null>(null);
  const [restoreOk, setRestoreOk] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const defaultWeights = useMemo(() => createDefaultWeights(), []);

  const hasUnsavedChanges = useMemo(() => {
    return (
      JSON.stringify(draftWeights) !== JSON.stringify(weights) ||
      JSON.stringify(draftTiers) !== JSON.stringify(rubricTiers)
    );
  }, [draftWeights, weights, draftTiers, rubricTiers]);

  const modifiedWeightsCount = useMemo(() => {
    let c = 0;
    CORE_META.forEach((m) => {
      if (draftWeights.coreWeights[m.key] !== defaultWeights.coreWeights[m.key]) c += 1;
    });
    MUST_HAVE_META.forEach((m) => {
      if (draftWeights.mustHaveWeights[m.key] !== defaultWeights.mustHaveWeights[m.key]) c += 1;
    });
    FEEL_GOOD_META.forEach((m) => {
      if (draftWeights.feelGoodWeights[m.key] !== defaultWeights.feelGoodWeights[m.key]) c += 1;
    });
    return c;
  }, [draftWeights, defaultWeights]);

  const modifiedTiersCount = useMemo(() => countModifiedRubricTiers(draftTiers), [draftTiers]);

  // Live ranking-shift preview when user has unsaved edits
  const shiftPreview = useMemo(() => {
    if (!hasUnsavedChanges) return null;
    const { scoredVariants: nextScored } = scoreAllVariantsWithRegression(
      allVariants,
      allCarsById,
      draftWeights,
      draftTiers,
      variantOverrides
    );
    const currById = new Map(scoredVariants.map((s) => [s.variant.id, s]));
    let scoreChanged = 0;
    let maxDelta = 0;
    nextScored.forEach((ns) => {
      const prev = currById.get(ns.variant.id);
      if (!prev) return;
      const d = Math.abs(ns.totalScore - prev.totalScore);
      if (d >= 0.05) {
        scoreChanged += 1;
        if (d > maxDelta) maxDelta = d;
      }
    });

    const currTop10 = [...scoredVariants]
      .filter((s) => s.isVerified)
      .sort((a, b) => b.totalScore - a.totalScore)
      .slice(0, 10)
      .map((s) => s.variant.id);
    const nextTop10 = [...nextScored]
      .filter((s) => s.isVerified)
      .sort((a, b) => b.totalScore - a.totalScore)
      .slice(0, 10)
      .map((s) => s.variant.id);
    let rankShifts = 0;
    nextTop10.forEach((id, idx) => {
      if (currTop10[idx] !== id) rankShifts += 1;
    });

    return { scoreChanged, maxDelta, rankShifts };
  }, [hasUnsavedChanges, allVariants, allCarsById, draftWeights, draftTiers, variantOverrides, scoredVariants]);

  const handleApply = () => {
    applyAdminConfig(draftWeights, draftTiers);
  };

  const handleDiscard = () => {
    setDraftWeights(JSON.parse(JSON.stringify(weights)) as WeightConfig);
    setDraftTiers(JSON.parse(JSON.stringify(rubricTiers)) as RubricTierConfig);
  };

  const handleResetDefaults = () => {
    const dw = createDefaultWeights();
    const dt = createDefaultRubricTiers();
    setDraftWeights(dw);
    setDraftTiers(dt);
    resetRubricDefaults();
  };

  const handleDownloadBackup = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `autometric-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRestoreFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setRestoreError(null);
    setRestoreOk(false);
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = importBackupJson(text);
      if (!result.ok) {
        setRestoreError(result.error);
      } else {
        setRestoreOk(true);
        const parsed = JSON.parse(text);
        if (parsed.weights) setDraftWeights(parsed.weights);
        if (parsed.rubricTiers) setDraftTiers(parsed.rubricTiers);
      }
    } catch {
      setRestoreError('Failed to read backup file.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const coreSum = CORE_META.reduce((s, m) => s + draftWeights.coreWeights[m.key], 0);
  const mustSum = MUST_HAVE_META.reduce((s, m) => s + draftWeights.mustHaveWeights[m.key], 0);
  const feelSum = FEEL_GOOD_META.reduce((s, m) => s + draftWeights.feelGoodWeights[m.key], 0);
  const pSum =
    draftWeights.pillars.core + draftWeights.pillars.mustHave + draftWeights.pillars.feelGood;
  const wCorePts = pSum > 0 ? (draftWeights.pillars.core / pSum) * 1000 : 700;
  const wMustPts = pSum > 0 ? (draftWeights.pillars.mustHave / pSum) * 1000 : 200;
  const wFeelPts = pSum > 0 ? (draftWeights.pillars.feelGood / pSum) * 1000 : 100;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-6">
      <header className="border-b border-slate-200 pb-5 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Admin
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Manage sub-category weights, discrete feature tier points, link ingestion, and
            variant verification in one workspace.
          </p>
        </div>

        {isScoringTab && (
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleRestoreFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-400 rounded-lg cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download Backup JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-400 rounded-lg cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              Restore Backup JSON
            </button>
          </div>
        )}
      </header>

      {/* Unified Admin Section Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex flex-wrap items-center p-0.5 bg-slate-100 border border-slate-200 rounded-lg text-xs"
          role="tablist"
          aria-label="Admin sections"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'weights'}
            onClick={() => {
              setTab('weights');
              if (initialSection !== 'weights' && initialSection !== 'tiers') {
                navigate({ view: 'admin' });
              }
            }}
            className={`px-4 py-2 rounded-md font-medium cursor-pointer whitespace-nowrap ${
              tab === 'weights' ? 'bg-white text-slate-900 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sub-Category Weights{' '}
            {modifiedWeightsCount > 0 && (
              <span className="font-mono text-amber-700 ml-1">({modifiedWeightsCount})</span>
            )}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'tiers'}
            onClick={() => {
              setTab('tiers');
              if (initialSection !== 'weights' && initialSection !== 'tiers') {
                navigate({ view: 'admin' });
              }
            }}
            className={`px-4 py-2 rounded-md font-medium cursor-pointer whitespace-nowrap ${
              tab === 'tiers' ? 'bg-white text-slate-900 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Rubric Tier Points{' '}
            {modifiedTiersCount > 0 && (
              <span className="font-mono text-amber-700 ml-1">({modifiedTiersCount})</span>
            )}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'ingest'}
            onClick={() => {
              setTab('ingest');
              navigate({ view: 'ingest' });
            }}
            className={`px-4 py-2 rounded-md font-medium cursor-pointer whitespace-nowrap ${
              tab === 'ingest' ? 'bg-white text-slate-900 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Ingest{' '}
            {ingestDrafts.length > 0 && (
              <span className="font-mono text-slate-400 ml-1">({ingestDrafts.length})</span>
            )}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'verify'}
            onClick={() => {
              setTab('verify');
              navigate({ view: 'verify' });
            }}
            className={`px-4 py-2 rounded-md font-medium cursor-pointer whitespace-nowrap ${
              tab === 'verify' ? 'bg-white text-slate-900 font-semibold shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Verify{' '}
            <span className="font-mono text-slate-400 ml-1">({autoRemainingCount})</span>
          </button>
        </div>
      </div>

      {/* Sticky Preview & Save Action Bar (only for Weights & Rubric Tiers) */}
      {isScoringTab && (
        <section className="sticky top-14 z-20 bg-slate-900 text-white rounded-xl px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs">
            <span className="font-semibold">
              {hasUnsavedChanges ? (
                <span className="text-amber-300">Unsaved changes</span>
              ) : (
                <span className="text-emerald-400">All changes applied</span>
              )}
            </span>
            <span className="text-slate-300 font-mono tabular-nums">
              {modifiedWeightsCount} weights · {modifiedTiersCount} tier points differ from defaults
            </span>
            {shiftPreview && (
              <span className="text-sky-300 font-mono tabular-nums">
                Preview: {shiftPreview.scoreChanged} scores change (max ±{shiftPreview.maxDelta.toFixed(1)}) ·{' '}
                {shiftPreview.rankShifts} top-10 shifts
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleResetDefaults}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Defaults
            </button>
            {hasUnsavedChanges && (
              <button
                type="button"
                onClick={handleDiscard}
                className="px-3 py-1.5 text-xs font-medium text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg cursor-pointer"
              >
                Discard
              </button>
            )}
            <button
              type="button"
              onClick={handleApply}
              disabled={!hasUnsavedChanges}
              className="px-4 py-1.5 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 disabled:opacity-40 rounded-lg cursor-pointer"
            >
              Apply Changes
            </button>
          </div>
        </section>
      )}

      {isScoringTab && restoreError && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{restoreError}</span>
        </div>
      )}
      {isScoringTab && restoreOk && (
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Backup JSON validated and restored to browser storage.</span>
        </div>
      )}

      {/* Tab 1: Sub-Category Weights */}
      {tab === 'weights' && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Core Mechanicals',
              sum: coreSum,
              catPts: wCorePts,
              defaultSum: 650,
              meta: CORE_META,
              map: draftWeights.coreWeights,
              defMap: defaultWeights.coreWeights,
              update: (k: string, v: number) =>
                setDraftWeights((p) => ({
                  ...p,
                  coreWeights: { ...p.coreWeights, [k]: v },
                })),
            },
            {
              title: 'Must Have Features',
              sum: mustSum,
              catPts: wMustPts,
              defaultSum: 300,
              meta: MUST_HAVE_META,
              map: draftWeights.mustHaveWeights,
              defMap: defaultWeights.mustHaveWeights,
              update: (k: string, v: number) =>
                setDraftWeights((p) => ({
                  ...p,
                  mustHaveWeights: { ...p.mustHaveWeights, [k]: v },
                })),
            },
            {
              title: 'Feel Good Features',
              sum: feelSum,
              catPts: wFeelPts,
              defaultSum: 200,
              meta: FEEL_GOOD_META,
              map: draftWeights.feelGoodWeights,
              defMap: defaultWeights.feelGoodWeights,
              update: (k: string, v: number) =>
                setDraftWeights((p) => ({
                  ...p,
                  feelGoodWeights: { ...p.feelGoodWeights, [k]: v },
                })),
            },
          ].map((col) => (
            <div key={col.title} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
                <h2 className="text-xs font-bold text-slate-900">{col.title}</h2>
                <span className="font-mono tabular-nums text-[11px] text-slate-600">
                  Sum {col.sum} <span className="text-slate-400">(def {col.defaultSum})</span>
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {col.meta.map((m) => {
                  const val = (col.map as Record<string, number>)[m.key];
                  const defVal = (col.defMap as Record<string, number>)[m.key];
                  const modified = val !== defVal;
                  const eff = col.sum > 0 ? (val / col.sum) * col.catPts : 0;
                  return (
                    <div key={m.key} className="px-4 py-2 flex items-center justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <div className={`truncate ${modified ? 'font-semibold text-amber-800' : 'text-slate-800'}`} title={m.label}>
                          {m.label}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono tabular-nums">
                          Def {defVal} · Eff {eff.toFixed(1)}/1000
                        </div>
                      </div>
                      <input
                        type="number"
                        min="0"
                        max="300"
                        step="1"
                        value={val}
                        onChange={(e) => {
                          const num = Math.max(0, Math.min(300, Math.round(Number(e.target.value) || 0)));
                          col.update(m.key, num);
                        }}
                        className={`w-18 px-2 py-1 text-right font-mono tabular-nums text-xs border rounded focus:outline-none focus:border-slate-900 shrink-0 ${
                          modified ? 'border-amber-400 bg-amber-50' : 'border-slate-300 bg-white'
                        }`}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Tab 2: Rubric Tier Points */}
      {tab === 'tiers' && (
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {TIER_GROUPS.map((group) => {
            const gDraft = draftTiers[group.id] as Record<string, number>;
            const gDef = DEFAULT_RUBRIC_TIERS[group.id] as Record<string, number>;
            return (
              <div key={group.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
                  <h2 className="text-xs font-bold text-slate-900">{group.title}</h2>
                  <p className="text-[11px] text-slate-500 mt-0.5">{group.subtitle}</p>
                </div>
                <div className="divide-y divide-slate-100">
                  {group.fields.map((f) => {
                    const val = gDraft[f.key];
                    const defVal = gDef[f.key];
                    const modified = Math.abs(val - defVal) > 1e-4;
                    return (
                      <div key={f.key} className="px-4 py-2 flex items-center justify-between gap-3 text-xs">
                        <div className="min-w-0">
                          <div className={`truncate ${modified ? 'font-semibold text-amber-800' : 'text-slate-800'}`} title={f.label}>
                            {f.label}
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono tabular-nums">
                            Default {Number.isInteger(defVal) ? defVal : defVal.toFixed(2)}
                          </div>
                        </div>
                        <input
                          type="number"
                          step={f.step ?? 0.1}
                          min={f.min ?? 0}
                          max={f.max ?? 12}
                          value={Number.isInteger(val) ? val : Number(val.toFixed(2))}
                          onChange={(e) => {
                            const num = Number(e.target.value);
                            if (!Number.isFinite(num)) return;
                            const clamped = Math.max(f.min ?? 0, Math.min(f.max ?? 12, num));
                            setDraftTiers((prev) => ({
                              ...prev,
                              [group.id]: {
                                ...(prev[group.id] as Record<string, number>),
                                [f.key]: clamped,
                              },
                            }));
                          }}
                          className={`w-20 px-2 py-1 text-right font-mono tabular-nums text-xs border rounded focus:outline-none focus:border-slate-900 shrink-0 ${
                            modified ? 'border-amber-400 bg-amber-50' : 'border-slate-300 bg-white'
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* Tab 3: Data Ingestion */}
      {tab === 'ingest' && <IngestView embedded />}

      {/* Tab 4: Verification Queue */}
      {tab === 'verify' && <VerifyView embedded initialVariantId={initialVariantId} />}
    </div>
  );
};
