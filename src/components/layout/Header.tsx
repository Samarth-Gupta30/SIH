import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  Search, 
  Bell, 
  ShieldCheck, 
  Play, 
  Pause, 
  Radio, 
  Sparkles, 
  Layers, 
  RefreshCw,
  Plus,
  Command,
  Activity,
  UserCheck
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { NotificationDrawer } from './NotificationDrawer';
import { UserRole } from '../../types';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  const { 
    activeView, 
    activeViolationsCount, 
    unreadAlertsCount,
    currentUser,
    setUserRole,
    isLiveSimulating, 
    setIsLiveSimulating, 
    setIsGlobalSearchOpen,
    setIsAddCameraOpen,
    setIsHealthModalOpen
  } = useParking();

  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');
  const [isNotificationOpen, setIsNotificationOpen] = useState<boolean>(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState<boolean>(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setCurrentDate(now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const titles: Record<string, { title: string; subtitle: string }> = {
    dashboard: { title: 'Urban AI Parking Command', subtitle: 'Real-time street surveillance & slot intelligence' },
    monitoring: { title: 'Live Computer Vision Surveillance', subtitle: 'Multi-stream YOLOv11 vehicle tracking & ANPR' },
    parking: { title: 'Interactive Smart Parking Map', subtitle: 'Live slot occupancy telemetry & reservation grid' },
    vehicles: { title: 'Vehicles & ANPR Registry', subtitle: 'Real-time vehicle sessions, classifications & dwell time' },
    violations: { title: 'AI Violation Audit Center', subtitle: 'Computer vision violation detection & operator verification' },
    billing: { title: 'Tariff & Revenue Management', subtitle: 'Automated FASTag tolling & dynamic smart city pricing' },
    analytics: { title: 'Smart Mobility Analytics', subtitle: 'Occupancy patterns, turnaround duration & predictive load' },
    cameras: { title: 'CCTV & Edge AI Fleet', subtitle: 'RTSP stream telemetry, inference latency & hardware status' },
    evidence: { title: 'Digital Evidence Locker', subtitle: 'Timestamped violation clips, ANPR crops & tamperproof logs' },
    settings: { title: 'System Configuration', subtitle: 'YOLO sensitivity, OCR engine tuning & alert thresholds' },
  };

  const currentMeta = titles[activeView] || titles.dashboard;

  const roles: UserRole[] = ['OPERATOR', 'ADMIN', 'ENFORCEMENT_OFFICER', 'PARKING_MANAGER'];

  return (
    <>
      <header className="sticky top-0 z-30 bg-[#090d16]/90 backdrop-blur-xl border-b border-slate-800/80 px-4 lg:px-8 py-3.5 flex items-center justify-between gap-4 transition-all">
        {/* Left: Mobile Toggle & Page Title */}
        <div className="flex items-center gap-3.5">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base lg:text-lg font-bold text-white tracking-tight">
                {currentMeta.title}
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-md">
                <Sparkles className="w-3 h-3" /> Phase 3 Architecture
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden md:block">
              {currentMeta.subtitle}
            </p>
          </div>
        </div>

        {/* Center/Right Actions */}
        <div className="flex items-center gap-2.5 lg:gap-4">
          {/* Global Search Bar (Opens search modal on click / Ctrl+K) */}
          <button
            onClick={() => setIsGlobalSearchOpen(true)}
            className="relative hidden md:flex items-center justify-between w-48 lg:w-60 bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-xl px-3 py-1.5 text-xs text-slate-400 transition-all cursor-pointer group text-left"
          >
            <div className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-400 transition-colors" />
              <span className="font-mono text-slate-400 text-xs">Search platform...</span>
            </div>
            <kbd className="px-1.5 py-0.2 rounded bg-slate-800 border border-slate-700 text-[10px] font-mono text-slate-400">
              Ctrl K
            </kbd>
          </button>

          {/* Quick Action Button: Add Camera */}
          <button
            onClick={() => setIsAddCameraOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-semibold shadow-lg shadow-cyan-500/20 transition-all cursor-pointer active:scale-95"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Feed</span>
          </button>

          {/* Real-time simulation toggle */}
          <button
            onClick={() => setIsLiveSimulating(!isLiveSimulating)}
            title={isLiveSimulating ? 'Pause Live Simulation' : 'Resume Live Simulation'}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
              isLiveSimulating
                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                : 'bg-amber-950/40 border-amber-500/40 text-amber-300'
            }`}
          >
            {isLiveSimulating ? (
              <>
                <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span className="hidden xl:inline text-[11px]">Stream Live</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden xl:inline text-[11px]">Paused</span>
              </>
            )}
          </button>

          {/* System Online Status Indicator -> Triggers Health Check Modal */}
          <button
            onClick={() => setIsHealthModalOpen(true)}
            title="Click to view System Health Monitor & Microservices"
            className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-850 border border-slate-800 hover:border-emerald-500/50 transition-all text-left cursor-pointer group"
          >
            <div className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 leading-none group-hover:text-emerald-300">
                SYSTEM ONLINE
              </span>
              <span className="text-[9px] text-slate-400 font-mono mt-0.5 leading-none">
                AI Node #01 &bull; 99.9%
              </span>
            </div>
          </button>

          {/* Date & Time Clock */}
          <div className="hidden xl:flex flex-col items-end px-3 py-1 bg-slate-900/60 border border-slate-800/80 rounded-xl font-mono text-right">
            <span className="text-xs font-bold text-slate-200 tracking-wider">
              {currentTime || '11:45:00 AM'}
            </span>
            <span className="text-[10px] text-cyan-400 font-medium">
              {currentDate || 'Tue, Aug 18, 2026'}
            </span>
          </div>

          {/* Notifications Bell */}
          <button
            onClick={() => setIsNotificationOpen(true)}
            className="relative p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {(activeViolationsCount > 0 || unreadAlertsCount > 0) && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-slate-950 animate-pulse">
                {activeViolationsCount + unreadAlertsCount}
              </span>
            )}
          </button>

          {/* User Profile & Role Switcher */}
          <div className="relative">
            <button
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className="flex items-center gap-2 pl-2 border-l border-slate-800 cursor-pointer"
            >
              <div className="relative w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5">
                <img
                  src={currentUser.avatarUrl}
                  alt="Avatar"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <div className="hidden 2xl:flex flex-col text-left">
                <span className="text-xs font-bold text-slate-200 leading-none">{currentUser.name.split(' ')[1]}</span>
                <span className="text-[9px] font-mono text-cyan-400 leading-none mt-0.5 uppercase">{currentUser.role}</span>
              </div>
            </button>

            {/* Role Switcher Menu */}
            {isRoleDropdownOpen && (
              <div className="absolute right-0 top-11 w-52 bg-[#090d16] border border-slate-800 rounded-2xl shadow-2xl p-2 z-50 text-xs space-y-1 animate-in fade-in zoom-in-95">
                <div className="p-2 border-b border-slate-800 mb-1">
                  <p className="font-bold text-white text-xs">{currentUser.name}</p>
                  <p className="text-[10px] text-slate-400 font-mono">{currentUser.badgeNumber}</p>
                </div>
                <span className="text-[10px] font-bold text-slate-500 uppercase px-2 block">Switch Active Role</span>
                {roles.map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setUserRole(r);
                      setIsRoleDropdownOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-xl font-medium transition-colors flex items-center justify-between ${
                      currentUser.role === r
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span>{r.replace('_', ' ')}</span>
                    {currentUser.role === r && <UserCheck className="w-3.5 h-3.5 text-cyan-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Notification Center Popup */}
      <NotificationDrawer 
        isOpen={isNotificationOpen} 
        onClose={() => setIsNotificationOpen(false)} 
      />
    </>
  );
};
