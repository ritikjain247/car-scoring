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
  const { vfmRegression, weights } = useScoring();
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
      <header className="border-b border-slate-200 pb-5 space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Scoring Reference &amp; Rubrics
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          Complete mathematical specification governing how vehicles are evaluated across Core
          mechanicals, Must Have daily essentials, and Feel Good luxury features—designed so
          feature bloat never overpowers driving fundamentals.
        </p>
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
            Baseline Category Points: Core = 700 · Must Have = 200 · Feel Good = 100.
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="text-xs text-slate-500">03. Value for Money (VFM % &amp; Trend)</div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Benchmark &amp; Price Trendline
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>VFM %</strong> anchors <span className="font-mono">5.0 pts/₹L</span> as{' '}
            <span className="font-mono">100%</span>. <strong>VFM Trend</strong> measures how far a
            variant beats (or trails) the logarithmic price trendline under your active{' '}
            <span className="font-mono tabular-nums">
              {weights.pillars.core}:{weights.pillars.mustHave}:{weights.pillars.feelGood}
            </span>{' '}
            weights:
          </p>
          <pre className="bg-slate-50 border border-slate-200 rounded-lg p-3 font-mono text-xs text-slate-900 overflow-x-auto leading-relaxed">
{`VFM %     = (Total_Score / Price_L / 5) * 100
Expected  = ${vfmRegression.intercept.toFixed(3)} + (${vfmRegression.slope.toFixed(3)} * ln(Price_L))
VFM Trend = Total_Score - Expected`}
          </pre>
          <div className="text-[11px] text-slate-500 font-mono tabular-nums">
            Fit: {vfmRegression.scopeLabel} · n = {vfmRegression.sampleSize} · R² = {vfmRegression.rSquared.toFixed(3)}
          </div>
        </div>
      </section>

      {/* Default Internal Weight Tables */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900">
              A. Core Parameters (70% Default · {CORE_META.length} items)
            </h3>
            <span className="font-mono tabular-nums text-[11px] text-slate-500">
              Sum {CORE_META.reduce((s, m) => s + m.defaultWeight, 0)}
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
                    {m.defaultWeight}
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
              B. Must Have (20% Default · {MUST_HAVE_META.length} items)
            </h3>
            <span className="font-mono tabular-nums text-[11px] text-slate-500">
              Sum {MUST_HAVE_META.reduce((s, m) => s + m.defaultWeight, 0)}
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
                    {m.defaultWeight}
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
              C. Feel Good (10% Default · {FEEL_GOOD_META.length} items)
            </h3>
            <span className="font-mono tabular-nums text-[11px] text-slate-500">
              Sum {FEEL_GOOD_META.reduce((s, m) => s + m.defaultWeight, 0)}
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
                    {m.defaultWeight}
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
              A. Core Category Rubrics (70% Default)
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
              <span className="font-mono tabular-nums font-bold text-slate-900 shrink-0">Wt 35</span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div className="flex justify-between"><span>EV / Hybrid</span><span className="font-mono font-bold text-slate-900">10.0</span></div>
              <div className="flex justify-between"><span>TC (Torque Converter)</span><span className="font-mono font-bold text-slate-900">9.7</span></div>
              <div className="flex justify-between"><span>CVT</span><span className="font-mono font-bold text-slate-900">9.3</span></div>
              <div className="flex justify-between"><span>Wet DCT</span><span className="font-mono font-bold text-slate-900">8.3</span></div>
              <div className="flex justify-between"><span>Dry DCT</span><span className="font-mono font-bold text-slate-900">7.3</span></div>
              <div className="flex justify-between"><span>AMT</span><span className="font-mono font-bold text-slate-900">5.0</span></div>
              <div className="flex justify-between"><span>iMT</span><span className="font-mono font-bold text-slate-900">1.6</span></div>
              <div className="flex justify-between"><span>MT (Manual)</span><span className="font-mono font-bold text-slate-900">0.0</span></div>
            </div>
            <div className="border-t border-slate-100 pt-2 text-[11px] text-slate-500 leading-relaxed">
              Confirmed weight 35 in the 650-point Core table (e.g., CVT 326.67 = 28/3 × 35; Wet DCT
              291.67 = 25/3 × 35).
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
              B. Must Have Category Rubrics (20% Default)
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
                <div className="text-[11px] text-slate-500 mt-0.5">Must Have · Wt 25</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10.0</span>
            </div>
            <div className="space-y-2 text-slate-700">
              <div>
                <strong className="text-slate-900">Main Screen &amp; UI (4.5):</strong> 12"+ smooth
                (4.5) · 10"+ smooth (3.5) · 8–9" smooth (3.0) · &lt;8" basic (1.5) · None (0.0) ·{' '}
                <span className="text-red-700">Laggy UI penalty: -1.0</span>
              </div>
              <div>
                <strong className="text-slate-900">Connectivity (1.0):</strong> Wireless AA &amp;
                CarPlay (1.0) · Wired only (0.5) · Bluetooth only (0.0)
              </div>
              <div>
                <strong className="text-slate-900">Instrument Cluster (2.0):</strong> 10"+ Digital w/
                nav (2.0) · 7" Digital/TFT (1.5) · Semi-digital/4" MID (0.75) · Analogue (0.25)
              </div>
              <div>
                <strong className="text-slate-900">Audio System (2.5):</strong> Branded 8+ spk +
                Sub/Atmos (2.5) · Branded 6–8 spk (2.0) · Standard 6 spk (1.25) · Standard 4 spk
                (0.75)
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
                <div className="text-[11px] text-slate-500 mt-0.5">Important · Wt 30</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10*</span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">10.0</strong> (30 pts) — 360° Camera</span>
                <span className="text-slate-400 shrink-0">Full</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">8.0</strong> (24 pts) — 360° Camera (basic res.)</span>
                <span className="text-slate-400 shrink-0">80%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">5.0</strong> (15 pts) — Reverse + Guidance</span>
                <span className="text-slate-400 shrink-0">50%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">1.7</strong> (5 pts) — Reverse Only</span>
                <span className="text-slate-400 shrink-0">17%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">0.0</strong> (0 pts) — None</span>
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
                <div className="text-[11px] text-slate-500 mt-0.5">Important · Wt 15</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10 · Flr 1</span>
            </div>
            <div className="space-y-2 text-slate-700">
              <div>
                <strong className="text-slate-900">Base Size:</strong> 18"+ (10.0) · 17" (9.0) · 16"
                (7.0) · 15" (6.0)
              </div>
              <div>
                <strong className="text-slate-900">Rim Modifier:</strong> Alloy (0) · Styled Steel /
                Covers (-2.5) · Standard Steel (-3.0)
              </div>
              <div>
                <strong className="text-slate-900">Spare Wheel Modifier:</strong> Full-size (0) ·
                Space saver (-0.5) · No spare / Puncture kit (-1.5)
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
                <div className="text-[11px] text-slate-500 mt-0.5">Important · Wt 12</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10</span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">10.0</strong> (12 pts) — Auto Folding (lock/unlock)</span>
                <span className="text-slate-400 shrink-0">Full</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">8.3</strong> (10 pts) — Electric Folding (switch)</span>
                <span className="text-slate-400 shrink-0">83%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">0.0</strong> (0 pts) — Electric Adj. / Manual</span>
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
                <div className="text-[11px] text-slate-500 mt-0.5">Important · Wt 12</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10</span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">10.0</strong> (12 pts) — Front &amp; Rear Armrest</span>
                <span className="text-slate-400 shrink-0">Full</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">6.7</strong> (8 pts) — Front Only</span>
                <span className="text-slate-400 shrink-0">67%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">0.0</strong> (0 pts) — None</span>
                <span className="text-slate-400 shrink-0">0%</span>
              </div>
            </div>
            <div className="text-[11px] text-slate-500 pt-1.5 border-t border-slate-100">
              Front-only trims occasionally receive 8/10 within that sub-tier if non-adjustable/fixed.
            </div>
          </div>

          {/* 6. Lighting */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  6. Lighting (Additive)
                </h3>
                <div className="text-[11px] text-slate-500 mt-0.5">Safety Useful · Wt 15</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10.0</span>
            </div>
            <div className="space-y-2 text-slate-700">
              <div>
                <strong className="text-slate-900">Headlamps (7.5):</strong> Bi-LED / Dual/Quad-pod
                LED Projector (7.5) · Single-beam LED / Multi-reflector LED (6.0) · Halogen
                Projector (4.0) · Halogen Reflector (2.0)
              </div>
              <div>
                <strong className="text-slate-900">DRLs (1.0):</strong> LED DRLs (1.0) · Halogen /
                None (0.0)
              </div>
              <div>
                <strong className="text-slate-900">Taillights (1.5):</strong> Connected LED (1.5) ·
                Non-connected LED (1.0) · Halogen (0.0)
              </div>
            </div>
          </div>

          {/* 7. Fog Lights */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 text-xs lg:col-span-3">
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  7. Fog Lights (Additive)
                </h3>
                <div className="text-[11px] text-slate-500 mt-0.5">Safety Useful · Wt 8</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10.0</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-700">
              <div className="space-y-2">
                <div>
                  <strong className="text-slate-900">Front Fog Lamps (7.5):</strong> LED Projector
                  (7.5) · LED Reflector (6.5) · Halogen (5.0) · None (0.0)
                </div>
                <div>
                  <strong className="text-slate-900">Rear Fog Lamp (2.5):</strong> Present (2.5) · None
                  (0.0)
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-[11px] md:border-l md:border-slate-100 md:pl-4">
                <div className="flex justify-between"><span>LED Projector Front + Rear</span><span className="font-mono font-bold text-slate-900">10.0</span></div>
                <div className="flex justify-between"><span>LED Reflector Front + Rear</span><span className="font-mono font-bold text-slate-900">9.0</span></div>
                <div className="flex justify-between"><span>Halogen Front + Rear / LED Front Only</span><span className="font-mono font-bold text-slate-900">7.5</span></div>
                <div className="flex justify-between"><span>Halogen Front Only</span><span className="font-mono font-bold text-slate-900">5.0</span></div>
                <div className="flex justify-between"><span>Rear Only / None</span><span className="font-mono font-bold text-slate-900">2.5 / 0.0</span></div>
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
              C. Feel Good Category Rubrics (10% Default)
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Standardized 0–10 rubrics for multi-tier Good to Have and Luxe features.
            </p>
          </div>
          <span className="font-mono tabular-nums text-xs text-slate-500">
            Sum {FEEL_GOOD_META.reduce((s, m) => s + m.defaultWeight, 0)} · {FEEL_GOOD_META.length} items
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
                <div className="text-[11px] text-slate-500 mt-0.5">Good to Have · Wt 30</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10</span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">10.0</strong> (30 pts) — Panoramic Sunroof</span>
                <span className="text-slate-400 shrink-0">Full</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">5.0</strong> (15 pts) — Standard Sunroof</span>
                <span className="text-slate-400 shrink-0">50%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">0.0</strong> (0 pts) — None</span>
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
                <div className="text-[11px] text-slate-500 mt-0.5">Good to Have · Wt 8</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10</span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">10.0</strong> (8 pts) — Paddles + Manual Override</span>
                <span className="text-slate-400 shrink-0">Full</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">6.25</strong> (5 pts) — Manual Override or Paddle Only</span>
                <span className="text-slate-400 shrink-0">62.5%</span>
              </div>
              <div className="flex justify-between gap-2">
                <span><strong className="font-mono text-slate-900">0.0</strong> (0 pts) — None (or MT)</span>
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
                <div className="text-[11px] text-slate-500 mt-0.5">Luxe · Wt 20</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10.0</span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div>
                <span className="font-mono font-bold text-slate-900">10.0</span> — Level 2 (Radar +
                Camera) w/ ACC Stop &amp; Go + Lane Keep + AEB
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">8.0</span> — Level 2
                (Camera-only) or Radar + Camera without Stop &amp; Go
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">5.0</span> — Level 1 / Basic
                ADAS (AEB / FCW / LDW only, no ACC)
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">0.0</span> — None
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
                <div className="text-[11px] text-slate-500 mt-0.5">Luxe · Wt 7</div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">Max 10.0</span>
            </div>
            <div className="space-y-1.5 text-slate-700">
              <div>
                <span className="font-mono font-bold text-slate-900">10.0</span> — Motorized Powered
                Tailgate w/ Gesture Control (e.g., Victoris ZXI+O, Sierra Accomplished+)
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">8.0</span> — Button-Based
                Motorized Powered Tailgate (e.g., Duster Adventure DCT / Seltos GTX-A)
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">0.0</span> — Manual or Electric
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
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Important · 16</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, 5, 0</td>
                  <td className="py-2 pl-3 pr-4">Both (10) · Auto Hold or EPB only (5)</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Auto AC</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Important · 15</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, 8, 2, 0</td>
                  <td className="py-2 pl-3 pr-4">Auto AC (10) · Toggle/touch manual panel (8) · Basic manual (2)</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Hill Start / Descent Assist</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Safety Useful · 10</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, 8, 0</td>
                  <td className="py-2 pl-3 pr-4">Hill Start + Descent Control (10) · Hill Start Assist only (8)</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">TPMS</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Safety Useful · 6</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, 8, 0</td>
                  <td className="py-2 pl-3 pr-4">Direct / Highline per-tyre PSI (10) · Indirect / Lowline warning (8)</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Front &amp; Rear Type-C + Wireless</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Good to Have · 7</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, 8, 6, 0</td>
                  <td className="py-2 pl-3 pr-4">F&amp;R Type-C + Wireless (10) · Missing wireless or rear port (8) · Front only (6)</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Cornering Lights</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Good to Have · 5</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, 8, 0</td>
                  <td className="py-2 pl-3 pr-4">Dedicated cornering lamp (10) · Fog-lamp cornering assist (8)</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Drive Modes</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Good to Have · 5</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, 8, 5, 0</td>
                  <td className="py-2 pl-3 pr-4">3+ full modes (10) · 2–3 standard modes (8) · Single Eco/basic toggle (5)</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Ventilated Seats</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Luxe · 25</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, 8, 0</td>
                  <td className="py-2 pl-3 pr-4">Full front/multi-row ventilated (10) · Partial/lower-output trim (8)</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Leatherette Upholstery</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Luxe · 10</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, 5, 0</td>
                  <td className="py-2 pl-3 pr-4">Full leatherette (10) · Semi-leatherette / fabric mix (5)</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Electric Seat Adj. w/ Memory</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Luxe · 8</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, 9, 8, 0</td>
                  <td className="py-2 pl-3 pr-4">Powered + memory (10) · 8-way powered, no memory (9) · 4/6-way powered (8)</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">All Window One-Touch Up/Down</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Luxe · 6</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, 5, 0</td>
                  <td className="py-2 pl-3 pr-4">All 4 windows (10) · Driver window only (5)</td>
                </tr>
                <tr>
                  <td className="py-2 pl-4 pr-3 font-medium text-slate-900">Ambient Lights</td>
                  <td className="py-2 px-3 font-mono tabular-nums text-slate-500">Luxe · 3</td>
                  <td className="py-2 px-3 font-mono tabular-nums">10, 9, 8, 5, 0</td>
                  <td className="py-2 pl-3 pr-4">Multi-color multi-zone (10) · Multi-color (9) · Single-color (8) · Footwell/basic (5)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
