import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  HelpCircle,
  Lock,
  RotateCcw,
  Trash2,
  Unlock,
} from 'lucide-react';
import { useScoring } from '../context/ScoringContext';
import { CORE_META, FEEL_GOOD_META, MUST_HAVE_META } from '../engine/scoring';
import { PillarWeights } from '../types/car';

interface WeightSidebarProps {
  highlight?: boolean;
  collapseQuickProfiles?: boolean;
}

interface TooltipState {
  id: string;
  title: string;
  body: string;
  scaleText: string;
  top: number;
  left: number;
  placeAbove: boolean;
}

function sliderFillStyle(value: number, min: number, max: number): React.CSSProperties {
  const span = Math.max(1, max - min);
  const pct = Math.max(0, Math.min(100, ((value - min) / span) * 100));
  return {
    background: `linear-gradient(to right, #0f172a 0%, #0f172a ${pct}%, #e2e8f0 ${pct}%, #e2e8f0 100%)`,
  };
}

function fallbackFeatureNote(label: string, group: string): string {
  return `${group} feature: higher relative weight increases ${label.toLowerCase()} impact on this pillar score.`;
}

export const WeightSidebar: React.FC<WeightSidebarProps> = ({
  highlight = false,
  collapseQuickProfiles = false,
}) => {
  const [quickProfilesOpen, setQuickProfilesOpen] = useState<boolean>(!collapseQuickProfiles);

  useEffect(() => {
    if (collapseQuickProfiles) {
      setQuickProfilesOpen(false);
    }
  }, [collapseQuickProfiles]);
  const {
    weights,
    autoBalance,
    setAutoBalance,
    activePresetId,
    allPresets,
    setPillarWeight,
    setCoreSubWeight,
    setMustHaveSubWeight,
    setFeelGoodSubWeight,
    resetPillarSectionWeights,
    applyPreset,
    deleteCustomPreset,
    resetDefaults,
  } = useScoring();

  const [openSection, setOpenSection] = useState<'core' | 'mustHave' | 'feelGood' | null>('core');
  const [activeTooltip, setActiveTooltip] = useState<TooltipState | null>(null);
  const [pinnedTooltipId, setPinnedTooltipId] = useState<string | null>(null);
  const asideRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!pinnedTooltipId) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('[data-weight-tooltip-trigger]')) {
        setPinnedTooltipId(null);
        setActiveTooltip(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPinnedTooltipId(null);
        setActiveTooltip(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [pinnedTooltipId]);

  const coreSum = useMemo(
    () => CORE_META.reduce((acc, m) => acc + weights.coreWeights[m.key], 0),
    [weights.coreWeights]
  );
  const mustHaveSum = useMemo(
    () => MUST_HAVE_META.reduce((acc, m) => acc + weights.mustHaveWeights[m.key], 0),
    [weights.mustHaveWeights]
  );
  const feelGoodSum = useMemo(
    () => FEEL_GOOD_META.reduce((acc, m) => acc + weights.feelGoodWeights[m.key], 0),
    [weights.feelGoodWeights]
  );

  const pillarTotal = weights.pillars.core + weights.pillars.mustHave + weights.pillars.feelGood;

  const pillarItems: { key: keyof PillarWeights; label: string; hint: string; tip: string }[] = [
    {
      key: 'core',
      label: 'Core Mechanicals',
      hint: 'Normalized 15–90 scale',
      tip: 'Share of the total score coming from reliability, engine, ride, handling, space, efficiency, NVH, safety, clearance, and transmission.',
    },
    {
      key: 'mustHave',
      label: 'Must Have Features',
      hint: 'Daily usability & safety',
      tip: 'Share of the total score coming from practical everyday amenities and useful safety equipment.',
    },
    {
      key: 'feelGood',
      label: 'Feel Good Features',
      hint: 'Comfort & premium tech',
      tip: 'Share of the total score coming from luxury and convenience extras like sunroof, ADAS, and ventilated seats.',
    },
  ];

  const mustHaveGroups = ['Must Have', 'Important', 'Safety Useful'];
  const feelGoodGroups = ['Good to Have', 'Luxe'];

  const openTipFromElement = (
    el: HTMLElement,
    id: string,
    title: string,
    body: string,
    scaleText: string
  ) => {
    const rect = el.getBoundingClientRect();
    const tooltipWidth = 236;
    const vw = window.innerWidth;
    const rawLeft = rect.left + rect.width / 2 - tooltipWidth / 2;
    const left = Math.max(12, Math.min(vw - tooltipWidth - 12, rawLeft));
    const placeAbove = rect.bottom + 115 > window.innerHeight;
    const top = placeAbove ? rect.top - 8 : rect.bottom + 8;
    setActiveTooltip({ id, title, body, scaleText, top, left, placeAbove });
  };

  const renderInfoButton = (id: string, title: string, body: string, scaleText: string) => {
    const isOpen = activeTooltip?.id === id;
    return (
      <button
        type="button"
        data-weight-tooltip-trigger="true"
        aria-label={`About ${title}`}
        aria-expanded={isOpen}
        onMouseEnter={(e) => openTipFromElement(e.currentTarget, id, title, body, scaleText)}
        onMouseLeave={() => {
          if (pinnedTooltipId !== id) setActiveTooltip(null);
        }}
        onFocus={(e) => openTipFromElement(e.currentTarget, id, title, body, scaleText)}
        onBlur={() => {
          if (pinnedTooltipId !== id) setActiveTooltip(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (pinnedTooltipId === id) {
            setPinnedTooltipId(null);
            setActiveTooltip(null);
          } else {
            setPinnedTooltipId(id);
            openTipFromElement(e.currentTarget, id, title, body, scaleText);
          }
        }}
        className={`p-0.5 rounded transition-colors shrink-0 cursor-pointer ${
          isOpen ? 'text-slate-900' : 'text-slate-400 hover:text-slate-700'
        }`}
      >
        <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    );
  };

  return (
    <aside
      ref={asideRef}
      className={`w-full lg:w-[304px] shrink-0 bg-white border rounded-xl p-4 space-y-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto transition-all duration-300 ${
        highlight
          ? 'border-emerald-600 ring-2 ring-emerald-500/25 shadow-sm'
          : 'border-slate-200'
      }`}
    >
      {/* Header + Reset */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Scoring Weights</h2>
          <p className="text-xs text-slate-500 mt-0.5">Live pillar &amp; rubric tuning</p>
        </div>
        <button
          type="button"
          onClick={resetDefaults}
          title="Reset to 70:20:10 default"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          Reset
        </button>
      </div>

      {/* Quick Preset Profiles */}
      <div className="space-y-2">
        <button
          type="button"
          onClick={() => setQuickProfilesOpen((open) => !open)}
          aria-expanded={quickProfilesOpen}
          className="w-full flex items-center justify-between gap-2 text-xs font-semibold text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <span className="inline-flex items-center gap-1">
            {quickProfilesOpen ? (
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            )}
            Quick Profiles
          </span>
          <span className="font-mono tabular-nums text-[11px] font-normal text-slate-400">
            {allPresets.length}
          </span>
        </button>
        {quickProfilesOpen && (
          <div className="grid grid-cols-1 gap-1.5">
            {allPresets.map((preset) => {
              const active = activePresetId === preset.id;
              return (
                <div key={preset.id} className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => applyPreset(preset.id)}
                    className={`flex-1 text-left px-2.5 py-1.5 rounded-md text-xs transition-colors cursor-pointer border ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900 font-semibold'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate">{preset.name}</span>
                      <span
                        className={`font-mono tabular-nums text-[11px] shrink-0 ${
                          active ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {preset.config.pillars.core}:{preset.config.pillars.mustHave}:
                        {preset.config.pillars.feelGood}
                      </span>
                    </div>
                  </button>
                  {!preset.isBuiltIn && (
                    <button
                      type="button"
                      onClick={() => deleteCustomPreset(preset.id)}
                      aria-label={`Delete preset ${preset.name}`}
                      className="p-1.5 text-slate-400 hover:text-red-600 rounded-md cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Top-Level Pillar Sliders */}
      <div className="pt-3 border-t border-slate-200 space-y-3.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700">
            Category Pillars{' '}
            <span className="font-mono tabular-nums text-slate-500">({pillarTotal}%)</span>
          </span>
          <button
            type="button"
            onClick={() => setAutoBalance(!autoBalance)}
            className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md border transition-colors cursor-pointer ${
              autoBalance
                ? 'bg-slate-100 text-slate-800 border-slate-300'
                : 'bg-white text-slate-500 border-slate-200'
            }`}
            title="Lock sum of pillar weights to 100%"
          >
            {autoBalance ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
            {autoBalance ? 'Locked 100%' : 'Free'}
          </button>
        </div>

        {pillarItems.map((item) => {
          const val = weights.pillars[item.key];
          return (
            <div key={item.key} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-1 min-w-0">
                  <label htmlFor={`pillar-${item.key}`} className="font-medium text-slate-800 truncate">
                    {item.label}
                  </label>
                  {renderInfoButton(
                    `pillar-${item.key}`,
                    item.label,
                    item.tip,
                    'Scale: 0–100%'
                  )}
                </div>
                <span className="font-mono tabular-nums font-bold text-slate-900 shrink-0">
                  {val}%
                </span>
              </div>
              <input
                id={`pillar-${item.key}`}
                type="range"
                min={0}
                max={100}
                step={1}
                value={val}
                style={sliderFillStyle(val, 0, 100)}
                onChange={(e) => setPillarWeight(item.key, Number(e.target.value))}
                className="w-full studio-slider"
              />
              <div className="text-[11px] text-slate-400">{item.hint}</div>
            </div>
          );
        })}
      </div>

      {/* Sub-Category Fine Tuning Accordions */}
      <div className="pt-3 border-t border-slate-200 space-y-2.5">
        <div className="space-y-1">
          <span className="block text-xs font-semibold text-slate-700">Sub-Category Weights</span>
          <p className="text-[11px] text-slate-500 leading-snug">
            Relative priority inside each pillar. Higher means more influence—normalized
            automatically.
          </p>
        </div>

        {/* Core Sub-Categories */}
        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <button
            type="button"
            onClick={() => setOpenSection(openSection === 'core' ? null : 'core')}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 cursor-pointer"
          >
            <span className="flex items-center gap-1.5 min-w-0">
              {openSection === 'core' ? (
                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="truncate">Core ({CORE_META.length})</span>
            </span>
            <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">
              0–100 · Sum {coreSum}
            </span>
          </button>
          {openSection === 'core' && (
            <div className="p-3 space-y-3 bg-white border-t border-slate-200">
              <div className="flex items-center justify-end pb-1 border-b border-slate-100">
                <button
                  type="button"
                  onClick={() => resetPillarSectionWeights('core')}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  Reset
                </button>
              </div>
              {CORE_META.map((meta) => {
                const w = weights.coreWeights[meta.key];
                return (
                  <div key={meta.key} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1 min-w-0">
                        <label htmlFor={`sub-${meta.key}`} className="text-slate-700 truncate">
                          {meta.label}
                        </label>
                        {renderInfoButton(
                          `sub-${meta.key}`,
                          meta.label,
                          meta.notes ?? fallbackFeatureNote(meta.label, meta.subGroup),
                          'Scale: 0–100'
                        )}
                      </div>
                      <span className="font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                        {w}
                      </span>
                    </div>
                    <input
                      id={`sub-${meta.key}`}
                      type="range"
                      min={meta.minWeight}
                      max={meta.maxWeight}
                      step={5}
                      value={w}
                      style={sliderFillStyle(w, meta.minWeight, meta.maxWeight)}
                      onChange={(e) => setCoreSubWeight(meta.key, Number(e.target.value))}
                      className="w-full studio-slider"
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Must Have Sub-Categories */}
        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <button
            type="button"
            onClick={() => setOpenSection(openSection === 'mustHave' ? null : 'mustHave')}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 cursor-pointer"
          >
            <span className="flex items-center gap-1.5 min-w-0">
              {openSection === 'mustHave' ? (
                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="truncate">Must Have ({MUST_HAVE_META.length})</span>
            </span>
            <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">
              0–50 · Sum {mustHaveSum}
            </span>
          </button>
          {openSection === 'mustHave' && (
            <div className="p-3 space-y-4 bg-white border-t border-slate-200 max-h-80 overflow-y-auto">
              <div className="flex items-center justify-end pb-1 border-b border-slate-100">
                <button
                  type="button"
                  onClick={() => resetPillarSectionWeights('mustHave')}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  Reset
                </button>
              </div>
              {mustHaveGroups.map((group) => (
                <div key={group} className="space-y-2.5">
                  <div className="text-[11px] font-semibold text-slate-500 border-b border-slate-100 pb-1">
                    {group}
                  </div>
                  {MUST_HAVE_META.filter((m) => m.subGroup === group).map((meta) => {
                    const w = weights.mustHaveWeights[meta.key];
                    return (
                      <div key={meta.key} className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-1 min-w-0">
                            <label htmlFor={`sub-${meta.key}`} className="text-slate-700 truncate">
                              {meta.label}
                            </label>
                            {renderInfoButton(
                              `sub-${meta.key}`,
                              meta.label,
                              meta.notes ?? fallbackFeatureNote(meta.label, meta.subGroup),
                              'Scale: 0–50'
                            )}
                          </div>
                          <span className="font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                            {w}
                          </span>
                        </div>
                        <input
                          id={`sub-${meta.key}`}
                          type="range"
                          min={meta.minWeight}
                          max={meta.maxWeight}
                          step={1}
                          value={w}
                          style={sliderFillStyle(w, meta.minWeight, meta.maxWeight)}
                          onChange={(e) => setMustHaveSubWeight(meta.key, Number(e.target.value))}
                          className="w-full studio-slider"
                        />
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Feel Good Sub-Categories */}
        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <button
            type="button"
            onClick={() => setOpenSection(openSection === 'feelGood' ? null : 'feelGood')}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 cursor-pointer"
          >
            <span className="flex items-center gap-1.5 min-w-0">
              {openSection === 'feelGood' ? (
                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="truncate">Feel Good ({FEEL_GOOD_META.length})</span>
            </span>
            <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">
              0–50 · Sum {feelGoodSum}
            </span>
          </button>
          {openSection === 'feelGood' && (
            <div className="p-3 space-y-4 bg-white border-t border-slate-200 max-h-80 overflow-y-auto">
              <div className="flex items-center justify-end pb-1 border-b border-slate-100">
                <button
                  type="button"
                  onClick={() => resetPillarSectionWeights('feelGood')}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  Reset
                </button>
              </div>
              {feelGoodGroups.map((group) => (
                <div key={group} className="space-y-2.5">
                  <div className="text-[11px] font-semibold text-slate-500 border-b border-slate-100 pb-1">
                    {group}
                  </div>
                  {FEEL_GOOD_META.filter((m) => m.subGroup === group).map((meta) => {
                    const w = weights.feelGoodWeights[meta.key];
                    return (
                      <div key={meta.key} className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-1 min-w-0">
                            <label htmlFor={`sub-${meta.key}`} className="text-slate-700 truncate">
                              {meta.label}
                            </label>
                            {renderInfoButton(
                              `sub-${meta.key}`,
                              meta.label,
                              meta.notes ?? fallbackFeatureNote(meta.label, meta.subGroup),
                              'Scale: 0–50'
                            )}
                          </div>
                          <span className="font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                            {w}
                          </span>
                        </div>
                        <input
                          id={`sub-${meta.key}`}
                          type="range"
                          min={meta.minWeight}
                          max={meta.maxWeight}
                          step={1}
                          value={w}
                          style={sliderFillStyle(w, meta.minWeight, meta.maxWeight)}
                          onChange={(e) => setFeelGoodSubWeight(meta.key, Number(e.target.value))}
                          className="w-full studio-slider"
                        />
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Fixed-position tooltip so overflow containers never clip it */}
      {activeTooltip && (
        <div
          role="tooltip"
          style={{
            position: 'fixed',
            top: activeTooltip.top,
            left: activeTooltip.left,
            width: 236,
            transform: activeTooltip.placeAbove ? 'translateY(-100%)' : 'none',
          }}
          className="z-50 bg-slate-900 text-white rounded-lg p-3 shadow-lg pointer-events-none space-y-1.5"
        >
          <div className="text-xs font-semibold leading-snug">{activeTooltip.title}</div>
          <p className="text-[11px] text-slate-300 leading-relaxed">{activeTooltip.body}</p>
          <div className="text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800">
            {activeTooltip.scaleText} · Set to 0 to exclude
          </div>
        </div>
      )}
    </aside>
  );
};
