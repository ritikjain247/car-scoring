import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BadgeCheck,
  Calculator,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Link2,
  Loader2,
  RotateCcw,
  Save,
  Search,
  Trash2,
} from 'lucide-react';
import { useScoring } from '../context/ScoringContext';
import {
  CarWaleIngestPayloadData,
  computeScoresFromSpecPayload,
  normalizeRubricsWheelSize,
  PLATFORM_CORE_KEYS,
  VALID_POWERTRAINS,
  VALID_SEGMENTS,
  VALID_TRANSMISSIONS,
} from '../engine/ingestMapping';
import {
  calcEnginePerformanceScore,
  calcFuelEfficiency,
  calcReliabilityScore,
  calcTransmissionScore,
  CORE_META,
  FEEL_GOOD_META,
  MUST_HAVE_META,
} from '../engine/scoring';
import { formatStandardVariantName } from '../engine/naming';
import { matchesSearchQuery } from '../engine/search';
import {
  CarModel,
  Powertrain,
  ScoredVariant,
  Segment,
  SubCategoryKey,
  Transmission,
} from '../types/car';

interface VerifyViewProps {
  initialVariantId?: string;
  embedded?: boolean;
}

type QueueTab = 'auto' | 'drafts' | 'verified';
type CarAssignMode = 'current' | 'existing' | 'new';

interface EditingMetaState {
  carAssignMode: CarAssignMode;
  targetCarId: string;
  brand: string;
  carName: string;
  primarySegment: Segment;
  bodyStyle: string;
  seatingCapacity: 5 | 7;
  ncapRating: string;
  groundClearanceMm: string;
  bootSpaceL: string;
  lengthMm: string;
  widthMm: string;
  heightMm: string;
  wheelbaseMm: string;
  variantName: string;
  onRoadPriceLakhs: string;
  powertrain: Powertrain;
  transmission: Transmission;
  powerBhp: string;
  torqueNm: string;
  batteryKwh: string;
  cylinders?: 3 | 4;
  dctClutchType?: 'wet' | 'dry';
}

function fmtTier(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1).replace(/\.0$/, '');
}

function buildMetaFromScoredVariant(sv: ScoredVariant): EditingMetaState {
  return {
    carAssignMode: 'current',
    targetCarId: sv.car.id,
    brand: sv.car.brand,
    carName: sv.car.name,
    primarySegment: sv.car.primarySegment,
    bodyStyle: sv.car.bodyStyle,
    seatingCapacity: sv.car.seatingCapacity,
    ncapRating: sv.car.ncapRating,
    groundClearanceMm: String(sv.car.groundClearanceMm ?? ''),
    bootSpaceL: String(sv.car.bootSpaceL ?? ''),
    lengthMm: sv.car.dimensionsMm?.length ? String(sv.car.dimensionsMm.length) : '',
    widthMm: sv.car.dimensionsMm?.width ? String(sv.car.dimensionsMm.width) : '',
    heightMm: sv.car.dimensionsMm?.height ? String(sv.car.dimensionsMm.height) : '',
    wheelbaseMm: sv.car.dimensionsMm?.wheelbase ? String(sv.car.dimensionsMm.wheelbase) : '',
    variantName: sv.variant.variantName,
    onRoadPriceLakhs: String(sv.variant.onRoadPriceLakhs),
    powertrain: sv.variant.powertrain,
    transmission: sv.variant.transmission,
    powerBhp: String(sv.variant.powerBhp),
    torqueNm: String(sv.variant.torqueNm),
    batteryKwh: sv.variant.batteryKwh ? String(sv.variant.batteryKwh) : '',
    cylinders: sv.variant.cylinders,
    dctClutchType: sv.variant.dctClutchType,
  };
}

export const VerifyView: React.FC<VerifyViewProps> = ({ initialVariantId, embedded = false }) => {
  const {
    allCars,
    allCarsById,
    scoredVariants,
    variantOverrides,
    weights,
    rubricTiers,
    vfmRegression,
    saveVariantOverride,
    verifyVariant,
    revertVariantToAuto,
    clearVariantOverride,
    deleteVariant,
    updateCarMetadata,
    updateVariantMetadata,
    reassignVariantToNewCar,
    navigate,
    showToast,
  } = useScoring();

  const [tab, setTab] = useState<QueueTab>('auto');
  const [searchQuery, setSearchQuery] = useState('');
  const [segmentFilter, setSegmentFilter] = useState<'All' | Segment>('All');
  const [brandFilter, setBrandFilter] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(initialVariantId ?? null);
  const [editingScores, setEditingScores] = useState<Record<SubCategoryKey, number> | null>(null);
  const [editingMeta, setEditingMeta] = useState<EditingMetaState | null>(null);
  const [editingNotes, setEditingNotes] = useState('');
  const [detailsOpen, setDetailsOpen] = useState<boolean>(true);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // CarWale fetch state inside expanded editor
  const [carwaleUrl, setCarwaleUrl] = useState('');
  const [carwaleCity, setCarwaleCity] = useState('');
  const [carwaleLoading, setCarwaleLoading] = useState(false);
  const [carwaleError, setCarwaleError] = useState<string | null>(null);
  const [carwaleNotice, setCarwaleNotice] = useState<string | null>(null);
  const [carwaleVersions, setCarwaleVersions] = useState<
    Array<{ versionId: number; versionName: string; onRoadPriceLakhs: number }>
  >([]);
  const [selectedVersionId, setSelectedVersionId] = useState<number | null>(null);

  const tierHints = useMemo(() => {
    const t = rubricTiers;
    return {
      transmission: `EV/Hyb ${fmtTier(t.transmission.evHybrid)} · TC ${fmtTier(t.transmission.tc)} · CVT ${fmtTier(t.transmission.cvt)} · DCT ${fmtTier(t.transmission.wetDct)}/${fmtTier(t.transmission.dryDct)} · AMT ${fmtTier(t.transmission.amt)} · MT ${fmtTier(t.transmission.mt)}`,
      camera360: `360 ${fmtTier(t.camera360.surround)} · Rev+G ${fmtTier(t.camera360.reverseGuidance)} · Rev ${fmtTier(t.camera360.reverseOnly)} · None 0`,
      epbAutoHold: `Both ${fmtTier(t.epbAutoHold.both)} · EPB ${fmtTier(t.epbAutoHold.epbOnly)} · None 0`,
      autoFoldingOrvm: `Auto ${fmtTier(t.autoFoldingOrvm.auto)} · Elec ${fmtTier(t.autoFoldingOrvm.electric)} · None 0`,
      armrest: `F&R ${fmtTier(t.armrest.frontRear)} · Front ${fmtTier(t.armrest.frontOnly)} · None 0`,
      fogLights: `F&R ${fmtTier(t.fogLights.frontRear)} · Front ${fmtTier(t.fogLights.frontOnly)} · Halogen ${fmtTier(t.fogLights.halogenPenalty)} · None 0`,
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

  const sortedCars = useMemo(
    () =>
      [...allCars].sort((a, b) =>
        `${a.brand} ${a.name}`.localeCompare(`${b.brand} ${b.name}`)
      ),
    [allCars]
  );

  const openEditor = (sv: ScoredVariant) => {
    const initial = {} as Record<SubCategoryKey, number>;
    sv.details.forEach((d) => {
      initial[d.key] = Math.round(d.rawScoreOutOf10 * 100) / 100;
    });
    const noteText = variantOverrides[sv.variant.id]?.notes ?? '';
    const urlMatch = noteText.match(/https?:\/\/[^\s]*carwale\.com[^\s]*/i);
    setExpandedId(sv.variant.id);
    setEditingScores(initial);
    setEditingMeta(buildMetaFromScoredVariant(sv));
    setEditingNotes(noteText);
    setConfirmDeleteId(null);
    setCarwaleUrl(sv.variant.sourceUrl || (urlMatch ? urlMatch[0] : ''));
    setCarwaleError(null);
    setCarwaleNotice(null);
    setCarwaleVersions([]);
    setSelectedVersionId(null);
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
    return scoredVariants
      .filter((sv) => {
        if (tab === 'auto' && sv.isVerified) return false;
        if (tab === 'verified' && !sv.isVerified) return false;
        if (tab === 'drafts' && (sv.isVerified || !variantOverrides[sv.variant.id]?.rawOverrides)) {
          return false;
        }
        if (segmentFilter !== 'All' && !sv.car.segments.includes(segmentFilter)) return false;
        if (brandFilter !== 'All' && sv.car.brand !== brandFilter) return false;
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
      })
      .sort((a, b) => {
        if (a.car.brand !== b.car.brand) return a.car.brand.localeCompare(b.car.brand);
        if (a.car.name !== b.car.name) return a.car.name.localeCompare(b.car.name);
        return a.variant.onRoadPriceLakhs - b.variant.onRoadPriceLakhs;
      });
  }, [scoredVariants, variantOverrides, tab, segmentFilter, brandFilter, searchQuery]);

  const calcPreview = (
    sv: ScoredVariant,
    rawMap: Record<SubCategoryKey, number>,
    overridePrice?: number
  ) => {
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
    const price = Math.max(0.1, overridePrice && overridePrice > 0 ? overridePrice : sv.variant.onRoadPriceLakhs);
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

  const applyMetadataChanges = (sv: ScoredVariant, meta: EditingMetaState): boolean => {
    const nextPrice = Number(meta.onRoadPriceLakhs);
    const nextBhp = Number(meta.powerBhp);
    const nextTorque = Number(meta.torqueNm);
    const nextBattery = meta.batteryKwh.trim() ? Number(meta.batteryKwh) : undefined;
    const nextTrimName = meta.variantName.trim() || sv.variant.variantName;

    const dimsLen = Number(meta.lengthMm);
    const dimsWid = Number(meta.widthMm);
    const dimsHei = Number(meta.heightMm);
    const dimsWb = Number(meta.wheelbaseMm);
    const nextDimensions =
      dimsLen > 0 && dimsWid > 0 && dimsHei > 0
        ? { length: dimsLen, width: dimsWid, height: dimsHei, wheelbase: dimsWb > 0 ? dimsWb : 0 }
        : sv.car.dimensionsMm;

    const carPatch: Partial<CarModel> = {
      brand: meta.brand.trim() || sv.car.brand,
      name: meta.carName.trim() || sv.car.name,
      primarySegment: meta.primarySegment,
      segments: sv.car.segments.includes(meta.primarySegment)
        ? [meta.primarySegment, ...sv.car.segments.filter((s) => s !== meta.primarySegment)]
        : [meta.primarySegment],
      bodyStyle: meta.bodyStyle.trim() || sv.car.bodyStyle,
      seatingCapacity: meta.seatingCapacity,
      ncapRating: meta.ncapRating.trim() || sv.car.ncapRating,
      groundClearanceMm: Number(meta.groundClearanceMm) > 0 ? Number(meta.groundClearanceMm) : sv.car.groundClearanceMm,
      bootSpaceL: Number(meta.bootSpaceL) > 0 ? Number(meta.bootSpaceL) : sv.car.bootSpaceL,
      dimensionsMm: nextDimensions,
    };

    let targetCarName = carPatch.name || sv.car.name;
    let carIdChanged = false;
    let nextCarId = sv.car.id;

    if (meta.carAssignMode === 'current') {
      const carChanged =
        carPatch.brand !== sv.car.brand ||
        carPatch.name !== sv.car.name ||
        carPatch.primarySegment !== sv.car.primarySegment ||
        carPatch.bodyStyle !== sv.car.bodyStyle ||
        carPatch.seatingCapacity !== sv.car.seatingCapacity ||
        carPatch.ncapRating !== sv.car.ncapRating ||
        carPatch.groundClearanceMm !== sv.car.groundClearanceMm ||
        carPatch.bootSpaceL !== sv.car.bootSpaceL ||
        JSON.stringify(carPatch.dimensionsMm) !== JSON.stringify(sv.car.dimensionsMm);
      if (carChanged) {
        updateCarMetadata(sv.car.id, carPatch);
      }
    } else if (meta.carAssignMode === 'existing' && meta.targetCarId && allCarsById[meta.targetCarId]) {
      if (meta.targetCarId !== sv.car.id) {
        nextCarId = meta.targetCarId;
        targetCarName = allCarsById[meta.targetCarId].name;
        carIdChanged = true;
      }
    } else if (meta.carAssignMode === 'new') {
      if (!meta.brand.trim() || !meta.carName.trim()) {
        showToast('Enter both Brand and Model Name to create a new car', 'warning');
        return false;
      }
      nextCarId = reassignVariantToNewCar(
        sv.variant.id,
        {
          name: meta.carName.trim(),
          brand: meta.brand.trim(),
          primarySegment: meta.primarySegment,
          segments: [meta.primarySegment],
          bodyStyle: meta.bodyStyle.trim() || meta.primarySegment,
          groundClearanceMm: Number(meta.groundClearanceMm) > 0 ? Number(meta.groundClearanceMm) : 180,
          bootSpaceL: Number(meta.bootSpaceL) > 0 ? Number(meta.bootSpaceL) : 380,
          seatingCapacity: meta.seatingCapacity,
          ncapRating: meta.ncapRating.trim() || 'Not Tested',
          dimensionsMm: nextDimensions,
          summary: `${meta.brand.trim()} ${meta.carName.trim()} added via verification editor.`,
        },
        sv.car.id
      );
      targetCarName = meta.carName.trim();
      carIdChanged = true;
    }

    const variantPatch: Partial<ScoredVariant['variant']> = {
      variantName: nextTrimName,
      fullName: `${targetCarName} ${nextTrimName}`.trim(),
      onRoadPriceLakhs: nextPrice > 0 ? nextPrice : sv.variant.onRoadPriceLakhs,
      powertrain: meta.powertrain,
      transmission: meta.transmission,
      powerBhp: nextBhp > 0 ? nextBhp : sv.variant.powerBhp,
      torqueNm: nextTorque >= 0 ? nextTorque : sv.variant.torqueNm,
      batteryKwh: nextBattery && nextBattery > 0 ? nextBattery : undefined,
      cylinders: meta.cylinders,
      dctClutchType: meta.dctClutchType,
      ...(carIdChanged ? { carId: nextCarId, coreProfileName: undefined } : {}),
    };

    const variantChanged =
      carIdChanged ||
      variantPatch.variantName !== sv.variant.variantName ||
      variantPatch.onRoadPriceLakhs !== sv.variant.onRoadPriceLakhs ||
      variantPatch.powertrain !== sv.variant.powertrain ||
      variantPatch.transmission !== sv.variant.transmission ||
      variantPatch.powerBhp !== sv.variant.powerBhp ||
      variantPatch.torqueNm !== sv.variant.torqueNm ||
      variantPatch.batteryKwh !== sv.variant.batteryKwh ||
      variantPatch.cylinders !== sv.variant.cylinders ||
      variantPatch.dctClutchType !== sv.variant.dctClutchType;

    if (variantChanged) {
      updateVariantMetadata(sv.variant.id, variantPatch);
    }
    return true;
  };

  const handleRecalcFormulas = (sv: ScoredVariant) => {
    if (!editingMeta || !editingScores) return;
    const brand =
      editingMeta.carAssignMode === 'existing' && allCarsById[editingMeta.targetCarId]
        ? allCarsById[editingMeta.targetCarId].brand
        : editingMeta.brand.trim() || sv.car.brand;
    const bhp = Number(editingMeta.powerBhp) || sv.variant.powerBhp;
    const torque = Number(editingMeta.torqueNm) || sv.variant.torqueNm;
    const battery = editingMeta.batteryKwh.trim() ? Number(editingMeta.batteryKwh) : undefined;

    const rel = calcReliabilityScore(
      brand,
      editingMeta.powertrain,
      editingMeta.transmission,
      bhp,
      editingMeta.cylinders,
      editingMeta.dctClutchType,
      battery
    );
    const eng = calcEnginePerformanceScore(bhp, torque, editingMeta.powertrain, editingMeta.transmission, brand);
    const tx = calcTransmissionScore(
      editingMeta.powertrain,
      editingMeta.transmission,
      bhp,
      editingMeta.dctClutchType,
      rubricTiers
    );
    const fe = calcFuelEfficiency(
      editingMeta.powertrain,
      bhp,
      brand,
      editingMeta.transmission,
      battery
    );

    setEditingScores((prev) =>
      prev
        ? {
            ...prev,
            reliability: rel.score,
            enginePerformance: eng.score,
            transmission: tx.score,
            fuelEfficiency: fe.score,
          }
        : null
    );
    showToast(
      `Recalculated formulas for ${brand} · ${editingMeta.powertrain} ${editingMeta.transmission}`,
      'success'
    );
  };

  const handleFetchFromCarWale = async (sv: ScoredVariant, overrideVersionId?: number) => {
    const trimmed = carwaleUrl.trim();
    if (!trimmed) {
      setCarwaleError('Paste a CarWale variant URL first.');
      return;
    }
    setCarwaleError(null);
    setCarwaleNotice(null);
    setCarwaleLoading(true);
    try {
      const response = await fetch('/api/ingest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: trimmed,
          cityHint: carwaleCity.trim() || undefined,
          versionId: overrideVersionId,
        }),
      });
      const payload = (await response.json()) as {
        error?: string;
        data?: CarWaleIngestPayloadData;
        availableVersions?: Array<{ versionId: number; versionName: string; onRoadPriceLakhs: number }>;
        selectedVersionId?: number | null;
        sourceUrl?: string;
      };
      if (!response.ok || !payload.data) {
        setCarwaleError(payload.error || 'Could not scrape this CarWale URL.');
        return;
      }

      setCarwaleVersions(Array.isArray(payload.availableVersions) ? payload.availableVersions : []);
      setSelectedVersionId(typeof payload.selectedVersionId === 'number' ? payload.selectedVersionId : null);

      const d = payload.data;
      const rubricsClean = normalizeRubricsWheelSize(d.rubrics);
      const cleanPt = VALID_POWERTRAINS.includes(d.variant.powertrain)
        ? d.variant.powertrain
        : sv.variant.powertrain;
      const cleanTx = VALID_TRANSMISSIONS.includes(d.variant.transmission)
        ? d.variant.transmission
        : sv.variant.transmission;
      const cleanSeg = VALID_SEGMENTS.includes(d.car.primarySegment)
        ? d.car.primarySegment
        : sv.car.primarySegment;
      const cyl: 3 | 4 | undefined =
        d.variant.cylinders === 3 ? 3 : d.variant.cylinders === 4 ? 4 : undefined;
      const dct: 'wet' | 'dry' | undefined =
        d.variant.dctClutchType === 'wet' || d.variant.dctClutchType === 'dry'
          ? d.variant.dctClutchType
          : undefined;

      // Preserve existing subjective/platform core scores so CarWale refresh doesn't overwrite manual reviews
      const preservedCore: Partial<Record<SubCategoryKey, number>> = {};
      PLATFORM_CORE_KEYS.forEach((k) => {
        const val = editingScores?.[k] ?? sv.details.find((x) => x.key === k)?.rawScoreOutOf10;
        if (typeof val === 'number' && Number.isFinite(val)) {
          preservedCore[k] = val;
        }
      });

      const computed = computeScoresFromSpecPayload(
        d.car.brand || editingMeta?.brand || sv.car.brand,
        cleanPt,
        cleanTx,
        Number(d.variant.powerBhp) || sv.variant.powerBhp,
        Number(d.variant.torqueNm) || sv.variant.torqueNm,
        cyl,
        dct,
        d.variant.batteryKwh ? Number(d.variant.batteryKwh) : undefined,
        rubricsClean,
        d.mustHave,
        d.feelGood,
        d.coreEstimate ?? {},
        rubricTiers,
        preservedCore
      );

      let changedCount = 0;
      const nextScores = { ...(editingScores ?? ({} as Record<SubCategoryKey, number>)) };
      ([...CORE_META, ...MUST_HAVE_META, ...FEEL_GOOD_META]).forEach((m) => {
        const nextVal = computed[m.key];
        if (typeof nextVal === 'number' && Number.isFinite(nextVal)) {
          if (Math.abs((nextScores[m.key] ?? 0) - nextVal) > 1e-3) {
            changedCount += 1;
          }
          nextScores[m.key] = Math.round(nextVal * 100) / 100;
        }
      });
      setEditingScores(nextScores);

      const standardized = formatStandardVariantName({
        carName: d.car.name || editingMeta?.carName || sv.car.name,
        rawVariantName: d.variant.variantName || editingMeta?.variantName || sv.variant.variantName,
        powertrain: cleanPt,
        transmission: cleanTx,
        batteryKwh: d.variant.batteryKwh ? Number(d.variant.batteryKwh) : undefined,
      });

      // Update inline metadata from CarWale so misclassified models (e.g., Suzuki Aeris -> Tata Aeris) update cleanly
      setEditingMeta((prev) => {
        if (!prev) return prev;
        const brandChanged =
          d.car.brand && d.car.brand.toLowerCase() !== sv.car.brand.toLowerCase();
        const nameChanged =
          d.car.name && d.car.name.toLowerCase() !== sv.car.name.toLowerCase();
        return {
          ...prev,
          carAssignMode: brandChanged || nameChanged ? 'current' : prev.carAssignMode,
          brand: d.car.brand || prev.brand,
          carName: d.car.name || prev.carName,
          primarySegment: cleanSeg,
          bodyStyle: d.car.bodyStyle || prev.bodyStyle,
          seatingCapacity: d.car.seatingCapacity === 7 ? 7 : d.car.seatingCapacity === 5 ? 5 : prev.seatingCapacity,
          ncapRating: d.car.ncapRating && d.car.ncapRating !== 'Not Tested' ? d.car.ncapRating : prev.ncapRating,
          groundClearanceMm: d.car.groundClearanceMm > 0 ? String(d.car.groundClearanceMm) : prev.groundClearanceMm,
          bootSpaceL: d.car.bootSpaceL > 0 ? String(d.car.bootSpaceL) : prev.bootSpaceL,
          lengthMm: d.car.lengthMm && d.car.lengthMm > 0 ? String(d.car.lengthMm) : prev.lengthMm,
          widthMm: d.car.widthMm && d.car.widthMm > 0 ? String(d.car.widthMm) : prev.widthMm,
          heightMm: d.car.heightMm && d.car.heightMm > 0 ? String(d.car.heightMm) : prev.heightMm,
          wheelbaseMm: d.car.wheelbaseMm && d.car.wheelbaseMm > 0 ? String(d.car.wheelbaseMm) : prev.wheelbaseMm,
          variantName: standardized.variantName || prev.variantName,
          onRoadPriceLakhs: d.variant.onRoadPriceLakhs > 0 ? String(d.variant.onRoadPriceLakhs) : prev.onRoadPriceLakhs,
          powertrain: cleanPt,
          transmission: cleanTx,
          powerBhp: d.variant.powerBhp > 0 ? String(d.variant.powerBhp) : prev.powerBhp,
          torqueNm: d.variant.torqueNm > 0 ? String(d.variant.torqueNm) : prev.torqueNm,
          batteryKwh: d.variant.batteryKwh ? String(d.variant.batteryKwh) : prev.batteryKwh,
          cylinders: cyl ?? prev.cylinders,
          dctClutchType: dct ?? prev.dctClutchType,
        };
      });

      const resolvedUrl = payload.sourceUrl || trimmed;
      setCarwaleUrl(resolvedUrl);
      updateVariantMetadata(sv.variant.id, { sourceUrl: resolvedUrl });
      if (!editingNotes.trim()) {
        setEditingNotes(`Source: ${resolvedUrl}`);
      }
      setDetailsOpen(true);
      setCarwaleNotice(
        `Loaded ${d.car.brand} ${standardized.fullName} (${changedCount} score field${changedCount === 1 ? '' : 's'} updated). Review below and click Save Draft or Approve & Verify.`
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Network error';
      setCarwaleError(`Failed to reach scraper endpoint: ${msg}`);
    } finally {
      setCarwaleLoading(false);
    }
  };

  const handleSaveDraft = (sv: ScoredVariant) => {
    if (!editingScores) return;
    if (editingMeta && !applyMetadataChanges(sv, editingMeta)) return;
    const diff = buildDiffOverrides(sv, editingScores);
    saveVariantOverride(
      sv.variant.id,
      diff,
      sv.isVerified ? 'verified' : 'auto',
      editingNotes.trim() || undefined
    );
    showToast(`Saved draft edits for ${editingMeta?.carName ?? sv.car.name} ${editingMeta?.variantName ?? sv.variant.variantName}`, 'success');
  };

  const handleApproveVerify = (sv: ScoredVariant) => {
    if (!editingScores) return;
    if (editingMeta && !applyMetadataChanges(sv, editingMeta)) return;
    const diff = buildDiffOverrides(sv, editingScores);
    verifyVariant(sv.variant.id, diff, editingNotes.trim() || undefined);
    setExpandedId(null);
    setEditingScores(null);
    setEditingMeta(null);
  };

  const handleConfirmDelete = (sv: ScoredVariant) => {
    deleteVariant(sv.variant.id);
    setConfirmDeleteId(null);
    if (expandedId === sv.variant.id) {
      setExpandedId(null);
      setEditingScores(null);
      setEditingMeta(null);
    }
  };

  const verifiedPct = counts.total > 0 ? Math.round((counts.verified / counts.total) * 100) : 0;

  return (
    <div className={embedded ? 'space-y-6' : 'max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-6'}>
      {/* Header & Progress */}
      <header
        className={
          embedded
            ? 'flex flex-wrap items-center justify-between gap-4'
            : 'border-b border-slate-200 pb-5 flex flex-wrap items-end justify-between gap-4'
        }
      >
        <div className="space-y-1.5">
          {!embedded && (
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Verification Queue
            </h1>
          )}
          <p className="text-sm text-slate-600 max-w-2xl">
            Review unverified trims inline, pull live specs &amp; rubric scores from a CarWale link,
            edit or reassign misclassified models, delete unwanted trims, and approve them into the Verified catalog.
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
            <option value="All">All Segments</option>
            {VALID_SEGMENTS.map((s) => (
              <option key={s} value={s}>{s}</option>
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
              const isConfirmingDelete = confirmDeleteId === sv.variant.id;
              const ov = variantOverrides[sv.variant.id];
              const hasLocalOverride = Boolean(
                ov && (ov.rawOverrides || ov.status !== (sv.variant.isVerified ? 'verified' : 'auto'))
              );
              const previewPrice =
                isExpanded && editingMeta ? Number(editingMeta.onRoadPriceLakhs) : undefined;
              const preview =
                isExpanded && editingScores ? calcPreview(sv, editingScores, previewPrice) : null;
              const totalDelta = preview ? preview.total - sv.totalScore : 0;

              return (
                <div key={sv.variant.id} className={isExpanded ? 'bg-slate-50/70' : 'bg-white'}>
                  <div
                    onClick={() => {
                      if (isExpanded) {
                        setExpandedId(null);
                        setEditingScores(null);
                        setEditingMeta(null);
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

                    <div className="flex items-center gap-4 shrink-0 text-right">
                      <div className="hidden md:block">
                        <div className="text-[10px] text-slate-400">Core / Must Have / Feel Good</div>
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
                        <div className="text-[10px] text-slate-400">VFM Score</div>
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

                      {!sv.isVerified && (
                        isConfirmingDelete ? (
                          <div
                            className="inline-flex items-center gap-1"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => handleConfirmDelete(sv)}
                              className="px-2 py-1 text-[11px] font-semibold text-white bg-red-600 hover:bg-red-700 rounded cursor-pointer"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1 text-[11px] font-medium text-slate-600 bg-white border border-slate-200 rounded cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setConfirmDeleteId(sv.variant.id);
                            }}
                            title="Delete unverified variant"
                            aria-label={`Delete ${sv.car.brand} ${sv.car.name} ${sv.variant.variantName}`}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )
                      )}

                      <span className="px-2.5 py-1 text-[11px] font-semibold text-slate-700 bg-white border border-slate-200 rounded-md">
                        {isExpanded ? 'Close' : 'Review'}
                      </span>
                    </div>
                  </div>

                  {/* Expanded Inline Editor */}
                  {isExpanded && editingScores && editingMeta && preview && (
                    <div className="px-4 sm:px-6 pb-5 pt-2 border-t border-slate-200 space-y-4">
                      {/* Live Before -> After Bar */}
                      <div className="bg-slate-900 text-white rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-4 text-xs">
                        <div className="flex flex-wrap items-center gap-5">
                          <div>
                            <div className="text-[10px] text-slate-400">Core Mechanicals</div>
                            <div className="font-mono tabular-nums">
                              {sv.corePct.toFixed(1)}% → <strong className="text-white">{preview.corePct.toFixed(1)}%</strong>
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] text-slate-400">Must Have Features</div>
                            <div className="font-mono tabular-nums">
                              {sv.mustHavePct.toFixed(1)}% → <strong className="text-white">{preview.mustPct.toFixed(1)}%</strong>
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] text-slate-400">Feel Good Features</div>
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
                            <div className="text-[10px] text-slate-400">VFM Score</div>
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
                          {!sv.isVerified && (
                            isConfirmingDelete ? (
                              <span className="inline-flex items-center gap-1.5 mr-1">
                                <button
                                  type="button"
                                  onClick={() => handleConfirmDelete(sv)}
                                  className="px-2.5 py-1.5 text-[11px] font-semibold text-white bg-red-600 hover:bg-red-700 rounded-md cursor-pointer"
                                >
                                  Confirm Delete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-2 py-1.5 text-[11px] text-slate-300 hover:text-white cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(sv.variant.id)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium text-red-300 hover:text-red-200 cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                                Delete
                              </button>
                            )
                          )}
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
                                setEditingMeta(null);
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

                      {/* Update Scores & Specs from CarWale Link */}
                      <div className="bg-sky-50/70 border border-sky-200 rounded-lg p-3.5 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="text-xs font-bold text-sky-950 flex items-center gap-2 flex-wrap">
                            <span className="inline-flex items-center gap-1.5">
                              <Link2 className="w-3.5 h-3.5 text-sky-700" />
                              Update from CarWale Link
                            </span>
                            {/^https?:\/\//i.test(carwaleUrl.trim()) && (
                              <a
                                href={carwaleUrl.trim()}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-700 hover:text-sky-950 hover:underline"
                              >
                                Open on CarWale
                                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                          <span className="text-[11px] text-sky-800">
                            Updates Must Have, Feel Good, formula Core scores &amp; specs while keeping your platform Core scores
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                          <input
                            type="url"
                            value={carwaleUrl}
                            onChange={(e) => setCarwaleUrl(e.target.value)}
                            placeholder="https://www.carwale.com/tata-cars/..."
                            className="md:col-span-7 px-3 py-1.5 text-xs font-mono bg-white border border-sky-300 rounded-md focus:outline-none focus:border-slate-900"
                          />
                          <input
                            type="text"
                            value={carwaleCity}
                            onChange={(e) => setCarwaleCity(e.target.value)}
                            placeholder="City (optional)"
                            className="md:col-span-2 px-2.5 py-1.5 text-xs bg-white border border-sky-300 rounded-md focus:outline-none focus:border-slate-900"
                          />
                          <button
                            type="button"
                            disabled={carwaleLoading}
                            onClick={() => void handleFetchFromCarWale(sv)}
                            className="md:col-span-3 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 rounded-md cursor-pointer whitespace-nowrap"
                          >
                            {carwaleLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                            {carwaleLoading ? 'Fetching...' : 'Fetch & Update Scores'}
                          </button>
                        </div>
                        {carwaleVersions.length > 1 && (
                          <div className="flex flex-wrap items-center gap-2 text-[11px]">
                            <span className="text-sky-900 font-medium">Switch trim on page:</span>
                            <select
                              disabled={carwaleLoading}
                              value={selectedVersionId ?? ''}
                              onChange={(e) => {
                                const nextVid = Number(e.target.value);
                                if (nextVid > 0) {
                                  const base = carwaleUrl.split('#')[0];
                                  const nextUrl = `${base}#vid=${nextVid}`;
                                  setCarwaleUrl(nextUrl);
                                  void handleFetchFromCarWale(sv, nextVid);
                                }
                              }}
                              className="px-2 py-1 text-[11px] bg-white border border-sky-300 rounded max-w-xs"
                            >
                              {carwaleVersions.map((v) => (
                                <option key={v.versionId} value={v.versionId}>
                                  {v.versionName}
                                  {v.onRoadPriceLakhs > 0 ? ` — ₹${v.onRoadPriceLakhs.toFixed(2)}L` : ''}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                        {carwaleError && (
                          <div className="flex items-start gap-1.5 text-xs text-red-700">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                            <span>{carwaleError}</span>
                          </div>
                        )}
                        {carwaleNotice && (
                          <div className="text-xs font-medium text-emerald-800">{carwaleNotice}</div>
                        )}
                      </div>

                      {/* Collapsible Model, Car Assignment & Specs Editor */}
                      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setDetailsOpen((v) => !v)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 cursor-pointer"
                          >
                            {detailsOpen ? <ChevronDown className="w-3.5 h-3.5 text-slate-500" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-500" />}
                            Model, Assignment &amp; Specs
                            <span className="font-normal text-slate-500">
                              — fix brand, model name, segment, price, or move to a different car
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRecalcFormulas(sv)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-500 rounded cursor-pointer"
                          >
                            <Calculator className="w-3 h-3" />
                            Re-run Formula Scores
                          </button>
                        </div>

                        {detailsOpen && (
                          <div className="p-4 space-y-4 text-xs">
                            {/* Car assignment mode */}
                            <div className="flex flex-wrap items-center gap-4 pb-3 border-b border-slate-100">
                              <span className="text-[11px] font-semibold text-slate-600 uppercase tracking-wide">
                                Car Assignment:
                              </span>
                              <label className="inline-flex items-center gap-1.5 cursor-pointer font-medium text-slate-800">
                                <input
                                  type="radio"
                                  name={`assign-${sv.variant.id}`}
                                  checked={editingMeta.carAssignMode === 'current'}
                                  onChange={() =>
                                    setEditingMeta((p) => (p ? { ...p, carAssignMode: 'current', targetCarId: sv.car.id } : p))
                                  }
                                  className="accent-slate-900"
                                />
                                Edit {sv.car.brand} {sv.car.name} (updates all its trims)
                              </label>
                              <label className="inline-flex items-center gap-1.5 cursor-pointer font-medium text-slate-800">
                                <input
                                  type="radio"
                                  name={`assign-${sv.variant.id}`}
                                  checked={editingMeta.carAssignMode === 'existing'}
                                  onChange={() =>
                                    setEditingMeta((p) => (p ? { ...p, carAssignMode: 'existing' } : p))
                                  }
                                  className="accent-slate-900"
                                />
                                Move trim to existing car
                              </label>
                              <label className="inline-flex items-center gap-1.5 cursor-pointer font-medium text-slate-800">
                                <input
                                  type="radio"
                                  name={`assign-${sv.variant.id}`}
                                  checked={editingMeta.carAssignMode === 'new'}
                                  onChange={() =>
                                    setEditingMeta((p) => (p ? { ...p, carAssignMode: 'new' } : p))
                                  }
                                  className="accent-slate-900"
                                />
                                Split trim into new car model
                              </label>
                            </div>

                            {editingMeta.carAssignMode === 'existing' ? (
                              <div className="max-w-md space-y-1">
                                <label className="text-[11px] font-medium text-slate-600">Target Existing Car</label>
                                <select
                                  value={editingMeta.targetCarId}
                                  onChange={(e) =>
                                    setEditingMeta((p) => (p ? { ...p, targetCarId: e.target.value } : p))
                                  }
                                  className="w-full px-2.5 py-1.5 text-xs border border-slate-300 rounded-md bg-white"
                                >
                                  {sortedCars.map((c) => (
                                    <option key={c.id} value={c.id}>
                                      {c.brand} {c.name} ({c.primarySegment})
                                    </option>
                                  ))}
                                </select>
                              </div>
                            ) : (
                              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
                                <div className="space-y-1">
                                  <label className="text-[11px] font-medium text-slate-600">Brand</label>
                                  <input
                                    type="text"
                                    value={editingMeta.brand}
                                    onChange={(e) =>
                                      setEditingMeta((p) => (p ? { ...p, brand: e.target.value } : p))
                                    }
                                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded focus:outline-none focus:border-slate-900"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[11px] font-medium text-slate-600">Model Name</label>
                                  <input
                                    type="text"
                                    value={editingMeta.carName}
                                    onChange={(e) =>
                                      setEditingMeta((p) => (p ? { ...p, carName: e.target.value } : p))
                                    }
                                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded focus:outline-none focus:border-slate-900"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[11px] font-medium text-slate-600">Segment</label>
                                  <select
                                    value={editingMeta.primarySegment}
                                    onChange={(e) =>
                                      setEditingMeta((p) =>
                                        p ? { ...p, primarySegment: e.target.value as Segment } : p
                                      )
                                    }
                                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded bg-white"
                                  >
                                    {VALID_SEGMENTS.map((s) => (
                                      <option key={s} value={s}>{s}</option>
                                    ))}
                                  </select>
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[11px] font-medium text-slate-600">Body Style</label>
                                  <input
                                    type="text"
                                    value={editingMeta.bodyStyle}
                                    onChange={(e) =>
                                      setEditingMeta((p) => (p ? { ...p, bodyStyle: e.target.value } : p))
                                    }
                                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded focus:outline-none focus:border-slate-900"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[11px] font-medium text-slate-600">Seating</label>
                                  <select
                                    value={editingMeta.seatingCapacity}
                                    onChange={(e) =>
                                      setEditingMeta((p) =>
                                        p ? { ...p, seatingCapacity: Number(e.target.value) === 7 ? 7 : 5 } : p
                                      )
                                    }
                                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded bg-white"
                                  >
                                    <option value={5}>5-Seater</option>
                                    <option value={7}>7-Seater</option>
                                  </select>
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[11px] font-medium text-slate-600">Safety / NCAP</label>
                                  <input
                                    type="text"
                                    value={editingMeta.ncapRating}
                                    onChange={(e) =>
                                      setEditingMeta((p) => (p ? { ...p, ncapRating: e.target.value } : p))
                                    }
                                    className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded focus:outline-none focus:border-slate-900"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[11px] font-medium text-slate-600">GC (mm)</label>
                                  <input
                                    type="number"
                                    value={editingMeta.groundClearanceMm}
                                    onChange={(e) =>
                                      setEditingMeta((p) => (p ? { ...p, groundClearanceMm: e.target.value } : p))
                                    }
                                    className="w-full px-2 py-1.5 text-xs font-mono tabular-nums border border-slate-300 rounded"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[11px] font-medium text-slate-600">Boot (L)</label>
                                  <input
                                    type="number"
                                    value={editingMeta.bootSpaceL}
                                    onChange={(e) =>
                                      setEditingMeta((p) => (p ? { ...p, bootSpaceL: e.target.value } : p))
                                    }
                                    className="w-full px-2 py-1.5 text-xs font-mono tabular-nums border border-slate-300 rounded"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[11px] font-medium text-slate-600">Length (mm)</label>
                                  <input
                                    type="number"
                                    value={editingMeta.lengthMm}
                                    onChange={(e) =>
                                      setEditingMeta((p) => (p ? { ...p, lengthMm: e.target.value } : p))
                                    }
                                    className="w-full px-2 py-1.5 text-xs font-mono tabular-nums border border-slate-300 rounded"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[11px] font-medium text-slate-600">Width (mm)</label>
                                  <input
                                    type="number"
                                    value={editingMeta.widthMm}
                                    onChange={(e) =>
                                      setEditingMeta((p) => (p ? { ...p, widthMm: e.target.value } : p))
                                    }
                                    className="w-full px-2 py-1.5 text-xs font-mono tabular-nums border border-slate-300 rounded"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[11px] font-medium text-slate-600">Height (mm)</label>
                                  <input
                                    type="number"
                                    value={editingMeta.heightMm}
                                    onChange={(e) =>
                                      setEditingMeta((p) => (p ? { ...p, heightMm: e.target.value } : p))
                                    }
                                    className="w-full px-2 py-1.5 text-xs font-mono tabular-nums border border-slate-300 rounded"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[11px] font-medium text-slate-600">Wheelbase (mm)</label>
                                  <input
                                    type="number"
                                    value={editingMeta.wheelbaseMm}
                                    onChange={(e) =>
                                      setEditingMeta((p) => (p ? { ...p, wheelbaseMm: e.target.value } : p))
                                    }
                                    className="w-full px-2 py-1.5 text-xs font-mono tabular-nums border border-slate-300 rounded"
                                  />
                                </div>
                              </div>
                            )}

                            {/* Variant-level fields */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 pt-3 border-t border-slate-100">
                              <div className="space-y-1 col-span-2 sm:col-span-2">
                                <div className="flex items-center justify-between gap-2">
                                  <label className="text-[11px] font-medium text-slate-600">Variant / Trim Name</label>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingMeta((p) => {
                                        if (!p) return p;
                                        const activeCarName =
                                          p.carAssignMode === 'existing' && allCarsById[p.targetCarId]
                                            ? allCarsById[p.targetCarId].name
                                            : p.carName || sv.car.name;
                                        const batteryVal = p.batteryKwh.trim()
                                          ? Number(p.batteryKwh)
                                          : sv.variant.batteryKwh;
                                        const fmt = formatStandardVariantName({
                                          carName: activeCarName,
                                          rawVariantName: p.variantName,
                                          powertrain: p.powertrain,
                                          transmission: p.transmission,
                                          batteryKwh: batteryVal,
                                        });
                                        return { ...p, variantName: fmt.variantName };
                                      });
                                    }}
                                    className="text-[10px] font-semibold text-sky-700 hover:text-sky-900 underline underline-offset-2 cursor-pointer"
                                  >
                                    Standardise
                                  </button>
                                </div>
                                <input
                                  type="text"
                                  value={editingMeta.variantName}
                                  onChange={(e) =>
                                    setEditingMeta((p) => (p ? { ...p, variantName: e.target.value } : p))
                                  }
                                  placeholder="e.g., NA CVT VX"
                                  className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded focus:outline-none focus:border-slate-900"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[11px] font-medium text-slate-600">On-Road (₹L)</label>
                                <input
                                  type="number"
                                  step="0.01"
                                  value={editingMeta.onRoadPriceLakhs}
                                  onChange={(e) =>
                                    setEditingMeta((p) => (p ? { ...p, onRoadPriceLakhs: e.target.value } : p))
                                  }
                                  className="w-full px-2 py-1.5 text-xs font-mono tabular-nums border border-slate-300 rounded"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[11px] font-medium text-slate-600">Powertrain</label>
                                <select
                                  value={editingMeta.powertrain}
                                  onChange={(e) =>
                                    setEditingMeta((p) =>
                                      p ? { ...p, powertrain: e.target.value as Powertrain } : p
                                    )
                                  }
                                  className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded bg-white"
                                >
                                  {VALID_POWERTRAINS.map((pt) => (
                                    <option key={pt} value={pt}>{pt}</option>
                                  ))}
                                </select>
                              </div>
                              <div className="space-y-1">
                                <label className="text-[11px] font-medium text-slate-600">Transmission</label>
                                <select
                                  value={editingMeta.transmission}
                                  onChange={(e) =>
                                    setEditingMeta((p) =>
                                      p ? { ...p, transmission: e.target.value as Transmission } : p
                                    )
                                  }
                                  className="w-full px-2 py-1.5 text-xs border border-slate-300 rounded bg-white"
                                >
                                  {VALID_TRANSMISSIONS.map((tx) => (
                                    <option key={tx} value={tx}>{tx}</option>
                                  ))}
                                </select>
                              </div>
                              <div className="space-y-1">
                                <label className="text-[11px] font-medium text-slate-600">Power (bhp)</label>
                                <input
                                  type="number"
                                  value={editingMeta.powerBhp}
                                  onChange={(e) =>
                                    setEditingMeta((p) => (p ? { ...p, powerBhp: e.target.value } : p))
                                  }
                                  className="w-full px-2 py-1.5 text-xs font-mono tabular-nums border border-slate-300 rounded"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[11px] font-medium text-slate-600">Torque (Nm)</label>
                                <input
                                  type="number"
                                  value={editingMeta.torqueNm}
                                  onChange={(e) =>
                                    setEditingMeta((p) => (p ? { ...p, torqueNm: e.target.value } : p))
                                  }
                                  className="w-full px-2 py-1.5 text-xs font-mono tabular-nums border border-slate-300 rounded"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* 3-Column Inline Sub-Category Editor */}
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 bg-white border border-slate-200 rounded-lg p-4">
                        {[
                          { title: 'Core Mechanicals (0–10)', meta: CORE_META, wMap: weights.coreWeights },
                          { title: 'Must Have Features (0–10)', meta: MUST_HAVE_META, wMap: weights.mustHaveWeights },
                          { title: 'Feel Good Features (0–10)', meta: FEEL_GOOD_META, wMap: weights.feelGoodWeights },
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
                                      <div
                                        className={`truncate ${changed ? 'text-amber-800 font-semibold' : 'text-slate-800'}`}
                                        title={m.label}
                                      >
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
