import React from 'react';
import { CarDetailView } from './components/CarDetailView';
import { DashboardView } from './components/DashboardView';
import { ScoringReferenceView } from './components/ScoringReferenceView';
import { TopBar } from './components/TopBar';
import { VariantDetailView } from './components/VariantDetailView';
import { VehiclesDirectoryView } from './components/VehiclesDirectoryView';
import { ScoringProvider, useScoring } from './context/ScoringContext';

const AppRouter: React.FC = () => {
  const { route } = useScoring();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar />
      <div className="flex-1">
        {route.view === 'dashboard' && <DashboardView />}
        {route.view === 'vehicles' && <VehiclesDirectoryView />}
        {route.view === 'car' && <CarDetailView carId={route.carId} />}
        {route.view === 'variant' && <VariantDetailView variantId={route.variantId} />}
        {route.view === 'reference' && <ScoringReferenceView />}
      </div>
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>AutoMetric · Weighted Vehicle Scoring Framework</span>
          <span>Normalized 0–100 Pillar Architecture · India Market Catalog</span>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <ScoringProvider>
      <AppRouter />
    </ScoringProvider>
  );
}
