import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CAR_MODELS, CAR_VARIANTS, CARS_BY_ID } from '../data/carsCatalog';
import {
  aggregateByCar,
  BUILT_IN_PRESETS,
  createDefaultWeights,
  scoreAllVariantsWithRegression,
} from '../engine/scoring';
import {
  CoreKey,
  FeelGoodKey,
  MustHaveKey,
  PillarWeights,
  ScoredCarSummary,
  ScoredVariant,
  VfmTrendRegression,
  WeightConfig,
  WeightPreset,
} from '../types/car';

export type AppRoute =
  | { view: 'dashboard' }
  | { view: 'vehicles' }
  | { view: 'car'; carId: string }
  | { view: 'variant'; variantId: string }
  | { view: 'reference' };

interface ScoringContextValue {
  route: AppRoute;
  navigate: (route: AppRoute) => void;
  weights: WeightConfig;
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
  scoredVariants: ScoredVariant[];
  vfmRegression: VfmTrendRegression;
  carSummaries: ScoredCarSummary[];
  scoredVariantsById: Record<string, ScoredVariant>;
  carSummariesById: Record<string, ScoredCarSummary>;
  savePresetModalOpen: boolean;
  setSavePresetModalOpen: (open: boolean) => void;
}

const WEIGHTS_STORAGE_KEY = 'autometric_weights_v4';
const PRESETS_STORAGE_KEY = 'autometric_custom_presets_v4';
const ACTIVE_PRESET_STORAGE_KEY = 'autometric_active_preset_v4';

const ScoringContext = createContext<ScoringContextValue | null>(null);

function parseHashRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === '/' || hash === '/dashboard') return { view: 'dashboard' };
  if (hash === '/vehicles') return { view: 'vehicles' };
  if (hash === '/reference') return { view: 'reference' };
  if (hash.startsWith('/car/')) {
    const carId = decodeURIComponent(hash.slice(5));
    if (carId) return { view: 'car', carId };
  }
  if (hash.startsWith('/variant/')) {
    const variantId = decodeURIComponent(hash.slice(9));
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
    case 'car':
      return `#/car/${encodeURIComponent(route.carId)}`;
    case 'variant':
      return `#/variant/${encodeURIComponent(route.variantId)}`;
  }
}

function loadInitialWeights(): WeightConfig {
  try {
    const raw = localStorage.getItem(WEIGHTS_STORAGE_KEY);
    if (!raw) return createDefaultWeights();
    const parsed = JSON.parse(raw) as Partial<WeightConfig>;
    const defaults = createDefaultWeights();
    return {
      pillars: { ...defaults.pillars, ...(parsed.pillars ?? {}) },
      coreWeights: { ...defaults.coreWeights, ...(parsed.coreWeights ?? {}) },
      mustHaveWeights: { ...defaults.mustHaveWeights, ...(parsed.mustHaveWeights ?? {}) },
      feelGoodWeights: { ...defaults.feelGoodWeights, ...(parsed.feelGoodWeights ?? {}) },
    };
  } catch {
    return createDefaultWeights();
  }
}

function loadCustomPresets(): WeightPreset[] {
  try {
    const raw = localStorage.getItem(PRESETS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const ScoringProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute());
  const [weights, setWeights] = useState<WeightConfig>(() => loadInitialWeights());
  const [customPresets, setCustomPresets] = useState<WeightPreset[]>(() => loadCustomPresets());
  const [activePresetId, setActivePresetId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(ACTIVE_PRESET_STORAGE_KEY) ?? 'default-70-20-10';
    } catch {
      return 'default-70-20-10';
    }
  });
  const [autoBalance, setAutoBalance] = useState<boolean>(true);
  const [savePresetModalOpen, setSavePresetModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(WEIGHTS_STORAGE_KEY, JSON.stringify(weights));
    } catch {
      // ignore quota errors
    }
  }, [weights]);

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
    },
    [weights]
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

  const { scoredVariants, regression: vfmRegression } = useMemo(
    () => scoreAllVariantsWithRegression(CAR_VARIANTS, CARS_BY_ID, weights),
    [weights]
  );

  const carSummaries = useMemo(
    () => aggregateByCar(CAR_MODELS, scoredVariants),
    [scoredVariants]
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
    scoredVariants,
    vfmRegression,
    carSummaries,
    scoredVariantsById,
    carSummariesById,
    savePresetModalOpen,
    setSavePresetModalOpen,
  };

  return <ScoringContext.Provider value={value}>{children}</ScoringContext.Provider>;
};

export function useScoring(): ScoringContextValue {
  const ctx = useContext(ScoringContext);
  if (!ctx) throw new Error('useScoring must be used inside ScoringProvider');
  return ctx;
}
