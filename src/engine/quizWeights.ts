import { BUILT_IN_PRESETS, CORE_META, FEEL_GOOD_META, MUST_HAVE_META } from './scoring';
import {
  CarVariant,
  CoreKey,
  FeelGoodKey,
  MustHaveKey,
  PillarWeights,
  Powertrain,
  Segment,
  Transmission,
  WeightConfig,
} from '../types/car';

export type QuizGoalId = 'balanced' | 'city' | 'mileage' | 'performance' | 'luxe';
export type QuizDriveEnvId = 'city' | 'mixed' | 'highway' | 'rough';
export type QuizRunningId = 'under_800' | '800_1500' | '1500_plus';
export type QuizPassengersId = 'solo' | 'small_family' | 'full_family';
export type QuizTradeoffId = 'reliability' | 'efficiency' | 'safety' | 'comfort' | 'performance';
export type QuizFeaturesId = 'essentials' | 'sweet_spot' | 'tech_luxe';
export type QuizGearboxPref = 'any' | 'auto' | 'manual';

export type QuizBudgetId =
  | 'All'
  | 'under-8'
  | '8-10'
  | '10-12'
  | '12-15'
  | '15-20'
  | '20-25'
  | '25-plus';

export interface QuizAnswers {
  goal: QuizGoalId;
  driveEnv: QuizDriveEnvId;
  monthlyRunning: QuizRunningId;
  passengers: QuizPassengersId;
  tradeoffs: QuizTradeoffId[];
  features: QuizFeaturesId;
  budget: QuizBudgetId;
  segment: 'All' | Segment;
  gearbox: QuizGearboxPref;
}

export interface QuizWeightResult {
  basePresetId: string;
  basePresetName: string;
  weights: WeightConfig;
  highlights: string[];
  summaryLine: string;
  transmissions: Transmission[];
  recommendedPowertrains: Powertrain[];
  recommendedPowertrainLabel: string;
  runningRecommendationReason: string;
  avoidDryDct: boolean;
  avoidDiesel: boolean;
  exclude7Seaters: boolean;
  excludeLowReliability: boolean;
  cautionNotes: string[];
}

export const DEFAULT_QUIZ_ANSWERS: QuizAnswers = {
  goal: 'balanced',
  driveEnv: 'mixed',
  monthlyRunning: '800_1500',
  passengers: 'small_family',
  tradeoffs: [],
  features: 'sweet_spot',
  budget: 'All',
  segment: 'All',
  gearbox: 'any',
};

const GOAL_TO_PRESET_ID: Record<QuizGoalId, string> = {
  balanced: 'default-70-20-10',
  city: 'city-auto',
  mileage: 'mileage-reliability',
  performance: 'performance',
  luxe: 'feature-luxe',
};

const AUTO_TRANSMISSIONS: Transmission[] = ['TC', 'CVT', 'DCT', 'AMT'];
const MANUAL_TRANSMISSIONS: Transmission[] = ['MT', 'iMT'];

/**
 * Matches scoring.ts reliability logic: DCT without an explicit clutch type defaults to
 * wet clutch at >= 150 bhp and dry clutch below 150 bhp.
 */
export function isDryClutchDct(
  variant: Pick<CarVariant, 'transmission' | 'dctClutchType' | 'powerBhp'>
): boolean {
  if (variant.transmission !== 'DCT') return false;
  const isWet =
    variant.dctClutchType === 'wet' ||
    (variant.dctClutchType === undefined && variant.powerBhp >= 150);
  return !isWet;
}

function clampCore(val: number): number {
  return Math.max(0, Math.min(100, Math.round(val / 5) * 5));
}

function clampFeature(val: number): number {
  return Math.max(0, Math.min(50, Math.round(val)));
}

function normalizePillars(raw: PillarWeights): PillarWeights {
  const c = Math.max(0, raw.core);
  const m = Math.max(0, raw.mustHave);
  const f = Math.max(0, raw.feelGood);
  const sum = c + m + f;
  if (sum <= 0) return { core: 70, mustHave: 20, feelGood: 10 };
  const core = Math.round((c / sum) * 100);
  const mustHave = Math.round((m / sum) * 100);
  const feelGood = Math.max(0, 100 - core - mustHave);
  return { core, mustHave, feelGood };
}

function addCore(weights: WeightConfig, key: CoreKey, delta: number) {
  weights.coreWeights[key] = clampCore(weights.coreWeights[key] + delta);
}

function addMust(weights: WeightConfig, key: MustHaveKey, delta: number) {
  weights.mustHaveWeights[key] = clampFeature(weights.mustHaveWeights[key] + delta);
}

function addFeel(weights: WeightConfig, key: FeelGoodKey, delta: number) {
  weights.feelGoodWeights[key] = clampFeature(weights.feelGoodWeights[key] + delta);
}

export function buildQuizWeights(answers: QuizAnswers): QuizWeightResult {
  const basePresetId = GOAL_TO_PRESET_ID[answers.goal];
  const basePreset =
    BUILT_IN_PRESETS.find((p) => p.id === basePresetId) ?? BUILT_IN_PRESETS[0];

  const weights: WeightConfig = JSON.parse(JSON.stringify(basePreset.config)) as WeightConfig;
  const highlights: string[] = [];

  // Step 2: Driving environment
  const wantsPerformance =
    answers.goal === 'performance' || answers.tradeoffs.slice(0, 2).includes('performance');
  if (answers.driveEnv === 'city') {
    addCore(weights, 'fuelEfficiency', 15);
    addCore(weights, 'nvhLevels', 10);
    if (!wantsPerformance) {
      addCore(weights, 'enginePerformance', -5);
      addCore(weights, 'handlingStability', -5);
    }
    if (answers.gearbox !== 'manual') addCore(weights, 'transmission', 15);
    addMust(weights, 'camera360', 10);
    addMust(weights, 'autoAc', 6);
    addMust(weights, 'cruiseControl', -5);
    if (answers.passengers !== 'solo') {
      addMust(weights, 'rearAc', 5);
    }
    highlights.push('City traffic ease, efficiency & 360° visibility');
  } else if (answers.driveEnv === 'highway') {
    addCore(weights, 'handlingStability', 15);
    addCore(weights, 'enginePerformance', 15);
    addCore(weights, 'safety', 15);
    addMust(weights, 'cruiseControl', 10);
    addMust(weights, 'ledHeadlamps', 8);
    addMust(weights, 'hillAssist', 6);
    highlights.push('Highway poise, passing power & lighting');
  } else if (answers.driveEnv === 'rough') {
    addCore(weights, 'groundClearance', 30);
    addCore(weights, 'rideComfort', 20);
    addMust(weights, 'hillAssist', 8);
    highlights.push('Rough-road clearance & suspension comfort');
  }

  // Step 3: Monthly running × driving mix powertrain guidance
  const isHighRunning = answers.monthlyRunning === '1500_plus';
  const allowDryDctForEnthusiast =
    answers.goal === 'performance' && !answers.tradeoffs.slice(0, 2).includes('reliability');
  let recommendedPowertrains: Powertrain[] = [];
  let recommendedPowertrainLabel = '';
  let runningRecommendationReason = '';
  let avoidDryDct = false;
  let avoidDiesel = false;
  const cautionNotes: string[] = [];

  if (answers.driveEnv === 'city') {
    avoidDryDct = !allowDryDctForEnthusiast;
    avoidDiesel = true;
    cautionNotes.push(
      'Avoid Diesel in heavy city use due to BS6 DPF regeneration issues on short stop-go trips.'
    );
    if (!allowDryDctForEnthusiast) {
      cautionNotes.push(
        'Avoid Turbo + dry-clutch DCT in heavy city traffic due to clutch overheating risk.'
      );
    }
    if (isHighRunning) {
      recommendedPowertrains = ['EV', 'CNG'];
      recommendedPowertrainLabel = 'EV / CNG';
      runningRecommendationReason =
        'High city running (1,500+ km/mo) makes low per-km running cost from EV or CNG shine.';
      addCore(weights, 'fuelEfficiency', 20);
      highlights.push('EV & CNG prioritized for high city running');
    } else {
      recommendedPowertrains = ['NA Petrol', 'Turbo Petrol'];
      recommendedPowertrainLabel =
        answers.gearbox === 'manual'
          ? 'NA / Turbo Petrol (MT)'
          : allowDryDctForEnthusiast
            ? 'NA / Turbo Petrol (CVT / TC / DCT)'
            : 'NA / Turbo Petrol (CVT / TC / Wet DCT)';
      runningRecommendationReason = allowDryDctForEnthusiast
        ? 'Under 1,500 km/mo mostly in the city suits NA or Turbo Petrol with a smooth automatic or manual.'
        : 'Under 1,500 km/mo mostly in the city suits NA or Turbo Petrol paired with a CVT, TC, or wet-clutch DCT—avoiding dry-clutch DCTs.';
      highlights.push('NA & Turbo Petrol prioritized (CVT / TC / wet DCT for autos)');
    }
  } else if (answers.driveEnv === 'mixed') {
    if (isHighRunning) {
      recommendedPowertrains = ['Strong Hybrid', 'CNG'];
      recommendedPowertrainLabel = 'Strong Hybrid / CNG';
      runningRecommendationReason =
        'Balanced 50–50 city–highway driving at 1,500+ km/mo pays back Hybrid or CNG fuel savings quickly.';
      addCore(weights, 'fuelEfficiency', 20);
      highlights.push('Strong Hybrid & CNG prioritized for 1,500+ km/mo');
    } else {
      recommendedPowertrains = ['NA Petrol', 'Turbo Petrol'];
      recommendedPowertrainLabel = 'NA Petrol / Turbo Petrol';
      avoidDryDct = !allowDryDctForEnthusiast;
      runningRecommendationReason =
        'Mixed driving under 1,500 km/mo suits NA or Turbo Petrol without paying extra for Hybrid/Diesel.';
      if (!allowDryDctForEnthusiast) {
        cautionNotes.push(
          'Dry-clutch DCT is filtered out to avoid clutch heating in mixed stop-go traffic.'
        );
        highlights.push('NA & Turbo Petrol prioritized (dry DCT avoided)');
      } else {
        highlights.push('NA & Turbo Petrol prioritized');
      }
    }
  } else if (answers.driveEnv === 'highway') {
    if (isHighRunning) {
      recommendedPowertrains = ['Diesel', 'Strong Hybrid', 'CNG'];
      recommendedPowertrainLabel = 'Diesel / Strong Hybrid / CNG';
      runningRecommendationReason =
        'Highway-heavy usage above 1,500 km/mo suits Diesel torque & mileage (where DPF runs freely), Strong Hybrid, or CNG.';
      addCore(weights, 'fuelEfficiency', 15);
      highlights.push('Diesel, Hybrid & CNG prioritized for long highway runs');
    } else {
      recommendedPowertrains = ['Turbo Petrol'];
      recommendedPowertrainLabel = 'Turbo Petrol';
      runningRecommendationReason =
        'Highway-leaning drives under 1,500 km/mo reward Turbo Petrol overtaking punch without high-running upkeep.';
      addCore(weights, 'enginePerformance', 10);
      highlights.push('Turbo Petrol prioritized for highway overtakes');
    }
  } else {
    // Rough roads
    if (isHighRunning) {
      recommendedPowertrains = ['Diesel', 'Strong Hybrid', 'CNG'];
      recommendedPowertrainLabel = 'Diesel / Strong Hybrid / CNG';
      runningRecommendationReason =
        'Higher monthly mileage (1,500+ km) over rough stretches favors frugal Diesel, Hybrid, or CNG.';
      addCore(weights, 'fuelEfficiency', 15);
      highlights.push('High-mileage powertrains prioritized for 1,500+ km/mo');
    } else {
      recommendedPowertrains = ['NA Petrol', 'Turbo Petrol'];
      recommendedPowertrainLabel = 'NA Petrol / Turbo Petrol';
      avoidDryDct = true;
      runningRecommendationReason =
        'Under 1,500 km/mo on rough roads favors straightforward NA or Turbo Petrol powertrains.';
      cautionNotes.push(
        'Dry-clutch DCT is filtered out for slow, uneven rough-road crawling.'
      );
    }
  }

  // Step 4: Typical passengers
  const exclude7Seaters =
    answers.passengers !== 'full_family' && answers.segment !== '7-Seater';
  if (answers.passengers === 'solo') {
    addCore(weights, 'rearSeatWidth', -10);
    addCore(weights, 'legroom', -10);
    addCore(weights, 'handlingStability', wantsPerformance ? 10 : 0);
    addCore(weights, 'interiorQuality', 10);
    addMust(weights, 'adjRearHeadrests', -8);
    addMust(weights, 'splitRearSeats', -4);
    addFeel(weights, 'rearSeatRecline', -10);
    addFeel(weights, 'rearMiddleHeadrest', -6);
    highlights.push('Front-seat focus over rear bench width');
  } else if (answers.passengers === 'small_family') {
    addCore(weights, 'legroom', 10);
    addCore(weights, 'rideComfort', 10);
    addCore(weights, 'bootspace', 10);
    addMust(weights, 'rearAc', 6);
  } else if (answers.passengers === 'full_family') {
    addCore(weights, 'legroom', 25);
    addCore(weights, 'rearSeatWidth', 25);
    addCore(weights, 'headroom', 15);
    addCore(weights, 'bootspace', 20);
    addMust(weights, 'rearAc', 10);
    addMust(weights, 'adjRearHeadrests', 8);
    addMust(weights, 'armrest', 8);
    addFeel(weights, 'rearMiddleHeadrest', 8);
    highlights.push('Rear-seat space, boot & family comfort');
  }

  // Step 5: Up to 2 non-negotiables
  const excludeLowReliability = answers.tradeoffs.slice(0, 2).includes('reliability');
  answers.tradeoffs.slice(0, 2).forEach((t) => {
    if (t === 'reliability') {
      weights.pillars.core += 12;
      weights.coreWeights.reliability = Math.max(weights.coreWeights.reliability, 100);
      highlights.push('Long-term reliability pinned to 100');
    } else if (t === 'efficiency') {
      weights.pillars.core += 4;
      weights.coreWeights.fuelEfficiency = Math.max(weights.coreWeights.fuelEfficiency, 100);
      highlights.push('Real-world mileage pinned to 100');
    } else if (t === 'safety') {
      weights.pillars.core += 6;
      weights.pillars.mustHave += 4;
      weights.coreWeights.safety = Math.max(weights.coreWeights.safety, 100);
      addMust(weights, 'allWheelDisc', 15);
      addMust(weights, 'hillAssist', 12);
      addMust(weights, 'blindSpotMonitor', 12);
      addMust(weights, 'tpms', 10);
      addMust(weights, 'camera360', 8);
      addMust(weights, 'ledHeadlamps', 8);
      addMust(weights, 'rearWiperWasher', 6);
      addMust(weights, 'rearDefogger', 6);
      addFeel(weights, 'adas', 10);
      highlights.push('Safety rating pinned to 100 with active safety features boosted');
    } else if (t === 'comfort') {
      addCore(weights, 'rideComfort', 30);
      addCore(weights, 'nvhLevels', 30);
      addCore(weights, 'interiorQuality', 25);
      addMust(weights, 'autoAc', 10);
      addMust(weights, 'armrest', answers.passengers === 'solo' ? 4 : 10);
      addMust(weights, 'driverSeatHeight', 8);
      addMust(weights, 'telescopicSteering', 8);
      addFeel(weights, 'ventilatedSeats', 8);
      if (answers.passengers !== 'solo') {
        addMust(weights, 'rearAc', 10);
        addMust(weights, 'adjRearHeadrests', 8);
        addFeel(weights, 'rearSeatRecline', 10);
      }
      highlights.push('Ride quality, NVH, interior finish & cabin comfort boosted');
    } else if (t === 'performance') {
      addCore(weights, 'enginePerformance', 30);
      addCore(weights, 'handlingStability', 25);
      addFeel(weights, 'paddleShifter', 10);
      addFeel(weights, 'driveModes', 8);
      highlights.push('Performance & handling boosted');
    }
  });

  // Step 6: Feature & tech appetite
  if (answers.features === 'essentials') {
    weights.pillars.core += 8;
    weights.pillars.mustHave -= 2;
    weights.pillars.feelGood -= 6;
    addFeel(weights, 'panoramicSunroof', -12);
    addFeel(weights, 'ambientLights', -3);
    highlights.push('Lean feature weighting favoring fundamentals');
  } else if (answers.features === 'tech_luxe') {
    weights.pillars.core -= 10;
    weights.pillars.mustHave += 4;
    weights.pillars.feelGood += 6;
    addMust(weights, 'infotainment', 10);
    addFeel(weights, 'panoramicSunroof', 12);
    addFeel(weights, 'ventilatedSeats', 12);
    addFeel(weights, 'adas', 12);
    addFeel(weights, 'dualZoneAc', 8);
    highlights.push('Extra weight on sunroof, ADAS & ventilated seats');
  }

  // Gearbox preference gently adjusts Transmission slider & dashboard filter
  let transmissions: Transmission[] = [];
  if (answers.gearbox === 'manual') {
    weights.coreWeights.transmission = 0;
    transmissions = [...MANUAL_TRANSMISSIONS];
    highlights.push('Transmission penalty turned off for manuals');
  } else if (answers.gearbox === 'auto') {
    if (answers.goal !== 'performance') {
      weights.coreWeights.transmission = Math.max(weights.coreWeights.transmission, 35);
    }
    if (answers.driveEnv === 'city' && !isHighRunning) {
      // City < 1,500 km automatic buyers get CVT, TC, and DCT (dry-clutch DCT filtered out via avoidDryDct unless enthusiast allows it)
      transmissions = ['CVT', 'TC', 'DCT'];
    } else if (avoidDryDct) {
      // Keep wet-clutch DCT possible via excludeDryDct while including smooth autos
      transmissions = [...AUTO_TRANSMISSIONS];
    } else {
      transmissions = [...AUTO_TRANSMISSIONS];
    }
  }

  // Normalize pillars cleanly to 100 and clamp every sub-category inside fixed bounds
  weights.pillars = normalizePillars(weights.pillars);
  CORE_META.forEach((m) => {
    weights.coreWeights[m.key] = clampCore(weights.coreWeights[m.key]);
  });
  MUST_HAVE_META.forEach((m) => {
    weights.mustHaveWeights[m.key] = clampFeature(weights.mustHaveWeights[m.key]);
  });
  FEEL_GOOD_META.forEach((m) => {
    weights.feelGoodWeights[m.key] = clampFeature(weights.feelGoodWeights[m.key]);
  });

  const envLabel: Record<QuizDriveEnvId, string> = {
    city: '70/30 city driving',
    mixed: '50/50 mixed driving',
    highway: '30/70 highway trips',
    rough: 'rough roads',
  };
  const runLabel: Record<QuizRunningId, string> = {
    under_800: 'under 800 km/mo',
    '800_1500': '800–1,500 km/mo',
    '1500_plus': '1,500+ km/mo',
  };

  return {
    basePresetId: basePreset.id,
    basePresetName: basePreset.name,
    weights,
    highlights: highlights.slice(0, 5),
    summaryLine: `Matched ${basePreset.name} for ${envLabel[answers.driveEnv]} at ${runLabel[answers.monthlyRunning]}.`,
    transmissions,
    recommendedPowertrains,
    recommendedPowertrainLabel,
    runningRecommendationReason,
    avoidDryDct,
    avoidDiesel,
    exclude7Seaters,
    excludeLowReliability,
    cautionNotes,
  };
}
