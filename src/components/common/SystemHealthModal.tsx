import React from 'react';
import { 
  X, 
  Activity, 
  CheckCircle2, 
  Cpu, 
  Database, 
  Radio, 
  Server, 
  ShieldCheck, 
  Zap, 
  Layers,
  RefreshCw
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';

interface SystemHealthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SystemHealthModal: React.FC<SystemHealthModalProps> = ({ isOpen, onClose }) => {
  const { systemHealth, reloadHealthStatus, isHealthLoading, addToast } = useParking();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity" 
        onClick={onClose} 
      />

      <div className="relative bg-[#090d16] border border-slate-700/80 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/70">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-wide">
                  SYSTEM HEALTH & INFRASTRUCTURE MONITOR
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  {systemHealth.overallHealth}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Live status of FastAPI gateway, YOLOv11x inference engine, PostgreSQL pool, and WebSocket bus
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 overflow-y-auto max-h-[75vh] text-xs">
          {/* Top GPU & DB telemetry cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* AI Engine Card */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-cyan-300 font-semibold pb-1 border-b border-slate-800">
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  <span>AI Inference Acceleration</span>
                </span>
                <span className="font-mono text-emerald-400 font-bold">{systemHealth.aiInferenceEngine.fps} FPS</span>
              </div>
              <div className="space-y-1 text-slate-400 text-[11px]">
                <div className="flex justify-between">
                  <span>Engine:</span>
                  <span className="text-slate-200 font-mono">{systemHealth.aiInferenceEngine.model.split('-')[0]}</span>
                </div>
                <div className="flex justify-between">
                  <span>GPU Precision:</span>
                  <span className="text-cyan-400 font-mono font-bold">{systemHealth.aiInferenceEngine.precision}</span>
                </div>
                <div className="flex justify-between">
                  <span>VRAM Allocation:</span>
                  <span className="text-slate-200 font-mono">{systemHealth.aiInferenceEngine.vramUsedMb} MB / {systemHealth.aiInferenceEngine.totalVramMb} MB</span>
                </div>
              </div>
            </div>

            {/* Database Pool Card */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-emerald-300 font-semibold pb-1 border-b border-slate-800">
                <span className="flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-emerald-400" />
                  <span>PostgreSQL Pool Telemetry</span>
                </span>
                <span className="font-mono text-emerald-400 font-bold">OPTIMAL</span>
              </div>
              <div className="space-y-1 text-slate-400 text-[11px]">
                <div className="flex justify-between">
                  <span>Connection Pool:</span>
                  <span className="text-slate-200 font-mono">{systemHealth.databasePool.activeConnections} / {systemHealth.databasePool.maxConnections} active</span>
                </div>
                <div className="flex justify-between">
                  <span>Query Execution Avg:</span>
                  <span className="text-emerald-400 font-mono font-bold">{systemHealth.databasePool.queryLatencyMs} ms</span>
                </div>
                <div className="flex justify-between">
                  <span>ACID Ledger Status:</span>
                  <span className="text-slate-200">Synchronized & Checkpointed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Microservices List */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Registered Microservices & Mesh Nodes
            </span>

            <div className="space-y-2">
              {systemHealth.services.map((srv) => (
                <div
                  key={srv.id}
                  className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                    <div>
                      <h4 className="font-semibold text-slate-200">{srv.name}</h4>
                      <p className="text-[10px] text-slate-400">{srv.details}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-[11px] font-mono text-right">
                    <div>
                      <span className="text-emerald-400 font-bold block">{srv.latencyMs}ms</span>
                      <span className="text-[10px] text-slate-500">{srv.uptimePct}% uptime</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 font-bold text-[10px] border border-emerald-500/30">
                      {srv.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <button
            onClick={() => {
              reloadHealthStatus();
              addToast('Health Check Dispatched', 'All microservice heartbeat probes pinged.', 'info');
            }}
            disabled={isHealthLoading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${isHealthLoading ? 'animate-spin' : ''}`} />
            <span>Refresh Probes</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-all shadow-md shadow-cyan-600/20"
          >
            Close Monitor
          </button>
        </div>
      </div>
    </div>
  );
};
