import React, { useState } from 'react';
import { BadgeCheck, Menu, Sliders, X } from 'lucide-react';
import { useScoring } from '../context/ScoringContext';

export const TopBar: React.FC = () => {
  const {
    route,
    navigate,
    saveCustomPreset,
    savePresetModalOpen,
    setSavePresetModalOpen,
    weights,
    compareIds,
    verifiedOnly,
    setVerifiedOnly,
  } = useScoring();

  const [presetName, setPresetName] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = route.view === 'home';
  const isDashboard = route.view === 'dashboard';
  const isVehicles = route.view === 'vehicles' || route.view === 'car' || route.view === 'variant';
  const isCompare = route.view === 'compare';
  const isReference = route.view === 'reference';
  const isAdmin =
    route.view === 'admin' || route.view === 'ingest' || route.view === 'verify';

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!presetName.trim()) return;
    saveCustomPreset(presetName);
    setPresetName('');
  };

  const navLinks: {
    label: string;
    active: boolean;
    badge?: string;
    onClick: () => void;
  }[] = [
    {
      label: 'Home',
      active: isHome,
      onClick: () => navigate({ view: 'home' }),
    },
    {
      label: 'Dashboard',
      active: isDashboard,
      onClick: () => navigate({ view: 'dashboard' }),
    },
    {
      label: 'Vehicles',
      active: isVehicles,
      onClick: () => navigate({ view: 'vehicles' }),
    },
    {
      label: 'Compare',
      active: isCompare,
      badge: compareIds.length > 0 ? String(compareIds.length) : undefined,
      onClick: () => navigate({ view: 'compare', ids: compareIds.length > 0 ? compareIds : undefined }),
    },
    {
      label: 'Scoring Reference',
      active: isReference,
      onClick: () => navigate({ view: 'reference' }),
    },
  ];

  const pillarSplitText = `${weights.pillars.core}:${weights.pillars.mustHave}:${weights.pillars.feelGood}`;

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          {/* Zone 1: Single-element Brand wordmark */}
          <button
            type="button"
            onClick={() => navigate({ view: 'dashboard' })}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity cursor-pointer"
          >
            AutoMetric
          </button>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium" aria-label="Main navigation">
            {navLinks.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  item.active
                    ? 'border-slate-900 text-slate-900 font-semibold'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="font-mono tabular-nums text-[11px] font-semibold text-emerald-700">
                    ({item.badge})
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Zone 3: Global Verified filter + compact Pillar Split + Admin button + Mobile toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setVerifiedOnly(!verifiedOnly)}
              aria-pressed={verifiedOnly}
              title={
                verifiedOnly
                  ? 'Showing verified cars only across views (click to show all)'
                  : 'Show verified cars only across Dashboard, Vehicles, Car details, and Compare'
              }
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                verifiedOnly
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              <BadgeCheck
                className={`w-3.5 h-3.5 shrink-0 ${verifiedOnly ? 'text-emerald-600' : 'text-slate-400'}`}
                aria-hidden="true"
              />
              <span>Verified</span>
            </button>

            <button
              type="button"
              onClick={() => navigate({ view: 'admin' })}
              title="Active Pillar Split (Core Mechanicals : Must Have Features : Feel Good Features) — click to adjust in Admin"
              className="hidden lg:inline-flex items-center px-2 py-1.5 font-mono tabular-nums text-[11px] font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {pillarSplitText}
            </button>

            <button
              type="button"
              onClick={() => navigate({ view: 'admin' })}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                isAdmin
                  ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
              Admin
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 text-slate-700 hover:text-slate-900 rounded-lg border border-slate-200 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-3 text-sm font-medium">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
              {navLinks.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    item.onClick();
                    setMobileMenuOpen(false);
                  }}
                  className={`inline-flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                    item.active ? 'text-slate-900 font-semibold' : 'text-slate-600'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="font-mono tabular-nums text-[11px] font-semibold text-emerald-700">
                      ({item.badge})
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
              <button
                type="button"
                onClick={() => setVerifiedOnly(!verifiedOnly)}
                aria-pressed={verifiedOnly}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 font-semibold rounded-lg border cursor-pointer ${
                  verifiedOnly
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                <BadgeCheck className={`w-3.5 h-3.5 ${verifiedOnly ? 'text-emerald-600' : 'text-slate-400'}`} />
                {verifiedOnly ? 'Verified only: ON' : 'Verified only: OFF'}
              </button>
              <span className="font-mono tabular-nums text-[11px] text-slate-500">
                Split <strong className="text-slate-800">{pillarSplitText}</strong>
              </span>
            </div>
          </div>
        )}
      </header>

      {/* Save Custom Weight Preset Modal */}
      {savePresetModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[1px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="save-preset-title"
        >
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h2 id="save-preset-title" className="text-base font-bold text-slate-900">
                Save Weight Configuration
              </h2>
              <button
                type="button"
                onClick={() => setSavePresetModalOpen(false)}
                aria-label="Close modal"
                className="p-1 text-slate-400 hover:text-slate-700 rounded-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              Stores your current{' '}
              <span className="font-mono tabular-nums font-semibold text-slate-900">
                {weights.pillars.core}:{weights.pillars.mustHave}:{weights.pillars.feelGood}
              </span>{' '}
              pillar split and all 59 sub-category weights in browser storage.
            </p>
            <form onSubmit={handleSaveSubmit} className="space-y-4">
              <div>
                <label htmlFor="preset-name-input" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Preset Name
                </label>
                <input
                  id="preset-name-input"
                  type="text"
                  autoFocus
                  value={presetName}
                  onChange={(e) => setPresetName(e.target.value)}
                  placeholder="e.g., Family Highway Hybrid"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-slate-900"
                />
              </div>
              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setSavePresetModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!presetName.trim()}
                  className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-40 rounded-lg transition-colors cursor-pointer"
                >
                  Save Preset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
