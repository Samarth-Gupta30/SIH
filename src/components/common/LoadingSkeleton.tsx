import React from 'react';

interface LoadingSkeletonProps {
  rows?: number;
  type?: 'card' | 'table' | 'map' | 'chart';
  className?: string;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  rows = 4,
  type = 'card',
  className = '',
}) => {
  if (type === 'table') {
    return (
      <div className={`p-4 space-y-3 animate-pulse ${className}`}>
        <div className="h-8 bg-slate-800/60 rounded-xl w-full" />
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="h-12 bg-slate-900/60 border border-slate-800/40 rounded-xl w-full flex items-center justify-between px-4 gap-4">
            <div className="h-4 bg-slate-800 rounded w-24" />
            <div className="h-4 bg-slate-800 rounded w-32" />
            <div className="h-4 bg-slate-800 rounded w-16" />
            <div className="h-4 bg-slate-800 rounded w-20" />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'chart') {
    return (
      <div className={`p-6 space-y-4 animate-pulse ${className}`}>
        <div className="flex justify-between items-center">
          <div className="h-5 bg-slate-800 rounded w-48" />
          <div className="h-5 bg-slate-800 rounded w-24" />
        </div>
        <div className="h-48 bg-slate-900/60 rounded-xl border border-slate-800/40 flex items-end justify-between p-4 gap-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="bg-slate-800/80 rounded-t-lg w-full"
              style={{ height: `${30 + (i * 9) % 65}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse ${className}`}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex justify-between items-center">
            <div className="h-3.5 bg-slate-800 rounded w-24" />
            <div className="w-8 h-8 rounded-xl bg-slate-800" />
          </div>
          <div className="h-8 bg-slate-800/80 rounded w-20" />
          <div className="h-3 bg-slate-800/60 rounded w-32" />
        </div>
      ))}
    </div>
  );
};
