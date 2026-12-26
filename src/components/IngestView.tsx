import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BadgeCheck,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Link2,
  Loader2,
  Plus,
  Save,
  Trash2,
} from 'lucide-react';
import { useScoring } from '../context/ScoringContext';
import {
  calcAdasRubric,
  calcEnginePerformanceScore,
  calcFuelEfficiency,
  calcInfotainmentRubric,
  calcLightingRubric,
  calcReliabilityScore,
  calcTailgateRubric,
  calcTransmissionScore,
  calcWheelsRubric,
  CORE_META,
  FEEL_GOOD_META,
  MUST_HAVE_META,
} from '../engine/scoring';
import { formatStandardVariantName } from '../engine/naming';
import {
  FeelGoodInputMap,
  IngestCitation,
  IngestDraft,
  MustHaveInputMap,
  Powertrain,
  Segment,
  SubCategoryKey,
  Transmission,
  VariantRubrics,
} from '../types/car';

const SEGMENTS: Segment[] = [
  'Micro SUV',
  'Sub-Compact SUV',
  'Compact/Midsize SUV',
  'EV',
  '7-Seater',
  'Sedan',
  'Hatchback',
];

const POWERTRAINS: Powertrain[] = [
  'NA Petrol',
  'Turbo Petrol',
  'Diesel',
  'Strong Hybrid',
  'CNG',
  'EV',
];

const TRANSMISSIONS: Transmission[] = [
  'MT',
  'AMT',
  'iMT',
  'CVT',
  'e-CVT',
  'DCT',
  'TC',
  'EV',
];

function defaultRubrics(): VariantRubrics {
  return {
    infotainment: {
      screenTier: '8_9_smooth',
      laggyPenalty: false,
      connectivity: 'wireless',
      cluster: '7_digital',
      audio: 'standard_6',
    },
    wheels: { sizeInches: 16, rimType: 'alloy', spareType: 'space_saver' },
    lighting: { headlamps: 'single_led', drls: 'led', taillights: 'led' },
    adas: { tier: 'none' },
    electricTailgate: { tier: 'manual' },
  };
}

function defaultMustHave(): MustHaveInputMap {
  return {
    rearAc: false,
    pushStartKeyless: false,
    camera360: 'reverse_only',
    epbAutoHold: 'none',
    cruiseControl: false,
    autoAc: false,
    autoFoldingOrvm: 'electric',
    armrest: 'front_only',
    adjRearHeadrests: false,
    autoHeadlamps: false,
    splitRearSeats: false,
    allWheelDisc: false,
    driverSeatHeight: false,
    hillAssist: false,
    telescopicSteering: false,
    rearWiperWasher: false,
    rearDefogger: false,
    fogLights: 'none',
    blindSpotMonitor: false,
    tpms: false,
  };
}

function defaultFeelGood(): FeelGoodInputMap {
  return {
    panoramicSunroof: 'none',
    paddleShifter: 'none',
    rearMiddleHeadrest: false,
    autoDimmingIrvm: false,
    rainSensingWiper: false,
    dashcam: false,
    typeCWirelessCharger: 'none',
    corneringLights: false,
    driveModes: false,
    windowSunblinds: false,
    ventilatedSeats: false,
    rearSeatRecline: false,
    electricSeatMemory: 'none',
    leatherette: false,
    dualZoneAc: false,
    oneTouchWindows: 'none',
    extendedThighSupport: false,
    terrainModes: false,
    airPurifier: false,
    ambientLights: false,
  };
}

const PLATFORM_CORE_KEYS: SubCategoryKey[] = [
  'legroom',
  'rearSeatWidth',
  'headroom',
  'bootspace',
  'interiorQuality',
  'rideComfort',
  'handlingStability',
  'nvhLevels',
  'safety',
  'groundClearance',
];

const VARIANT_FILLER_TOKENS = new Set([
  'petrol',
  'diesel',
  'electric',
  'cng',
  'hybrid',
  'strong',
  'turbo',
  'na',
  'ev',
  'e',
  'plus',
  'and',
  'automatic',
  'manual',
  'auto',
  'mt',
  'at',
  'amt',
  'cvt',
  'ecvt',
  'dct',
  'dsg',
  'tc',
  'imt',
  'l',
]);

function normalizeVariantTokens(name: string): string[] {
  return name
    .toLowerCase()
    .replace(/\+/g, ' plus ')
    .replace(/[()[\],/|_-]+/g, ' ')
    .split(/\s+/)
    .map((tok) => tok.trim())
    .filter((tok) => tok.length > 0 && !/^\d+(\.\d+)?l$/i.test(tok) && !VARIANT_FILLER_TOKENS.has(tok));
}

function createEmptyRawScores(): Record<SubCategoryKey, number | null> {
  const out = {} as Record<SubCategoryKey, number | null>;
  CORE_META.forEach((m) => {
    out[m.key] = null;
  });
  MUST_HAVE_META.forEach((m) => {
    out[m.key] = 0;
  });
  FEEL_GOOD_META.forEach((m) => {
    out[m.key] = 0;
  });
  return out;
}

function safeHref(url: string): string | null {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

interface IngestViewProps {
  embedded?: boolean;
}

export const IngestView: React.FC<IngestViewProps> = ({ embedded = false }) => {
  const {
    allCars,
    allCarsById,
    weights,
    rubricTiers,
    vfmRegression,
    ingestDrafts,
    ingestedVariants,
    scoredVariants,
    scoredVariantsById,
    saveIngestDraft,
    deleteIngestDraft,
    publishIngestedVariant,
    deleteIngestedVariant,
    navigate,
    toggleCompare,
    compareIds,
  } = useScoring();

  const [urlInput, setUrlInput] = useState('');
  const [cityHint, setCityHint] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [draft, setDraft] = useState<IngestDraft | null>(null);
  const [availableVersions, setAvailableVersions] = useState<
    Array<{ versionId: number; versionName: string; onRoadPriceLakhs: number }>
  >([]);
  const [selectedVersionId, setSelectedVersionId] = useState<number | null>(null);
  const [lastCoreEstimate, setLastCoreEstimate] = useState<Record<string, number | null> | null>(null);
  const [matchedVariantId, setMatchedVariantId] = useState<string | null>(null);

  const getExistingModelCoreScores = (carId: string): Partial<Record<SubCategoryKey, number>> => {
    const out: Partial<Record<SubCategoryKey, number>> = {};
    const car = allCarsById[carId];
    if (!car) return out;
    const siblings = scoredVariants.filter((sv) => sv.car.id === carId);
    const preferredSibling = siblings.find((sv) => sv.isVerified) ?? siblings[0];

    PLATFORM_CORE_KEYS.forEach((key) => {
      const fromSibling = preferredSibling?.details.find((d) => d.key === key)?.rawScoreOutOf10;
      const fromBase = (car.coreBase as Record<string, number | undefined>)[key];
      if (typeof fromSibling === 'number' && Number.isFinite(fromSibling)) {
        out[key] = Math.round(fromSibling * 100) / 100;
      } else if (typeof fromBase === 'number' && Number.isFinite(fromBase)) {
        out[key] = Math.round(fromBase * 100) / 100;
      }
    });
    return out;
  };

  const findMatchingExistingVariant = (
    carId: string | undefined,
    variantName: string,
    powertrain: Powertrain,
    transmission: Transmission,
    priceLakhs: number
  ) => {
    if (!carId || !variantName.trim()) return null;
    const candidates = scoredVariants.filter((sv) => sv.car.id === carId);
    if (candidates.length === 0) return null;

    const targetNorm = variantName.trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const targetTokens = new Set(normalizeVariantTokens(variantName));
    const targetDualTone = /dual\s*tone|\bdt\b/i.test(variantName);

    let best: { sv: (typeof candidates)[number]; score: number } | null = null;
    for (const sv of candidates) {
      const candName = sv.variant.variantName;
      const candNorm = candName.trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
      const candTokens = normalizeVariantTokens(candName);
      const candDualTone = /dual\s*tone|\bdt\b/i.test(candName);

      if (candNorm === targetNorm) {
        return sv;
      }
      if (targetDualTone !== candDualTone) continue;
      if (candTokens.length === 0 || targetTokens.size === 0) continue;

      const overlap = candTokens.filter((t) => targetTokens.has(t)).length;
      const recall = overlap / candTokens.length;
      const samePt = sv.variant.powertrain === powertrain;
      const sameTx = sv.variant.transmission === transmission;
      const priceDiff = Math.abs(sv.variant.onRoadPriceLakhs - priceLakhs);

      // Must match all core name tokens of the existing variant AND powertrain/transmission
      if (recall >= 1.0 && samePt && sameTx) {
        const score = 100 + overlap * 10 - priceDiff;
        if (!best || score > best.score) best = { sv, score };
      } else if (recall >= 0.75 && overlap >= 2 && samePt && priceDiff <= 2.5) {
        const score = 60 + recall * 20 - priceDiff;
        if (!best || score > best.score) best = { sv, score };
      }
    }
    return best ? best.sv : null;
  };

  const computeScoresFromSpecPayload = (
    carBrand: string,
    powertrain: Powertrain,
    transmission: Transmission,
    powerBhp: number,
    torqueNm: number,
    cylinders: 3 | 4 | undefined,
    dctClutchType: 'wet' | 'dry' | undefined,
    batteryKwh: number | undefined,
    rubrics: VariantRubrics,
    mustHave: MustHaveInputMap,
    feelGood: FeelGoodInputMap,
    coreEstimate: Record<string, number | null>,
    existingCarId?: string
  ): Record<SubCategoryKey, number | null> => {
    const rel = calcReliabilityScore(carBrand, powertrain, transmission, powerBhp, cylinders, dctClutchType, batteryKwh);
    const eng = calcEnginePerformanceScore(powerBhp, torqueNm, powertrain, transmission, carBrand);
    const tx = calcTransmissionScore(powertrain, transmission, powerBhp, dctClutchType, rubricTiers);
    const fe = calcFuelEfficiency(powertrain, powerBhp, carBrand, transmission, batteryKwh);
    const info = calcInfotainmentRubric(rubrics.infotainment, rubricTiers);
    const wheels = calcWheelsRubric(rubrics.wheels, rubricTiers);
    const lights = calcLightingRubric(rubrics.lighting, rubricTiers);
    const adas = calcAdasRubric(rubrics.adas, rubricTiers);
    const tailgate = calcTailgateRubric(rubrics.electricTailgate, rubricTiers);

    const t = rubricTiers;
    const raw = createEmptyRawScores();
    raw.reliability = rel.score;
    raw.enginePerformance = eng.score;
    raw.transmission = tx.score;
    raw.fuelEfficiency = fe.score;

    const existingCore = existingCarId ? getExistingModelCoreScores(existingCarId) : {};
    PLATFORM_CORE_KEYS.forEach((key) => {
      const fromModel = existingCore[key];
      const fromEstimate = coreEstimate[key];
      if (typeof fromModel === 'number' && Number.isFinite(fromModel)) {
        raw[key] = fromModel;
      } else if (typeof fromEstimate === 'number' && Number.isFinite(fromEstimate)) {
        raw[key] = fromEstimate;
      } else {
        raw[key] = null;
      }
    });

    raw.infotainment = info.score;
    raw.rearAc = mustHave.rearAc ? 10 : 0;
    raw.pushStartKeyless = mustHave.pushStartKeyless ? 10 : 0;
    raw.camera360 =
      mustHave.camera360 === '360'
        ? t.camera360.surround
        : mustHave.camera360 === 'reverse_guidance'
          ? t.camera360.reverseGuidance
          : mustHave.camera360 === 'reverse_only'
            ? Math.round(t.camera360.reverseOnly * 100) / 100
            : t.camera360.none;
    raw.epbAutoHold =
      mustHave.epbAutoHold === 'epb_autohold'
        ? t.epbAutoHold.both
        : mustHave.epbAutoHold === 'epb_only'
          ? t.epbAutoHold.epbOnly
          : t.epbAutoHold.none;
    raw.alloyWheels = wheels.score;
    raw.cruiseControl = mustHave.cruiseControl ? 10 : 0;
    raw.autoAc = mustHave.autoAc ? 10 : 0;
    raw.autoFoldingOrvm =
      mustHave.autoFoldingOrvm === 'auto'
        ? t.autoFoldingOrvm.auto
        : mustHave.autoFoldingOrvm === 'electric'
          ? Math.round(t.autoFoldingOrvm.electric * 100) / 100
          : t.autoFoldingOrvm.none;
    raw.armrest =
      mustHave.armrest === 'front_rear'
        ? t.armrest.frontRear
        : mustHave.armrest === 'front_only'
          ? Math.round(t.armrest.frontOnly * 100) / 100
          : t.armrest.none;
    raw.adjRearHeadrests = mustHave.adjRearHeadrests ? 10 : 0;
    raw.autoHeadlamps = mustHave.autoHeadlamps ? 10 : 0;
    raw.splitRearSeats = mustHave.splitRearSeats ? 10 : 0;
    raw.ledHeadlamps = lights.score;
    raw.allWheelDisc = mustHave.allWheelDisc ? 10 : 0;
    raw.driverSeatHeight = mustHave.driverSeatHeight ? 10 : 0;
    raw.hillAssist = mustHave.hillAssist ? 10 : 0;
    raw.telescopicSteering = mustHave.telescopicSteering ? 10 : 0;
    raw.rearWiperWasher = mustHave.rearWiperWasher ? 10 : 0;
    raw.rearDefogger = mustHave.rearDefogger ? 10 : 0;
    raw.fogLights =
      mustHave.fogLights === 'none'
        ? t.fogLights.none
        : Math.max(
            0,
            (mustHave.fogLights === 'front_rear' ? t.fogLights.frontRear : t.fogLights.frontOnly) +
              (mustHave.fogLightsType === 'halogen' ? t.fogLights.halogenPenalty : 0)
          );
    raw.blindSpotMonitor = mustHave.blindSpotMonitor ? 10 : 0;
    raw.tpms = mustHave.tpms ? 10 : 0;

    raw.panoramicSunroof =
      feelGood.panoramicSunroof === 'panoramic'
        ? t.panoramicSunroof.panoramic
        : feelGood.panoramicSunroof === 'standard'
          ? t.panoramicSunroof.standard
          : t.panoramicSunroof.none;
    raw.paddleShifter =
      feelGood.paddleShifter === 'both'
        ? t.paddleShifter.both
        : feelGood.paddleShifter === 'single'
          ? t.paddleShifter.single
          : t.paddleShifter.none;
    raw.rearMiddleHeadrest = feelGood.rearMiddleHeadrest ? 10 : 0;
    raw.autoDimmingIrvm = feelGood.autoDimmingIrvm ? 10 : 0;
    raw.rainSensingWiper = feelGood.rainSensingWiper ? 10 : 0;
    raw.dashcam = feelGood.dashcam ? 10 : 0;
    raw.typeCWirelessCharger =
      feelGood.typeCWirelessCharger === 'both'
        ? t.typeCWirelessCharger.both
        : feelGood.typeCWirelessCharger === 'partial'
          ? t.typeCWirelessCharger.partial
          : t.typeCWirelessCharger.none;
    raw.corneringLights = feelGood.corneringLights ? 10 : 0;
    raw.driveModes = feelGood.driveModes ? 10 : 0;
    raw.windowSunblinds = feelGood.windowSunblinds ? 10 : 0;
    raw.ventilatedSeats = feelGood.ventilatedSeats ? 10 : 0;
    raw.adas = adas.score;
    raw.rearSeatRecline = feelGood.rearSeatRecline ? 10 : 0;
    raw.electricSeatMemory =
      feelGood.electricSeatMemory === 'memory'
        ? t.electricSeatMemory.memory
        : feelGood.electricSeatMemory === 'electric_only'
          ? t.electricSeatMemory.electricOnly
          : t.electricSeatMemory.none;
    raw.leatherette = feelGood.leatherette ? 10 : 0;
    raw.electricTailgate = tailgate.score;
    raw.dualZoneAc = feelGood.dualZoneAc ? 10 : 0;
    raw.oneTouchWindows =
      feelGood.oneTouchWindows === 'all'
        ? t.oneTouchWindows.all
        : feelGood.oneTouchWindows === 'driver'
          ? t.oneTouchWindows.driver
          : t.oneTouchWindows.none;
    raw.extendedThighSupport = feelGood.extendedThighSupport ? 10 : 0;
    raw.terrainModes = feelGood.terrainModes ? 10 : 0;
    raw.airPurifier = feelGood.airPurifier ? 10 : 0;
    raw.ambientLights = feelGood.ambientLights ? 10 : 0;

    return raw;
  };

  const executeFetch = async (rawUrl: string, overrideVersionId?: number) => {
    setErrorMsg(null);
    const trimmed = rawUrl.trim();
    if (!trimmed) {
      setErrorMsg('Please paste a CarWale variant link (e.g., https://www.carwale.com/...).');
      return;
    }

    setLoading(true);
    setLoadingStage(1);
    const t1 = window.setTimeout(() => setLoadingStage(2), 450);
    const t2 = window.setTimeout(() => setLoadingStage(3), 1200);

    try {
      const response = await fetch('/api/ingest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: trimmed,
          cityHint: cityHint.trim() || undefined,
          versionId: overrideVersionId,
        }),
      });
      const payload = (await response.json()) as {
        error?: string;
        data?: Record<string, unknown>;
        citations?: IngestCitation[];
        warnings?: string[];
        availableVersions?: Array<{ versionId: number; versionName: string; onRoadPriceLakhs: number }>;
        selectedVersionId?: number | null;
        fetchMethod?: 'direct' | 'direct+search' | 'search-only';
        sourceUrl?: string;
        cityHint?: string;
      };

      if (!response.ok || !payload.data) {
        setErrorMsg(payload.error || 'Could not extract vehicle data from this URL.');
        return;
      }

      setAvailableVersions(Array.isArray(payload.availableVersions) ? payload.availableVersions : []);
      setSelectedVersionId(typeof payload.selectedVersionId === 'number' ? payload.selectedVersionId : null);

      const d = payload.data as {
        car: {
          name: string;
          brand: string;
          primarySegment: Segment;
          bodyStyle: string;
          groundClearanceMm: number;
          bootSpaceL: number;
          seatingCapacity: number;
          ncapRating: string;
          summary: string;
          lengthMm?: number;
          widthMm?: number;
          heightMm?: number;
          wheelbaseMm?: number;
        };
        variant: {
          variantName: string;
          onRoadPriceLakhs: number;
          powertrain: Powertrain;
          powerBhp: number;
          torqueNm: number;
          batteryKwh?: number;
          transmission: Transmission;
          cylinders?: number;
          dctClutchType?: 'wet' | 'dry' | 'unknown';
        };
        rubrics: VariantRubrics;
        mustHave: MustHaveInputMap;
        feelGood: FeelGoodInputMap;
        coreEstimate: Record<string, number | null>;
        extractionNotes?: string;
      };

      const safeSize: 15 | 16 | 17 | 18 =
        d.rubrics.wheels.sizeInches >= 18
          ? 18
          : d.rubrics.wheels.sizeInches >= 17
            ? 17
            : d.rubrics.wheels.sizeInches >= 16
              ? 16
              : 15;
      const rubricsClean: VariantRubrics = {
        ...d.rubrics,
        wheels: { ...d.rubrics.wheels, sizeInches: safeSize },
      };

      const matchingCar = allCars.find(
        (c) =>
          c.brand.toLowerCase() === d.car.brand.toLowerCase() &&
          c.name.toLowerCase() === d.car.name.toLowerCase()
      );

      const cleanPowertrain = POWERTRAINS.includes(d.variant.powertrain) ? d.variant.powertrain : 'NA Petrol';
      const cleanTransmission = TRANSMISSIONS.includes(d.variant.transmission) ? d.variant.transmission : 'MT';
      const cleanPrice = Number(d.variant.onRoadPriceLakhs) || 10;
      const standardized = formatStandardVariantName({
        carName: matchingCar?.name ?? d.car.name,
        rawVariantName: d.variant.variantName,
        powertrain: cleanPowertrain,
        transmission: cleanTransmission,
        batteryKwh: d.variant.batteryKwh ? Number(d.variant.batteryKwh) : undefined,
      });

      const matchedExisting = matchingCar
        ? findMatchingExistingVariant(
            matchingCar.id,
            standardized.variantName,
            cleanPowertrain,
            cleanTransmission,
            cleanPrice
          )
        : null;
      setMatchedVariantId(matchedExisting?.variant.id ?? null);
      setLastCoreEstimate(d.coreEstimate ?? null);

      const cylinders: 3 | 4 | undefined =
        d.variant.cylinders === 3 ? 3 : d.variant.cylinders === 4 ? 4 : undefined;
      const dctClutchType: 'wet' | 'dry' | undefined =
        d.variant.dctClutchType === 'wet' || d.variant.dctClutchType === 'dry'
          ? d.variant.dctClutchType
          : undefined;

      const rawScores = computeScoresFromSpecPayload(
        d.car.brand,
        cleanPowertrain,
        cleanTransmission,
        Number(d.variant.powerBhp) || 100,
        Number(d.variant.torqueNm) || 150,
        cylinders,
        dctClutchType,
        d.variant.batteryKwh ? Number(d.variant.batteryKwh) : undefined,
        rubricsClean,
        d.mustHave,
        d.feelGood,
        d.coreEstimate ?? {},
        matchingCar?.id
      );

      const extraWarnings: string[] = [];
      if (matchingCar) {
        extraWarnings.push(
          `Inherited Core scores from existing ${matchingCar.brand} ${matchingCar.name} model profile.`
        );
      } else {
        const emptyCount = PLATFORM_CORE_KEYS.filter((k) => rawScores[k] === null).length;
        if (emptyCount > 0) {
          extraWarnings.push(
            `New model detected — ${emptyCount} subjective/platform Core score${emptyCount > 1 ? 's are' : ' is'} left empty for you to fill before publishing.`
          );
        }
      }

      const now = new Date().toISOString();
      const newDraft: IngestDraft = {
        id: `draft-${Date.now()}`,
        sourceUrl: payload.sourceUrl || trimmed,
        cityHint: payload.cityHint || cityHint.trim() || undefined,
        createdAt: now,
        updatedAt: now,
        status: 'draft',
        attachMode: matchingCar ? 'existing' : 'new',
        existingCarId: matchingCar?.id,
        car: {
          id: matchingCar?.id ?? '',
          name: d.car.name,
          brand: d.car.brand,
          primarySegment: SEGMENTS.includes(d.car.primarySegment)
            ? d.car.primarySegment
            : 'Compact/Midsize SUV',
          segments: [SEGMENTS.includes(d.car.primarySegment) ? d.car.primarySegment : 'Compact/Midsize SUV'],
          bodyStyle: d.car.bodyStyle || 'SUV',
          groundClearanceMm: Number(d.car.groundClearanceMm) || 180,
          bootSpaceL: Number(d.car.bootSpaceL) || 380,
          seatingCapacity: d.car.seatingCapacity === 7 ? 7 : 5,
          ncapRating: d.car.ncapRating || 'Not Tested',
          summary: d.car.summary || '',
          dimensionsMm:
            d.car.lengthMm && d.car.widthMm && d.car.heightMm
              ? {
                  length: Number(d.car.lengthMm),
                  width: Number(d.car.widthMm),
                  height: Number(d.car.heightMm),
                  wheelbase: Number(d.car.wheelbaseMm) || 0,
                }
              : undefined,
        },
        variant: {
          id: matchedExisting?.variant.id ?? '',
          variantName: standardized.variantName,
          onRoadPriceLakhs: cleanPrice,
          powertrain: cleanPowertrain,
          powerBhp: Number(d.variant.powerBhp) || 100,
          torqueNm: Number(d.variant.torqueNm) || 150,
          batteryKwh: d.variant.batteryKwh ? Number(d.variant.batteryKwh) : undefined,
          transmission: cleanTransmission,
          cylinders,
          dctClutchType,
        },
        rawScores,
        rubrics: rubricsClean,
        mustHave: d.mustHave,
        feelGood: d.feelGood,
        citations: Array.isArray(payload.citations) ? payload.citations : [],
        warnings: [
          ...extraWarnings,
          ...(Array.isArray(payload.warnings) ? payload.warnings : []),
        ],
        fetchMethod: payload.fetchMethod,
        extractionNotes: d.extractionNotes,
      };
      setDraft(newDraft);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Network error';
      setErrorMsg(`Unable to reach ingestion endpoint: ${msg}`);
    } finally {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      setLoading(false);
      setLoadingStage(0);
    }
  };

  const handleFetchAndScore = async (e: React.FormEvent) => {
    e.preventDefault();
    await executeFetch(urlInput);
  };

  const handleStartManualDraft = () => {
    const now = new Date().toISOString();
    setErrorMsg(null);
    setAvailableVersions([]);
    setSelectedVersionId(null);
    setLastCoreEstimate(null);
    setMatchedVariantId(null);
    const defaultCarId = allCars[0]?.id;
    const initialRaw = createEmptyRawScores();
    if (defaultCarId) {
      const inherited = getExistingModelCoreScores(defaultCarId);
      PLATFORM_CORE_KEYS.forEach((k) => {
        if (typeof inherited[k] === 'number') initialRaw[k] = inherited[k] as number;
      });
    }
    setDraft({
      id: `draft-${Date.now()}`,
      sourceUrl: urlInput.trim(),
      cityHint: cityHint.trim() || undefined,
      createdAt: now,
      updatedAt: now,
      status: 'draft',
      attachMode: allCars.length > 0 ? 'existing' : 'new',
      existingCarId: defaultCarId,
      car: {
        id: '',
        name: '',
        brand: '',
        primarySegment: 'Compact/Midsize SUV',
        segments: ['Compact/Midsize SUV'],
        bodyStyle: 'SUV',
        groundClearanceMm: 185,
        bootSpaceL: 400,
        seatingCapacity: 5,
        ncapRating: 'Not Tested',
        summary: '',
      },
      variant: {
        id: '',
        variantName: '',
        onRoadPriceLakhs: 14.5,
        powertrain: 'Turbo Petrol',
        powerBhp: 118,
        torqueNm: 172,
        transmission: 'DCT',
        cylinders: 3,
        dctClutchType: 'dry',
      },
      rawScores: initialRaw,
      rubrics: defaultRubrics(),
      mustHave: defaultMustHave(),
      feelGood: defaultFeelGood(),
      citations: [],
      warnings: [],
      fetchMethod: 'manual',
    });
  };

  const handleRecalculateFormulas = () => {
    if (!draft) return;
    const carBrand =
      draft.attachMode === 'existing' && draft.existingCarId
        ? allCars.find((c) => c.id === draft.existingCarId)?.brand ?? draft.car.brand
        : draft.car.brand;
    const rel = calcReliabilityScore(
      carBrand,
      draft.variant.powertrain,
      draft.variant.transmission,
      draft.variant.powerBhp,
      draft.variant.cylinders,
      draft.variant.dctClutchType,
      draft.variant.batteryKwh
    );
    const eng = calcEnginePerformanceScore(
      draft.variant.powerBhp,
      draft.variant.torqueNm,
      draft.variant.powertrain,
      draft.variant.transmission,
      carBrand
    );
    const tx = calcTransmissionScore(
      draft.variant.powertrain,
      draft.variant.transmission,
      draft.variant.powerBhp,
      draft.variant.dctClutchType,
      rubricTiers
    );
    const fe = calcFuelEfficiency(
      draft.variant.powertrain,
      draft.variant.powerBhp,
      carBrand,
      draft.variant.transmission,
      draft.variant.batteryKwh
    );
    setDraft((prev) =>
      prev
        ? {
            ...prev,
            rawScores: {
              ...prev.rawScores,
              reliability: rel.score,
              enginePerformance: eng.score,
              transmission: tx.score,
              fuelEfficiency: fe.score,
            },
          }
        : null
    );
  };

  const livePreview = useMemo(() => {
    if (!draft) return null;
    const coreSum = CORE_META.reduce((s, m) => s + weights.coreWeights[m.key], 0);
    const coreEarned = CORE_META.reduce(
      (s, m) => s + ((draft.rawScores[m.key] ?? 0) / 10) * weights.coreWeights[m.key],
      0
    );
    const mustSum = MUST_HAVE_META.reduce((s, m) => s + weights.mustHaveWeights[m.key], 0);
    const mustEarned = MUST_HAVE_META.reduce(
      (s, m) => s + ((draft.rawScores[m.key] ?? 0) / 10) * weights.mustHaveWeights[m.key],
      0
    );
    const feelSum = FEEL_GOOD_META.reduce((s, m) => s + weights.feelGoodWeights[m.key], 0);
    const feelEarned = FEEL_GOOD_META.reduce(
      (s, m) => s + ((draft.rawScores[m.key] ?? 0) / 10) * weights.feelGoodWeights[m.key],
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
    const price = Math.max(0.1, Number(draft.variant.onRoadPriceLakhs) || 1);
    const vfmRatio = total / price;
    const vfmIndex = (vfmRatio / 5) * 100;
    const expected = vfmRegression.intercept + vfmRegression.slope * Math.log(price);
    const trend = total - expected;
    return { corePct, mustPct, feelPct, total, vfmRatio, vfmIndex, expected, trend };
  }, [draft, weights, vfmRegression]);

  const missingCoreKeys = useMemo(() => {
    if (!draft) return [] as SubCategoryKey[];
    return CORE_META.filter((m) => draft.rawScores[m.key] === null || draft.rawScores[m.key] === undefined).map(
      (m) => m.key
    );
  }, [draft]);

  const matchedExistingVariant = useMemo(() => {
    if (!draft || draft.attachMode !== 'existing') return null;
    if (matchedVariantId && scoredVariantsById[matchedVariantId]) {
      return scoredVariantsById[matchedVariantId];
    }
    return findMatchingExistingVariant(
      draft.existingCarId,
      draft.variant.variantName,
      draft.variant.powertrain,
      draft.variant.transmission,
      Number(draft.variant.onRoadPriceLakhs) || 0
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft, matchedVariantId, scoredVariantsById, scoredVariants]);

  const canPublish = useMemo(() => {
    if (!draft) return false;
    if (!draft.variant.variantName.trim()) return false;
    if (!(Number(draft.variant.onRoadPriceLakhs) > 0)) return false;
    if (missingCoreKeys.length > 0) return false;
    if (draft.attachMode === 'existing') return Boolean(draft.existingCarId);
    return Boolean(draft.car.brand.trim() && draft.car.name.trim());
  }, [draft, missingCoreKeys]);

  const handlePublish = (markVerified = true) => {
    if (!draft || !canPublish) return;
    const { variantId } = publishIngestedVariant(draft, { markVerified });
    setDraft(null);
    setUrlInput('');
    navigate({ view: 'variant', variantId });
  };

  return (
    <div className={embedded ? 'space-y-6' : 'max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-6'}>
      {embedded ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-600 max-w-2xl">
            Paste a <span className="font-mono text-slate-800">carwale.com</span> trim or variant
            link (including <span className="font-mono text-slate-800">#vid=...</span>) to scrape
            specs, pricing, and pre-scored rubrics directly — no AI credits required.
          </p>
        </div>
      ) : (
        <header className="border-b border-slate-200 pb-5 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Data Ingestion
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Paste a <span className="font-mono text-slate-800">carwale.com</span> trim or variant
              link (including <span className="font-mono text-slate-800">#vid=...</span>) to scrape
              specs, pricing, and pre-scored rubrics directly — no AI credits required. Review every
              field before publishing into your local catalog.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ view: 'reference' })}
            className="text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-2 cursor-pointer"
          >
            Scoring Reference
          </button>
        </header>
      )}

      {/* URL Ingestion Form */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <form onSubmit={handleFetchAndScore} className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-end">
          <div className="lg:col-span-7 space-y-1.5">
            <label htmlFor="carwale-url" className="block text-xs font-semibold text-slate-800">
              CarWale Variant URL
            </label>
            <div className="relative">
              <Link2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="carwale-url"
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://www.carwale.com/hyundai-cars/creta/sx-o-15-turbo-dct/"
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900 font-mono"
              />
            </div>
          </div>

          <div className="lg:col-span-2 space-y-1.5">
            <label htmlFor="city-hint" className="block text-xs font-semibold text-slate-800">
              City Hint (optional)
            </label>
            <input
              id="city-hint"
              type="text"
              value={cityHint}
              onChange={(e) => setCityHint(e.target.value)}
              placeholder="Mumbai / Delhi"
              className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
            />
          </div>

          <div className="lg:col-span-3 flex items-center gap-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50 rounded-lg cursor-pointer whitespace-nowrap"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {loading ? 'Processing...' : 'Fetch & Score'}
            </button>
            <button
              type="button"
              onClick={handleStartManualDraft}
              disabled={loading}
              className="inline-flex items-center gap-1 px-3 py-2.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-400 rounded-lg cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Manual
            </button>
          </div>
        </form>

        {/* Loading step progress */}
        {loading && (
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
              <span className={loadingStage >= 1 ? 'text-emerald-700 font-semibold' : 'text-slate-400'}>
                1. Validating CarWale link
              </span>
              <span className={loadingStage >= 2 ? 'text-emerald-700 font-semibold' : 'text-slate-400'}>
                2. Scraping CarWale page specs
              </span>
              <span className={loadingStage >= 3 ? 'text-slate-900 font-semibold' : 'text-slate-400'}>
                3. Mapping rubrics &amp; scoring
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="h-10 bg-slate-200/70 rounded animate-pulse" />
              <div className="h-10 bg-slate-200/70 rounded animate-pulse" />
              <div className="h-10 bg-slate-200/70 rounded animate-pulse" />
              <div className="h-10 bg-slate-200/70 rounded animate-pulse" />
            </div>
          </div>
        )}

        {/* Inline Error State */}
        {errorMsg && (
          <div className="flex items-start gap-2.5 p-3.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
            <div className="space-y-1 flex-1">
              <p className="font-medium">{errorMsg}</p>
              <button
                type="button"
                onClick={handleStartManualDraft}
                className="font-semibold underline cursor-pointer"
              >
                Create manual draft instead
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Active Draft Review & Editor */}
      {draft && livePreview && (
        <section className="space-y-5">
          {/* Sticky Live Score Preview Strip */}
          <div className="bg-slate-900 text-white rounded-xl p-5 flex flex-wrap items-center justify-between gap-5">
            <div className="space-y-1">
              <div className="text-[11px] text-slate-400">
                Draft Preview ·{' '}
                {draft.fetchMethod === 'direct'
                  ? 'Direct CarWale scrape'
                  : draft.fetchMethod === 'direct+search'
                    ? 'Direct page + web search'
                    : draft.fetchMethod === 'search-only'
                      ? 'Web search grounding'
                      : 'Manual entry'}
              </div>
              <div className="font-display text-lg font-bold">
                {draft.car.brand || 'Brand'} {draft.car.name || 'Model'} {draft.variant.variantName || 'Variant'}
              </div>
              {draft.sourceUrl && safeHref(draft.sourceUrl) && (
                <a
                  href={safeHref(draft.sourceUrl) as string}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-sky-400 hover:underline font-mono truncate max-w-md"
                >
                  {draft.sourceUrl}
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              )}
              {availableVersions.length > 1 && (
                <div className="pt-1.5 flex items-center gap-2">
                  <label htmlFor="trim-version-select" className="text-[11px] text-slate-400 whitespace-nowrap">
                    Trim variants:
                  </label>
                  <select
                    id="trim-version-select"
                    disabled={loading}
                    value={selectedVersionId ?? ''}
                    onChange={(e) => {
                      const nextVid = Number(e.target.value);
                      if (nextVid > 0) {
                        const base = (draft.sourceUrl || urlInput).split('#')[0];
                        const nextUrl = `${base}#vid=${nextVid}`;
                        setUrlInput(nextUrl);
                        void executeFetch(nextUrl, nextVid);
                      }
                    }}
                    className="px-2 py-1 text-[11px] text-slate-900 bg-white rounded border border-slate-300 max-w-xs focus:outline-none"
                  >
                    {availableVersions.map((v) => (
                      <option key={v.versionId} value={v.versionId}>
                        {v.versionName}
                        {v.onRoadPriceLakhs > 0 ? ` — ₹${v.onRoadPriceLakhs.toFixed(2)}L` : ''}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <div>
                <div className="text-[10px] text-slate-400">Core Mechanicals</div>
                <div className="font-mono tabular-nums text-sm font-bold">{livePreview.corePct.toFixed(1)}%</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Must Have Features</div>
                <div className="font-mono tabular-nums text-sm font-bold">{livePreview.mustPct.toFixed(1)}%</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Feel Good Features</div>
                <div className="font-mono tabular-nums text-sm font-bold">{livePreview.feelPct.toFixed(1)}%</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Total</div>
                <div className="font-mono tabular-nums text-xl font-bold text-emerald-400">
                  {livePreview.total.toFixed(1)}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">VFM %</div>
                <div className="font-mono tabular-nums text-sm font-bold text-sky-400">
                  {livePreview.vfmIndex.toFixed(0)}%
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">VFM Score</div>
                <div className={`font-mono tabular-nums text-sm font-bold ${livePreview.trend >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {livePreview.trend > 0 ? '+' : ''}
                  {livePreview.trend.toFixed(1)}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => saveIngestDraft(draft)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Save Draft
              </button>
              <button
                type="button"
                onClick={() => handlePublish(false)}
                disabled={!canPublish}
                title={
                  missingCoreKeys.length > 0
                    ? `Fill ${missingCoreKeys.length} missing Core score(s) first`
                    : 'Publish into catalog as Auto (unverified) so you can review and verify it later'
                }
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-amber-200 bg-slate-800 hover:bg-slate-700 border border-amber-500/50 disabled:opacity-40 rounded-lg cursor-pointer"
              >
                {matchedExistingVariant && draft.variant.id === matchedExistingVariant.variant.id
                  ? 'Update as Auto'
                  : 'Publish as Auto'}
              </button>
              <button
                type="button"
                onClick={() => handlePublish(true)}
                disabled={!canPublish}
                title={
                  missingCoreKeys.length > 0
                    ? `Fill ${missingCoreKeys.length} missing Core score(s) first`
                    : undefined
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 disabled:opacity-40 rounded-lg cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                {matchedExistingVariant && draft.variant.id === matchedExistingVariant.variant.id
                  ? 'Update & Verify Variant'
                  : 'Approve & Publish'}
              </button>
            </div>
          </div>

          {/* Existing Variant Match Banner */}
          {matchedExistingVariant && (
            <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 space-y-3 text-xs">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-bold text-sky-950 flex items-center gap-2">
                    <span>Existing Variant Detected in Catalog</span>
                    <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white border border-sky-200 text-sky-800">
                      {matchedExistingVariant.isVerified ? 'Verified' : 'Auto'}
                    </span>
                  </div>
                  <p className="text-sky-900">
                    Matches{' '}
                    <strong>
                      {matchedExistingVariant.car.brand} {matchedExistingVariant.car.name}{' '}
                      {matchedExistingVariant.variant.variantName}
                    </strong>{' '}
                    (currently{' '}
                    <span className="font-mono tabular-nums font-semibold">
                      ₹{matchedExistingVariant.variant.onRoadPriceLakhs.toFixed(2)}L
                    </span>{' '}
                    ·{' '}
                    <span className="font-mono tabular-nums font-semibold">
                      {matchedExistingVariant.totalScore.toFixed(1)} pts
                    </span>
                    ). Updating will replace that entry in-place and mark it{' '}
                    <strong>Verified</strong> instead of creating a duplicate.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    navigate({ view: 'verify', variantId: matchedExistingVariant.variant.id })
                  }
                  className="px-3 py-1.5 text-[11px] font-semibold text-sky-900 bg-white border border-sky-300 hover:border-sky-500 rounded-lg cursor-pointer whitespace-nowrap"
                >
                  Open in Verify Queue
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1 border-t border-sky-200/70">
                <label className="inline-flex items-center gap-1.5 cursor-pointer font-medium text-sky-950">
                  <input
                    type="radio"
                    name="existing-variant-action"
                    checked={draft.variant.id === matchedExistingVariant.variant.id}
                    onChange={() =>
                      setDraft((p) =>
                        p
                          ? { ...p, variant: { ...p.variant, id: matchedExistingVariant.variant.id } }
                          : null
                      )
                    }
                    className="accent-sky-900"
                  />
                  Update existing variant (Recommended — no duplicate)
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer font-medium text-sky-900">
                  <input
                    type="radio"
                    name="existing-variant-action"
                    checked={draft.variant.id !== matchedExistingVariant.variant.id}
                    onChange={() =>
                      setDraft((p) => (p ? { ...p, variant: { ...p.variant, id: '' } } : null))
                    }
                    className="accent-sky-900"
                  />
                  Add as separate new variant
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const nextRaw = { ...draft.rawScores };
                    matchedExistingVariant.details.forEach((d) => {
                      nextRaw[d.key] = Math.round(d.rawScoreOutOf10 * 100) / 100;
                    });
                    setDraft((p) => (p ? { ...p, rawScores: nextRaw } : null));
                  }}
                  className="ml-auto text-[11px] font-semibold text-sky-800 hover:text-sky-950 underline underline-offset-2 cursor-pointer"
                >
                  Load existing {matchedExistingVariant.isVerified ? 'Verified' : 'Auto'} scores
                </button>
              </div>
            </div>
          )}

          {/* Warnings & Citations */}
          {(draft.warnings.length > 0 || draft.citations.length > 0 || draft.extractionNotes) && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 text-xs">
              {draft.warnings.length > 0 && (
                <div className="space-y-1">
                  <div className="font-semibold text-amber-800">Extraction Notes &amp; Checks</div>
                  <ul className="list-disc pl-4 space-y-0.5 text-amber-900/90">
                    {draft.warnings.map((w, i) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}
              {draft.extractionNotes && (
                <p className="text-slate-600">{draft.extractionNotes}</p>
              )}
              {draft.citations.length > 0 && (
                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  <span className="font-semibold text-slate-700">Sources:</span>
                  {draft.citations.map((c, idx) => {
                    const href = safeHref(c.url);
                    if (!href) return null;
                    return (
                      <a
                        key={`${href}-${idx}`}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sky-700 hover:underline"
                      >
                        <span className="max-w-[200px] truncate">{c.title}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Vehicle & Variant Profile Form */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <h2 className="font-display text-base font-bold text-slate-900">
                1. Vehicle &amp; Variant Profile
              </h2>
              <div className="inline-flex items-center p-0.5 bg-slate-100 border border-slate-200 rounded-lg text-xs">
                <button
                  type="button"
                  onClick={() =>
                    setDraft((p) => {
                      if (!p) return null;
                      const carId = p.existingCarId || allCars[0]?.id;
                      const inherited = carId ? getExistingModelCoreScores(carId) : {};
                      const nextRaw = { ...p.rawScores };
                      PLATFORM_CORE_KEYS.forEach((k) => {
                        if (typeof inherited[k] === 'number') {
                          nextRaw[k] = inherited[k] as number;
                        }
                      });
                      const matched = carId
                        ? findMatchingExistingVariant(
                            carId,
                            p.variant.variantName,
                            p.variant.powertrain,
                            p.variant.transmission,
                            Number(p.variant.onRoadPriceLakhs) || 0
                          )
                        : null;
                      setMatchedVariantId(matched?.variant.id ?? null);
                      return {
                        ...p,
                        attachMode: 'existing',
                        existingCarId: carId,
                        variant: { ...p.variant, id: matched?.variant.id ?? '' },
                        rawScores: nextRaw,
                      };
                    })
                  }
                  className={`px-3 py-1 rounded-md font-medium cursor-pointer ${
                    draft.attachMode === 'existing' ? 'bg-white text-slate-900 font-semibold shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Attach to Existing Model
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMatchedVariantId(null);
                    setDraft((p) => {
                      if (!p) return null;
                      const nextRaw = { ...p.rawScores };
                      PLATFORM_CORE_KEYS.forEach((k) => {
                        const est = lastCoreEstimate?.[k];
                        nextRaw[k] = typeof est === 'number' && Number.isFinite(est) ? est : null;
                      });
                      return {
                        ...p,
                        attachMode: 'new',
                        variant: { ...p.variant, id: '' },
                        rawScores: nextRaw,
                      };
                    });
                  }}
                  className={`px-3 py-1 rounded-md font-medium cursor-pointer ${
                    draft.attachMode === 'new' ? 'bg-white text-slate-900 font-semibold shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Create New Model
                </button>
              </div>
            </div>

            {draft.attachMode === 'existing' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div className="sm:col-span-2 lg:col-span-1">
                  <label className="block font-medium text-slate-700 mb-1">Car Model</label>
                  <select
                    value={draft.existingCarId ?? ''}
                    onChange={(e) => {
                      const nextCarId = e.target.value;
                      setDraft((p) => {
                        if (!p) return null;
                        const inherited = nextCarId ? getExistingModelCoreScores(nextCarId) : {};
                        const nextRaw = { ...p.rawScores };
                        PLATFORM_CORE_KEYS.forEach((k) => {
                          if (typeof inherited[k] === 'number') {
                            nextRaw[k] = inherited[k] as number;
                          } else {
                            nextRaw[k] = null;
                          }
                        });
                        const matched = nextCarId
                          ? findMatchingExistingVariant(
                              nextCarId,
                              p.variant.variantName,
                              p.variant.powertrain,
                              p.variant.transmission,
                              Number(p.variant.onRoadPriceLakhs) || 0
                            )
                          : null;
                        setMatchedVariantId(matched?.variant.id ?? null);
                        return {
                          ...p,
                          existingCarId: nextCarId,
                          variant: { ...p.variant, id: matched?.variant.id ?? '' },
                          rawScores: nextRaw,
                        };
                      });
                    }}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="">Select model...</option>
                    {[...allCars]
                      .sort((a, b) => `${a.brand} ${a.name}`.localeCompare(`${b.brand} ${b.name}`))
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.brand} {c.name} ({c.primarySegment})
                        </option>
                      ))}
                  </select>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-xs">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Brand *</label>
                  <input
                    type="text"
                    value={draft.car.brand}
                    onChange={(e) => setDraft((p) => (p ? { ...p, car: { ...p.car, brand: e.target.value } } : null))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Model Name *</label>
                  <input
                    type="text"
                    value={draft.car.name}
                    onChange={(e) => setDraft((p) => (p ? { ...p, car: { ...p.car, name: e.target.value } } : null))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Segment</label>
                  <select
                    value={draft.car.primarySegment}
                    onChange={(e) =>
                      setDraft((p) =>
                        p
                          ? {
                              ...p,
                              car: {
                                ...p.car,
                                primarySegment: e.target.value as Segment,
                                segments: [e.target.value as Segment],
                              },
                            }
                          : null
                      )
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                  >
                    {SEGMENTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Ground Clearance (mm)</label>
                  <input
                    type="number"
                    value={draft.car.groundClearanceMm}
                    onChange={(e) =>
                      setDraft((p) => (p ? { ...p, car: { ...p.car, groundClearanceMm: Number(e.target.value) } } : null))
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Boot Space (L)</label>
                  <input
                    type="number"
                    value={draft.car.bootSpaceL}
                    onChange={(e) =>
                      setDraft((p) => (p ? { ...p, car: { ...p.car, bootSpaceL: Number(e.target.value) } } : null))
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono tabular-nums"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs pt-3 border-t border-slate-100">
              <div className="col-span-2">
                <div className="flex items-center justify-between mb-1">
                  <label className="font-medium text-slate-700">Variant Name *</label>
                  <button
                    type="button"
                    onClick={() => {
                      setDraft((p) => {
                        if (!p) return null;
                        const activeCarName =
                          p.attachMode === 'existing' && p.existingCarId
                            ? allCarsById[p.existingCarId]?.name ?? p.car.name
                            : p.car.name;
                        const fmt = formatStandardVariantName({
                          carName: activeCarName,
                          rawVariantName: p.variant.variantName,
                          powertrain: p.variant.powertrain,
                          transmission: p.variant.transmission,
                          batteryKwh: p.variant.batteryKwh,
                        });
                        return { ...p, variant: { ...p.variant, variantName: fmt.variantName } };
                      });
                    }}
                    className="text-[11px] font-semibold text-sky-700 hover:text-sky-900 underline underline-offset-2 cursor-pointer"
                  >
                    Standardise
                  </button>
                </div>
                <input
                  type="text"
                  value={draft.variant.variantName}
                  onChange={(e) =>
                    setDraft((p) => (p ? { ...p, variant: { ...p.variant, variantName: e.target.value } } : null))
                  }
                  placeholder="e.g., NA CVT VX"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">On-Road Price (₹L) *</label>
                <input
                  type="number"
                  step="0.01"
                  value={draft.variant.onRoadPriceLakhs}
                  onChange={(e) =>
                    setDraft((p) =>
                      p ? { ...p, variant: { ...p.variant, onRoadPriceLakhs: Number(e.target.value) } } : null
                    )
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">Powertrain</label>
                <select
                  value={draft.variant.powertrain}
                  onChange={(e) =>
                    setDraft((p) =>
                      p ? { ...p, variant: { ...p.variant, powertrain: e.target.value as Powertrain } } : null
                    )
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  {POWERTRAINS.map((pt) => (
                    <option key={pt} value={pt}>{pt}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-medium text-slate-700 mb-1">Transmission</label>
                <select
                  value={draft.variant.transmission}
                  onChange={(e) =>
                    setDraft((p) =>
                      p ? { ...p, variant: { ...p.variant, transmission: e.target.value as Transmission } } : null
                    )
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  {TRANSMISSIONS.map((tx) => (
                    <option key={tx} value={tx}>{tx}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">BHP</label>
                  <input
                    type="number"
                    value={draft.variant.powerBhp}
                    onChange={(e) =>
                      setDraft((p) => (p ? { ...p, variant: { ...p.variant, powerBhp: Number(e.target.value) } } : null))
                    }
                    className="w-full px-2 py-2 border border-slate-300 rounded-lg font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Nm</label>
                  <input
                    type="number"
                    value={draft.variant.torqueNm}
                    onChange={(e) =>
                      setDraft((p) => (p ? { ...p, variant: { ...p.variant, torqueNm: Number(e.target.value) } } : null))
                    }
                    className="w-full px-2 py-2 border border-slate-300 rounded-lg font-mono tabular-nums"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Sub-Category Raw Score Review Editor */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">
                  2. Review &amp; Adjust Sub-Category Scores (0–10 Scale)
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Formula-derived Core items can be refreshed from specs anytime or adjusted directly.
                </p>
              </div>
              <button
                type="button"
                onClick={handleRecalculateFormulas}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                Recalculate Formula Scores
              </button>
            </div>

            {missingCoreKeys.length > 0 && (
              <div className="px-3.5 py-2.5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900">
                Fill the <strong>{missingCoreKeys.length}</strong> highlighted empty Core score
                {missingCoreKeys.length > 1 ? 's' : ''} before publishing this variant. You can
                still click <strong>Save Draft</strong> anytime.
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {[
                { title: 'Core Mechanicals', meta: CORE_META, wMap: weights.coreWeights },
                { title: 'Must Have Features', meta: MUST_HAVE_META, wMap: weights.mustHaveWeights },
                { title: 'Feel Good Features', meta: FEEL_GOOD_META, wMap: weights.feelGoodWeights },
              ].map((section) => (
                <div key={section.title} className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-900 pb-1.5 border-b border-slate-100">
                    {section.title}
                  </h3>
                  <div className="space-y-1.5 max-h-[460px] overflow-y-auto pr-1">
                    {section.meta.map((m) => {
                      const rawVal = draft.rawScores[m.key];
                      const isEmpty = rawVal === null || rawVal === undefined;
                      return (
                        <div key={m.key} className="flex items-center justify-between gap-2 text-xs py-1">
                          <div className="min-w-0">
                            <div className="text-slate-800 truncate" title={m.label}>{m.label}</div>
                            <div className="text-[10px] text-slate-400 font-mono tabular-nums">
                              Wt {(section.wMap as Record<string, number>)[m.key]}
                            </div>
                          </div>
                          <input
                            type="number"
                            step="0.1"
                            min="0"
                            max="12"
                            placeholder="Fill"
                            value={isEmpty ? '' : rawVal}
                            onChange={(e) => {
                              const rawText = e.target.value;
                              if (rawText.trim() === '') {
                                setDraft((p) =>
                                  p ? { ...p, rawScores: { ...p.rawScores, [m.key]: null } } : null
                                );
                                return;
                              }
                              const val = Math.max(0, Math.min(12, Number(rawText)));
                              setDraft((p) =>
                                p
                                  ? {
                                      ...p,
                                      rawScores: {
                                        ...p.rawScores,
                                        [m.key]: Number.isFinite(val) ? val : null,
                                      },
                                    }
                                  : null
                              );
                            }}
                            className={`w-18 px-2 py-1 text-right font-mono tabular-nums text-xs border rounded focus:outline-none shrink-0 ${
                              isEmpty
                                ? 'border-amber-400 bg-amber-50/70 placeholder:text-amber-600 focus:border-amber-600'
                                : 'border-slate-300 focus:border-slate-900'
                            }`}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setDraft(null)}
                className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Discard
              </button>
              <button
                type="button"
                onClick={() => saveIngestDraft(draft)}
                className="px-4 py-2 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                Save as Draft
              </button>
              <button
                type="button"
                onClick={() => handlePublish(false)}
                disabled={!canPublish}
                title={
                  missingCoreKeys.length > 0
                    ? `Fill ${missingCoreKeys.length} missing Core score(s) first`
                    : 'Publish into catalog as Auto (unverified) so you can review and verify it later'
                }
                className="px-4 py-2 text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-300 disabled:opacity-40 rounded-lg cursor-pointer"
              >
                {matchedExistingVariant && draft.variant.id === matchedExistingVariant.variant.id
                  ? 'Update as Auto'
                  : 'Publish as Auto'}
              </button>
              <button
                type="button"
                onClick={() => handlePublish(true)}
                disabled={!canPublish}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-40 rounded-lg cursor-pointer"
              >
                {matchedExistingVariant && draft.variant.id === matchedExistingVariant.variant.id
                  ? 'Update & Mark Verified'
                  : 'Approve & Publish as Verified'}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Saved Drafts & Published Custom Variants */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-xs font-bold text-slate-900">Saved Drafts</h2>
            <span className="font-mono tabular-nums text-[11px] text-slate-500">{ingestDrafts.length}</span>
          </div>
          {ingestDrafts.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500">
              No pending drafts. Fetch a CarWale link or create a manual entry above.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {ingestDrafts.map((d) => (
                <div key={d.id} className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 truncate">
                      {d.car.brand || 'Draft'} {d.car.name} {d.variant.variantName}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 font-mono tabular-nums">
                      ₹{d.variant.onRoadPriceLakhs.toFixed(2)}L · {d.variant.powertrain} · {d.variant.transmission}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setDraft(d)}
                      className="px-2.5 py-1 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded cursor-pointer"
                    >
                      Resume
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteIngestDraft(d.id)}
                      aria-label="Delete draft"
                      className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-xs font-bold text-slate-900">Published Custom Variants</h2>
            <span className="font-mono tabular-nums text-[11px] text-slate-500">{ingestedVariants.length}</span>
          </div>
          {ingestedVariants.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500">
              No custom variants published yet. Approved entries appear here and in the Dashboard immediately.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {ingestedVariants.map((v) => {
                const sv = scoredVariantsById[v.id];
                return (
                  <div key={v.id} className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => navigate({ view: 'variant', variantId: v.id })}
                        className="text-xs font-semibold text-slate-900 hover:underline flex items-center gap-1.5 cursor-pointer"
                      >
                        <span className="truncate">{sv ? `${sv.car.brand} ${sv.variant.fullName}` : v.fullName}</span>
                        {(sv ? sv.isVerified : v.isVerified) ? (
                          <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        ) : (
                          <span className="text-[11px] font-normal text-slate-400 shrink-0">Auto</span>
                        )}
                      </button>
                      <div className="text-[11px] text-slate-500 mt-0.5 font-mono tabular-nums">
                        ₹{v.onRoadPriceLakhs.toFixed(2)}L · Score {sv ? sv.totalScore.toFixed(1) : '—'}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleCompare(v.id)}
                        className={`px-2 py-1 text-[11px] font-medium rounded border cursor-pointer ${
                          compareIds.includes(v.id)
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'
                        }`}
                      >
                        {compareIds.includes(v.id) ? 'Comparing' : 'Compare'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteIngestedVariant(v.id)}
                        aria-label="Remove custom variant"
                        className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
