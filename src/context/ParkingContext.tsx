import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  ParkingSlot, 
  CameraFeed, 
  Violation, 
  ActivityEvent, 
  ParkingSession, 
  SystemStats, 
  AnalyticsData, 
  ActiveView,
  SlotStatus,
  VehicleRecord,
  EvidenceRecord,
  TransactionRecord,
  SmartAlert,
  UserProfile,
  UserRole,
  ROLE_PERMISSIONS,
  SystemHealthSummary
} from '../types';
import { 
  INITIAL_PARKING_SLOTS, 
  INITIAL_CAMERAS, 
  INITIAL_VIOLATIONS, 
  INITIAL_ACTIVITY_EVENTS, 
  INITIAL_PARKING_SESSIONS, 
  INITIAL_SYSTEM_STATS, 
  MOCK_ANALYTICS,
  INITIAL_VEHICLE_RECORDS,
  INITIAL_TRANSACTIONS,
  INITIAL_EVIDENCE_RECORDS,
  INITIAL_SMART_ALERTS
} from '../data/mockData';
import { dashboardApi } from '../services/api/dashboardApi';
import { parkingApi } from '../services/api/parkingApi';
import { vehicleApi } from '../services/api/vehicleApi';
import { cameraApi } from '../services/api/cameraApi';
import { violationApi } from '../services/api/violationApi';
import { evidenceApi } from '../services/api/evidenceApi';
import { billingApi } from '../services/api/billingApi';
import { systemApi } from '../services/api/systemApi';
import { realtimeBus } from '../services/realtime/realtimeClient';

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  timestamp: number;
}

const DEFAULT_USER: UserProfile = {
  id: 'usr-841',
  name: 'Officer V. Sharma',
  badgeNumber: 'SIH-2026-IND-084',
  email: 'v.sharma@traffic.smartpark.gov.in',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
  role: 'OPERATOR',
  department: 'Urban Traffic & Enforcement Directorate',
  permissions: ROLE_PERMISSIONS.OPERATOR,
  shiftStatus: 'ON_DUTY',
  activeSince: '08:00 AM'
};

const INITIAL_HEALTH_STATE: SystemHealthSummary = {
  overallHealth: 'OPTIMAL',
  activeServicesCount: 5,
  totalServicesCount: 5,
  aiInferenceEngine: {
    model: 'YOLOv11x-Urban-Park-TensorRT-FP16',
    fps: 29.8,
    precision: 'FP16 CUDA',
    gpuUtilizationPct: 68,
    vramUsedMb: 3840,
    totalVramMb: 8192
  },
  databasePool: {
    activeConnections: 12,
    maxConnections: 50,
    queryLatencyMs: 2.4
  },
  services: [
    { id: 'srv-1', name: 'FastAPI Core Gateway', category: 'api', status: 'ONLINE', latencyMs: 14, uptimePct: 99.98, details: 'REST API & Route Router Active', lastChecked: 'Just now' },
    { id: 'srv-2', name: 'Edge AI Inference Node (YOLOv11x)', category: 'ai', status: 'ONLINE', latencyMs: 18, uptimePct: 99.95, details: 'TensorRT Acceleration active (29.8 FPS)', lastChecked: 'Just now' },
    { id: 'srv-3', name: 'ANPR Engine (PaddleOCR v4)', category: 'ai', status: 'ONLINE', latencyMs: 24, uptimePct: 99.92, details: 'Plate character extractor loaded', lastChecked: 'Just now' },
    { id: 'srv-4', name: 'PostgreSQL Relational DB', category: 'database', status: 'ONLINE', latencyMs: 3, uptimePct: 100.0, details: 'Pool size: 12/50 connections', lastChecked: 'Just now' },
    { id: 'srv-5', name: 'WebSocket Event Gateway', category: 'network', status: 'ONLINE', latencyMs: 8, uptimePct: 99.99, details: 'Real-time telemetry bus streaming', lastChecked: 'Just now' },
  ]
};

interface ParkingContextType {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  currentUser: UserProfile;
  setUserRole: (role: UserRole) => void;
  stats: SystemStats;
  slots: ParkingSlot[];
  selectedSlot: ParkingSlot | null;
  setSelectedSlot: (slot: ParkingSlot | null) => void;
  cameras: CameraFeed[];
  selectedCameraId: string;
  setSelectedCameraId: (id: string) => void;
  selectedCamera: CameraFeed;
  violations: Violation[];
  activeViolationsCount: number;
  activityEvents: ActivityEvent[];
  parkingSessions: ParkingSession[];
  analytics: AnalyticsData;
  vehicles: VehicleRecord[];
  selectedVehicle: VehicleRecord | null;
  setSelectedVehicle: (veh: VehicleRecord | null) => void;
  evidenceRecords: EvidenceRecord[];
  selectedEvidence: EvidenceRecord | null;
  setSelectedEvidence: (ev: EvidenceRecord | null) => void;
  transactions: TransactionRecord[];
  alerts: SmartAlert[];
  unreadAlertsCount: number;
  markAlertAsRead: (id: string) => void;
  clearAllAlerts: () => void;
  systemHealth: SystemHealthSummary;
  isHealthModalOpen: boolean;
  setIsHealthModalOpen: (open: boolean) => void;
  isHealthLoading: boolean;
  reloadHealthStatus: () => Promise<void>;
  isLiveSimulating: boolean;
  setIsLiveSimulating: (val: boolean) => void;
  toasts: ToastMessage[];
  addToast: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
  verifyViolation: (violationId: string, notes?: string) => Promise<void>;
  dismissViolation: (violationId: string, notes?: string) => Promise<void>;
  evidenceModalViolation: Violation | null;
  setEvidenceModalViolation: (v: Violation | null) => void;
  isAddCameraOpen: boolean;
  setIsAddCameraOpen: (open: boolean) => void;
  isReportModalOpen: boolean;
  setIsReportModalOpen: (open: boolean) => void;
  isGlobalSearchOpen: boolean;
  setIsGlobalSearchOpen: (open: boolean) => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (query: string) => void;
  addCamera: (cam: Partial<CameraFeed>) => Promise<void>;
  restartCamera: (cameraId: string) => Promise<void>;
  updateSlotStatus: (slotId: string, status: SlotStatus) => Promise<void>;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  // Demo Presentation Scenarios
  triggerDemoIngress: (plate?: string) => void;
  triggerDemoEgress: (slotCode?: string) => void;
  triggerDemoViolation: () => void;
  triggerDemoCameraJitter: () => void;
  triggerDemoCongestionSpike: () => void;
}

const ParkingContext = createContext<ParkingContextType | undefined>(undefined);

export const ParkingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [currentUser, setCurrentUser] = useState<UserProfile>(DEFAULT_USER);
  const [stats, setStats] = useState<SystemStats>(INITIAL_SYSTEM_STATS);
  const [slots, setSlots] = useState<ParkingSlot[]>(INITIAL_PARKING_SLOTS);
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(null);
  const [cameras, setCameras] = useState<CameraFeed[]>(INITIAL_CAMERAS);
  const [selectedCameraId, setSelectedCameraId] = useState<string>(INITIAL_CAMERAS[0].id);
  const [violations, setViolations] = useState<Violation[]>(INITIAL_VIOLATIONS);
  const [activityEvents, setActivityEvents] = useState<ActivityEvent[]>(INITIAL_ACTIVITY_EVENTS);
  const [parkingSessions, setParkingSessions] = useState<ParkingSession[]>(INITIAL_PARKING_SESSIONS);
  const [vehicles, setVehicles] = useState<VehicleRecord[]>(INITIAL_VEHICLE_RECORDS);
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleRecord | null>(null);
  const [evidenceRecords, setEvidenceRecords] = useState<EvidenceRecord[]>(INITIAL_EVIDENCE_RECORDS);
  const [selectedEvidence, setSelectedEvidence] = useState<EvidenceRecord | null>(null);
  const [transactions, setTransactions] = useState<TransactionRecord[]>(INITIAL_TRANSACTIONS);
  const [alerts, setAlerts] = useState<SmartAlert[]>(INITIAL_SMART_ALERTS);
  const [analytics] = useState<AnalyticsData>(MOCK_ANALYTICS);
  const [systemHealth, setSystemHealth] = useState<SystemHealthSummary>(INITIAL_HEALTH_STATE);
  const [isHealthModalOpen, setIsHealthModalOpen] = useState<boolean>(false);
  const [isHealthLoading, setIsHealthLoading] = useState<boolean>(false);
  const [isLiveSimulating, setIsLiveSimulating] = useState<boolean>(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [evidenceModalViolation, setEvidenceModalViolation] = useState<Violation | null>(null);
  const [isAddCameraOpen, setIsAddCameraOpen] = useState<boolean>(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);
  const [isGlobalSearchOpen, setIsGlobalSearchOpen] = useState<boolean>(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const selectedCamera = cameras.find(c => c.id === selectedCameraId) || cameras[0];
  const activeViolationsCount = violations.filter(v => v.status === 'Needs Verification').length;
  const unreadAlertsCount = alerts.filter(a => !a.isRead).length;

  const setUserRole = (role: UserRole) => {
    setCurrentUser(prev => ({
      ...prev,
      role,
      permissions: ROLE_PERMISSIONS[role]
    }));
    addToast('Role Switched', `Active session authorization updated to ${role}.`, 'info');
  };

  const addToast = (title: string, message: string, type: 'success' | 'info' | 'warning' | 'error' = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, title, message, type, timestamp: Date.now() }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const markAlertAsRead = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, isRead: true } : a));
  };

  const clearAllAlerts = () => {
    setAlerts(prev => prev.map(a => ({ ...a, isRead: true })));
    addToast('Alerts Cleared', 'All pending smart city alerts marked as acknowledged.', 'info');
  };

  const reloadHealthStatus = async () => {
    setIsHealthLoading(true);
    try {
      const res = await systemApi.getHealthStatus();
      setSystemHealth(res.data);
    } finally {
      setIsHealthLoading(false);
    }
  };

  const verifyViolation = async (violationId: string, notes?: string) => {
    const res = await violationApi.verifyViolation(violationId, notes, currentUser.name);
    setViolations(prev => prev.map(v => (v.id === violationId || v.code === violationId) ? res.data : v));
    setEvidenceRecords(prev => prev.map(e => (e.id === violationId || e.code === violationId) ? { ...e, status: 'Verified' } : e));
    setStats(prev => ({ ...prev, activeViolations: Math.max(0, prev.activeViolations - 1) }));
    realtimeBus.emit('violation.updated', { violationId, status: 'Verified' });
    addToast('Violation Verified', res.message || `Record ${violationId} verified and escalated to enforcement.`, 'success');
  };

  const dismissViolation = async (violationId: string, notes?: string) => {
    const res = await violationApi.dismissViolation(violationId, notes, currentUser.name);
    setViolations(prev => prev.map(v => (v.id === violationId || v.code === violationId) ? res.data : v));
    setEvidenceRecords(prev => prev.map(e => (e.id === violationId || e.code === violationId) ? { ...e, status: 'Dismissed' } : e));
    setStats(prev => ({ ...prev, activeViolations: Math.max(0, prev.activeViolations - 1) }));
    realtimeBus.emit('violation.updated', { violationId, status: 'Dismissed' });
    addToast('Violation Dismissed', res.message || `Violation ${violationId} dismissed with audit log.`, 'warning');
  };

  const restartCamera = async (cameraId: string) => {
    setCameras(prev => prev.map(c => c.id === cameraId ? { ...c, status: 'warning' } : c));
    addToast('Camera Rebooting', `RTSP stream for ${cameraId} reboot sequence initialized...`, 'info');
    const res = await cameraApi.restartCamera(cameraId);
    setCameras(prev => prev.map(c => c.id === cameraId ? { ...c, status: 'online', latencyMs: res.data.latencyMs } : c));
    realtimeBus.emit('camera.statusChanged', { cameraId, status: 'online' });
    addToast('Camera Online', res.message || `RTSP feed for ${cameraId} re-established successfully.`, 'success');
  };

  const addCamera = async (newCamData: Partial<CameraFeed>) => {
    const res = await cameraApi.addCamera(newCamData);
    setCameras(prev => [...prev, res.data]);
    setStats(prev => ({ ...prev, activeCameras: prev.activeCameras + 1, totalCameras: prev.totalCameras + 1 }));
    realtimeBus.emit('camera.statusChanged', { cameraId: res.data.id, status: 'online' });
    addToast('Camera Added', res.message || `Stream ${res.data.code} registered.`, 'success');
  };

  const updateSlotStatus = async (slotId: string, status: SlotStatus) => {
    const res = await parkingApi.updateSlotStatus(slotId, status);
    setSlots(prev => prev.map(s => (s.id === slotId || s.code === slotId) ? res.data : s));
    realtimeBus.emit('parking.updated', { slotId, status });
  };

  // Demo Presentation Scenario Triggers
  const triggerDemoIngress = (plate: string = 'UP32DEMO01') => {
    const freeSlot = slots.find(s => s.status === 'available') || slots[2];
    updateSlotStatus(freeSlot.id, 'occupied');
    setSlots(prev => prev.map(s => s.id === freeSlot.id ? { ...s, status: 'occupied', vehiclePlate: plate, vehicleType: 'car', parkedSince: 'Just now', durationFormatted: '0h 01m' } : s));
    setStats(prev => ({ ...prev, currentlyParked: prev.currentlyParked + 1, availableSpaces: Math.max(0, prev.availableSpaces - 1) }));
    
    const newEvent: ActivityEvent = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      type: 'entry',
      vehiclePlate: plate,
      vehicleType: 'car',
      zone: freeSlot.zone,
      slotCode: freeSlot.code,
      message: `ANPR Gate 01: Vehicle ${plate} entered and assigned to slot ${freeSlot.code}`,
      severity: 'info'
    };
    setActivityEvents(prev => [newEvent, ...prev]);

    realtimeBus.emit('vehicle.entered', { plateNumber: plate, slotCode: freeSlot.code });
    addToast('Demo: Vehicle Ingress', `Vehicle ${plate} entered and docked at slot ${freeSlot.code}`, 'success');
  };

  const triggerDemoEgress = (slotCode: string = 'P-01') => {
    const targetSlot = slots.find(s => s.code === slotCode) || slots[0];
    const departedPlate = targetSlot.vehiclePlate || 'UP32AB1234';

    updateSlotStatus(targetSlot.id, 'available');
    setSlots(prev => prev.map(s => s.id === targetSlot.id ? { ...s, status: 'available', vehiclePlate: undefined } : s));
    setStats(prev => ({ ...prev, currentlyParked: Math.max(0, prev.currentlyParked - 1), availableSpaces: prev.availableSpaces + 1, todayRevenue: prev.todayRevenue + 120 }));

    const newEvent: ActivityEvent = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      type: 'exit',
      vehiclePlate: departedPlate,
      vehicleType: 'car',
      zone: targetSlot.zone,
      slotCode: targetSlot.code,
      amount: 120,
      message: `Vehicle ${departedPlate} exited ${targetSlot.code}. FASTag auto-debited ₹120.`,
      severity: 'success'
    };
    setActivityEvents(prev => [newEvent, ...prev]);

    realtimeBus.emit('vehicle.exited', { plateNumber: departedPlate, slotCode: targetSlot.code, fee: 120 });
    addToast('Demo: Vehicle Egress', `Vehicle ${departedPlate} vacated ${targetSlot.code}. FASTag toll processed (+₹120).`, 'info');
  };

  const triggerDemoViolation = () => {
    const newViol: Violation = {
      id: `viol-${Date.now()}`,
      code: `VIO-${Math.floor(1000 + Math.random() * 9000)}`,
      vehiclePlate: 'DL08DEMO99',
      vehicleType: 'suv',
      type: 'No Parking',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now(),
      camera: 'C-04',
      location: 'Mall Road — Sector 14 South Junction (Red Curb)',
      zone: 'Zone C',
      status: 'Needs Verification',
      confidence: 0.97,
      durationMinutes: 16,
      fineEstimate: 500,
      evidenceSnapshot: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=800&q=80',
      operatorNotes: 'Simulated AI flag: Vehicle idling in designated emergency lane.'
    };

    setViolations(prev => [newViol, ...prev]);
    setStats(prev => ({ ...prev, activeViolations: prev.activeViolations + 1 }));

    const newAlert: SmartAlert = {
      id: `alt-${Date.now()}`,
      type: 'violation',
      title: 'New AI Violation Flagged',
      message: `Vehicle ${newViol.vehiclePlate} flagged for No-Parking by Camera ${newViol.camera}`,
      timestamp: 'Just now',
      isRead: false,
      linkView: 'violations',
      linkTargetId: newViol.id
    };
    setAlerts(prev => [newAlert, ...prev]);

    realtimeBus.emit('violation.created', { violationCode: newViol.code, plate: newViol.vehiclePlate });
    addToast('Demo: AI Violation Flagged', `No-Parking infraction ${newViol.code} on Mall Road awaiting review.`, 'warning');
  };

  const triggerDemoCameraJitter = () => {
    setCameras(prev => prev.map(c => c.code === 'C-02' ? { ...c, status: 'warning', latencyMs: 68 } : c));
    addToast('Demo: Camera Warning', 'Camera C-02 experiencing packet jitter (68ms latency).', 'warning');
    setTimeout(() => {
      setCameras(prev => prev.map(c => c.code === 'C-02' ? { ...c, status: 'online', latencyMs: 22 } : c));
      addToast('Demo: Stream Restored', 'Camera C-02 QoS recovered to optimal (22ms).', 'success');
    }, 2500);
  };

  const triggerDemoCongestionSpike = () => {
    addToast('Demo: Congestion Alert', 'Zone B occupancy exceeded 88%. Dynamic congestion pricing multiplier engaged (+1.5x).', 'warning');
  };

  // Real-time telemetry pulse
  useEffect(() => {
    if (!isLiveSimulating) return;

    const interval = setInterval(() => {
      setCameras(prev => prev.map(c => ({
        ...c,
        fps: Math.floor(29 + Math.random() * 2),
        latencyMs: Math.floor(15 + Math.random() * 7),
        lastHeartbeatSeconds: Math.floor(1 + Math.random() * 3)
      })));
    }, 3500);

    return () => clearInterval(interval);
  }, [isLiveSimulating]);

  return (
    <ParkingContext.Provider value={{
      activeView,
      setActiveView,
      currentUser,
      setUserRole,
      stats,
      slots,
      selectedSlot,
      setSelectedSlot,
      cameras,
      selectedCameraId,
      setSelectedCameraId,
      selectedCamera,
      violations,
      activeViolationsCount,
      activityEvents,
      parkingSessions,
      analytics,
      vehicles,
      selectedVehicle,
      setSelectedVehicle,
      evidenceRecords,
      selectedEvidence,
      setSelectedEvidence,
      transactions,
      alerts,
      unreadAlertsCount,
      markAlertAsRead,
      clearAllAlerts,
      systemHealth,
      isHealthModalOpen,
      setIsHealthModalOpen,
      isHealthLoading,
      reloadHealthStatus,
      isLiveSimulating,
      setIsLiveSimulating,
      toasts,
      addToast,
      removeToast,
      verifyViolation,
      dismissViolation,
      evidenceModalViolation,
      setEvidenceModalViolation,
      isAddCameraOpen,
      setIsAddCameraOpen,
      isReportModalOpen,
      setIsReportModalOpen,
      isGlobalSearchOpen,
      setIsGlobalSearchOpen,
      globalSearchQuery,
      setGlobalSearchQuery,
      addCamera,
      restartCamera,
      updateSlotStatus,
      searchQuery,
      setSearchQuery,
      triggerDemoIngress,
      triggerDemoEgress,
      triggerDemoViolation,
      triggerDemoCameraJitter,
      triggerDemoCongestionSpike,
    }}>
      {children}
    </ParkingContext.Provider>
  );
};

export const useParking = () => {
  const context = useContext(ParkingContext);
  if (!context) {
    throw new Error('useParking must be used within a ParkingProvider');
  }
  return context;
};
