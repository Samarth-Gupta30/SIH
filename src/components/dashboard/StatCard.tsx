import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
    label?: string;
  };
  accentColor?: 'cyan' | 'emerald' | 'amber' | 'rose' | 'blue';
  progress?: number; // 0-100
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  accentColor = 'cyan',
  progress,
  onClick,
}) => {
  const colorMap = {
    cyan: {
      border: 'hover:border-cyan-500/50',
      iconBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
      glow: 'shadow-cyan-500/10',
      progress: 'bg-gradient-to-r from-cyan-600 to-cyan-400',
      textAccent: 'text-cyan-400',
    },
    emerald: {
      border: 'hover:border-emerald-500/50',
      iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      glow: 'shadow-emerald-500/10',
      progress: 'bg-gradient-to-r from-emerald-600 to-emerald-400',
      textAccent: 'text-emerald-400',
    },
    amber: {
      border: 'hover:border-amber-500/50',
      iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      glow: 'shadow-amber-500/10',
      progress: 'bg-gradient-to-r from-amber-600 to-amber-400',
      textAccent: 'text-amber-400',
    },
    rose: {
      border: 'hover:border-rose-500/50',
      iconBg: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
      glow: 'shadow-rose-500/10',
      progress: 'bg-gradient-to-r from-rose-600 to-rose-400',
      textAccent: 'text-rose-400',
    },
    blue: {
      border: 'hover:border-blue-500/50',
      iconBg: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      glow: 'shadow-blue-500/10',
      progress: 'bg-gradient-to-r from-blue-600 to-blue-400',
      textAccent: 'text-blue-400',
    },
  };

  const style = colorMap[accentColor];

  return (
    <div
      onClick={onClick}
      className={`glass-panel rounded-2xl p-5 border border-slate-800/80 shadow-lg transition-all duration-300 relative overflow-hidden group ${
        onClick ? 'cursor-pointer' : ''
      } ${style.border}`}
    >
      {/* Background ambient lighting */}
      <div
        className={`absolute -top-12 -right-12 w-28 h-28 rounded-full blur-2xl opacity-20 transition-opacity duration-300 group-hover:opacity-40 pointer-events-none ${
          accentColor === 'cyan'
            ? 'bg-cyan-500'
            : accentColor === 'emerald'
            ? 'bg-emerald-500'
            : accentColor === 'amber'
            ? 'bg-amber-500'
            : 'bg-rose-500'
        }`}
      />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {title}
          </p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl lg:text-3xl font-extrabold text-white font-mono-numbers tracking-tight">
              {value}
            </span>
            {subtitle && (
              <span className="text-xs text-slate-500 font-medium">
                {subtitle}
              </span>
            )}
          </div>
        </div>

        <div
          className={`p-3 rounded-xl border transition-transform duration-300 group-hover:scale-110 ${style.iconBg}`}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {/* Footer / Trend info */}
      <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between">
        {trend && (
          <div className="flex items-center gap-1.5 text-xs">
            <span
              className={`inline-flex items-center gap-0.5 font-bold ${
                trend.isPositive ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {trend.isPositive ? (
                <TrendingUp className="w-3.5 h-3.5" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5" />
              )}
              {trend.value}
            </span>
            {trend.label && (
              <span className="text-slate-400 text-[11px] font-normal">
                {trend.label}
              </span>
            )}
          </div>
        )}

        {progress !== undefined && (
          <div className="flex-1 ml-4 flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${style.progress}`}
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              {progress}%
            </span>
          </div>
        )}

        {onClick && (
          <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors ml-auto" />
        )}
      </div>
    </div>
  );
};
