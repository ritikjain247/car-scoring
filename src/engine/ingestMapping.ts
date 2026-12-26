import {
  FeelGoodInputMap,
  MustHaveInputMap,
  Powertrain,
  RubricTierConfig,
  Segment,
  SubCategoryKey,
  Transmission,
  VariantRubrics,
} from '../types/car';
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
} from './scoring';

export const PLATFORM_CORE_KEYS: SubCategoryKey[] = [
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

export const VALID_SEGMENTS: Segment[] = [
  'Micro SUV',
  'Sub-Compact SUV',
  'Compact/Midsize SUV',
  'EV',
  '7-Seater',
  'Sedan',
  'Hatchback',
];

export const VALID_POWERTRAINS: Powertrain[] = [
  'NA Petrol',
  'Turbo Petrol',
  'Diesel',
  'Strong Hybrid',
  'CNG',
  'EV',
];

export const VALID_TRANSMISSIONS: Transmission[] = [
  'MT',
  'AMT',
  'iMT',
  'CVT',
  'e-CVT',
  'DCT',
  'TC',
  'EV',
];

export interface CarWaleIngestPayloadData {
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
}

export function createEmptyRawScores(): Record<SubCategoryKey, number | null> {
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

export function normalizeRubricsWheelSize(rubrics: VariantRubrics): VariantRubrics {
  const safeSize: 15 | 16 | 17 | 18 =
    rubrics.wheels.sizeInches >= 18
      ? 18
      : rubrics.wheels.sizeInches >= 17
        ? 17
        : rubrics.wheels.sizeInches >= 16
          ? 16
          : 15;
  return {
    ...rubrics,
    wheels: { ...rubrics.wheels, sizeInches: safeSize },
  };
}

export function computeScoresFromSpecPayload(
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
  rubricTiers: RubricTierConfig,
  existingCoreScores: Partial<Record<SubCategoryKey, number>> = {}
): Record<SubCategoryKey, number | null> {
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

  PLATFORM_CORE_KEYS.forEach((key) => {
    const fromModel = existingCoreScores[key];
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
}
