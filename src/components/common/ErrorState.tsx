import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Service Communication Error',
  message = 'Unable to synchronize real-time telemetry from SmartPark AI API service.',
  onRetry,
  className = '',
}) => {
  return (
    <div className={`p-8 rounded-2xl glass-panel border border-rose-500/30 bg-rose-950/10 text-center space-y-3 flex flex-col items-center justify-center ${className}`}>
      <div className="p-3 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
        <AlertTriangle className="w-6 h-6" />
      </div>
      <h3 className="text-sm font-bold text-white tracking-wide">{title}</h3>
      <p className="text-xs text-slate-400 max-w-md leading-relaxed">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-slate-700 text-xs font-semibold transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry Connection</span>
        </button>
      )}
    </div>
  );
};
