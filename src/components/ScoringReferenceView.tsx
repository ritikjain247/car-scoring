import React, { useMemo, useState } from 'react';
import { useScoring } from '../context/ScoringContext';
import {
  calcFuelEfficiency,
  CORE_META,
  FEEL_GOOD_META,
  MUST_HAVE_META,
} from '../engine/scoring';
import { Powertrain, Transmission } from '../types/car';

export const ScoringReferenceView: React.FC = () => {
  const { vfmRegression, weights, rubricTiers, navigate } = useScoring();
  const t = rubricTiers;
  const fmt = (n: number) => (Number.isInteger(n) ? n.toFixed(1) : n.toFixed(2).replace(/\.?0+$/, ''));
  const fmtPts = (n: number, wt: number) => {
    const p = (n / 10) * wt;
    return Number.isInteger(p) ? String(p) : p.toFixed(1).replace(/\.0$/, '');
  };
  const coreSum = CORE_META.reduce((s, m) => s + weights.coreWeights[m.key], 0);
  const mustSum = MUST_HAVE_META.reduce((s, m) => s + weights.mustHaveWeights[m.key], 0);
  const feelSum = FEEL_GOOD_META.reduce((s, m) => s + weights.feelGoodWeights[m.key], 0);
  // Interactive Fuel Efficiency formula sandbox
  const [simPowertrain, setSimPowertrain] = useState<Powertrain>('Turbo Petrol');
  const [simBhp, setSimBhp] = useState<number>(118);
  const [simBrand, setSimBrand] = useState<string>('Hyundai');
  const [simTx, setSimTx] = useState<Transmission>('DCT');
  const [simBattery, setSimBattery] = useState<number>(45);

  const simResult = useMemo(
    () => calcFuelEfficiency(simPowertrain, simBhp, simBrand, simTx, simBattery),
    [simPowertrain, simBhp, simBrand, simTx, simBattery]
  );

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Page Title */}
      <header className="border-b border-slate-200 pb-5 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Scoring Reference &amp; Rubrics
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
            Complete mathematical specification governing how vehicles are evaluated across Core
            mechanicals, Must Have daily essentials, and Feel Good luxury features—designed so
            feature bloat never overpowers driving fundamentals.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate({ view: 'admin' })}
          className="px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer whitespace-nowrap"
        >
          Edit Weights &amp; Tiers in Admin
        </button>
      </header>

      {/* Section 1: Pillar Normalization & Total Score Formulas */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="bg-slate-900 text-white rounded-xl p-5 space-y-3">
          <div className="text-xs text-slate-400">01. Total Score Formula</div>
          <h2 className="font-display text-lg font-bold">Normalized Percentage Pillars</h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Each pillar is independently scored on a 0–100% scale, then multiplied by its active
            top-level weight:
          </p>
          <pre className="bg-slate-950 border border-slate-800 rounded-lg p-3 font-mono text-xs text-emerald-400 overflow-x-auto">
            (Core_Pct * 0.70) + (MustHave_Pct * 0.20) + (FeelGood_Pct * 0.10)
          </pre>
          <div className="text-[11px] text-slate-400">
            Recommended: 70:20:10 cross-segment · Alternative: 65:25:10 same-car comparison.
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="text-xs text-slate-500">02. Effective Weight Helper</div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Apples-to-Apples /1000 Impact
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            To compare any single sub-category’s true weight across the entire 1,000-point scale:
          </p>
          <pre className="bg-slate-50 border border-slate-200 rounded-lg p-3 font-mono text-xs text-slate-900 overflow-x-auto">
            ROUND((Item_Weight / Section_Weight_Sum) * Category_Points, 1)
          </pre>
          <div className="text-[11px] text-slate-500">
            Baseline Category Points: Core Mechanicals = 700 · Must Have Features = 200 · Feel Good Features = 100.
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="text-xs text-slate-500">03. Value for Money (VFM % &amp; Score)</div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Benchmark &amp; Price Trendline
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>VFM %</strong> anchors <span className="font-mono">5.0 pts/₹L</span> as{' '}
            <span className="font-mono">100%</span>. <strong>VFM Score</strong> measures how far a
            variant beats (or trails) the logarithmic price trendline under your active{' '}
            <span className="font-mono tabular-nums">
              {weights.pillars.core}:{weights.pillars.mustHave}:{weights.pillars.feelGood}
            </span>{' '}
            weights:
          </p>
          <pre className="bg-slate-50 border border-slate-200 rounded-lg p-3 font-mono text-xs text-slate-900 overflow-x-auto leading-relaxed">
{`VFM %     = (Total_Score / Price_L / 5) * 100
Expected  = ${vfmRegression.intercept.toFixed(3)} + (${vfmRegression.slope.toFixed(3)} * ln(Price_L))
VFM Score = Total_Score - Expected`}
          </pre>
          <div className="text-[11px] text-slate-500 font-mono tabular-nums">
            Fit: {vfmRegression.scopeLabel} · n = {vfmRegression.sampleSize} · R² = {vfmRegression.rSquared.toFixed(3)}
          </div>
        </div>
      </section>

      {/* Active Internal Weight Tables */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900">
              A. Core Mechanicals ({weights.pillars.core}% · {CORE_META.length} items)
            </h3>
            <span className="font-mono tabular-nums text-[11px] text-slate-500">
              Sum {coreSum}
            </span>
          </div>
          <table className="w-full text-xs">
            <tbody className="divide-y divide-slate-100">
              {CORE_META.map((m) => (
                <tr key={m.key}>
                  <td className="py-2 pl-4 pr-2">
                    <span className="text-slate-800 font-medium">{m.label}</span>
                    {m.subGroup === 'Space & Dimensions' && (
                      <span className="text-[11px] text-slate-400 ml-1.5">· Space &amp; Dim</span>
                    )}
                  </td>
                  <td className="py-2 pr-4 text-right font-mono tabular-nums font-bold text-slate-900">
                    {weights.coreWeights[m.key]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Must Have */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900">
              B. Must Have Features ({weights.pillars.mustHave}% · {MUST_HAVE_META.length} items)
            </h3>
            <span className="font-mono tabular-nums text-[11px] text-slate-500">
              Sum {mustSum}
            </span>
          </div>
          <table className="w-full text-xs">
            <tbody className="divide-y divide-slate-100">
              {MUST_HAVE_META.map((m) => (
                <tr key={m.key}>
                  <td className="py-1.5 pl-4 pr-2">
                    <span className="text-slate-800 font-medium">{m.label}</span>
                    <span className="text-[11px] text-slate-400 ml-1.5">· {m.subGroup}</span>
                  </td>
                  <td className="py-1.5 pr-4 text-right font-mono tabular-nums font-bold text-slate-900">
                    {weights.mustHaveWeights[m.key]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Feel Good */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900">
              C. Feel Good Features ({weights.pillars.feelGood}% · {FEEL_GOOD_META.length} items)
            </h3>
            <span className="font-mono tabular-nums text-[11px] text-slate-500">
              Sum {feelSum}
            </span>
          </div>
          <table className="w-full text-xs">
            <tbody className="divide-y divide-slate-100">
              {FEEL_GOOD_META.map((m) => (
                <tr key={m.key}>
                  <td className="py-1.5 pl-4 pr-2">
                    <span className="text-slate-800 font-medium">{m.label}</span>
                    <span className="text-[11px] text-slate-400 ml-1.5">· {m.subGroup}</span>
                  </td>
                  <td className="py-1.5 pr-4 text-right font-mono tabular-nums font-bold text-slate-900">
                    {weights.feelGoodWeights[m.key]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section A: Core Category Rubrics */}
      <section className="space-y-4">
        <div className="border-b border-slate-200 pb-3 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              A. Core Mechanicals Rubrics (70% Default)
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Formula-driven and standardized mechanical rubrics (0–10 scale).
            </p>
          </div>
          <span className="font-mono tabular-nums text-xs text-slate-500">
            Sum {CORE_META.reduce((s, m) => s + m.defaultWeight, 0)} · {CORE_META.length} items
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* 1. Reliability & Peace of Mind */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
              <h3 className="font-display text-sm font-bold text-slate-900">
                1. Reliability &amp; Peace of Mind
              </h3>
              <span className="font-mono tabular-nums font-bold text-slate-900 shrink-0">Wt 85</span>
            </div>
            <div className="space-y-2.5">
              <div>
                <div className="font-semibold text-slate-800 mb-1">Brands (Base Score)</div>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-slate-700">
                  <div className="flex justify-between"><span>Toyota / Maruti</span><span className="font-mono font-semibold">10</span></div>
                  <div className="flex justify-between"><span>Honda</span><span className="font-mono font-semibold">9.5</span></div>
                  <div className="flex justify-between"><span>Hyundai / Kia</span><span className="font-mono font-semibold">9</span></div>
                  <div className="flex justify-between"><span>Skoda / VW</span><span className="font-mono font-semibold">8</span></div>
                  <div className="flex justify-between"><span>Renault / Nissan</span><span className="font-mono font-semibold">8</span></div>
                  <div className="flex justify-between"><span>MG</span><span className="font-mono font-semibold">8</span></div>
                  <div className="flex justify-between"><span>Mahindra</span><span className="font-mono font-semibold">7.25</span></div>
                  <div className="flex justify-between"><span>Tata</span><span className="font-mono font-semibold">6.5</span></div>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-2">
                <div className="font-semibold text-slate-800 mb-1">Engine Modifiers</div>
                <div className="space-y-1 text-slate-700">
                  <div className="flex justify-between"><span>Strong-Hybrid (Toyota/Maruti/Honda)</span><span className="font-mono">0 / -0.5 others</span></div>
                  <div className="flex justify-between"><span>4C NA / EV</span><span className="font-mono">0</span></div>
                  <div className="flex justify-between"><span>3C NA</span><span className="font-mono text-red-700">-0.25</span></div>
                  <div className="flex justify-between"><span>4C Turbo</span><span className="font-mono text-red-700">-0.5</span></div>
                  <div className="flex justify-between"><span>4C Diesel / 3C Turbo mPFI</span><span className="font-mono text-red-700">-0.75</span></div>
                  <div className="flex justify-between"><span>3C Turbo</span><span className="font-mono text-red-700">-1</span></div>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-2">
                <div className="font-semibold text-slate-800 mb-1">Gearbox Modifiers</div>
                <div className="space-y-1 text-slate-700">
                  <div className="flex justify-between"><span>MT / eCVT</span><span className="font-mono">0</span></div>
                  <div className="flex justify-between"><span>TC</span><span className="font-mono text-red-700">-0.25</span></div>
                  <div className="flex justify-between"><span>CVT (Honda/Hyundai)</span><span className="font-mono text-red-700">-0.25 / -0.5 others</span></div>
                  <div className="flex justify-between"><span>AMT</span><span className="font-mono text-red-700">-0.5</span></div>
                  <div className="flex justify-between"><span>DCT wet clutch</span><span className="font-mono text-red-700">-0.75</span></div>
                  <div className="flex justify-between"><span>DCT dry clutch</span><span className="font-mono text-red-700">-1.25</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Engine Performance & Smoothness */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
              <h3 className="font-display text-sm font-bold text-slate-900">
                2. Engine Performance &amp; Smoothness
              </h3>
              <span className="font-mono tabular-nums font-bold text-slate-900 shrink-0">Wt 85</span>
            </div>
            <pre className="bg-slate-50 border border-slate-200 rounded-lg p-3 font-mono text-[11px] text-slate-900 overflow-x-auto leading-relaxed">
{`Score = (bhp * 0.028) + (Nm * 0.018)
      + Transmission Mod + CNG Mod`}
            </pre>
            <div className="space-y-1.5 text-slate-700">
              <div className="font-semibold text-slate-800">Transmission Modifiers</div>
              <div className="flex justify-between"><span>EV / Hybrid</span><span className="font-mono text-emerald-700 font-semibold">+0.75</span></div>
              <div className="flex justify-between"><span>DCT / TC</span><span className="font-mono text-emerald-700 font-semibold">+0.50</span></div>
              <div className="flex justify-between"><span>CVT / MT</span><span className="font-mono text-emerald-700 font-semibold">+0.25</span></div>
              <div className="flex justify-between"><span>AMT</span><span className="font-mono text-red-700 font-semibold">-0.50</span></div>
            </div>
            <div className="border-t border-slate-100 pt-2 flex justify-between text-slate-700">
              <span className="font-semibold text-slate-800">CNG Modifier</span>
              <span className="font-mono text-red-700 font-semibold">-0.50</span>
            </div>
          </div>

          {/* 3. Transmission Rubric */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2.5">
              <h3 className="font-display text-sm font-bold text-slate-900">3. Transmission</h3>
              <span className="font-mono tabular-nums font-bold text-slate-900 shrink-0">
                Wt {weights.coreWeights.transmission}
              </span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div className="flex justify-between"><span>EV / Hybrid</span><span className="font-mono font-bold text-slate-900">{fmt(t.transmission.evHybrid)}</span></div>
              <div className="flex justify-between"><span>TC (Torque Converter)</span><span className="font-mono font-bold text-slate-900">{fmt(t.transmission.tc)}</span></div>
              <div className="flex justify-between"><span>CVT</span><span className="font-mono font-bold text-slate-900">{fmt(t.transmission.cvt)}</span></div>
              <div className="flex justify-between"><span>Wet DCT</span><span className="font-mono font-bold text-slate-900">{fmt(t.transmission.wetDct)}</span></div>
              <div className="flex justify-between"><span>Dry DCT</span><span className="font-mono font-bold text-slate-900">{fmt(t.transmission.dryDct)}</span></div>
              <div className="flex justify-between"><span>AMT</span><span className="font-mono font-bold text-slate-900">{fmt(t.transmission.amt)}</span></div>
              <div className="flex justify-between"><span>iMT</span><span className="font-mono font-bold text-slate-900">{fmt(t.transmission.imt)}</span></div>
              <div className="flex justify-between"><span>MT (Manual)</span><span className="font-mono font-bold text-slate-900">{fmt(t.transmission.mt)}</span></div>
            </div>
            <div className="border-t border-slate-100 pt-2 text-[11px] text-slate-500 leading-relaxed">
              Tier values can be tuned live from the Admin Panel.
            </div>
          </div>
        </div>

        {/* 4. Fuel Efficiency Rubric + Live Tester */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                4. Fuel Efficiency (Wt 55 — Formula-Driven, 0–10)
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Replaces inflated ARAI claimed figures using Powertrain, Power (BHP), Brand
                efficiency calibration, and Transmission drag.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Rules */}
            <div className="lg:col-span-7 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border border-slate-200 rounded-lg p-3.5 space-y-2">
                  <div className="font-bold text-slate-900">EVs (Fixed, skip modifiers)</div>
                  <div className="flex justify-between text-slate-700">
                    <span>Battery ≥ 42 kWh</span>
                    <span className="font-mono font-bold">10.0</span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>Battery &lt; 42 kWh</span>
                    <span className="font-mono font-bold">9.0</span>
                  </div>
                </div>

                <div className="border border-slate-200 rounded-lg p-3.5 space-y-1.5">
                  <div className="font-bold text-slate-900">Non-EV Guardrails</div>
                  <div className="flex justify-between text-slate-700">
                    <span>Maximum Cap</span>
                    <span className="font-mono font-bold">8.50</span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>Minimum Floor</span>
                    <span className="font-mono font-bold">3.00</span>
                  </div>
                </div>
              </div>

              <div className="border border-slate-200 rounded-lg p-3.5 space-y-2">
                <div className="font-bold text-slate-900">ICE / Hybrid / CNG Base Scores</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-slate-700">
                  <div className="flex justify-between">
                    <span>Strong Hybrid / CNG</span>
                    <span className="font-mono font-semibold">8.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Diesel</span>
                    <span className="font-mono font-semibold">7.5</span>
                  </div>
                  <div className="flex justify-between">
                    <span>NA Petrol (≤ 110 bhp)</span>
                    <span className="font-mono font-semibold">5.5</span>
                  </div>
                  <div className="flex justify-between">
                    <span>NA (&gt;110) or Small Turbo (≤125)</span>
                    <span className="font-mono font-semibold">5.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Performance Turbo (126–165 bhp)</span>
                    <span className="font-mono font-semibold">4.5</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Large Turbo (&gt; 165 bhp)</span>
                    <span className="font-mono font-semibold">3.5</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border border-slate-200 rounded-lg p-3.5 space-y-1.5">
                  <div className="font-bold text-slate-900">Brand Modifiers</div>
                  <div className="flex justify-between text-slate-700">
                    <span>Suzuki / Maruti / Toyota</span>
                    <span className="font-mono text-emerald-700 font-semibold">+0.50</span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>Honda / Hyundai / Kia</span>
                    <span className="font-mono font-semibold">0.00</span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>Skoda / VW / Renault / Nissan</span>
                    <span className="font-mono text-red-700 font-semibold">-0.25</span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>Tata / Mahindra</span>
                    <span className="font-mono text-red-700 font-semibold">-0.50</span>
                  </div>
                </div>

                <div className="border border-slate-200 rounded-lg p-3.5 space-y-1.5">
                  <div className="font-bold text-slate-900">Transmission Modifiers</div>
                  <div className="flex justify-between text-slate-700">
                    <span>MT / AMT</span>
                    <span className="font-mono text-emerald-700 font-semibold">+0.25</span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>CVT / e-CVT / DCT / iMT</span>
                    <span className="font-mono font-semibold">0.00</span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>Torque Converter (TC)</span>
                    <span className="font-mono text-red-700 font-semibold">-0.50</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Simulator */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Live Formula Tester</h4>
                  <p className="text-[11px] text-slate-500">Test any powertrain combination</p>
                </div>
                <div className="font-mono tabular-nums text-2xl font-bold text-slate-900">
                  {simResult.score.toFixed(2)}
                  <span className="text-xs font-normal text-slate-500"> / 10</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-[11px] font-medium text-slate-700 mb-1">
                    Powertrain
                  </label>
                  <select
                    value={simPowertrain}
                    onChange={(e) => setSimPowertrain(e.target.value as Powertrain)}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md"
                  >
                    <option value="NA Petrol">NA Petrol</option>
                    <option value="Turbo Petrol">Turbo Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Strong Hybrid">Strong Hybrid</option>
                    <option value="CNG">CNG</option>
                    <option value="EV">EV</option>
                  </select>
                </div>

                {simPowertrain === 'EV' ? (
                  <div>
                    <label className="block text-[11px] font-medium text-slate-700 mb-1">
                      Battery (kWh)
                    </label>
                    <input
                      type="number"
                      min={15}
                      max={100}
                      value={simBattery}
                      onChange={(e) => setSimBattery(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md font-mono tabular-nums"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-[11px] font-medium text-slate-700 mb-1">
                      Power (BHP)
                    </label>
                    <input
                      type="number"
                      min={50}
                      max={300}
                      value={simBhp}
                      onChange={(e) => setSimBhp(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md font-mono tabular-nums"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-medium text-slate-700 mb-1">Brand</label>
                  <select
                    value={simBrand}
                    onChange={(e) => setSimBrand(e.target.value)}
                    disabled={simPowertrain === 'EV'}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md disabled:opacity-50"
                  >
                    <option value="Suzuki">Suzuki / Maruti</option>
                    <option value="Toyota">Toyota</option>
                    <option value="Hyundai">Hyundai</option>
                    <option value="Kia">Kia</option>
                    <option value="Honda">Honda</option>
                    <option value="Skoda">Skoda / VW</option>
                    <option value="Renault">Renault / Nissan</option>
                    <option value="Tata">Tata</option>
                    <option value="Mahindra">Mahindra</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-700 mb-1">
                    Transmission
                  </label>
                  <select
                    value={simTx}
                    onChange={(e) => setSimTx(e.target.value as Transmission)}
                    disabled={simPowertrain === 'EV'}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md disabled:opacity-50"
                  >
                    <option value="MT">MT</option>
                    <option value="AMT">AMT</option>
                    <option value="iMT">iMT</option>
                    <option value="CVT">CVT</option>
                    <option value="e-CVT">e-CVT</option>
                    <option value="DCT">DCT</option>
                    <option value="TC">TC</option>
                  </select>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600">{simResult.baseReason}</span>
                  <span className="font-mono font-semibold">{simResult.baseScore.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">{simResult.brandReason}</span>
                  <span className="font-mono font-semibold">
                    {simResult.brandModifier >= 0 ? '+' : ''}
                    {simResult.brandModifier.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">{simResult.transmissionReason}</span>
                  <span className="font-mono font-semibold">
                    {simResult.transmissionModifier >= 0 ? '+' : ''}
                    {simResult.transmissionModifier.toFixed(2)}
                  </span>
                </div>
                {simResult.clampedReason && (
                  <div className="pt-1 border-t border-slate-100 text-[11px] text-amber-700 font-medium">
                    {simResult.clampedReason}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section B: Must Have Category Rubrics */}
      <section className="space-y-4">
        <div className="border-b border-slate-200 pb-3 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              B. Must Have Features Rubrics (20% Default)
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Standardized 0–10 rubrics for multi-tier Must Have, Important, and Safety Useful features.
            </p>
          </div>
          <span className="font-mono tabular-nums text-xs text-slate-500">
            Sum {MUST_HAVE_META.reduce((s, m) => s + m.defaultWeight, 0)} · {MUST_HAVE_META.length} items
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* 1. Infotainment System */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  1. Infotainment System (Additive)
                </h3>
                <div className="text-[11px] text-slate-500 mt-0.5">Must Have · Wt {weights.mustHaveWeights.infotainment}</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10.0</span>
            </div>
            <div className="space-y-2 text-slate-700">
              <div>
                <strong className="text-slate-900">Main Screen &amp; UI ({fmt(t.infotainment.screen12)}):</strong> 12"+ smooth
                ({fmt(t.infotainment.screen12)}) · 10"+ smooth ({fmt(t.infotainment.screen10)}) · 8–9" smooth ({fmt(t.infotainment.screen8_9)}) · &lt;8" basic ({fmt(t.infotainment.screenUnder8)}) · None ({fmt(t.infotainment.screenNone)}) ·{' '}
                <span className="text-red-700">Laggy UI penalty: {fmt(t.infotainment.laggyPenalty)}</span>
              </div>
              <div>
                <strong className="text-slate-900">Connectivity ({fmt(t.infotainment.connWireless)}):</strong> Wireless AA &amp;
                CarPlay ({fmt(t.infotainment.connWireless)}) · Wired only ({fmt(t.infotainment.connWired)}) · Bluetooth only ({fmt(t.infotainment.connBluetooth)})
              </div>
              <div>
                <strong className="text-slate-900">Instrument Cluster ({fmt(t.infotainment.cluster10Nav)}):</strong> 10"+ Digital w/
                nav ({fmt(t.infotainment.cluster10Nav)}) · 7" Digital/TFT ({fmt(t.infotainment.cluster7Digital)}) · Semi-digital/4" MID ({fmt(t.infotainment.clusterSemiDigital)}) · Analogue ({fmt(t.infotainment.clusterAnalogue)})
              </div>
              <div>
                <strong className="text-slate-900">Audio System ({fmt(t.infotainment.audioBranded8Sub)}):</strong> Branded 8+ spk +
                Sub/Atmos ({fmt(t.infotainment.audioBranded8Sub)}) · Branded 6–8 spk ({fmt(t.infotainment.audioBranded6_8)}) · Standard 6 spk ({fmt(t.infotainment.audioStandard6)}) · Standard 4 spk
                ({fmt(t.infotainment.audioStandard4)})
              </div>
            </div>
          </div>

          {/* 2. 360 Camera */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  2. 360° Camera
                </h3>
                <div className="text-[11px] text-slate-500 mt-0.5">Important · Wt {weights.mustHaveWeights.camera360}</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10*</span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.camera360.surround)}</strong> ({fmtPts(t.camera360.surround, weights.mustHaveWeights.camera360)} pts) — 360° Camera</span>
                <span className="text-slate-400 shrink-0">{Math.round(t.camera360.surround * 10)}%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.camera360.reverseGuidance)}</strong> ({fmtPts(t.camera360.reverseGuidance, weights.mustHaveWeights.camera360)} pts) — Reverse + Guidance</span>
                <span className="text-slate-400 shrink-0">{Math.round(t.camera360.reverseGuidance * 10)}%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.camera360.reverseOnly)}</strong> ({fmtPts(t.camera360.reverseOnly, weights.mustHaveWeights.camera360)} pts) — Reverse Only</span>
                <span className="text-slate-400 shrink-0">{Math.round(t.camera360.reverseOnly * 10)}%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.camera360.none)}</strong> (0 pts) — None</span>
                <span className="text-slate-400 shrink-0">0%</span>
              </div>
            </div>
            <div className="text-[11px] text-slate-500 pt-1.5 border-t border-slate-100">
              *Allows bonus up to 11.0 for standout HD 360° suites (e.g., XUV 7XO AX7).
            </div>
          </div>

          {/* 3. Wheels */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  3. Wheels (Base + Modifiers)
                </h3>
                <div className="text-[11px] text-slate-500 mt-0.5">Important · Wt {weights.mustHaveWeights.alloyWheels}</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10 · Flr {fmt(t.wheels.floor)}</span>
            </div>
            <div className="space-y-2 text-slate-700">
              <div>
                <strong className="text-slate-900">Base Size:</strong> 18"+ ({fmt(t.wheels.size18)}) · 17" ({fmt(t.wheels.size17)}) · 16"
                ({fmt(t.wheels.size16)}) · 15" ({fmt(t.wheels.size15)})
              </div>
              <div>
                <strong className="text-slate-900">Rim Modifier:</strong> Alloy ({fmt(t.wheels.rimAlloy)}) · Styled Steel /
                Covers ({fmt(t.wheels.rimStyledSteel)}) · Standard Steel ({fmt(t.wheels.rimStandardSteel)})
              </div>
              <div>
                <strong className="text-slate-900">Spare Wheel Modifier:</strong> Full-size ({fmt(t.wheels.spareFull)}) ·
                Space saver ({fmt(t.wheels.spareSpaceSaver)}) · No spare / Puncture kit ({fmt(t.wheels.spareNoneKit)})
              </div>
            </div>
          </div>

          {/* 4. Auto Folding ORVM */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  4. Auto Folding ORVM
                </h3>
                <div className="text-[11px] text-slate-500 mt-0.5">Important · Wt {weights.mustHaveWeights.autoFoldingOrvm}</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10</span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.autoFoldingOrvm.auto)}</strong> ({fmtPts(t.autoFoldingOrvm.auto, weights.mustHaveWeights.autoFoldingOrvm)} pts) — Auto Folding (lock/unlock)</span>
                <span className="text-slate-400 shrink-0">{Math.round(t.autoFoldingOrvm.auto * 10)}%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.autoFoldingOrvm.electric)}</strong> ({fmtPts(t.autoFoldingOrvm.electric, weights.mustHaveWeights.autoFoldingOrvm)} pts) — Electric Folding (switch)</span>
                <span className="text-slate-400 shrink-0">{Math.round(t.autoFoldingOrvm.electric * 10)}%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.autoFoldingOrvm.none)}</strong> (0 pts) — Electric Adj. / Manual</span>
                <span className="text-slate-400 shrink-0">0%</span>
              </div>
            </div>
          </div>

          {/* 5. Armrest (Front & Rear) */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  5. Armrest (Front &amp; Rear)
                </h3>
                <div className="text-[11px] text-slate-500 mt-0.5">Important · Wt {weights.mustHaveWeights.armrest}</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10</span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.armrest.frontRear)}</strong> ({fmtPts(t.armrest.frontRear, weights.mustHaveWeights.armrest)} pts) — Front &amp; Rear Armrest</span>
                <span className="text-slate-400 shrink-0">{Math.round(t.armrest.frontRear * 10)}%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.armrest.frontOnly)}</strong> ({fmtPts(t.armrest.frontOnly, weights.mustHaveWeights.armrest)} pts) — Front Only</span>
                <span className="text-slate-400 shrink-0">{Math.round(t.armrest.frontOnly * 10)}%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.armrest.none)}</strong> (0 pts) — None</span>
                <span className="text-slate-400 shrink-0">0%</span>
              </div>
            </div>
          </div>

          {/* 6. Lighting */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  6. Lighting (Additive)
                </h3>
                <div className="text-[11px] text-slate-500 mt-0.5">Safety Useful · Wt {weights.mustHaveWeights.ledHeadlamps}</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10.0</span>
            </div>
            <div className="space-y-2 text-slate-700">
              <div>
                <strong className="text-slate-900">Headlamps ({fmt(t.lighting.headBiLed)}):</strong> Bi-LED / Dual/Quad-pod
                LED Projector ({fmt(t.lighting.headBiLed)}) · Single-beam LED / Multi-reflector LED ({fmt(t.lighting.headSingleLed)}) · Halogen
                Projector ({fmt(t.lighting.headHalogenProj)}) · Halogen Reflector ({fmt(t.lighting.headHalogenRef)})
              </div>
              <div>
                <strong className="text-slate-900">DRLs ({fmt(t.lighting.drlLed)}):</strong> LED DRLs ({fmt(t.lighting.drlLed)}) · Halogen /
                None ({fmt(t.lighting.drlNone)})
              </div>
              <div>
                <strong className="text-slate-900">Taillights ({fmt(t.lighting.tailConnectedLed)}):</strong> Connected LED ({fmt(t.lighting.tailConnectedLed)}) ·
                Non-connected LED ({fmt(t.lighting.tailLed)}) · Halogen ({fmt(t.lighting.tailHalogen)})
              </div>
            </div>
          </div>

          {/* 7. Fog Lights */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs lg:col-span-3">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  7. Fog Lights (Base + Bulb Modifier)
                </h3>
                <div className="text-[11px] text-slate-500 mt-0.5">Safety Useful · Wt {weights.mustHaveWeights.fogLights}</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10.0</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-700">
              <div className="space-y-2">
                <div>
                  <strong className="text-slate-900">Front &amp; Rear:</strong> {fmt(t.fogLights.frontRear)} ({fmtPts(t.fogLights.frontRear, weights.mustHaveWeights.fogLights)} pts)
                </div>
                <div>
                  <strong className="text-slate-900">Front Only:</strong> {fmt(t.fogLights.frontOnly)} ({fmtPts(t.fogLights.frontOnly, weights.mustHaveWeights.fogLights)} pts)
                </div>
              </div>
              <div className="space-y-2 md:border-l md:border-slate-100 md:pl-4">
                <div>
                  <strong className="text-slate-900">Bulb Type:</strong> LED (full, 0) ·{' '}
                  <span className="text-red-700 font-medium">
                    Halogen fog lights ({fmt(t.fogLights.halogenPenalty)})
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>None: {fmt(t.fogLights.none)} pts · Floor 0.0</span>
                  <span>Edit tier points in Admin Panel</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section C: Feel Good Category Rubrics */}
      <section className="space-y-4">
        <div className="border-b border-slate-200 pb-3 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              C. Feel Good Features Rubrics ({weights.pillars.feelGood}%)
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Standardized 0–10 rubrics for multi-tier Good to Have and Luxe features.
            </p>
          </div>
          <span className="font-mono tabular-nums text-xs text-slate-500">
            Sum {feelSum} · {FEEL_GOOD_META.length} items
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* 1. Sunroof */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  1. Sunroof
                </h3>
                <div className="text-[11px] text-slate-500 mt-0.5">Good to Have · Wt {weights.feelGoodWeights.panoramicSunroof}</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10</span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.panoramicSunroof.panoramic)}</strong> ({fmtPts(t.panoramicSunroof.panoramic, weights.feelGoodWeights.panoramicSunroof)} pts) — Panoramic Sunroof</span>
                <span className="text-slate-400 shrink-0">{Math.round(t.panoramicSunroof.panoramic * 10)}%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.panoramicSunroof.standard)}</strong> ({fmtPts(t.panoramicSunroof.standard, weights.feelGoodWeights.panoramicSunroof)} pts) — Standard Sunroof</span>
                <span className="text-slate-400 shrink-0">{Math.round(t.panoramicSunroof.standard * 10)}%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.panoramicSunroof.none)}</strong> (0 pts) — None</span>
                <span className="text-slate-400 shrink-0">0%</span>
              </div>
            </div>
          </div>

          {/* 2. Paddle Shifter + Manual Override */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  2. Paddle Shifter + Manual Override
                </h3>
                <div className="text-[11px] text-slate-500 mt-0.5">Good to Have · Wt {weights.feelGoodWeights.paddleShifter}</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10</span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.paddleShifter.both)}</strong> ({fmtPts(t.paddleShifter.both, weights.feelGoodWeights.paddleShifter)} pts) — Paddles + Manual Override</span>
                <span className="text-slate-400 shrink-0">{Math.round(t.paddleShifter.both * 10)}%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.paddleShifter.single)}</strong> ({fmtPts(t.paddleShifter.single, weights.feelGoodWeights.paddleShifter)} pts) — Manual Override or Paddle Only</span>
                <span className="text-slate-400 shrink-0">{Math.round(t.paddleShifter.single * 10)}%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">{fmt(t.paddleShifter.none)}</strong> (0 pts) — None (or MT)</span>
                <span className="text-slate-400 shrink-0">0%</span>
              </div>
            </div>
          </div>

          {/* 3. ADAS Unified w/ ACC */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  3. ADAS Unified w/ ACC
                </h3>
                <div className="text-[11px] text-slate-500 mt-0.5">Luxe · Wt {weights.feelGoodWeights.adas}</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10.0</span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div>
                <span className="font-mono font-bold text-slate-900">{fmt(t.adas.l2RadarStopGo)}</span> — Level 2 (Radar +
                Camera) w/ ACC Stop &amp; Go + Lane Keep + AEB
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">{fmt(t.adas.l2CamOrNoStopGo)}</span> — Level 2
                (Camera-only) or Radar + Camera without Stop &amp; Go
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">{fmt(t.adas.l1Basic)}</span> — Level 1 / Basic
                ADAS (AEB / FCW / LDW only, no ACC)
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">{fmt(t.adas.none)}</span> — None
              </div>
            </div>
          </div>

          {/* 4. Electric Tailgate */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  4. Electric Tailgate
                </h3>
                <div className="text-[11px] text-slate-500 mt-0.5">Luxe · Wt {weights.feelGoodWeights.electricTailgate}</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10.0</span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div>
                <span className="font-mono font-bold text-slate-900">{fmt(t.electricTailgate.poweredGesture)}</span> — Motorized Powered
                Tailgate w/ Gesture Control (e.g., Victoris ZXI+O, Sierra Accomplished+)
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">{fmt(t.electricTailgate.poweredButton)}</span> — Button-Based
                Motorized Powered Tailgate (e.g., Duster Adventure DCT / Seltos GTX-A)
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">{fmt(t.electricTailgate.manual)}</span> — Manual or Electric
                Release Latch / Remote Pop only (boot lifted/closed by hand)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partial-Score Tier Reference */}
      <section className="space-y-4">

        {/* Compact table of additional partial-score tiers */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-bold text-slate-900">
              Partial-Score Tier Reference
            </h3>
            <span className="text-[11px] text-slate-500">Raw scores out of 10</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-600 bg-white">
                  <th className="py-2 pl-4 pr-3">Feature</th>
                  <th className="py-2 px-3">Group / Wt</th>
                  <th className="py-2 px-3">Score Values</th>
                  <th className="py-2 pl-3 pr-4">Tier Mapping</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">EPB + Auto Hold</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Important · {weights.mustHaveWeights.epbAutoHold}</td>
                  <td className="py-2 px-3 font-mono tabular-nums">{fmt(t.epbAutoHold.both)}, {fmt(t.epbAutoHold.epbOnly)}, {fmt(t.epbAutoHold.none)}</td>
                  <td className="py-2 pl-3 pr-4">Both ({fmt(t.epbAutoHold.both)}) · Auto Hold or EPB only ({fmt(t.epbAutoHold.epbOnly)})</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Auto AC</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Important · {weights.mustHaveWeights.autoAc}</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, {fmt(t.partialDisplay.autoAcToggle)}, {fmt(t.partialDisplay.autoAcManual)}, 0</td>
                  <td className="py-2 pl-3 pr-4">Auto AC (10) · Toggle/touch manual panel ({fmt(t.partialDisplay.autoAcToggle)}) · Basic manual ({fmt(t.partialDisplay.autoAcManual)})</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Hill Start / Descent Assist</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Safety Useful · {weights.mustHaveWeights.hillAssist}</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, {fmt(t.partialDisplay.hillStartOnly)}, 0</td>
                  <td className="py-2 pl-3 pr-4">Hill Start + Descent Control (10) · Hill Start Assist only ({fmt(t.partialDisplay.hillStartOnly)})</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">TPMS</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Safety Useful · {weights.mustHaveWeights.tpms}</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, {fmt(t.partialDisplay.tpmsIndirect)}, 0</td>
                  <td className="py-2 pl-3 pr-4">Direct / Highline per-tyre PSI (10) · Indirect / Lowline warning ({fmt(t.partialDisplay.tpmsIndirect)})</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Front &amp; Rear Type-C + Wireless</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Good to Have · {weights.feelGoodWeights.typeCWirelessCharger}</td>
                  <td className="py-2 px-3 font-mono tabular-nums">{fmt(t.typeCWirelessCharger.both)}, {fmt(t.typeCWirelessCharger.partial)}, {fmt(t.typeCWirelessCharger.none)}</td>
                  <td className="py-2 pl-3 pr-4">F&amp;R Type-C + Wireless ({fmt(t.typeCWirelessCharger.both)}) · Partial setup ({fmt(t.typeCWirelessCharger.partial)}) · None ({fmt(t.typeCWirelessCharger.none)})</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Cornering Lights</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Good to Have · {weights.feelGoodWeights.corneringLights}</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, {fmt(t.partialDisplay.corneringFogAssist)}, 0</td>
                  <td className="py-2 pl-3 pr-4">Dedicated cornering lamp (10) · Fog-lamp cornering assist ({fmt(t.partialDisplay.corneringFogAssist)})</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Drive Modes</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Good to Have · {weights.feelGoodWeights.driveModes}</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, {fmt(t.partialDisplay.driveModesStandard)}, {fmt(t.partialDisplay.driveModesBasic)}, 0</td>
                  <td className="py-2 pl-3 pr-4">3+ full modes (10) · 2–3 standard modes ({fmt(t.partialDisplay.driveModesStandard)}) · Single Eco/basic toggle ({fmt(t.partialDisplay.driveModesBasic)})</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Ventilated Seats</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Luxe · {weights.feelGoodWeights.ventilatedSeats}</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, {fmt(t.partialDisplay.ventilatedPartial)}, 0</td>
                  <td className="py-2 pl-3 pr-4">Full front/multi-row ventilated (10) · Partial/lower-output trim ({fmt(t.partialDisplay.ventilatedPartial)})</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Leatherette Upholstery</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Luxe · {weights.feelGoodWeights.leatherette}</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, {fmt(t.partialDisplay.leatheretteSemi)}, 0</td>
                  <td className="py-2 pl-3 pr-4">Full leatherette (10) · Semi-leatherette / fabric mix ({fmt(t.partialDisplay.leatheretteSemi)})</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Electric Seat Adj. w/ Memory</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Luxe · {weights.feelGoodWeights.electricSeatMemory}</td>
                  <td className="py-2 px-3 font-mono tabular-nums">{fmt(t.electricSeatMemory.memory)}, {fmt(t.electricSeatMemory.electricOnly)}, {fmt(t.electricSeatMemory.none)}</td>
                  <td className="py-2 pl-3 pr-4">Powered + memory ({fmt(t.electricSeatMemory.memory)}) · Powered without memory ({fmt(t.electricSeatMemory.electricOnly)}) · Manual ({fmt(t.electricSeatMemory.none)})</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">All Window One-Touch Up/Down</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Luxe · {weights.feelGoodWeights.oneTouchWindows}</td>
                  <td className="py-2 px-3 font-mono tabular-nums">{fmt(t.oneTouchWindows.all)}, {fmt(t.oneTouchWindows.driver)}, {fmt(t.oneTouchWindows.none)}</td>
                  <td className="py-2 pl-3 pr-4">All 4 windows ({fmt(t.oneTouchWindows.all)}) · Driver window only ({fmt(t.oneTouchWindows.driver)}) · None ({fmt(t.oneTouchWindows.none)})</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Ambient Lights</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Luxe · {weights.feelGoodWeights.ambientLights}</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, {fmt(t.partialDisplay.ambientMulti)}, {fmt(t.partialDisplay.ambientSingle)}, {fmt(t.partialDisplay.ambientBasic)}, 0</td>
                  <td className="py-2 pl-3 pr-4">Multi-color multi-zone (10) · Multi-color ({fmt(t.partialDisplay.ambientMulti)}) · Single-color ({fmt(t.partialDisplay.ambientSingle)}) · Footwell/basic ({fmt(t.partialDisplay.ambientBasic)})</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
