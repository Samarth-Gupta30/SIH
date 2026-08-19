import React from 'react';
import { 
  PlusCircle, 
  Video, 
  Car, 
  AlertTriangle, 
  History, 
  FileText, 
  Zap, 
  ShieldCheck, 
  SlidersHorizontal 
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';

export const QuickActions: React.FC = () => {
  const { setActiveView, setIsAddCameraOpen, setIsReportModalOpen } = useParking();

  const actions = [
    {
      title: 'Add Camera Feed',
      desc: 'Register RTSP / Edge AI stream',
      icon: PlusCircle,
      color: 'from-cyan-600 to-blue-600',
      action: () => setIsAddCameraOpen(true),
    },
    {
      title: 'Multi-Cam Matrix',
      desc: 'View 4-stream live CCTV grid',
      icon: Video,
      color: 'from-blue-600 to-indigo-600',
      action: () => setActiveView('monitoring'),
    },
    {
      title: 'Vehicle Registry',
      desc: 'Lookup plates & dwell time',
      icon: Car,
      color: 'from-emerald-600 to-teal-600',
      action: () => setActiveView('vehicles'),
    },
    {
      title: 'Review Violations',
      desc: 'Operator audit & challan queue',
      icon: AlertTriangle,
      color: 'from-amber-600 to-rose-600',
      action: () => setActiveView('violations'),
    },
    {
      title: 'Parking Map Grid',
      desc: 'Real-time street slot allocation',
      icon: History,
      color: 'from-purple-600 to-pink-600',
      action: () => setActiveView('parking'),
    },
    {
      title: 'Generate City Report',
      desc: 'Export audit & revenue CSV/PDF',
      icon: FileText,
      color: 'from-slate-700 to-slate-800',
      action: () => setIsReportModalOpen(true),
    },
  ];

  return (
    <div className="glass-panel rounded-2xl border border-slate-800/90 p-5 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Control Center Quick Actions
          </h3>
        </div>
        <span className="text-[11px] text-slate-500 font-mono">OPERATOR TOOLS</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {actions.map((act, idx) => {
          const Icon = act.icon;
          return (
            <button
              key={idx}
              onClick={act.action}
              className="p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 hover:border-cyan-500/40 hover:bg-slate-800/80 transition-all duration-200 flex flex-col items-start text-left group cursor-pointer active:scale-95 shadow-sm"
            >
              <div className={`p-2 rounded-lg bg-gradient-to-tr ${act.color} text-white mb-2.5 shadow-md group-hover:scale-110 transition-transform`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-slate-200 group-hover:text-white transition-colors">
                {act.title}
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                {act.desc}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
