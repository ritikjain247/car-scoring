import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useScoring } from '../context/ScoringContext';

export const Toast: React.FC = () => {
  const { toast, dismissToast } = useScoring();
  if (!toast) return null;

  const styles = {
    neutral: 'bg-slate-900 text-white border-slate-800',
    success: 'bg-emerald-900 text-white border-emerald-800',
    warning: 'bg-amber-900 text-white border-amber-800',
    error: 'bg-red-900 text-white border-red-800',
  }[toast.tone];

  const Icon =
    toast.tone === 'success'
      ? CheckCircle2
      : toast.tone === 'warning' || toast.tone === 'error'
        ? AlertCircle
        : Info;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-18 right-4 sm:right-6 z-50 max-w-sm"
    >
      <div
        className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg border shadow-md text-xs font-medium ${styles}`}
      >
        <Icon className="w-4 h-4 shrink-0 opacity-90" aria-hidden="true" />
        <span className="leading-snug">{toast.message}</span>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="ml-1 p-0.5 opacity-70 hover:opacity-100 cursor-pointer shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
