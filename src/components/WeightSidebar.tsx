import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Lock, RotateCcw, Trash2, Unlock } from 'lucide-react';
import { useScoring } from '../context/ScoringContext';
import { CORE_META, FEEL_GOOD_META, MUST_HAVE_META } from '../engine/scoring';
import { PillarWeights } from '../types/car';

export const WeightSidebar: React.FC = () => {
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
    applyPreset,
    deleteCustomPreset,
    resetDefaults,
  } = useScoring();

  const [openSection, setOpenSection] = useState<'core' | 'mustHave' | 'feelGood' | null>('core');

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

  const pillarItems: { key: keyof PillarWeights; label: string; hint: string }[] = [
    { key: 'core', label: 'Core Mechanicals', hint: 'Normalized 15–90 scale' },
    { key: 'mustHave', label: 'Must Have Features', hint: 'Daily usability & safety' },
    { key: 'feelGood', label: 'Feel Good Features', hint: 'Comfort & premium tech' },
  ];

  const mustHaveGroups = ['Must Have', 'Important', 'Safety Useful'];
  const feelGoodGroups = ['Good to Have', 'Luxe'];

  return (
    <aside className="w-full lg:w-[304px] shrink-0 bg-white border border-slate-200 rounded-xl p-4 space-y-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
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
        <span className="block text-xs font-semibold text-slate-700">Quick Profiles</span>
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
              <div className="flex items-center justify-between text-xs">
                <label htmlFor={`pillar-${item.key}`} className="font-medium text-slate-800">
                  {item.label}
                </label>
                <span className="font-mono tabular-nums font-bold text-slate-900">{val}%</span>
              </div>
              <input
                id={`pillar-${item.key}`}
                type="range"
                min={0}
                max={100}
                step={1}
                value={val}
                onChange={(e) => setPillarWeight(item.key, Number(e.target.value))}
                className="w-full studio-slider"
              />
              <div className="text-[11px] text-slate-400">{item.hint}</div>
            </div>
          );
        })}
      </div>

      {/* Sub-Category Fine Tuning Accordions */}
      <div className="pt-3 border-t border-slate-200 space-y-2">
        <span className="block text-xs font-semibold text-slate-700 mb-1">
          Sub-Category Weights
        </span>

        {/* Core Sub-Categories */}
        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <button
            type="button"
            onClick={() => setOpenSection(openSection === 'core' ? null : 'core')}
            className="w-full flex items-center justify-between px-3 py-2 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              {openSection === 'core' ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
              Core Mechanicals ({CORE_META.length})
            </span>
            <span className="font-mono tabular-nums text-[11px] text-slate-500">
              Sum {coreSum}
            </span>
          </button>
          {openSection === 'core' && (
            <div className="p-3 space-y-3 bg-white border-t border-slate-200">
              {CORE_META.map((meta) => {
                const w = weights.coreWeights[meta.key];
                return (
                  <div key={meta.key} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <label htmlFor={`sub-${meta.key}`} className="text-slate-700 truncate">
                        {meta.label}
                      </label>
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
            className="w-full flex items-center justify-between px-3 py-2 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              {openSection === 'mustHave' ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
              Must Have Features ({MUST_HAVE_META.length})
            </span>
            <span className="font-mono tabular-nums text-[11px] text-slate-500">
              Sum {mustHaveSum}
            </span>
          </button>
          {openSection === 'mustHave' && (
            <div className="p-3 space-y-4 bg-white border-t border-slate-200 max-h-80 overflow-y-auto">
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
                          <label htmlFor={`sub-${meta.key}`} className="text-slate-700 truncate">
                            {meta.label}
                          </label>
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
            className="w-full flex items-center justify-between px-3 py-2 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              {openSection === 'feelGood' ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
              Feel Good Features ({FEEL_GOOD_META.length})
            </span>
            <span className="font-mono tabular-nums text-[11px] text-slate-500">
              Sum {feelGoodSum}
            </span>
          </button>
          {openSection === 'feelGood' && (
            <div className="p-3 space-y-4 bg-white border-t border-slate-200 max-h-80 overflow-y-auto">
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
                          <label htmlFor={`sub-${meta.key}`} className="text-slate-700 truncate">
                            {meta.label}
                          </label>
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
    </aside>
  );
};
