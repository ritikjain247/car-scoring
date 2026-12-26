import React, { useMemo } from 'react';
import { CORE_META, FEEL_GOOD_META, MUST_HAVE_META } from '../engine/scoring';
import { CoreKey, FeelGoodKey, MustHaveKey, WeightConfig } from '../types/car';

interface WeightReferenceTablesProps {
  weights: WeightConfig;
  editable?: boolean;
  onUpdateCore?: (key: CoreKey, value: number) => void;
  onUpdateMustHave?: (key: MustHaveKey, value: number) => void;
  onUpdateFeelGood?: (key: FeelGoodKey, value: number) => void;
}

function sliderFillStyle(value: number, min: number, max: number): React.CSSProperties {
  const span = Math.max(1, max - min);
  const pct = Math.max(0, Math.min(100, ((value - min) / span) * 100));
  return {
    background: `linear-gradient(to right, #0f172a 0%, #0f172a ${pct}%, #e2e8f0 ${pct}%, #e2e8f0 100%)`,
  };
}

export const WeightReferenceTables: React.FC<WeightReferenceTablesProps> = ({
  weights,
  editable = false,
  onUpdateCore,
  onUpdateMustHave,
  onUpdateFeelGood,
}) => {
  const coreSum = useMemo(
    () => CORE_META.reduce((acc, m) => acc + weights.coreWeights[m.key], 0),
    [weights.coreWeights]
  );
  const mustSum = useMemo(
    () => MUST_HAVE_META.reduce((acc, m) => acc + weights.mustHaveWeights[m.key], 0),
    [weights.mustHaveWeights]
  );
  const feelSum = useMemo(
    () => FEEL_GOOD_META.reduce((acc, m) => acc + weights.feelGoodWeights[m.key], 0),
    [weights.feelGoodWeights]
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      {/* Core */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
          <h3 className="text-xs font-bold text-slate-900">
            A. Core Mechanicals ({weights.pillars.core}% · {CORE_META.length} items)
          </h3>
          <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">
            Sum {coreSum}
          </span>
        </div>
        <table className="w-full text-xs">
          <tbody className="divide-y divide-slate-100">
            {CORE_META.map((m) => {
              const val = weights.coreWeights[m.key];
              return (
                <tr key={m.key}>
                  <td className="py-2 pl-4 pr-2">
                    <span className="text-slate-800 font-medium">{m.label}</span>
                    {m.subGroup === 'Space & Dimensions' && (
                      <span className="text-[11px] text-slate-400 ml-1.5">· Space &amp; Dim</span>
                    )}
                  </td>
                  <td className="py-2 pr-4 text-right whitespace-nowrap">
                    {editable && onUpdateCore ? (
                      <div className="inline-flex items-center gap-2.5 justify-end">
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={5}
                          value={val}
                          aria-label={`${m.label} weight`}
                          style={sliderFillStyle(val, 0, 100)}
                          onChange={(e) => onUpdateCore(m.key, Number(e.target.value))}
                          className="w-20 sm:w-24 studio-slider cursor-pointer"
                        />
                        <span className="w-7 text-right font-mono tabular-nums font-bold text-slate-900">
                          {val}
                        </span>
                      </div>
                    ) : (
                      <span className="font-mono tabular-nums font-bold text-slate-900">{val}</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Must Have */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
          <h3 className="text-xs font-bold text-slate-900">
            B. Must Have Features ({weights.pillars.mustHave}% · {MUST_HAVE_META.length} items)
          </h3>
          <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">
            Sum {mustSum}
          </span>
        </div>
        <table className="w-full text-xs">
          <tbody className="divide-y divide-slate-100">
            {MUST_HAVE_META.map((m) => {
              const val = weights.mustHaveWeights[m.key];
              return (
                <tr key={m.key}>
                  <td className="py-1.5 pl-4 pr-2">
                    <span className="text-slate-800 font-medium">{m.label}</span>
                    <span className="text-[11px] text-slate-400 ml-1.5">· {m.subGroup}</span>
                  </td>
                  <td className="py-1.5 pr-4 text-right whitespace-nowrap">
                    {editable && onUpdateMustHave ? (
                      <div className="inline-flex items-center gap-2.5 justify-end">
                        <input
                          type="range"
                          min={0}
                          max={50}
                          step={1}
                          value={val}
                          aria-label={`${m.label} weight`}
                          style={sliderFillStyle(val, 0, 50)}
                          onChange={(e) => onUpdateMustHave(m.key, Number(e.target.value))}
                          className="w-20 sm:w-24 studio-slider cursor-pointer"
                        />
                        <span className="w-7 text-right font-mono tabular-nums font-bold text-slate-900">
                          {val}
                        </span>
                      </div>
                    ) : (
                      <span className="font-mono tabular-nums font-bold text-slate-900">{val}</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Feel Good */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
          <h3 className="text-xs font-bold text-slate-900">
            C. Feel Good Features ({weights.pillars.feelGood}% · {FEEL_GOOD_META.length} items)
          </h3>
          <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">
            Sum {feelSum}
          </span>
        </div>
        <table className="w-full text-xs">
          <tbody className="divide-y divide-slate-100">
            {FEEL_GOOD_META.map((m) => {
              const val = weights.feelGoodWeights[m.key];
              return (
                <tr key={m.key}>
                  <td className="py-1.5 pl-4 pr-2">
                    <span className="text-slate-800 font-medium">{m.label}</span>
                    <span className="text-[11px] text-slate-400 ml-1.5">· {m.subGroup}</span>
                  </td>
                  <td className="py-1.5 pr-4 text-right whitespace-nowrap">
                    {editable && onUpdateFeelGood ? (
                      <div className="inline-flex items-center gap-2.5 justify-end">
                        <input
                          type="range"
                          min={0}
                          max={50}
                          step={1}
                          value={val}
                          aria-label={`${m.label} weight`}
                          style={sliderFillStyle(val, 0, 50)}
                          onChange={(e) => onUpdateFeelGood(m.key, Number(e.target.value))}
                          className="w-20 sm:w-24 studio-slider cursor-pointer"
                        />
                        <span className="w-7 text-right font-mono tabular-nums font-bold text-slate-900">
                          {val}
                        </span>
                      </div>
                    ) : (
                      <span className="font-mono tabular-nums font-bold text-slate-900">{val}</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
