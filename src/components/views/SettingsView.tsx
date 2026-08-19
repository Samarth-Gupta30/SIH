import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Cpu, 
  ShieldAlert, 
  Radio, 
  Bell, 
  Save, 
  CheckCircle, 
  Database, 
  Server, 
  Globe, 
  Layers,
  UserCheck,
  Zap,
  Activity
} from 'lucide-react';
import { useParking } from '../../context/ParkingContext';
import { ENV_CONFIG } from '../../config/env';
import { UserRole } from '../../types';

export const SettingsView: React.FC = () => {
  const { addToast, currentUser, setUserRole, setIsHealthModalOpen } = useParking();

  // Settings State with LocalStorage persistence
  const [systemName, setSystemName] = useState<string>(() => localStorage.getItem('sp_system_name') || 'SmartPark AI — Urban Command');
  const [cityZone, setCityZone] = useState<string>(() => localStorage.getItem('sp_city_zone') || 'Sector 14 & Central Avenue — Zone A-D');
  const [timezone, setTimezone] = useState<string>(() => localStorage.getItem('sp_timezone') || 'Asia/Kolkata (IST +5:30)');
  const [confidenceThreshold, setConfidenceThreshold] = useState<number>(0.85);
  const [anprLanguage, setAnprLanguage] = useState<string>('IND-Standard (High-Contrast)');
  const [autoChallan, setAutoChallan] = useState<boolean>(false);
  const [fastagAutoDebit, setFastagAutoDebit] = useState<boolean>(true);
  const [modelWeight, setModelWeight] = useState<string>('YOLOv11x-Urban-Custom.pt');
  const [apiBaseUrl, setApiBaseUrl] = useState<string>(ENV_CONFIG.apiBaseUrl);
  const [useMockMode, setUseMockMode] = useState<boolean>(ENV_CONFIG.useMockApi);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('sp_system_name', systemName);
    localStorage.setItem('sp_city_zone', cityZone);
    localStorage.setItem('sp_timezone', timezone);
    addToast('Configuration Saved', 'System parameters, AI thresholds, and environment preferences updated.', 'success');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-wide">
              SYSTEM & COMPUTER VISION CONFIGURATION
            </h2>
            <p className="text-xs text-slate-400">
              YOLO model sensitivity, PaddleOCR engine tuning, FastAPI backend endpoints & RBAC profile
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsHealthModalOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-emerald-400 text-xs font-semibold transition-colors cursor-pointer"
        >
          <Activity className="w-4 h-4" />
          <span>Inspect Microservices Health</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
        {/* Card 1: System & Municipal Identity */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Globe className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Municipal System Identity
            </h3>
          </div>

          <div>
            <label className="font-semibold text-slate-300 block mb-1.5">Platform Title</label>
            <input
              type="text"
              value={systemName}
              onChange={(e) => setSystemName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500/60"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-300 block mb-1.5">City Zone / Territory</label>
            <input
              type="text"
              value={cityZone}
              onChange={(e) => setCityZone(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500/60"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-300 block mb-1.5">Timezone Synchronization</label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500/60"
            >
              <option value="Asia/Kolkata (IST +5:30)">Asia/Kolkata (IST +5:30)</option>
              <option value="UTC (Coordinated Universal Time)">UTC (Coordinated Universal Time)</option>
            </select>
          </div>
        </div>

        {/* Card 2: AI Inference & Detection Parameters */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Computer Vision & Inference Sensitivity
            </h3>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="font-semibold text-slate-300">Detection Confidence Threshold</label>
              <span className="font-mono text-cyan-400 font-bold">{Math.round(confidenceThreshold * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="0.99"
              step="0.01"
              value={confidenceThreshold}
              onChange={(e) => setConfidenceThreshold(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-300 block mb-1.5">Active YOLO Model Weights</label>
            <select
              value={modelWeight}
              onChange={(e) => setModelWeight(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500/60 font-mono"
            >
              <option value="YOLOv11x-Urban-Custom.pt">YOLOv11x-Urban-Custom.pt (Highest Precision - TensorRT FP16)</option>
              <option value="YOLOv11m-ANPR.pt">YOLOv11m-ANPR.pt (Balanced Performance)</option>
              <option value="YOLOv11n-Edge.pt">YOLOv11n-Edge.pt (Low-Power Nano)</option>
            </select>
          </div>

          <div>
            <label className="font-semibold text-slate-300 block mb-1.5">ANPR Plate OCR Model</label>
            <select
              value={anprLanguage}
              onChange={(e) => setAnprLanguage(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500/60"
            >
              <option value="IND-Standard (High-Contrast)">India Standard (HSRP & Regular High-Contrast)</option>
              <option value="International Standard (ISO 7591)">International Standard (ISO 7591)</option>
            </select>
          </div>
        </div>

        {/* Card 3: Backend API Service Layer Configuration */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Server className="w-4 h-4 text-emerald-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Backend Service Integration (FastAPI Gateway)
            </h3>
          </div>

          <div>
            <label className="font-semibold text-slate-300 block mb-1.5">FastAPI Base URL</label>
            <input
              type="text"
              value={apiBaseUrl}
              onChange={(e) => setApiBaseUrl(e.target.value)}
              placeholder="http://localhost:8000"
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 font-mono text-cyan-300 focus:outline-none focus:border-cyan-500/60"
            />
          </div>

          <label className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={useMockMode}
              onChange={(e) => setUseMockMode(e.target.checked)}
              className="rounded text-cyan-500 mt-0.5"
            />
            <div>
              <span className="font-semibold text-slate-200 block">Development Mock Adapter Mode</span>
              <p className="text-[11px] text-slate-400 mt-0.5">
                When enabled, services serve simulated typed mock datasets without requiring a local FastAPI backend server to be running.
              </p>
            </div>
          </label>
        </div>

        {/* Card 4: Compliance & Human-in-the-Loop Policy */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <ShieldAlert className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Enforcement & Automation Policy
            </h3>
          </div>

          <label className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={autoChallan}
              onChange={(e) => setAutoChallan(e.target.checked)}
              className="rounded text-cyan-500 mt-0.5"
            />
            <div>
              <span className="font-semibold text-slate-200 block">Automatic Challan Dispatch</span>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Disable manual operator verification for violations with &gt;98% AI confidence. (Default: OFF for human audit)
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={fastagAutoDebit}
              onChange={(e) => setFastagAutoDebit(e.target.checked)}
              className="rounded text-cyan-500 mt-0.5"
            />
            <div>
              <span className="font-semibold text-slate-200 block">FASTag Auto-Debit on Egress</span>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Automatically trigger NPCI toll deduction when vehicle departs designated zone.
              </p>
            </div>
          </label>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all cursor-pointer active:scale-95"
            >
              <Save className="w-4 h-4" />
              <span>Save System Settings</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
