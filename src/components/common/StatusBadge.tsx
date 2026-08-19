import React from 'react';

interface StatusBadgeProps {
  status: string;
  variant?: 'dot' | 'solid' | 'outline' | 'subtle';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  variant = 'subtle',
  size = 'md',
  className = '',
}) => {
  const normalized = status.toLowerCase();

  let colorClasses = 'bg-slate-800/80 text-slate-300 border-slate-700/60';
  let dotColor = 'bg-slate-400';

  if (normalized === 'available' || normalized === 'online' || normalized === 'optimal' || normalized === 'paid' || normalized === 'verified' || normalized === 'completed') {
    colorClasses = 'bg-emerald-950/60 text-emerald-300 border-emerald-500/30';
    dotColor = 'bg-emerald-400';
  } else if (normalized === 'occupied' || normalized === 'parked') {
    colorClasses = 'bg-cyan-950/60 text-cyan-300 border-cyan-500/30';
    dotColor = 'bg-cyan-400';
  } else if (normalized === 'reserved' || normalized === 'warning' || normalized === 'pending' || normalized === 'needs verification') {
    colorClasses = 'bg-amber-950/60 text-amber-300 border-amber-500/30';
    dotColor = 'bg-amber-400';
  } else if (normalized === 'danger' || normalized === 'offline' || normalized === 'dismissed' || normalized === 'overstay' || normalized === 'overdue') {
    colorClasses = 'bg-rose-950/60 text-rose-300 border-rose-500/30';
    dotColor = 'bg-rose-400';
  } else if (normalized === 'selected') {
    colorClasses = 'bg-blue-950/60 text-blue-300 border-blue-500/30';
    dotColor = 'bg-blue-400';
  } else if (normalized === 'maintenance') {
    colorClasses = 'bg-purple-950/60 text-purple-300 border-purple-500/30';
    dotColor = 'bg-purple-400';
  }

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 font-medium',
    md: 'text-xs px-2.5 py-1 font-medium',
    lg: 'text-sm px-3 py-1.5 font-medium',
  }[size];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border transition-all duration-200 ${colorClasses} ${sizeClasses} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor} animate-pulse`} />
      <span className="capitalize">{status}</span>
    </span>
  );
};
