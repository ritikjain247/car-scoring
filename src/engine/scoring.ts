import {
  AdasInput,
  AdminBackupPayload,
  CarModel,
  CarVariant,
  CoreKey,
  EnginePerformanceTrace,
  FeelGoodKey,
  FuelEfficiencyTrace,
  InfotainmentInput,
  LightingInput,
  MustHaveKey,
  Powertrain,
  PriceBracket,
  ReliabilityTrace,
  RubricBreakdown,
  RubricTierConfig,
  ScoredCarSummary,
  ScoredVariant,
  SubCategoryKey,
  SubCategoryScoreDetail,
  TailgateInput,
  Transmission,
  TransmissionTrace,
  VariantOverride,
  VfmTrendRegression,
  WeightConfig,
  WeightPreset,
  WheelsInput,
} from '../types/car';

export const DEFAULT_RUBRIC_TIERS: RubricTierConfig = {
  transmission: {
    evHybrid: 10,
    tc: 9.7,
    cvt: 28 / 3,
    wetDct: 25 / 3,
    dryDct: 7.3,
    amt: 5,
    imt: 1.6,
    mt: 0,
  },
  infotainment: {
    screen12: 4.5,
    screen10: 3.5,
    screen8_9: 3.0,
    screenUnder8: 1.5,
    screenNone: 0,
    laggyPenalty: -1.0,
    connWireless: 1.0,
    connWired: 0.5,
    connBluetooth: 0,
    cluster10Nav: 2.0,
    cluster7Digital: 1.5,
    clusterSemiDigital: 0.75,
    clusterAnalogue: 0.25,
    audioBranded8Sub: 2.5,
    audioBranded6_8: 2.0,
    audioStandard6: 1.25,
    audioStandard4: 0.75,
  },
  wheels: {
    size18: 10.0,
    size17: 9.0,
    size16: 7.0,
    size15: 6.0,
    rimAlloy: 0,
    rimStyledSteel: -2.5,
    rimStandardSteel: -3.0,
    spareFull: 0,
    spareSpaceSaver: -0.5,
    spareNoneKit: -1.5,
    floor: 1.0,
  },
  lighting: {
    headBiLed: 7.5,
    headSingleLed: 6.0,
    headHalogenProj: 4.0,
    headHalogenRef: 2.0,
    drlLed: 1.0,
    drlNone: 0,
    tailConnectedLed: 1.5,
    tailLed: 1.0,
    tailHalogen: 0,
  },
  adas: {
    l2RadarStopGo: 10,
    l2CamOrNoStopGo: 8,
    l1Basic: 5,
    none: 0,
  },
  electricTailgate: {
    poweredGesture: 10,
    poweredButton: 8,
    manual: 0,
  },
  camera360: {
    surround: 10,
    reverseGuidance: 6.5,
    reverseOnly: 3,
    none: 0,
  },
  autoFoldingOrvm: {
    auto: 10,
    electric: 7,
    none: 0,
  },
  armrest: {
    frontRear: 10,
    frontOnly: 6.5,
    none: 0,
  },
  epbAutoHold: {
    both: 10,
    epbOnly: 6.5,
    none: 0,
  },
  fogLights: {
    frontRear: 10,
    frontOnly: 6.5,
    none: 0,
    halogenPenalty: -1,
  },
  panoramicSunroof: {
    panoramic: 10,
    standard: 5,
    none: 0,
  },
  paddleShifter: {
    both: 10,
    single: 6.25,
    none: 0,
  },
  typeCWirelessCharger: {
    both: 10,
    partial: 5,
    none: 0,
  },
  electricSeatMemory: {
    memory: 10,
    electricOnly: 7,
    none: 0,
  },
  oneTouchWindows: {
    all: 10,
    driver: 4,
    none: 0,
  },
  partialDisplay: {
    autoAcToggle: 8,
    autoAcManual: 2,
    hillStartOnly: 8,
    tpmsIndirect: 8,
    corneringFogAssist: 8,
    driveModesStandard: 8,
    driveModesBasic: 5,
    ventilatedPartial: 8,
    leatheretteSemi: 5,
    ambientMulti: 9,
    ambientSingle: 8,
    ambientBasic: 5,
  },
};

export function createDefaultRubricTiers(): RubricTierConfig {
  return JSON.parse(JSON.stringify(DEFAULT_RUBRIC_TIERS)) as RubricTierConfig;
}

export function isRubricGroupModified<K extends keyof RubricTierConfig>(
  tiers: RubricTierConfig,
  group: K
): boolean {
  const a = tiers[group] as Record<string, number>;
  const b = DEFAULT_RUBRIC_TIERS[group] as Record<string, number>;
  return Object.keys(b).some((k) => Math.abs((a[k] ?? 0) - (b[k] ?? 0)) > 1e-6);
}

export function countModifiedRubricTiers(tiers: RubricTierConfig): number {
  let count = 0;
  (Object.keys(DEFAULT_RUBRIC_TIERS) as (keyof RubricTierConfig)[]).forEach((group) => {
    const a = tiers[group] as Record<string, number>;
    const b = DEFAULT_RUBRIC_TIERS[group] as Record<string, number>;
    Object.keys(b).forEach((k) => {
      if (Math.abs((a[k] ?? 0) - (b[k] ?? 0)) > 1e-6) count += 1;
    });
  });
  return count;
}

export function priceToBracket(priceLakhs: number): PriceBracket {
  if (priceLakhs < 7) return 'Under 7L';
  if (priceLakhs < 8) return '7-8L';
  if (priceLakhs < 9) return '8-9L';
  if (priceLakhs < 10) return '9-10L';
  if (priceLakhs < 11) return '10-11L';
  if (priceLakhs < 12) return '11-12L';
  if (priceLakhs < 13) return '12-13L';
  if (priceLakhs < 14) return '13-14L';
  if (priceLakhs < 15) return '14-15L';
  if (priceLakhs < 16) return '15-16L';
  if (priceLakhs < 17) return '16-17L';
  if (priceLakhs < 18) return '17-18L';
  if (priceLakhs < 19) return '18-19L';
  if (priceLakhs < 20) return '19-20L';
  if (priceLakhs < 21) return '20-21L';
  if (priceLakhs < 22) return '21-22L';
  if (priceLakhs < 23) return '22-23L';
  if (priceLakhs < 24) return '23-24L';
  if (priceLakhs < 25) return '24-25L';
  if (priceLakhs < 26) return '25-26L';
  if (priceLakhs < 27) return '26-27L';
  if (priceLakhs < 28) return '27-28L';
  if (priceLakhs < 29) return '28-29L';
  return '29-30L';
}

export function validateAdminBackup(raw: unknown): { ok: true; payload: AdminBackupPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Invalid JSON structure: expected an object.' };
  }
  const obj = raw as Record<string, unknown>;
  if (obj.version !== 1) {
    return { ok: false, error: 'Unsupported backup version (expected version: 1).' };
  }

  const defaults = createDefaultWeights();
  const isValidNum = (v: unknown, min: number, max: number): v is number =>
    typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max;

  if (!obj.weights || typeof obj.weights !== 'object') {
    return { ok: false, error: 'Missing weights configuration.' };
  }
  const wObj = obj.weights as Record<string, unknown>;
  const pillarsIn = (wObj.pillars ?? {}) as Record<string, unknown>;
  const coreIn = (wObj.coreWeights ?? {}) as Record<string, unknown>;
  const mustIn = (wObj.mustHaveWeights ?? {}) as Record<string, unknown>;
  const feelIn = (wObj.feelGoodWeights ?? {}) as Record<string, unknown>;

  const pillars = { ...defaults.pillars };
  (['core', 'mustHave', 'feelGood'] as const).forEach((k) => {
    if (pillarsIn[k] !== undefined && isValidNum(pillarsIn[k], 0, 100)) {
      pillars[k] = pillarsIn[k] as number;
    }
  });
  const coreWeights = { ...defaults.coreWeights };
  CORE_META.forEach((m) => {
    if (coreIn[m.key] !== undefined && isValidNum(coreIn[m.key], 0, 500)) {
      coreWeights[m.key] = coreIn[m.key] as number;
    }
  });
  const mustHaveWeights = { ...defaults.mustHaveWeights };
  MUST_HAVE_META.forEach((m) => {
    if (mustIn[m.key] !== undefined && isValidNum(mustIn[m.key], 0, 500)) {
      mustHaveWeights[m.key] = mustIn[m.key] as number;
    }
  });
  const feelGoodWeights = { ...defaults.feelGoodWeights };
  FEEL_GOOD_META.forEach((m) => {
    if (feelIn[m.key] !== undefined && isValidNum(feelIn[m.key], 0, 500)) {
      feelGoodWeights[m.key] = feelIn[m.key] as number;
    }
  });

  const rubricTiers = createDefaultRubricTiers();
  if (obj.rubricTiers && typeof obj.rubricTiers === 'object') {
    const tIn = obj.rubricTiers as Record<string, unknown>;
    (Object.keys(DEFAULT_RUBRIC_TIERS) as (keyof RubricTierConfig)[]).forEach((group) => {
      const gIn = tIn[group];
      if (!gIn || typeof gIn !== 'object') return;
      const gMap = gIn as Record<string, unknown>;
      const target = rubricTiers[group] as Record<string, number>;
      Object.keys(target).forEach((key) => {
        if (gMap[key] !== undefined && isValidNum(gMap[key], -10, 20)) {
          target[key] = gMap[key] as number;
        }
      });
    });
  }

  const variantOverrides: Record<string, VariantOverride> = {};
  if (obj.variantOverrides && typeof obj.variantOverrides === 'object') {
    const voIn = obj.variantOverrides as Record<string, unknown>;
    const validSubKeys = new Set<string>([
      ...CORE_META.map((m) => m.key),
      ...MUST_HAVE_META.map((m) => m.key),
      ...FEEL_GOOD_META.map((m) => m.key),
    ]);
    Object.entries(voIn).forEach(([vid, entry]) => {
      if (!entry || typeof entry !== 'object') return;
      const e = entry as Record<string, unknown>;
      if (e.status !== 'verified' && e.status !== 'auto') return;
      const rawOverrides: Partial<Record<SubCategoryKey, number>> = {};
      if (e.rawOverrides && typeof e.rawOverrides === 'object') {
        Object.entries(e.rawOverrides as Record<string, unknown>).forEach(([k, val]) => {
          if (validSubKeys.has(k) && isValidNum(val, 0, 15)) {
            rawOverrides[k as SubCategoryKey] = val;
          }
        });
      }
      variantOverrides[vid] = {
        status: e.status,
        rawOverrides: Object.keys(rawOverrides).length > 0 ? rawOverrides : undefined,
        notes: typeof e.notes === 'string' ? e.notes.slice(0, 500) : undefined,
        updatedAt: typeof e.updatedAt === 'string' ? e.updatedAt : new Date().toISOString(),
      };
    });
  }

  const ingestedModels = Array.isArray(obj.ingestedModels)
    ? (obj.ingestedModels as CarModel[]).filter((m) => m && typeof m.id === 'string' && typeof m.name === 'string')
    : [];
  const ingestedVariants = Array.isArray(obj.ingestedVariants)
    ? (obj.ingestedVariants as CarVariant[]).filter((v) => v && typeof v.id === 'string' && typeof v.carId === 'string')
    : [];
  const ingestDrafts = Array.isArray(obj.ingestDrafts) ? (obj.ingestDrafts as AdminBackupPayload['ingestDrafts']) : [];
  const deletedVariantIds = Array.isArray(obj.deletedVariantIds)
    ? (obj.deletedVariantIds as unknown[]).filter((x): x is string => typeof x === 'string')
    : undefined;
  const carOverrides =
    obj.carOverrides && typeof obj.carOverrides === 'object' && !Array.isArray(obj.carOverrides)
      ? (obj.carOverrides as Record<string, Partial<CarModel>>)
      : undefined;
  const variantMetaOverrides =
    obj.variantMetaOverrides &&
    typeof obj.variantMetaOverrides === 'object' &&
    !Array.isArray(obj.variantMetaOverrides)
      ? (obj.variantMetaOverrides as Record<string, Partial<CarVariant>>)
      : undefined;

  return {
    ok: true,
    payload: {
      version: 1,
      exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
      weights: { pillars, coreWeights, mustHaveWeights, feelGoodWeights },
      rubricTiers,
      variantOverrides,
      ingestedModels,
      ingestedVariants,
      ingestDrafts,
      deletedVariantIds,
      carOverrides,
      variantMetaOverrides,
    },
  };
}

export interface SubCategoryMeta<K extends string> {
  key: K;
  label: string;
  subGroup: string;
  defaultWeight: number;
  minWeight: number;
  maxWeight: number;
  notes?: string;
}

export const CORE_META: SubCategoryMeta<CoreKey>[] = [
  { key: 'reliability', label: 'Reliability & Peace of Mind', subGroup: 'Core Scores', defaultWeight: 85, minWeight: 0, maxWeight: 100, notes: 'Formula: Brand base + Engine modifier + Gearbox modifier' },
  { key: 'enginePerformance', label: 'Engine Performance', subGroup: 'Core Scores', defaultWeight: 85, minWeight: 0, maxWeight: 100, notes: 'Formula: (bhp × 0.028) + (Nm × 0.018) + Transmission Mod + CNG Mod + Brand Mod' },
  { key: 'legroom', label: 'Legroom', subGroup: 'Space & Dimensions', defaultWeight: 30, minWeight: 0, maxWeight: 100, notes: 'Cabin legroom rating (0–10)' },
  { key: 'rearSeatWidth', label: 'Rear seat width', subGroup: 'Space & Dimensions', defaultWeight: 25, minWeight: 0, maxWeight: 100, notes: 'Rear bench shoulder width & 3-abreast comfort (0–10)' },
  { key: 'headroom', label: 'Headroom', subGroup: 'Space & Dimensions', defaultWeight: 15, minWeight: 0, maxWeight: 100, notes: 'Cabin headroom rating (0–10)' },
  { key: 'bootspace', label: 'Bootspace', subGroup: 'Space & Dimensions', defaultWeight: 15, minWeight: 0, maxWeight: 100, notes: 'Usable luggage capacity rating (0–10)' },
  { key: 'interiorQuality', label: 'Interior Quality, Fit & Finish, Ergonomics & Practicality', subGroup: 'Core Scores', defaultWeight: 75, minWeight: 0, maxWeight: 100, notes: 'Cabin plastics, switch feel, ergonomics & storage (0–10)' },
  { key: 'rideComfort', label: 'Ride Quality & Suspension (Comfort)', subGroup: 'Core Scores', defaultWeight: 75, minWeight: 0, maxWeight: 100, notes: 'Suspension absorption over broken Indian roads' },
  { key: 'handlingStability', label: 'Handling & High-Speed Stability', subGroup: 'Core Scores', defaultWeight: 60, minWeight: 0, maxWeight: 100, notes: 'Steering feedback, body control & highway poise' },
  { key: 'fuelEfficiency', label: 'Fuel Efficiency (Real World)', subGroup: 'Core Scores', defaultWeight: 55, minWeight: 0, maxWeight: 100, notes: 'Formula-driven real-world efficiency (0–10.0)' },
  { key: 'nvhLevels', label: 'NVH Levels (Engine & Cabin Silence)', subGroup: 'Core Scores', defaultWeight: 45, minWeight: 0, maxWeight: 100, notes: 'Engine refinement, road/wind noise insulation (0–10)' },
  { key: 'safety', label: 'Structural Safety & Build Quality', subGroup: 'Core Scores', defaultWeight: 25, minWeight: 0, maxWeight: 100, notes: 'Crash test score, structural integrity & build quality' },
  { key: 'groundClearance', label: 'Ground Clearance', subGroup: 'Core Scores', defaultWeight: 25, minWeight: 0, maxWeight: 100, notes: 'Unladen clearance for speed breakers & rough patches' },
  { key: 'transmission', label: 'Transmission', subGroup: 'Core Scores', defaultWeight: 35, minWeight: 0, maxWeight: 100, notes: 'Gearbox smoothness & convenience rubric (0–10)' },
];

export const MUST_HAVE_META: SubCategoryMeta<MustHaveKey>[] = [
  { key: 'infotainment', label: 'Infotainment w/ Wireless Connectivity', subGroup: 'Must Have', defaultWeight: 25, minWeight: 0, maxWeight: 50, notes: 'Scored via 10-pt additive rubric' },
  { key: 'rearAc', label: 'Rear AC', subGroup: 'Must Have', defaultWeight: 18, minWeight: 0, maxWeight: 50 },
  { key: 'pushStartKeyless', label: 'Push Start/Stop + Keyless Entry', subGroup: 'Must Have', defaultWeight: 18, minWeight: 0, maxWeight: 50 },
  { key: 'camera360', label: '360° Camera', subGroup: 'Important', defaultWeight: 30, minWeight: 0, maxWeight: 50, notes: '360°: full | Reverse + Guidance: 65% | Reverse Only: 30%' },
  { key: 'epbAutoHold', label: 'Electronic Parking Brake + Auto Hold', subGroup: 'Important', defaultWeight: 16, minWeight: 0, maxWeight: 50 },
  { key: 'alloyWheels', label: 'Alloy Wheels', subGroup: 'Important', defaultWeight: 15, minWeight: 0, maxWeight: 50, notes: 'Scored via 10-pt Wheels rubric' },
  { key: 'cruiseControl', label: 'Cruise Control', subGroup: 'Important', defaultWeight: 15, minWeight: 0, maxWeight: 50 },
  { key: 'autoAc', label: 'Auto AC', subGroup: 'Important', defaultWeight: 15, minWeight: 0, maxWeight: 50 },
  { key: 'autoFoldingOrvm', label: 'Auto Folding ORVM', subGroup: 'Important', defaultWeight: 12, minWeight: 0, maxWeight: 50, notes: 'Auto Folding: full | Electric Folding: 70%' },
  { key: 'armrest', label: 'Armrest (Front & Rear)', subGroup: 'Important', defaultWeight: 12, minWeight: 0, maxWeight: 50, notes: 'Front & Rear: full | Front Only: 65%' },
  { key: 'adjRearHeadrests', label: 'Adjustable Rear Headrests', subGroup: 'Important', defaultWeight: 10, minWeight: 0, maxWeight: 50 },
  { key: 'autoHeadlamps', label: 'Auto Headlamps', subGroup: 'Important', defaultWeight: 8, minWeight: 0, maxWeight: 50 },
  { key: 'splitRearSeats', label: 'Split-Folding Rear Seats', subGroup: 'Important', defaultWeight: 7, minWeight: 0, maxWeight: 50 },
  { key: 'ledHeadlamps', label: 'LED/Projector Headlamps & DRLs', subGroup: 'Safety Useful', defaultWeight: 15, minWeight: 0, maxWeight: 50, notes: 'Scored via 10-pt Lighting rubric' },
  { key: 'allWheelDisc', label: 'All-Wheel Disc Brakes', subGroup: 'Safety Useful', defaultWeight: 12, minWeight: 0, maxWeight: 50 },
  { key: 'driverSeatHeight', label: 'Driver Seat Height Adjustment', subGroup: 'Safety Useful', defaultWeight: 12, minWeight: 0, maxWeight: 50 },
  { key: 'hillAssist', label: 'Hill Start / Descent Assist', subGroup: 'Safety Useful', defaultWeight: 10, minWeight: 0, maxWeight: 50 },
  { key: 'telescopicSteering', label: 'Telescopic Steering', subGroup: 'Safety Useful', defaultWeight: 10, minWeight: 0, maxWeight: 50 },
  { key: 'rearWiperWasher', label: 'Rear Wiper & Washer', subGroup: 'Safety Useful', defaultWeight: 10, minWeight: 0, maxWeight: 50 },
  { key: 'rearDefogger', label: 'Rear Defogger', subGroup: 'Safety Useful', defaultWeight: 9, minWeight: 0, maxWeight: 50 },
  { key: 'fogLights', label: 'Fog Lights (LED/Halogen, F&R)', subGroup: 'Safety Useful', defaultWeight: 8, minWeight: 0, maxWeight: 50, notes: 'LED: full | Halogen fog lights: -1.0 penalty' },
  { key: 'blindSpotMonitor', label: 'Blind Spot Monitor', subGroup: 'Safety Useful', defaultWeight: 7, minWeight: 0, maxWeight: 50 },
  { key: 'tpms', label: 'TPMS', subGroup: 'Safety Useful', defaultWeight: 6, minWeight: 0, maxWeight: 50 },
];

export const FEEL_GOOD_META: SubCategoryMeta<FeelGoodKey>[] = [
  { key: 'panoramicSunroof', label: 'Panoramic Sunroof', subGroup: 'Good to Have', defaultWeight: 30, minWeight: 0, maxWeight: 50, notes: 'Panoramic: full | Standard Sunroof: 50%' },
  { key: 'paddleShifter', label: 'Paddle Shifter + Manual Override', subGroup: 'Good to Have', defaultWeight: 8, minWeight: 0, maxWeight: 50, notes: 'Both: full | Single: 62.5%' },
  { key: 'rearMiddleHeadrest', label: 'Rear Middle Headrests', subGroup: 'Good to Have', defaultWeight: 9, minWeight: 0, maxWeight: 50 },
  { key: 'autoDimmingIrvm', label: 'Auto-Dimming IRVM', subGroup: 'Good to Have', defaultWeight: 8, minWeight: 0, maxWeight: 50 },
  { key: 'rainSensingWiper', label: 'Rain-Sensing Wiper', subGroup: 'Good to Have', defaultWeight: 7, minWeight: 0, maxWeight: 50 },
  { key: 'dashcam', label: 'Dashcam', subGroup: 'Good to Have', defaultWeight: 7, minWeight: 0, maxWeight: 50 },
  { key: 'typeCWirelessCharger', label: 'Front & Rear Type-C + Wireless Charger', subGroup: 'Good to Have', defaultWeight: 7, minWeight: 0, maxWeight: 50 },
  { key: 'windowSunblinds', label: 'Window Sunblinds', subGroup: 'Good to Have', defaultWeight: 6, minWeight: 0, maxWeight: 50 },
  { key: 'corneringLights', label: 'Cornering Lights', subGroup: 'Good to Have', defaultWeight: 5, minWeight: 0, maxWeight: 50 },
  { key: 'driveModes', label: 'Drive Modes', subGroup: 'Good to Have', defaultWeight: 5, minWeight: 0, maxWeight: 50 },
  { key: 'ventilatedSeats', label: 'Ventilated Seats', subGroup: 'Luxe', defaultWeight: 25, minWeight: 0, maxWeight: 50 },
  { key: 'adas', label: 'ADAS', subGroup: 'Luxe', defaultWeight: 20, minWeight: 0, maxWeight: 50, notes: 'Scored via 10-pt ADAS rubric' },
  { key: 'leatherette', label: 'Leatherette Upholstery', subGroup: 'Luxe', defaultWeight: 10, minWeight: 0, maxWeight: 50 },
  { key: 'rearSeatRecline', label: 'Rear Seat Recline', subGroup: 'Luxe', defaultWeight: 10, minWeight: 0, maxWeight: 50 },
  { key: 'electricSeatMemory', label: 'Electric Seat Adj. w/ Memory', subGroup: 'Luxe', defaultWeight: 8, minWeight: 0, maxWeight: 50 },
  { key: 'electricTailgate', label: 'Electric Tailgate', subGroup: 'Luxe', defaultWeight: 7, minWeight: 0, maxWeight: 50, notes: 'Scored via 10-pt Tailgate rubric' },
  { key: 'dualZoneAc', label: 'Dual-Zone Auto AC', subGroup: 'Luxe', defaultWeight: 6, minWeight: 0, maxWeight: 50 },
  { key: 'oneTouchWindows', label: 'All Window One-Touch Up/Down', subGroup: 'Luxe', defaultWeight: 6, minWeight: 0, maxWeight: 50 },
  { key: 'extendedThighSupport', label: 'Extended Thigh Support', subGroup: 'Luxe', defaultWeight: 5, minWeight: 0, maxWeight: 50 },
  { key: 'terrainModes', label: 'Terrain Modes', subGroup: 'Luxe', defaultWeight: 4, minWeight: 0, maxWeight: 50 },
  { key: 'airPurifier', label: 'Air Purifier', subGroup: 'Luxe', defaultWeight: 4, minWeight: 0, maxWeight: 50 },
  { key: 'ambientLights', label: 'Ambient Lights', subGroup: 'Luxe', defaultWeight: 3, minWeight: 0, maxWeight: 50 },
];

export function createDefaultWeights(): WeightConfig {
  const coreWeights = {} as Record<CoreKey, number>;
  CORE_META.forEach((m) => {
    coreWeights[m.key] = m.defaultWeight;
  });

  const mustHaveWeights = {} as Record<MustHaveKey, number>;
  MUST_HAVE_META.forEach((m) => {
    mustHaveWeights[m.key] = m.defaultWeight;
  });

  const feelGoodWeights = {} as Record<FeelGoodKey, number>;
  FEEL_GOOD_META.forEach((m) => {
    feelGoodWeights[m.key] = m.defaultWeight;
  });

  return {
    pillars: { core: 70, mustHave: 20, feelGood: 10 },
    coreWeights,
    mustHaveWeights,
    feelGoodWeights,
  };
}

export const BUILT_IN_PRESETS: WeightPreset[] = [
  {
    id: 'default-70-20-10',
    name: '70:20:10 Cross-Segment',
    description: 'Recommended baseline prioritizing mechanical fundamentals over feature bloat.',
    isBuiltIn: true,
    config: createDefaultWeights(),
  },
  {
    id: 'city-auto',
    name: 'City Auto Commuter',
    description: 'Boosts transmission smoothness, fuel efficiency, ride comfort, 360° camera, and daily usability.',
    isBuiltIn: true,
    config: (() => {
      const base = createDefaultWeights();
      return {
        pillars: { core: 65, mustHave: 25, feelGood: 10 },
        coreWeights: {
          ...base.coreWeights,
          enginePerformance: 35,
          transmission: 80,
          fuelEfficiency: 80,
          rideComfort: 90,
          handlingStability: 25,
          nvhLevels: 65,
          safety: 40,
          groundClearance: 35,
        },
        mustHaveWeights: {
          ...base.mustHaveWeights,
          camera360: 38,
          autoFoldingOrvm: 20,
          epbAutoHold: 22,
          autoAc: 20,
          cruiseControl: 8,
        },
        feelGoodWeights: {
          ...base.feelGoodWeights,
          ventilatedSeats: 32,
          autoDimmingIrvm: 12,
        },
      };
    })(),
  },
  {
    id: 'performance',
    name: 'Enthusiast Performance',
    description: '85:10:5 split prioritizing engine punch, handling stability, all-wheel discs, and paddle shifters.',
    isBuiltIn: true,
    config: (() => {
      const base = createDefaultWeights();
      return {
        pillars: { core: 85, mustHave: 10, feelGood: 5 },
        coreWeights: {
          ...base.coreWeights,
          enginePerformance: 100,
          handlingStability: 90,
          transmission: 0,
          fuelEfficiency: 25,
        },
        mustHaveWeights: {
          ...base.mustHaveWeights,
          allWheelDisc: 25,
          telescopicSteering: 18,
          alloyWheels: 22,
        },
        feelGoodWeights: {
          ...base.feelGoodWeights,
          paddleShifter: 18,
          driveModes: 12,
        },
      };
    })(),
  },
  {
    id: 'mileage-reliability',
    name: 'Mileage & Reliability',
    description: '85:10:5 split prioritizing Reliability and Fuel Efficiency (100 each) over raw power.',
    isBuiltIn: true,
    config: (() => {
      const base = createDefaultWeights();
      return {
        pillars: { core: 85, mustHave: 10, feelGood: 5 },
        coreWeights: {
          reliability: 100,
          enginePerformance: 25,
          legroom: 15,
          rearSeatWidth: 15,
          headroom: 10,
          bootspace: 10,
          interiorQuality: 30,
          rideComfort: 55,
          handlingStability: 25,
          fuelEfficiency: 100,
          nvhLevels: 25,
          safety: 10,
          groundClearance: 10,
          transmission: 0,
        },
        mustHaveWeights: base.mustHaveWeights,
        feelGoodWeights: base.feelGoodWeights,
      };
    })(),
  },
  {
    id: 'feature-luxe',
    name: 'Feature-Rich & Luxe',
    description: 'Elevates cabin comfort, silence, Must Have and Feel Good features like sunroof, ADAS, and ventilated seats.',
    isBuiltIn: true,
    config: (() => {
      const base = createDefaultWeights();
      return {
        pillars: { core: 50, mustHave: 30, feelGood: 20 },
        coreWeights: {
          ...base.coreWeights,
          reliability: 75,
          enginePerformance: 45,
          interiorQuality: 95,
          rideComfort: 90,
          handlingStability: 35,
          fuelEfficiency: 40,
          nvhLevels: 80,
          safety: 50,
          transmission: 55,
        },
        mustHaveWeights: base.mustHaveWeights,
        feelGoodWeights: {
          ...base.feelGoodWeights,
          panoramicSunroof: 40,
          ventilatedSeats: 38,
          adas: 30,
          leatherette: 18,
          dualZoneAc: 16,
          electricSeatMemory: 16,
        },
      };
    })(),
  },
  {
    id: 'same-car-65-25-10',
    name: '10:50:40 Same-Car Variant',
    description: 'Compares trims of the same car by keeping only engine & gearbox-dependent core scores active.',
    isBuiltIn: true,
    config: (() => {
      const base = createDefaultWeights();
      return {
        pillars: { core: 10, mustHave: 50, feelGood: 40 },
        coreWeights: {
          reliability: base.coreWeights.reliability,
          enginePerformance: base.coreWeights.enginePerformance,
          legroom: 0,
          rearSeatWidth: 0,
          headroom: 0,
          bootspace: 0,
          interiorQuality: 0,
          rideComfort: 0,
          handlingStability: 0,
          fuelEfficiency: base.coreWeights.fuelEfficiency,
          nvhLevels: 0,
          safety: 0,
          groundClearance: 0,
          transmission: base.coreWeights.transmission,
        },
        mustHaveWeights: base.mustHaveWeights,
        feelGoodWeights: base.feelGoodWeights,
      };
    })(),
  },
];

/**
 * Exact implementation of the Reliability & Peace of Mind rubric (Weight 85) from Scoring Reference sheet
 */
export function calcReliabilityScore(
  brand: string,
  powertrain: Powertrain,
  transmission: Transmission,
  powerBhp: number,
  cylinders?: 3 | 4,
  dctClutchType?: 'wet' | 'dry',
  batteryKwh?: number
): ReliabilityTrace {
  const b = brand.trim().toLowerCase();
  let brandScore = 8;
  let brandLabel = `${brand} (8.00)`;

  if (['toyota', 'maruti', 'maruti suzuki', 'suzuki'].includes(b)) {
    brandScore = 10;
    brandLabel = `${brand} (Toyota/Suzuki: 10)`;
  } else if (b === 'honda') {
    brandScore = 9.5;
    brandLabel = `${brand} (9.5)`;
  } else if (['hyundai', 'kia'].includes(b)) {
    brandScore = 9;
    brandLabel = `${brand} (Hyundai/Kia: 9)`;
  } else if (['skoda', 'vw', 'volkswagen'].includes(b)) {
    brandScore = 7;
    brandLabel = `${brand} (Skoda/VW: 7)`;
  } else if (['renault', 'nissan'].includes(b)) {
    brandScore = 7;
    brandLabel = `${brand} (Renault/Nissan: 7)`;
  } else if (b === 'mg') {
    brandScore = 7;
    brandLabel = `${brand} (7)`;
  } else if (b === 'mahindra') {
    brandScore = 6;
    brandLabel = `${brand} (6)`;
  } else if (b === 'tata') {
    brandScore = 5;
    brandLabel = `${brand} (5)`;
  }

  let engineModifier = 0;
  let engineReason = '4C NA (0)';
  const inferredCyl: 3 | 4 =
    cylinders ??
    (powertrain === 'Turbo Petrol' && powerBhp <= 125
      ? 3
      : (powertrain === 'NA Petrol' || powertrain === 'CNG') && powerBhp <= 95
        ? 3
        : 4);

  if (powertrain === 'EV') {
    const kwh = batteryKwh ?? 0;
    if (kwh < 42) {
      engineModifier = -1.0;
      engineReason = `EV < 42 kWh (${kwh ? `${kwh} kWh` : 'standard'}: -1.00)`;
    } else {
      engineModifier = 0;
      engineReason = `EV ≥ 42 kWh (${kwh} kWh: 0)`;
    }
  } else if (powertrain === 'Strong Hybrid') {
    const trusted = ['toyota', 'maruti', 'maruti suzuki', 'suzuki', 'honda'].includes(b);
    engineModifier = trusted ? 0 : -0.5;
    engineReason = trusted ? 'Strong-Hybrid Toyota/Suzuki/Honda (0)' : 'Strong-Hybrid others (-0.50)';
  } else if (powertrain === 'Diesel') {
    engineModifier = -0.75;
    engineReason = '4C Diesel (-0.75)';
  } else if (powertrain === 'Turbo Petrol') {
    if (inferredCyl === 3) {
      if (['tata', 'renault', 'nissan'].includes(b) && powerBhp <= 120) {
        engineModifier = -0.75;
        engineReason = '3C Turbo mPFI (-0.75)';
      } else {
        engineModifier = -1.0;
        engineReason = '3C Turbo (-1.00)';
      }
    } else {
      engineModifier = -0.5;
      engineReason = '4C Turbo (-0.50)';
    }
  } else {
    // NA Petrol / CNG
    if (inferredCyl === 3) {
      engineModifier = -0.25;
      engineReason = '3C NA (-0.25)';
    } else {
      engineModifier = 0;
      engineReason = '4C NA (0)';
    }
  }

  let gearboxModifier = 0;
  let gearboxReason = 'MT (0)';
  if (transmission === 'MT' || transmission === 'iMT') {
    gearboxModifier = 0;
    gearboxReason = `${transmission} (0)`;
  } else if (transmission === 'EV' || transmission === 'e-CVT') {
    gearboxModifier = 0;
    gearboxReason = `${transmission} (0)`;
  } else if (transmission === 'TC') {
    gearboxModifier = -0.25;
    gearboxReason = 'TC (-0.25)';
  } else if (transmission === 'CVT') {
    const isHondaHyundai = ['honda', 'hyundai'].includes(b);
    gearboxModifier = isHondaHyundai ? -0.25 : -0.5;
    gearboxReason = isHondaHyundai ? 'CVT Honda/Hyundai (-0.25)' : 'CVT others (-0.50)';
  } else if (transmission === 'AMT') {
    gearboxModifier = -0.5;
    gearboxReason = 'AMT (-0.50)';
  } else if (transmission === 'DCT') {
    const isWet = dctClutchType === 'wet' || (dctClutchType === undefined && powerBhp >= 150);
    gearboxModifier = isWet ? -0.75 : -1.5;
    gearboxReason = isWet ? 'DCT wet clutch (-0.75)' : 'DCT dry clutch (-1.50)';
  }

  const unclamped = Math.round((brandScore + engineModifier + gearboxModifier) * 100) / 100;
  const clamped = Math.round(Math.min(10, Math.max(0, unclamped)) * 100) / 100;
  const clampedReason =
    unclamped > 10 ? 'Capped at 10.00' : unclamped < 0 ? 'Floored at 0.00' : null;

  return {
    score: clamped,
    brandScore,
    brandReason: brandLabel,
    engineModifier,
    engineReason,
    gearboxModifier,
    gearboxReason,
    unclamped,
    clampedReason,
  };
}

/**
 * Exact implementation of the Engine Performance formula (Weight 85) from Scoring Reference sheet:
 * Score = (bhp * 0.028) + (Nm * 0.018) + Transmission Mod + CNG Mod + Brand Mod
 */
export function calcEnginePerformanceScore(
  powerBhp: number,
  torqueNm: number,
  powertrain: Powertrain,
  transmission: Transmission,
  brand = ''
): EnginePerformanceTrace {
  const bhpContribution = Math.round(powerBhp * 0.028 * 1000) / 1000;
  const torqueContribution = Math.round(torqueNm * 0.018 * 1000) / 1000;

  let transmissionModifier = 0.25;
  let transmissionReason = `${transmission} (+0.25)`;
  if (powertrain === 'EV' || powertrain === 'Strong Hybrid' || transmission === 'EV' || transmission === 'e-CVT') {
    transmissionModifier = 0.75;
    transmissionReason = 'EV / Hybrid (+0.75)';
  } else if (transmission === 'DCT' || transmission === 'TC') {
    transmissionModifier = 0.5;
    transmissionReason = `${transmission} (+0.50)`;
  } else if (transmission === 'AMT') {
    transmissionModifier = -0.5;
    transmissionReason = 'AMT (-0.50)';
  } else {
    transmissionModifier = 0.25;
    transmissionReason = `${transmission} (+0.25)`;
  }

  const cngModifier = powertrain === 'CNG' ? -0.5 : 0;
  const cngReason = powertrain === 'CNG' ? 'CNG (-0.50)' : 'Non-CNG (0.00)';

  const b = brand.trim().toLowerCase();
  const isSkodaVw = ['skoda', 'vw', 'volkswagen'].includes(b);
  const brandModifier = isSkodaVw ? 1.0 : 0;
  const brandReason = isSkodaVw ? `${brand} (Skoda/VW: +1.00)` : `${brand || 'Standard'} (0.00)`;

  const unclamped =
    Math.round((bhpContribution + torqueContribution + transmissionModifier + cngModifier + brandModifier) * 100) / 100;
  const clamped = Math.round(Math.min(10, Math.max(0, unclamped)) * 100) / 100;
  const clampedReason =
    unclamped > 10 ? 'Capped at 10.00' : unclamped < 0 ? 'Floored at 0.00' : null;

  return {
    score: clamped,
    bhpContribution,
    torqueContribution,
    transmissionModifier,
    transmissionReason,
    cngModifier,
    cngReason,
    brandModifier,
    brandReason,
    unclamped,
    clampedReason,
  };
}

/**
 * Exact implementation of the Transmission rubric (Core Scores wt 35)
 */
export function calcTransmissionScore(
  powertrain: Powertrain,
  transmission: Transmission,
  powerBhp: number,
  dctClutchType?: 'wet' | 'dry',
  tiers: RubricTierConfig = DEFAULT_RUBRIC_TIERS
): TransmissionTrace {
  const t = tiers.transmission;
  if (powertrain === 'EV' || powertrain === 'Strong Hybrid' || transmission === 'EV' || transmission === 'e-CVT') {
    return { score: t.evHybrid, displayScore: Math.round(t.evHybrid * 10) / 10, label: 'EV / Hybrid' };
  }
  switch (transmission) {
    case 'TC':
      return { score: t.tc, displayScore: Math.round(t.tc * 10) / 10, label: 'Torque Converter (TC)' };
    case 'CVT':
      return {
        score: t.cvt,
        displayScore: Math.round(t.cvt * 10) / 10,
        label: 'CVT',
        note: Math.abs(t.cvt - 28 / 3) < 1e-4 ? 'Exact ratio: 28/3 ≈ 9.33' : undefined,
      };
    case 'DCT': {
      const isWet = dctClutchType === 'wet' || (dctClutchType === undefined && powerBhp >= 150);
      return isWet
        ? {
            score: t.wetDct,
            displayScore: Math.round(t.wetDct * 10) / 10,
            label: 'Wet DCT',
            note: Math.abs(t.wetDct - 25 / 3) < 1e-4 ? 'Exact ratio: 25/3 ≈ 8.33' : undefined,
          }
        : { score: t.dryDct, displayScore: Math.round(t.dryDct * 10) / 10, label: 'Dry DCT' };
    }
    case 'AMT':
      return { score: t.amt, displayScore: Math.round(t.amt * 10) / 10, label: 'AMT' };
    case 'iMT':
      return { score: t.imt, displayScore: Math.round(t.imt * 10) / 10, label: 'iMT' };
    case 'MT':
    default:
      return { score: t.mt, displayScore: Math.round(t.mt * 10) / 10, label: 'Manual (MT)' };
  }
}

/**
 * Temporary fallbacks for newly surfaced Core columns until full Core Scores sheet CSV is uploaded.
 */
function fallbackLegroom(car: CarModel): number {
  if (car.coreBase.legroom !== undefined) return car.coreBase.legroom;
  if (car.seatingCapacity === 7) return 8.4;
  if (car.bodyStyle.toLowerCase().includes('sedan')) return 8.0;
  if (car.primarySegment === 'Compact/Midsize SUV') return 7.8;
  if (car.primarySegment === 'Sub-Compact SUV') return 6.8;
  return 6.0;
}

function fallbackRearSeatWidth(car: CarModel): number {
  if (car.coreBase.rearSeatWidth !== undefined) return car.coreBase.rearSeatWidth;
  if (car.seatingCapacity === 7) return 8.2;
  if (car.primarySegment === 'Compact/Midsize SUV') return 7.8;
  if (car.primarySegment === 'Sub-Compact SUV') return 6.8;
  if (car.bodyStyle.toLowerCase().includes('sedan')) return 7.2;
  return 6.0;
}

function fallbackHeadroom(car: CarModel): number {
  if (car.coreBase.headroom !== undefined) return car.coreBase.headroom;
  if (car.bodyStyle.toLowerCase().includes('sedan')) return 6.0;
  if (car.seatingCapacity === 7) return 8.2;
  return 7.4;
}

function fallbackBootspace(car: CarModel): number {
  if (car.coreBase.bootspace !== undefined) return car.coreBase.bootspace;
  return Math.round(Math.min(10, Math.max(3, (car.bootSpaceL / 465) * 10)) * 10) / 10;
}

function fallbackInteriorQuality(car: CarModel): number {
  if (car.coreBase.interiorQuality !== undefined) return car.coreBase.interiorQuality;
  const b = car.brand.toLowerCase();
  if (['kia', 'hyundai', 'skoda', 'vw', 'volkswagen', 'mg'].includes(b)) return 8.0;
  if (['honda', 'toyota', 'mahindra'].includes(b)) return 7.4;
  return 6.8;
}

function fallbackNvhLevels(car: CarModel): number {
  if (car.coreBase.nvhLevels !== undefined) return car.coreBase.nvhLevels;
  const b = car.brand.toLowerCase();
  if (['hyundai', 'kia', 'honda', 'toyota'].includes(b)) return 8.0;
  if (['maruti', 'suzuki', 'maruti suzuki', 'skoda', 'vw', 'volkswagen', 'mg'].includes(b)) return 7.2;
  return 6.6;
}

/**
 * Exact implementation of the Framework §4.1 Real-World Fuel Efficiency formula
 */
export function calcFuelEfficiency(
  powertrain: Powertrain,
  powerBhp: number,
  brand: string,
  transmission: Transmission,
  batteryKwh?: number
): FuelEfficiencyTrace {
  if (powertrain === 'EV') {
    const kwh = batteryKwh ?? 0;
    const score = kwh >= 42 ? 10.0 : 9.0;
    return {
      score,
      isEv: true,
      baseScore: score,
      baseReason: kwh >= 42 ? `EV ≥ 42 kWh (${kwh} kWh)` : `EV < 42 kWh (${kwh || 'standard'} kWh)`,
      brandModifier: 0,
      brandReason: 'Modifiers skipped for EVs',
      transmissionModifier: 0,
      transmissionReason: 'Modifiers skipped for EVs',
      unclamped: score,
      clampedReason: null,
    };
  }

  let baseScore = 3.0;
  let baseReason = `Large Turbo (>165 bhp: ${powerBhp} bhp)`;

  if (powertrain === 'Strong Hybrid' || powertrain === 'CNG') {
    baseScore = 8.0;
    baseReason = `${powertrain}`;
  } else if (powertrain === 'Diesel') {
    baseScore = 7.5;
    baseReason = 'Diesel';
  } else if (powertrain === 'NA Petrol' && powerBhp <= 110) {
    baseScore = 6.0;
    baseReason = `NA Petrol (≤110 bhp: ${powerBhp} bhp)`;
  } else if (powertrain === 'NA Petrol') {
    baseScore = 5.5;
    baseReason = `NA Petrol (>110 bhp: ${powerBhp} bhp)`;
  } else if (powerBhp <= 125) {
    baseScore = 4.75;
    baseReason = `Small Turbo (≤125 bhp: ${powerBhp} bhp)`;
  } else if (powerBhp <= 165) {
    baseScore = 4.0;
    baseReason = `Performance Turbo (126–165 bhp: ${powerBhp} bhp)`;
  }

  const b = brand.trim().toLowerCase();
  let brandModifier = 0;
  let brandReason = `${brand} (0.00)`;

  if (['suzuki', 'maruti', 'maruti suzuki', 'toyota'].includes(b)) {
    brandModifier = 1.0;
    brandReason = `${brand} (+1.00)`;
  } else if (['skoda', 'vw', 'volkswagen', 'renault', 'nissan', 'tata', 'mahindra'].includes(b)) {
    brandModifier = -0.25;
    brandReason = `${brand} (-0.25)`;
  }

  let transmissionModifier = 0;
  let transmissionReason = `${transmission} (0.00)`;

  if (transmission === 'MT' || transmission === 'AMT' || transmission === 'iMT') {
    // MT / AMT get +0.25; iMT behaves mechanically like clutchless MT
    if (transmission === 'MT' || transmission === 'AMT') {
      transmissionModifier = 0.25;
      transmissionReason = `${transmission} (+0.25)`;
    } else {
      transmissionModifier = 0;
      transmissionReason = 'iMT (0.00)';
    }
  } else if (transmission === 'TC') {
    transmissionModifier = -0.25;
    transmissionReason = 'TC (-0.25)';
  }

  const unclamped = Math.round((baseScore + brandModifier + transmissionModifier) * 100) / 100;
  const clamped = Math.round(Math.min(8.5, Math.max(0, unclamped)) * 100) / 100;

  let clampedReason: string | null = null;
  if (unclamped > 8.5) clampedReason = 'Capped at 8.50 max for non-EVs';
  if (unclamped < 0) clampedReason = 'Floored at 0.00 min';

  return {
    score: clamped,
    isEv: false,
    baseScore,
    baseReason,
    brandModifier,
    brandReason,
    transmissionModifier,
    transmissionReason,
    unclamped,
    clampedReason,
  };
}

export function calcInfotainmentRubric(
  input: InfotainmentInput,
  tiers: RubricTierConfig = DEFAULT_RUBRIC_TIERS
): RubricBreakdown {
  const inf = tiers.infotainment;
  const screenMap: Record<InfotainmentInput['screenTier'], { label: string; pts: number }> = {
    '12_smooth': { label: '12"+ touchscreen', pts: inf.screen12 },
    '10_smooth': { label: '10"+ touchscreen', pts: inf.screen10 },
    '8_9_smooth': { label: '8–9" touchscreen', pts: inf.screen8_9 },
    under_8_basic: { label: '<8" basic screen', pts: inf.screenUnder8 },
    none: { label: 'No factory touchscreen', pts: inf.screenNone },
  };
  const connMap: Record<InfotainmentInput['connectivity'], { label: string; pts: number }> = {
    wireless: { label: 'Wireless Android Auto & CarPlay', pts: inf.connWireless },
    wired: { label: 'Wired Android Auto & CarPlay', pts: inf.connWired },
    bluetooth: { label: 'Bluetooth / basic only', pts: inf.connBluetooth },
  };
  const clusterMap: Record<InfotainmentInput['cluster'], { label: string; pts: number }> = {
    '10_nav': { label: '10"+ Full Digital w/ map', pts: inf.cluster10Nav },
    '7_digital': { label: '7" Full Digital / TFT', pts: inf.cluster7Digital },
    semi_digital: { label: '4" / Semi-digital', pts: inf.clusterSemiDigital },
    analogue: { label: 'Basic analogue cluster', pts: inf.clusterAnalogue },
  };
  const audioMap: Record<InfotainmentInput['audio'], { label: string; pts: number }> = {
    branded_8_sub: { label: 'Branded 6–8+ spk + Sub / Atmos', pts: inf.audioBranded8Sub },
    branded_6_8: { label: '6–8 speakers (no sub)', pts: inf.audioBranded6_8 },
    standard_6: { label: '6 speakers (4 + 2 tweeters)', pts: inf.audioStandard6 },
    standard_4: { label: '4 speakers', pts: inf.audioStandard4 },
  };

  const s = screenMap[input.screenTier];
  const c = connMap[input.connectivity];
  const cl = clusterMap[input.cluster];
  const a = audioMap[input.audio];
  const penalty = input.laggyPenalty ? inf.laggyPenalty : 0;

  const items = [
    { label: 'Main Screen & UI', selection: s.label, points: s.pts, maxPoints: inf.screen12 },
    { label: 'Connectivity', selection: c.label, points: c.pts, maxPoints: inf.connWireless },
    { label: 'Instrument Cluster', selection: cl.label, points: cl.pts, maxPoints: inf.cluster10Nav },
    { label: 'Audio System', selection: a.label, points: a.pts, maxPoints: inf.audioBranded8Sub },
  ];
  if (input.laggyPenalty) {
    items.push({ label: 'UI Fluidity Penalty', selection: 'Lag / dated UI', points: inf.laggyPenalty, maxPoints: 0 });
  }

  const raw = s.pts + c.pts + cl.pts + a.pts + penalty;
  const score = Math.round(Math.min(10, Math.max(0, raw)) * 100) / 100;

  return { score, maxScore: 10, items };
}

export function calcWheelsRubric(
  input: WheelsInput,
  tiers: RubricTierConfig = DEFAULT_RUBRIC_TIERS
): RubricBreakdown {
  const wh = tiers.wheels;
  const sizeBaseMap: Record<WheelsInput['sizeInches'], number> = {
    18: wh.size18,
    17: wh.size17,
    16: wh.size16,
    15: wh.size15,
  };
  const rimMap: Record<WheelsInput['rimType'], { label: string; mod: number }> = {
    alloy: { label: 'Alloy wheels', mod: wh.rimAlloy },
    styled_steel: { label: 'Styled / covers', mod: wh.rimStyledSteel },
    standard_steel: { label: 'Standard steel wheels', mod: wh.rimStandardSteel },
  };
  const spareMap: Record<WheelsInput['spareType'], { label: string; mod: number }> = {
    full_size: { label: 'Full-size spare', mod: wh.spareFull },
    space_saver: { label: 'Space saver / 1 size smaller', mod: wh.spareSpaceSaver },
    none_kit: { label: 'No spare', mod: wh.spareNoneKit },
  };

  const base = sizeBaseMap[input.sizeInches];
  const rim = rimMap[input.rimType];
  const spare = spareMap[input.spareType];
  const raw = base + rim.mod + spare.mod;
  const floored = raw < wh.floor;
  const score = Math.round(Math.min(10, Math.max(wh.floor, raw)) * 100) / 100;

  return {
    score,
    maxScore: 10,
    floorApplied: floored,
    items: [
      { label: 'Base Wheel Size', selection: `${input.sizeInches}" diameter`, points: base, maxPoints: 10 },
      { label: 'Rim Type Modifier', selection: rim.label, points: rim.mod, maxPoints: 0 },
      { label: 'Spare Wheel Modifier', selection: spare.label, points: spare.mod, maxPoints: 0 },
    ],
  };
}

export function calcLightingRubric(
  input: LightingInput,
  tiers: RubricTierConfig = DEFAULT_RUBRIC_TIERS
): RubricBreakdown {
  const lt = tiers.lighting;
  const headMap: Record<LightingInput['headlamps'], { label: string; pts: number }> = {
    bi_led_quad: { label: 'Bi-LED / Dual or Quad-pod LED Projector', pts: lt.headBiLed },
    single_led: { label: 'Single-beam LED Projector / Multi-reflector LED', pts: lt.headSingleLed },
    halogen_proj: { label: 'Halogen Projector', pts: lt.headHalogenProj },
    halogen_ref: { label: 'Simple Halogen Reflector', pts: lt.headHalogenRef },
  };
  const drlMap: Record<LightingInput['drls'], { label: string; pts: number }> = {
    led: { label: 'LED DRLs', pts: lt.drlLed },
    none: { label: 'Halogen / None', pts: lt.drlNone },
  };
  const tailMap: Record<LightingInput['taillights'], { label: string; pts: number }> = {
    connected_led: { label: 'Connected LED lightbar', pts: lt.tailConnectedLed },
    led: { label: 'Non-connected LED', pts: lt.tailLed },
    halogen: { label: 'Halogen taillamps', pts: lt.tailHalogen },
  };

  const h = headMap[input.headlamps];
  const d = drlMap[input.drls];
  const t = tailMap[input.taillights];
  const score = Math.round(Math.min(10, Math.max(0, h.pts + d.pts + t.pts)) * 100) / 100;

  return {
    score,
    maxScore: 10,
    items: [
      { label: 'Headlamps', selection: h.label, points: h.pts, maxPoints: lt.headBiLed },
      { label: 'DRLs', selection: d.label, points: d.pts, maxPoints: lt.drlLed },
      { label: 'Taillights', selection: t.label, points: t.pts, maxPoints: lt.tailConnectedLed },
    ],
  };
}

export function calcAdasRubric(
  input: AdasInput,
  tiers: RubricTierConfig = DEFAULT_RUBRIC_TIERS
): RubricBreakdown {
  const ad = tiers.adas;
  const map: Record<AdasInput['tier'], { label: string; pts: number }> = {
    l2_radar_stop_go: { label: 'Level 2 (Radar + Camera) w/ ACC Stop & Go + LKA + AEB', pts: ad.l2RadarStopGo },
    l2_cam_or_no_stopgo: { label: 'Level 2 (Camera-only) or Radar+Cam w/o Stop & Go', pts: ad.l2CamOrNoStopGo },
    l1_basic: { label: 'Level 1 / Basic ADAS (AEB / FCW / LDW only)', pts: ad.l1Basic },
    none: { label: 'No ADAS', pts: ad.none },
  };
  const entry = map[input.tier];
  return {
    score: Math.max(0, Math.min(12, entry.pts)),
    maxScore: 10,
    items: [{ label: 'ADAS Tier', selection: entry.label, points: entry.pts, maxPoints: 10 }],
  };
}

export function calcTailgateRubric(
  input: TailgateInput,
  tiers: RubricTierConfig = DEFAULT_RUBRIC_TIERS
): RubricBreakdown {
  const tg = tiers.electricTailgate;
  const map: Record<TailgateInput['tier'], { label: string; pts: number }> = {
    powered_gesture: { label: 'Motorized Powered Tailgate w/ Gesture Control', pts: tg.poweredGesture },
    powered_button: { label: 'Button-Based Motorized Powered Tailgate', pts: tg.poweredButton },
    manual: { label: 'Manual / Remote Pop Latch Only', pts: tg.manual },
  };
  const entry = map[input.tier];
  return {
    score: Math.max(0, Math.min(12, entry.pts)),
    maxScore: 10,
    items: [{ label: 'Tailgate Mechanism', selection: entry.label, points: entry.pts, maxPoints: 10 }],
  };
}

export function scoreVariantRaw(
  variant: CarVariant,
  car: CarModel,
  weights: WeightConfig,
  rubricTiers: RubricTierConfig = DEFAULT_RUBRIC_TIERS,
  override?: VariantOverride
): Omit<ScoredVariant, 'expectedScore' | 'vfmTrendScore' | 'vfmTrendPct'> {
  const reliabilityTrace = calcReliabilityScore(
    car.brand,
    variant.powertrain,
    variant.transmission,
    variant.powerBhp,
    variant.cylinders,
    variant.dctClutchType,
    variant.batteryKwh
  );
  const enginePerformanceTrace = calcEnginePerformanceScore(
    variant.powerBhp,
    variant.torqueNm,
    variant.powertrain,
    variant.transmission,
    car.brand
  );
  const transmissionTrace = calcTransmissionScore(
    variant.powertrain,
    variant.transmission,
    variant.powerBhp,
    variant.dctClutchType,
    rubricTiers
  );
  const feTrace = calcFuelEfficiency(
    variant.powertrain,
    variant.powerBhp,
    car.brand,
    variant.transmission,
    variant.batteryKwh
  );

  const infoRubric = calcInfotainmentRubric(variant.rubrics.infotainment, rubricTiers);
  const wheelsRubric = calcWheelsRubric(variant.rubrics.wheels, rubricTiers);
  const lightingRubric = calcLightingRubric(variant.rubrics.lighting, rubricTiers);
  const adasRubric = calcAdasRubric(variant.rubrics.adas, rubricTiers);
  const tailgateRubric = calcTailgateRubric(variant.rubrics.electricTailgate, rubricTiers);

  const vs = variant.verifiedScores;
  const rawOv = override?.rawOverrides;
  const txMod = isRubricGroupModified(rubricTiers, 'transmission');
  const infMod = isRubricGroupModified(rubricTiers, 'infotainment');
  const whMod = isRubricGroupModified(rubricTiers, 'wheels');
  const ltMod = isRubricGroupModified(rubricTiers, 'lighting');
  const adMod = isRubricGroupModified(rubricTiers, 'adas');
  const tgMod = isRubricGroupModified(rubricTiers, 'electricTailgate');
  const camMod = isRubricGroupModified(rubricTiers, 'camera360');
  const orvmMod = isRubricGroupModified(rubricTiers, 'autoFoldingOrvm');
  const armMod = isRubricGroupModified(rubricTiers, 'armrest');
  const epbMod = isRubricGroupModified(rubricTiers, 'epbAutoHold');
  const fogMod = isRubricGroupModified(rubricTiers, 'fogLights');
  const sunMod = isRubricGroupModified(rubricTiers, 'panoramicSunroof');
  const padMod = isRubricGroupModified(rubricTiers, 'paddleShifter');
  const chgMod = isRubricGroupModified(rubricTiers, 'typeCWirelessCharger');
  const seatMod = isRubricGroupModified(rubricTiers, 'electricSeatMemory');
  const winMod = isRubricGroupModified(rubricTiers, 'oneTouchWindows');

  const tierRatio = (val: number) => Math.max(0, Math.min(1.5, val / 10));

  // 1. Core Pillar (14 parameters summing to 650 baseline — exact baseline preserved for Verified variants)
  const coreRawMap: Record<CoreKey, number> = vs
    ? {
        ...vs.core,
        fuelEfficiency: feTrace.score,
        reliability: reliabilityTrace.score,
        ...(enginePerformanceTrace.brandModifier !== 0
          ? { enginePerformance: enginePerformanceTrace.score }
          : {}),
        ...(txMod ? { transmission: transmissionTrace.score } : {}),
      }
    : {
        reliability: reliabilityTrace.score,
        enginePerformance: enginePerformanceTrace.score,
        legroom: fallbackLegroom(car),
        rearSeatWidth: fallbackRearSeatWidth(car),
        headroom: fallbackHeadroom(car),
        bootspace: fallbackBootspace(car),
        interiorQuality: fallbackInteriorQuality(car),
        rideComfort: car.coreBase.rideComfort,
        handlingStability: variant.handlingScoreOverride ?? car.coreBase.handlingStability,
        fuelEfficiency: feTrace.score,
        nvhLevels: fallbackNvhLevels(car),
        safety: variant.safetyScoreOverride ?? car.coreBase.safety,
        groundClearance: car.coreBase.groundClearance,
        transmission: transmissionTrace.score,
      };

  // Apply per-variant raw overrides to Core
  if (rawOv) {
    CORE_META.forEach((meta) => {
      const ovVal = rawOv[meta.key];
      if (typeof ovVal === 'number' && Number.isFinite(ovVal)) {
        coreRawMap[meta.key] = ovVal;
      }
    });
  }

  let coreWeightSum = 0;
  let coreEarnedSum = 0;
  CORE_META.forEach((meta) => {
    const w = weights.coreWeights[meta.key];
    coreWeightSum += w;
    coreEarnedSum += (coreRawMap[meta.key] / 10) * w;
  });
  const corePct = coreWeightSum > 0 ? (coreEarnedSum / coreWeightSum) * 100 : 0;

  // 2. Must Have Pillar
  const autoMustHaveMap: Record<MustHaveKey, { ratio: number; status: string }> = {
    infotainment: { ratio: infoRubric.score / 10, status: `${infoRubric.score.toFixed(2)} / 10 rubric` },
    rearAc: { ratio: variant.mustHave.rearAc ? 1 : 0, status: variant.mustHave.rearAc ? 'Included' : 'Absent' },
    pushStartKeyless: { ratio: variant.mustHave.pushStartKeyless ? 1 : 0, status: variant.mustHave.pushStartKeyless ? 'Included' : 'Absent' },
    camera360: {
      ratio:
        variant.mustHave.camera360 === '360'
          ? tierRatio(rubricTiers.camera360.surround)
          : variant.mustHave.camera360 === 'reverse_guidance'
            ? tierRatio(rubricTiers.camera360.reverseGuidance)
            : variant.mustHave.camera360 === 'reverse_only'
              ? tierRatio(rubricTiers.camera360.reverseOnly)
              : tierRatio(rubricTiers.camera360.none),
      status:
        variant.mustHave.camera360 === '360'
          ? '360° Surround'
          : variant.mustHave.camera360 === 'reverse_guidance'
            ? 'Reverse + Guidance'
            : variant.mustHave.camera360 === 'reverse_only'
              ? 'Reverse Only'
              : 'Sensors Only',
    },
    epbAutoHold: {
      ratio:
        variant.mustHave.epbAutoHold === 'epb_autohold'
          ? tierRatio(rubricTiers.epbAutoHold.both)
          : variant.mustHave.epbAutoHold === 'epb_only'
            ? tierRatio(rubricTiers.epbAutoHold.epbOnly)
            : tierRatio(rubricTiers.epbAutoHold.none),
      status:
        variant.mustHave.epbAutoHold === 'epb_autohold'
          ? 'EPB + Auto Hold'
          : variant.mustHave.epbAutoHold === 'epb_only'
            ? 'EPB Only'
            : 'Manual Handbrake',
    },
    alloyWheels: { ratio: wheelsRubric.score / 10, status: `${wheelsRubric.score.toFixed(2)} / 10 rubric` },
    cruiseControl: { ratio: variant.mustHave.cruiseControl ? 1 : 0, status: variant.mustHave.cruiseControl ? 'Included' : 'Absent' },
    autoAc: { ratio: variant.mustHave.autoAc ? 1 : 0, status: variant.mustHave.autoAc ? 'Auto Climate' : 'Manual AC' },
    autoFoldingOrvm: {
      ratio:
        variant.mustHave.autoFoldingOrvm === 'auto'
          ? tierRatio(rubricTiers.autoFoldingOrvm.auto)
          : variant.mustHave.autoFoldingOrvm === 'electric'
            ? tierRatio(rubricTiers.autoFoldingOrvm.electric)
            : tierRatio(rubricTiers.autoFoldingOrvm.none),
      status:
        variant.mustHave.autoFoldingOrvm === 'auto'
          ? 'Auto Folding'
          : variant.mustHave.autoFoldingOrvm === 'electric'
            ? 'Electric Folding'
            : 'Manual Fold',
    },
    armrest: {
      ratio:
        variant.mustHave.armrest === 'front_rear'
          ? tierRatio(rubricTiers.armrest.frontRear)
          : variant.mustHave.armrest === 'front_only'
            ? tierRatio(rubricTiers.armrest.frontOnly)
            : tierRatio(rubricTiers.armrest.none),
      status:
        variant.mustHave.armrest === 'front_rear'
          ? 'Front & Rear'
          : variant.mustHave.armrest === 'front_only'
            ? 'Front Only'
            : 'None',
    },
    adjRearHeadrests: { ratio: variant.mustHave.adjRearHeadrests ? 1 : 0, status: variant.mustHave.adjRearHeadrests ? 'Adjustable' : 'Fixed' },
    autoHeadlamps: { ratio: variant.mustHave.autoHeadlamps ? 1 : 0, status: variant.mustHave.autoHeadlamps ? 'Included' : 'Manual' },
    splitRearSeats: { ratio: variant.mustHave.splitRearSeats ? 1 : 0, status: variant.mustHave.splitRearSeats ? '60:40 Split' : 'Bench Fold' },
    ledHeadlamps: { ratio: lightingRubric.score / 10, status: `${lightingRubric.score.toFixed(2)} / 10 rubric` },
    allWheelDisc: { ratio: variant.mustHave.allWheelDisc ? 1 : 0, status: variant.mustHave.allWheelDisc ? '4-Wheel Disc' : 'Front Disc / Rear Drum' },
    driverSeatHeight: { ratio: variant.mustHave.driverSeatHeight ? 1 : 0, status: variant.mustHave.driverSeatHeight ? 'Height Adjustable' : 'Fixed' },
    hillAssist: { ratio: variant.mustHave.hillAssist ? 1 : 0, status: variant.mustHave.hillAssist ? 'Hill Hold / Descent' : 'Absent' },
    telescopicSteering: { ratio: variant.mustHave.telescopicSteering ? 1 : 0, status: variant.mustHave.telescopicSteering ? 'Tilt & Telescopic' : 'Tilt Only' },
    rearWiperWasher: { ratio: variant.mustHave.rearWiperWasher ? 1 : 0, status: variant.mustHave.rearWiperWasher ? 'Included' : 'Absent' },
    rearDefogger: { ratio: variant.mustHave.rearDefogger ? 1 : 0, status: variant.mustHave.rearDefogger ? 'Included' : 'Absent' },
    fogLights: (() => {
      if (variant.mustHave.fogLights === 'none') {
        return { ratio: tierRatio(rubricTiers.fogLights.none), status: 'None' };
      }
      const base =
        variant.mustHave.fogLights === 'front_rear'
          ? rubricTiers.fogLights.frontRear
          : rubricTiers.fogLights.frontOnly;
      const isHalogen = variant.mustHave.fogLightsType === 'halogen';
      const score = Math.max(0, base + (isHalogen ? rubricTiers.fogLights.halogenPenalty : 0));
      const posLabel = variant.mustHave.fogLights === 'front_rear' ? 'Front & Rear' : 'Front Fog Lights';
      return {
        ratio: tierRatio(score),
        status: isHalogen ? `${posLabel} (Halogen)` : `${posLabel} (LED)`,
      };
    })(),
    blindSpotMonitor: { ratio: variant.mustHave.blindSpotMonitor ? 1 : 0, status: variant.mustHave.blindSpotMonitor ? 'Included' : 'Absent' },
    tpms: { ratio: variant.mustHave.tpms ? 1 : 0, status: variant.mustHave.tpms ? 'Included' : 'Absent' },
  };

  const mustHaveRatioMap: Record<MustHaveKey, { ratio: number; status: string }> = vs
    ? (Object.fromEntries(
        MUST_HAVE_META.map((meta) => {
          const item = vs.mustHave[meta.key];
          const useAutoForMod =
            (meta.key === 'infotainment' && infMod) ||
            (meta.key === 'alloyWheels' && whMod) ||
            (meta.key === 'ledHeadlamps' && ltMod) ||
            (meta.key === 'camera360' && camMod) ||
            (meta.key === 'autoFoldingOrvm' && orvmMod) ||
            (meta.key === 'armrest' && armMod) ||
            (meta.key === 'epbAutoHold' && epbMod) ||
            (meta.key === 'fogLights' && fogMod);
          if (useAutoForMod) {
            return [meta.key, autoMustHaveMap[meta.key]];
          }
          // Apply recalibrated default tier scores to matching verified sheet labels
          if (meta.key === 'camera360') {
            if (item.statusLabel === 'Reverse + Guidance') {
              return [meta.key, { ratio: tierRatio(rubricTiers.camera360.reverseGuidance), status: item.statusLabel }];
            }
            if (item.statusLabel === 'Reverse Only') {
              return [meta.key, { ratio: tierRatio(rubricTiers.camera360.reverseOnly), status: item.statusLabel }];
            }
          }
          if (meta.key === 'autoFoldingOrvm' && item.statusLabel === 'Electric Folding') {
            return [meta.key, { ratio: tierRatio(rubricTiers.autoFoldingOrvm.electric), status: item.statusLabel }];
          }
          if (meta.key === 'armrest' && item.statusLabel === 'Front Only') {
            const scale = item.raw > 0 && item.raw < 10 ? item.raw / 10 : 1;
            return [meta.key, { ratio: tierRatio(rubricTiers.armrest.frontOnly * scale), status: item.statusLabel }];
          }
          return [
            meta.key,
            {
              ratio: item.maxWeight > 0 ? item.weighted / (item.maxWeight * 10) : 0,
              status: item.statusLabel,
            },
          ];
        })
      ) as Record<MustHaveKey, { ratio: number; status: string }>)
    : autoMustHaveMap;

  if (rawOv) {
    MUST_HAVE_META.forEach((meta) => {
      const ovVal = rawOv[meta.key];
      if (typeof ovVal === 'number' && Number.isFinite(ovVal)) {
        mustHaveRatioMap[meta.key] = {
          ratio: ovVal / 10,
          status: `${ovVal.toFixed(1)} / 10 (Verified edit)`,
        };
      }
    });
  }

  let mustHaveWeightSum = 0;
  let mustHaveEarnedSum = 0;
  MUST_HAVE_META.forEach((meta) => {
    const w = weights.mustHaveWeights[meta.key];
    mustHaveWeightSum += w;
    mustHaveEarnedSum += mustHaveRatioMap[meta.key].ratio * w;
  });
  const mustHavePct = mustHaveWeightSum > 0 ? (mustHaveEarnedSum / mustHaveWeightSum) * 100 : 0;

  // 3. Feel Good Pillar (22 items, Sum 200 baseline)
  const autoFeelGoodMap: Record<FeelGoodKey, { ratio: number; status: string }> = {
    panoramicSunroof: {
      ratio:
        variant.feelGood.panoramicSunroof === 'panoramic'
          ? tierRatio(rubricTiers.panoramicSunroof.panoramic)
          : variant.feelGood.panoramicSunroof === 'standard'
            ? tierRatio(rubricTiers.panoramicSunroof.standard)
            : tierRatio(rubricTiers.panoramicSunroof.none),
      status:
        variant.feelGood.panoramicSunroof === 'panoramic'
          ? 'Panoramic'
          : variant.feelGood.panoramicSunroof === 'standard'
            ? 'Standard Sunroof'
            : 'No Sunroof',
    },
    paddleShifter: {
      ratio:
        variant.feelGood.paddleShifter === 'both'
          ? tierRatio(rubricTiers.paddleShifter.both)
          : variant.feelGood.paddleShifter === 'single'
            ? tierRatio(rubricTiers.paddleShifter.single)
            : tierRatio(rubricTiers.paddleShifter.none),
      status:
        variant.feelGood.paddleShifter === 'both'
          ? 'Paddles + Manual'
          : variant.feelGood.paddleShifter === 'single'
            ? 'Manual / Paddle'
            : 'None',
    },
    rearMiddleHeadrest: { ratio: variant.feelGood.rearMiddleHeadrest ? 1 : 0, status: variant.feelGood.rearMiddleHeadrest ? 'Included' : 'Absent' },
    autoDimmingIrvm: { ratio: variant.feelGood.autoDimmingIrvm ? 1 : 0, status: variant.feelGood.autoDimmingIrvm ? 'Auto-Dimming' : 'Manual Day/Night' },
    rainSensingWiper: { ratio: variant.feelGood.rainSensingWiper ? 1 : 0, status: variant.feelGood.rainSensingWiper ? 'Included' : 'Manual' },
    dashcam: { ratio: variant.feelGood.dashcam ? 1 : 0, status: variant.feelGood.dashcam ? 'Built-in Dashcam' : 'Absent' },
    typeCWirelessCharger: {
      ratio:
        variant.feelGood.typeCWirelessCharger === 'both'
          ? tierRatio(rubricTiers.typeCWirelessCharger.both)
          : variant.feelGood.typeCWirelessCharger === 'partial'
            ? tierRatio(rubricTiers.typeCWirelessCharger.partial)
            : tierRatio(rubricTiers.typeCWirelessCharger.none),
      status:
        variant.feelGood.typeCWirelessCharger === 'both'
          ? 'F&R Type-C + Wireless'
          : variant.feelGood.typeCWirelessCharger === 'partial'
            ? 'Partial Charging'
            : 'Basic 12V/USB',
    },
    corneringLights: { ratio: variant.feelGood.corneringLights ? 1 : 0, status: variant.feelGood.corneringLights ? 'Included' : 'Absent' },
    driveModes: { ratio: variant.feelGood.driveModes ? 1 : 0, status: variant.feelGood.driveModes ? 'Drive Modes' : 'Single Map' },
    windowSunblinds: { ratio: variant.feelGood.windowSunblinds ? 1 : 0, status: variant.feelGood.windowSunblinds ? 'Rear Sunblinds' : 'Absent' },
    ventilatedSeats: { ratio: variant.feelGood.ventilatedSeats ? 1 : 0, status: variant.feelGood.ventilatedSeats ? 'Front Ventilated' : 'Absent' },
    adas: { ratio: adasRubric.score / 10, status: `${adasRubric.score.toFixed(0)} / 10 rubric` },
    rearSeatRecline: { ratio: variant.feelGood.rearSeatRecline ? 1 : 0, status: variant.feelGood.rearSeatRecline ? 'Reclining Rear' : 'Fixed Backrest' },
    electricSeatMemory: {
      ratio:
        variant.feelGood.electricSeatMemory === 'memory'
          ? tierRatio(rubricTiers.electricSeatMemory.memory)
          : variant.feelGood.electricSeatMemory === 'electric_only'
            ? tierRatio(rubricTiers.electricSeatMemory.electricOnly)
            : tierRatio(rubricTiers.electricSeatMemory.none),
      status:
        variant.feelGood.electricSeatMemory === 'memory'
          ? 'Powered + Memory'
          : variant.feelGood.electricSeatMemory === 'electric_only'
            ? 'Powered (No Memory)'
            : 'Manual',
    },
    leatherette: { ratio: variant.feelGood.leatherette ? 1 : 0, status: variant.feelGood.leatherette ? 'Leatherette' : 'Fabric' },
    electricTailgate: { ratio: tailgateRubric.score / 10, status: `${tailgateRubric.score.toFixed(0)} / 10 rubric` },
    dualZoneAc: { ratio: variant.feelGood.dualZoneAc ? 1 : 0, status: variant.feelGood.dualZoneAc ? 'Dual-Zone' : 'Single-Zone' },
    oneTouchWindows: {
      ratio:
        variant.feelGood.oneTouchWindows === 'all'
          ? tierRatio(rubricTiers.oneTouchWindows.all)
          : variant.feelGood.oneTouchWindows === 'driver'
            ? tierRatio(rubricTiers.oneTouchWindows.driver)
            : tierRatio(rubricTiers.oneTouchWindows.none),
      status:
        variant.feelGood.oneTouchWindows === 'all'
          ? 'All Windows'
          : variant.feelGood.oneTouchWindows === 'driver'
            ? 'Driver Only'
            : 'None',
    },
    extendedThighSupport: { ratio: variant.feelGood.extendedThighSupport ? 1 : 0, status: variant.feelGood.extendedThighSupport ? 'Included' : 'Standard' },
    terrainModes: { ratio: variant.feelGood.terrainModes ? 1 : 0, status: variant.feelGood.terrainModes ? 'Terrain Modes' : 'Absent' },
    airPurifier: { ratio: variant.feelGood.airPurifier ? 1 : 0, status: variant.feelGood.airPurifier ? 'Built-in Purifier' : 'Absent' },
    ambientLights: { ratio: variant.feelGood.ambientLights ? 1 : 0, status: variant.feelGood.ambientLights ? 'Ambient Lighting' : 'Absent' },
  };

  const feelGoodRatioMap: Record<FeelGoodKey, { ratio: number; status: string }> = vs
    ? (Object.fromEntries(
        FEEL_GOOD_META.map((meta) => {
          const item = vs.feelGood[meta.key];
          const useAutoForMod =
            (meta.key === 'adas' && adMod) ||
            (meta.key === 'electricTailgate' && tgMod) ||
            (meta.key === 'panoramicSunroof' && sunMod) ||
            (meta.key === 'paddleShifter' && padMod) ||
            (meta.key === 'typeCWirelessCharger' && chgMod) ||
            (meta.key === 'electricSeatMemory' && seatMod) ||
            (meta.key === 'oneTouchWindows' && winMod);
          if (useAutoForMod) {
            return [meta.key, autoFeelGoodMap[meta.key]];
          }
          return [
            meta.key,
            {
              ratio: item.maxWeight > 0 ? item.weighted / (item.maxWeight * 10) : 0,
              status: item.statusLabel,
            },
          ];
        })
      ) as Record<FeelGoodKey, { ratio: number; status: string }>)
    : autoFeelGoodMap;

  if (rawOv) {
    FEEL_GOOD_META.forEach((meta) => {
      const ovVal = rawOv[meta.key];
      if (typeof ovVal === 'number' && Number.isFinite(ovVal)) {
        feelGoodRatioMap[meta.key] = {
          ratio: ovVal / 10,
          status: `${ovVal.toFixed(1)} / 10 (Verified edit)`,
        };
      }
    });
  }

  let feelGoodWeightSum = 0;
  let feelGoodEarnedSum = 0;
  FEEL_GOOD_META.forEach((meta) => {
    const w = weights.feelGoodWeights[meta.key];
    feelGoodWeightSum += w;
    feelGoodEarnedSum += feelGoodRatioMap[meta.key].ratio * w;
  });
  const feelGoodPct = feelGoodWeightSum > 0 ? (feelGoodEarnedSum / feelGoodWeightSum) * 100 : 0;

  // Normalize pillar weights just in case user unlocked 100% auto-balance
  const pSum = weights.pillars.core + weights.pillars.mustHave + weights.pillars.feelGood;
  const wCore = pSum > 0 ? weights.pillars.core / pSum : 0.7;
  const wMust = pSum > 0 ? weights.pillars.mustHave / pSum : 0.2;
  const wFeel = pSum > 0 ? weights.pillars.feelGood / pSum : 0.1;

  const totalScore = corePct * wCore + mustHavePct * wMust + feelGoodPct * wFeel;
  const vfmRatio = variant.onRoadPriceLakhs > 0 ? totalScore / variant.onRoadPriceLakhs : 0;

  // Build detailed audit rows
  const details: SubCategoryScoreDetail[] = [];

  CORE_META.forEach((meta) => {
    const w = weights.coreWeights[meta.key];
    const raw10 = coreRawMap[meta.key];
    const eff1000 = coreWeightSum > 0 ? (w / coreWeightSum) * (wCore * 1000) : 0;
    const rubricId =
      meta.key === 'reliability'
        ? 'reliability'
        : meta.key === 'enginePerformance'
          ? 'enginePerformance'
          : meta.key === 'transmission'
            ? 'transmission'
            : meta.key === 'fuelEfficiency'
              ? 'fuelEfficiency'
              : undefined;
    details.push({
      key: meta.key,
      label: meta.label,
      pillar: 'core',
      subGroup: meta.subGroup,
      rawScoreOutOf10: raw10,
      earnedWeightPoints: (raw10 / 10) * w,
      maxWeightPoints: w,
      effectiveWeightPer1000: Math.round(eff1000 * 10) / 10,
      statusLabel: `${raw10.toFixed(meta.key === 'safety' ? 2 : 1)} / 10`,
      isRubric: Boolean(rubricId),
      rubricId,
    });
  });

  MUST_HAVE_META.forEach((meta) => {
    const w = weights.mustHaveWeights[meta.key];
    const info = mustHaveRatioMap[meta.key];
    const eff1000 = mustHaveWeightSum > 0 ? (w / mustHaveWeightSum) * (wMust * 1000) : 0;
    const rubricId =
      meta.key === 'infotainment'
        ? 'infotainment'
        : meta.key === 'alloyWheels'
          ? 'wheels'
          : meta.key === 'ledHeadlamps'
            ? 'lighting'
            : undefined;
    details.push({
      key: meta.key,
      label: meta.label,
      pillar: 'mustHave',
      subGroup: meta.subGroup,
      rawScoreOutOf10: info.ratio * 10,
      earnedWeightPoints: info.ratio * w,
      maxWeightPoints: w,
      effectiveWeightPer1000: Math.round(eff1000 * 10) / 10,
      statusLabel: info.status,
      isRubric: Boolean(rubricId),
      rubricId,
    });
  });

  FEEL_GOOD_META.forEach((meta) => {
    const w = weights.feelGoodWeights[meta.key];
    const info = feelGoodRatioMap[meta.key];
    const eff1000 = feelGoodWeightSum > 0 ? (w / feelGoodWeightSum) * (wFeel * 1000) : 0;
    const rubricId =
      meta.key === 'adas'
        ? 'adas'
        : meta.key === 'electricTailgate'
          ? 'electricTailgate'
          : undefined;
    details.push({
      key: meta.key,
      label: meta.label,
      pillar: 'feelGood',
      subGroup: meta.subGroup,
      rawScoreOutOf10: info.ratio * 10,
      earnedWeightPoints: info.ratio * w,
      maxWeightPoints: w,
      effectiveWeightPer1000: Math.round(eff1000 * 10) / 10,
      statusLabel: info.status,
      isRubric: Boolean(rubricId),
      rubricId,
    });
  });

  const vfmIndex = (vfmRatio / 5) * 100;

  const isVerified = override ? override.status === 'verified' : Boolean(variant.isVerified);

  return {
    variant,
    car,
    isVerified,
    corePct: Math.round(corePct * 10) / 10,
    mustHavePct: Math.round(mustHavePct * 10) / 10,
    feelGoodPct: Math.round(feelGoodPct * 10) / 10,
    totalScore: Math.round(totalScore * 10) / 10,
    vfmRatio: Math.round(vfmRatio * 100) / 100,
    vfmIndex: Math.round(vfmIndex * 10) / 10,
    reliabilityTrace,
    enginePerformanceTrace,
    transmissionTrace,
    fuelEfficiencyTrace: feTrace,
    rubricBreakdowns: {
      infotainment: infoRubric,
      wheels: wheelsRubric,
      lighting: lightingRubric,
      adas: adasRubric,
      electricTailgate: tailgateRubric,
    },
    details,
  };
}

/**
 * Logarithmic trendline regression matching Variant Scoring sheet's Value Trend formula:
 * Expected = intercept + slope * ln(On-Road Price in ₹L)
 */
export function calcVfmTrendRegression(
  items: { variant: CarVariant; totalScore: number }[],
  scopeLabel = 'Verified Variants'
): VfmTrendRegression {
  const valid = items.filter((item) => item.variant.onRoadPriceLakhs > 0);
  const n = valid.length;
  if (n < 2) {
    return { intercept: 0, slope: 0, rSquared: 0, sampleSize: n, mode: 'log', scopeLabel };
  }
  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumXX = 0;
  for (const item of valid) {
    const x = Math.log(item.variant.onRoadPriceLakhs);
    const y = item.totalScore;
    sumX += x;
    sumY += y;
    sumXY += x * y;
    sumXX += x * x;
  }
  const denom = n * sumXX - sumX * sumX;
  const slope = denom !== 0 ? (n * sumXY - sumX * sumY) / denom : 0;
  const intercept = (sumY - slope * sumX) / n;

  const meanY = sumY / n;
  let ssTot = 0;
  let ssRes = 0;
  for (const item of valid) {
    const yHat = intercept + slope * Math.log(item.variant.onRoadPriceLakhs);
    ssTot += (item.totalScore - meanY) ** 2;
    ssRes += (item.totalScore - yHat) ** 2;
  }
  const rSquared = ssTot > 0 ? 1 - ssRes / ssTot : 0;

  return {
    intercept: Math.round(intercept * 1000) / 1000,
    slope: Math.round(slope * 1000) / 1000,
    rSquared: Math.round(rSquared * 1000) / 1000,
    sampleSize: n,
    mode: 'log',
    scopeLabel,
  };
}

export function scoreAllVariantsWithRegression(
  variants: CarVariant[],
  carsById: Record<string, CarModel>,
  weights: WeightConfig,
  rubricTiers: RubricTierConfig = DEFAULT_RUBRIC_TIERS,
  variantOverrides: Record<string, VariantOverride> = {}
): { scoredVariants: ScoredVariant[]; regression: VfmTrendRegression } {
  const raw = variants
    .map((v) => {
      const car = carsById[v.carId];
      if (!car) return null;
      return scoreVariantRaw(v, car, weights, rubricTiers, variantOverrides[v.id]);
    })
    .filter(
      (item): item is Omit<ScoredVariant, 'expectedScore' | 'vfmTrendScore' | 'vfmTrendPct'> =>
        item !== null
    );

  // Fit the logarithmic trendline on Verified variants so Value Trend always stays calibrated to Verified data
  const verifiedPool = raw.filter((r) => r.isVerified);
  const fitPool = verifiedPool.length >= 2 ? verifiedPool : raw;
  const scopeLabel = verifiedPool.length >= 2 ? `${verifiedPool.length} verified variants` : `${raw.length} variants`;
  const regression = calcVfmTrendRegression(fitPool, scopeLabel);

  const scoredVariants: ScoredVariant[] = raw.map((item) => {
    const price = Math.max(0.1, item.variant.onRoadPriceLakhs);
    const expected = regression.intercept + regression.slope * Math.log(price);
    const trendDelta = item.totalScore - expected;
    const trendPct = expected > 0 ? (item.totalScore / expected) * 100 : 100;
    return {
      ...item,
      expectedScore: Math.round(expected * 10) / 10,
      vfmTrendScore: Math.round(trendDelta * 100) / 100,
      vfmTrendPct: Math.round(trendPct * 10) / 10,
    };
  });

  return { scoredVariants, regression };
}

export function scoreAllVariants(
  variants: CarVariant[],
  carsById: Record<string, CarModel>,
  weights: WeightConfig,
  rubricTiers: RubricTierConfig = DEFAULT_RUBRIC_TIERS,
  variantOverrides: Record<string, VariantOverride> = {}
): ScoredVariant[] {
  return scoreAllVariantsWithRegression(variants, carsById, weights, rubricTiers, variantOverrides).scoredVariants;
}

export function aggregateByCar(cars: CarModel[], scoredVariants: ScoredVariant[]): ScoredCarSummary[] {
  const byCar: Record<string, ScoredVariant[]> = {};
  scoredVariants.forEach((sv) => {
    if (!byCar[sv.car.id]) byCar[sv.car.id] = [];
    byCar[sv.car.id].push(sv);
  });

  return cars
    .map((car) => {
      const list = byCar[car.id] ?? [];
      if (list.length === 0) return null;
      const verifiedVariantCount = list.filter((l) => l.isVerified).length;
      const byTotal = [...list].sort((a, b) => b.totalScore - a.totalScore);
      const byVfm = [...list].sort((a, b) => b.vfmRatio - a.vfmRatio);
      const byTrend = [...list].sort((a, b) => b.vfmTrendScore - a.vfmTrendScore);
      const prices = list.map((l) => l.variant.onRoadPriceLakhs);

      return {
        car,
        variantCount: list.length,
        verifiedVariantCount,
        hasVerified: verifiedVariantCount > 0,
        minPriceLakhs: Math.min(...prices),
        maxPriceLakhs: Math.max(...prices),
        topVariant: byTotal[0],
        bestVfmVariant: byVfm[0],
        bestVfmTrendVariant: byTrend[0],
        allScoredVariants: byTotal,
      };
    })
    .filter((s): s is ScoredCarSummary => s !== null);
}
