/// <reference types="node" />
import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import net from 'node:net';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_HOSTNAMES = new Set(['carwale.com', 'www.carwale.com']);
const MAX_HTML_BYTES = 6 * 1024 * 1024; // 6 MB cap (CarWale trim pages run 1.5–3 MB)
const FETCH_TIMEOUT_MS = 12000;

type Segment =
  | 'Hatchback'
  | 'Micro SUV'
  | 'Sub-Compact SUV'
  | 'Mid-Compact SUV'
  | 'Sedan'
  | '7-Seater'
  | 'EV';

type Powertrain = 'NA Petrol' | 'Turbo Petrol' | 'Diesel' | 'Strong Hybrid' | 'CNG' | 'EV';
type Transmission = 'MT' | 'AMT' | 'iMT' | 'CVT' | 'e-CVT' | 'DCT' | 'TC' | 'EV';

interface CarwaleSpecItem {
  itemName?: string;
  value?: string | number | null;
  unitType?: string;
  renderedTemplates?: Record<string, string>;
}

interface CarwaleSubCategory {
  items?: CarwaleSpecItem[];
  subCategories?: CarwaleSubCategory[];
}

interface CarwaleCategory {
  title?: string;
  name?: string;
  subCategories?: CarwaleSubCategory[];
}

interface CarwalePriceOverview {
  price?: number;
  exShowRoomPrice?: number;
  formattedPrice?: string;
}

interface CarwaleVersion {
  versionId?: number;
  versionName?: string;
  displayName?: string;
  versionMaskingName?: string;
  trimName?: string;
  FuelType?: string;
  Transmission?: string;
  isElectricVehicle?: boolean;
  priceOverview?: CarwalePriceOverview;
  specsSummary?: CarwaleSpecItem[];
}

interface CarwaleState {
  trimPage?: {
    trimDetail?: {
      makeName?: string;
      modelName?: string;
      trimName?: string;
    };
    versionDetail?: CarwaleVersion;
    versions?: CarwaleVersion[];
    modelPriceOverview?: CarwalePriceOverview;
    specsFeaturesMaster?: CarwaleCategory[];
  };
  location?: {
    cityName?: string;
  };
}

function isPrivateOrLoopbackIp(hostname: string): boolean {
  const version = net.isIP(hostname);
  if (version === 4) {
    const parts = hostname.split('.').map(Number);
    if (parts[0] === 10 || parts[0] === 127 || parts[0] === 0) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
    return false;
  }
  if (version === 6) {
    const lower = hostname.toLowerCase();
    return (
      lower === '::1' ||
      lower.startsWith('fc') ||
      lower.startsWith('fd') ||
      lower.startsWith('fe80') ||
      lower === '::'
    );
  }
  return false;
}

function validateCarwaleUrl(rawUrl: unknown): { ok: true; url: URL } | { ok: false; error: string } {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
    return { ok: false, error: 'Please paste a valid CarWale variant URL.' };
  }
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return { ok: false, error: 'The URL format is invalid. Include https://www.carwale.com/...' };
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { ok: false, error: 'Only HTTP and HTTPS CarWale links are allowed.' };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, error: 'URLs with embedded credentials are not allowed.' };
  }
  if (parsed.port && parsed.port !== '80' && parsed.port !== '443') {
    return { ok: false, error: 'Non-standard URL ports are not allowed.' };
  }
  const host = parsed.hostname.toLowerCase();
  if (isPrivateOrLoopbackIp(host) || !ALLOWED_HOSTNAMES.has(host)) {
    return {
      ok: false,
      error: 'Only carwale.com or www.carwale.com variant links are supported.',
    };
  }
  return { ok: true, url: parsed };
}

function parseVersionIdFromUrl(url: URL, overrideVid?: unknown): number | null {
  if (typeof overrideVid === 'number' && Number.isInteger(overrideVid) && overrideVid > 0) {
    return overrideVid;
  }
  if (typeof overrideVid === 'string' && /^\d+$/.test(overrideVid.trim())) {
    return Number(overrideVid.trim());
  }
  const hashMatch = url.hash.match(/vid=(\d+)/i) || url.hash.match(/versionId=(\d+)/i);
  if (hashMatch) return Number(hashMatch[1]);
  const queryVid = url.searchParams.get('vid') || url.searchParams.get('versionId');
  if (queryVid && /^\d+$/.test(queryVid)) return Number(queryVid);
  return null;
}

async function fetchCarwaleRawHtml(
  initialUrl: URL
): Promise<{ ok: true; html: string; finalUrl: string } | { ok: false; error: string }> {
  // Strip hash fragment before HTTP fetch
  const fetchTarget = new URL(initialUrl.toString());
  fetchTarget.hash = '';
  let currentUrl = fetchTarget;

  for (let hop = 0; hop < 4; hop += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
      const response = await fetch(currentUrl.toString(), {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-IN,en;q=0.9',
        },
      });

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get('location');
        if (!location) {
          return { ok: false, error: 'Empty redirect returned by CarWale.' };
        }
        const resolved = new URL(location, currentUrl);
        const check = validateCarwaleUrl(resolved.toString());
        if (!check.ok) {
          return { ok: false, error: 'Redirect left the carwale.com domain.' };
        }
        currentUrl = check.url;
        currentUrl.hash = '';
        continue;
      }

      if (!response.ok) {
        return {
          ok: false,
          error: `CarWale returned HTTP ${response.status}. Verify the variant URL opens in your browser.`,
        };
      }

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('text/html') && !contentType.includes('text/plain')) {
        return { ok: false, error: 'CarWale returned an unexpected response type.' };
      }

      const reader = response.body?.getReader();
      if (!reader) {
        return { ok: false, error: 'Empty page body returned by CarWale.' };
      }

      const chunks: Uint8Array[] = [];
      let received = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          received += value.byteLength;
          if (received > MAX_HTML_BYTES) {
            return {
              ok: false,
              error: 'CarWale page exceeded the maximum supported size (6 MB).',
            };
          }
          chunks.push(value);
        }
      }

      const decoder = new TextDecoder('utf-8', { fatal: false });
      const html = decoder.decode(Buffer.concat(chunks.map((c) => Buffer.from(c))));
      return { ok: true, html, finalUrl: currentUrl.toString() };
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Network error';
      return { ok: false, error: `Could not reach CarWale: ${msg}` };
    } finally {
      clearTimeout(timer);
    }
  }
  return { ok: false, error: 'Too many redirects from CarWale.' };
}

function extractEmbeddedState(html: string): CarwaleState | null {
  let bestJson = '';
  const scriptRegex = /<script[^>]*>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;
  while ((match = scriptRegex.exec(html)) !== null) {
    const body = match[1].trim();
    if (body.length > bestJson.length && body.startsWith('{') && body.includes('"trimPage"')) {
      bestJson = body;
    }
  }
  if (!bestJson) return null;
  try {
    return JSON.parse(bestJson) as CarwaleState;
  } catch {
    return null;
  }
}

function extractLdJsonCar(html: string): {
  brand?: string;
  model?: string;
  bodyType?: string;
  description?: string;
} {
  const scriptRegex = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;
  while ((match = scriptRegex.exec(html)) !== null) {
    try {
      const parsed = JSON.parse(match[1].trim()) as Record<string, unknown>;
      const nodes: Array<Record<string, unknown>> = Array.isArray(parsed['@graph'])
        ? (parsed['@graph'] as Array<Record<string, unknown>>)
        : [parsed];
      const carNode = nodes.find((n) => n && n['@type'] === 'Car');
      if (carNode) {
        return {
          brand: typeof carNode.brand === 'string' ? carNode.brand : undefined,
          model: typeof carNode.model === 'string' ? carNode.model : undefined,
          bodyType: typeof carNode.bodyType === 'string' ? carNode.bodyType : undefined,
          description: typeof carNode.description === 'string' ? carNode.description : undefined,
        };
      }
    } catch {
      // Ignore malformed JSON-LD blocks
    }
  }
  return {};
}

function parseFirstNumber(raw: string | undefined): number | null {
  if (!raw) return null;
  const m = raw.replace(/,/g, '').match(/(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : null;
}

function isTruthySpec(raw: string | undefined): boolean {
  if (!raw) return false;
  const lower = raw.trim().toLowerCase();
  if (!lower || lower === 'no' || lower === 'none' || lower === 'na' || lower === 'n/a' || lower === '-' || lower === 'false') {
    return false;
  }
  return true;
}

function inferWheelSizeInches(frontTyre: string, rearTyre: string): 15 | 16 | 17 | 18 {
  const text = `${frontTyre} ${rearTyre}`;
  const m = text.match(/R\s*(\d{2})/i);
  const rim = m ? Number(m[1]) : 16;
  if (rim >= 18) return 18;
  if (rim === 17) return 17;
  if (rim === 16) return 16;
  return 15;
}

function clampScore(v: number): number {
  return Math.round(Math.max(1, Math.min(10, v)) * 10) / 10;
}

function mapCarwaleStateToDraftData(
  state: CarwaleState,
  ldCar: ReturnType<typeof extractLdJsonCar>,
  requestedVid: number | null,
  cityHint: string
) {
  const tp = state.trimPage;
  if (!tp) return null;

  const versions = Array.isArray(tp.versions) ? tp.versions : [];
  const defaultVersion = tp.versionDetail ?? versions[0];
  let selectedVersion = defaultVersion;
  const warnings: string[] = [];

  if (requestedVid !== null && versions.length > 0) {
    const exact = versions.find((v) => v.versionId === requestedVid);
    if (exact) {
      selectedVersion = exact;
    } else {
      warnings.push(
        `Version ID ${requestedVid} was not found on this trim page; loaded ${defaultVersion?.versionName || 'the default variant'} instead.`
      );
    }
  }

  if (!selectedVersion) return null;

  // Build normalized spec lookup recursively from trim-level specsFeaturesMaster
  // (CarWale places some items such as Electronic Parking Brake only at depth >= 2)
  const specs: Record<string, string> = {};
  const specTemplates: Record<string, string> = {};
  const addSpec = (item: CarwaleSpecItem) => {
    if (!item.itemName) return;
    const key = item.itemName.trim().toLowerCase();
    if (item.value !== undefined && item.value !== null) {
      const val = String(item.value).trim();
      if (val && (!specs[key] || !isTruthySpec(specs[key]))) {
        specs[key] = val;
      }
    }
    if (item.renderedTemplates && typeof item.renderedTemplates === 'object') {
      const joined = Object.values(item.renderedTemplates)
        .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
        .join(' | ');
      if (joined && !specTemplates[key]) {
        specTemplates[key] = joined;
      }
    }
  };

  const walkSubCategories = (subCategories: CarwaleSubCategory[] | undefined) => {
    if (!Array.isArray(subCategories)) return;
    for (const sub of subCategories) {
      if (Array.isArray(sub.items)) {
        for (const item of sub.items) {
          addSpec(item);
        }
      }
      if (Array.isArray(sub.subCategories) && sub.subCategories.length > 0) {
        walkSubCategories(sub.subCategories);
      }
    }
  };

  for (const cat of tp.specsFeaturesMaster ?? []) {
    walkSubCategories(cat.subCategories);
  }

  // Override with selectedVersion.specsSummary so engine/transmission/boot/GC match the exact #vid
  const versionSummaryMap: Record<string, string> = {};
  for (const item of selectedVersion.specsSummary ?? []) {
    if (item.itemName && item.value !== undefined && item.value !== null) {
      const k = item.itemName.trim().toLowerCase();
      const v = String(item.value).trim();
      if (v) versionSummaryMap[k] = v;
    }
  }

  const get = (...keys: string[]): string => {
    for (const k of keys) {
      const lk = k.toLowerCase();
      if (versionSummaryMap[lk]) return versionSummaryMap[lk];
      if (specs[lk]) return specs[lk];
    }
    return '';
  };

  const getTrimSpec = (...keys: string[]): string => {
    for (const k of keys) {
      const lk = k.toLowerCase();
      if (specs[lk]) return specs[lk];
      if (versionSummaryMap[lk]) return versionSummaryMap[lk];
    }
    return '';
  };

  const isNonDefaultVersion =
    defaultVersion?.versionId !== undefined &&
    selectedVersion.versionId !== undefined &&
    defaultVersion.versionId !== selectedVersion.versionId;
  if (isNonDefaultVersion) {
    warnings.push(
      `Trim-level feature flags come from ${defaultVersion.versionName || 'the base trim page'}, while price, engine, and gearbox match your selected variant (#${selectedVersion.versionId}).`
    );
  }

  const brand = (tp.trimDetail?.makeName || ldCar.brand || '').trim();
  const modelName = (tp.trimDetail?.modelName || ldCar.model || '').trim();
  const variantName = (selectedVersion.versionName || tp.trimDetail?.trimName || '').trim();

  // Price in INR Lakhs
  let onRoadPriceLakhs = 0;
  const priceObj = selectedVersion.priceOverview ?? tp.modelPriceOverview;
  if (priceObj?.price && priceObj.price > 0) {
    onRoadPriceLakhs = Math.round((priceObj.price / 100000) * 100) / 100;
  } else if (priceObj?.exShowRoomPrice && priceObj.exShowRoomPrice > 0) {
    onRoadPriceLakhs = Math.round(((priceObj.exShowRoomPrice * 1.18) / 100000) * 100) / 100;
    warnings.push('On-road price was unavailable; estimated at ~18% above ex-showroom price.');
  } else {
    warnings.push('Could not find pricing on this CarWale page — enter on-road price manually.');
  }

  if (cityHint && cityHint.toLowerCase() !== 'mumbai / delhi average') {
    warnings.push(
      `CarWale's page returns its default national/Mumbai on-road price. Adjust price below if ${cityHint} RTO differs.`
    );
  }

  // Powertrain detection
  const fuelRaw = get('fuel type') || selectedVersion.FuelType || '';
  const engineTypeRaw = get('engine type') || '';
  const turboRaw = getTrimSpec('turbocharger/ supercharger', 'turbocharger');
  const combinedEngineText = `${fuelRaw} ${engineTypeRaw} ${variantName}`.toLowerCase();

  let powertrain: Powertrain = 'NA Petrol';
  if (selectedVersion.isElectricVehicle || (/\belectric\b/i.test(fuelRaw) && !/hybrid/i.test(fuelRaw))) {
    powertrain = 'EV';
  } else if (/hybrid/i.test(fuelRaw) || /strong hybrid|e-tech|self-charging/i.test(engineTypeRaw)) {
    powertrain = 'Strong Hybrid';
  } else if (/cng/i.test(fuelRaw)) {
    powertrain = 'CNG';
  } else if (/diesel/i.test(fuelRaw)) {
    powertrain = 'Diesel';
  } else if (/turbo/i.test(combinedEngineText) || /tgdi|t-gdi|tsi|boosterjet|tjet/i.test(combinedEngineText) || isTruthySpec(turboRaw)) {
    powertrain = 'Turbo Petrol';
  }

  // Transmission detection
  const transRaw = get('transmission type', 'transmission') || selectedVersion.Transmission || '';
  const powerTransferRaw = getTrimSpec('power transfer type');
  const transText = `${transRaw} ${powerTransferRaw} ${variantName}`.toLowerCase();

  let transmission: Transmission = 'MT';
  if (powertrain === 'EV') {
    transmission = 'EV';
  } else if (/e-?cvt|series-hybrid|strong hybrid.*auto|e-tech/i.test(transText) || (powertrain === 'Strong Hybrid' && /auto|cvt/i.test(transText))) {
    transmission = 'e-CVT';
  } else if (/\bdct\b|\bdsg\b|\bdca\b|dual clutch/i.test(transText)) {
    transmission = 'DCT';
  } else if (/\bcvt\b|\bivt\b/i.test(transText)) {
    transmission = 'CVT';
  } else if (/\bamt\b|\bags\b|easy-?r|ez-?shift|automated manual/i.test(transText)) {
    transmission = 'AMT';
  } else if (/\bimt\b|clutchless/i.test(transText)) {
    transmission = 'iMT';
  } else if (/\btc\b|torque converter|automatic|\bat\b/i.test(transText)) {
    transmission = 'TC';
  }

  const dctClutchType: 'wet' | 'dry' | 'unknown' =
    transmission === 'DCT'
      ? /wet/i.test(transText)
        ? 'wet'
        : /dry/i.test(transText)
          ? 'dry'
          : 'unknown'
      : 'unknown';
  if (transmission === 'DCT' && dctClutchType === 'unknown') {
    warnings.push('CarWale did not specify wet vs dry DCT clutch — confirm in the form below.');
  }

  // Power, Torque, Cylinders, Battery
  const powerBhp =
    parseFirstNumber(get('max engine power', 'max power (bhp@rpm)')) ?? 0;
  const torqueNm =
    parseFirstNumber(get('max engine torque', 'max torque (nm@rpm)')) ?? 0;
  const engineDesc = getTrimSpec('engine');
  const cylMatch = engineDesc.match(/(\d)\s*cylinders?/i);
  const cylinders = cylMatch ? (Number(cylMatch[1]) === 3 ? 3 : 4) : powertrain === 'EV' ? 4 : undefined;
  const batteryText = getTrimSpec('battery', 'battery capacity');
  const kwhMatch = batteryText.replace(/,/g, '').match(/(\d+(?:\.\d+)?)\s*kwh/i);
  const batteryKwh =
    powertrain === 'EV' || powertrain === 'Strong Hybrid'
      ? kwhMatch
        ? Number(kwhMatch[1])
        : parseFirstNumber(getTrimSpec('battery capacity')) ?? undefined
      : undefined;

  if (!powerBhp) warnings.push('Max power (bhp) was missing on CarWale — please verify.');
  if (!torqueNm) warnings.push('Max torque (Nm) was missing on CarWale — please verify.');

  // Dimensions, Ground Clearance, Boot Space, Seating
  const lwhRaw = getTrimSpec('length *width *height', 'length*width*height');
  const lwhNums = lwhRaw.match(/(\d{3,4})\s*mm?\s*\*\s*(\d{3,4})\s*mm?\s*\*\s*(\d{3,4})/i);
  const lengthMm = lwhNums ? Number(lwhNums[1]) : parseFirstNumber(get('length')) ?? undefined;
  const widthMm = lwhNums ? Number(lwhNums[2]) : parseFirstNumber(get('width')) ?? undefined;
  const heightMm = lwhNums ? Number(lwhNums[3]) : parseFirstNumber(get('height')) ?? undefined;
  const wheelbaseMm = parseFirstNumber(getTrimSpec('wheelbase')) ?? undefined;

  const gcRaw = get('ground clearance (unladen)', 'ground clearance');
  const groundClearanceMm = parseFirstNumber(gcRaw) ?? 180;
  if (!parseFirstNumber(gcRaw)) {
    warnings.push('Ground clearance was not listed on CarWale — defaulted to 180 mm.');
  }

  const bootRaw = get('bootspace', 'boot space');
  const bootSpaceL = parseFirstNumber(bootRaw) ?? 400;
  if (!parseFirstNumber(bootRaw)) {
    warnings.push('Boot space was not listed on CarWale — defaulted to 400 L.');
  }

  const seatingRaw = get('seating capacity');
  const seatingNum = parseFirstNumber(seatingRaw) ?? 5;
  const seatingCapacity = seatingNum >= 6 ? 7 : 5;

  const ncapRaw = getTrimSpec('ncap rating (best - 5 star)', 'ncap rating', 'safety rating');
  const ncapRating = ncapRaw || 'Not Listed';
  if (!ncapRaw) {
    warnings.push('NCAP crash rating was not listed on this CarWale page.');
  }

  const bodyStyle = ldCar.bodyType || 'SUV';
  let primarySegment: Segment = 'Mid-Compact SUV';
  if (powertrain === 'EV') {
    primarySegment = 'EV';
  } else if (seatingCapacity === 7) {
    primarySegment = '7-Seater';
  } else if (/sedan/i.test(bodyStyle)) {
    primarySegment = 'Sedan';
  } else if (/hatch/i.test(bodyStyle)) {
    primarySegment = 'Hatchback';
  } else if (lengthMm && lengthMm < 3850) {
    primarySegment = 'Micro SUV';
  } else if (lengthMm && lengthMm < 4050) {
    primarySegment = 'Sub-Compact SUV';
  }

  // Infotainment Rubric
  const screenText = getTrimSpec('infotainment screen');
  const screenSize = parseFirstNumber(screenText) ?? 0;
  const screenTier =
    !isTruthySpec(screenText) && screenSize === 0
      ? 'none'
      : screenSize >= 11.5
        ? '12_smooth'
        : screenSize >= 9.5
          ? '10_smooth'
          : screenSize >= 7.5
            ? '8_9_smooth'
            : 'under_8_basic';

  const connText = getTrimSpec('smart connectivity').toLowerCase();
  const connectivity = /wireless/i.test(connText)
    ? 'wireless'
    : /android auto|carplay/i.test(connText)
      ? 'wired'
      : 'bluetooth';

  const clusterText = getTrimSpec('instrument cluster screen', 'speedometer');
  const clusterSize = parseFirstNumber(clusterText) ?? 0;
  const navCluster = isTruthySpec(getTrimSpec('navigation on instrument cluster'));
  const cluster =
    clusterSize >= 9.5 || (clusterSize >= 8 && navCluster)
      ? '10_nav'
      : /digital|tft/i.test(clusterText)
        ? '7_digital'
        : /semi/i.test(clusterText)
          ? 'semi_digital'
          : 'analogue';

  const audioText = getTrimSpec('audio system');
  const speakerCount = parseFirstNumber(audioText) ?? 0;
  const isBrandedAudio = /bose|harman|jbl|arkamys|infinity|sony|alpine|meridian|krell|bang|fender|be/i.test(audioText);
  const hasSubwoofer = /sub/i.test(audioText);
  const audio =
    isBrandedAudio && (speakerCount >= 8 || hasSubwoofer)
      ? 'branded_8_sub'
      : isBrandedAudio
        ? 'branded_6_8'
        : speakerCount >= 6
          ? 'standard_6'
          : 'standard_4';

  // Wheels Rubric
  const wheelsText = getTrimSpec('wheels');
  const frontTyre = getTrimSpec('front tyres');
  const rearTyre = getTrimSpec('rear tyres');
  const spareText = getTrimSpec('spare wheel & tyre', 'spare wheel');
  const sizeInches = inferWheelSizeInches(frontTyre, rearTyre);
  const rimType = /alloy/i.test(wheelsText)
    ? 'alloy'
    : /styled/i.test(wheelsText)
      ? 'styled_steel'
      : 'standard_steel';
  const spareType = !isTruthySpec(spareText)
    ? 'none_kit'
    : /space\s*saver|temporary|smaller/i.test(spareText)
      ? 'space_saver'
      : 'full_size';

  // Lighting Rubric
  const headlightText = getTrimSpec('headlights', 'headlamps');
  const drlText = getTrimSpec('daytime running lights (drl)', 'drls');
  const tailText = getTrimSpec('taillights');
  const connectedLed = isTruthySpec(getTrimSpec('connected led'));
  const headlamps = /bi-?led|dual.*led|quad.*led|matrix|tri-?led/i.test(headlightText)
    ? 'bi_led_quad'
    : /led/i.test(headlightText)
      ? 'single_led'
      : /projector/i.test(headlightText)
        ? 'halogen_proj'
        : 'halogen_ref';
  const drls = /led/i.test(drlText) ? 'led' : 'none';
  const taillights =
    connectedLed || /connected/i.test(tailText)
      ? 'connected_led'
      : /led/i.test(tailText)
        ? 'led'
        : 'halogen';

  // ADAS Rubric
  const adasText = getTrimSpec('adas');
  const fcwText = getTrimSpec('forward collision warning');
  const aebText = getTrimSpec('automatic emergency braking');
  const adasTier = /level\s*2/i.test(adasText)
    ? /radar|stop\s*(&|and)?\s*go/i.test(adasText)
      ? 'l2_radar_stop_go'
      : 'l2_cam_or_no_stopgo'
    : /level\s*1/i.test(adasText) || isTruthySpec(fcwText) || isTruthySpec(aebText)
      ? 'l1_basic'
      : 'none';

  // Electric Tailgate Rubric
  const bootOpener = getTrimSpec('boot opener', 'tailgate');
  const tailgateTier = /gesture|hands-?free/i.test(bootOpener)
    ? 'powered_gesture'
    : /powered|motorized/i.test(bootOpener) && !/release/i.test(bootOpener)
      ? 'powered_button'
      : 'manual';

  // Must Have map
  const acText = getTrimSpec('air conditioner');
  const parkingAssist = getTrimSpec('parking assist');
  const epbKeys = ['electronic parking brake (epb)', 'electronic parking brake'];
  const epbText = getTrimSpec(...epbKeys);
  const epbTemplate = epbKeys.map((k) => specTemplates[k] || '').filter(Boolean).join(' ');
  const parkingBrakeFallback = getTrimSpec('parking brake');
  const autoHoldText = getTrimSpec('auto hold');
  const orvmAdj = getTrimSpec('adjustable orvms', 'orvms');
  const driverArmrest = isTruthySpec(getTrimSpec('driver armrest', 'front armrest'));
  const rearArmrest = isTruthySpec(getTrimSpec('rear armrest'));
  const brakesText = getTrimSpec('brakes');
  const fogText = getTrimSpec('fog lights', 'front fog lamps');
  const rearFog = isTruthySpec(getTrimSpec('rear fog lamp', 'rear fog lights'));

  const hasEpb = isTruthySpec(epbText) || /electronic|electric/i.test(parkingBrakeFallback);
  const hasAutoHold =
    hasEpb &&
    (/auto\s*hold/i.test(epbText) ||
      /auto\s*hold/i.test(epbTemplate) ||
      /auto\s*hold/i.test(parkingBrakeFallback) ||
      isTruthySpec(autoHoldText));

  const mustHave = {
    rearAc: /rear|second row|2nd row/i.test(acText) || isTruthySpec(getTrimSpec('rear ac vents')),
    pushStartKeyless: isTruthySpec(getTrimSpec('keyless start/ button start', 'push button start')),
    camera360: /360/i.test(parkingAssist)
      ? '360'
      : /guidance/i.test(parkingAssist)
        ? 'reverse_guidance'
        : /camera/i.test(parkingAssist)
          ? 'reverse_only'
          : 'none',
    epbAutoHold: hasAutoHold ? 'epb_autohold' : hasEpb ? 'epb_only' : 'none',
    cruiseControl: isTruthySpec(getTrimSpec('cruise control')),
    autoAc: /automatic|climate control/i.test(acText),
    autoFoldingOrvm: /auto\s*fold/i.test(orvmAdj)
      ? 'auto'
      : /electric/i.test(orvmAdj)
        ? 'electric'
        : 'none',
    armrest: driverArmrest && rearArmrest ? 'front_rear' : driverArmrest ? 'front_only' : 'none',
    adjRearHeadrests: /rear|second row/i.test(getTrimSpec('headrests', 'second row seat adjustment')),
    autoHeadlamps: isTruthySpec(getTrimSpec('automatic headlamps')),
    splitRearSeats: /60\s*:\s*40|50\s*:\s*50|split/i.test(getTrimSpec('split rear seat')),
    allWheelDisc: /front\s*(&|and)\s*rear/i.test(brakesText) && /disc/i.test(brakesText),
    driverSeatHeight: /height/i.test(getTrimSpec('driver seat adjustment')),
    hillAssist: isTruthySpec(getTrimSpec('hill hold control', 'hill start assist')),
    telescopicSteering: /telescopic/i.test(getTrimSpec('steering adjustment')),
    rearWiperWasher: isTruthySpec(getTrimSpec('rear wiper')),
    rearDefogger: isTruthySpec(getTrimSpec('rear defogger')),
    fogLights:
      isTruthySpec(fogText) && rearFog
        ? 'front_rear'
        : isTruthySpec(fogText)
          ? 'front_only'
          : 'none',
    fogLightsType: /halogen/i.test(fogText)
      ? 'halogen'
      : /led/i.test(fogText)
        ? 'led'
        : undefined,
    blindSpotMonitor: isTruthySpec(getTrimSpec('blind spot detection', 'blind spot monitor')),
    tpms: isTruthySpec(getTrimSpec('tyre pressure monitoring system', 'tpms')),
  };

  // Feel Good map
  const sunroofText = getTrimSpec('sunroof');
  const irvmText = getTrimSpec('inside rear view mirror (irvm)');
  const wirelessText = getTrimSpec('wireless charger');
  const portsText = getTrimSpec('charging ports');
  const driverSeatAdj = getTrimSpec('driver seat adjustment');
  const powerWindowsText = getTrimSpec('power windows');
  const ambientText = getTrimSpec('ambient interior lighting', 'ambient lighting', 'ambient light', 'ambient sounds');
  const paddleText = getTrimSpec('paddle shifters', 'paddle shifter');
  const driveModesText = getTrimSpec('drive modes', 'driving modes');
  const terrainText = getTrimSpec('terrain modes');

  const feelGood = {
    panoramicSunroof: /panoramic/i.test(sunroofText)
      ? 'panoramic'
      : isTruthySpec(sunroofText)
        ? 'standard'
        : 'none',
    paddleShifter: isTruthySpec(paddleText) ? 'both' : 'none',
    rearMiddleHeadrest:
      /head\s*rest/i.test(getTrimSpec('second row middle seat safety')) ||
      /3|three|middle/i.test(getTrimSpec('second row seat adjustment', 'headrests')),
    autoDimmingIrvm: /auto/i.test(irvmText),
    rainSensingWiper: isTruthySpec(getTrimSpec('rain-sensing wipers', 'rain sensing wipers')),
    dashcam: isTruthySpec(getTrimSpec('dashcam', 'dash cam')),
    typeCWirelessCharger:
      isTruthySpec(wirelessText) && /type-?c/i.test(portsText)
        ? 'both'
        : isTruthySpec(wirelessText) || /type-?c/i.test(portsText)
          ? 'partial'
          : 'none',
    corneringLights: isTruthySpec(getTrimSpec('cornering headlights', 'cornering fog')),
    driveModes: isTruthySpec(driveModesText),
    windowSunblinds: isTruthySpec(getTrimSpec('window sunshade', 'rear sunblind', 'sunblind')),
    ventilatedSeats: isTruthySpec(getTrimSpec('ventilated seats')),
    rearSeatRecline: /reclin/i.test(getTrimSpec('second row seat adjustment')),
    electricSeatMemory:
      /electric/i.test(driverSeatAdj) && /memory/i.test(driverSeatAdj)
        ? 'memory'
        : /electric/i.test(driverSeatAdj)
          ? 'electric_only'
          : 'none',
    leatherette: /leather/i.test(getTrimSpec('seat upholstery')),
    dualZoneAc: /dual\s*zone|two\s*zone/i.test(acText),
    oneTouchWindows: /all\s*one-?touch|all\s*four/i.test(powerWindowsText)
      ? 'all'
      : /driver/i.test(powerWindowsText) && /one-?touch/i.test(powerWindowsText)
        ? 'driver'
        : 'none',
    extendedThighSupport: /thigh/i.test(getTrimSpec('second row seat adjustment', 'driver seat adjustment')),
    terrainModes: isTruthySpec(terrainText),
    airPurifier: isTruthySpec(getTrimSpec('air purifier')),
    ambientLights: isTruthySpec(ambientText) && !/no ambient/i.test(ambientText),
  };

  // Only provide objective Core hints when CarWale actually listed the underlying spec.
  // Subjective Core fields (legroom, width, headroom, interiorQuality, ride, handling, NVH)
  // are left null so the client inherits them from an existing model or leaves them blank for the user.
  const hasRealGc = parseFirstNumber(gcRaw) !== null;
  const hasRealBoot = parseFirstNumber(bootRaw) !== null;
  const airbagsCount = parseFirstNumber(getTrimSpec('airbags')) ?? 0;
  const esp = isTruthySpec(getTrimSpec('electronic stability program (esp)', 'esc'));
  const safetyEst = ncapRaw
    ? clampScore(
        (/5/.test(ncapRaw) ? 9.0 : /4/.test(ncapRaw) ? 7.8 : /3/.test(ncapRaw) ? 6.5 : 5.5) +
          (adasTier !== 'none' ? 0.5 : 0)
      )
    : airbagsCount >= 6 && esp
      ? clampScore(7.8 + (adasTier !== 'none' ? 0.5 : 0))
      : null;
  const gcEst = hasRealGc
    ? clampScore(
        groundClearanceMm >= 210
          ? 9.2
          : groundClearanceMm >= 200
            ? 8.5
            : groundClearanceMm >= 190
              ? 7.8
              : groundClearanceMm >= 175
                ? 7.0
                : 6.0
      )
    : null;
  const bootEst = hasRealBoot
    ? clampScore(
        bootSpaceL >= 520 ? 9.2 : bootSpaceL >= 450 ? 8.3 : bootSpaceL >= 380 ? 7.5 : bootSpaceL >= 300 ? 6.6 : 5.5
      )
    : null;

  const availableVersions = versions
    .filter((v) => v.versionId && v.versionName)
    .map((v) => ({
      versionId: v.versionId as number,
      versionName: v.versionName as string,
      onRoadPriceLakhs:
        v.priceOverview?.price && v.priceOverview.price > 0
          ? Math.round((v.priceOverview.price / 100000) * 100) / 100
          : 0,
    }));

  const mileageStr = get('mileage (arai)', 'mileage');
  const mileageDisplay = mileageStr
    ? /km/i.test(mileageStr)
      ? mileageStr
      : `${mileageStr} kmpl`
    : '';
  const summaryParts = [
    `${brand} ${modelName} ${variantName}`,
    powerBhp ? `${powerBhp} bhp / ${torqueNm} Nm` : '',
    mileageDisplay ? `Claimed ${mileageDisplay}` : '',
    groundClearanceMm ? `${groundClearanceMm} mm GC` : '',
    bootSpaceL ? `${bootSpaceL} L boot` : '',
  ].filter(Boolean);

  return {
    data: {
      car: {
        name: modelName,
        brand,
        primarySegment,
        bodyStyle,
        groundClearanceMm,
        bootSpaceL,
        seatingCapacity,
        ncapRating,
        summary: summaryParts.join(' · '),
        lengthMm,
        widthMm,
        heightMm,
        wheelbaseMm,
      },
      variant: {
        variantName,
        onRoadPriceLakhs,
        powertrain,
        powerBhp,
        torqueNm,
        batteryKwh,
        transmission,
        cylinders,
        dctClutchType,
      },
      rubrics: {
        infotainment: {
          screenTier,
          laggyPenalty: false,
          connectivity,
          cluster,
          audio,
        },
        wheels: {
          sizeInches,
          rimType,
          spareType,
        },
        lighting: {
          headlamps,
          drls,
          taillights,
        },
        adas: { tier: adasTier },
        electricTailgate: { tier: tailgateTier },
      },
      mustHave,
      feelGood,
      coreEstimate: {
        legroom: null,
        rearSeatWidth: null,
        headroom: null,
        bootspace: bootEst,
        interiorQuality: null,
        rideComfort: null,
        handlingStability: null,
        nvhLevels: null,
        safety: safetyEst,
        groundClearance: gcEst,
      },
      warnings,
      extractionNotes: `Parsed directly from CarWale page data (${Object.keys(specs).length} trim specs + ${Object.keys(versionSummaryMap).length} variant specs). No AI credits used.`,
    },
    availableVersions,
    selectedVersionId: selectedVersion.versionId ?? null,
    warnings,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.post('/api/ingest', async (req: Request, res: Response) => {
    const { url, cityHint, versionId } = (req.body ?? {}) as {
      url?: unknown;
      cityHint?: unknown;
      versionId?: unknown;
    };

    const validated = validateCarwaleUrl(url);
    if (!validated.ok) {
      res.status(400).json({ error: validated.error });
      return;
    }

    const safeCity =
      typeof cityHint === 'string' && cityHint.trim()
        ? cityHint.trim().slice(0, 60)
        : 'Mumbai / Delhi average';

    const requestedVid = parseVersionIdFromUrl(validated.url, versionId);

    const fetched = await fetchCarwaleRawHtml(validated.url);
    if (!fetched.ok) {
      res.status(502).json({
        error: `${fetched.error} You can retry or complete the draft manually below.`,
      });
      return;
    }

    const state = extractEmbeddedState(fetched.html);
    if (!state || !state.trimPage) {
      res.status(422).json({
        error:
          'This CarWale page did not contain trim/variant specification data. Paste a direct trim or variant page link (e.g., https://www.carwale.com/renault-cars/duster/emotion/#vid=23285).',
      });
      return;
    }

    const ldCar = extractLdJsonCar(fetched.html);
    const extracted = mapCarwaleStateToDraftData(state, ldCar, requestedVid, safeCity);
    if (!extracted) {
      res.status(422).json({
        error: 'Could not find a variant inside that CarWale page. Please try a direct variant link or create a manual draft below.',
      });
      return;
    }

    const sourceLink = requestedVid
      ? `${fetched.finalUrl}#vid=${requestedVid}`
      : fetched.finalUrl;

    res.json({
      data: extracted.data,
      citations: [
        {
          title: `${extracted.data.car.brand} ${extracted.data.car.name} ${extracted.data.variant.variantName} — CarWale`,
          url: sourceLink,
        },
      ],
      warnings: extracted.warnings,
      availableVersions: extracted.availableVersions,
      selectedVersionId: extracted.selectedVersionId,
      fetchMethod: 'direct',
      sourceUrl: sourceLink,
      cityHint: safeCity,
    });
  });

  // Mount Vite middleware in dev, static assets in prod
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`AutoMetric server listening on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
