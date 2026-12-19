import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CAR_MODELS, CAR_VARIANTS } from '../data/carsCatalog';
import {
  aggregateByCar,
  BUILT_IN_PRESETS,
  CORE_META,
  createDefaultRubricTiers,
  createDefaultWeights,
  DEFAULT_RUBRIC_TIERS,
  FEEL_GOOD_META,
  MUST_HAVE_META,
  priceToBracket,
  scoreAllVariantsWithRegression,
  validateAdminBackup,
} from '../engine/scoring';
import {
  AdminBackupPayload,
  CarModel,
  CarVariant,
  CoreKey,
  FeelGoodKey,
  IngestDraft,
  MustHaveKey,
  PillarWeights,
  RubricTierConfig,
  ScoredCarSummary,
  ScoredVariant,
  SubCategoryKey,
  VariantOverride,
  VfmTrendRegression,
  WeightConfig,
  WeightPreset,
} from '../types/car';

export type AppRoute =
  | { view: 'dashboard' }
  | { view: 'vehicles' }
  | { view: 'car'; carId: string }
  | { view: 'variant'; variantId: string }
  | { view: 'reference' }
  | { view: 'compare'; ids?: string[] }
  | { view: 'ingest' }
  | { view: 'verify'; variantId?: string }
  | { view: 'admin' };

export interface ToastMessage {
  id: number;
  message: string;
  tone: 'neutral' | 'success' | 'warning' | 'error';
}

interface ScoringContextValue {
  route: AppRoute;
  navigate: (route: AppRoute) => void;
  weights: WeightConfig;
  rubricTiers: RubricTierConfig;
  autoBalance: boolean;
  setAutoBalance: (val: boolean) => void;
  activePresetId: string | null;
  allPresets: WeightPreset[];
  setPillarWeight: (pillar: keyof PillarWeights, value: number) => void;
  setCoreSubWeight: (key: CoreKey, value: number) => void;
  setMustHaveSubWeight: (key: MustHaveKey, value: number) => void;
  setFeelGoodSubWeight: (key: FeelGoodKey, value: number) => void;
  applyPreset: (presetId: string) => void;
  saveCustomPreset: (name: string) => void;
  deleteCustomPreset: (presetId: string) => void;
  resetDefaults: () => void;
  applyAdminConfig: (nextWeights: WeightConfig, nextTiers: RubricTierConfig) => void;
  resetRubricDefaults: () => void;
  exportBackupJson: () => string;
  importBackupJson: (rawJson: string) => { ok: true } | { ok: false; error: string };
  // Catalog & overlays
  allCars: CarModel[];
  allCarsById: Record<string, CarModel>;
  allVariants: CarVariant[];
  ingestedModels: CarModel[];
  ingestedVariants: CarVariant[];
  ingestDrafts: IngestDraft[];
  variantOverrides: Record<string, VariantOverride>;
  // Verification actions
  saveVariantOverride: (
    variantId: string,
    rawOverrides: Partial<Record<SubCategoryKey, number>>,
    status?: 'verified' | 'auto',
    notes?: string
  ) => void;
  verifyVariant: (
    variantId: string,
    rawOverrides?: Partial<Record<SubCategoryKey, number>>,
    notes?: string
  ) => void;
  revertVariantToAuto: (variantId: string) => void;
  clearVariantOverride: (variantId: string) => void;
  // Ingestion actions
  saveIngestDraft: (draft: IngestDraft) => void;
  deleteIngestDraft: (draftId: string) => void;
  publishIngestedVariant: (draft: IngestDraft) => { carId: string; variantId: string };
  deleteIngestedVariant: (variantId: string) => void;
  // Compare actions
  compareIds: string[];
  toggleCompare: (variantId: string) => void;
  setCompareIds: (ids: string[]) => void;
  clearCompare: () => void;
  // Scored outputs
  scoredVariants: ScoredVariant[];
  vfmRegression: VfmTrendRegression;
  carSummaries: ScoredCarSummary[];
  scoredVariantsById: Record<string, ScoredVariant>;
  carSummariesById: Record<string, ScoredCarSummary>;
  // UI modals & toasts
  savePresetModalOpen: boolean;
  setSavePresetModalOpen: (open: boolean) => void;
  toast: ToastMessage | null;
  showToast: (message: string, tone?: ToastMessage['tone']) => void;
  dismissToast: () => void;
}

const WEIGHTS_STORAGE_KEY = 'autometric_weights_v4';
const PRESETS_STORAGE_KEY = 'autometric_custom_presets_v4';
const ACTIVE_PRESET_STORAGE_KEY = 'autometric_active_preset_v4';
const RUBRIC_TIERS_STORAGE_KEY = 'autometric_rubric_tiers_v1';
const INGESTED_MODELS_STORAGE_KEY = 'autometric_ingested_models_v1';
const INGESTED_VARIANTS_STORAGE_KEY = 'autometric_ingested_variants_v1';
const INGEST_DRAFTS_STORAGE_KEY = 'autometric_ingest_drafts_v1';
const VARIANT_OVERRIDES_STORAGE_KEY = 'autometric_variant_overrides_v1';

const ScoringContext = createContext<ScoringContextValue | null>(null);

function parseHashRoute(): AppRoute {
  const rawHash = window.location.hash.replace(/^#/, '');
  if (!rawHash || rawHash === '/' || rawHash === '/dashboard') return { view: 'dashboard' };
  const [pathPart, queryPart] = rawHash.split('?');
  const params = new URLSearchParams(queryPart ?? '');

  if (pathPart === '/vehicles') return { view: 'vehicles' };
  if (pathPart === '/reference') return { view: 'reference' };
  if (pathPart === '/ingest') return { view: 'ingest' };
  if (pathPart === '/admin') return { view: 'admin' };
  if (pathPart === '/verify') {
    const vid = params.get('id') || undefined;
    return { view: 'verify', variantId: vid };
  }
  if (pathPart === '/compare') {
    const idsParam = params.get('ids');
    const ids = idsParam
      ? idsParam
          .split(',')
          .map((s) => decodeURIComponent(s.trim()))
          .filter(Boolean)
          .slice(0, 4)
      : undefined;
    return { view: 'compare', ids };
  }
  if (pathPart.startsWith('/car/')) {
    const carId = decodeURIComponent(pathPart.slice(5));
    if (carId) return { view: 'car', carId };
  }
  if (pathPart.startsWith('/variant/')) {
    const variantId = decodeURIComponent(pathPart.slice(9));
    if (variantId) return { view: 'variant', variantId };
  }
  return { view: 'dashboard' };
}

function routeToHash(route: AppRoute): string {
  switch (route.view) {
    case 'dashboard':
      return '#/dashboard';
    case 'vehicles':
      return '#/vehicles';
    case 'reference':
      return '#/reference';
    case 'ingest':
      return '#/ingest';
    case 'admin':
      return '#/admin';
    case 'verify':
      return route.variantId
        ? `#/verify?id=${encodeURIComponent(route.variantId)}`
        : '#/verify';
    case 'compare':
      return route.ids && route.ids.length > 0
        ? `#/compare?ids=${route.ids.map(encodeURIComponent).join(',')}`
        : '#/compare';
    case 'car':
      return `#/car/${encodeURIComponent(route.carId)}`;
    case 'variant':
      return `#/variant/${encodeURIComponent(route.variantId)}`;
  }
}

function safeJsonParse<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function loadInitialWeights(): WeightConfig {
  const defaults = createDefaultWeights();
  const parsed = safeJsonParse<Partial<WeightConfig> | null>(WEIGHTS_STORAGE_KEY, null);
  if (!parsed) return defaults;
  return {
    pillars: { ...defaults.pillars, ...(parsed.pillars ?? {}) },
    coreWeights: { ...defaults.coreWeights, ...(parsed.coreWeights ?? {}) },
    mustHaveWeights: { ...defaults.mustHaveWeights, ...(parsed.mustHaveWeights ?? {}) },
    feelGoodWeights: { ...defaults.feelGoodWeights, ...(parsed.feelGoodWeights ?? {}) },
  };
}

function loadInitialRubricTiers(): RubricTierConfig {
  const defaults = createDefaultRubricTiers();
  const parsed = safeJsonParse<Partial<RubricTierConfig> | null>(RUBRIC_TIERS_STORAGE_KEY, null);
  if (!parsed) return defaults;
  (Object.keys(DEFAULT_RUBRIC_TIERS) as (keyof RubricTierConfig)[]).forEach((group) => {
    const savedGroup = parsed[group];
    if (!savedGroup || typeof savedGroup !== 'object') return;
    const target = defaults[group] as Record<string, number>;
    Object.keys(target).forEach((k) => {
      const val = (savedGroup as Record<string, unknown>)[k];
      if (typeof val === 'number' && Number.isFinite(val)) {
        target[k] = val;
      }
    });
  });
  return defaults;
}

function loadCustomPresets(): WeightPreset[] {
  const parsed = safeJsonParse<unknown>(PRESETS_STORAGE_KEY, []);
  return Array.isArray(parsed) ? (parsed as WeightPreset[]) : [];
}

function slugifyId(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

export const ScoringProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute());
  const [weights, setWeights] = useState<WeightConfig>(() => loadInitialWeights());
  const [rubricTiers, setRubricTiers] = useState<RubricTierConfig>(() => loadInitialRubricTiers());
  const [customPresets, setCustomPresets] = useState<WeightPreset[]>(() => loadCustomPresets());
  const [activePresetId, setActivePresetId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(ACTIVE_PRESET_STORAGE_KEY) ?? 'default-70-20-10';
    } catch {
      return 'default-70-20-10';
    }
  });
  const [ingestedModels, setIngestedModels] = useState<CarModel[]>(() => {
    const parsed = safeJsonParse<unknown>(INGESTED_MODELS_STORAGE_KEY, []);
    return Array.isArray(parsed) ? (parsed as CarModel[]) : [];
  });
  const [ingestedVariants, setIngestedVariants] = useState<CarVariant[]>(() => {
    const parsed = safeJsonParse<unknown>(INGESTED_VARIANTS_STORAGE_KEY, []);
    return Array.isArray(parsed) ? (parsed as CarVariant[]) : [];
  });
  const [ingestDrafts, setIngestDrafts] = useState<IngestDraft[]>(() => {
    const parsed = safeJsonParse<unknown>(INGEST_DRAFTS_STORAGE_KEY, []);
    return Array.isArray(parsed) ? (parsed as IngestDraft[]) : [];
  });
  const [variantOverrides, setVariantOverrides] = useState<Record<string, VariantOverride>>(() => {
    const parsed = safeJsonParse<unknown>(VARIANT_OVERRIDES_STORAGE_KEY, {});
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, VariantOverride>)
      : {};
  });

  const [compareIds, setCompareIdsState] = useState<string[]>(() => {
    const initial = parseHashRoute();
    if (initial.view === 'compare' && initial.ids && initial.ids.length > 0) {
      return initial.ids;
    }
    return [];
  });

  const [autoBalance, setAutoBalance] = useState<boolean>(true);
  const [savePresetModalOpen, setSavePresetModalOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string, tone: ToastMessage['tone'] = 'neutral') => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3400);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setRoute(parsed);
      if (parsed.view === 'compare' && parsed.ids) {
        setCompareIdsState(parsed.ids);
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const nextHash = routeToHash(nextRoute);
    if (nextRoute.view === 'compare' && nextRoute.ids) {
      setCompareIdsState(nextRoute.ids);
    }
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  // Persist overlays to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(WEIGHTS_STORAGE_KEY, JSON.stringify(weights));
    } catch {
      // ignore quota errors
    }
  }, [weights]);

  useEffect(() => {
    try {
      localStorage.setItem(RUBRIC_TIERS_STORAGE_KEY, JSON.stringify(rubricTiers));
    } catch {
      // ignore quota errors
    }
  }, [rubricTiers]);

  useEffect(() => {
    try {
      localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(customPresets));
    } catch {
      // ignore quota errors
    }
  }, [customPresets]);

  useEffect(() => {
    try {
      if (activePresetId) {
        localStorage.setItem(ACTIVE_PRESET_STORAGE_KEY, activePresetId);
      } else {
        localStorage.removeItem(ACTIVE_PRESET_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [activePresetId]);

  useEffect(() => {
    try {
      localStorage.setItem(INGESTED_MODELS_STORAGE_KEY, JSON.stringify(ingestedModels));
    } catch {
      // ignore
    }
  }, [ingestedModels]);

  useEffect(() => {
    try {
      localStorage.setItem(INGESTED_VARIANTS_STORAGE_KEY, JSON.stringify(ingestedVariants));
    } catch {
      // ignore
    }
  }, [ingestedVariants]);

  useEffect(() => {
    try {
      localStorage.setItem(INGEST_DRAFTS_STORAGE_KEY, JSON.stringify(ingestDrafts));
    } catch {
      // ignore
    }
  }, [ingestDrafts]);

  useEffect(() => {
    try {
      localStorage.setItem(VARIANT_OVERRIDES_STORAGE_KEY, JSON.stringify(variantOverrides));
    } catch {
      // ignore
    }
  }, [variantOverrides]);

  const allPresets = useMemo(() => [...BUILT_IN_PRESETS, ...customPresets], [customPresets]);

  const setPillarWeight = useCallback(
    (pillar: keyof PillarWeights, rawValue: number) => {
      const clamped = Math.max(0, Math.min(100, Math.round(rawValue)));
      setActivePresetId(null);
      setWeights((prev) => {
        if (!autoBalance) {
          return {
            ...prev,
            pillars: { ...prev.pillars, [pillar]: clamped },
          };
        }
        const remaining = 100 - clamped;
        const others = (['core', 'mustHave', 'feelGood'] as (keyof PillarWeights)[]).filter(
          (k) => k !== pillar
        );
        const otherSum = prev.pillars[others[0]] + prev.pillars[others[1]];
        let firstVal = 0;
        let secondVal = 0;
        if (otherSum === 0) {
          firstVal = Math.floor(remaining / 2);
          secondVal = remaining - firstVal;
        } else {
          firstVal = Math.round((prev.pillars[others[0]] / otherSum) * remaining);
          secondVal = remaining - firstVal;
        }
        return {
          ...prev,
          pillars: {
            ...prev.pillars,
            [pillar]: clamped,
            [others[0]]: firstVal,
            [others[1]]: secondVal,
          },
        };
      });
    },
    [autoBalance]
  );

  const setCoreSubWeight = useCallback((key: CoreKey, value: number) => {
    setActivePresetId(null);
    setWeights((prev) => ({
      ...prev,
      coreWeights: { ...prev.coreWeights, [key]: value },
    }));
  }, []);

  const setMustHaveSubWeight = useCallback((key: MustHaveKey, value: number) => {
    setActivePresetId(null);
    setWeights((prev) => ({
      ...prev,
      mustHaveWeights: { ...prev.mustHaveWeights, [key]: value },
    }));
  }, []);

  const setFeelGoodSubWeight = useCallback((key: FeelGoodKey, value: number) => {
    setActivePresetId(null);
    setWeights((prev) => ({
      ...prev,
      feelGoodWeights: { ...prev.feelGoodWeights, [key]: value },
    }));
  }, []);

  const applyPreset = useCallback(
    (presetId: string) => {
      const found = allPresets.find((p) => p.id === presetId);
      if (!found) return;
      setWeights(JSON.parse(JSON.stringify(found.config)) as WeightConfig);
      setActivePresetId(found.id);
    },
    [allPresets]
  );

  const saveCustomPreset = useCallback(
    (name: string) => {
      const trimmed = name.trim();
      if (!trimmed) return;
      const id = `custom-${Date.now()}`;
      const newPreset: WeightPreset = {
        id,
        name: trimmed,
        description: `Custom ${weights.pillars.core}:${weights.pillars.mustHave}:${weights.pillars.feelGood} profile`,
        isBuiltIn: false,
        config: JSON.parse(JSON.stringify(weights)) as WeightConfig,
      };
      setCustomPresets((prev) => [...prev, newPreset]);
      setActivePresetId(id);
      setSavePresetModalOpen(false);
      showToast(`Saved preset "${trimmed}"`, 'success');
    },
    [weights, showToast]
  );

  const deleteCustomPreset = useCallback(
    (presetId: string) => {
      setCustomPresets((prev) => prev.filter((p) => p.id !== presetId));
      if (activePresetId === presetId) {
        setActivePresetId(null);
      }
    },
    [activePresetId]
  );

  const resetDefaults = useCallback(() => {
    setWeights(createDefaultWeights());
    setActivePresetId('default-70-20-10');
  }, []);

  const applyAdminConfig = useCallback(
    (nextWeights: WeightConfig, nextTiers: RubricTierConfig) => {
      setWeights(JSON.parse(JSON.stringify(nextWeights)) as WeightConfig);
      setRubricTiers(JSON.parse(JSON.stringify(nextTiers)) as RubricTierConfig);
      setActivePresetId(null);
      showToast('Scoring weights and rubric tiers updated', 'success');
    },
    [showToast]
  );

  const resetRubricDefaults = useCallback(() => {
    setWeights(createDefaultWeights());
    setRubricTiers(createDefaultRubricTiers());
    setActivePresetId('default-70-20-10');
    showToast('Restored default weights and rubric tiers', 'neutral');
  }, [showToast]);

  const exportBackupJson = useCallback((): string => {
    const payload: AdminBackupPayload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      weights,
      rubricTiers,
      variantOverrides,
      ingestedModels,
      ingestedVariants,
      ingestDrafts,
    };
    return JSON.stringify(payload, null, 2);
  }, [weights, rubricTiers, variantOverrides, ingestedModels, ingestedVariants, ingestDrafts]);

  const importBackupJson = useCallback(
    (rawJson: string): { ok: true } | { ok: false; error: string } => {
      try {
        const parsed = JSON.parse(rawJson);
        const result = validateAdminBackup(parsed);
        if (!result.ok) {
          return { ok: false, error: result.error };
        }
        setWeights(result.payload.weights);
        setRubricTiers(result.payload.rubricTiers);
        setVariantOverrides(result.payload.variantOverrides);
        setIngestedModels(result.payload.ingestedModels);
        setIngestedVariants(result.payload.ingestedVariants);
        setIngestDrafts(result.payload.ingestDrafts);
        setActivePresetId(null);
        showToast('Backup configuration restored', 'success');
        return { ok: true };
      } catch {
        return { ok: false, error: 'Could not parse JSON file.' };
      }
    },
    [showToast]
  );

  // Merge base catalog + locally ingested models/variants
  const allCars = useMemo(() => {
    const map = new Map<string, CarModel>();
    CAR_MODELS.forEach((c) => map.set(c.id, c));
    ingestedModels.forEach((c) => map.set(c.id, c));
    return Array.from(map.values());
  }, [ingestedModels]);

  const allCarsById = useMemo(
    () => Object.fromEntries(allCars.map((c) => [c.id, c])),
    [allCars]
  );

  const allVariants = useMemo(() => {
    const map = new Map<string, CarVariant>();
    CAR_VARIANTS.forEach((v) => map.set(v.id, v));
    ingestedVariants.forEach((v) => map.set(v.id, v));
    return Array.from(map.values());
  }, [ingestedVariants]);

  // Verification actions
  const saveVariantOverride = useCallback(
    (
      variantId: string,
      rawOverrides: Partial<Record<SubCategoryKey, number>>,
      status: 'verified' | 'auto' = 'auto',
      notes?: string
    ) => {
      setVariantOverrides((prev) => ({
        ...prev,
        [variantId]: {
          status,
          rawOverrides: Object.keys(rawOverrides).length > 0 ? { ...rawOverrides } : undefined,
          notes,
          updatedAt: new Date().toISOString(),
        },
      }));
    },
    []
  );

  const verifyVariant = useCallback(
    (
      variantId: string,
      rawOverrides?: Partial<Record<SubCategoryKey, number>>,
      notes?: string
    ) => {
      setVariantOverrides((prev) => {
        const existing = prev[variantId];
        const mergedRaw = rawOverrides ?? existing?.rawOverrides;
        return {
          ...prev,
          [variantId]: {
            status: 'verified',
            rawOverrides: mergedRaw && Object.keys(mergedRaw).length > 0 ? { ...mergedRaw } : undefined,
            notes: notes ?? existing?.notes,
            updatedAt: new Date().toISOString(),
          },
        };
      });
      showToast('Variant approved and marked Verified', 'success');
    },
    [showToast]
  );

  const revertVariantToAuto = useCallback(
    (variantId: string) => {
      setVariantOverrides((prev) => {
        const existing = prev[variantId];
        return {
          ...prev,
          [variantId]: {
            status: 'auto',
            rawOverrides: existing?.rawOverrides,
            notes: existing?.notes,
            updatedAt: new Date().toISOString(),
          },
        };
      });
      showToast('Variant reverted to Auto status', 'neutral');
    },
    [showToast]
  );

  const clearVariantOverride = useCallback(
    (variantId: string) => {
      setVariantOverrides((prev) => {
        const next = { ...prev };
        delete next[variantId];
        return next;
      });
      showToast('Reset variant edits to baseline', 'neutral');
    },
    [showToast]
  );

  // Ingestion actions
  const saveIngestDraft = useCallback(
    (draft: IngestDraft) => {
      const updated: IngestDraft = {
        ...draft,
        updatedAt: new Date().toISOString(),
        status: 'draft',
      };
      setIngestDrafts((prev) => {
        const idx = prev.findIndex((d) => d.id === updated.id);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = updated;
          return next;
        }
        return [updated, ...prev];
      });
      showToast('Saved ingestion draft', 'success');
    },
    [showToast]
  );

  const deleteIngestDraft = useCallback(
    (draftId: string) => {
      setIngestDrafts((prev) => prev.filter((d) => d.id !== draftId));
      showToast('Draft removed', 'neutral');
    },
    [showToast]
  );

  const publishIngestedVariant = useCallback(
    (draft: IngestDraft): { carId: string; variantId: string } => {
      const useExisting = draft.attachMode === 'existing' && draft.existingCarId && allCarsById[draft.existingCarId];
      const carId = useExisting
        ? (draft.existingCarId as string)
        : slugifyId(`${draft.car.brand}-${draft.car.name}`) || `car-${Date.now()}`;

      if (!useExisting) {
        const newCar: CarModel = {
          id: carId,
          name: draft.car.name.trim(),
          brand: draft.car.brand.trim(),
          primarySegment: draft.car.primarySegment,
          segments: draft.car.segments.length > 0 ? draft.car.segments : [draft.car.primarySegment],
          bodyStyle: draft.car.bodyStyle || draft.car.primarySegment,
          groundClearanceMm: Number(draft.car.groundClearanceMm) || 180,
          bootSpaceL: Number(draft.car.bootSpaceL) || 380,
          seatingCapacity: draft.car.seatingCapacity === 7 ? 7 : 5,
          ncapRating: draft.car.ncapRating || 'Not Tested',
          dimensionsMm: draft.car.dimensionsMm,
          hasVerifiedVariants: true,
          coreBase: {
            reliability: draft.rawScores.reliability ?? 7.5,
            legroom: draft.rawScores.legroom ?? 7,
            rearSeatWidth: draft.rawScores.rearSeatWidth ?? 7,
            headroom: draft.rawScores.headroom ?? 7,
            bootspace: draft.rawScores.bootspace ?? 7,
            interiorQuality: draft.rawScores.interiorQuality ?? 7,
            rideComfort: draft.rawScores.rideComfort ?? 7,
            handlingStability: draft.rawScores.handlingStability ?? 7,
            nvhLevels: draft.rawScores.nvhLevels ?? 7,
            safety: draft.rawScores.safety ?? 7,
            groundClearance: draft.rawScores.groundClearance ?? 7,
          },
          summary: draft.car.summary || `${draft.car.brand} ${draft.car.name} added via link ingestion.`,
        };
        setIngestedModels((prev) => {
          const exists = prev.some((c) => c.id === carId);
          return exists ? prev.map((c) => (c.id === carId ? newCar : c)) : [newCar, ...prev];
        });
      }

      const targetCar = useExisting ? allCarsById[carId] : draft.car;
      const variantId =
        draft.variant.id && draft.variant.id.trim()
          ? draft.variant.id.trim()
          : `${carId}-${slugifyId(draft.variant.variantName) || Date.now()}`;

      const newVariant: CarVariant = {
        id: variantId,
        carId,
        variantName: draft.variant.variantName.trim(),
        fullName: `${targetCar.name} ${draft.variant.variantName.trim()}`,
        onRoadPriceLakhs: Math.max(0.1, Number(draft.variant.onRoadPriceLakhs) || 10),
        priceBracket: priceToBracket(Number(draft.variant.onRoadPriceLakhs) || 10),
        powertrain: draft.variant.powertrain,
        powerBhp: Number(draft.variant.powerBhp) || 100,
        torqueNm: Number(draft.variant.torqueNm) || 150,
        batteryKwh: draft.variant.batteryKwh,
        transmission: draft.variant.transmission,
        csvCategories: [],
        isVerified: true,
        dataSource: 'verified',
        enginePerformanceScore: draft.rawScores.enginePerformance ?? 7,
        transmissionScore: draft.rawScores.transmission ?? 7,
        cylinders: draft.variant.cylinders,
        dctClutchType: draft.variant.dctClutchType,
        rubrics: draft.rubrics,
        mustHave: draft.mustHave,
        feelGood: draft.feelGood,
      };

      setIngestedVariants((prev) => {
        const exists = prev.some((v) => v.id === variantId);
        return exists ? prev.map((v) => (v.id === variantId ? newVariant : v)) : [newVariant, ...prev];
      });

      // Persist all reviewed raw scores as the variant's verified override so exact reviewed values apply
      const rawOverrides: Partial<Record<SubCategoryKey, number>> = {};
      [...CORE_META, ...MUST_HAVE_META, ...FEEL_GOOD_META].forEach((m) => {
        const v = draft.rawScores[m.key];
        if (typeof v === 'number' && Number.isFinite(v)) {
          rawOverrides[m.key] = v;
        }
      });

      setVariantOverrides((prev) => ({
        ...prev,
        [variantId]: {
          status: 'verified',
          rawOverrides,
          notes: draft.sourceUrl ? `Source: ${draft.sourceUrl}` : 'Manually added',
          updatedAt: new Date().toISOString(),
        },
      }));

      setIngestDrafts((prev) => prev.filter((d) => d.id !== draft.id));
      showToast(`Published ${targetCar.brand} ${targetCar.name} ${newVariant.variantName}`, 'success');
      return { carId, variantId };
    },
    [allCarsById, showToast]
  );

  const deleteIngestedVariant = useCallback(
    (variantId: string) => {
      setIngestedVariants((prev) => prev.filter((v) => v.id !== variantId));
      setVariantOverrides((prev) => {
        const next = { ...prev };
        delete next[variantId];
        return next;
      });
      setCompareIdsState((prev) => prev.filter((id) => id !== variantId));
      showToast('Removed custom variant from catalog', 'neutral');
    },
    [showToast]
  );

  // Compare queue actions
  const setCompareIds = useCallback((ids: string[]) => {
    const clean = Array.from(new Set(ids.filter(Boolean))).slice(0, 4);
    setCompareIdsState(clean);
    if (window.location.hash.startsWith('#/compare')) {
      const nextHash =
        clean.length > 0 ? `#/compare?ids=${clean.map(encodeURIComponent).join(',')}` : '#/compare';
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
    }
  }, []);

  const toggleCompare = useCallback(
    (variantId: string) => {
      setCompareIdsState((prev) => {
        if (prev.includes(variantId)) {
          const next = prev.filter((id) => id !== variantId);
          if (window.location.hash.startsWith('#/compare')) {
            const nextHash =
              next.length > 0 ? `#/compare?ids=${next.map(encodeURIComponent).join(',')}` : '#/compare';
            window.history.replaceState(null, '', nextHash);
          }
          return next;
        }
        if (prev.length >= 4) {
          showToast('Maximum 4 variants can be compared at once', 'warning');
          return prev;
        }
        const next = [...prev, variantId];
        if (window.location.hash.startsWith('#/compare')) {
          window.history.replaceState(
            null,
            '',
            `#/compare?ids=${next.map(encodeURIComponent).join(',')}`
          );
        }
        return next;
      });
    },
    [showToast]
  );

  const clearCompare = useCallback(() => {
    setCompareIdsState([]);
    if (window.location.hash.startsWith('#/compare')) {
      window.history.replaceState(null, '', '#/compare');
    }
  }, []);

  const { scoredVariants, regression: vfmRegression } = useMemo(
    () =>
      scoreAllVariantsWithRegression(
        allVariants,
        allCarsById,
        weights,
        rubricTiers,
        variantOverrides
      ),
    [allVariants, allCarsById, weights, rubricTiers, variantOverrides]
  );

  const carSummaries = useMemo(
    () => aggregateByCar(allCars, scoredVariants),
    [allCars, scoredVariants]
  );

  const scoredVariantsById = useMemo(
    () => Object.fromEntries(scoredVariants.map((sv) => [sv.variant.id, sv])),
    [scoredVariants]
  );

  const carSummariesById = useMemo(
    () => Object.fromEntries(carSummaries.map((cs) => [cs.car.id, cs])),
    [carSummaries]
  );

  const value: ScoringContextValue = {
    route,
    navigate,
    weights,
    rubricTiers,
    autoBalance,
    setAutoBalance,
    activePresetId,
    allPresets,
    setPillarWeight,
    setCoreSubWeight,
    setMustHaveSubWeight,
    setFeelGoodSubWeight,
    applyPreset,
    saveCustomPreset,
    deleteCustomPreset,
    resetDefaults,
    applyAdminConfig,
    resetRubricDefaults,
    exportBackupJson,
    importBackupJson,
    allCars,
    allCarsById,
    allVariants,
    ingestedModels,
    ingestedVariants,
    ingestDrafts,
    variantOverrides,
    saveVariantOverride,
    verifyVariant,
    revertVariantToAuto,
    clearVariantOverride,
    saveIngestDraft,
    deleteIngestDraft,
    publishIngestedVariant,
    deleteIngestedVariant,
    compareIds,
    toggleCompare,
    setCompareIds,
    clearCompare,
    scoredVariants,
    vfmRegression,
    carSummaries,
    scoredVariantsById,
    carSummariesById,
    savePresetModalOpen,
    setSavePresetModalOpen,
    toast,
    showToast,
    dismissToast,
  };

  return <ScoringContext.Provider value={value}>{children}</ScoringContext.Provider>;
};

export function useScoring(): ScoringContextValue {
  const ctx = useContext(ScoringContext);
  if (!ctx) throw new Error('useScoring must be used inside ScoringProvider');
  return ctx;
}
