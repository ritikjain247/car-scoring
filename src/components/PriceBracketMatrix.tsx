import React, { useMemo, useState } from 'react';
import { BadgeCheck, FileText, X } from 'lucide-react';
import { PRICE_BRACKETS } from '../data/carsCatalog';
import { SHEET_MODEL_ORDER_BY_SEGMENT } from '../data/sheetMatrixData';
import { PriceBracket, ScoredVariant, Segment } from '../types/car';

interface PriceBracketMatrixProps {
  variants: ScoredVariant[];
  activeSegment: Segment;
  onSelectSegment: (segment: Segment) => void;
  onNavigateCar: (carId: string) => void;
  onNavigateVariant: (variantId: string) => void;
}

type MatrixSort = 'sheet' | 'name' | 'minPrice' | 'topScore';

const MATRIX_SEGMENTS: Segment[] = [
  'Micro SUV',
  'Sub-Compact SUV',
  'Compact/Midsize SUV',
  'EV',
  '7-Seater',
  'Sedan',
  'Hatchback',
];

function bracketHeaderLabel(bracket: PriceBracket): string {
  if (bracket === 'Under 7L') return 'Under 7L';
  const match = bracket.match(/(\d+)L$/);
  return match ? `Under ${match[1]}L` : bracket;
}

function scoreColorClass(score: number): string {
  if (score >= 70) return 'text-emerald-700';
  if (score >= 58) return 'text-slate-900';
  if (score >= 48) return 'text-amber-700';
  return 'text-red-700';
}

export const PriceBracketMatrix: React.FC<PriceBracketMatrixProps> = ({
  variants,
  activeSegment,
  onSelectSegment,
  onNavigateCar,
  onNavigateVariant,
}) => {
  const [sortBy, setSortBy] = useState<MatrixSort>('sheet');
  const [showScores, setShowScores] = useState<boolean>(true);
  const [selectedNoteVariant, setSelectedNoteVariant] = useState<ScoredVariant | null>(null);

  // Filter variants belonging to the selected segment tab
  const segmentVariants = useMemo(
    () => variants.filter((sv) => sv.car.segments.includes(activeSegment)),
    [variants, activeSegment]
  );

  // Compute populated bracket span from min to max for this segment (exact sheet look)
  const visibleBrackets = useMemo<PriceBracket[]>(() => {
    if (segmentVariants.length === 0) return [];
    let minIdx = PRICE_BRACKETS.length - 1;
    let maxIdx = 0;
    for (const sv of segmentVariants) {
      const idx = PRICE_BRACKETS.indexOf(sv.variant.priceBracket);
      if (idx === -1) continue;
      if (idx < minIdx) minIdx = idx;
      if (idx > maxIdx) maxIdx = idx;
    }
    if (minIdx > maxIdx) return [];
    return PRICE_BRACKETS.slice(minIdx, maxIdx + 1);
  }, [segmentVariants]);

  // Group rows by model in exact sheet order
  const rows = useMemo(() => {
    const map = new Map<
      string,
      {
        car: ScoredVariant['car'];
        byBracket: Map<PriceBracket, ScoredVariant[]>;
        minPrice: number;
        maxPrice: number;
        topScore: number;
        trimCount: number;
        verifiedCount: number;
      }
    >();

    for (const sv of segmentVariants) {
      let row = map.get(sv.car.id);
      if (!row) {
        row = {
          car: sv.car,
          byBracket: new Map(),
          minPrice: sv.variant.onRoadPriceLakhs,
          maxPrice: sv.variant.onRoadPriceLakhs,
          topScore: sv.totalScore,
          trimCount: 0,
          verifiedCount: 0,
        };
        map.set(sv.car.id, row);
      }
      const list = row.byBracket.get(sv.variant.priceBracket) ?? [];
      list.push(sv);
      list.sort((a, b) => a.variant.onRoadPriceLakhs - b.variant.onRoadPriceLakhs);
      row.byBracket.set(sv.variant.priceBracket, list);
      row.minPrice = Math.min(row.minPrice, sv.variant.onRoadPriceLakhs);
      row.maxPrice = Math.max(row.maxPrice, sv.variant.onRoadPriceLakhs);
      row.topScore = Math.max(row.topScore, sv.totalScore);
      row.trimCount += 1;
      if (sv.isVerified) row.verifiedCount += 1;
    }

    const orderList = SHEET_MODEL_ORDER_BY_SEGMENT[activeSegment] ?? [];
    const orderIdx = new Map(orderList.map((id, idx) => [id, idx]));

    return Array.from(map.values()).sort((a, b) => {
      if (sortBy === 'name') {
        return a.car.name.localeCompare(b.car.name);
      }
      if (sortBy === 'minPrice') {
        return a.minPrice - b.minPrice;
      }
      if (sortBy === 'topScore') {
        return b.topScore - a.topScore;
      }
      const ia = orderIdx.has(a.car.id) ? (orderIdx.get(a.car.id) as number) : 999;
      const ib = orderIdx.has(b.car.id) ? (orderIdx.get(b.car.id) as number) : 999;
      if (ia !== ib) return ia - ib;
      return a.minPrice - b.minPrice;
    });
  }, [segmentVariants, activeSegment, sortBy]);

  return (
    <div>
      {/* Matrix Toolbar */}
      <div className="px-4 py-3 bg-slate-50/80 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 flex-wrap" role="tablist" aria-label="Matrix segment">
          {MATRIX_SEGMENTS.map((seg) => (
            <button
              key={seg}
              type="button"
              role="tab"
              aria-selected={activeSegment === seg}
              onClick={() => {
                onSelectSegment(seg);
                setSelectedNoteVariant(null);
              }}
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                activeSegment === seg
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {seg}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px]">
          <label className="inline-flex items-center gap-1.5 text-slate-600 font-medium cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showScores}
              onChange={(e) => setShowScores(e.target.checked)}
              className="w-3.5 h-3.5 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
            Show total score
          </label>

          <div className="inline-flex items-center gap-1.5">
            <span className="text-slate-500">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as MatrixSort)}
              aria-label="Sort matrix models"
              className="px-2 py-1 text-[11px] font-medium text-slate-800 bg-white border border-slate-200 rounded-md focus:outline-none focus:border-slate-900 cursor-pointer"
            >
              <option value="sheet">Sheet order</option>
              <option value="minPrice">Lowest price</option>
              <option value="topScore">Top score</option>
              <option value="name">Model name</option>
            </select>
          </div>

          <span className="font-mono tabular-nums text-slate-500">
            {rows.length} {rows.length === 1 ? 'model' : 'models'} · {segmentVariants.length}{' '}
            {segmentVariants.length === 1 ? 'trim' : 'trims'}
          </span>
        </div>
      </div>

      {/* Inline Reviewer Note Drawer (when a cell note icon is clicked) */}
      {selectedNoteVariant?.variant.reviewerNote && (
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-start justify-between gap-4">
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-slate-900">
                Reviewer Note · {selectedNoteVariant.car.brand} {selectedNoteVariant.variant.fullName}
              </span>
              <span className="font-mono tabular-nums text-slate-500">
                ₹{selectedNoteVariant.variant.onRoadPriceLakhs.toFixed(2)}L
              </span>
              <button
                type="button"
                onClick={() => onNavigateVariant(selectedNoteVariant.variant.id)}
                className="text-slate-900 font-medium underline underline-offset-2 hover:text-slate-700 cursor-pointer"
              >
                Open variant
              </button>
            </div>
            {selectedNoteVariant.variant.reviewerNote.missing &&
              selectedNoteVariant.variant.reviewerNote.missing.length > 0 && (
                <p className="text-slate-700 leading-relaxed">
                  <span className="font-semibold text-amber-800">Missing (NO):</span>{' '}
                  {selectedNoteVariant.variant.reviewerNote.missing.join(', ')}
                </p>
              )}
            {selectedNoteVariant.variant.reviewerNote.highlights &&
              selectedNoteVariant.variant.reviewerNote.highlights.length > 0 && (
                <p className="text-slate-700 leading-relaxed">
                  <span className="font-semibold text-emerald-800">Includes (YES):</span>{' '}
                  {selectedNoteVariant.variant.reviewerNote.highlights.join(', ')}
                </p>
              )}
          </div>
          <button
            type="button"
            onClick={() => setSelectedNoteVariant(null)}
            aria-label="Close reviewer note"
            className="p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Matrix Table */}
      {rows.length === 0 || visibleBrackets.length === 0 ? (
        <div className="p-10 text-center text-sm text-slate-600">
          No priced trims match the current filters in <strong>{activeSegment}</strong>.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-600">
                <th className="py-2.5 pl-4 pr-3 min-w-[180px] sticky left-0 z-20 bg-slate-50 border-r border-slate-200 shadow-[2px_0_4px_-2px_rgba(15,23,42,0.06)]">
                  Model
                </th>
                {visibleBrackets.map((bracket) => (
                  <th
                    key={bracket}
                    className="py-2.5 px-2.5 min-w-[144px] text-left font-mono tabular-nums whitespace-nowrap border-r border-slate-100 last:border-r-0"
                  >
                    {bracketHeaderLabel(bracket)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {rows.map((row) => (
                <tr key={row.car.id} className="align-top hover:bg-slate-50/40 transition-colors">
                  <td className="py-3 pl-4 pr-3 sticky left-0 z-10 bg-white border-r border-slate-200 shadow-[2px_0_4px_-2px_rgba(15,23,42,0.06)]">
                    <button
                      type="button"
                      onClick={() => onNavigateCar(row.car.id)}
                      className="font-display font-bold text-slate-900 hover:underline text-left cursor-pointer"
                    >
                      {row.car.name}
                    </button>
                    <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1 whitespace-nowrap">
                      <span>{row.car.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {row.minPrice === row.maxPrice
                          ? `₹${row.minPrice.toFixed(1)}L`
                          : `₹${row.minPrice.toFixed(1)}–${row.maxPrice.toFixed(1)}L`}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5 font-mono tabular-nums">
                      {row.trimCount} {row.trimCount === 1 ? 'trim' : 'trims'}
                      {row.verifiedCount > 0 ? ` · ${row.verifiedCount} verified` : ''}
                    </div>
                  </td>

                  {visibleBrackets.map((bracket) => {
                    const cellTrims = row.byBracket.get(bracket);
                    if (!cellTrims || cellTrims.length === 0) {
                      return (
                        <td
                          key={bracket}
                          className="py-3 px-2.5 border-r border-slate-100 last:border-r-0 text-slate-200 select-none"
                        >
                          ·
                        </td>
                      );
                    }
                    return (
                      <td
                        key={bracket}
                        className="py-2 px-2 border-r border-slate-100 last:border-r-0"
                      >
                        <div className="space-y-1.5">
                          {cellTrims.map((sv) => {
                            const hasNote = Boolean(sv.variant.reviewerNote);
                            const isNoteActive = selectedNoteVariant?.variant.id === sv.variant.id;
                            return (
                              <div
                                key={sv.variant.id}
                                className={`rounded-md border px-2 py-1.5 transition-colors ${
                                  isNoteActive
                                    ? 'bg-slate-100 border-slate-400'
                                    : 'bg-white border-slate-200 hover:border-slate-400'
                                }`}
                              >
                                <div className="flex items-start justify-between gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => onNavigateVariant(sv.variant.id)}
                                    className="text-left text-[11px] font-medium text-slate-900 hover:underline leading-snug cursor-pointer"
                                  >
                                    {sv.variant.variantName}
                                  </button>
                                  <div className="flex items-center gap-1 shrink-0 pt-0.5">
                                    {sv.isVerified && (
                                      <span title="Verified trim">
                                        <BadgeCheck className="w-3 h-3 text-emerald-600" />
                                      </span>
                                    )}
                                    {hasNote && (
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setSelectedNoteVariant(isNoteActive ? null : sv);
                                        }}
                                        title="View sheet reviewer note"
                                        aria-label={`View reviewer note for ${sv.variant.fullName}`}
                                        className={`cursor-pointer rounded p-0.5 ${
                                          isNoteActive
                                            ? 'text-slate-900 bg-slate-200'
                                            : 'text-amber-700 hover:bg-amber-50'
                                        }`}
                                      >
                                        <FileText className="w-3 h-3" />
                                      </button>
                                    )}
                                  </div>
                                </div>
                                <div className="mt-1 flex items-center justify-between gap-2 text-[10px] font-mono tabular-nums">
                                  <span className="text-slate-600 font-semibold">
                                    ₹{sv.variant.onRoadPriceLakhs.toFixed(2)}L
                                  </span>
                                  {showScores && (
                                    <span className={`font-semibold ${scoreColorClass(sv.totalScore)}`}>
                                      {sv.totalScore.toFixed(1)}
                                    </span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
