import React from 'react';
import { AdminView } from './components/AdminView';
import { CarDetailView } from './components/CarDetailView';
import { CompareTray } from './components/CompareTray';
import { CompareView } from './components/CompareView';
import { DashboardView } from './components/DashboardView';
import { HomeView } from './components/HomeView';
import { ScoringReferenceView } from './components/ScoringReferenceView';
import { Toast } from './components/Toast';
import { TopBar } from './components/TopBar';
import { VariantDetailView } from './components/VariantDetailView';
import { VehiclesDirectoryView } from './components/VehiclesDirectoryView';
import { ScoringProvider, useScoring } from './context/ScoringContext';

const AppRouter: React.FC = () => {
  const { route, navigate } = useScoring();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar />
      <div className="flex-1">
        {route.view === 'home' && <HomeView />}
        {route.view === 'dashboard' && <DashboardView />}
        {route.view === 'vehicles' && <VehiclesDirectoryView />}
        {route.view === 'car' && <CarDetailView carId={route.carId} />}
        {route.view === 'variant' && <VariantDetailView variantId={route.variantId} />}
        {route.view === 'reference' && <ScoringReferenceView />}
        {route.view === 'compare' && <CompareView initialIds={route.ids} />}
        {route.view === 'ingest' && <AdminView initialSection="ingest" />}
        {route.view === 'verify' && (
          <AdminView initialSection="verify" initialVariantId={route.variantId} />
        )}
        {route.view === 'admin' && <AdminView initialSection="weights" />}
      </div>
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>AutoMetric · Weighted Vehicle Scoring Framework</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate({ view: 'reference' })}
              className="hover:text-slate-900 cursor-pointer"
            >
              Scoring Reference
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => navigate({ view: 'admin' })}
              className="hover:text-slate-900 cursor-pointer"
            >
              Admin Panel
            </button>
            <span aria-hidden="true">·</span>
            <span>Normalized 0–100 Pillar Architecture</span>
          </div>
        </div>
      </footer>
      <CompareTray />
      <Toast />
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
