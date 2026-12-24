import { Powertrain, Transmission } from '../types/car';

export function getEngineShortLabel(powertrain: Powertrain): string {
  switch (powertrain) {
    case 'NA Petrol':
      return 'NA';
    case 'Turbo Petrol':
      return 'Turbo';
    case 'Diesel':
      return 'Diesel';
    case 'Strong Hybrid':
      return 'Hybrid';
    case 'CNG':
      return 'CNG';
    case 'EV':
      return 'EV';
  }
}

export function getTransmissionShortLabel(
  powertrain: Powertrain,
  transmission: Transmission
): string {
  if (powertrain === 'EV' && transmission === 'EV') {
    return '';
  }
  return transmission;
}

const STANDALONE_NOISE_TOKENS = new Set([
  'petrol',
  'diesel',
  'cng',
  'electric',
  'ev',
  'hybrid',
  'strong',
  'mild',
  'turbo',
  'turbocharged',
  'tgdi',
  't-gdi',
  'gdi',
  'mpfi',
  'mpi',
  'crdi',
  'ddis',
  'ivtec',
  'i-vtec',
  'vvt',
  'mhev',
  'shev',
  'automatic',
  'auto',
  'manual',
  'man',
  'amt',
  'imt',
  'cvt',
  'ecvt',
  'e-cvt',
  'dct',
  'dsg',
  'ivt',
  'tc',
  'at',
  'mt',
  'ags',
  'at6',
  '6at',
  '6mt',
  '7dct',
  '8at',
  '5mt',
  'na',
  'kwh',
  'e',
  'fwd',
  '2wd',
]);

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Strips engine, fuel, displacement, battery, transmission, and repeated car-name tokens
 * from a raw variant label (e.g. from CarWale or legacy auto catalog seeds) while keeping
 * meaningful trim & edition identifiers like HTX A, SX(O), ZXI+(O), Pure+, Dark, (7S).
 */
export function extractCleanTrimName(
  rawVariantName: string,
  carName: string,
  batteryKwh?: number
): string {
  let s = rawVariantName.trim();
  if (!s) return '';

  // Remove parenthetical fuel/powertrain/gearbox descriptions while keeping (O), (7S), (6S), etc.
  s = s.replace(
    /\(\s*(?:electric\s*\+\s*petrol|petrol\s*\+\s*electric|strong\s+hybrid|mild\s+hybrid|hybrid|petrol|diesel|cng|electric|ev|automatic|auto|manual|amt|imt|cvt|e-?cvt|dct|dsg|tc|at|mt|turbo)\s*\)/gi,
    ' '
  );

  // Strip leading car name if repeated (e.g. "Amaze VX Petrol Automatic" -> "VX Petrol Automatic")
  const trimmedCar = carName.trim();
  if (trimmedCar) {
    const carPattern = new RegExp(`^${escapeRegex(trimmedCar)}\\b[\\s\\-–:]*`, 'i');
    if (carPattern.test(s)) {
      s = s.replace(carPattern, '');
    }
    // Also strip brand-less trailing token like "EV" when car name ends in "EV"
    const carWithoutEv = trimmedCar.replace(/\s+ev$/i, '').trim();
    if (carWithoutEv && carWithoutEv !== trimmedCar) {
      const basePattern = new RegExp(`^${escapeRegex(carWithoutEv)}(?:\\s+ev)?\\b[\\s\\-–:]*`, 'i');
      if (basePattern.test(s)) {
        s = s.replace(basePattern, '');
      }
    }
  }

  // Strip standalone multi-word "e cvt" or "electric + petrol"
  s = s
    .replace(/\be\s+cvt\b/gi, ' ')
    .replace(/\belectric\s*\+\s*petrol\b/gi, ' ')
    .replace(/\bpetrol\s*\+\s*electric\b/gi, ' ')
    .replace(/\bpetrol\s*\+\s*cng\b/gi, ' ')
    .replace(/\bstrong\s+hybrid\b/gi, ' ')
    .replace(/\bmild\s+hybrid\b/gi, ' ');

  const batteryRounded =
    typeof batteryKwh === 'number' && Number.isFinite(batteryKwh) && batteryKwh > 0
      ? String(Math.round(batteryKwh))
      : null;

  const tokens = s.split(/\s+/).filter(Boolean);
  const kept: string[] = [];

  for (const rawTok of tokens) {
    // Strip trailing/leading stray punctuation for inspection only
    const core = rawTok.replace(/^[,;:–\-/]+|[,;:–\-/]+$/g, '');
    if (!core) continue;

    const lower = core.toLowerCase();

    // Skip engine displacement like 1.0L, 1.2L, 1.5L, 1.8L, 2.0L, 1L, 1.5
    if (/^\d+(?:\.\d+)?l$/i.test(core)) continue;
    if (/^[0-3]\.\d$/.test(core)) continue;
    // Skip battery ratings like 45kWh, 39.4kWh
    if (/^\d+(?:\.\d+)?kwh$/i.test(core)) continue;
    // Skip exact battery integer token when known (e.g. "Pure Plus 24" -> "Pure Plus")
    if (batteryRounded && (core === batteryRounded || /^\d{2}$/.test(core) && Math.abs(Number(core) - Number(batteryRounded)) <= 1)) {
      continue;
    }
    // Skip standalone gear/cylinder counts like 3-cyl, 4cyl
    if (/^\d-?cyl(?:inder)?$/i.test(core)) continue;
    // Skip standalone powertrain/transmission noise words
    if (STANDALONE_NOISE_TOKENS.has(lower)) continue;

    kept.push(core);
  }

  return kept.join(' ').replace(/\s+/g, ' ').trim();
}

/**
 * Formats a variant name into the canonical verified pattern:
 *   fullName:    "<car name> <Engine> <transmission> <trim>"
 *   variantName: "<Engine> <transmission> <trim>" (displayed after car name in UI tables)
 *
 * Examples:
 *   Amaze + "VX Petrol Automatic" + NA Petrol + CVT -> variantName: "NA CVT VX", fullName: "Amaze NA CVT VX"
 *   Seltos + "HTX-A NA CVT" + NA Petrol + CVT       -> variantName: "NA CVT HTX-A", fullName: "Seltos NA CVT HTX-A"
 *   Duster + "Emotion Hybrid 1.8L Automatic" + Strong Hybrid + e-CVT -> "Hybrid e-CVT Emotion"
 *   Nexon EV + "Empowered+S 40" + EV + EV (40 kWh)  -> "40 Empowered+S" (omits redundant "EV EV")
 */
export function formatStandardVariantName(params: {
  carName: string;
  rawVariantName: string;
  powertrain: Powertrain;
  transmission: Transmission;
  batteryKwh?: number;
}): { variantName: string; fullName: string; trim: string } {
  const carName = params.carName.trim();
  const trim = extractCleanTrimName(params.rawVariantName, carName, params.batteryKwh);

  if (params.powertrain === 'EV') {
    const carEndsInEv = /\bev\b/i.test(carName);
    const batteryToken =
      typeof params.batteryKwh === 'number' && Number.isFinite(params.batteryKwh) && params.batteryKwh > 0
        ? String(Math.round(params.batteryKwh))
        : '';
    const prefixParts = carEndsInEv
      ? [batteryToken]
      : ['EV', batteryToken];
    const variantName = [...prefixParts, trim].filter(Boolean).join(' ') || params.rawVariantName.trim();
    const fullName = [carName, variantName].filter(Boolean).join(' ');
    return { variantName, fullName, trim };
  }

  const engineLabel = getEngineShortLabel(params.powertrain);
  const txLabel = getTransmissionShortLabel(params.powertrain, params.transmission);
  const variantName = [engineLabel, txLabel, trim].filter(Boolean).join(' ') || params.rawVariantName.trim();
  const fullName = [carName, variantName].filter(Boolean).join(' ');
  return { variantName, fullName, trim };
}
