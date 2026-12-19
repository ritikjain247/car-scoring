export type Segment =
  | 'Hatchback'
  | 'Micro SUV'
  | 'Sub-Compact SUV'
  | 'Mid-Compact SUV'
  | 'Sedan'
  | '7-Seater'
  | 'EV';

export type Powertrain =
  | 'NA Petrol'
  | 'Turbo Petrol'
  | 'Diesel'
  | 'Strong Hybrid'
  | 'CNG'
  | 'EV';

export type Transmission =
  | 'MT'
  | 'AMT'
  | 'iMT'
  | 'CVT'
  | 'e-CVT'
  | 'DCT'
  | 'TC'
  | 'EV';

export type PriceBracket =
  | 'Under 7L'
  | '7-8L'
  | '8-9L'
  | '9-10L'
  | '10-11L'
  | '11-12L'
  | '12-13L'
  | '13-14L'
  | '14-15L'
  | '15-16L'
  | '16-17L'
  | '17-18L'
  | '18-19L'
  | '19-20L'
  | '20-21L'
  | '21-22L'
  | '22-23L'
  | '23-24L'
  | '24-25L';

export type CoreKey =
  | 'reliability'
  | 'enginePerformance'
  | 'legroom'
  | 'rearSeatWidth'
  | 'headroom'
  | 'bootspace'
  | 'interiorQuality'
  | 'rideComfort'
  | 'handlingStability'
  | 'fuelEfficiency'
  | 'nvhLevels'
  | 'safety'
  | 'groundClearance'
  | 'transmission';

export type MustHaveKey =
  | 'infotainment'
  | 'rearAc'
  | 'pushStartKeyless'
  | 'camera360'
  | 'epbAutoHold'
  | 'alloyWheels'
  | 'cruiseControl'
  | 'autoAc'
  | 'autoFoldingOrvm'
  | 'armrest'
  | 'adjRearHeadrests'
  | 'autoHeadlamps'
  | 'splitRearSeats'
  | 'ledHeadlamps'
  | 'allWheelDisc'
  | 'driverSeatHeight'
  | 'hillAssist'
  | 'telescopicSteering'
  | 'rearWiperWasher'
  | 'rearDefogger'
  | 'fogLights'
  | 'blindSpotMonitor'
  | 'tpms';

export type FeelGoodKey =
  | 'panoramicSunroof'
  | 'paddleShifter'
  | 'rearMiddleHeadrest'
  | 'autoDimmingIrvm'
  | 'rainSensingWiper'
  | 'dashcam'
  | 'typeCWirelessCharger'
  | 'corneringLights'
  | 'driveModes'
  | 'windowSunblinds'
  | 'ventilatedSeats'
  | 'adas'
  | 'rearSeatRecline'
  | 'electricSeatMemory'
  | 'leatherette'
  | 'electricTailgate'
  | 'dualZoneAc'
  | 'oneTouchWindows'
  | 'extendedThighSupport'
  | 'terrainModes'
  | 'airPurifier'
  | 'ambientLights';

export type SubCategoryKey = CoreKey | MustHaveKey | FeelGoodKey;

export interface InfotainmentInput {
  screenTier: '12_smooth' | '10_smooth' | '8_9_smooth' | 'under_8_basic' | 'none';
  laggyPenalty: boolean;
  connectivity: 'wireless' | 'wired' | 'bluetooth';
  cluster: '10_nav' | '7_digital' | 'semi_digital' | 'analogue';
  audio: 'branded_8_sub' | 'branded_6_8' | 'standard_6' | 'standard_4';
}

export interface WheelsInput {
  sizeInches: 18 | 17 | 16 | 15;
  rimType: 'alloy' | 'styled_steel' | 'standard_steel';
  spareType: 'full_size' | 'space_saver' | 'none_kit';
}

export interface LightingInput {
  headlamps: 'bi_led_quad' | 'single_led' | 'halogen_proj' | 'halogen_ref';
  drls: 'led' | 'none';
  taillights: 'connected_led' | 'led' | 'halogen';
}

export interface AdasInput {
  tier: 'l2_radar_stop_go' | 'l2_cam_or_no_stopgo' | 'l1_basic' | 'none';
}

export interface TailgateInput {
  tier: 'powered_gesture' | 'powered_button' | 'manual';
}

export interface VariantRubrics {
  infotainment: InfotainmentInput;
  wheels: WheelsInput;
  lighting: LightingInput;
  adas: AdasInput;
  electricTailgate: TailgateInput;
}

/** Values in 0..1 ratio of item's full points (e.g., 1 = full, 0.5 = half tier, 0 = absent) */
export interface MustHaveInputMap {
  rearAc: boolean;
  pushStartKeyless: boolean;
  camera360: '360' | 'reverse_guidance' | 'reverse_only' | 'none';
  epbAutoHold: 'epb_autohold' | 'epb_only' | 'none';
  cruiseControl: boolean;
  autoAc: boolean;
  autoFoldingOrvm: 'auto' | 'electric' | 'none';
  armrest: 'front_rear' | 'front_only' | 'none';
  adjRearHeadrests: boolean;
  autoHeadlamps: boolean;
  splitRearSeats: boolean;
  allWheelDisc: boolean;
  driverSeatHeight: boolean;
  hillAssist: boolean;
  telescopicSteering: boolean;
  rearWiperWasher: boolean;
  rearDefogger: boolean;
  fogLights: 'front_rear' | 'front_only' | 'none';
  blindSpotMonitor: boolean;
  tpms: boolean;
}

export interface FeelGoodInputMap {
  panoramicSunroof: 'panoramic' | 'standard' | 'none';
  paddleShifter: 'both' | 'single' | 'none';
  rearMiddleHeadrest: boolean;
  autoDimmingIrvm: boolean;
  rainSensingWiper: boolean;
  dashcam: boolean;
  typeCWirelessCharger: 'both' | 'partial' | 'none';
  corneringLights: boolean;
  driveModes: boolean;
  windowSunblinds: boolean;
  ventilatedSeats: boolean;
  rearSeatRecline: boolean;
  electricSeatMemory: 'memory' | 'electric_only' | 'none';
  leatherette: boolean;
  dualZoneAc: boolean;
  oneTouchWindows: 'all' | 'driver' | 'none';
  extendedThighSupport: boolean;
  terrainModes: boolean;
  airPurifier: boolean;
  ambientLights: boolean;
}

export interface CarModel {
  id: string;
  name: string;
  brand: string;
  primarySegment: Segment;
  segments: Segment[];
  bodyStyle: string;
  groundClearanceMm: number;
  bootSpaceL: number;
  seatingCapacity: 5 | 7;
  ncapRating: string;
  /** Optional chassis dimensions from Core Scores sheet */
  dimensionsMm?: {
    length: number;
    width: number;
    height: number;
    wheelbase: number;
  };
  /** Set dynamically based on whether the model has verified variants from Variant Scoring */
  hasVerifiedVariants?: boolean;
  /** Baseline mechanical scores (0–10 scale, or >10 sheet scale) shared across the model platform */
  coreBase: {
    reliability: number;
    legroom?: number;
    rearSeatWidth?: number;
    headroom?: number;
    bootspace?: number;
    interiorQuality?: number;
    rideComfort: number;
    handlingStability: number;
    nvhLevels?: number;
    safety: number;
    groundClearance: number;
  };
  summary: string;
}

export interface VerifiedItemScore {
  raw: number;
  weighted: number;
  maxWeight: number;
  statusLabel: string;
}

export interface VerifiedSheetScores {
  coreProfileName: string;
  core: Record<CoreKey, number>;
  mustHave: Record<MustHaveKey, VerifiedItemScore>;
  feelGood: Record<FeelGoodKey, VerifiedItemScore>;
  sheetCore65: number;
  sheetCorePct: number;
  sheetMustHave30: number;
  sheetMustHavePct: number;
  sheetFeelGood20: number;
  sheetFeelGoodPct: number;
  sheetTotal70: number;
  sheetTotal65: number;
  sheetTrend70: number;
  sheetTrend65: number;
  sheetVfmPct: number;
}

export interface CarVariant {
  id: string;
  carId: string;
  variantName: string;
  fullName: string;
  onRoadPriceLakhs: number;
  priceBracket: PriceBracket;
  powertrain: Powertrain;
  powerBhp: number;
  torqueNm: number;
  batteryKwh?: number;
  transmission: Transmission;
  csvCategories: string[];
  /** Variant-specific source verification */
  isVerified?: boolean;
  dataSource?: 'verified' | 'auto';
  coreProfileName?: string;
  verifiedScores?: VerifiedSheetScores;
  /** Variant-specific mechanical overrides & formula inputs */
  enginePerformanceScore: number;
  transmissionScore: number;
  cylinders?: 3 | 4;
  dctClutchType?: 'wet' | 'dry';
  handlingScoreOverride?: number;
  /** Optional safety override (e.g., 6 airbags / ESC / ADAS structural upgrades on higher trims) */
  safetyScoreOverride?: number;
  rubrics: VariantRubrics;
  mustHave: MustHaveInputMap;
  feelGood: FeelGoodInputMap;
}

export interface PillarWeights {
  core: number;
  mustHave: number;
  feelGood: number;
}

export interface WeightConfig {
  pillars: PillarWeights;
  coreWeights: Record<CoreKey, number>;
  mustHaveWeights: Record<MustHaveKey, number>;
  feelGoodWeights: Record<FeelGoodKey, number>;
}

export interface WeightPreset {
  id: string;
  name: string;
  description: string;
  isBuiltIn: boolean;
  config: WeightConfig;
}

export interface FuelEfficiencyTrace {
  score: number;
  isEv: boolean;
  baseScore: number;
  baseReason: string;
  brandModifier: number;
  brandReason: string;
  transmissionModifier: number;
  transmissionReason: string;
  unclamped: number;
  clampedReason: string | null;
}

export interface ReliabilityTrace {
  score: number;
  brandScore: number;
  brandReason: string;
  engineModifier: number;
  engineReason: string;
  gearboxModifier: number;
  gearboxReason: string;
  unclamped: number;
  clampedReason: string | null;
}

export interface EnginePerformanceTrace {
  score: number;
  bhpContribution: number;
  torqueContribution: number;
  transmissionModifier: number;
  transmissionReason: string;
  cngModifier: number;
  cngReason: string;
  unclamped: number;
  clampedReason: string | null;
}

export interface TransmissionTrace {
  score: number;
  displayScore: number;
  label: string;
  note?: string;
}

export interface RubricTraceItem {
  label: string;
  selection: string;
  points: number;
  maxPoints: number;
}

export interface RubricBreakdown {
  score: number;
  maxScore: 10;
  floorApplied?: boolean;
  items: RubricTraceItem[];
}

export interface SubCategoryScoreDetail {
  key: SubCategoryKey;
  label: string;
  pillar: 'core' | 'mustHave' | 'feelGood';
  subGroup: string;
  rawScoreOutOf10: number;
  earnedWeightPoints: number;
  maxWeightPoints: number;
  effectiveWeightPer1000: number;
  statusLabel: string;
  isRubric: boolean;
  rubricId?:
    | 'reliability'
    | 'enginePerformance'
    | 'transmission'
    | 'fuelEfficiency'
    | 'infotainment'
    | 'wheels'
    | 'lighting'
    | 'adas'
    | 'electricTailgate';
}

export interface VfmTrendRegression {
  intercept: number;
  slope: number;
  rSquared: number;
  sampleSize: number;
  /** 'log' matches Variant Scoring sheet's Expected = intercept + slope * ln(Price_L) */
  mode: 'log' | 'linear';
  scopeLabel: string;
}

export interface ScoredVariant {
  variant: CarVariant;
  car: CarModel;
  isVerified: boolean;
  corePct: number;
  mustHavePct: number;
  feelGoodPct: number;
  totalScore: number;
  vfmRatio: number;
  /** Benchmark-anchored VFM percentage where 5.0 pts/₹L = 100% */
  vfmIndex: number;
  /** Expected Total Score predicted by logarithmic regression at this variant's price under active weights */
  expectedScore: number;
  /** Residual score vs. price trendline (totalScore - expectedScore) */
  vfmTrendScore: number;
  /** Actual score as a percentage of expected trendline score */
  vfmTrendPct: number;
  reliabilityTrace: ReliabilityTrace;
  enginePerformanceTrace: EnginePerformanceTrace;
  transmissionTrace: TransmissionTrace;
  fuelEfficiencyTrace: FuelEfficiencyTrace;
  rubricBreakdowns: {
    infotainment: RubricBreakdown;
    wheels: RubricBreakdown;
    lighting: RubricBreakdown;
    adas: RubricBreakdown;
    electricTailgate: RubricBreakdown;
  };
  details: SubCategoryScoreDetail[];
}

export interface ScoredCarSummary {
  car: CarModel;
  variantCount: number;
  verifiedVariantCount: number;
  hasVerified: boolean;
  minPriceLakhs: number;
  maxPriceLakhs: number;
  topVariant: ScoredVariant;
  bestVfmVariant: ScoredVariant;
  bestVfmTrendVariant: ScoredVariant;
  allScoredVariants: ScoredVariant[];
}
