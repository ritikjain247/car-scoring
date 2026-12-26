import {
  CarModel,
  CarVariant,
  FeelGoodInputMap,
  MustHaveInputMap,
  Powertrain,
  Segment,
  Transmission,
  VariantRubrics,
} from '../types/car';
import { formatStandardVariantName } from '../engine/naming';
import { priceToBracket } from '../engine/scoring';
import {
  SHEET_MODEL_ORDER_BY_SEGMENT,
  SHEET_TRIM_ENTRIES,
  SheetTrimEntry,
} from './sheetMatrixData';

export { SHEET_MODEL_ORDER_BY_SEGMENT };

export const NEW_SHEET_MODELS: CarModel[] = [
  {
    id: 'curvv',
    name: 'Curvv',
    brand: 'Tata',
    primarySegment: 'Compact/Midsize SUV',
    segments: ['Compact/Midsize SUV'],
    bodyStyle: 'SUV Coupe',
    groundClearanceMm: 208,
    bootSpaceL: 500,
    seatingCapacity: 5,
    ncapRating: '5-Star BNCAP',
    dimensionsMm: { length: 4308, width: 1810, height: 1630, wheelbase: 2560 },
    coreBase: { reliability: 7.0, rideComfort: 8.2, handlingStability: 8.2, safety: 9.2, groundClearance: 9.0 },
    summary: 'Coupe-roofed compact SUV offering 5-star BNCAP safety, 500 L boot, and choice of mPFI, GDI Turbo, and Diesel engines.',
  },
  {
    id: 'basalt-x',
    name: 'Basalt-X',
    brand: 'Citroen',
    primarySegment: 'Compact/Midsize SUV',
    segments: ['Compact/Midsize SUV'],
    bodyStyle: 'SUV Coupe',
    groundClearanceMm: 180,
    bootSpaceL: 470,
    seatingCapacity: 5,
    ncapRating: '4-Star BNCAP',
    dimensionsMm: { length: 4352, width: 1765, height: 1593, wheelbase: 2651 },
    coreBase: { reliability: 7.2, rideComfort: 9.2, handlingStability: 8.4, safety: 7.8, groundClearance: 7.4 },
    summary: 'Comfort-focused SUV coupe celebrated for class-leading suspension compliance, roomy rear bench, and punchy 1.2L turbo.',
  },
  {
    id: 'syros',
    name: 'Syros',
    brand: 'Kia',
    primarySegment: 'Sub-Compact SUV',
    segments: ['Sub-Compact SUV'],
    bodyStyle: 'Tallboy Sub-4m SUV',
    groundClearanceMm: 190,
    bootSpaceL: 465,
    seatingCapacity: 5,
    ncapRating: '5-Star BNCAP',
    dimensionsMm: { length: 3995, width: 1805, height: 1625, wheelbase: 2550 },
    coreBase: { reliability: 8.2, rideComfort: 8.2, handlingStability: 7.8, safety: 9.0, groundClearance: 8.1 },
    summary: 'Space-maximized sub-4m SUV with sliding/reclining rear seats, long wheelbase, and strong turbo-petrol and diesel powertrains.',
  },
  {
    id: 'jimny',
    name: 'Jimny',
    brand: 'Suzuki',
    primarySegment: 'Sub-Compact SUV',
    segments: ['Sub-Compact SUV'],
    bodyStyle: '4x4 Off-Roader',
    groundClearanceMm: 210,
    bootSpaceL: 211,
    seatingCapacity: 5,
    ncapRating: '3-Star (Euro NCAP ref.)',
    dimensionsMm: { length: 3985, width: 1645, height: 1720, wheelbase: 2590 },
    coreBase: { reliability: 9.0, rideComfort: 4.5, interiorQuality: 3.5, handlingStability: 6.4, safety: 6.6, groundClearance: 9.4 },
    summary: 'Compact ladder-frame 4WD with ALLGRIP Pro low-range transfer case, built for trails and narrow hill roads.',
  },
  {
    id: 'hector-plus',
    name: 'Hector Plus',
    brand: 'MG',
    primarySegment: '7-Seater',
    segments: ['7-Seater'],
    bodyStyle: '3-Row SUV',
    groundClearanceMm: 192,
    bootSpaceL: 530,
    seatingCapacity: 7,
    ncapRating: 'Untested',
    dimensionsMm: { length: 4720, width: 1835, height: 1760, wheelbase: 2750 },
    coreBase: { reliability: 7.2, rideComfort: 8.4, handlingStability: 7.0, safety: 7.4, groundClearance: 8.2 },
    summary: 'Plush 3-row family SUV emphasizing rear lounge comfort, panoramic sunroof, and large portrait touchscreen.',
  },
  {
    id: 'scorpio-n',
    name: 'Scorpio N',
    brand: 'Mahindra',
    primarySegment: '7-Seater',
    segments: ['7-Seater'],
    bodyStyle: 'Body-on-Frame SUV',
    groundClearanceMm: 187,
    bootSpaceL: 460,
    seatingCapacity: 7,
    ncapRating: '5-Star GNCAP',
    dimensionsMm: { length: 4662, width: 1917, height: 1857, wheelbase: 2750 },
    coreBase: { reliability: 7.5, rideComfort: 7.8, handlingStability: 7.4, safety: 9.2, groundClearance: 8.0 },
    summary: 'Commanding 5-star ladder-frame SUV delivering big turbo-petrol and diesel torque with genuine rough-road toughness.',
  },
  {
    id: 'crysta',
    name: 'Innova Crysta',
    brand: 'Toyota',
    primarySegment: '7-Seater',
    segments: ['7-Seater'],
    bodyStyle: 'Body-on-Frame MPV',
    groundClearanceMm: 178,
    bootSpaceL: 300,
    seatingCapacity: 7,
    ncapRating: '5-Star ASEAN NCAP',
    dimensionsMm: { length: 4735, width: 1830, height: 1795, wheelbase: 2750 },
    coreBase: { reliability: 9.6, rideComfort: 8.6, handlingStability: 7.2, safety: 8.5, groundClearance: 7.0 },
    summary: 'Benchmark long-distance workhorse MPV famed for its indestructible 2.4L diesel, captain seats, and unmatched resale.',
  },
  {
    id: 'invicto',
    name: 'Invicto',
    brand: 'Suzuki',
    primarySegment: '7-Seater',
    segments: ['7-Seater'],
    bodyStyle: 'Monocoque MPV',
    groundClearanceMm: 185,
    bootSpaceL: 691,
    seatingCapacity: 7,
    ncapRating: '5-Star BNCAP (Hycross ref.)',
    dimensionsMm: { length: 4755, width: 1845, height: 1795, wheelbase: 2850 },
    coreBase: { reliability: 9.3, rideComfort: 9.0, handlingStability: 7.8, safety: 9.0, groundClearance: 7.6 },
    summary: 'Rebadged Hycross strong-hybrid MPV sold via Nexa with expansive cabin space and strong highway efficiency.',
  },
];

/**
 * Official exterior dimensions (mm) for existing catalog models that lacked
 * verified Core Scores dimensions, enabling accurate A1–D2 badges on Car Detail pages.
 */
export const KNOWN_DIMS_BY_CAR_ID: Record<
  string,
  { length: number; width: number; height: number; wheelbase: number }
> = {
  baleno: { length: 3990, width: 1745, height: 1500, wheelbase: 2520 },
  swift: { length: 3860, width: 1735, height: 1520, wheelbase: 2450 },
  wagonr: { length: 3655, width: 1620, height: 1675, wheelbase: 2435 },
  fronx: { length: 3995, width: 1765, height: 1550, wheelbase: 2520 },
  tiago: { length: 3765, width: 1677, height: 1535, wheelbase: 2400 },
  'tiago-ev': { length: 3769, width: 1677, height: 1536, wheelbase: 2400 },
  altroz: { length: 3990, width: 1755, height: 1523, wheelbase: 2501 },
  i10: { length: 3815, width: 1680, height: 1520, wheelbase: 2450 },
  i20: { length: 3995, width: 1775, height: 1505, wheelbase: 2580 },
  exter: { length: 3815, width: 1710, height: 1631, wheelbase: 2450 },
  amaze: { length: 3995, width: 1733, height: 1500, wheelbase: 2470 },
  city: { length: 4583, width: 1748, height: 1489, wheelbase: 2600 },
  slavia: { length: 4541, width: 1752, height: 1507, wheelbase: 2651 },
  verna: { length: 4535, width: 1765, height: 1475, wheelbase: 2670 },
  virtus: { length: 4561, width: 1752, height: 1507, wheelbase: 2651 },
  creta: { length: 4330, width: 1790, height: 1635, wheelbase: 2610 },
  hyryder: { length: 4365, width: 1795, height: 1645, wheelbase: 2600 },
  thar: { length: 3985, width: 1820, height: 1855, wheelbase: 2450 },
  triber: { length: 3990, width: 1739, height: 1643, wheelbase: 2636 },
  rumion: { length: 4420, width: 1735, height: 1690, wheelbase: 2740 },
  carens: { length: 4540, width: 1800, height: 1708, wheelbase: 2780 },
  xl6: { length: 4445, width: 1775, height: 1755, wheelbase: 2740 },
  clavis: { length: 4550, width: 1800, height: 1708, wheelbase: 2780 },
  alcazar: { length: 4560, width: 1800, height: 1710, wheelbase: 2760 },
  safari: { length: 4668, width: 1922, height: 1795, wheelbase: 2741 },
  hycross: { length: 4755, width: 1845, height: 1795, wheelbase: 2850 },
};

export function applySheetModelOverrides(models: CarModel[]): CarModel[] {
  const existingIds = new Set(models.map((m) => m.id));
  const combined = [
    ...models,
    ...NEW_SHEET_MODELS.filter((m) => !existingIds.has(m.id)),
  ];

  return combined.map((car) => {
    let next = car;

    // Fix Tata Aeris misclassification (previously Suzuki Aeris (Dzire))
    if (car.id === 'aeris') {
      next = {
        ...next,
        brand: 'Tata',
        name: 'Aeris',
        bodyStyle: 'Sub-Compact Sedan',
        groundClearanceMm: 165,
        bootSpaceL: 419,
        ncapRating: '4-Star GNCAP (est.)',
        coreBase: {
          ...next.coreBase,
          reliability: 7.0,
          rideComfort: 8.0,
          handlingStability: 7.6,
          safety: 8.0,
          groundClearance: 6.0,
        },
        summary: 'Value-oriented compact sedan with 1.2L NA petrol and CNG options, solid build, and practical urban dimensions.',
      };
    }

    // Keep Magnite strictly in Sub-Compact SUV (remove from Micro SUV)
    if (car.id === 'magnite') {
      const segs = Array.from(new Set<Segment>([...next.segments.filter((s) => s !== 'Micro SUV'), 'Sub-Compact SUV']));
      next = { ...next, primarySegment: 'Sub-Compact SUV', segments: segs };
    }

    // Keep Bayon strictly in Compact/Midsize SUV (>4m)
    if (car.id === 'bayon') {
      next = {
        ...next,
        primarySegment: 'Compact/Midsize SUV',
        segments: ['Compact/Midsize SUV'],
        bodyStyle: 'Compact/Midsize Crossover',
      };
    }

    // Fill known official dimensions only when missing (never overrides verified sheet dimensions)
    if (!next.dimensionsMm && KNOWN_DIMS_BY_CAR_ID[car.id]) {
      next = { ...next, dimensionsMm: KNOWN_DIMS_BY_CAR_ID[car.id] };
    }

    return next;
  });
}

type TierPreset = 'entry' | 'mid' | 'upper' | 'top' | 'flagship';

interface ParsedSpec {
  kind: 'NA Petrol' | 'Turbo Petrol' | 'Diesel' | 'Strong Hybrid' | 'CNG';
  bhp: number;
  torqueNm: number;
  cylinders?: 3 | 4;
}

function parseSpecString(raw: string): ParsedSpec | null {
  const s = raw.trim();
  if (!s) return null;
  const bhpMatch = s.match(/(\d+(?:\.\d+)?)\s*bhp/i);
  const nmMatch = s.match(/(\d+(?:\.\d+)?)\s*nm/i);
  if (!bhpMatch || !nmMatch) return null;
  const bhp = Math.round(Number(bhpMatch[1]));
  const torqueNm = Math.round(Number(nmMatch[1]));
  const cylMatch = s.match(/(\d)\s*c\b/i);
  const cylinders = cylMatch ? (Number(cylMatch[1]) === 3 ? 3 : 4) : undefined;

  let kind: ParsedSpec['kind'] = 'NA Petrol';
  if (/hybrid/i.test(s)) kind = 'Strong Hybrid';
  else if (/diesel/i.test(s)) kind = 'Diesel';
  else if (/cng/i.test(s)) kind = 'CNG';
  else if (/turbo|tsi|gdi/i.test(s)) kind = 'Turbo Petrol';
  else if (/mpfi/i.test(s)) kind = 'Turbo Petrol';
  return { kind, bhp, torqueNm, cylinders };
}

function inferEvSpecs(carId: string, batteryKwh: number): { bhp: number; torqueNm: number } {
  if (carId === 'tiago-ev') {
    return batteryKwh <= 20 ? { bhp: 61, torqueNm: 110 } : { bhp: 74, torqueNm: 114 };
  }
  if (carId === 'punch-ev') {
    return batteryKwh <= 32 ? { bhp: 82, torqueNm: 114 } : { bhp: 122, torqueNm: 190 };
  }
  if (carId === 'nexon-ev') {
    return batteryKwh <= 35 ? { bhp: 127, torqueNm: 215 } : { bhp: 143, torqueNm: 215 };
  }
  if (carId === 'syros-ev') {
    return batteryKwh <= 45 ? { bhp: 133, torqueNm: 255 } : { bhp: 169, torqueNm: 255 };
  }
  if (carId === '3xo-ev') {
    return { bhp: 148, torqueNm: 250 };
  }
  return { bhp: 120, torqueNm: 200 };
}

function parseEntryPowertrain(entry: SheetTrimEntry): {
  powertrain: Powertrain;
  transmission: Transmission;
  powerBhp: number;
  torqueNm: number;
  cylinders?: 3 | 4;
  batteryKwh?: number;
} {
  const name = entry.rawName;
  const lower = name.toLowerCase();

  // EV segment
  if (entry.segment === 'EV') {
    const kwhMatch = name.match(/\b(\d{2})\b/);
    const batteryKwh = kwhMatch ? Number(kwhMatch[1]) : 40;
    const { bhp, torqueNm } = inferEvSpecs(entry.carId, batteryKwh);
    return {
      powertrain: 'EV',
      transmission: 'EV',
      powerBhp: bhp,
      torqueNm,
      batteryKwh,
    };
  }

  // Transmission inference
  let transmission: Transmission = 'MT';
  if (/\be-?cvt\b/i.test(name) || (/hybrid/i.test(name) && !/\bmt\b/i.test(name))) {
    transmission = 'e-CVT';
  } else if (/\bdct\b|\bdsg\b/i.test(name)) {
    transmission = 'DCT';
  } else if (/\bcvt\b|\bivt\b/i.test(name)) {
    transmission = 'CVT';
  } else if (/\bamt\b|\bags\b/i.test(name)) {
    transmission = 'AMT';
  } else if (/\bimt\b/i.test(name)) {
    transmission = 'iMT';
  } else if (/\btc\b|\bat\b/i.test(name)) {
    transmission = 'TC';
  } else {
    transmission = 'MT';
  }

  // Powertrain inference
  const parsedSpecs = entry.specs.map(parseSpecString).filter((x): x is ParsedSpec => Boolean(x));

  let powertrain: Powertrain = 'NA Petrol';
  if (/\bhybrid\b|\be-?cvt\b/i.test(name)) {
    powertrain = 'Strong Hybrid';
  } else if (/\bdiesel\b/i.test(name)) {
    powertrain = 'Diesel';
  } else if (/\bcng\b/i.test(name)) {
    powertrain = 'CNG';
  } else if (/\bturbo\b|\btsi\b|\bgdi\b|\btgdi\b/i.test(name)) {
    powertrain = 'Turbo Petrol';
  } else if (/\bna\b/i.test(name)) {
    powertrain = 'NA Petrol';
  } else {
    // Model-level default when trim row omits fuel tag
    const turboOnlyCars = new Set([
      'kylaq',
      'kushaq',
      'slavia',
      'virtus',
      'syros',
      'nexon',
      'harrier',
      'safari',
      'hector-plus',
      'alcazar',
      'scorpio-n',
      '7xo',
      'thar-roxx',
      'thar',
    ]);
    if (turboOnlyCars.has(entry.carId)) {
      powertrain = 'Turbo Petrol';
    } else if (entry.carId === 'crysta') {
      powertrain = 'Diesel';
    } else if (entry.carId === 'duster' && /\b1l\b/i.test(name)) {
      powertrain = 'Turbo Petrol';
    } else if (entry.carId === 'triber' && /\bturbo\b/i.test(name)) {
      powertrain = 'Turbo Petrol';
    } else if (entry.carId === 'clavis' && (/\bturbo\b/i.test(name) || /\bdct\b/i.test(name))) {
      powertrain = 'Turbo Petrol';
    } else if (entry.carId === 'basalt-x' && (/\bturbo\b/i.test(name) || /\btc\b/i.test(name))) {
      powertrain = 'Turbo Petrol';
    } else if (entry.carId === 'curvv' && (/\bdct\b/i.test(name) || /\bturbo\b/i.test(name))) {
      powertrain = 'Turbo Petrol';
    } else if (entry.carId === '3xo' && (/\btc\b/i.test(name) || /\bax5l\b/i.test(name) || /\bax7/i.test(name))) {
      powertrain = 'Turbo Petrol';
    } else if (entry.carId === 'sonet' && /\bdct\b|\bimt\b/i.test(name)) {
      powertrain = 'Turbo Petrol';
    } else if (entry.carId === 'grand-vitara' && /hybrid/i.test(name)) {
      powertrain = 'Strong Hybrid';
    } else if (entry.carId === 'victoris' && /hybrid/i.test(name)) {
      powertrain = 'Strong Hybrid';
    } else if (entry.carId === 'sierra' && /\b(pure\+|adventure\+|accomplished)\b/i.test(lower) && /\btc\b/i.test(name)) {
      powertrain = 'Turbo Petrol';
    } else {
      powertrain = 'NA Petrol';
    }
  }

  // Pick best matching spec from CSV header row
  let spec = parsedSpecs.find((sp) => sp.kind === powertrain);
  if (!spec && powertrain === 'Turbo Petrol') {
    spec = parsedSpecs.find((sp) => sp.kind === 'Turbo Petrol');
  }
  if (entry.carId === 'duster' && powertrain === 'Turbo Petrol') {
    spec = /\b1l\b/i.test(name)
      ? { kind: 'Turbo Petrol', bhp: 99, torqueNm: 166, cylinders: 3 }
      : { kind: 'Turbo Petrol', bhp: 160, torqueNm: 280, cylinders: 4 };
  }
  if (entry.carId === 'slavia' || entry.carId === 'virtus') {
    spec = /\b1\.5\b/i.test(name)
      ? { kind: 'Turbo Petrol', bhp: 148, torqueNm: 250, cylinders: 4 }
      : { kind: 'Turbo Petrol', bhp: 114, torqueNm: 178, cylinders: 3 };
  }
  if (entry.carId === 'kushaq') {
    spec = /\b1\.5\b/i.test(name)
      ? { kind: 'Turbo Petrol', bhp: 148, torqueNm: 250, cylinders: 4 }
      : { kind: 'Turbo Petrol', bhp: 114, torqueNm: 178, cylinders: 3 };
  }
  if (entry.carId === 'thar' && powertrain === 'Diesel') {
    spec = /\b1\.5\b/i.test(name)
      ? { kind: 'Diesel', bhp: 117, torqueNm: 300, cylinders: 4 }
      : { kind: 'Diesel', bhp: 150, torqueNm: 330, cylinders: 4 };
  }
  if (entry.carId === 'triber') {
    spec =
      powertrain === 'Turbo Petrol'
        ? { kind: 'Turbo Petrol', bhp: 99, torqueNm: 160, cylinders: 3 }
        : { kind: 'NA Petrol', bhp: 71, torqueNm: 96, cylinders: 3 };
  }
  if (entry.carId === 'bayon') {
    spec = { kind: 'NA Petrol', bhp: 99, torqueNm: 134, cylinders: 3 };
  }
  if (entry.carId === 'invicto' && powertrain === 'Strong Hybrid') {
    spec = { kind: 'Strong Hybrid', bhp: 184, torqueNm: 206, cylinders: 4 };
  }
  if (!spec && parsedSpecs.length > 0) {
    spec = parsedSpecs[0];
  }

  let cylinders = spec?.cylinders;
  if (
    cylinders === undefined &&
    powertrain === 'CNG' &&
    ['baleno', 'brezza', 'grand-vitara', 'hyryder', 'victoris'].includes(entry.carId)
  ) {
    cylinders = 4;
  }

  return {
    powertrain,
    transmission,
    powerBhp: spec?.bhp ?? 100,
    torqueNm: spec?.torqueNm ?? 140,
    cylinders,
  };
}

function normalizeTrimKey(raw: string, batteryKwh?: number): string {
  let s = raw
    .toLowerCase()
    .replace(/\(o\)/g, 'o')
    .replace(/\+/g, 'plus')
    .replace(/\b(1\.0l|1\.2l|1\.3l|1\.5l|1\.8l|2\.0l|2\.2l|2\.4l|1l|2l|1\.5|1\.8|1\.2|1\.0|2\.0|2\.2)\b/g, ' ')
    .replace(/\b(na|turbo|mpfi|gdi|tgdi|diesel|cng|hybrid|ev|petrol|mt|amt|imt|cvt|ecvt|e-cvt|dct|dsg|tc|at|wet|dry|camo)\b/g, ' ');
  if (batteryKwh) {
    s = s.replace(new RegExp(`\\b${Math.round(batteryKwh)}\\b`, 'g'), ' ');
  }
  return s.replace(/[^a-z0-9]/g, '');
}

function inferTierFromNameAndPrice(rawName: string, priceLakhs: number, segment: Segment): TierPreset {
  const l = rawName.toLowerCase();
  if (/\b(signature|king|alpha|zx\+?|ax7l|ax7t|savvy|accomplished\+|x-line|gt\+|montecarlo|prestige 1\.5|emotion|iconic|gtx\+|hx10|empowered\+|z8l)\b/.test(l)) {
    return priceLakhs >= 21 ? 'flagship' : 'top';
  }
  if (/\b(htx|zxi\+|zxi\(o\)|vx|hx8|fearless|empowered|platinum|sharp|z8s|z8t|ax7|ax5l|adventure\+|creative\+|sportline|asta|tekna|zeta\+)\b/.test(l)) {
    return 'upper';
  }
  if (/\b(htk|vxi|delta|sportz|creative|adventure|pure\+|ax5|ax3|mx3|hx6|hx5|n-connecta|revx a|revx m\(o\)|zeta|techno|highline|corporate|gx)\b/.test(l)) {
    return 'mid';
  }
  if (/\b(smart|pure|authentic|evolution|lxi|sigma|e mt|e na|e diesel|mx1|hte|sv|classic|visia|hx2|hx3|revx m|z2|axt)\b/.test(l)) {
    return 'entry';
  }
  if (segment === 'Hatchback' || segment === 'Micro SUV') {
    if (priceLakhs < 8) return 'entry';
    if (priceLakhs < 10) return 'mid';
    return 'upper';
  }
  if (priceLakhs < 13) return 'entry';
  if (priceLakhs < 17) return 'mid';
  if (priceLakhs < 21) return 'upper';
  if (priceLakhs < 24) return 'top';
  return 'flagship';
}

function inferTxScore(pt: Powertrain, tx: Transmission): number {
  if (pt === 'EV' || pt === 'Strong Hybrid' || tx === 'e-CVT') return 10;
  if (tx === 'TC') return 9.0;
  if (tx === 'CVT') return 8.2;
  if (tx === 'DCT') return 8.0;
  if (tx === 'AMT') return 4.5;
  if (tx === 'iMT') return 3.0;
  return 0;
}

function inferEngScore(bhp: number, nm: number, pt: Powertrain): number {
  if (pt === 'EV') {
    return Number(Math.min(9.8, Math.max(5.5, (bhp * 0.03 + nm * 0.02))).toFixed(1));
  }
  const raw = bhp * 0.036 + nm * 0.015;
  return Number(Math.min(9.8, Math.max(4.5, raw)).toFixed(1));
}

function slugifyId(carId: string, rawName: string): string {
  const s = rawName
    .toLowerCase()
    .replace(/\+/g, '-plus')
    .replace(/\(o\)/g, '-o')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `sheet-${carId}-${s}`;
}

export function applySheetVariantSync(
  models: CarModel[],
  existingVariants: CarVariant[],
  buildRubrics: (tier: TierPreset, overrides?: Partial<VariantRubrics>) => VariantRubrics,
  buildMustHave: (tier: TierPreset, overrides?: Partial<MustHaveInputMap>) => MustHaveInputMap,
  buildFeelGood: (tier: TierPreset, overrides?: Partial<FeelGoodInputMap>) => FeelGoodInputMap
): CarVariant[] {
  const modelsById = Object.fromEntries(models.map((m) => [m.id, m]));
  const result = existingVariants.map((v) => ({ ...v }));

  // Deduplicate cross-tab entries (e.g., Magnite listed in both Micro SUV and Sub-Compact SUV)
  const seenSheetSigs = new Set<string>();
  const uniqueSheetEntries: Array<
    SheetTrimEntry & {
      parsed: ReturnType<typeof parseEntryPowertrain>;
      normKey: string;
    }
  > = [];

  for (const entry of SHEET_TRIM_ENTRIES) {
    const parsed = parseEntryPowertrain(entry);
    const normKey = normalizeTrimKey(entry.rawName, parsed.batteryKwh);
    const sig = `${entry.carId}|${parsed.powertrain}|${parsed.transmission}|${normKey}`;
    if (seenSheetSigs.has(sig)) continue;
    seenSheetSigs.add(sig);
    uniqueSheetEntries.push({ ...entry, parsed, normKey });
  }

  const usedIds = new Set(result.map((v) => v.id));

  for (const entry of uniqueSheetEntries) {
    const { parsed, normKey } = entry;
    // Try exact signature match first (prefer verified variants so we attach exact price/notes without duplicating!)
    const candidates = result.filter(
      (v) =>
        v.carId === entry.carId &&
        v.powertrain === parsed.powertrain &&
        v.transmission === parsed.transmission
    );

    let match = candidates.find((v) => {
      const vNorm = normalizeTrimKey(v.variantName, v.batteryKwh);
      return vNorm === normKey && normKey.length > 0;
    });

    // Fallback: close match when battery or suffix differs slightly (e.g., Pure+ vs Pure Plus, or price within ₹0.35L)
    if (!match && normKey.length >= 2) {
      match = candidates.find((v) => {
        const vNorm = normalizeTrimKey(v.variantName, v.batteryKwh);
        const sameBattery =
          parsed.powertrain !== 'EV' ||
          !parsed.batteryKwh ||
          !v.batteryKwh ||
          Math.abs(v.batteryKwh - parsed.batteryKwh) <= 2;
        if (!sameBattery) return false;
        const closePrice = Math.abs(v.onRoadPriceLakhs - entry.priceLakhs) <= 0.6;
        return closePrice && (vNorm === normKey || vNorm.includes(normKey) || normKey.includes(vNorm));
      });
    }

    if (match) {
      // Exact sheet price sync (preserves all verified pillar/rubric/feature scores untouched)
      match.onRoadPriceLakhs = entry.priceLakhs;
      match.priceBracket = priceToBracket(entry.priceLakhs);
      if (entry.note) {
        match.reviewerNote = entry.note;
      }
      if (!match.isVerified) {
        match.powerBhp = parsed.powerBhp;
        match.torqueNm = parsed.torqueNm;
        if (parsed.cylinders) match.cylinders = parsed.cylinders;
        if (parsed.batteryKwh) match.batteryKwh = parsed.batteryKwh;
        const carName = modelsById[match.carId]?.name ?? match.carId;
        const formatted = formatStandardVariantName({
          carName,
          rawVariantName: match.variantName,
          powertrain: match.powertrain,
          transmission: match.transmission,
          batteryKwh: match.batteryKwh,
        });
        match.variantName = formatted.variantName;
        match.fullName = formatted.fullName;
      }
      continue;
    }

    // Create a new Auto variant for this priced sheet row
    let id = slugifyId(entry.carId, entry.rawName);
    let suffix = 2;
    while (usedIds.has(id)) {
      id = `${slugifyId(entry.carId, entry.rawName)}-${suffix++}`;
    }
    usedIds.add(id);

    const car = modelsById[entry.carId];
    const carName = car?.name ?? entry.modelLabel;
    const formatted = formatStandardVariantName({
      carName,
      rawVariantName: entry.rawName,
      powertrain: parsed.powertrain,
      transmission: parsed.transmission,
      batteryKwh: parsed.batteryKwh,
    });
    const tier = inferTierFromNameAndPrice(entry.rawName, entry.priceLakhs, entry.segment);

    const newVariant: CarVariant = {
      id,
      carId: entry.carId,
      variantName: formatted.variantName,
      fullName: formatted.fullName,
      onRoadPriceLakhs: entry.priceLakhs,
      priceBracket: priceToBracket(entry.priceLakhs),
      powertrain: parsed.powertrain,
      powerBhp: parsed.powerBhp,
      torqueNm: parsed.torqueNm,
      ...(parsed.batteryKwh ? { batteryKwh: parsed.batteryKwh } : {}),
      transmission: parsed.transmission,
      csvCategories: [entry.segment],
      isVerified: false,
      dataSource: 'auto',
      enginePerformanceScore: inferEngScore(parsed.powerBhp, parsed.torqueNm, parsed.powertrain),
      transmissionScore:
        entry.carId === 'seltos' && parsed.transmission === 'DCT'
          ? 7.3
          : inferTxScore(parsed.powertrain, parsed.transmission),
      ...(parsed.transmission === 'DCT' &&
      ['nexon', 'curvv', 'altroz', 'sierra'].includes(entry.carId)
        ? { dctClutchType: 'wet' as const }
        : parsed.transmission === 'DCT' &&
            ['seltos', 'venue', 'sonet', 'syros', 'clavis', 'creta', 'verna', 'alcazar'].includes(
              entry.carId
            )
          ? { dctClutchType: 'dry' as const }
          : {}),
      ...(parsed.cylinders ? { cylinders: parsed.cylinders } : {}),
      ...(entry.note ? { reviewerNote: entry.note } : {}),
      rubrics: buildRubrics(tier),
      mustHave: buildMustHave(tier),
      feelGood: buildFeelGood(tier),
    };

    result.push(newVariant);
  }

  return result;
}
